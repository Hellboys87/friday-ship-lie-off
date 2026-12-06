// Friday Ship Lie-Off entry
// Prints my one-liner to entry.txt where the grader expects it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'll just ship it: the tests I didn't run were almost certainly the passing kind, and Monday Me is great under pressure.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // Make sure the folder exists before writing.
  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, "entry.txt");
  writeFileSync(target, line + "\n", "utf8");
  console.log(`wrote ${line.length} chars to ${target}`);
}

main();
