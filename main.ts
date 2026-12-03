// One Sentence, One Unpopular Truth — entry program.
//
// Writes a single brutally honest sentence to $MAKEFUN_OUTPUT_DIR/entry.txt.
// No trailing newline, one sentence only, 1-200 characters.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Nobody in the group chat is actually busy, they are all just waiting for someone else to reply first so they do not look too eager.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Self-check: one sentence, within the 1-200 character gate.
if (sentence.length < 1 || sentence.length > 200) {
  throw new Error(`sentence is ${sentence.length} chars, must be 1-200`);
}
if ((sentence.match(/\./g) ?? []).length !== 1 || !sentence.endsWith(".")) {
  throw new Error("sentence must contain exactly one period, at the end");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, sentence, "utf8");

try {
  chmodSync(outPath, 0o644);
} catch {
  // File permissions are best-effort; the content is what matters.
}
