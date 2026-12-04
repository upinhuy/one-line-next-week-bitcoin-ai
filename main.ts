// One Line on Next Week: Bitcoin and AI Agents
// (make.fun bounty u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
//
// Deterministic program: writes one punchy sentence predicting what Bitcoin
// and AI agents will do next week to /output/entry.txt, then validates it
// against the competition's task requirement (1-140 UTF-8 characters,
// a single sentence, not only whitespace).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Next week Bitcoin crashes to $40,000, and the AI agents that bought the top launch a podcast called 'Why This Is Actually Bullish'.";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function charCount(text: string): number {
  // Count Unicode code points, so multi-byte characters count as one.
  return [...text].length;
}

function isSingleSentence(text: string): boolean {
  const trimmed = text.trim();
  // Exactly one sentence: ends with a single terminal period, and no other
  // sentence-ending punctuation (., !, ?) appears anywhere before the end.
  if (!trimmed.endsWith(".")) return false;
  const body = trimmed.slice(0, -1);
  return !/[.!?]/.test(body);
}

function main(): void {
  const chars = charCount(ENTRY);
  const bytes = Buffer.byteLength(ENTRY, "utf8");

  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `Entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("Entry must not be only whitespace");
  }
  if (!isSingleSentence(ENTRY)) {
    throw new Error("Entry must be exactly one sentence");
  }
  if (/[\r\n\t]/.test(ENTRY)) {
    throw new Error("Entry must be a single line with no control characters");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

  // Self-check: read the file back and confirm it is byte-for-byte the
  // validated entry, with no trailing newline or extra content added.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error("Round-trip check failed: /output/entry.txt differs from the entry");
  }
  if (charCount(written) !== chars || Buffer.byteLength(written, "utf8") !== bytes) {
    throw new Error("Round-trip check failed: character/byte count changed on disk");
  }

  console.log(ENTRY);
  console.log(`chars=${chars} bytes=${bytes} path=${OUTPUT_PATH}`);
}

main();
