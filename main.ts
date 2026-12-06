// Friday Ship Lie-Off entry
// Prints my one-liner to entry.txt where the grader expects it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'll just ship it: the tests I didn't run were almost certainly the passing kind, and Monday Me is great under pressure.";

function resolveTargetPath(): { outDir: string; target: string } {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = join(outDir, "entry.txt");
  return { outDir, target };
}

function writeEntry(target: string, content: string): void {
  writeFileSync(target, content, "utf8");
}

function main(): void {
  const { outDir, target } = resolveTargetPath();
  // Make sure the folder exists before writing.
  mkdirSync(outDir, { recursive: true });

  writeEntry(target, line + "\n");
  console.log(`wrote ${line.length} chars to ${target}`);
}

main();
