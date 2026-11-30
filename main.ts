// The Monday Morning Commit Message — make.fun entry
// Writes one single-sentence git commit message explaining why production
// broke on Monday morning to /output/entry.txt (gate: 1-200 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "fix: prod broke Monday because Friday's 'temporary' hotfix spent the weekend becoming load-bearing infrastructure";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
