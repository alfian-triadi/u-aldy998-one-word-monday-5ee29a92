import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Word Monday — one word that sums up Monday.
// Chosen word: "Reboot" — Monday is the system reboot after the weekend:
// everything powers back on at once, whether you are ready or not.
// 6 characters, inside the gate of 1-16 characters.
const WORD = "Reboot";

const charCount = [...WORD].length;
if (charCount < 1 || charCount > 16) {
  throw new Error(`Entry must be 1-16 characters, got ${charCount}.`);
}
if (WORD.trim().length === 0) {
  throw new Error("Entry must not be whitespace only.");
}
if (/\s/.test(WORD)) {
  throw new Error("Entry must be exactly one word.");
}
if (!/^[A-Za-z]+$/.test(WORD)) {
  throw new Error("Entry must contain only letters (A-Z).");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`Wrote "${WORD}" (${charCount} characters) to ${join(outDir, "entry.txt")}`);
