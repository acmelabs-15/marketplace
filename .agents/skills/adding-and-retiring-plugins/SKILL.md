---
name: adding-and-retiring-plugins
description: "Adds a plugin to the ACMElabs marketplace or retires one, with the rules that every ACMElabs plugin repository follows. Use when you add, change or retire an entry in either marketplace.json, try a plugin branch before its release, or find a marketplace.json in a plugin repository, even for a one-line edit."
---

# Adding and Retiring Plugins

## Overview

Every ACMElabs plugin installs in Claude Code and Codex only as `<name>@acmelabs`, from the registry files in this repository. Its plugin repository is a plugin only. A wrong entry breaks the install for every user. A marketplace file in a plugin repository gives users a second install name, and that name gets no updates after the file goes.

## When to Use

- Adding a plugin to `.claude-plugin/marketplace.json` or `.agents/plugins/marketplace.json`.
- Changing an entry: its source, its description, its keywords or the registry files that list it.
- Retiring a plugin, or moving its users to another plugin.
- Trying a plugin branch in Claude Code or Codex before the plugin's release.
- Reviewing a plugin repository that has a `marketplace.json` of its own.

**NOT for:** a release of a plugin. The plugin repository moves its `latest` tag, and this repository needs no commit. Gemini CLI and Antigravity CLI also need no change here: they install from the plugin repository URL.

## The Rules for a Plugin Repository

Every ACMElabs plugin repository follows these rules. Check them before you add an entry, and when you change one.

1. **A plugin repository is a plugin only.** It holds no `.claude-plugin/marketplace.json` and no `.agents/plugins/marketplace.json`. Claude Code and Codex install it only as `<name>@acmelabs` from this repository. A second install name doubles the files that each release keeps in step, and its users lose updates when the file goes (brain DEC-222, todos DEC-068).
2. **The plugin manifest is at the root of the plugin folder.** That is `.claude-plugin/plugin.json` for Claude Code and `.codex-plugin/plugin.json` for Codex. The plugin folder is the repository root, or one folder of it, such as `plugin/` in todos. A host reads the plugin from the folder that the entry's source names, so a manifest anywhere else does not load.
3. **A release moves the `latest` tag.** Each release that is not a pre-release moves the tag to its commit. Every entry follows the tag, so the tag exists before the plugin gets an entry here.
4. **A plugin with npm packages for development uses a plugin folder.** Claude Code installs all npm packages of a plugin whose root has a `package.json` and a lockfile, also the development packages. A plugin folder without these files keeps the install small.

A plugin repository that still has its own marketplace file removes it in two releases. The first release keeps the file; its entry says that the plugin moved, and the release notes give the commands. The second release removes the file. After it, users of `<name>@<name>` get no updates (todos DEC-068).

## Choose the Task

```
What do you change?
    ├── A new plugin, or an entry → Adding a Plugin
    │       CHECK TAG → SOURCE → ENTRIES → README → VALIDATE
    │       └── Step 1 finds a marketplace.json, or no latest tag → stop and report
    ├── A branch to try before its release → Trying a Branch Before a Release
    └── A plugin that goes away → Retiring a Plugin
```

## Adding a Plugin

### Step 1: Check the plugin repository at its `latest` tag

The tag is what installs, so check the tag, not the default branch:

```bash
git ls-remote --tags https://github.com/acmelabs-15/<name>.git latest
git clone --quiet https://github.com/acmelabs-15/<name>.git /tmp/<name>
git -C /tmp/<name> ls-tree -r --name-only latest | grep -E '(^|/)(marketplace|plugin)\.json$'
```

The first command prints one commit. The last command prints no `marketplace.json`, and it prints a `plugin.json` for each host that the plugin supports. When one of these fails, stop. Change nothing in this repository or in the plugin repository, and report:

```
STOP: <name> is not ready for an entry.
FOUND: <path of the marketplace.json at latest>, or: no latest tag
RULE: a plugin repository is a plugin only, and every entry follows its latest tag
→ Fix it in <name> and release it; then add the entry here.
```

