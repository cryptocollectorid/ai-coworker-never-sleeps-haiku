// main.ts — AI Coworker One-Liner Sprint entry (Node 22, stdlib only).
//
// Writes one funny line about working with an AI coworker to
// entry.txt in the output directory (/output in the grader,
// MAKEFUN_OUTPUT_DIR elsewhere; MAKEFUN_BOT_DIR is accepted for
// parity with the harness but the line is embedded, so no input
// files are read). Deterministic: no network, no clock, no randomness.
//
// The gate: UTF-8 text of 1-120 characters, not only whitespace.
// The line below is 105 characters, single line, no trailing newline.
//
// Local test:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//   cat out/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My AI coworker never sleeps, so I'm awake supervising it in case it emails the CEO a haiku about synergy.";

// Fail loudly rather than hand in an invalid entry if the line is
// ever edited past the gate's limits. Count code points, not UTF-16
// units, so an emoji or accented character can never slip the gate
// by counting as two (or hide an over-long line behind surrogates).
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 120) {
  console.error(`main.ts: line is ${charCount} characters, gate allows 1-120`);
  process.exit(1);
}
if (LINE.trim().length === 0 || /[\r\n]/.test(LINE)) {
  console.error("main.ts: line must be a single non-whitespace line");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${charCount} characters to ${join(outputDir, "entry.txt")}`);
