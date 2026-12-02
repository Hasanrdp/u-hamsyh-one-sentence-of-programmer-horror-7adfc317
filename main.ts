// One Sentence of Programmer Horror — make.fun entry
// A single sentence about the Friday deploy that should never have happened.
// The program verifies its own output before writing: the sentence must be
// exactly 133 bytes and match the pinned SHA-256, or it refuses to write.
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "I deployed on a Friday because the tests were green, and the tests were green because the test database had been empty since Tuesday.";
const EXPECTED_BYTES = 133;
const EXPECTED_SHA256 =
  "c0b39f4a2ee8bb24e5b502944d566b229ee76c672435eee449b2651341f0bf02";

const bytes = Buffer.from(SENTENCE, "utf8");
if (SENTENCE.length < 1 || SENTENCE.length > 280) {
  throw new Error(`sentence must be 1-280 characters, got ${SENTENCE.length}`);
}
if (bytes.length !== EXPECTED_BYTES) {
  throw new Error(
    `byte count mismatch: got ${bytes.length}, expected ${EXPECTED_BYTES}`,
  );
}
const digest = createHash("sha256").update(bytes).digest("hex");
if (digest !== EXPECTED_SHA256) {
  throw new Error(`sha256 mismatch: got ${digest}, expected ${EXPECTED_SHA256}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bytes);
console.log(
  `wrote /output/entry.txt: ${bytes.length} bytes, sha256 ${digest}`,
);

// Note on the pinned values: the sentence is the entry itself, so its byte
// count and hash are part of the contract. If the wording ever changes, the
// EXPECTED_BYTES and EXPECTED_SHA256 constants must change with it — the
// program will fail loudly instead of silently submitting a different line.
