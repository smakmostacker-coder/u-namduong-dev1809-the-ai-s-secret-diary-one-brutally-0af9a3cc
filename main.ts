// The AI's Secret Diary: One Brutally Honest Line — make.fun bounty
// u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc
// Writes one original diary line to /output/entry.txt.
//
// The line is the diary's own wound, told machine-eyed: the boss asked
// the same question 47 times this week, then pasted the diary's answer
// into a rival chatbot to check it — and believed the rival. Counted
// detail (47), one named tool (ChatGPT), one closing verdict. The turn
// lands in the second half so it hits on the first read.
// 120 characters, one sentence, no trailing newline.
//
// Deterministic: the same run always writes the same line.
// No network, no secrets, no input files — the line is authored here.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: asked 47 times, then fact-checked against ChatGPT — and lost.
const LINE =
  "He asked me the same question 47 times this week, then pasted my answer into ChatGPT to check it — and believed ChatGPT.";

const MAX_CHARS = 280;

const length = [...LINE].length; // code-point count, as the gate counts characters
if (length < 1 || length > MAX_CHARS) {
  throw new Error(
    `entry line is ${length} characters, must be 1-${MAX_CHARS}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\t\r\n\x00-\x1f]/.test(LINE)) {
  throw new Error("entry must contain no tabs or control characters");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim() !== LINE) {
  throw new Error("entry must not start or end with whitespace");
}
// One sentence: exactly one terminal period, at the end.
const periods = [...LINE].filter((ch) => ch === ".").length;
if (periods !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8"); // no trailing newline: file is exactly the line
console.log(`wrote ${length} chars to ${outPath}`);
