import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The housecat's one-line apology, R2 rework: no regret — the Ctrl key
// kept bragging, so one paw spilled the coffee onto the keyboard, on
// purpose. The punch lands in the last two words.
const LINE =
  "Sorry, the Ctrl key kept bragging, so I spilled coffee on the keyboard with one paw, on purpose.";

// The sealed gate: UTF-8 text of 1 to 200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
