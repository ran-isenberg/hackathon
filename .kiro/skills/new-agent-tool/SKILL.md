---
name: new-agent-tool
description: Use to add one tool to the Strands agent from a shape in the spec contract. Creates the tool file with a mock mode, registers it with the agent and adds one happy-path unit test.
---

# New agent tool

Run by the Tools lane. One tool per run.

## Steps

1. Read the tool's row in the Contract section of `.kiro/steering/spec.md`. If the tool is not there, stop and ask the lead to add it.
2. Create `service/agent/tools/<tool_name>.py` with one function decorated with `@tool` from `strands`.
   - Type hints on every argument and a return type of `dict`.
   - The docstring tells the agent when to call the tool and what it gets back, in two sentences. The agent picks tools from this text, so make it concrete.
   - When the environment variable `MOCK_TOOLS` is `true`, return the example output from the contract.
   - The real path is the shortest code that returns the contract shape: a dict lookup, one boto3 call or one HTTP call.
3. Register the tool in the `tools=[...]` list in `service/agent/main.py`.
4. Add `tests/unit/test_<tool_name>.py` with one test that sets `MOCK_TOOLS=true` and asserts the output keys match the contract.
5. Run `make unit` and report the result.

## Rules

- Follow `hackathon-mode.md`. No retries, no caching, no input validation beyond the type hints.
- Return a dict with an `error` key instead of raising, so the agent can recover on stage.
- Keep the output small. The agent reads all of it on every call.
- A tool that takes more than 5 seconds will break the demo. Hardcode or precompute instead.
