---
inclusion: always
---

# Hackathon mode

This repo is a hackathon proof of concept. It must be demoable live, from the public URL, 2 hours after kickoff. It is not a production service. We have 4 hours in total, so that means less than 3, or even 2 and half hours to build everything.

## Rules

- Build the simplest thing that makes the demo script in `spec.md` work. Fewer files, fewer AWS resources, fewer moving parts.
- No mocks, fakes or canned replies. Everything calls the real agent, model and tools.
- The demo is always live, never a video.
- If a request is not needed for the demo script, say so and ask whether to build it anyway.
- Keep each change small enough to deploy and see within 10 minutes, get approval if required
- logging is required, observability if it's simple to enable, add traces.
- we need good FX, so follow the `stack.md` guidelines, repo format and use of makefile commands for simple changes.

## Suggest, then ask

- If you think a change is needed, such as a fix, a refactor, a new library or service, or breaking one of these rules, explain what and why in two or three lines and wait for a yes.
- Ask for every fix separately. Approval for one does not cover the next.
- If the answer is no, carry on and do not raise it again unless the demo breaks.

## Do not add

- Auth, WAF, custom domains, VPCs: only when the user explicitly asks or the spec/requirement require them.
- Unless the demo needs it, and then only after asking: tracing, metrics, alarms, feature flags, retries, caching, abstraction layers, more than one happy-path test per handler or tool, clean-ups of working code.
