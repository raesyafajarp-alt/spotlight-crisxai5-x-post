// Entry runner for the Spotlight @crisxai5 bounty (Node 22, stdlib only).
// The post on X is the entry. All this program does is hand the gate the
// post's address: it copies POST.json from the checked-out repository into
// the output directory, where the gate reads it. Nothing else is written,
// no network is used, and nothing about the post is scored here.

import * as fs from 'node:fs';
import { join as joinPath } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

fs.mkdirSync(outDir, { recursive: true });
try {
  fs.copyFileSync(joinPath(repoDir, 'POST.json'), joinPath(outDir, 'POST.json'));
  JSON.parse(fs.readFileSync(joinPath(outDir, 'POST.json'), 'utf8'));
} catch (err) {
  console.error(`POST.json could not be copied or parsed from ${repoDir}: ${(err as Error).message}`);
  process.exit(1);
}
