---
name: publishing-plugins
description: "Keeps an ACMElabs plugin repository a plugin only and adds or retires its entry in the ACMElabs marketplace. Use when you work on an ACMElabs plugin's manifests, install steps or settings, try a plugin branch, change an entry in either marketplace.json, or find a marketplace.json in a plugin repository, even for a one-line edit."
---

# Publishing Plugins

## Overview

Every ACMElabs plugin installs in Claude Code and Codex only as `<name>@acmelabs`, from the registry files of the marketplace repository `acmelabs-15/marketplace`. Its plugin repository is a plugin only. A wrong entry breaks the install for every user. A marketplace file in a plugin repository gives users a second install name, and that name gets no updates after the file goes.

## When to Use

- Working in an ACMElabs plugin repository on its plugin manifests, its install steps, its settings or how a release moves `latest`.
- Adding a plugin to `.claude-plugin/marketplace.json` or `.agents/plugins/marketplace.json` of the marketplace repository.
- Changing an entry: its source, its description, its keywords or the registry files that list it.
- Retiring a plugin, or moving its users to another plugin.
- Trying a plugin branch in Claude Code or Codex before the plugin's release.
- Finding a `marketplace.json` in a plugin repository.

**NOT for:** running a release. The plugin repository's own release process does that, and the marketplace repository needs no commit for it. Gemini CLI and Antigravity CLI also need no entry: they install from the plugin repository URL.

## The Rules for a Plugin Repository

Every ACMElabs plugin repository follows these rules. Check them when you work in one, before you add its entry, and when you change its entry.

1. **A plugin repository is a plugin only.** It holds no `.claude-plugin/marketplace.json` and no `.agents/plugins/marketplace.json`, and its install steps name only `<name>@acmelabs` from `acmelabs-15/marketplace`. A second install name adds files that each release keeps in step. Its users lose updates when the file goes (brain DEC-222, todos DEC-068).
2. **The plugin manifest is at the root of the plugin folder.** That is `.claude-plugin/plugin.json` for Claude Code and `.codex-plugin/plugin.json` for Codex. The plugin folder is the repository root, or one folder of it, such as `plugin/` in todos. A host reads the plugin from the folder that the entry's source names, so a manifest anywhere else does not load.
3. **A release moves the `latest` tag.** Each release that is not a pre-release moves the tag to its commit. Every entry follows the tag, so the tag exists before the plugin gets an entry.
4. **A plugin with npm packages for development uses a plugin folder.** Claude Code installs all npm packages of a plugin folder that holds a `package.json` and a lockfile. That includes the development packages, so a plugin folder without these files keeps the install small. Brain is exempt for now: leave its plugin as it is, and do not report it (marketplace DEC-004).
5. **The plugin repository turns on `marketplace@acmelabs`.** Its `.claude/settings.json` holds the lines below, as the marketplace repository's does. The lines turn the plugin on but do not install it: each person runs `claude plugin install marketplace@acmelabs --scope project` once in each clone (brain DEC-223). Claude Code then gives this skill to every agent at work in it. Codex does not read this file.

```json
{
  "enabledPlugins": { "marketplace@acmelabs": true },
  "extraKnownMarketplaces": {
    "acmelabs": { "source": { "source": "github", "repo": "acmelabs-15/marketplace" } }
  }
}
```

The `marketplace` plugin itself is the one exception to rules 1 and 3. It lives in `plugin/` of the marketplace repository, and both registry files list it with a relative path. It has no `latest` tag: a change to it reaches users when its version goes up, and a changeset raises it (marketplace DEC-003, DEC-005).

## Choose the Task

```
What do you change?
    ├── A plugin repository → Keeping a Plugin Repository Ready
    ├── A new plugin, or an entry → Adding a Plugin
    │       CLONE → CHECK TAG → SOURCE → ENTRIES → README → VALIDATE
    │       └── Step 2 finds a marketplace.json, or no latest tag → stop and report
    ├── A branch to try before its release → Trying a Branch Before a Release
    └── A plugin that goes away → Retiring a Plugin
```

## Keeping a Plugin Repository Ready

Do these steps in the plugin repository.

1. List the marketplace files, the plugin manifests and the settings:

   ```bash
   git ls-files | grep -E '(^|/)(marketplace|plugin)\.json$|^\.claude/settings\.json$'
   ```

   The output shows no `marketplace.json`, a `plugin.json` for each host that the plugin supports, and `.claude/settings.json`. Count only the manifests in the plugin folder; a `plugin.json` elsewhere is not a host manifest.
2. When a `marketplace.json` is there, remove it in two releases. The first release keeps the file; its entry says that the plugin moved, and the release notes give the commands. The second release removes the file. After it, users of `<name>@<name>` get no updates (todos DEC-068).
3. Make the install steps in the README name only `<name>@acmelabs`, with the marketplace added from `acmelabs-15/marketplace`.
4. Add the lines of rule 5 to `.claude/settings.json`. Keep every other key in the file. Give the user the install command of rule 5, because the lines alone install nothing.
5. Check rule 4. Brain is exempt (marketplace DEC-004). In any other plugin repository, this command prints no lockfile next to a `package.json`:

   ```bash
   ls <plugin folder> | grep -E '^(package\.json|package-lock\.json|bun\.lock|pnpm-lock\.yaml|yarn\.lock)$'
   ```

   When it prints `package.json` and a lockfile, move the plugin into a folder without them. Then change the entry's source to `git-subdir` with that `path`, in the marketplace repository (Adding a Plugin, Step 3).
