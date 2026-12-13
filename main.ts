// The Funniest One-Line Note You'd Stick on a Bathroom Mirror (make.fun)
// Writes one warm, specific mirror note to /output/entry.txt.
// Gate: UTF-8, 1-140 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised for a concrete domestic sacrifice: hot water, towel, socks —
// affection shown through laundry, not a slogan.
const line =
  "Morning, gorgeous — toothpaste beard aside, the last hot water, the good towel and my clean socks are yours. No pep talk.";

if (line.length < 1 || line.length > 140 || !line.trim()) {
  throw new Error(`entry out of gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
