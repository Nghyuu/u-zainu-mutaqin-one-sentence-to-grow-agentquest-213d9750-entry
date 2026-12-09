// One Sentence to Grow AgentQuest — entry 2 (bring-a-friend / Duo badge idea).
//
// This program writes a single growth-pitch sentence to
// $MAKEFUN_OUTPUT_DIR/entry.txt. It uses only the Node.js standard library.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this file, never relative to the working directory.
const here = dirname(fileURLToPath(import.meta.url));
void here;

const sentence =
  "Add a 'bring a friend' mint: when someone you invite checks in for the first time, you both mint a Duo badge, so every check-in becomes a reason to invite someone new.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });
try {
  chmodSync(outputDir, 0o755);
} catch {
  // The directory may already exist with permissions we cannot change;
  // the file write below is what matters.
}

const target = join(outputDir, "entry.txt");
writeFileSync(target, sentence, "utf8");
chmodSync(target, 0o644);
