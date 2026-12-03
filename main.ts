// One Emoji for Your Wallet Today — make.fun bounty entry program.
//
// Reads the locked single-emoji entry (entry.txt, shipped next to this file)
// and copies it byte-for-byte to /output/entry.txt, where the sealed gate
// scorer reads it. Nothing is generated, fetched, or transformed here: the
// entry text lives in entry.txt and this program only moves it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry lives beside this file, so resolve it from this module's own URL
// rather than from wherever the process happened to start.
const entryPath = fileURLToPath(new URL("./entry.txt", import.meta.url));
const entryBytes = readFileSync(entryPath);

// The grader hands the program its output directory through
// MAKEFUN_OUTPUT_DIR; without it, fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entryBytes);

// The bounty gate wants exactly one emoji: one Unicode code point, no
// words, no whitespace. Count code points (not UTF-16 units — an astral
// emoji like U+1FAA4 is 2 JS string units but 1 code point) and fail the
// run if the entry is anything else.
const entryText = entryBytes.toString("utf8");
const codePoints = [...entryText].length;
if (codePoints !== 1) {
  throw new Error(`entry must be exactly 1 code point, got ${codePoints}`);
}
if (entryText.trim() !== entryText || entryText.length === 0) {
  throw new Error("entry must not be empty or padded with whitespace");
}

console.log(`wrote ${codePoints} code point, ${entryBytes.length} bytes -> ${outPath}`);

// Read the file back and refuse to finish silently if what landed on disk
// is not byte-for-byte the entry we read: a partial or altered write must
// fail loudly here instead of reaching the gate scorer.
const writtenBack = readFileSync(outPath);
if (!writtenBack.equals(entryBytes)) {
  throw new Error(
    `output mismatch: wrote ${entryBytes.length} bytes but read back ${writtenBack.length} bytes`,
  );
}
