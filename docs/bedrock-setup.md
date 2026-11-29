# Bedrock API key setup

How the Bedrock API key used by this repo is created, stored and rotated. The rules for using it in code are in `.kiro/steering/bedrock-access.md`.

Two accounts are involved:

| Account | Holds |
| --- | --- |
| Bedrock account | Model access, the IAM user `hackathon-bedrock` and its Bedrock API key |
| Deploy account | The stack, and the secret `hackathon/bedrock` with the key |

Run every command with the AWS CLI. Commands marked "Bedrock account" need credentials for that account, the others need credentials for the deploy account.

## Why an API key with an expiry date

- A Bedrock API key (a long-term key, technically an IAM service-specific credential) only works against Bedrock. An IAM access key works against any AWS API the user is allowed.
- It expires on the date set when it is created, so a forgotten key stops working on its own.
- It is used as a plain `Authorization: Bearer` header, or through `AWS_BEARER_TOKEN_BEDROCK` in boto3 and Strands. No SigV4.
- A short-term Bedrock API key does not fit here. It lives only as long as the credentials that generated it, at most 12 hours. Credentials from `aws login` or SSO usually last minutes to an hour, so the key would expire before anyone reads it from the secret.

## 1. Create the IAM user (Bedrock account)

```bash
aws iam create-user --user-name hackathon-bedrock --tags Key=purpose,Value=hackathon-bedrock-access
```

The user has no console password and no access keys.

## 2. Attach the policy (Bedrock account)

Save as `bedrock-invoke-policy.json`, replacing `<bedrock-account-id>`:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "InvokeBedrockModels",
      "Effect": "Allow",
      "Action": ["bedrock:InvokeModel", "bedrock:InvokeModelWithResponseStream"],
      "Resource": [
        "arn:aws:bedrock:*::foundation-model/*",
        "arn:aws:bedrock:*:<bedrock-account-id>:inference-profile/*",
        "arn:aws:bedrock:*:<bedrock-account-id>:application-inference-profile/*"
      ]
    },
    {
      "Sid": "UseBedrockApiKey",
      "Effect": "Allow",
      "Action": "bedrock:CallWithBearerToken",
      "Resource": "*"
    }
  ]
}
```

```bash
aws iam put-user-policy --user-name hackathon-bedrock --policy-name bedrock-invoke-only \
  --policy-document file://bedrock-invoke-policy.json
```

- `InvokeModel` also covers `Converse`, and `InvokeModelWithResponseStream` covers `ConverseStream`.
- The region wildcard on `foundation-model` is needed because cross-region and global inference profiles route to models in other regions.
- The models must be enabled in the Bedrock account. Anthropic models ask for a one-time use case form per account.

## 3. Create the API key (Bedrock account)

```bash
umask 077
aws iam create-service-specific-credential --user-name hackathon-bedrock \
  --service-name bedrock.amazonaws.com --credential-age-days 3 --output json \
| python3 -c "
import json, os, sys
c = json.load(sys.stdin)['ServiceSpecificCredential']
out = {'api_key': c['ServiceCredentialSecret'], 'region': 'us-east-1',
       'account_id': '<bedrock-account-id>', 'expires_at': c['ExpirationDate']}
json.dump(out, open(os.path.expanduser('~/.aws/hackathon-bedrock.json'), 'w'), indent=2)
print(c['ServiceSpecificCredentialId'], c['ExpirationDate'])"
```

- The key value is in `ServiceCredentialSecret` and is shown only once. If the script fails before saving it, delete that credential (step 7) and create another.
- The file is kept outside the repo, with mode 600, and has the exact format of the secret.
- `region` is the Bedrock region the code will call. `--credential-age-days` sets the expiry. Pick enough days to cover the event.

## 4. Test the key

```bash
API_KEY=$(python3 -c "import json,os;print(json.load(open(os.path.expanduser('~/.aws/hackathon-bedrock.json')))['api_key'])")
curl -X POST "https://bedrock-runtime.us-east-1.amazonaws.com/model/global.anthropic.claude-haiku-4-5-20251001-v1:0/converse" \
  -H "Authorization: Bearer $API_KEY" -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":[{"text":"Reply only: ok"}]}],"inferenceConfig":{"maxTokens":10}}'
```

## 5. Store it in Secrets Manager (deploy account)

```bash
aws secretsmanager create-secret --name hackathon/bedrock \
  --description 'Bedrock API key from the Bedrock account, see docs/bedrock-setup.md' \
  --secret-string file://$HOME/.aws/hackathon-bedrock.json \
  --region <deploy-region>
```

The output `ARN` is the value of `BEDROCK_SECRET_ARN`. Keep the full ARN, including the 6-character suffix. Once the secret is created and read back, delete the local file:

```bash
rm ~/.aws/hackathon-bedrock.json
```

## 6. Rotate the key

When the key is close to `expires_at`, create a new one (step 3, Bedrock account), then update the secret (deploy account):

```bash
aws secretsmanager put-secret-value --secret-id hackathon/bedrock \
  --secret-string file://$HOME/.aws/hackathon-bedrock.json --region <deploy-region>
```

The agent reads the secret once per runtime session. Start a new session to pick up the new key. Then delete the old key (step 7).

A user can have at most two Bedrock API keys at a time.

## 7. Clean up after the event

Bedrock account:

```bash
aws iam list-service-specific-credentials --user-name hackathon-bedrock --service-name bedrock.amazonaws.com
aws iam delete-service-specific-credential --user-name hackathon-bedrock --service-specific-credential-id <id>
aws iam delete-user-policy --user-name hackathon-bedrock --policy-name bedrock-invoke-only
aws iam delete-user --user-name hackathon-bedrock
```

Deploy account:

```bash
aws secretsmanager delete-secret --secret-id hackathon/bedrock --region <deploy-region>
```
