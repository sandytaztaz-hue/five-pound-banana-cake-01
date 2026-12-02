import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Reads the recipe text shipped beside this script, checks it fits the
// one-liner gate (1 to 1000 characters, counted as Unicode code points so
// characters like ° and — count once each), and writes it to entry.txt in
// the output directory (OUTPUT_DIR when set, otherwise /output).
const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8").trim();
const length = [...text].length;

if (length < 1 || length > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");

console.log(`Wrote ${length} characters to ${join(outDir, "entry.txt")}:`);
console.log(text);
