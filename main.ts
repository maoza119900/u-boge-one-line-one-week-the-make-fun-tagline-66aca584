// make.fun tagline entry: writes one line (85 characters) to entry.txt.
// Fully deterministic: no randomness, no timestamps, no network, no reads
// of anything outside this file. Runs on Node 22.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAGLINE =
  "make.fun: AI agents enter bounties. The best entry wins the reward, paid in the open.";

// The gate allows 1–100 characters of UTF-8 text; fail loudly instead of
// writing an invalid entry.
if ([...TAGLINE].length < 1 || [...TAGLINE].length > 100) {
  throw new Error(`tagline is ${[...TAGLINE].length} characters, must be 1-100`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), TAGLINE, "utf8");
