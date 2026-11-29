# AgentCore, Strands and CDK notes

Signatures below were checked on 2026-11-14 against `aws-cdk-lib` 2.277.0, `strands-agents` 1.65.0, `bedrock-agentcore` 1.26.0 and the boto3 service model. The CDK snippet was synthesised to a template. Nothing here was deployed to an AWS account, so run the dry run before the hackathon. If a call fails, check the `aws-docs` and `strands-docs` MCP servers instead of guessing.

## Agent entry point (`service/agent/main.py`)

```python
import os

from bedrock_agentcore.runtime import BedrockAgentCoreApp
from strands import Agent, tool

from bedrock import bedrock_model  # service/agent/bedrock.py, from .kiro/steering/bedrock-access.md

app = BedrockAgentCoreApp()

@tool
def lookup(item: str) -> dict:
    """Describe when the agent should call this tool."""
    return {'item': item}

agent = Agent(model=bedrock_model(), system_prompt='...', tools=[lookup])  # API key from the secret, see bedrock-access.md

@app.entrypoint
def invoke(payload: dict) -> dict:
    result = agent(payload['message'])
    return {'reply': str(result)}

if __name__ == '__main__':
    app.run()  # serves on port 8080
```

- `make build` copies the contents of `service/agent/` to the root of `.build/agent`, next to the dependencies. Inside the agent, import siblings as top-level modules: `from tools.lookup import lookup`.
- Bedrock is called with a Bedrock API key from a separate Bedrock account, read from Secrets Manager. The Bedrock region comes from the secret, not from `AWS_REGION`. Model access is enabled in the Bedrock account, not in the deploy account. See `.kiro/steering/bedrock-access.md`.
- One runtime session keeps one process, so a module-level `Agent` remembers the conversation for that `session_id`. No memory code is needed.
- To report `tools_used`, append the tool name to a module-level list inside each tool and clear it at the start of `invoke`.

## CDK (`cdk/service/`)

The L2 constructs are in the stable `aws_cdk.aws_bedrockagentcore` module.

```python
import os

from aws_cdk import aws_bedrockagentcore as agentcore, aws_secretsmanager as secretsmanager

artifact = agentcore.AgentRuntimeArtifact.from_code_asset(
    path='.build/agent',
    runtime=agentcore.AgentCoreRuntime.PYTHON_3_13,
    entrypoint=['main.py'],
)
runtime = agentcore.Runtime(
    self, 'Agent',
    runtime_name='hackathon_agent',  # letters, digits and underscores only
    agent_runtime_artifact=artifact,
    environment_variables={
        'AWS_REGION': self.region,
        'MODEL_ID': model_id,
        'BEDROCK_SECRET_ARN': os.environ['BEDROCK_SECRET_ARN'],
    },
)
# No bedrock:* permissions: the runtime only reads the secret that holds the Bedrock API key
secretsmanager.Secret.from_secret_complete_arn(self, 'BedrockSecret', os.environ['BEDROCK_SECRET_ARN']).grant_read(runtime)
runtime.grant_invoke(api_lambda)
# pass runtime.agent_runtime_arn to the Lambda as AGENT_RUNTIME_ARN
```

API and Lambda:

```python
from aws_cdk import aws_apigatewayv2 as apigw, aws_apigatewayv2_integrations as integrations, aws_lambda as _lambda

layer = _lambda.LayerVersion(self, 'Deps', code=_lambda.Code.from_asset('.build/common_layer'),
                             compatible_runtimes=[_lambda.Runtime.PYTHON_3_13],
                             compatible_architectures=[_lambda.Architecture.ARM_64])
api = apigw.HttpApi(self, 'Api', default_integration=integrations.HttpLambdaIntegration('Chat', api_lambda))
# CfnOutput(self, 'ApiUrl', value=api.url)
```

- Lambda: `Runtime.PYTHON_3_13`, `Architecture.ARM_64`, code from `.build/lambdas`, handler path starting with `service.handlers.`, timeout 30 seconds, memory 512 MB.
- The dependencies are prebuilt for arm64 by `make build`, so no Docker bundling is needed.

## Calling the agent from the Lambda (`service/logic/`)

```python
import json, os

import boto3

client = boto3.client('bedrock-agentcore')
response = client.invoke_agent_runtime(
    agentRuntimeArn=os.environ['AGENT_RUNTIME_ARN'],
    runtimeSessionId=session_id,          # 33 to 256 characters, or the call is rejected
    payload=json.dumps({'message': message}).encode(),
)
body = json.loads(response['response'].read())
```

- `runtimeSessionId` must be at least 33 characters. Generate it in the web page as two UUIDs joined, and keep it for the whole demo.
- The first call to a new session starts a fresh runtime and is slower. Send a warm-up message before going on stage.
- HTTP API requests time out at about 30 seconds. If the agent is slower, shorten the prompt, drop a tool or switch to a faster model with `MODEL_ID`.

## Local runs

- Agent alone: `uv run python service/agent/main.py`, then `curl -X POST localhost:8080/invocations -H 'Content-Type: application/json' -d '{"message":"hi"}'`. Needs `BEDROCK_SECRET_ARN` and `MODEL_ID` exported and local credentials for the deploy account that can read the secret. `aws login` works in Python thanks to the `botocore[crt]` dev dependency.
- Web: deploy once and build the page against the real URL.
