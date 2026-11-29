---
inclusion: always
---

# Bedrock access

Bedrock is not called with the credentials of the account where the stack runs. Model access lives in a separate AWS account, the "Bedrock account". Calls use a Bedrock API key from that account. The key only works against Bedrock, only invokes models and expires on its own. It is stored as a secret in Secrets Manager in the account where the stack is deployed. How the key is created, stored, rotated and removed is in `docs/bedrock-setup.md`.

Every Bedrock call in this repo (the Strands agent, any `bedrock-runtime` client, raw HTTP calls, local runs, tests) gets the key from that secret. Never call Bedrock with the default AWS credentials, never put the key in code, `.env` files, the CDK stack or logs, and never ask the team to enable model access in the deploy account.

## The secret

- Its ARN comes from the `BEDROCK_SECRET_ARN` environment variable. The region of the Secrets Manager call is read from the ARN.
- Value, JSON:

```json
{
  "api_key": "ABSK...",
  "region": "us-east-1",
  "account_id": "...",
  "expires_at": "2026-12-02T19:43:31+00:00"
}
```

`region` is the Bedrock region to call. Use the model ids or inference profiles that are enabled in the Bedrock account.

## Two ways to use the key

1. **HTTP header.** Send `Authorization: Bearer <api_key>` to the `bedrock-runtime` endpoint. No SigV4, no SDK needed.
2. **boto3 and Strands.** botocore reads the key from the `AWS_BEARER_TOKEN_BEDROCK` environment variable and sends it as that header. Set the variable in the process, then create clients as usual.

Raw call:

```bash
curl -X POST "https://bedrock-runtime.$REGION.amazonaws.com/model/$MODEL_ID/converse" \
  -H "Authorization: Bearer $API_KEY" -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":[{"text":"hi"}]}],"inferenceConfig":{"maxTokens":200}}'
```

Streaming is `/converse-stream`. `requests` is only a dev dependency: use the header in scripts and tests, and Strands or boto3 in the agent.

## Agent code (`service/agent/bedrock.py`)

Create this file once and build every model from it:

```python
import json
import os

import boto3
from strands.models import BedrockModel


def _load_bedrock_key() -> dict:
    """Bedrock API key of the Bedrock account, read from Secrets Manager."""
    secret_arn = os.environ['BEDROCK_SECRET_ARN']
    secrets = boto3.client('secretsmanager', region_name=secret_arn.split(':')[3])
    return json.loads(secrets.get_secret_value(SecretId=secret_arn)['SecretString'])


_key = _load_bedrock_key()
os.environ['AWS_BEARER_TOKEN_BEDROCK'] = _key['api_key']  # botocore sends it as the Bearer header
BEDROCK_REGION = _key['region']
BEDROCK_API_KEY = _key['api_key']  # for raw HTTP calls


def bedrock_model(**kwargs) -> BedrockModel:
    return BedrockModel(model_id=os.environ['MODEL_ID'], region_name=BEDROCK_REGION, **kwargs)
```

Then in `main.py`:

```python
from bedrock import bedrock_model

agent = Agent(model=bedrock_model(), system_prompt='...', tools=[...])
```

- Import `bedrock` before creating any Bedrock client, so the variable is set first. The secret is read once per runtime session.
- Always pass the region from the secret. `AWS_REGION` on the runtime is the stack region, which may not be the Bedrock region.
- Any other client: `boto3.client('bedrock-runtime', region_name=BEDROCK_REGION)`.
- The variable only affects services that sign as `bedrock`. Secrets Manager, AgentCore and the rest still use the runtime role.

## CDK

The agent runtime role only needs to read the secret. It needs no `bedrock:*` permission.

```python
import os

from aws_cdk import aws_secretsmanager as secretsmanager

bedrock_secret = secretsmanager.Secret.from_secret_complete_arn(self, 'BedrockSecret', os.environ['BEDROCK_SECRET_ARN'])
bedrock_secret.grant_read(runtime)

runtime = agentcore.Runtime(
    ...,
    environment_variables={
        'AWS_REGION': self.region,
        'MODEL_ID': model_id,
        'BEDROCK_SECRET_ARN': bedrock_secret.secret_arn,
    },
)
```

`from_secret_complete_arn` needs the full ARN, including the 6-character suffix Secrets Manager adds. If the secret is encrypted with a customer managed KMS key, also grant `kms:Decrypt` on that key.

## Local runs and deploys

Export the ARN before `make deploy` or a local agent run. Your local credentials must be for the deploy account and allowed to read the secret:

```bash
export BEDROCK_SECRET_ARN=arn:aws:secretsmanager:<region>:<deploy-account>:secret:hackathon/bedrock-AbCdEf
export MODEL_ID=global.anthropic.claude-haiku-4-5-20251001-v1:0
```

`aws login` credentials work in Python because `botocore[crt]` is a dev dependency, installed by `make dev`. If boto3 raises `MissingDependencyException: ... pip install "botocore[crt]"`, run `make dev` again.

## When it fails

- Bedrock returns 403 and `expires_at` is in the past: the key expired. The owner of the Bedrock account creates a new one with `aws iam create-service-specific-credential --user-name hackathon-bedrock --service-name bedrock.amazonaws.com --credential-age-days <n>` (the key is in `ServiceCredentialSecret`, shown once) and updates the secret with `aws secretsmanager put-secret-value`. Restart the runtime session so the agent reads it again.
- `AccessDeniedException` or `ResourceNotFoundException` on a valid key: the model is not enabled in the Bedrock account, or the user's policy does not cover that model or inference profile. Ask the owner of the Bedrock account.
- Never work around a failure with the deploy account's credentials.
