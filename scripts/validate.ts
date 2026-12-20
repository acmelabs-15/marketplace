/**
 * Runs Claude Code's own checks: bun run validate. It checks the Claude Code registry file
 * (`.claude-plugin/marketplace.json`) and the marketplace plugin in `plugin/`, each with
 * warnings as errors, and the Codex registry file as JSON.
 */
import { $ } from "bun";

if (!Bun.which("claude")) {
  console.error(
    "claude is not on the PATH. Install Claude Code first: bun add -g @anthropic-ai/claude-code",
  );
  process.exit(1);
}

let failed = false;
for (const target of [".", "plugin"]) {
  const { exitCode } = await $`claude plugin validate ${target} --strict`.nothrow();
  failed ||= exitCode !== 0;
}
try {
  JSON.parse(await Bun.file(".agents/plugins/marketplace.json").text());
} catch (error) {
  console.error(`.agents/plugins/marketplace.json is not valid JSON: ${String(error)}`);
  failed = true;
}
process.exitCode = failed ? 1 : 0;
