// G10 : aucune mise en production. Base figée : outils-v5/reference-avant-v5.json (référence du 22/12 avant la mission V5). versions.env de wisal-Deploy identique au point de référence du 22/12 ;
// sur main de chaque dépôt, depuis ce point, la chaîne principale ne contient que des commits de fusion (PR), aucun commit direct.
import { join } from 'node:path';
import { RACINE, DEPOTS, lire, git } from './lib.mjs';

const ref = JSON.parse(lire(join(RACINE, 'outils-v5', 'reference-avant-v5.json')).replace(/^\uFEFF/, ''));
const erreurs = [];
for (const d of DEPOTS) {
  git(d, ['fetch', '-q', 'origin']);
  const base = ref[d].sha;
  const directs = git(d, ['rev-list', '--first-parent', '--no-merges', `${base}..origin/main`]);
  const fusions = git(d, ['rev-list', '--first-parent', '--merges', `${base}..origin/main`]).split('\n').filter(Boolean);
  console.log(`${d} : ${fusions.length} fusion(s) de PR depuis ${base.slice(0, 7)}, commits directs : ${directs ? directs.split('\n').length : 0}`);
  if (directs) erreurs.push(`${d} : commits directs sur main ${directs.split('\n').map(s => s.slice(0, 7)).join(' ')}`);
}
const diff = git('wisal-Deploy', ['diff', '--stat', `${ref['wisal-Deploy'].sha}`, 'origin/main', '--', 'versions.env']);
console.log(`versions.env : ${diff ? 'MODIFIÉ' : 'inchangé'} depuis ${ref['wisal-Deploy'].sha.slice(0, 7)}`);
if (diff) erreurs.push('versions.env modifié');
if (erreurs.length) { console.log('ÉCHEC\n' + erreurs.join('\n')); process.exit(1); }
console.log('PRODUCTION_INTACTE_OK');
