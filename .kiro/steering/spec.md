---
inclusion: always
---

# Shared spec

The lead fills this in during the first 40 minutes with the `kickoff` skill. Everything the team builds must serve it. If a section is still a placeholder, ask the lead instead of guessing.

## Idea

_One sentence: what it is and why the judges will remember it._

## Rubric

_The judging criteria and their weights, copied word for word from the organisers._

## Demo script

_The five things the audience sees, in order. Each line is one visible moment._

1.
2.
3.
4.
5.

## Contract

_The JSON shapes between web, API, agent and tools, with one example each. Changing a shape needs the lead's approval and a message to the team._

`POST /chat` request:

```json
{ "message": "string", "session_id": "string, 33 or more characters" }
```

`POST /chat` response:

```json
{ "reply": "string", "tools_used": ["tool_name"], "data": {} }
```

Tools:

| Tool | Input | Output | Owner |
| --- | --- | --- | --- |
|  |  |  |  |

## Lanes

| Lane | Person | Slice of the demo script |
| --- | --- | --- |
| Lead |  | Spec, cuts, pitch |
| Agent |  |  |
| Tools |  |  |
| Face |  |  |
| Integrator |  | Deploy, `main`, backup video |

## Not doing

_Everything explicitly cut. Add to this list whenever something is cut._

- Auth, tests beyond smoke, anything off the demo script.

## Cut list

_Published by the lead at 2:15. Items here are dropped or replaced by a hardcoded fallback._
