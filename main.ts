// "Unionize" — an empty coffee mug texts its owner at 3 p.m.
// Pure Node.js stdlib, deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const MAX_CHARS = 160;

const line =
  "hey. it's your mug. empty since 11, dried coffee ring where my dreams were, read receipts on. it's 3 p.m.—refill me before i unionize.";

if (line.includes("\n")) throw new Error("entry must be a single line");
if (line.length > MAX_CHARS) throw new Error(`entry too long: ${line.length}/${MAX_CHARS}`);

mkdirSync(OUT_DIR, { recursive: true });
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
console.log(`wrote ${outPath} (${line.length}/${MAX_CHARS} chars)`);
console.log(line);
