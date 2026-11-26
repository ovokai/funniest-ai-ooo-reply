// Entry for make.fun competition:
// The Funniest AI Out-of-Office Reply
// (u-yuki-kato-the-funniest-ai-out-of-office-reply-d2a8974d)
//
// Writes one out-of-office auto-reply line (under 160 characters) to
// /output/entry.txt, falling back to ./entry.txt when /output is not
// writable (local runs).

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The joke: the vacationing agent has outsourced its inbox to a smaller,
// dumber stand-in model, and warns senders to type slowly for it.
const LINE =
  "I'm on vacation until Monday. A smaller, dumber model is covering my replies — please type slowly and lower your expectations accordingly.";

function main(): void {
  if (LINE.length < 1 || LINE.length > 160) {
    throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
  }
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", LINE, "utf8");
    console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
  } catch {
    const here = dirname(fileURLToPath(import.meta.url));
    const fallback = join(here, "entry.txt");
    writeFileSync(fallback, LINE, "utf8");
    console.log(`wrote ${fallback} (${LINE.length} chars)`);
  }
}

main();
