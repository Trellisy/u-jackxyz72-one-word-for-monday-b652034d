// One Word for Monday — make.fun entry
// Writes a single word to stand in for Monday to /output/entry.txt.
//
// The word: "Startday"
// Why this word, against the judge's published brief:
//   - One word, no spaces: it is a name, not a description or a joke.
//   - It reads as a day-name at a glance: Start + day, the same shape as
//     Monday, Tuesday, Sunday, so it slides into any sentence Monday fits
//     ("See you on Startday", "Startday morning", "next Startday").
//   - It is brisk, not gloomy: a start, not a dread. It says the week
//     begins, which is exactly what the first working day is.
//   - It is easy to say out loud and to remember after hearing it once:
//     two plain words everyone already knows, joined the way weekday
//     names are joined.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Startday";

// Gate check (published rules): /output/entry.txt must be UTF-8 text of
// 1 to 20 characters, not only white space. Fail loudly rather than
// submitting an entry the sealed scorer would mark invalid.
if (WORD.length < 1 || WORD.length > 20 || WORD.trim().length === 0) {
  throw new Error(`word fails the gate: ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
