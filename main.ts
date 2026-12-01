// Release Notes From Real Life — entry writer (v2).
// Writes a single brutally honest changelog line to entry.txt.
// Deterministic: no network, no randomness, no input besides the
// output directory. Node 22, no dependencies.
//
// The entry line is exactly 95 characters, one line, no trailing
// newline. The program refuses to write anything else: it checks
// the line's length and shape first, then verifies the bytes it
// wrote round-trip before exiting.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "v0.0.2 — Fixed: chair no longer doubles as wardrobe. Regression: wardrobe now doubles as chair.";

// Guard: the gate accepts 1-160 chars, one line, not only whitespace.
if ([...ENTRY].length !== 95) {
  throw new Error(`entry must be 95 chars, got ${[...ENTRY].length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

// Verify the exact bytes landed on disk.
if (readFileSync(target, "utf8") !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
