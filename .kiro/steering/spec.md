---
inclusion: always
---

# <Project name>: Spec

> Filled in by the `spec` skill. Everything we build serves the demo script in section 4. If a section is still a placeholder, ask the lead instead of guessing. A filled-in example: `docs/examples/whiskey-sommelier-spec.md`.

This spec says **what** we build. **How** is fixed by `stack.md` and recorded in the decisions log (section 11). Changing a decision or a contract shape needs the lead's approval.

## 1. Overview

_What it is, who uses it and what the agent does, in one paragraph. Then one line on why the judges will remember it._

_Timebox: a POC demoable live from the public URL. It must work end to end and be reliable on stage. It does not need to be production grade._

## 2. Goals and non-goals

### Goals

- G1: _A working end-to-end demo: UI → API → agent → tools → answer, live from the public URL._
- G2:
- G3:

### Non-goals

- _Auth and user accounts, unless the challenge requires them._
-

## 3. Users and core flows

**Persona:** _who uses it at the demo, and what they know._

### Flow A: _name_

1.
2.
3.

### Flow B: _name (optional)_

1.

## 4. Demo script and rubric

**Judging criteria**, word for word, with weights if given:

-

**Demo script:** five visible moments, in order: the click or input, then what appears.

1.
2.
3.
4.
5.

## 5. Contract

_The web page depends only on this section. List each endpoint with a request and a response example. Use whatever shape the idea needs._

### 5.1 `<METHOD> /<path>`

Request:

```json
{}
```

Response:

```json
{}
```

**The model produces** _(ids, scores, short text)_. **Code fills in** _(facts from data)_, so nothing shown is invented.

### 5.2 Errors

Any non-200 response has the body `{ "error": { "code": "<CODE>", "message": "<text the page shows>" } }`.

| HTTP | `code` | When | Page shows |
| --- | --- | --- | --- |
| 400 | `INVALID_REQUEST` | The body does not match the contract | |
| 504 | `TIMEOUT` | The agent did not answer in time | |
| 500 | `AGENT_ERROR` | Anything else | |

### 5.3 Tools

| Tool | Input | Output |
| --- | --- | --- |
| | | |

## 6. Functional requirements

_Grouped by area, each with an ID. Every requirement serves the demo script. Anything else goes under Not doing._

### 6.1 Web page

| ID | Requirement |
| --- | --- |
| UI-1 | |

### 6.2 Agent

| ID | Requirement |
| --- | --- |
| AG-1 | |

### 6.3 Tools and data

| ID | Requirement |
| --- | --- |
| TL-1 | |

### 6.4 API

| ID | Requirement |
| --- | --- |
| API-1 | Request and response validated with Pydantic. Errors as in section 5.2. |
| API-2 | The Lambda timeout stays under the API Gateway limit of about 29 seconds, and a timeout maps to `TIMEOUT`. |

## 7. Architecture and design

```text
Browser (index.html, served by the Lambda at GET /)
   │ <METHOD> /<path>
   ▼
API Gateway HTTP API ──► API Lambda (Python, Powertools)
                            │ InvokeAgentRuntime
                            ▼
                AgentCore Runtime: Strands agent (Python)
                  ├── tool: <name> ──► <data or AWS service>
                  └── tool: <name> ──► <data or AWS service>
```

| Component | Does | Folder |
| --- | --- | --- |
| Web page | | `web/index.html` |
| API Lambda | Validates, calls the agent, maps errors | `service/handlers/`, `service/logic/`, `service/models/` |
| Agent | Prompt, model, structured output | `service/agent/main.py` |
| Tools | | `service/agent/tools/` |
| Infrastructure | One CDK stack | `app.py`, `cdk/service/` |

**Design notes:** _the few choices that matter for this idea: how the agent decides, what code checks after the model, where state lives, how the page shows progress._

## 8. Testing

Only what proves the demo works.

- **Unit (`make unit`):** one happy-path test per handler and per tool.
- **E2E (`make e2e`, optional):** golden prompts against the deployed URL. Each response must match the contract, plus the check below.

| # | Golden prompt | Must be true |
| --- | --- | --- |
| 1 | | |

## 9. Delivery plan

Each step ends with something you can see from the public URL.

| Clock | Step | Exit check |
| --- | --- | --- |
| | Spec committed | Everyone can say the demo script |
| | Thinnest end-to-end path deployed | Demo line 1 works from the public URL |
| | Build the rest of the demo script | Demo lines 1 to 4 work |
| | Integrate | The demo script runs end to end |
| | Freeze, rehearse live | Demo script runs live twice in a row |

**Cut if behind, in order:**

**Never cut:**

## 10. Team

_One person can own several parts._

| Person | Owns | Demo lines |
| --- | --- | --- |
| | | |

## 11. Decisions log

D1 to D8 come from `stack.md` and stay unless the lead approves a change. Add the idea's own decisions from D9.

| # | Decision |
| --- | --- |
| D1 | Serverless only: API Gateway HTTP API, one Lambda, a Strands agent on Bedrock AgentCore Runtime, and Bedrock for the model. No servers, containers or VPCs. |
| D2 | Python 3.13 everywhere, managed with `uv`, arm64 for the Lambda and the agent. The agent deploys as a zip, not a container. |
| D3 | AWS CDK in Python, one stack, exporting `ApiUrl`. |
| D4 | Folder layout as in `stack.md`: handlers, logic and models under `service/`, the agent and its tools under `service/agent/`, the page in `web/`, tests in `tests/unit/` and `tests/e2e/`. |
| D5 | Build, deploy and test only through the `make` targets: `make dev`, `make build`, `make deploy`, `make unit`, `make e2e`, `make pr`, `make destroy`. |
| D6 | The web page is one `index.html` with inline CSS and JavaScript, served by the Lambda at `GET /`. No framework and no build step. |
| D7 | The model is a fast Haiku-class Claude model through a cross-region inference profile, set with `MODEL_ID`. |
| D8 | State lives in the AgentCore Runtime session. Small read-only data ships as JSON next to its tool. Powertools logging in the Lambda, and logging in the agent. |
| D9 | |

## 12. Not doing

_Everything explicitly cut. If it is not in the requirements, it is not built._

-

## 13. Assumptions and pre-flight

Checked before the clock starts.

- [ ] Bedrock access to `MODEL_ID` in the account and region, tested with one call.
- [ ] CDK bootstrapped, `make dev` and `make build` pass on every laptop.
- [ ] Any data the idea needs exists and may be brought in.
