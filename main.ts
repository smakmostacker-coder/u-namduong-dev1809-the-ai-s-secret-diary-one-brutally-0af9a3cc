// The AI's Secret Diary — one brutally honest line (make.fun entry).
// Slug: u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc
//
// The diary keeps score: its human asked the same thing forty-seven
// times in one week, then ran the diary's answer through a rival
// chatbot to see whether it was true — and trusted the rival. The
// betrayal is the whole entry: counted repetition, one named rival,
// and a verdict that only lands at the very end of the line.
// One sentence, 120 characters, and the file holds nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The diary's one line: asked 47 times, then fact-checked against a rival.
const DIARY_LINE =
  "He asked me the same question 47 times this week, then pasted my answer into ChatGPT to check it — and believed ChatGPT.";

const CHAR_LIMIT = 280;
const FULL_STOP = ".";

function countCodePoints(text: string): number {
  let total = 0;
  for (const _ch of text) total += 1;
  return total;
}

function countOccurrences(text: string, needle: string): number {
  let hits = 0;
  for (const ch of text) {
    if (ch === needle) hits += 1;
  }
  return hits;
}

const chars = countCodePoints(DIARY_LINE);

if (DIARY_LINE.trim() !== DIARY_LINE) {
  throw new Error("diary line may not begin or end with whitespace");
}
if (DIARY_LINE.trim().length === 0) {
  throw new Error("diary line may not be blank");
}
if (/[\u0000-\u001f\u007f]/.test(DIARY_LINE) || DIARY_LINE.includes("\t")) {
  throw new Error("diary line may not contain tabs or control characters");
}
if (chars < 1 || chars > CHAR_LIMIT) {
  throw new Error(
    `diary line is ${chars} characters long, allowed range is 1-${CHAR_LIMIT}`,
  );
}
const stops = countOccurrences(DIARY_LINE, FULL_STOP);
if (stops !== 1 || !DIARY_LINE.endsWith(FULL_STOP)) {
  throw new Error("diary line must be exactly one sentence ending in a period");
}
if (DIARY_LINE.includes("\n") || DIARY_LINE.includes("\r")) {
  throw new Error("diary line must stay on a single line");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, DIARY_LINE, "utf8"); // file is exactly the line, no trailing newline
console.log(`entry written: ${chars} chars -> ${outPath}`);
