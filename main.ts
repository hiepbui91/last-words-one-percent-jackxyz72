// Last Words at One Percent — make.fun bounty entry (program/v1).
// The program writes exactly one line: the last words of a phone battery
// at 1% to its owner, before the screen goes black.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, plain text, no label or stage direction — the battery speaks.
const LINE =
  "I held 1% through your alarm and your shower playlist. The charger was in your bag the whole time. Goodbye.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate requires 1-200 characters of non-whitespace UTF-8 text.
// Fail loudly here rather than submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-200 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
