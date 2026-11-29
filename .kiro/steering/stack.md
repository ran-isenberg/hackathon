---
inclusion: always
---

# Stack

Serverless only. Use this stack and layout. If something else is clearly simpler or needed, suggest it and wait for a yes.

## Stack

- Python 3.13 with `uv`, arm64 for Lambda and the agent.
- AWS CDK in Python, one stack.
- API Gateway HTTP API with one Lambda. Powertools `APIGatewayHttpResolver` and `Logger`, Pydantic models.
- Strands agent on Bedrock AgentCore Runtime, deployed as a zip, no container.
- Model: a fast Haiku-class Claude model on Bedrock, set with `MODEL_ID`. Can be opus or sonnet - let the team choose.
- The Bedrock API key comes from a secret in Secrets Manager, not from the stack's IAM role. Follow `bedrock-access.md` for every Bedrock call.
- Web: one `index.html` with inline CSS and JavaScript, served by the Lambda at `GET /`.
- Data: small read-only data ships as a JSON file next to the tool that reads it.
- State: the AgentCore Runtime session. One on-demand DynamoDB table only if the demo needs more.

## Layout

| Path | Holds |
| --- | --- |
| `app.py`, `cdk/service/` | CDK app and the one stack |
| `service/handlers/` | Thin Lambda handlers |
| `service/logic/` | Business logic, including the call to the agent |
| `service/models/` | Pydantic models for the contract in `spec.md` |
| `service/agent/` | Agent `main.py` and system prompt |
| `service/agent/tools/` | One file per tool, plus its JSON data |
| `web/` | `index.html` |
| `tests/unit/` | One happy-path test per handler or tool |
| `tests/e2e/` | Runs the golden prompts from `spec.md` against the deployed URL |

## Commands

`make dev`, `make lint`, `make unit`, `make build`, `make deploy`, `make e2e`, `make pr` (lint, unit, deploy, e2e), `make watch`, `make url`, `make destroy`.

## Conventions

- The stack reads build output from `.build/` and exports the API URL as `ApiUrl`. `make deploy` writes it to `.build/outputs.json`.
- The model returns ids, scores and short text. Code fills in facts from the data, so nothing shown is invented.
- API Gateway cuts requests at about 30 seconds. Keep agent turns short.
- Dependencies: `uv add <pkg>` for the Lambda, `uv add --group agent <pkg>` for the agent, `uv add --group dev <pkg>` for tooling.
- Read `docs/agentcore-notes.md` before writing agent or CDK code. Use the `aws-docs` and `strands-docs` MCP servers when unsure.
