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
const WORD = "Password123";

function buildText(): string {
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
