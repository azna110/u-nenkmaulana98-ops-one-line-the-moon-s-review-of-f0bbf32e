// One Line: The Moon's Review of Earth
// The Moon reviews Earth after watching it for four and a half billion years.
// Real facts behind the line:
// - The Moon formed ~4.5 billion years ago and has pulled Earth's tides ever since.
// - 12 astronauts walked on the Moon (Apollo 11, 12, 14, 15, 16, 17); the last
//   visit was Apollo 17 in December 1972, and no human has been back since.
// - Their footprints are still there: no wind or rain on the Moon to erase them.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Four and a half billion years pulling your tides, and my review: twelve of you visited, and nobody has come back since 1972.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
