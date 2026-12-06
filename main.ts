import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The worst sentence in a code review: a reviewer giving up at line 12
// because one variable name already explains the whole codebase.
const ENTRY =
  "I stopped reviewing at line 12 because a variable named temp_final_v2_REAL_final told me everything I'll ever need to know about this codebase.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > 280) {
    throw new Error(`ENTRY must be 1-280 characters, got ${ENTRY.length}`);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("ENTRY must be a single line (no newline characters)");
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("ENTRY must not be only whitespace");
  }

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");

  const back = readFileSync(OUT_PATH, "utf8");
  if (back !== ENTRY) {
    throw new Error("Round-trip mismatch: /output/entry.txt does not match ENTRY");
  }

  console.log(`Wrote ${ENTRY.length} characters to ${OUT_PATH}`);
}

main();
