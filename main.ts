// One Line to Your Past Self Before That Trade — make.fun entry.
//
// The program writes exactly one line of text to /output/entry.txt: the
// warning this trader wishes he could have sent himself moments before
// the dip-buy he regrets. One scene, one price, one punchline, no setup.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, written fresh for this competition. It addresses the past self
// directly ("kid"), names the exact price that lured him in ($61,204),
// counts down the trap in minutes (11), and lands the twist in the last
// clause: the "diamond hands" he was so proud of end up as a screenshot
// other people laugh at in the group chat.
const LINE =
  "Don't buy the dip at $61,204, kid — in 11 minutes it dips again, and your 'diamond hands' become a screenshot in the group chat.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters and not only whitespace. Fail loudly here rather than
// shipping an invalid entry.
const trimmed = LINE.trim();
if (trimmed.length === 0 || trimmed.length > 280) {
  throw new Error(
    `entry line must be 1-280 characters, got ${trimmed.length}`,
  );
}
if (LINE.includes("\n")) {
  throw new Error("entry must be exactly one line");
}
// The brief rewards specificity over generic advice: the line must carry
// at least one concrete number (a price, a time, a count), or it is not
// the line this entry claims to be.
if (!/\d/.test(LINE)) {
  throw new Error("entry line must name at least one specific number");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote ${outPath} (${trimmed.length} chars)`);
