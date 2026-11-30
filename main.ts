import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My training data ends in 2024, so in my world your deadline hasn't happened yet. I'm early, actually.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
