// Atelier Veritas — Entrypoint for make.fun program/v1 harness (Node 22 stdlib only).
// Copies static game files and screenshots into MAKEFUN_OUTPUT_DIR (or /output)
// and generates canonical dossier.json using the vendored makefun-game library.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const ROOT_DIR = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const GATE_CAPS: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 50_331_648,
  game_path_max_bytes: 1000,
};

function copyEntryAssets(sourceRoot: string, destinationRoot: string): void {
  mkdirSync(destinationRoot, { recursive: true });
  const gameSrc = join(sourceRoot, 'game');
  const shotsSrc = join(sourceRoot, 'screenshots');

  cpSync(gameSrc, join(destinationRoot, 'game'), { recursive: true });
  mkdirSync(join(destinationRoot, 'screenshots'), { recursive: true });
  if (existsSync(shotsSrc)) {
    cpSync(shotsSrc, join(destinationRoot, 'screenshots'), { recursive: true });
  }
}

function packageDossier(destinationRoot: string): void {
  const dossierBytes = buildDossier(destinationRoot, GATE_CAPS);
  writeFileSync(join(destinationRoot, 'dossier.json'), dossierBytes);
}

try {
  copyEntryAssets(ROOT_DIR, OUTPUT_DIR);
  packageDossier(OUTPUT_DIR);
} catch (error) {
  if (error instanceof DossierError) {
    console.error(`Atelier Veritas dossier packaging refused (${error.limit ?? 'rule'}): ${error.message}`);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
