// Deal Verdict — entry program for black-friday-deal-finder-01 (Node 22, stdlib only).
//
// What this program does, in three steps:
//   1. Copy the static site in app/ into the output directory.
//   2. Copy the screenshots/ folder beside it (when present).
//   3. Write dossier.json, the summary the judge reads, built from those
//      files with the vendored make.fun library (vendor/makefun-frontend.ts,
//      which must stay byte-for-byte as the kit shipped it).
//
// The grader runs this program twice and requires both runs to write the
// same bytes, so nothing here depends on the clock, on randomness, or on
// the machine it runs on. Outside the grader, MAKEFUN_OUTPUT_DIR stands
// in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const siteDir = join(repoRoot, 'app');
const shotsDir = join(repoRoot, 'screenshots');

function handIn() {
  mkdirSync(outDir, { recursive: true });
  cpSync(siteDir, join(outDir, 'app'), { recursive: true });

  const outShots = join(outDir, 'screenshots');
  mkdirSync(outShots, { recursive: true });
  if (existsSync(shotsDir)) {
    cpSync(shotsDir, outShots, { recursive: true });
  }

  // Caps mirror the sealed gate: at most 4 screenshots of 256 KiB each,
  // app/ at most 993 entries / 16 MiB, dossier text at most 160 KiB.
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(outDir, 'dossier.json'), dossier);
}

handIn();
