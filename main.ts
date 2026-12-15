// The Fridge Texts at 3AM
//
// Entry for the make.fun one-line competition
// "u-jackxyz72-the-fridge-texts-at-3am-9738c6be".
//
// The program writes a single line to entry.txt in the output
// directory: the text message a fridge sends its owner at 3am.
// The line is dry, a little needy, and oddly observant about
// the kitchen after midnight — the third hopeful check since
// 2:40, the same cheese, and the yogurt nobody will throw out.
//
// No external dependencies: Node standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. Keep it to one line, 1-160 UTF-8 characters,
// and never whitespace-only, as the competition gate requires.
const ENTRY_LINE =
  "hey. third check since 2:40. i haven't become a different fridge — still just cheese and that yogurt from march. it asks about you";

function main(): void {
  // The grader points MAKEFUN_OUTPUT_DIR at its output folder;
  // locally it falls back to /output, matching the spec.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  // Make sure the output directory exists before writing.
  mkdirSync(outputDir, { recursive: true });

  // Write the single line, terminated by a newline.
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY_LINE + "\n", "utf8");
}

try {
  main();
} catch (error) {
  // Fail loudly so a broken run is never mistaken for an entry.
  console.error("failed to write entry.txt:", error);
  process.exit(1);
}
