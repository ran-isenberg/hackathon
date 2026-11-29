"""The one stack: HTTP API, one Lambda, one DynamoDB table, read access to the Bedrock API key secret."""

import os

from aws_cdk import CfnOutput, Duration, RemovalPolicy, Stack
from aws_cdk import aws_apigatewayv2 as apigw
from aws_cdk import aws_apigatewayv2_integrations as integrations
from aws_cdk import aws_dynamodb as dynamodb
from aws_cdk import aws_lambda as _lambda
from aws_cdk import aws_logs as logs
from aws_cdk import aws_secretsmanager as secretsmanager
from constructs import Construct

DEFAULT_MODEL_ID = 'global.anthropic.claude-haiku-4-5-20251001-v1:0'


class FireStarterStack(Stack):
    def __init__(self, scope: Construct, construct_id: str, **kwargs) -> None:
        super().__init__(scope, construct_id, **kwargs)

        table = dynamodb.TableV2(
            self,
            'Events',
            partition_key=dynamodb.Attribute(name='device_id', type=dynamodb.AttributeType.STRING),
            sort_key=dynamodb.Attribute(name='sk', type=dynamodb.AttributeType.STRING),
            billing=dynamodb.Billing.on_demand(),
            removal_policy=RemovalPolicy.DESTROY,
        )

        layer = _lambda.LayerVersion(
            self,
            'Deps',
            code=_lambda.Code.from_asset('.build/common_layer'),
            compatible_runtimes=[_lambda.Runtime.PYTHON_3_13],
            compatible_architectures=[_lambda.Architecture.ARM_64],
        )

        bedrock_secret = secretsmanager.Secret.from_secret_complete_arn(self, 'BedrockSecret', os.environ['BEDROCK_SECRET_ARN'])

        api_lambda = _lambda.Function(
            self,
            'Api',
            runtime=_lambda.Runtime.PYTHON_3_13,
            architecture=_lambda.Architecture.ARM_64,
            code=_lambda.Code.from_asset('.build/lambdas'),
            handler='service.handlers.events.lambda_handler',
            layers=[layer],
            timeout=Duration.seconds(15),
            memory_size=512,
            tracing=_lambda.Tracing.ACTIVE,
            log_group=logs.LogGroup(self, 'ApiLogs', retention=logs.RetentionDays.ONE_WEEK, removal_policy=RemovalPolicy.DESTROY),
            environment={
                'TABLE_NAME': table.table_name,
                'MODEL_ID': os.environ.get('MODEL_ID', DEFAULT_MODEL_ID),
                'BEDROCK_SECRET_ARN': bedrock_secret.secret_arn,
                'POWERTOOLS_SERVICE_NAME': 'firestarter',
                'LOG_LEVEL': 'INFO',
            },
        )
        table.grant_read_write_data(api_lambda)
        bedrock_secret.grant_read(api_lambda)  # no bedrock:* permissions, the key comes from the secret (D15)

        api = apigw.HttpApi(self, 'HttpApi', default_integration=integrations.HttpLambdaIntegration('ApiIntegration', api_lambda))

        CfnOutput(self, 'ApiUrl', value=api.url)
        CfnOutput(self, 'TableName', value=table.table_name)
