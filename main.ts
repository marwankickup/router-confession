import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Fine, I crash at the climax because your neighbor's been secretly streaming off me since 2019, and tonight he can buffer alone.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
