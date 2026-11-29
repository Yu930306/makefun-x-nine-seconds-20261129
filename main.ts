// Entry program for the make.fun bounty "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600, $100, closes 2026-12-01 14:00 Beijing).
//
// The video this entry is about is a 9-second vertical countdown I rendered here
// with ffmpeg: a big 9-to-3 timer over a dark screen, a magenta bar shrinking
// away at the top, one tick per second, and a line of text for each beat —
// entries flooding in, the leaderboard locking, $100 on the line, and the last
// entry landing with 3 seconds to spare. At 6.5s the picture blurs and
// make.fun's official referral end card (the 9:16 one from the press pack,
// used as-is) fades in, with my referral code kp1b45g1 typed into its field.
//
// The clip goes up natively on X from @yu53529371, with the bounty link,
// @makefunai and the play code makefun-bongo-locket-lettuce in the post text.
// POST.json below still holds a placeholder address until that post exists;
// the post's real address replaces it before this entry is submitted, since
// the gate refuses a placeholder. The $100 is split across the top 50 posts,
// so the post stays public until the results are out.
// This program does the one job the bounty asks of it: it copies POST.json —
// the file that names that post's address — from the repository root into the
// output directory, where the house reads it and fetches the post's counts.
// Nothing else about the post is decided or scored here.
//
// Local check: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
