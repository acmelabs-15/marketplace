---
name: adding-and-retiring-plugins
description: "Adds a plugin to the ACMElabs marketplace or retires one, with the rules that every ACMElabs plugin repository follows. Use when you change an entry in either marketplace.json, list or retire a plugin, try a plugin branch before its release, or find a marketplace.json in a plugin repository, even for a one-line edit."
---

# Adding and Retiring Plugins

## Overview

Every ACMElabs plugin installs only as `<name>@acmelabs`, from the registry files in this repository, and its own repository is a plugin only. A wrong entry breaks the install for every user, and a plugin repository with a marketplace file of its own gives users a second install name that stops getting updates.

## When to Use

- Adding a plugin to `.claude-plugin/marketplace.json` or `.agents/plugins/marketplace.json`.
- Changing an entry: its source, its description, its keywords or the hosts that list it.
- Retiring a plugin, or moving its users to another plugin.
- Trying a plugin branch in Claude Code or Codex before the plugin's release.
- Reviewing a plugin repository that has a `marketplace.json` of its own.

**NOT for:** a release of a plugin. The plugin's own repository moves its `latest` tag, and this repository needs no commit. Gemini CLI and Antigravity CLI also need no change here: they install from the plugin's repository URL.

## The Rules for a Plugin Repository

Every ACMElabs plugin repository follows these rules. Check them before you add an entry, and when you change one.

1. **A plugin repository is a plugin only.** It holds no `.claude-plugin/marketplace.json` and no `.agents/plugins/marketplace.json`. Claude Code and Codex install it only as `<name>@acmelabs` from this repository. Source: brain DEC-222, todos DEC-068.
2. **The plugin manifest is at the root of the plugin folder.** That is `.claude-plugin/plugin.json` for Claude Code and `.codex-plugin/plugin.json` for Codex. The plugin folder is the repository root, or one folder of it, such as `plugin/` in todos.
3. **A release moves the `latest` tag.** Each release that is not a pre-release moves the tag to its commit. The tag exists before the plugin gets an entry here.
4. **A plugin with npm packages for development uses a plugin folder.** Claude Code installs the npm packages of a plugin whose root has a `package.json` and a lockfile, also the ones for development. A plugin folder without them keeps the install small.

A plugin repository that still has its own marketplace file moves in its own repository first. Todos did it in two steps (DEC-068): one release with the file still there, whose entry tells `<name>@<name>` users how to move; then a release without the file. Users of `<name>@<name>` get no updates after the file goes.

## Choose the Task

```
What do you change?
    ├── A new plugin, or an entry → Adding a Plugin
    │       └── Step 1 finds a marketplace.json, or no latest tag → stop: the fix goes in the plugin repository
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

The first command prints one commit. The last command prints no `marketplace.json`, and it prints a `plugin.json` for each host that the plugin supports. When one of these fails, stop: the fix goes in the plugin repository (see the rules above).

### Step 2: Choose the source

| The plugin folder is | Source |
|---|---|
| The repository root | `{ "source": "url", "url": "https://github.com/acmelabs-15/<name>.git", "ref": "latest" }` |
| One folder of the repository | `{ "source": "git-subdir", "url": "https://github.com/acmelabs-15/<name>.git", "path": "<folder>", "ref": "latest" }` |

Write the URL in full, with `https://` and `.git`. Claude Code resolves the `owner/repo` shorthand to an SSH remote, which fails on a machine with no key loaded. Use `ref: latest` and add no `version` key: the tag decides what installs, and a version string here goes stale at the next release.

### Step 3: Add the entries

Add one entry to each registry file whose host the plugin supports, that is, each host that has a `plugin.json` in Step 1:

| File | Host | Fields, in this order |
|---|---|---|
| `.claude-plugin/marketplace.json` | Claude Code | `name`, `description`, `author`, `homepage`, `repository`, `keywords`, `source` |
| `.agents/plugins/marketplace.json` | Codex | `name`, `description`, `source`, `keywords` |

Copy the shape of an entry that is already there. `name` is the name in the plugin's `plugin.json`. `description` is one sentence, the same in both files. In `.claude-plugin/marketplace.json`, `homepage` and `repository` are the repository URL without `.git`.

### Step 4: Add the plugin to the README

Add a row to the **Plugins** table of `README.md`: the name, linked to the repository, then the description and the hosts, as in "For Claude Code and the Claude app only."

### Step 5: Validate and install

```bash
claude plugin validate . --strict
jq empty .agents/plugins/marketplace.json
```

Both commands exit 0. After the merge, install the plugin as a user does, in each host that lists it:

