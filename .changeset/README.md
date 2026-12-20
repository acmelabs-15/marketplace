# Changesets and releases

The marketplace plugin in `plugin/` releases the way todos and brain do, with one difference: it has no `latest` tag (DEC-005).

1. A change to `plugin/` gets a changeset: `bun run changeset`, answer the two prompts, commit the file. A change to the registry files or the README alone needs none.
2. On a push to main with changesets waiting, the release workflow opens a pull request named `ci: Version Packages`. It raises the version in `package.json`, writes `CHANGELOG.md`, and runs `version:sync`, so that both plugin manifests have the same version.
3. Merging it leaves no changesets. The workflow then cuts the tag `v<version>` and a GitHub release with that version's part of the changelog.

Both registry files list the plugin with the relative path `./plugin`, so users get the plugin from this repository's `main`. Claude Code replaces its cached copy only when the version changes (RES-004). So the plugin reaches people when the `ci: Version Packages` pull request is merged, not before.

## Taking a release back

Revert the change on `main` and release again with a higher version. A lower version does not reach users who already have the higher one.
