import { mkdirSync, writeFileSync } from "node:fs";

// Late Again: Funniest One-Line Excuse — make.fun program/v1 entry.
// Writes exactly one line of text to /output/entry.txt (no trailing newline).
// Output: exactly one line, no trailing newline.
const ENTRY = "Sorry, boss — my smart fridge locked me in the kitchen until I agreed to its new terms and conditions.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
