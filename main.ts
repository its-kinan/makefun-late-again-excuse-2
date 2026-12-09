import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence, the funniest single excuse for arriving late.
// Written fresh for this bounty; the program writes exactly this line,
// nothing else, so the output is byte-identical on every run.
const line = "I got stuck behind a hearse and it felt rude to overtake.";

// Enforce the gate the entry must pass: UTF-8 text, 1-140 characters,
// a single line, a single sentence, not only whitespace.
if (line.length < 1 || line.length > 140) {
  throw new Error(`line must be 1-140 characters, got ${line.length}`);
}
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}
if (line.split(".").filter(Boolean).length !== 1) {
  throw new Error("line must be a single sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
