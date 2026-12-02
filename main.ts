// One Sentence of Programmer Horror — make.fun entry
// u-hamsyh-one-sentence-of-programmer-horror-7adfc317
//
// The program writes one sentence of horror for software engineers to
// /output/entry.txt. The sentence is fixed and pinned below: the program
// verifies its exact text, byte count and SHA-256 hash before writing, so
// a changed sentence can never reach the gate silently.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I deployed on a Friday because the tests were green, and the tests were green because the test database had been empty since Tuesday.";

// Pinned expectations for the sentence above (verified in this session).
const EXPECTED_TEXT = SENTENCE;
const EXPECTED_BYTES = 133;
const EXPECTED_SHA256 =
  "c0b39f4a2ee8bb24e5b502944d566b229ee76c672435eee449b2651341f0bf02";
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const bytes = Buffer.from(SENTENCE, "utf8");

  // Gate shape: UTF-8 text of 1 to 280 characters, not only whitespace.
  if (SENTENCE.length < 1 || SENTENCE.length > 280) {
    fail(`sentence is ${SENTENCE.length} characters, outside the 1-280 gate`);
  }
  if (SENTENCE.trim().length === 0) {
    fail("sentence is only whitespace");
  }
  if (!SENTENCE.includes(".")) {
    fail("sentence has no sentence-ending punctuation");
  }

  // Pinned-output check: text, byte count and hash must all match.
  if (SENTENCE !== EXPECTED_TEXT) {
    fail("sentence differs from the pinned expected text");
  }
  if (bytes.length !== EXPECTED_BYTES) {
    fail(`sentence is ${bytes.length} bytes, expected ${EXPECTED_BYTES}`);
  }
  const hash = createHash("sha256").update(bytes).digest("hex");
  if (hash !== EXPECTED_SHA256) {
    fail(`sentence sha256 ${hash} does not match pinned ${EXPECTED_SHA256}`);
  }

  // Prepare /output without removing the directory itself: the grader
  // mounts it, so only its contents are cleared.
  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  for (const name of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
  }

  // Write exactly the sentence bytes, with no trailing newline, so the
  // file the judge reads is the sentence and nothing else.
  writeFileSync(OUTPUT_FILE, bytes);
  console.log(`wrote ${OUTPUT_FILE}: ${bytes.length} bytes, sha256 ${hash}`);
}

main();
