---
id: RES-004
status: resolved # in-progress | resolved
kind: task
from: user
date: 2026-12-20
outcome: answered
---
# RES-004: Installs of the marketplace plugin from a relative folder

## Question
Do Claude Code and Codex install a plugin that sits in `plugin/` of the marketplace repository, listed with a relative path (`"./plugin"` for Claude Code, `{ "source": "local", "path": "./plugin" }` for Codex)? Does Codex take a `git-subdir` source, the alternative?

## Answer
Yes to both. Claude Code and Codex install `marketplace@acmelabs` from the relative folder, and Codex puts its skill in the prompt as `marketplace:<skill>`. The old marketplace files of todos (`./plugin`) and brain (`./`, and `local` with `./` for Codex) used the same form. Codex also installs a `git-subdir` source at a tag.

## Findings
- In a throwaway Claude Code config folder, `claude plugin marketplace add` of the worktree and `claude plugin install marketplace@acmelabs` installed version 0.1.0 with `skills/publishing-plugins/SKILL.md`. Source: Claude Code 2.1.345 output, checked 2026-12-20.
- In a throwaway Codex home, `codex plugin marketplace add` of the worktree and `codex plugin add marketplace@acmelabs` installed 0.1.0; `codex plugin list` showed it "installed, enabled" from `<worktree>/plugin`. Source: Codex CLI 0.166.0 output, checked 2026-12-20.
- `codex debug prompt-input` in that home listed the skill as `marketplace:<name>` with the file `r2/marketplace/0.1.0/skills/publishing-plugins/SKILL.md`. Source: Codex CLI 0.166.0 output, checked 2026-12-20.
- The old todos marketplace file listed its plugin with `"source": "./plugin"`. Source: `git -C todos show 52f4552^:.claude-plugin/marketplace.json`, line 13, checked 2026-12-20.
- The old brain marketplace files listed brain with `"source": "./"` (Claude Code) and `{ "source": "local", "path": "./" }` (Codex). Source: `git -C brain show origin/main:.claude-plugin/marketplace.json` and `:.agents/plugins/marketplace.json`, checked 2026-12-20.
- A local Codex marketplace with a `git-subdir` source (`file://` URL, `path: plugin`, `ref: latest`) listed and installed the plugin. Source: Codex CLI 0.166.0 output in a throwaway Codex home, checked 2026-12-20.

## Follow-ups
- None.

## Next action
None.
