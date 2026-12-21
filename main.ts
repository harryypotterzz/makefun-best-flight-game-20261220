// Coral Dusk Run — entrypoint (Node 22, standard library only).
//
// The game itself is the static site under game/ (one index.html, canvas,
// no network). This program hands it in: it copies game/ and screenshots/
// from beside this file into the output directory (MAKEFUN_OUTPUT_DIR
// outside the grader, /output inside it) and writes dossier.json there
// with the vendored make.fun library, which summarises the game and its
// screenshots for the judge. Running it twice over the same inputs writes
// byte-identical output; a dossier refusal prints the reason and exits 1.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (!existsSync(join(here, 'game', 'index.html'))) {
  console.error('Coral Dusk Run: game/index.html is missing beside main.ts');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (!existsSync(join(here, 'screenshots'))) {
  console.error('Coral Dusk Run: screenshots/ is missing beside main.ts');
  process.exit(1);
}
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Caps the scorer applies: at most 4 screenshots of 256 KiB each, a bounded
// game tree, and a dossier text budget.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('Coral Dusk Run: game/, screenshots/ and dossier.json written to ' + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('Coral Dusk Run: dossier refused: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
