// Twin Pictures — the hand-in program the grader runs (Node 22).
//
// The playable game is the static site in game/ beside this file. Handing
// it in means copying game/ and screenshots/ into the output folder and
// writing dossier.json there with the vendored make.fun library, so the
// judge sees the screenshots and an outline of the source.
//
// Run it yourself with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play the game with:    node serve.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });

const shotsFrom = join(repoRoot, 'screenshots');
if (existsSync(shotsFrom)) {
  cpSync(shotsFrom, join(outputDir, 'screenshots'), { recursive: true });
}

// The caps the scorer enforces: four screenshots at most, each at most
// 256 KiB, a bounded game tree, and a 160 KiB text budget for the outline.
const caps = {
  text_max_bytes: 160 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(`wrote dossier.json (${dossier.length} bytes) into ${outputDir}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`no dossier written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
