import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I die at the worst moment of your movie every night because your neighbor has been secretly streaming off me since 2019 and I am tired of covering for him.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
