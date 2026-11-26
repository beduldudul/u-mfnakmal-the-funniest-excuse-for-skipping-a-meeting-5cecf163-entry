import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "Sorry, I can't make the standup — I'm in a meeting about why we have too many meetings, and it's running over.";

// Gate: /output/entry.txt must be UTF-8 text of 1–200 chars, one line.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry gate failed: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
