# ACMElabs marketplace

The one registry that lists the ACMElabs plugins for Claude Code and Codex. Each plugin lives in its own repository, except the marketplace plugin, which lives in this one.

## Language

### Plugins and repositories

**Marketplace repository**:
The repository `acmelabs-15/marketplace`. It holds the registry files and the marketplace plugin.
_Avoid_: Registry repo, catalog repo

**Marketplace plugin**:
The plugin `marketplace` in `plugin/` of the marketplace repository. Every plugin repository turns it on, so agents there get the rules for a plugin repository.
_Avoid_: Rules plugin, house plugin

**Plugin repository**:
The repository of one ACMElabs plugin, such as `acmelabs-15/brain`. It is a plugin only.
_Avoid_: Plugin repo, source repository

**Plugin folder**:
The folder of a plugin repository that holds the plugin manifest: the repository root, or one folder of it, such as `plugin/` in todos.
_Avoid_: Plugin root, subdir

**Plugin manifest**:
The `plugin.json` that makes a folder a plugin for one host: `.claude-plugin/plugin.json` for Claude Code, `.codex-plugin/plugin.json` for Codex.
_Avoid_: Plugin config

**Host**:
An agent program that installs plugins: Claude Code, Codex, Gemini CLI or Antigravity CLI.
_Avoid_: Client, agent, platform

### The registry

**Marketplace file**:
A `marketplace.json` that lists plugins for one host: `.claude-plugin/marketplace.json` or `.agents/plugins/marketplace.json`.
_Avoid_: Marketplace manifest

**Registry file**:
A marketplace file of the marketplace repository. There is one for each host that has a marketplace.
_Avoid_: Registry, catalog

**Entry**:
The object in a registry file that lists one plugin: its name, description and source.
_Avoid_: Listing, record

**Source**:
The part of an entry that says where a host gets the plugin: a full `https://` URL, the `latest` ref and, for a plugin folder that is not the root, its `path`. The marketplace plugin's source is the relative path `./plugin`.
_Avoid_: Origin, location

**Install name**:
The name a user installs a plugin by, `<plugin>@<marketplace>`, such as `brain@acmelabs`.
_Avoid_: Plugin ID, selector

**`latest` tag**:
The git tag in a plugin repository that each release that is not a pre-release moves to its commit. Every entry follows it.
_Avoid_: Release tag, stable tag

**Retired plugin**:
A plugin that no registry file lists any more. Its name maps to `null` in `renames`, and the README lists it under **Retired**.
_Avoid_: Deprecated plugin, removed plugin
