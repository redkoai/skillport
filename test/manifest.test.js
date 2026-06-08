import test from "node:test";
import assert from "node:assert/strict";
import { normalizeManifest, validateManifest } from "../src/manifest.js";

test("normalizeManifest derives a slug", () => {
  const manifest = normalizeManifest({
    name: "Precise Debugging",
    description: "Useful debugging instruction.",
    instructions: "Be concrete."
  });

  assert.equal(manifest.slug, "precise-debugging");
});

test("validateManifest accepts a minimal valid manifest", () => {
  const manifest = normalizeManifest({
    name: "Precise Debugging",
    description: "Useful debugging instruction.",
    instructions: "Be concrete."
  });

  assert.equal(validateManifest(manifest), true);
});

test("validateManifest rejects unsupported targets", () => {
  const manifest = normalizeManifest({
    name: "Precise Debugging",
    description: "Useful debugging instruction.",
    instructions: "Be concrete.",
    targets: ["unknown-agent"]
  });

  assert.throws(() => validateManifest(manifest), /Unsupported target/);
});
