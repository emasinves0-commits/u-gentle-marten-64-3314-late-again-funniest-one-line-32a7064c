// Late Again: Funniest One-Line Excuse (make.fun bounty entry)
// Writes the entry line to entry.txt inside the output directory the
// grader hands us (MAKEFUN_OUTPUT_DIR), falling back to ./output next
// to this script when the variable is absent. The text is a single
// line of 135 characters, inside the 1-159 character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Sorry I'm late — the blood donation van took my pint, then kept me seated for observation because I looked, in their words, \"dramatic.\"";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
