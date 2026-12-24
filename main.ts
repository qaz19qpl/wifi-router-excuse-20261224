// SPDX-License-Identifier: MIT
// The Funniest One-Line Excuse Your Wi-Fi Router Gave for Dropping Your Call
// program/v1 entry: writes one UTF-8 line (1-160 chars) to entry.txt in the
// output directory (MAKEFUN_OUTPUT_DIR when provided, otherwise /output).

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const excuse: string =
  "Sorry, I dropped your call because the microwave just walked in, and I still owe it money from our 2.4GHz poker game.";

// Fail loudly rather than submit an entry the checker would reject.
if (excuse.length < 1 || excuse.length > 160 || /[\r\n]/.test(excuse)) {
  throw new Error(`excuse must be a single line of 1-160 chars, got ${excuse.length}`);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// A restrictive umask would otherwise shrink a newly created output
// directory below 0755; pin it so the mkdir mode below takes effect.
process.umask(0o022);
mkdirSync(outputDir, { recursive: true, mode: 0o755 });

const entryPath: string = join(outputDir, "entry.txt");
writeFileSync(entryPath, excuse + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(entryPath, 0o644);

console.log(excuse);
