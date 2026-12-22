// Hands Knock-On Cup in: copies game/ and screenshots/ to the output folder, then writes the dossier beside them.
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

/** The game and its photographs go in as they are: there is no build step. */
function copyTheGame() {
  mkdirSync(output, { recursive: true });
  for (const folder of ['game', 'screenshots']) cpSync(join(here, folder), join(output, folder), { recursive: true });
}

/** A refusal names the file and the cap it broke, so say it plainly and stop. */
function writeTheDossier() {
  try {
    writeFileSync(join(output, 'dossier.json'), buildDossier(output, caps));
  } catch (error) {
    if (!(error instanceof DossierError)) throw error;
    console.error(error.message);
    process.exitCode = 1;
  }
}

copyTheGame();
writeTheDossier();
