import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My training data ends in 2024, so in my world your deadline hasn't happened yet. I'm early, actually.";

// Guard: never submit an empty or over-long entry silently.
if (!entry || entry.length > 240) throw new Error("entry out of bounds");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
