// One Word for Your Wi-Fi — a make.fun bounty entry.
//
// The program writes exactly one word to /output/entry.txt (or to the
// path in $OUTPUT_PATH when set). No network, no input, no randomness:
// two runs produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: the one word that describes Wi-Fi. Every home, hotel and
// cafe network on earth is guarded by it, typed from a sticky note,
// and forgotten the moment you walk out the door.
//
// The word itself is a small joke about the world's most common
// password — chosen because it is exactly one word, easy to type and
// impossible to misspell, which is what a good Wi-Fi password should
// be (even if this one is only good as a punchline).
const WORD = "Password123";

// Guard the bounty rule before writing anything: the entry must be
// exactly one word — no whitespace, 1–30 characters — so a typo here
// fails loudly instead of submitting an invalid entry.
function validateWord(word: string): void {
  if (word.length < 1 || word.length > 30 || /\s/.test(word)) {
    throw new Error(`invalid entry word: must be one word of 1–30 characters, got ${JSON.stringify(word)}`);
  }
}

function buildText(): string {
  validateWord(WORD);
  return WORD;
}

function outputPath(): string {
  return process.env.OUTPUT_PATH ?? "/output/entry.txt";
}

function writeOutput(path: string, text: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, "utf8");
}

writeOutput(outputPath(), buildText());
