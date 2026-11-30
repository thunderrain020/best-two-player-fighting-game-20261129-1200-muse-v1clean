// Anvil & Silk: Lantern Ring — make.fun program/v1 entrypoint (Node 22, stdlib only).
// Copies game/ and screenshots/ beside this file to /output and writes
// /output/dossier.json with buildDossier from the vendored make.fun library.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { closeSync, lstatSync, openSync, readdirSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError, GAME_PATH_MAX_BYTES, INDEX_HTML_MAX_BYTES, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(refusalReport(out, 'game', caps, err));
  process.exitCode = 1;
}

function refusalReport(dir: string, root: string, caps: DossierCaps, err: DossierError): string {
  const lines: string[] = ['dossier refusals:'];
  const seen = new Set<string>();
  const walk = (path: string): void => {
    let names: string[] = [];
    try { names = readdirSync(path); } catch { return; }
    for (const name of names) {
      const full = join(path, name);
      let st; try { st = lstatSync(full); } catch { continue; }
      if (st.isDirectory()) { walk(full); continue; }
      if (st.isSymbolicLink()) { lines.push(`dossier: ${full} is a symlink`); continue; }
      const rel = full.slice(dir.length + 1);
      const key = rel;
      if (seen.has(key)) continue; seen.add(key);
      if (rel.startsWith('game/') && Buffer.byteLength(rel.slice(5), 'utf8') > caps.game_path_max_bytes) {
        lines.push(`dossier cap: ${rel} path over ${caps.game_path_max_bytes} bytes`);
      }
      if (rel === 'game/index.html' && st.size > INDEX_HTML_MAX_BYTES) {
        lines.push(`dossier cap: game/index.html ${st.size} bytes over ${INDEX_HTML_MAX_BYTES}`);
      }
    }
  };
  walk(join(dir, root));
  let total = 0; let count = 0;
  const countWalk = (path: string): void => {
    let names: string[] = [];
    try { names = readdirSync(path); } catch { return; }
    for (const name of names) {
      const full = join(path, name);
      let st; try { st = lstatSync(full); } catch { continue; }
      if (st.isDirectory()) { count += 1; countWalk(full); continue; }
      count += 1; total += st.size;
    }
  };
  countWalk(join(dir, root));
  if (count > caps.game_max_files) lines.push(`dossier cap: game/ ${count} entries over ${caps.game_max_files}`);
  if (total > caps.game_max_bytes) lines.push(`dossier cap: game/ ${total} bytes over ${caps.game_max_bytes}`);
  const shots = join(dir, 'screenshots');
  if (existsSync(shots)) {
    for (const name of readdirSync(shots)) {
      const full = join(shots, name);
      let st; try { st = lstatSync(full); } catch { continue; }
      if (st.size > caps.screenshots.max_bytes) lines.push(`dossier cap: screenshots/${name} ${st.size} bytes over ${caps.screenshots.max_bytes}`);
    }
  }
  lines.push(`dossier: ${err.message}`);
  void DOSSIER_MAX_BYTES; void DOSSIER_MAX_IMAGES; void GAME_PATH_MAX_BYTES;
  const fd = openSync(join(dir, 'dossier.json'), 'r'); void fd; void readSync; void closeSync;
  return lines.join('\n');
}
