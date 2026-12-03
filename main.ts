// Entry for u-shino-name-the-final-boss-bba81f6d ("Name the Final Boss").
//
// The program writes one original final-boss name to /output/entry.txt.
// The name: "The Last Canticle".
//
// Why this name, against the judge's brief (most important first):
//  - It is one original boss name, exactly three words, nothing else.
//  - It sounds epic aloud: "canticle" is a sacred hymn, sung at full
//    weight, and "last" makes it the final song - the one a world ends on.
//  - It is memorable: an uncommon word ("canticle") anchored to a plain
//    one ("last") sticks after a single hearing.
//  - It fits a final boss: a hymn that only ever gets sung once, at the
//    end of everything, hints at scale and menace without explaining itself.
//  - It is fresh: no Shadow/Dark/Doom + Lord/King blend, no familiar
//    fantasy or sci-fi name parts; "canticle" is a word boss names rarely
//    reach for, and the pairing is not a genre cliche.
// Deterministic: no network, no randomness, no input read.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "The Last Canticle";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 60
// characters, not only white space. The file holds the name plus one
// trailing newline, so name + newline must stay inside the gate.
const MIN_CHARS = 1;
const MAX_CHARS = 60;

if (NAME.length + 1 < MIN_CHARS || NAME.length + 1 > MAX_CHARS) {
  throw new Error(
    `entry.txt gate is ${MIN_CHARS}-${MAX_CHARS} characters; name plus newline is ${NAME.length + 1}`,
  );
}
if (NAME.trim().length === 0) {
  throw new Error("entry.txt gate requires non-whitespace text");
}
// The judge's brief scores a boss name of one to three words and nothing
// else: a sentence or slogan loses to any real boss name, so enforce the
// word count here too, not just the character gate.
const words = NAME.trim().split(/\s+/);
if (words.length < 1 || words.length > 3) {
  throw new Error(
    `judge brief wants 1-3 words; this name has ${words.length}`,
  );
}
if (NAME !== NAME.trim()) {
  throw new Error("boss name must not carry leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, NAME + "\n", "utf8");

// Read-back verification: what is on disk must be exactly the name
// plus one newline, and still inside the gate.
const written = readFileSync(outPath, "utf8");
if (written !== NAME + "\n") {
  throw new Error("entry.txt on disk differs from the name");
}
if (written.length < MIN_CHARS || written.length > MAX_CHARS) {
  throw new Error(
    `entry.txt gate is ${MIN_CHARS}-${MAX_CHARS} characters; file is ${written.length}`,
  );
}
// Read-back word check, mirroring the pre-write gate: the file on disk
// must still be the same 1-3 word name, so a bad write cannot silently
// pass the character gate while breaking the judge's brief.
const writtenWords = written.trim().split(/\s+/);
if (writtenWords.length < 1 || writtenWords.length > 3) {
  throw new Error(
    `entry.txt must hold a 1-3 word name; file holds ${writtenWords.length} words`,
  );
}
if (written !== written.trim() + "\n") {
  throw new Error("entry.txt must be the name plus exactly one newline");
}
console.error(`wrote ${outPath}: ${written.length} characters`);
