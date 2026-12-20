// Lint: `bun lint` with Ultracite's Oxlint core preset, as in todos and brain. It also runs the
// rules that need types. Every relaxation below states its reason.
import { defineConfig } from "oxlint";
import core from "ultracite/oxlint/core";

/** `bun lint` has no rules on JSDoc comments, and it fails on a rule that it doesn't have. */
const isKnown = (name: string) => !name.startsWith("jsdoc");

const preset = defineConfig({
  ...core,
  plugins: core.plugins?.filter(isKnown),
  rules: Object.fromEntries(Object.entries(core.rules ?? {}).filter(([name]) => isKnown(name))),
});

export default defineConfig({
  extends: [preset],
  options: { typeAware: true },
  ignorePatterns: [...core.ignorePatterns, "evals/fixtures/**"],
  rules: {
    // As in todos and brain: function declarations, with helpers above their callers.
    "func-style": "off",
    // As in todos and brain: object keys are ordered by meaning.
    "sort-keys": "off",
    // As in todos and brain: files are read and written in order, one after the other.
    "no-await-in-loop": "off",
    "typescript/consistent-type-definitions": ["error", "type"],
    // As in todos: a blank value is an empty text, so a plain `if (text)` is meant.
    "typescript/strict-boolean-expressions": "off",
    // As in todos: it asks for `!` in place of `as`, and `no-non-null-assertion` forbids that.
    "typescript/non-nullable-type-assertion-style": "off",
    // A manifest is read as JSON, which is `unknown` until the code has looked at it.
    "typescript/no-unsafe-type-assertion": "off",
  },
  overrides: [
    {
      // A test says what it expects in one line, and reads its fixtures as JSON, which is `any`.
      files: ["**/__tests__/**"],
      rules: {
        "typescript/no-unsafe-assignment": "off",
        "typescript/no-unsafe-member-access": "off",
        "unicorn/no-await-expression-member": "off",
      },
    },
  ],
});
