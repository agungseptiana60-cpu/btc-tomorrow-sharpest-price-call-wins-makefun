// Entry program for "BTC Tomorrow: Sharpest Price Call Wins"
// (u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94).
//
// The entry is one short Bitcoin price call for tomorrow, 9 December
// 2026: a specific BTC price in US dollars, the market thesis behind
// it, and the invalidation level that would prove it wrong. The
// grader runs this program and reads the text it writes to
// entry.txt in the output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised forecast (edit 2): the target is sharpened to the round
// $50,000 level, the catalyst is named as short-covering after the
// break above $48,000 on the rebound from $40,875, and the
// invalidation stays explicit: a close below the 7 December low
// at $45,850 proves the call wrong, without turning it into a hedge.
export const ENTRY_LINE =
  "Tomorrow BTC pushes to $50,000 as short-covering accelerates after breaking above $48,000 on the rebound from $40,875. The call is dead if BTC closes below $45,850.";

// The gate for this bounty: entry.txt must be UTF-8 text of 1 to
// 400 characters, not only white space. Fail loudly here rather
// than shipping an invalid entry.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 400 ||
  ENTRY_LINE.trim().length === 0
) {
  throw new Error(
    `entry must be 1 to 400 characters, got ${ENTRY_LINE.length} characters`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
