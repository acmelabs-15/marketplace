import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";

import { manifests, syncVersions } from "../version-sync";

const claude = "plugin/.claude-plugin/plugin.json";
const codex = "plugin/.codex-plugin/plugin.json";

let work: string;

async function fixture(
  name: string,
  version: string,
  drift?: Record<string, string>,
): Promise<string> {
  const root = `${work}/${name}`;
  await mkdir(root, { recursive: true });
  await Bun.write(
    `${root}/package.json`,
    `${JSON.stringify({ name: "@acmelabs/marketplace", version }, null, 2)}\n`,
  );
  for (const path of [claude, codex]) {
    await mkdir(`${root}/${path}`.replace(/\/[^/]+$/u, ""), { recursive: true });
    const text =
      drift?.[path] ?? `${JSON.stringify({ name: "marketplace", version: "0.0.1" }, null, 2)}\n`;
    await Bun.write(`${root}/${path}`, text);
  }
  return root;
}

beforeAll(async () => {
  work = await mkdtemp(`${tmpdir()}/marketplace-version-`);
});

afterAll(async () => {
  await rm(work, { recursive: true, force: true });
});

describe("syncVersions", () => {
  test("names both manifests of the marketplace plugin, and they exist (DEC-003)", async () => {
    expect(manifests.map((m) => m.path)).toEqual([claude, codex]);
    for (const path of [claude, codex]) {
      expect(await Bun.file(`${import.meta.dir}/../../../${path}`).exists()).toBe(true);
    }
  });

  test("writes package.json's version into both manifests", async () => {
    const root = await fixture("write", "1.2.3");
    expect(await syncVersions(root, false)).toEqual([claude, codex]);
    for (const path of [claude, codex]) {
      expect((await Bun.file(`${root}/${path}`).json()).version).toBe("1.2.3");
    }
  });

  test("check mode lists the drifted files and writes nothing", async () => {
    const root = await fixture("check", "1.2.3");
    const before = await Bun.file(`${root}/${codex}`).text();
    expect(await syncVersions(root, true)).toEqual([claude, codex]);
    expect(await Bun.file(`${root}/${codex}`).text()).toBe(before);
  });

  test("check mode passes on a synced tree, and a second write is byte-identical", async () => {
    const root = await fixture("stable", "1.2.3");
    await syncVersions(root, false);
    const first = await Bun.file(`${root}/${claude}`).text();
    expect(await syncVersions(root, true)).toEqual([]);
    await syncVersions(root, false);
    expect(await Bun.file(`${root}/${claude}`).text()).toBe(first);
    expect(first.endsWith("\n")).toBe(true);
  });

  test("a manifest without the version field is an error naming it", async () => {
    const root = await fixture("missing", "1.2.3", {
      [codex]: `${JSON.stringify({ name: "marketplace" })}\n`,
    });
    await expect(syncVersions(root, true)).rejects.toThrow(`${codex} has no version field`);
  });
});
