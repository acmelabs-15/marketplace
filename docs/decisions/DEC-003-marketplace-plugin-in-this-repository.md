---
id: DEC-003
status: accepted # proposed | accepted | superseded by DEC-NNN
kind: decision # architecture exactly when all three adr-test answers are true
adr-test:
  hard-to-reverse: true
  surprising: true
  real-trade-off: false
from: user # a row (IDEA-NNN#NN, SPEC-NNN#NN), an idea or spec (IDEA-NNN, SPEC-NNN), or user
evidence: [RES-004] # the RES files this decision rests on
decided: 2026-12-20 by Peter
---
# DEC-003: Ship the skill as the marketplace plugin in this repository

The skill is for agents at work in every ACMElabs plugin repository, not only in this one, so it ships in a plugin. Peter chose on 2026-12-20: the plugin is `marketplace`, it lives in `plugin/` of this repository with the layout of `todos/plugin`, and both registry files list it with a relative path, as the old marketplace files of todos (`./plugin`) and brain (`./`) did. Plugin repositories turn it on as `marketplace@acmelabs`. This replaces DEC-002.

## Considered Options
- A plugin repository of its own. Not chosen: the rules and the registry they describe then change in two repositories.
- The skill inside brain. Not chosen: brain users outside ACMElabs would get ACMElabs-only rules.
- A `git-subdir` source with `ref: latest`. Not chosen: this repository would need releases and a tag, for a plugin that sits beside the registry files.
- The names `acmelabs`, `plugin-rules`, `acmelabs-plugin`, `publishing` and `pinky`. Not chosen: `marketplace` says best where the plugin comes from and what it is about.

## Consequences
- The plugin follows the marketplace, not a `latest` tag, so rule 3 does not apply to it. A change reaches users only when `version` in both manifests under `plugin/` changes: Claude Code keeps its cached copy until the version differs (RES-004). So each change to `plugin/` raises `version` in both files.
- The README's "each plugin lives in its own repository" has one exception: this plugin.
- `.agents/skills/` and the `.claude/skills/` link go. Agents in this repository get the skill through `marketplace@acmelabs`, as everywhere else; to try a change before the merge, they use `claude --plugin-dir plugin`.
- The install name is hard to change: a rename needs a `renames` entry and a change in each plugin repository's settings.
