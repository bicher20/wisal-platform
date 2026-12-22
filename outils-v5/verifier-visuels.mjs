// G6 : le lot de démonstration (accueil, rubrique, concept de cabinet, espace professionnel, déclinaison mobile) a été réellement
// généré : 5 PNG décodables aux dimensions demandées, non vides (écart-type des pixels), avec métadonnées complètes et statut « proposee ».
import { createRequire } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { RACINE } from './lib.mjs';

const sharp = createRequire(join(RACINE, 'wisal-backend', 'package.json'))('sharp'); // sharp déjà installé dans le backend
const lot = join(RACINE, 'wisal-visuels', 'lot-1');
const attendus = ['accueil-16x9', 'rubrique-laboratoires-4x3', 'concept-cabinet-4x3', 'espace-formation-16x9', 'accueil-mobile-9x16'];
const erreurs = [];
for (const id of attendus) {
  const png = join(lot, `${id}.png`), meta = join(lot, `${id}.json`);
  if (!existsSync(png) || !existsSync(meta)) { erreurs.push(`${id} : fichier ou métadonnées absents`); continue; }
  const m = JSON.parse(readFileSync(meta, 'utf8'));
  const info = await sharp(png).metadata();
  const stats = await sharp(png).stats();
  const ecart = Math.max(...stats.channels.slice(0, 3).map(c => c.stdev));
  console.log(`${id} : ${info.format} ${info.width}x${info.height}, écart-type ${ecart.toFixed(1)}, ${m.duree_s} s, statut ${m.statut}, origine ${m.origine}`);
  if (info.format !== 'png') erreurs.push(`${id} : format ${info.format}`);
  if (info.width !== m.parametres?.width || info.height !== m.parametres?.height) erreurs.push(`${id} : dimensions ${info.width}x${info.height} ≠ demandées`);
  if (!(ecart > 20)) erreurs.push(`${id} : image quasi uniforme (écart-type ${ecart})`);
  for (const champ of ['fournisseur', 'modele', 'prompt', 'parametres', 'date', 'droits', 'usage'])
    if (!m[champ]) erreurs.push(`${id} : métadonnée ${champ} absente`);
  if (m.statut !== 'proposee' || m.origine !== 'ia') erreurs.push(`${id} : statut/origine ${m.statut}/${m.origine}`);
  if (!Number.isInteger(m.parametres?.seed)) erreurs.push(`${id} : graine absente (non reproductible)`);
}
if (erreurs.length) { console.log('ÉCHEC\n' + erreurs.join('\n')); process.exit(1); }
console.log('VISUELS_OK');
