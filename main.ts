// Entry 2 for "One Sentence, One Unpopular Truth" (make.fun).
// Writes a single brutally honest sentence about everyday work life
// to <MAKEFUN_OUTPUT_DIR>/entry.txt.
//
// The sentence is held as a constant below and written byte-for-byte,
// with no trailing newline, so the file is exactly the one sentence.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One sentence, one unpopular truth: meetings as theatre, not decision-making.
const TRUTH =
  "Most meetings exist to prove a decision was made, not to make one.";

// The gate the sealed scorer applies: UTF-8 text, 1 to 200 characters,
// not only whitespace, exactly one sentence. Refuse to write anything
// that fails it, instead of shipping a line the gate would reject.
function assertGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} characters, gate needs 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  // Exactly one sentence: one terminal full stop, at the very end,
  // and no other sentence-ending punctuation anywhere in the line.
  const terminals = text.match(/[.!?]/g) ?? [];
  if (terminals.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  // Resolve relative to this file, never the process working directory.
  void dirname(fileURLToPath(import.meta.url));

  assertGate(TRUTH);

  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, "entry.txt");
  writeFileSync(target, TRUTH, "utf8");

  // The output file must be readable by the grader: 0644, best effort.
  try {
    chmodSync(target, 0o644);
  } catch {
    // A chmod failure must not fail the run; the write already succeeded.
  }
}

main();
