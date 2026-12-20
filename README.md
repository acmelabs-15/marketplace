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
| [marketplace](plugin) | Rules and steps for an ACMElabs plugin: keep its repository a plugin only, try a branch, get listed in the ACMElabs marketplace, and retire it. For Claude Code and Codex. |

### Retired

| Plugin | Retired on | Instead |
|---|---|---|
| ask-user-question | 2026-10-28 | Its skill ships in brain from v0.7.0, under the same name. |
| jev-gate | 2026-12-19 | Nothing replaces it. |

Neither registry lists them, and their repositories are gone. Claude Code's `renames` map in
`.claude-plugin/marketplace.json` names each one `null`, so a user who still has it enabled sees
that it was removed.

## How this repo works

Each plugin lives in its own repository, and that repository is a plugin only. It holds no
marketplace file of its own, so Claude Code and Codex install it only as `<name>@acmelabs`
(brain DEC-222, todos DEC-068). The one exception is the `marketplace` plugin, which lives in
`plugin/` of this repo (see below). This repo carries one registry file per host:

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

## The marketplace plugin

`plugin/` holds the plugin `marketplace`. Its skill
[publishing-plugins](plugin/skills/publishing-plugins/SKILL.md) gives the rules for a plugin
repository and the steps to try a branch, add an entry and retire a plugin. Every ACMElabs
plugin repository turns it on in its `.claude/settings.json`, so an agent at work there gets
the rules (DEC-003). [GLOSSARY.md](GLOSSARY.md) defines the words it uses.

Both registry files list it with a relative path, as the old marketplace files of todos and
brain did:

```json
"source": "./plugin"
{ "source": "local", "path": "./plugin" }
```

So it follows this repo, not a `latest` tag. Claude Code keeps its cached copy until the
plugin's version changes (RES-004). A change to `plugin/` gets a changeset, and the release
workflow raises the version in both manifests ([.changeset/README.md](.changeset/README.md),
DEC-005). To try a change before the merge, run `claude --plugin-dir plugin`.

This repo's `.claude/settings.json` turns on brain and the marketplace plugin for Claude Code.
Install them once in each clone:

```bash
claude plugin install brain@acmelabs --scope project
claude plugin install marketplace@acmelabs --scope project
```

### Check the repo

```bash
bun install
bun run check
bun run validate
```

`check` runs the types, lint, format, tests and the version sync check; the organization's
shared checks run the same on each pull request. `validate` runs `claude plugin validate` on the
Claude Code registry file and on `plugin/`, and parses the Codex registry file.

### Check the skill

The skill's evals run with the
[agent-skills](https://github.com/addyosmani/agent-skills) scripts at commit `6d9652ef`
(DEC-001). They need Node.js:

```bash
git clone https://github.com/addyosmani/agent-skills.git /tmp/agent-skills
git -C /tmp/agent-skills checkout 6d9652ef3c1d10676d2bd61284e66c86cd3c6b41
cp -R plugin/skills/publishing-plugins /tmp/agent-skills/skills/
cp evals/cases/publishing-plugins.json /tmp/agent-skills/evals/cases/
cp -R evals/fixtures/publishing-plugins* /tmp/agent-skills/evals/fixtures/
cd /tmp/agent-skills
node scripts/validate-skills.js
node scripts/run-evals.js --min-rank1 95
node scripts/run-evals.js --behavioral publishing-plugins
```

The last command runs headless Claude sessions and spends tokens. Run it in a container or
VM with no credentials that matter.
