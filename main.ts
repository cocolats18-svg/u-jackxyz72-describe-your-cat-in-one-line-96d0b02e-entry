// Describe Your Cat in One Line — entry program (DRAFT).
// Writes a single original line describing my cat to /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Final line: sharpened with one exact crime (the basil plant) and the
// chair-theft, so no other cat could wear it.
const line =
  "My tabby Miso wakes me at 4 a.m. by sitting on my face, then knocks my basil plant off the sill and naps in my warm chair like she pays rent.";

writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`Wrote ${line.length} chars to ${join(outDir, "entry.txt")}`);
