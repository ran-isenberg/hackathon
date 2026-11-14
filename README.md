# Hackathon starter

A skeleton for a 4-hour AI hackathon on AWS with a team of five. It holds the folder structure, the `make` commands, and the Kiro steering files and skills that tell every Kiro session how this team builds. It holds no application code: the skills generate that on the day, into this structure.

Stack: AWS CDK (Python), API Gateway HTTP API, Lambda, Strands agent on Bedrock AgentCore Runtime. Serverless only.

Ground rule, repeated in every skill: this is a demo with 2 to 3 hours of build time. It must work live. It is not production.

## Quick start

Needs `uv`, Node.js, AWS credentials, a bootstrapped CDK environment and Bedrock model access in the region.

```bash
make dev        # install Python and CDK dependencies
make build      # package Lambda, layer and agent for arm64, no Docker
make deploy     # after the walking-skeleton skill has created app.py
make e2e        # smoke test against the deployed URL
```

On the day:

1. Lead runs the `kickoff` skill and commits `.kiro/steering/spec.md`.
2. Integrator runs the `walking-skeleton` skill and deploys with mocks.
3. Everyone pulls `main` and builds their lane.

## Structure

```text
app.py                  created by the walking-skeleton skill
cdk/service/            the one CDK stack
service/handlers/       Lambda handlers
service/logic/          business logic, call to the agent runtime
service/models/         Pydantic models for the contract
service/agent/          Strands agent entry point and prompt
service/agent/tools/    one file per agent tool
web/                    index.html, the demo surface
tests/unit/             one happy-path test per handler or tool
tests/e2e/              smoke test of the demo path
docs/                   idea bank, pitch script, lessons from the 2025 contestants
.kiro/steering/         rules every Kiro session always reads
.kiro/skills/           procedures, invoked with /name in Kiro
.kiro/settings/         MCP servers for AWS and Strands docs
```

## Commands

| Command | Does |
| --- | --- |
| `make dev` | Install dependencies |
| `make lint` | Ruff fix and format |
| `make unit` | Run unit tests |
| `make build` | Package everything into `.build/` |
| `make deploy` | Build and deploy, outputs to `.build/outputs.json` |
| `make e2e` | Smoke test the deployed demo path |
| `make pr` | lint, unit, deploy, e2e. The gate before merging to `main` |
| `make watch` | `cdk watch` for fast redeploys |
| `make url` | Print the stack outputs |
| `make destroy` | Delete the stack |

## Steering and skills

Steering files load into every Kiro session automatically.

| Steering file | Says |
| --- | --- |
| `hackathon-mode.md` | Simplest thing that works. What never to add. |
| `stack.md` | The fixed stack, folder layout, commands and conventions. |
| `spec.md` | The shared one-page spec: idea, rubric, demo script, contract, lanes, cuts. Filled on the day. |
| `team.md` | Lane boundaries, branches, who deploys. |

Skills are invoked with `/name`.

| Skill | Who | When | Does |
| --- | --- | --- | --- |
| `/kickoff` | Lead | 0:10 | Scores ideas against the rubric, fills the spec |
| `/walking-skeleton` | Integrator | 0:25 | Generates the thinnest end-to-end app with mocks |
| `/new-agent-tool` | Tools | 0:40 onwards | Adds one agent tool from the contract, with a mock and a test |
| `/demo-surface` | Face | 0:40 onwards | Builds the one web page with demo buttons and an offline mode |
| `/rubric-check` | Lead | 1:15 and 2:15 | Scores the build, proposes the cut list |
| `/pitch` | Lead | 2:45 | Writes the timed pitch and slide outline |

Optional, set up in Kiro's hook panel: an agent hook that runs `make unit` when a file under `service/` is saved.

## Read before the day

- `docs/WINNER_INSIGHTS.md`: what the 2025 winning team did and said.
- `docs/PRESENTATION_TIPS.md`: how to pitch and demo in 60 seconds.
- `docs/TEAM_TIPS.md`: teamwork, time and tooling tips from the 2025 contestants.

## Roles

The lead writes no feature code and can end any debate in 60 seconds.

| Role | Owns | Folders | Done when |
| --- | --- | --- | --- |
| Lead | Spec, contract, cuts, pitch | `.kiro/steering/spec.md`, `docs/` | The team never waits on a decision |
| Agent | Prompt, personality, orchestration | `service/agent/` | The agent gives the demo answer on the demo input |
| Tools | Agent tools, data, models, mocks | `service/agent/tools/`, `service/logic/`, `service/models/` | Tools return real results in the contract shape |
| Face | Web page, demo mode | `web/` | The punchline is readable from the back row |
| Integrator | CDK, handlers, deploy, `main`, backup video | `cdk/`, `service/handlers/`, `tests/e2e/` | The demo path runs end to end from the public URL |

## Timeline

Feature freeze at 2:45, no exceptions.

| Clock | What happens | Exit condition |
| --- | --- | --- |
| 0:00 to 0:10 | Read the challenge and rubric aloud | Everyone can name the heaviest criterion |
| 0:10 to 0:25 | Ideas, scored with `/kickoff`. Lead picks | One idea, one sentence |
| 0:25 to 0:40 | Lead finishes the spec. Integrator runs `/walking-skeleton` | Spec committed, mock URL live |
| 0:40 to 1:30 | Build against mocks. Check-in and `/rubric-check` at 1:15 | Fake end-to-end run from the public URL |
| 1:30 to 2:45 | Swap mocks for real pieces. Cut list at 2:15 | Demo path works with real calls |
| 2:45 to 3:15 | Freeze. Fix the demo path only. Record the backup video | Video saved, `main` tagged |
| 3:15 to 3:45 | `/pitch`, then rehearse three times against a timer | Under time twice in a row |
| 3:45 to 4:00 | Buffer. Submit. Nobody touches the code | Submitted |

## Working rules

- Split by demo slice, never by layer. Each person can show their piece alone.
- Everyone builds against the contract and mocks from 0:40, so nobody waits.
- Stuck for 10 minutes means say it out loud. The lead reassigns or cuts.
- One branch per lane, small merges, only the Integrator deploys `main`.
- Changing a contract shape needs the lead and a message to the whole team.
- Finished early: take the next item on the cut list, not a new idea.
- If the demo stalls on stage, play the backup video. Do not debug live.

## Before the day

- [ ] Confirm with the organisers: is a starter repo allowed, which AWS account and region, pitch length, when the rubric is revealed.
- [ ] `make dev` and `make build` pass on all five laptops.
- [ ] CDK bootstrapped and Bedrock model access enabled in the hackathon account and region.
- [ ] One 60-minute dry run with a silly prompt, from `/kickoff` to `make e2e`. Fix what slowed you down, including the skills.
- [ ] Fill `docs/IDEAS.md` with 10 one-liners.
- [ ] Screen recorder tested, chargers and a hotspot packed.
