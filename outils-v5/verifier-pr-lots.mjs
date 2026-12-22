// G9 : les PR des lots recherche (L8 : backend + site) et parcours (L4 : backend) existent et toutes leurs vérifications
// GitHub sont terminées avec succès (SUCCESS, SKIPPED ou NEUTRAL) ; aucune en attente ni en échec.
import { gh } from './lib.mjs';

const attendues = [
  ['wisal-backend', 'feat/recherche-postgres'],
  ['wisal-front', 'feat/recherche-postgres'],
  ['wisal-backend', 'test/parcours-metier'],
];
const erreurs = [];
for (const [depot, branche] of attendues) {
  const liste = JSON.parse(gh(['pr', 'list', '-R', `bicher20/${depot}`, '--head', branche, '--state', 'all',
    '--json', 'number,state,statusCheckRollup']));
  const pr = liste.find(p => p.state !== 'CLOSED');
  if (!pr) { erreurs.push(`${depot} ${branche} : aucune PR ouverte ou fusionnée`); continue; }
  const checks = pr.statusCheckRollup ?? [];
  const mauvais = checks.filter(c => c.status !== 'COMPLETED' || !['SUCCESS', 'SKIPPED', 'NEUTRAL'].includes(c.conclusion));
  console.log(`${depot}#${pr.number} (${branche}, ${pr.state}) : ${checks.map(c => `${c.name}=${c.conclusion || c.status}`).join(', ')}`);
  if (!checks.length) erreurs.push(`${depot}#${pr.number} : aucune vérification`);
  if (mauvais.length) erreurs.push(`${depot}#${pr.number} : ${mauvais.map(c => c.name).join(', ')} non vert`);
}
if (erreurs.length) { console.log('ÉCHEC\n' + erreurs.join('\n')); process.exit(1); }
console.log('PR_LOTS_OK');
