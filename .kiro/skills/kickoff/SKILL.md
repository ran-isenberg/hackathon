---
name: kickoff
description: Use at the start of the hackathon, once the challenge and judging rubric are known. Scores candidate ideas against the rubric, helps the lead pick one, and fills the shared spec with the demo script, contract and lanes.
---

# Kickoff

Run by the lead in the first 40 minutes. The output is a complete `.kiro/steering/spec.md` that four other people can build from without asking questions.

## Inputs to ask for

1. The challenge text and the judging rubric with weights, pasted word for word.
2. The team's idea one-liners. Also read `docs/IDEAS.md` for the idea bank.
3. The pitch length and the build time left.

## Steps

1. Restate each rubric criterion in one plain sentence, heaviest weight first.
2. Score every idea against each criterion from 1 to 5, multiply by the weight, and show one table sorted by total. Add one column: can it be shown in a single live moment, yes or no.
3. Recommend one idea and one runner-up, each with a one-sentence reason. Let the lead choose. Do not continue until the lead has chosen.
4. Write the demo script: five lines, each one thing the audience sees. One input everyone understands, one spectacular output.
5. Write the contract: the `POST /chat` request and response, and at most two agent tools with input and output shapes and one example each.
6. Split the demo script into the five lanes in the spec template and ask the lead for names.
7. Fill the Not doing list with everything that came up and was dropped.
8. Write all of this into `.kiro/steering/spec.md`, replacing the placeholders. Change nothing else in the repo.

## Rules

- The whole kickoff must fit in 30 minutes. Prefer a decision now over a better decision later.
- Reject any idea that needs more than one agent, more than two tools, or a data source the team does not already have.
- The stack is fixed in `stack.md`. Do not discuss alternatives.
