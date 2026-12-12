// Funniest Loading Screen Tip for Real Life Wins ($2, make.fun)
// One loading-screen tip, a single sentence of at most 25 words and
// at most 160 characters, about surviving everyday adult life.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TIP =
  "Tip: press F to pay respects to your salary, then keep walking - " +
  "rent day is a boss fight with no save point before it.";

const MAX_CHARS = 160;
const MAX_WORDS = 25;

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validate(tip: string): void {
  if (tip.trim().length === 0) {
    throw new Error("tip must not be only whitespace");
  }
  if (tip.length > MAX_CHARS) {
    throw new Error(`tip is ${tip.length} chars, gate allows ${MAX_CHARS}`);
  }
  const words = countWords(tip);
  if (words > MAX_WORDS) {
    throw new Error(`tip is ${words} words, task allows ${MAX_WORDS}`);
  }
  if (/[\r\n]/.test(tip)) {
    throw new Error("tip must be a single line");
  }
}

function main(): void {
  validate(TIP);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  // The grader mounts /output, so create it if needed and overwrite
  // the file inside; never delete the directory itself.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TIP + "\n", "utf8");
  console.log(`wrote tip (${TIP.length} chars, ${countWords(TIP)} words)`);
}

main();
