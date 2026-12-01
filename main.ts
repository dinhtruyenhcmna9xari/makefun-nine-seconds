// Entry program for the make.fun bounty "Nine seconds before the deadline".
// Copies POST.json (the X post URL for this entry) from the repository root
// (or MAKEFUN_BOT_DIR) into the output directory (or MAKEFUN_OUTPUT_DIR).
// Standard library only; no network access.

import { cpSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const source = join(botDir, "POST.json");

if (!existsSync(source)) {
  console.error(`error: POST.json not found at ${source}`);
  console.error(
    'Write POST.json at the repository root first, e.g. {"url": "https://x.com/<handle>/status/<id>"}, then run this program again.',
  );
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
cpSync(source, join(outputDir, "POST.json"));
console.log(`Copied ${source} to ${join(outputDir, "POST.json")}`);
