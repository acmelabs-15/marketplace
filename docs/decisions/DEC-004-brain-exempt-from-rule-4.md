---
id: DEC-004
status: accepted # proposed | accepted | superseded by DEC-NNN
kind: decision # architecture exactly when all three adr-test answers are true
adr-test:
  hard-to-reverse: false
  surprising: true
  real-trade-off: true
from: user # a row (IDEA-NNN#NN, SPEC-NNN#NN), an idea or spec (IDEA-NNN, SPEC-NNN), or user
evidence: [RES-005] # the RES files this decision rests on
decided: 2026-12-20 by Peter
---
# DEC-004: Brain is exempt from rule 4 for now

Rule 4 of the publishing-plugins skill says a plugin with npm packages for development uses a plugin folder, because Claude Code installs all npm packages of a plugin folder that holds a `package.json` and a lockfile. Brain breaks it: its repository root is its plugin, with `package.json` (devDependencies) and `bun.lock` (RES-005). Peter chose on 2026-12-20 to keep rule 4 a rule and to exempt brain for now, so an agent does not report brain or move its plugin.

## Considered Options
- Make rule 4 advice for new plugins only. Not chosen: Peter wants it to stay a rule.
- Move brain's plugin into a folder now. Not chosen for now: a large change in brain, with a new source in both registry files.

## Consequences
- Brain users keep installing brain's development packages until brain moves its plugin into a folder.
- When brain does, this record is superseded and the exception leaves the skill.
