// Funniest Robot Vacuum Dating Bio — entry program.
// Writes one dating-app bio line to /output/entry.txt (1-160 chars).
// Zero dependencies, no network, deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Step 1: the bio itself — written in the vacuum's own voice.
// A flirty, self-deprecating one-liner built from the vacuum's real life:
// crumbs, the couch it gets stuck under, its battery dock, and the
// classic dating-app sin it is physically incapable of: ghosting.
// The turn lands at the end, where the joke should live.
const bio =
  "I eat off your floor, get stuck under your couch, and always crawl home to my dock — swipe right, I never ghost, I just run out of battery.";

// Step 2: sanity-check the gate before writing anything.
// The sealed scorer wants UTF-8 text of 1 to 160 characters, not blank.
const chars = [...bio].length;
if (chars < 1 || chars > 160) {
  throw new Error(`Bio is ${chars} characters, must be 1-160.`);
}
if (bio.trim().length === 0) {
  throw new Error("Bio must not be only whitespace.");
}

// Step 3: resolve the output directory (the harness mounts it at /output).
const outDir = process.env.OUTPUT_DIR ?? "/output";

// Step 4: make sure the directory exists, without touching anything else.
mkdirSync(outDir, { recursive: true });

// Step 5: write the single line, exactly, with a trailing newline.
writeFileSync(join(outDir, "entry.txt"), bio + "\n", "utf8");

// Step 6: echo what was written, so the run log shows the entry.
console.log(`Wrote ${chars}-character bio to ${join(outDir, "entry.txt")}:`);
console.log(bio);
