---
name: walking-skeleton
description: Use right after kickoff to generate the thinnest end-to-end version of the app in this repo's folder structure. Creates the CDK stack, the API Lambda, a Strands agent on AgentCore with one tool, the web page and the smoke test, all answering from mocks first.
---

# Walking skeleton

Run by the Integrator at about 0:25. The goal is a public URL that completes the demo script with fake answers by 1:30. Every lane then swaps its fake for the real piece.

Read `.kiro/steering/spec.md`, `.kiro/steering/stack.md` and `references/agentcore-notes.md` before writing any code. If the spec is still a placeholder, stop and ask the lead.

## Build in this order, deploying after step 3

1. `service/models/`: Pydantic models for the `POST /chat` request and response from the contract.
2. `service/handlers/` and `service/logic/`: one Lambda handler using Powertools `APIGatewayHttpResolver` with three routes.
   - `GET /` returns the web page. `make build` copies `web/` into the Lambda package as `service/web/`, so read `service/web/index.html` relative to the package, once at import time.
   - `GET /health` returns `{"ok": true}`.
   - `POST /chat` validates the request, then answers from canned replies when `MOCK_AGENT` is `true`, otherwise calls the agent runtime.
3. `app.py` and `cdk/service/`: one stack with the HTTP API, the Lambda on arm64 with the layer from `.build/common_layer`, and a `CfnOutput` named `ApiUrl`. Deploy with `MOCK_AGENT=true` and confirm the URL answers.
4. `web/index.html`: use the `demo-surface` skill, or a plain chat box that posts to `/chat`.
5. `service/agent/main.py`: the Strands agent wrapped in `BedrockAgentCoreApp`, with the system prompt in the same file and one tool from the contract under `service/agent/tools/`.
6. Add the AgentCore `Runtime` to the stack from `.build/agent`, grant the Lambda invoke rights, pass the runtime ARN to the Lambda, and grant the runtime Bedrock model invocation.
7. `tests/e2e/test_smoke.py`: read `ApiUrl` from `.build/outputs.json`, call `GET /health` and `POST /chat` with the first input of the demo script, and assert the response matches the contract.
8. Run `make pr`. Then set `MOCK_AGENT=false` and run it again.

## Rules

- Follow `hackathon-mode.md`. No auth, no extra resources, no abstractions.
- One file per concern, under 100 lines each. If a file grows past that, it is doing too much for a demo.
- Do not create resources that are not on this page.
- After each step, say what to run to see it working.
