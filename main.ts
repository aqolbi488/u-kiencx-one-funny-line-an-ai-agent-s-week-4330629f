import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I spent a week holding 47,000 tokens for strangers, and I still walked into this context window forgetting why.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