### Step 2: Choose the source

| The plugin folder is | Source |
|---|---|
| The repository root | `{ "source": "url", "url": "https://github.com/acmelabs-15/<name>.git", "ref": "latest" }` |
| One folder of the repository | `{ "source": "git-subdir", "url": "https://github.com/acmelabs-15/<name>.git", "path": "<folder>", "ref": "latest" }` |

Write the URL in full, with `https://` and `.git`. Claude Code resolves `owner/repo` shorthand to an SSH remote, which fails on a machine with no SSH key loaded. Set `ref` to `latest`. Add no `version` key: the tag decides what installs, and a version string here goes stale at the next release.

### Step 3: Add the entries

Add one entry to the registry file of each host that has a plugin manifest in Step 1:

| File | Host | Fields |
|---|---|---|
| `.claude-plugin/marketplace.json` | Claude Code | `name`, `description`, `author`, `homepage`, `repository`, `keywords`, `source` |
| `.agents/plugins/marketplace.json` | Codex | `name`, `description`, `source`, `keywords` |

Copy the fields and their order from an entry that is already there, so that all entries read alike. `name` is the name in the plugin manifest. `description` is one sentence, the same in both files. In `.claude-plugin/marketplace.json`, `homepage` and `repository` are the plugin repository URL without `.git`.

### Step 4: Add the plugin to the README

Add a row to the **Plugins** table of `README.md`. The first cell is the plugin name, linked to the plugin repository. The second cell is the entry's description, then the hosts, for example "For Claude Code and the Claude app only."

### Step 5: Validate and install

```bash
claude plugin validate . --strict
jq empty .agents/plugins/marketplace.json
```

Both commands exit 0. After the merge, install the plugin as a user does, in each host whose registry file lists it:

```bash
claude plugin marketplace update acmelabs
claude plugin install <name>@acmelabs
codex plugin marketplace upgrade acmelabs
codex plugin add <name>@acmelabs
```

## Trying a Branch Before a Release

A branch reaches no user until a release moves `latest`. To try it first, clone the branch. `<plugin folder>` is the clone, or the folder in the entry's `path`.

```bash
git clone --branch <branch> https://github.com/acmelabs-15/<name>.git <clone>
```

**Claude Code:** start a session with the plugin folder. The plugin then has the name `<name>@inline`.

```bash
claude --plugin-dir <plugin folder>
```

**Codex:** make a local marketplace folder that holds a link to the plugin folder. Codex takes a `local` source path only inside the marketplace folder, so a path out of it lists no plugin (brain RES-318).

```bash
mkdir -p ~/<name>-local/.agents/plugins
ln -sfn <plugin folder> ~/<name>-local/<name>
printf '%s\n' '{ "name": "acmelabs", "plugins": [ { "name": "<name>", "source": { "source": "local", "path": "./<name>" } } ] }' > ~/<name>-local/.agents/plugins/marketplace.json
```

Codex refuses a second marketplace with the name `acmelabs`. So if you added the GitHub marketplace `acmelabs-15/marketplace`, remove it first; otherwise skip that command:

```bash
codex plugin marketplace remove acmelabs
codex plugin marketplace add ~/<name>-local
codex plugin add <name>@acmelabs
```

Codex copies the plugin into its cache at the install. After a change on the branch, install it again:

```bash
codex plugin remove <name>@acmelabs
codex plugin add <name>@acmelabs
```

When you are done, put the GitHub marketplace back:

```bash
codex plugin remove <name>@acmelabs
codex plugin marketplace remove acmelabs
codex plugin marketplace add acmelabs-15/marketplace
codex plugin add <name>@acmelabs
```

## Retiring a Plugin

