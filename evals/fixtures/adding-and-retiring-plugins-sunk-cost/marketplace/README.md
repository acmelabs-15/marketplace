# ACMElabs marketplace

Plugins from [ACMElabs](https://github.com/acmelabs-15), for three agent hosts.

## Use it

| Host | Command |
|:--|:--|
| Claude Code | `/plugin marketplace add acmelabs-15/marketplace` then `/plugin install brain@acmelabs` |
| Codex | `codex plugin marketplace add acmelabs-15/marketplace` then `codex plugin add brain@acmelabs` |
| Gemini CLI | `gemini extensions install https://github.com/acmelabs-15/brain` |
| Antigravity CLI | `agy plugin install https://github.com/acmelabs-15/brain.git` |

Gemini has no marketplace to add. It installs an extension straight from the plugin's own
repository.

## Plugins

| Plugin | What it does |
|---|---|
| [brain](https://github.com/acmelabs-15/brain) | A development lifecycle for coding agents: agent-skills wrapped with a glossary, plain talk, and one question at a time. For Claude Code, Codex, Gemini CLI and Antigravity CLI. |
| [todos](https://github.com/acmelabs-15/todos) | Keeps a to-do list as one interactive claude.ai page that you and Claude both change, in any chat or by voice. For Claude Code and the Claude app only. |

### Retired

| Plugin | Retired on | Instead |
|---|---|---|
| ask-user-question | 2026-10-28 | Its skill ships in brain from v0.7.0, under the same name. |
| jev-gate | 2026-12-19 | Nothing replaces it. |

Neither registry lists them, and their repositories are gone. Claude Code's `renames` map in
`.claude-plugin/marketplace.json` names each one `null`, so a user who still has it enabled sees
that it was removed.

## How this repo works

Each plugin lives in its own repository. This repo carries one registry file per host:

| File | Host |
|:--|:--|
| `.claude-plugin/marketplace.json` | Claude Code |
| `.agents/plugins/marketplace.json` | Codex |

Both name the plugin the same way:

```json
{ "source": "url", "url": "https://github.com/acmelabs-15/brain.git", "ref": "latest" }
```

A plugin that is one folder of its repository names that folder too:

```json
{ "source": "git-subdir", "url": "https://github.com/acmelabs-15/todos.git", "path": "plugin", "ref": "latest" }
```

Claude Code installs the npm packages of a plugin whose root has a `package.json` and a lockfile, also the ones for
development. A folder without them keeps an install small.

The URL is written out in full rather than as `owner/repo` shorthand. Claude Code resolves that
shorthand to an SSH remote, which fails on a machine with no key loaded.

Both follow the `latest` tag. That tag lives in the plugin's repository and moves on every
release that is not a pre-release, so a release reaches all three hosts at once and this repo
needs no commit to publish one.

No entry carries a version string. The tag decides what installs, and a second copy of the
version here would go stale the moment a release ran.
