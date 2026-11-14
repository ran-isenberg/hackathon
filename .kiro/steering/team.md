---
inclusion: always
---

# Team rules

Five people work in this repo at the same time, each with their own Kiro session.

- Stay inside your lane's folders listed in `stack.md`. If a change is needed in another lane's folder, tell the user to ask that lane's owner.
- Build against the contract in `spec.md`. Never change a shape on your own.
- Work on a branch named after the lane: `agent`, `tools`, `face`, `infra`. Rebase on `main` often and merge small changes.
- Only the Integrator deploys from `main` and runs `make pr`. Other lanes test with mocks and `make unit`.
- After the feature freeze, only fixes to the demo path are allowed. Refuse new features and say why.
