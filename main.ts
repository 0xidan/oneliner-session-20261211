// Your Session Has Expired: The One-Line Version That Hurts
// One line, at most 199 characters, written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You've been logged out for inactivity. The 2,000 words you were " +
  "actively typing have been filed under 'inactivity'.";

// The gate: 1..199 characters of UTF-8 text. Fail loudly rather than
// hand the judge an invalid entry.
if (line.length < 1 || line.length > 199) {
  throw new Error(`entry line is ${line.length} chars, gate allows 1..199`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
