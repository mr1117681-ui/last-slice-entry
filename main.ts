// Last Slice, One Line — entry program.
//
// Writes a single first-person line, spoken by the last slice of pizza
// left in the box that nobody took, to /output/entry.txt.
// Deterministic, no network, no wall clock at runtime.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: one everyday scene (the box after the party),
// one concrete detail (3 a.m., the fridge), and the twist at the end.
const LINE =
  "I've been sitting in this box since the party ended, and at 3 a.m. I got promoted: I'm now head of fridge security.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
// Write the line exactly, with no trailing newline, so the gate counts
// precisely the line's own characters (115 of the 140 allowed).
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
