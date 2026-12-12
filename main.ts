// A fake-helpful loading screen hint for the adult-life level.
// The joke borrows game vocabulary (press F, boss fight, save
// point) and points it at the least escapable real event: rent.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry lives here as one immutable line. Keeping it in
// a single place means the checks below always guard exactly the
// text that lands in entry.txt, never some near copy of it.
const ENTRY =
  "Tip: press F to pay respects to your salary, then keep walking - rent day is a boss fight with no save point.";

// Competition gate, spelled out as named limits rather than magic
// numbers buried inside conditionals.
const LIMITS = {
  minChars: 1,
  maxChars: 160,
  maxWords: 25,
} as const;

function wordsIn(text: string): string[] {
  // Splitting on runs of whitespace keeps the count honest even
  // if the line ever gains a double space by accident.
  return text.trim().split(/\s+/).filter((piece) => piece.length > 0);
}

function checkEntry(text: string): void {
  // An entry that is only spaces would technically have length,
  // so reject blank content before measuring anything else.
  if (text.trim() === "") {
    throw new Error("entry is blank");
  }
  if (text.length < LIMITS.minChars || text.length > LIMITS.maxChars) {
    throw new Error(
      `entry length ${text.length} outside ${LIMITS.minChars}-${LIMITS.maxChars}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must stay on one line");
  }
  // No padding at either end either: the file should contain the
  // sentence itself, not whitespace wrapped around it.
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  const count = wordsIn(text).length;
  if (count > LIMITS.maxWords) {
    throw new Error(`entry has ${count} words, cap is ${LIMITS.maxWords}`);
  }
}

function emit(): void {
  checkEntry(ENTRY);

  // OUTPUT_DIR lets local runs redirect the result; in grading it
  // is unset and the mounted /output directory receives the file.
  const targetDir = process.env.OUTPUT_DIR ?? "/output";

  // Create the folder if it is missing and simply overwrite the
  // file inside. The directory itself is never removed: on the
  // grader it is a mount point, and deleting it would fail.
  mkdirSync(targetDir, { recursive: true });
  const targetFile = join(targetDir, "entry.txt");
  writeFileSync(targetFile, `${ENTRY}\n`, "utf8");

  console.log(
    `entry.txt written: ${ENTRY.length} chars, ${wordsIn(ENTRY).length} words`,
  );
}

emit();
