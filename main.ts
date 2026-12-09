// Funniest "I'm Not a Robot" Proof Wins — entry program.
// Writes one sentence (a proof of humanity) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22 stdlib only. No trailing newline: the file must be byte-identical
// to the entry string below.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Last Tuesday I apologized to a mannequin for bumping into it, then waited for it to say 'no worries' before I walked away.";

// Gate (mirrors the competition gate): 1-250 UTF-8 chars, not only
// whitespace, a single line with no newline characters. The count is in
// Unicode code points, and the write is verified byte-for-byte below, so
// the file the grader reads is exactly this string — nothing more.
function check(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 250) {
    throw new Error(`entry must be 1-250 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line with no newline");
  }
  const words = text.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`entry must be at most 25 words, got ${words}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

check(ENTRY);
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip verify: read the file back and compare byte-for-byte.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("round-trip verification failed: entry.txt differs from ENTRY");
}