6. Before the first release, read how the repository moves its `latest` tag. With no such step, the plugin cannot get an entry (rule 3).

## Adding a Plugin

### Step 1: Work in a clone of the marketplace repository

The registry files are in `acmelabs-15/marketplace`. From a plugin repository, clone it and make a branch; the change goes in a pull request there. In the marketplace repository already, make the branch only:

```bash
git clone https://github.com/acmelabs-15/marketplace.git /tmp/marketplace
git -C /tmp/marketplace switch -c add-<name>
```

### Step 2: Check the plugin repository at its `latest` tag

The tag is what installs, so check the tag, not the default branch:

```bash
git ls-remote --tags https://github.com/acmelabs-15/<name>.git latest
git clone --quiet https://github.com/acmelabs-15/<name>.git /tmp/<name>
git -C /tmp/<name> ls-tree -r --name-only latest | grep -E '(^|/)(marketplace|plugin)\.json$'
```

The first command prints one commit. The last command prints no `marketplace.json`, and it prints a `plugin.json` for each host that the plugin supports. Count only the manifests in the plugin folder. When one of these fails, stop. Change no registry file and no file of the plugin repository, and report:

```
STOP: <name> is not ready for an entry.
FOUND: <path of the marketplace.json at latest>, no latest tag, or no plugin manifest
RULE: a plugin repository is a plugin only, every entry follows its latest tag, and each listed host has a plugin manifest
→ Fix it in <name> and release it; then add the entry.
```

### Step 3: Choose the source

| The plugin folder is | Source |
|---|---|
| The repository root | `{ "source": "url", "url": "https://github.com/acmelabs-15/<name>.git", "ref": "latest" }` |
| One folder of the repository | `{ "source": "git-subdir", "url": "https://github.com/acmelabs-15/<name>.git", "path": "<folder>", "ref": "latest" }` |

Write the URL in full, with `https://` and `.git`. Claude Code resolves `owner/repo` shorthand to an SSH remote, which fails on a machine with no SSH key loaded. Set `ref` to `latest`. Add no `version` key: the tag decides what installs, and a version string here goes stale at the next release.

### Step 4: Add the entries

Add one entry to the registry file of each host that has a plugin manifest in Step 2:

| File | Host | Fields |
|---|---|---|
| `.claude-plugin/marketplace.json` | Claude Code | `name`, `description`, `author`, `homepage`, `repository`, `keywords`, `source` |
| `.agents/plugins/marketplace.json` | Codex | `name`, `description`, `source`, `keywords` |

Copy the fields and their order from an entry that is already there, so that all entries read alike. `name` is the name in the plugin manifest. `description` is one sentence, the same in both files. In `.claude-plugin/marketplace.json`, `homepage` and `repository` are the plugin repository URL without `.git`. For a change to the `marketplace` plugin itself, add a changeset instead (`bun run changeset` in the marketplace repository). The release workflow then raises the version in both of its plugin manifests; its entries keep `./plugin`.

### Step 5: Add the plugin to the README

Add a row to the **Plugins** table of the marketplace repository's `README.md`. The first cell is the plugin name, linked to the plugin repository. The second cell is the entry's description, then the hosts, for example "For Claude Code and the Claude app only."

### Step 6: Validate and install

In the marketplace repository:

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

A branch reaches no user until a release moves `latest`. To try it first, clone the branch. `<plugin folder>` is `<clone>`, or `<clone>/<path>` when the entry has a `path`.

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

Do these steps in a clone of the marketplace repository (Step 1 of Adding a Plugin).

