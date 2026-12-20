# Capabilities

What work in this repo needs beyond brain itself: toolchain checks, library skills and MCP servers. The capability check in brain's protocol reads this file. setup-brain wrote it from the repo's files; the toolchain rows came by hand with the adding-and-retiring-plugins skill. Each version is the one the skill was checked with, not a proven minimum. Keep it current by hand as the repo changes.

## Toolchain

A check passes when the command prints a version inside its range, a semver range.

| Command | Version | From |
|---|---|---|
| `claude --version` | `>=2.1.345` | the version that checked the skill's Step 5 and loaded it (DEC-002) |
| `codex --version` | `>=0.166.0` | the version that checked the Codex steps (brain RES-318) and loaded the skill |
| `jq --version` | `>=1.8.2` | Step 5 of the skill |
| `node --version` | `>=24` | the agent-skills eval scripts (DEC-001) |

## Library skills

Load a library's skills before you write code that uses the library. `plugin:*` means every skill of that plugin.

| Library | Skills |
|---|---|

## Servers

`Prove with` names the read-only call that shows the server answers. Put the server's own tool there when you know it.

| Server | Configured in | Prove with |
|---|---|---|
