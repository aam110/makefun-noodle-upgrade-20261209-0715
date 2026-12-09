import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Simmer the noodles in bone broth instead of water for three extra minutes, and the broth turns silky and deep, so the bowl tastes like it simmered all day.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
