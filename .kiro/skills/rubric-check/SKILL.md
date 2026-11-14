---
name: rubric-check
description: Use at the 1:15 and 2:15 check-ins to score the current build against the judging rubric and the demo script, and to propose what to cut or hardcode so the demo works by the feature freeze.
---

# Rubric check

Run by the lead. Takes 5 minutes. Changes no code.

## Steps

1. Read `.kiro/steering/spec.md` and look at what exists in `service/`, `cdk/`, `web/` and `tests/`.
2. Ask the lead for the time left until the feature freeze and for what the last `make e2e` run showed.
3. For each line of the demo script, mark it as working live, working with mocks or not started.
4. For each rubric criterion, score the build as it stands from 1 to 5 and name the one change that would raise the score most.
5. Propose the cut list: for every line that is not working live, choose finish it, hardcode it or drop it, with a time estimate. The total must fit in the time left with 15 minutes to spare.
6. Write the agreed cut list into the Cut list section of `.kiro/steering/spec.md`.

## Rules

- Be blunt. A working smaller demo beats a broken bigger one.
- Prefer changes that raise the heaviest criterion.
- Never propose a new feature after 2:15.
