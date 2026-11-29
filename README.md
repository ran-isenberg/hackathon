# Hackathon starter

A skeleton for building an AI agent POC on AWS that is demoable live within 2 hours. It has the folder layout, the `make` commands, Kiro rules and three skills. No application code: you build that on the day.

Stack: AWS CDK (Python), API Gateway HTTP API, Lambda, Strands agent on Bedrock AgentCore Runtime. Serverless, real calls, no mocks.

## Get started

Before the day: install `uv`, Node.js and the AWS CLI, bootstrap CDK, then run `make dev`. Bedrock is reached through a separate account whose Bedrock API key lives in Secrets Manager: export `BEDROCK_SECRET_ARN` before deploying (see `.kiro/steering/bedrock-access.md` and `docs/bedrock-setup.md`). Optionally add ideas to `docs/IDEAS.md`.

On the day, in Kiro or Claude Code:

1. **`/ideas`**: paste the challenge and rubric. It tops up your ideas, develops the best four, grades and compares them, and the team picks one.
2. **`/spec`**: turns the chosen idea into `.kiro/steering/spec.md`. Commit it. Every Kiro and Claude Code session now builds from it.
3. **Build** against the spec, then `make deploy` and `make e2e` until the demo script runs live from the public URL.
4. **`/pitch`**: writes the 60-second script, who clicks what, three slides and the recovery line. Rehearse live.

## Timeline

| Clock | Do | Done when |
| --- | --- | --- |
| 0:00 to 0:15 | `/ideas`, `/spec` | Spec committed |
| 0:15 to 0:40 | Thinnest end-to-end path deployed | Demo line 1 works from the public URL |
| 0:40 to 1:20 | Build the rest of the demo script | Demo lines 1 to 4 work |
| 1:20 to 1:40 | Integrate, `make e2e` | Golden prompts pass |
| 1:40 to 2:00 | Freeze, `/pitch`, rehearse live | Demo runs live twice in a row |

## Commands

| Command | Does |
| --- | --- |
| `make dev` | Install dependencies |
| `make lint` | Ruff fix and format |
| `make unit` | Run unit tests |
| `make build` | Package everything into `.build/` |
| `make deploy` | Build and deploy, outputs to `.build/outputs.json` |
| `make e2e` | Run the golden prompts against the deployed URL |
| `make pr` | lint, unit, deploy, e2e |
| `make watch` | `cdk watch` for fast redeploys |
| `make url` | Print the stack outputs |
| `make destroy` | Delete the stack |

## What is in the repo

```text
.kiro/steering/hackathon-mode.md   rules: simplest thing, no mocks, live demo, suggest then ask
.kiro/steering/stack.md            the stack, layout and conventions
.kiro/steering/spec.md             the spec template, filled by /spec
.kiro/steering/bedrock-access.md   how every Bedrock call gets its API key (secret in Secrets Manager)
.kiro/skills/                      ideas, spec, pitch
CLAUDE.md                          Claude Code rules: imports the steering files
.claude/skills/                    the same three skills for Claude Code
docs/examples/                     a filled-in example spec
docs/agentcore-notes.md            AgentCore and Strands details for building
docs/bedrock-setup.md              create, store, rotate and remove the Bedrock API key
docs/PRESENTATION_TIPS.md          how to pitch and demo in 60 seconds
docs/IDEAS.md                      idea bank, read and written by /ideas
service/, cdk/, web/, tests/       where the code goes
```

The rules live once, in `.kiro/steering/`, and `CLAUDE.md` imports them. The skills exist twice, in `.kiro/skills/` and `.claude/skills/`: if you edit one, copy it to the other.
