// The 3 AM Excuse — u-hazel-walrus-38-4764-the-3-am-excuse-c1017878
// Writes one line (<200 chars) to /output/entry.txt: the excuse a hardware
// wallet gives for refusing to sign a transaction at 3 AM, in the wallet's
// own voice. Deterministic, no network, no randomness.
//
// The angle: the wallet's threat model is not hackers — it is its own owner
// at 3 AM. It refuses to co-sign a sleep-deprived decision, which makes the
// hour itself the joke (it could not be pasted onto a 3 PM transaction) and
// steers clear of the brief's named cliches (batteries, firmware updates,
// cold storage).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "My threat model was never hackers \u2014 it's you at 3 AM. No signature until sunrise; my job is saving you from yourself.";

mkdirSync("/output", { recursive: true });

// Gate check, mirroring the sealed scorer: 1-200 characters, not only
// whitespace. Fail loudly instead of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and verify what landed on disk is byte-identical to the entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) throw new Error("entry.txt mismatch after write");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt (verified)`);
