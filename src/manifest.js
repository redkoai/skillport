import { readFile } from "node:fs/promises";
import path from "node:path";
import { TARGET_NAMES } from "./targets.js";

export async function loadManifest(manifestPath) {
  const absolutePath = path.resolve(manifestPath);
  const raw = await readFile(absolutePath, "utf8");
  const manifest = JSON.parse(raw);
  const normalized = normalizeManifest(manifest);
  validateManifest(normalized);
  return normalized;
}

export function normalizeManifest(manifest) {
  return {
    name: manifest.name,
    slug: manifest.slug ?? slugify(manifest.name ?? ""),
    version: manifest.version ?? "0.1.0",
    description: manifest.description,
    author: manifest.author ?? "",
    license: manifest.license ?? "MIT",
    targets: manifest.targets ?? ["universal", "codex", "claude", "cursor", "gemini", "copilot"],
    whenToUse: manifest.whenToUse ?? [],
    instructions: manifest.instructions ?? "",
    inputs: manifest.inputs ?? [],
    outputs: manifest.outputs ?? [],
    qualityChecks: manifest.qualityChecks ?? [],
    safety: manifest.safety ?? []
  };
}

export function validateManifest(manifest) {
  const errors = [];

  for (const field of ["name", "slug", "version", "description", "instructions"]) {
    if (!manifest[field] || typeof manifest[field] !== "string") {
      errors.push(`Missing string field: ${field}`);
    }
  }

  for (const field of ["targets", "whenToUse", "inputs", "outputs", "qualityChecks", "safety"]) {
    if (!Array.isArray(manifest[field])) {
      errors.push(`Field must be an array: ${field}`);
    }
  }

  for (const target of manifest.targets ?? []) {
    if (!TARGET_NAMES.includes(target)) {
      errors.push(`Unsupported target "${target}". Supported targets: ${TARGET_NAMES.join(", ")}`);
    }
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(manifest.slug ?? "")) {
    errors.push("Slug must use lowercase letters, numbers, and hyphens.");
  }

  if (errors.length > 0) {
    throw new Error(`Invalid manifest:\n- ${errors.join("\n- ")}`);
  }

  return true;
}

function slugify(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
