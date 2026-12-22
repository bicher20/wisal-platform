// G3 : les architectures média et vidéo citent du code existant (chemins vérifiés sur disque, au moins 4 par document)
// et chaque licence affirmée pour un outil correspond à celle que déclare GitHub maintenant.
import { join } from 'node:path';
import { DOCS, lire, cheminsAbsents, licenceGithub } from './lib.mjs';

const erreurs = [];
const docs = { media: lire(join(DOCS, 'ARCHITECTURE_MEDIA.md')), video: lire(join(DOCS, 'ARCHITECTURE_VIDEO.md')) };
for (const [nom, t] of Object.entries(docs)) {
  const { absents, nb } = cheminsAbsents(t);
  console.log(`${nom} : ${nb} chemins cités, ${absents.length} absents`);
  if (nb < 4) erreurs.push(`${nom} : moins de 4 chemins de code cités`);
  erreurs.push(...absents.map(a => `${nom} : chemin inexistant ${a}`));
}
// Affirmations de licence : [document, motif de la ligne, dépôt GitHub, licence attendue dans la ligne si GitHub = NOASSERTION].
const affirmations = [
  ['video', /^\| HyperFrames/m, 'heygen-com/hyperframes'],
  ['video', /^\| Motion Canvas/m, 'motion-canvas/motion-canvas'],
  ['video', /^\| Remotion/m, 'remotion-dev/remotion', 'Remotion License'],
  ['media', /^\| `comfyui`/m, 'Comfy-Org/ComfyUI'],
];
for (const [doc, motif, depot, mixte] of affirmations) {
  const ligne = docs[doc].split(/\r?\n/).find(l => motif.test(l));
  const spdx = licenceGithub(depot);
  const attendu = spdx === 'NOASSERTION' ? mixte : spdx;
  const ok = ligne && attendu && ligne.includes(attendu);
  console.log(`${depot} : GitHub ${spdx} → document ${ok ? 'conforme' : 'NON conforme'}`);
  if (!ok) erreurs.push(`${depot} : la ligne ne cite pas « ${attendu} »`);
}
if (!/Sharp[^\n]*Apache-2\.0|sharp[^\n]*\(Apache-2\.0\)/.test(docs.media)) erreurs.push('media : licence de sharp non citée');
if (licenceGithub('lovell/sharp') !== 'Apache-2.0') erreurs.push('sharp : licence GitHub changée');
// § 6 : la démonstration est documentée (solution trouvée, lot cité et vérifiable par verifier-visuels.mjs).
if (!/## 6\. Démonstration/.test(docs.media) || !docs.media.includes('verifier-visuels.mjs')) erreurs.push('media : démonstration non documentée');
if (erreurs.length) { console.log('ÉCHEC\n' + erreurs.join('\n')); process.exit(1); }
console.log('ARCHITECTURES_OK');
