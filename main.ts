// The Funniest One-Line Excuse Your Bed Gave — make.fun entry
// The bed's defence: it is not a captor, it is emotional support with
// blankets, and the alarm clock has never offered warmth in return.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry =
  "I'm not holding you hostage, I'm holding you together — there's a difference, and frankly your alarm clock has never once kept you warm.";

// Revision note: the alarm-clock comparison survived the cut because it
// gives the bed a rival, and rivalries are funnier than complaints.

// Gate: UTF-8 text of 1 to 280 characters, one line.
if (entry.length < 1 || entry.length > 280 || entry.includes("\n")) {
  throw new Error("Entry must be one line within 1-280 chars, got " + entry.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) throw new Error("Verification failed: /output/entry.txt mismatch.");
console.log("OK: entry written (" + entry.length + " chars).");
