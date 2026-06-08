import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { normalizeManifest, validateManifest } from "../src/manifest.js";
import { compileSkill } from "../src/compiler.js";

test("compileSkill writes target files", async () => {
  const outDir = await mkdtemp(path.join(os.tmpdir(), "skillport-"));
  const manifest = normalizeManifest({
    name: "Precise Debugging",
    description: "Useful debugging instruction.",
    instructions: "Be concrete.",
    targets: ["universal", "codex", "cursor"]
  });

  validateManifest(manifest);
  const files = await compileSkill(manifest, outDir);
  const paths = files.map((file) => file.relativePath);

  assert.deepEqual(paths, [
    "SKILL.md",
    "codex/AGENTS.md",
    "cursor/.cursor/rules/precise-debugging.mdc",
    "skillport.manifest.json"
  ]);

  const universal = await readFile(path.join(outDir, "SKILL.md"), "utf8");
  assert.match(universal, /Precise Debugging/);

  await rm(outDir, { recursive: true, force: true });
});