1. Remove the plugin's entry from each registry file that lists it.
2. In `.claude-plugin/marketplace.json`, add `"<name>": null` to the `renames` map. A user who still has the plugin turned on then sees that it was removed.
3. In `README.md`, remove the plugin's row from **Plugins**. Add a row to **Retired** with the name, the date and what users do instead. When nothing replaces the plugin, write "Nothing replaces it."
4. Read the paragraph under **Retired** again, and make it true for every row. It says, for example, that the repositories of the retired plugins are gone.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "The plugin's own marketplace file is a useful fallback." | It gives users a second install name, and each release keeps two more files in step. Under `brain@brain`, Brain's statusline reads only the user settings (brain RES-318). Remove the file in two releases, as todos did (todos DEC-068). |
| "I list it now; the plugin repository gets cleaned up or tagged later." | Users who install from the plugin's own file now stop getting updates later, and with no `latest` tag every install of the entry fails. Stop at Step 2 and report, also when someone asks for the entry today. |
| "I delete the marketplace file in one go." | Users of `<name>@<name>` then never see a release that tells them to move. Keep the file for one release with the moved note first. |
| "`acmelabs-15/<name>` and a version string make the entry clearer." | Claude Code resolves the shorthand to an SSH remote, which fails with no SSH key loaded, and a second copy of the version goes stale at the next release. Write the full `https://` URL, set `ref` to `latest`, and add no `version`. |
| "The settings lines turn the plugin on, so it is installed." | Claude Code reports a plugin that is on but not installed, and gives no agent its skill (brain DEC-223). Give the install command of rule 5, to run once in each clone. |
| "The settings lines are noise; agents find the rules anyway." | Without them, a Claude Code agent in the plugin repository gets this skill only if its user turned the plugin on, so most agents miss the rules. Add the lines of rule 5. |
| "This plugin is small; its root folder is fine as the plugin." | With a `package.json` and a lockfile there, every user installs the development packages too. Move the plugin into a folder without them (rule 4). Brain is exempt (marketplace DEC-004). |
| "Listing it for Codex too costs nothing." | A Codex entry for a plugin with no `.codex-plugin/plugin.json` gives Codex users an install that does not work. Add an entry only where Step 2 shows the host's plugin manifest. |
| "The JSON looks right, so the plugin installs." | One missing comma breaks the registry file for every plugin in it, and a valid file still does not prove the install. Run both Step 6 commands, and after the merge install the plugin in each host. |
| "It works with `--plugin-dir`, so Codex works too." | Codex loads the plugin from a copy in its cache, through a different plugin manifest. Try the branch in each host whose registry file lists the plugin. |
| "Removing the entry retires the plugin." | Without `"<name>": null` in `renames`, a user who has it turned on gets no message, and the **Retired** paragraph can turn false with the new row. Do all four Retiring steps. |
| "The README can wait." | The README is how people find the plugins, so an entry with no row, or a row with no entry, tells them something false. Change the README in the same commit. |

## Red Flags

- A `marketplace.json` in a plugin repository, or install steps that name `<name>@<name>`
- A plugin repository whose `.claude/settings.json` does not turn on `marketplace@acmelabs`
- An entry added "for now", while the plugin repository still has its own marketplace file
- A `version` key in a registry entry
- A registry entry source with `github`, `owner/repo` shorthand or an SSH URL
- A `ref` other than `latest`, such as a branch name or `v1.2.0`
- An entry in only one registry file, for a plugin that has manifests for both hosts
- A plugin in a registry file with no row in **Plugins**, or the reverse
- A retired plugin with no `null` in `renames`, or with no row in **Retired**
- A commit in the marketplace repository for a release of a plugin that lives in its own repository
- A change to `plugin/` of the marketplace repository with no changeset in `.changeset/`, or a `version` raised by hand
- A plugin folder with a `package.json` and a lockfile, in a plugin repository other than brain
- A Codex session after a branch try that still uses the local marketplace

## Verification

After working on a plugin repository:

- [ ] `git ls-files` shows no `marketplace.json`, or the reply names the release that removes it.
- [ ] There is a plugin manifest for each host the plugin supports, at the root of the plugin folder.
- [ ] The README install steps name only `<name>@acmelabs` from `acmelabs-15/marketplace`.
- [ ] `.claude/settings.json` turns on `marketplace@acmelabs` and names the `acmelabs` marketplace.
- [ ] The reply gives `claude plugin install marketplace@acmelabs --scope project`, to run once in each clone.
- [ ] The command of Keeping step 5 prints no `package.json` with a lockfile, or the repository is brain (marketplace DEC-004).

After adding or changing a plugin:

- [ ] `git ls-remote` shows a `latest` tag for the plugin repository.
- [ ] At that tag, the plugin repository has no `marketplace.json` and has a plugin manifest for each host whose registry file lists it.
- [ ] Each entry uses a full `https://` URL ending in `.git`, `ref: latest` and no `version` key.
- [ ] Each entry has the fields and the order of the entries already in its file; `homepage` and `repository` have no `.git`.
- [ ] The `name` and `description` are the same in both registry files, and the README row starts with that description.
- [ ] `claude plugin validate . --strict` and `jq empty .agents/plugins/marketplace.json` exit 0 in the marketplace repository.
- [ ] For a change to `plugin/` of the marketplace repository: `git diff main --name-only -- .changeset` shows a new changeset, and `bun run check` passes.
- [ ] After the merge, `claude plugin install <name>@acmelabs` (and `codex plugin add <name>@acmelabs` for Codex) installs the plugin. Before the merge, report this check as open.

After retiring a plugin:

- [ ] Neither registry file has an entry for it.
- [ ] `renames` in `.claude-plugin/marketplace.json` maps it to `null`.
- [ ] **Retired** in `README.md` has its row with the date and what users do instead, and the paragraph under it is true for every row.
- [ ] `claude plugin validate . --strict` and `jq empty .agents/plugins/marketplace.json` exit 0.

After trying a branch:

- [ ] `codex plugin marketplace list` shows the root of `acmelabs` in the Codex home folder, not `~/<name>-local`.
