---
inclusion: always
---

# Hackathon mode

This repo is a hackathon proof of concept. The team has 2 to 3 hours of build time in total, and the result must work live in a demo in front of judges. It is not a production service and never will be.

Optimise for one thing: the demo script in `spec.md` runs end to end from the public URL.

## Rules

- Build the simplest thing that makes the demo work. If two approaches work, take the one with fewer files, fewer AWS resources and fewer moving parts.
- Only build what is on the demo script. If a request is not needed for a line of the demo script, say so and do not build it.
- Hardcode freely: seeded data in a Python dict, fixed IDs, canned examples. No database unless the demo script needs state that survives a redeploy.
- Every piece gets a mock first, matching the contract in `spec.md`, so other lanes are never blocked.
- One Lambda, one agent, one web page. Add a second of anything only when the lead says so.
- Keep each change small enough to deploy and see within 10 minutes.

## Do not add

- Authentication, authorisation, WAF, custom domains, VPCs.
- Idempotency, feature flags, dynamic configuration, tracing, metrics, alarms, dashboards.
- Abstraction layers, interfaces, base classes, dependency injection, generic utilities.
- Unit tests beyond one happy-path test per handler or tool. No coverage targets, no mypy.
- Retries, queues, caching or pagination unless the demo breaks without them.
- Refactors, renames or style clean-ups of working code.
- New AWS services or libraries that are not listed in `stack.md`.

## Specs in this repo

When writing a Kiro spec, keep requirements to 3 to 5 acceptance criteria taken from the demo script, keep the design to half a page, and keep the task list to 8 tasks or fewer. Skip non-functional requirements, edge cases and error taxonomies.

## When something fails

Fix the demo path first, in the shortest way. If a fix takes more than 10 minutes, propose a cut or a hardcoded fallback instead and tell the user.
