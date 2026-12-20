---
id: DEC-002
status: superseded by DEC-003 # proposed | accepted | superseded by DEC-NNN
kind: decision # architecture exactly when all three adr-test answers are true
adr-test:
  hard-to-reverse: false
  surprising: true
  real-trade-off: true
from: user # a row (IDEA-NNN#NN, SPEC-NNN#NN), an idea or spec (IDEA-NNN, SPEC-NNN), or user
evidence: [RES-001] # the RES files this decision rests on
decided: 2026-12-20 by Peter
---
# DEC-002: Keep the skill in .agents/skills with a Claude link

agent-skills puts a skill in `skills/<name>/`, a folder that no host reads from a repository it works in. Codex reads repository skills from `.agents/skills/`, and Claude Code from `.claude/skills/`; both follow a link to a skill folder. So the files live in `.agents/skills/adding-and-retiring-plugins/`, and `.claude/skills/adding-and-retiring-plugins` is a link to them. One copy serves both hosts. Peter did not take this: he chose a plugin that every plugin repository turns on, and DEC-003 replaced this record.

## Considered Options
- The files in `.claude/skills/` and the link in `.agents/skills/`. It works the same; `.agents/` already holds the Codex registry, so the files went there.
- A copy in each folder. Not chosen: two copies drift.

## Consequences
- Git for Windows checks out a link as a plain text file by default, so Claude Code on Windows does not see the skill. Codex still does.
- `claude plugin validate .claude/skills` does not follow the link. Validate `.agents/skills` instead.
