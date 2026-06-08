import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { TARGETS } from "./targets.js";

export async function compileSkill(manifest, outDir) {
  const absoluteOutDir = path.resolve(outDir);
  const files = [];

  for (const targetName of manifest.targets) {
    const target = TARGETS[targetName];
    const relativeFilePath = typeof target.filePath === "function"
      ? target.filePath(manifest)
      : target.filePath;
    const absoluteFilePath = path.join(absoluteOutDir, relativeFilePath);
    const content = target.render(manifest);

    await mkdir(path.dirname(absoluteFilePath), { recursive: true });
    await writeFile(absoluteFilePath, content);

    files.push({
      target: targetName,
      label: target.label,
      path: absoluteFilePath,
      relativePath: relativeFilePath
    });
  }

  const manifestCopyPath = path.join(absoluteOutDir, "skillport.manifest.json");
  await writeFile(manifestCopyPath, `${JSON.stringify(manifest, null, 2)}\n`);
  files.push({
    target: "manifest",
    label: "Normalized manifest",
    path: manifestCopyPath,
    relativePath: "skillport.manifest.json"
  });

  return files;
}
