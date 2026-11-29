import os

from aws_cdk import App, Environment

from cdk.service.stack import FireStarterStack

app = App()
FireStarterStack(
    app,
    'FireStarter',
    env=Environment(account=os.environ.get('CDK_DEFAULT_ACCOUNT'), region=os.environ.get('CDK_DEFAULT_REGION', 'us-east-1')),
)
app.synth()
