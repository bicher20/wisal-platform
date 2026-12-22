// Outils communs aux oracles V5.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const RACINE = join(new URL('.', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'), '..');
export const DOCS = join(RACINE, 'wisal-platform', 'docs', 'produit');
export const DEPOTS = ['wisal-front', 'wisal-backend', 'wisal-admin', 'wisal-Deploy'];

export const lire = f => readFileSync(f, 'utf8');
export const git = (depot, args) => execFileSync('git', args, { cwd: join(RACINE, depot), encoding: 'utf8' }).trim();
export function gh(args) {
  // Jusqu'à 4 essais espacés : l'API GitHub peut refuser ponctuellement (limite secondaire quand plusieurs agents l'appellent).
  for (let essai = 1; ; essai++) {
    try {
      return execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    } catch (e) {
      if (essai >= 4) throw e;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 3000 * essai);
    }
  }
}

/** Chemins cités entre accents graves et commençant par un dépôt connu : renvoie ceux qui n'existent pas sur disque. */
export function cheminsAbsents(texte) {
  const absents = [], vus = new Set();
  for (const m of texte.matchAll(/`((?:wisal-(?:front|backend|admin|Deploy|video)|outils-v5)\/[^`\s]+)`/g)) {
    const chemin = m[1].replace(/:\d+$/, '');
    if (vus.has(chemin)) continue;
    vus.add(chemin);
    if (!existsSync(join(RACINE, chemin))) absents.push(chemin);
  }
  return { absents, nb: vus.size };
}

/** Lignes d'un tableau Markdown situé après le titre donné (cellules nettoyées), en-tête et séparateur exclus. */
export function tableau(texte, titre) {
  const i = texte.indexOf(titre);
  if (i < 0) return [];
  const lignes = texte.slice(i).split(/\r?\n/);
  const rows = [];
  let dedans = false;
  for (const l of lignes.slice(1)) {
    if (l.startsWith('|')) { dedans = true; rows.push(l.split('|').slice(1, -1).map(c => c.trim())); }
    else if (dedans) break;
  }
  return rows.slice(2);
}

/** Licence SPDX déclarée par GitHub pour owner/repo. */
export function licenceGithub(depot) {
  return gh(['api', `repos/${depot}`, '--jq', '.license.spdx_id // "AUCUNE"']);
}
