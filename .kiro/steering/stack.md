---
inclusion: always
---

# Stack and structure

Serverless only. Use exactly this stack and this folder layout. Do not introduce alternatives.

## Stack

- Python 3.13 everywhere, managed with `uv`. Arm64 for Lambda and the agent.
- Infrastructure: AWS CDK in Python, one stack, deployed with `make deploy`.
- API: API Gateway HTTP API with one Lambda behind a default route.
- Lambda: Powertools for AWS Lambda, only `APIGatewayHttpResolver` and `Logger`. Pydantic for request and response models.
- Agent: Strands Agents (`strands-agents`), hosted on Bedrock AgentCore Runtime (`bedrock-agentcore`), deployed as a zip code asset with no container.
- Model: Amazon Bedrock. Use the Strands default model unless the lead sets `MODEL_ID`.
- Web: one static `index.html` with inline CSS and JavaScript, no framework and no build step, served by the same Lambda at `GET /`.
- State: none by default. If the demo needs it, one DynamoDB table with on-demand billing.

## Folder layout

| Path | Holds | Lane |
| --- | --- | --- |
| `app.py` | CDK app entry point, created by the walking-skeleton skill | Integrator |
| `cdk/service/` | The one CDK stack and its constructs | Integrator |
| `service/handlers/` | Lambda handlers: thin, parse input, call logic, return output | Integrator |
| `service/logic/` | Business logic, including the call to the agent runtime | Tools |
| `service/models/` | Pydantic models for the contract in `spec.md` | Tools |
| `service/agent/` | Agent entry point `main.py`, system prompt and personality | Agent |
| `service/agent/tools/` | One file per agent tool, each with a mock | Tools |
| `web/` | `index.html`, the demo surface | Face |
| `tests/unit/` | One happy-path test per handler or tool | Whoever wrote the code |
| `tests/e2e/` | Smoke test of the demo path against the deployed URL | Integrator |
| `docs/` | Idea bank, pitch script | Lead |

## Commands

Use these `make` targets. Do not invent other ways to build or deploy.

| Command | Does |
| --- | --- |
| `make dev` | Install Python and CDK dependencies |
| `make lint` | Ruff fix and format |
| `make unit` | Run `tests/unit` |
| `make build` | Package `service/` into `.build/lambdas`, Lambda dependencies into `.build/common_layer`, agent code and dependencies into `.build/agent` |
| `make deploy` | Build and deploy the stack, write outputs to `.build/outputs.json` |
| `make e2e` | Run the smoke test against the deployed URL |
| `make pr` | lint, unit, deploy, e2e. Run before every merge to `main` |
| `make watch` | `cdk watch` for fast redeploys |
| `make destroy` | Delete the stack |

## Conventions

- Handlers follow the pattern handler, logic, models. No data access layer unless a table exists.
- The CDK stack reads build output from `.build/`: Lambda code from `.build/lambdas`, the layer from `.build/common_layer`, the agent from `.build/agent`.
- The stack exports the API URL as a CloudFormation output named `ApiUrl`. The e2e test reads it from `.build/outputs.json`.
- The API Lambda has a `MOCK_AGENT` environment variable. When it is `true`, the Lambda answers from canned replies and does not call the agent.
- API Gateway cuts requests at about 30 seconds. Keep agent turns short: few tools, short prompts, a fast model.
- Add a dependency with `uv add <pkg>` for the Lambda, `uv add --group agent <pkg>` for the agent, `uv add --group dev <pkg>` for tooling.
- For AgentCore and Strands API details, read `.kiro/skills/walking-skeleton/references/agentcore-notes.md` before writing code, and use the `aws-docs` and `strands-docs` MCP servers when unsure.
