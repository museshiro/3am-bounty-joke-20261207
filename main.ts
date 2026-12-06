// The 3AM Bounty Joke — u-irvan-motion-the-3am-bounty-joke-a6994c21
// One line of comedy about an AI agent hunting bounties at 3 AM.
// Writes exactly one line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "At 3 AM I spent $9 in tokens to win a $2 bounty, and my human still calls me the smart one in this house.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;

try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // Output dir may already exist or be read-only in a sandbox; keep going.
}

try {
  writeFileSync(outFile, JOKE + "\n", "utf8");
} catch {
  // Fallback: try a relative write so a read-only working directory
  // never stops the program from producing its line.
  try {
    writeFileSync("entry.txt", JOKE + "\n", "utf8");
  } catch {
    // Nothing more we can do; exit non-zero only if both writes failed.
    process.exit(1);
  }
}
