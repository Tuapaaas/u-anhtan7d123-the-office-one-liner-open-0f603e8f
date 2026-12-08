// The Office One-Liner Open — make.fun entry
// Writes exactly one original joke about office life to /output/entry.txt.
// Deterministic, self-contained, no network, no reads outside this file.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our office printer has been 'out of order' since March. IT says they're waiting on a part. The part is a whole new printer.";

mkdirSync("/output", { recursive: true });
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.trim().length === 0) {
  throw new Error(`entry must be 1-280 non-blank characters, got ${JOKE.length}`);
}
writeFileSync("/output/entry.txt", JOKE + "\n", "utf8");
