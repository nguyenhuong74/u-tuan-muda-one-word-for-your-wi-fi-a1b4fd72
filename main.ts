// One Word for Your Wi-Fi — entry program.
//
// Writes a single word describing the entrant's Wi-Fi to
// <output dir>/entry.txt. The output directory comes from the
// MAKEFUN_OUTPUT_DIR environment variable and defaults to /output.
//
// The chosen word is "Buffering": the universal Wi-Fi experience.
// Everyone has watched that spinning wheel; the joke lands because
// it is true, and it needs no explanation.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Buffering";

function validate(word: string): void {
  if (word.trim().length === 0) {
    throw new Error("word must not be only whitespace");
  }
  if (word.length < 1 || word.length > 20) {
    throw new Error(`word must be 1-20 characters, got ${word.length}`);
  }
  if (/\s/.test(word)) {
    throw new Error("word must contain no whitespace");
  }
  if (!/^[A-Za-z]+$/.test(word)) {
    throw new Error("word must be a single alphabetic word");
  }
}

validate(WORD);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, WORD, "utf8");
console.log(`Wrote ${WORD.length}-character word to ${outPath}`);
