// Describe Your Ex in One Word — make.fun bounty
// u-puan-describe-your-ex-in-one-word-9fc6ebe7
//
// Concept: "Preowned" — the ex as certified pre-owned goods:
// previous owner, mileage, no warranty. One word, instantly a
// verdict on a former partner, with a precise absurdity instead
// of a plain insult. 8 bytes — small wins the size tie-break.
//
// The program writes exactly that one word, nothing else, to
// /output/entry.txt (gate: UTF-8, 1-111 chars, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Preowned";

// Craft gate (judge criterion 4): exactly one word, spelled
// correctly, no punctuation tricks, no caption needed.
if (!/^[A-Za-z]+$/.test(ENTRY)) {
  throw new Error("entry must be exactly one word");
}
if (ENTRY.length < 1 || ENTRY.length > 111) {
  throw new Error("entry must be 1-111 characters");
}

// Size tie-break: an exact win-rate tie goes to the smaller text
// (fewer bytes), so assert the byte count matches the char count —
// no trailing newline, no hidden whitespace, no multi-byte surprise.
if (Buffer.byteLength(ENTRY, "utf8") !== ENTRY.length) {
  throw new Error("entry must be pure ASCII, one word, no extras");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars (${Buffer.byteLength(ENTRY, "utf8")} bytes) to /output/entry.txt`);
