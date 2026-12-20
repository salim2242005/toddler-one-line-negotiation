import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm not sleepy, Mama, my blinks are just slow. One more story fixes slow blinks, I promise.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
