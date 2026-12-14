// TIDEBOUND LEDGER — entrypoint (Node 22, standard library only).
// The game lives in game/ as plain static files a desktop browser opens
// offline. This program hands it in: it copies game/ and screenshots/
// from beside this file into the output folder and writes dossier.json,
// the summary the judge reads, using the vendored make.fun library.
// Every path resolves from this file's own folder, never the working
// directory, so the grader can start it from anywhere.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: dossier text budget, at most four screenshots of
// 256 KiB each, and the game tree limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`TIDEBOUND LEDGER: dossier.json written (${dossier.length} bytes)`);
} catch (err) {
  console.error(`TIDEBOUND LEDGER: no dossier written: ${(err as Error).message}`);
  process.exitCode = 1;
}
