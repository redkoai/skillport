import { loadManifest } from "./manifest.js";
import { compileSkill } from "./compiler.js";

export async function runCli(argv) {
  const [command, ...rest] = argv;

  if (!command || command === "help" || command === "--help" || command === "-h") {
    printHelp();
    return;
  }

  const args = parseArgs(rest);
  const manifestPath = args.manifest ?? "skillport.json";

  if (command === "validate") {
    await loadManifest(manifestPath);
    console.log(`Manifest is valid: ${manifestPath}`);
    return;
  }

  if (command === "build") {
    const outDir = args.out ?? "dist";
    const manifest = await loadManifest(manifestPath);
    const files = await compileSkill(manifest, outDir);

    console.log(`SkillPort built ${files.length} files.`);
    for (const file of files) {
      console.log(`- ${file.relativePath}`);
    }
    return;
  }

  throw new Error(`Unknown command: ${command}`);
}

function parseArgs(argv) {
  const parsed = {};

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (!arg.startsWith("--")) {
      continue;
    }

    const key = arg.slice(2);
    const nextValue = argv[index + 1];
    parsed[key] = nextValue && !nextValue.startsWith("--") ? nextValue : true;

    if (parsed[key] === nextValue) {
      index += 1;
    }
  }

  return parsed;
}

function printHelp() {
  console.log(`SkillPort

Usage:
  skillport validate --manifest skillport.json
  skillport build --manifest skillport.json --out dist

Targets:
  universal, codex, claude, cursor, gemini, copilot
`);
}