```bash
claude plugin marketplace update acmelabs
claude plugin install <name>@acmelabs
codex plugin marketplace upgrade acmelabs
codex plugin add <name>@acmelabs
```

## Trying a Branch Before a Release

A branch reaches no user until a release moves `latest`. To try it first, load a clone of the branch. `<plugin folder>` is the clone, or the folder in the entry's `path`.

**Claude Code:** start a session with the plugin folder. The plugin then has the name `<name>@inline`.

```bash
claude --plugin-dir <plugin folder>
```

**Codex:** make a local marketplace folder that holds a link to the plugin folder. Codex takes a `local` source path only inside the marketplace folder, so a path out of it lists no plugin. Source: brain RES-318.

```bash
mkdir -p ~/<name>-local/.agents/plugins
ln -sfn <plugin folder> ~/<name>-local/<name>
printf '%s\n' '{ "name": "acmelabs", "plugins": [ { "name": "<name>", "source": { "source": "local", "path": "./<name>" } } ] }' > ~/<name>-local/.agents/plugins/marketplace.json
codex plugin marketplace remove acmelabs
codex plugin marketplace add ~/<name>-local
codex plugin add <name>@acmelabs
```

Codex refuses a second marketplace with the name `acmelabs`, so the commands remove the GitHub one first. Codex copies the plugin into its cache at the install: after a change on the branch, remove the plugin and add it again. When you are done, remove the local marketplace and add `acmelabs-15/marketplace` again.

## Retiring a Plugin

1. Remove the plugin's entry from each registry file that lists it.
2. In `.claude-plugin/marketplace.json`, add `"<name>": null` to the `renames` map. A user who still has the plugin enabled then sees that it was removed.
3. In `README.md`, remove the row from **Plugins** and add a row to **Retired**: the name, the date it was retired, and what users do instead ("Nothing replaces it." when nothing does).
4. Read the paragraph under **Retired** again, and keep it true for every row. It says, for example, that the repositories are gone.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "The plugin's own marketplace file is a useful fallback." | It gives users a second install name, and each release syncs two more files. Brain's statusline also ignores the project settings under `brain@brain` (RES-318). Remove the file in the plugin repository, as DEC-222 and DEC-068 did. |
| "I list it now; the plugin repository gets cleaned up later." | Users who install from the plugin's own file now are users who stop getting updates later. Stop at Step 1 and fix the plugin repository first, also when someone asks for the entry today. |
| "`acmelabs-15/<name>` is shorter and works on my machine." | Claude Code resolves it to an SSH remote, which fails for every user with no SSH key loaded. Write the full `https://` URL. |
| "A version string tells users what they get." | The `latest` tag decides what installs, and a second copy of the version goes stale at the next release. Use `ref: latest` alone. |
| "Listing it for Codex too costs nothing." | A Codex entry for a plugin with no `.codex-plugin/plugin.json` gives Codex users an install that does not work. List a host only when Step 1 shows its manifest. |
| "The tag comes with the first release; I list the plugin now." | With no `latest` tag, every install of the entry fails. Add the entry after the first release. |
| "The JSON looks right; validation is overkill." | One missing comma breaks the registry file for every plugin in it. Run both Step 5 commands. |
| "It works with `--plugin-dir`, so Codex works too." | Codex loads the plugin from a copy in its cache, through a different manifest. Try the branch in each host that lists the plugin. |
| "A retired plugin only needs its entry removed." | Without `"<name>": null` in `renames`, a user who has it enabled gets no message that it was removed. Add the `null`. |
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

## Verification

After adding or changing a plugin:

- [ ] `git ls-remote` shows a `latest` tag for the plugin repository.
- [ ] At that tag, the plugin repository has no `marketplace.json` and has a `plugin.json` for each host it is listed for.
- [ ] Each entry uses a full `https://` URL ending in `.git`, `ref: latest` and no `version` key.
- [ ] The `name` and `description` are the same in both registry files, and the README row starts with that description.
- [ ] `claude plugin validate . --strict` and `jq empty .agents/plugins/marketplace.json` exit 0.
- [ ] After the merge, `claude plugin install <name>@acmelabs` (and `codex plugin add <name>@acmelabs` for Codex) installs the plugin.

After retiring a plugin:

- [ ] Neither registry file has an entry for it.
- [ ] `renames` in `.claude-plugin/marketplace.json` maps it to `null`.
- [ ] **Retired** in `README.md` has its row with the date and what users do instead, and the paragraph under it is true for every row.
- [ ] `claude plugin validate . --strict` and `jq empty .agents/plugins/marketplace.json` exit 0.
