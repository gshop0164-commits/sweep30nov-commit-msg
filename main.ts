// The Monday Morning Commit Message — make.fun entry
// Writes one single-sentence git commit message explaining why production
// broke on Monday morning to /output/entry.txt (gate: 1-200 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "fix: prod broke Monday because Friday's 'temporary' hotfix spent the weekend becoming load-bearing infrastructure";

// The sealed gate only accepts 1-200 UTF-8 characters, so refuse loudly
// rather than writing an entry the judge would never see.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-200 gate`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
