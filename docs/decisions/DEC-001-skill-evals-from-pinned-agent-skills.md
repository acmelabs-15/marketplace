---
id: DEC-001
status: accepted # proposed | accepted | superseded by DEC-NNN
kind: decision # architecture exactly when all three adr-test answers are true
adr-test:
  hard-to-reverse: false
  surprising: true
  real-trade-off: true
from: user # a row (IDEA-NNN#NN, SPEC-NNN#NN), an idea or spec (IDEA-NNN, SPEC-NNN), or user
evidence: [RES-001] # the RES files this decision rests on
decided: 2026-12-20 by Peter
---
# DEC-001: Run skill evals from a pinned agent-skills copy

The publishing-plugins skill (first named adding-and-retiring-plugins) keeps its eval file and fixture where agent-skills keeps them (`evals/cases/`, `evals/fixtures/`), but this repository has no runner and no CI. The checks run with the agent-skills scripts from a copy of agent-skills at commit `6d9652ef`, as the README says. Peter chose this on 2026-12-20: the repository stays a registry with no toolchain.

## Considered Options
- A pure Bun eval runner with tests in `__tests__` and a GitHub workflow in this repository. Not chosen: a toolchain and CI to keep up in a registry-only repository.

## Consequences
- No CI runs the evals. A person or an agent runs them by hand after a change to the skill.
- The agent-skills scripts need Node.js. They are not part of this repository, so the rule that runners stay pure Bun does not apply to them.
- When the pinned commit moves, the README and RES-001 move with it.
