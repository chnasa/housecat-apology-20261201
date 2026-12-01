import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The housecat's one-line apology, R3 rework (final): no regret — the
// cat spilled the coffee onto the keyboard because the mouse attacked
// first. The punch lands in the last two words: attacked first.
const LINE =
  "Sorry, I spilled your coffee on the keyboard, but the mouse attacked first.";

// The sealed gate: UTF-8 text of 1 to 200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