1. Remove the plugin's entry from each registry file that lists it.
2. In `.claude-plugin/marketplace.json`, add `"<name>": null` to the `renames` map. A user who still has the plugin enabled then sees that it was removed.
3. In `README.md`, remove the plugin's row from **Plugins**. Add a row to **Retired** with the name, the date and what users do instead. When nothing replaces the plugin, write "Nothing replaces it."
4. Read the paragraph under **Retired** again, and make it true for every row. It says, for example, that the repositories of the retired plugins are gone.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "The plugin's own marketplace file is a useful fallback." | It gives users a second install name, and each release keeps two more files in step. Under `brain@brain`, Brain's statusline reads only the user settings (RES-318). Remove the file in the plugin repository, as DEC-222 and DEC-068 did. |
| "I list it now; the plugin repository gets cleaned up later." | Users who install from the plugin's own file now are users who stop getting updates later. Stop at Step 1 and report, also when someone asks for the entry today. |
| "`acmelabs-15/<name>` is shorter and works on my machine." | Claude Code resolves it to an SSH remote, which fails for every user with no SSH key loaded. Write the full `https://` URL. |
| "A version string tells users what they get." | The `latest` tag decides what installs, and a second copy of the version goes stale at the next release. Set `ref` to `latest` and add no `version`. |
| "Listing it for Codex too costs nothing." | A Codex entry for a plugin with no `.codex-plugin/plugin.json` gives Codex users an install that does not work. Add an entry only where Step 1 shows the host's plugin manifest. |
| "The tag comes with the first release; I list the plugin now." | With no `latest` tag, every install of the entry fails. Add the entry after the first release. |
| "The JSON looks right, so the plugin installs." | One missing comma breaks the registry file for every plugin in it, and a valid file still does not prove the install. Run both Step 5 commands, and after the merge install the plugin in each host. |
| "It works with `--plugin-dir`, so Codex works too." | Codex loads the plugin from a copy in its cache, through a different plugin manifest. Try the branch in each host whose registry file lists the plugin. |
| "A retired plugin only needs its entry removed." | Without `"<name>": null` in `renames`, a user who has it enabled gets no message that it was removed. Add the `null`. |
| "The Retired paragraph was true before." | It speaks for every row, and the new row can make it false. Read it again after you add the row. |
| "The README can wait." | The README is how people find the plugins, so an entry with no row, or a row with no entry, tells them something false. Change the README in the same commit. |

## Red Flags

- A `marketplace.json` in a plugin repository
- An entry added "for now", while the plugin repository still has its own marketplace file
- A `version` key in a registry entry
- A source with `github`, `owner/repo` shorthand or an SSH URL
- A `ref` other than `latest`, such as a branch name or `v1.2.0`
- An entry in only one registry file, for a plugin that has manifests for both hosts
- A plugin in a registry file with no row in **Plugins**, or the reverse
- A retired plugin with no `null` in `renames`, or with no row in **Retired**
- A commit in this repository for a release of a plugin
- A Codex session after a branch try that still uses the local marketplace

## Verification

After adding or changing a plugin:

- [ ] `git ls-remote` shows a `latest` tag for the plugin repository.
- [ ] At that tag, the plugin repository has no `marketplace.json` and has a plugin manifest for each host whose registry file lists it.
- [ ] Each entry uses a full `https://` URL ending in `.git`, `ref: latest` and no `version` key.
- [ ] Each entry has the fields and the order of the entries already in its file; `homepage` and `repository` have no `.git`.
- [ ] The `name` and `description` are the same in both registry files, and the README row starts with that description.
- [ ] `claude plugin validate . --strict` and `jq empty .agents/plugins/marketplace.json` exit 0.
- [ ] After the merge, `claude plugin install <name>@acmelabs` (and `codex plugin add <name>@acmelabs` for Codex) installs the plugin. Before the merge, report this check as open.

After retiring a plugin:

- [ ] Neither registry file has an entry for it.
- [ ] `renames` in `.claude-plugin/marketplace.json` maps it to `null`.
- [ ] **Retired** in `README.md` has its row with the date and what users do instead, and the paragraph under it is true for every row.
- [ ] `claude plugin validate . --strict` and `jq empty .agents/plugins/marketplace.json` exit 0.

After trying a branch:

- [ ] `codex plugin marketplace list` shows the root of `acmelabs` in the Codex home folder, not `~/<name>-local`.
