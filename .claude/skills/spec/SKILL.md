---
name: spec
description: Use once the team has chosen an idea, to write the shared spec in .kiro/steering/spec.md from its template - overview, goals, flows, contract, functional requirements, architecture, testing, delivery plan and decisions.
---

# Spec

Step 2 of 3. Read `docs/examples/whiskey-sommelier-spec.md` first: it shows the level of detail to aim for.

## Ask for

1. The chosen idea. Read `docs/IDEAS.md` if the `ideas` skill ran.
2. Who is on the team, and how much build time is left.

## Steps

Fill every section of `.kiro/steering/spec.md`, show the draft to the lead, then write it:

1. Overview, goals and non-goals.
2. The persona and one or two core flows, step by step.
3. The judging criteria and the five-line demo script.
4. The contract: whatever endpoints the idea needs, with request and response examples, the errors, and at most two tools. Say what the model produces and what code fills in.
5. Functional requirements by area, with IDs: web page, agent, tools and data, API. Each one serves the demo script.
6. Architecture: fill in the diagram, the components table and two or three design notes.
7. Testing: the unit tests, and golden prompts if the team wants `make e2e`.
8. The delivery plan with clock times for the build time left, what to cut first and what never to cut.
9. The team table.
10. Decisions: keep D1 to D8 from `stack.md` and add the idea's own from D9. Then Not doing, assumptions and pre-flight.

## Rules

- Follow `stack.md`. If the idea needs something else, suggest it, and record it as a decision only if the lead agrees.
- Everything is either built for the demo or listed under Not doing. There is no later phase.
- Change only `spec.md`.
