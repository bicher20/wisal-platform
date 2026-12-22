// G2 : chaque lot du plan a une priorité P0–P3, des dépôts connus, un résultat utilisateur et des dépendances
// qui existent, sans cycle ; chaque phase cite au moins un lot existant.
import { join } from 'node:path';
import { DOCS, lire, tableau } from './lib.mjs';

const doc = lire(join(DOCS, 'PLAN_TRANSFORMATION.md'));
const lots = tableau(doc, '## Lots');
const erreurs = [];
const ids = new Set(lots.map(l => l[0]));
const depotsOk = new Set(['backend', 'front', 'admin', 'Deploy', 'platform']);
const deps = new Map();
for (const [id, p, depots, resultat, dep] of lots) {
  if (!/^P[0-3]$/.test(p)) erreurs.push(`${id} : priorité « ${p} »`);
  for (const d of depots.split(',').map(s => s.trim())) if (!depotsOk.has(d)) erreurs.push(`${id} : dépôt inconnu « ${d} »`);
  if (!(resultat?.length >= 40)) erreurs.push(`${id} : résultat utilisateur trop vague`);
  const liste = dep === '—' ? [] : dep.split(',').map(s => s.trim());
  for (const x of liste) if (!ids.has(x)) erreurs.push(`${id} : dépendance inexistante ${x}`);
  deps.set(id, liste);
}
// Détection de cycle (DFS).
const etat = new Map();
const visite = n => {
  if (etat.get(n) === 1) { erreurs.push(`cycle passant par ${n}`); return; }
  if (etat.get(n) === 2) return;
  etat.set(n, 1); for (const m of deps.get(n) ?? []) visite(m); etat.set(n, 2);
};
ids.forEach(visite);
const phases = doc.slice(doc.indexOf('## Phases')).split(/\r?\n/).filter(l => /^\d\. \*\*Phase/.test(l));
if (phases.length < 3) erreurs.push(`phases : ${phases.length}`);
for (const ph of phases) if (![...ids].some(i => new RegExp(`\\b${i.replace('-', '\\-')}\\b`).test(ph))) erreurs.push(`phase sans lot : ${ph.slice(0, 40)}`);
const parP = ['P0', 'P1', 'P2', 'P3'].map(p => `${p}=${lots.filter(l => l[1] === p).length}`).join(' ');
console.log(`${lots.length} lots (${parP}), ${phases.length} phases`);
if (lots.length < 10) erreurs.push('moins de 10 lots');
if (erreurs.length) { console.log('ÉCHEC\n' + erreurs.join('\n')); process.exit(1); }
console.log('PLAN_OK');
