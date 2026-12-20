---
id: DEC-005
status: accepted # proposed | accepted | superseded by DEC-NNN
kind: decision # architecture exactly when all three adr-test answers are true
adr-test:
  hard-to-reverse: false
  surprising: false
  real-trade-off: true
from: user # a row (IDEA-NNN#NN, SPEC-NNN#NN), an idea or spec (IDEA-NNN, SPEC-NNN), or user
evidence: [RES-004] # the RES files this decision rests on
decided: 2026-12-20 by Peter
---
# DEC-005: Release the marketplace plugin with Changesets

Since DEC-003 this repository ships the marketplace plugin, whose version must rise with each change, or Claude Code keeps the cached copy (RES-004). With no `package.json`, the organization's shared checks also passed without checking anything. Peter chose on 2026-12-20 to add the toolchain of todos: a Bun `package.json`, Changesets, a version sync for both plugin manifests, a release workflow and a workflow that runs `claude plugin validate`.

## Considered Options
- Raise `version` in both manifests by hand, as the first version of the skill said. Not chosen: nothing checks it, and the shared checks stay empty.

## Consequences
- The release workflow cuts `v<version>` and a GitHub release, and moves no `latest` tag: both registry files list the plugin with `./plugin`.
- This replaces the "no toolchain" premise of DEC-001. The skill's evals still run from the pinned agent-skills copy, with Node.js, as DEC-001 says.
- Tests stay in `__tests__` beside the code, and the scripts stay pure Bun.
