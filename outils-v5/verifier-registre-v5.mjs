// G7 : chaque outil du registre V5 a un statut (retenu, écarté, à tester) et une raison ; sa licence est identique
// à celle que déclare GitHub maintenant ; une licence mixte (NOASSERTION) est détaillée.
import { join } from 'node:path';
import { DOCS, lire, tableau, licenceGithub } from './lib.mjs';

const lignes = tableau(lire(join(DOCS, 'REGISTRE_OPEN_SOURCE_V5.md')), '## Registre');
const erreurs = [];
const statuts = { retenu: 0, 'écarté': 0, 'à tester': 0 };
for (const [outil, depot, , licence, detail, statut, raison] of lignes) {
  if (!(statut in statuts)) erreurs.push(`${outil} : statut « ${statut} »`); else statuts[statut]++;
  if (!(raison?.length >= 40)) erreurs.push(`${outil} : raison trop courte`);
  if (/^[\w-]+\/[\w.-]+$/.test(depot)) { // propriétaire GitHub : sans point (gitlab.com/… exclu)
    const spdx = licenceGithub(depot);
    const ok = spdx === licence;
    console.log(`${outil.padEnd(22)} ${depot.padEnd(42)} GitHub=${spdx.padEnd(12)} registre=${licence} ${ok ? 'ok' : 'DIFFÉRENT'}`);
    if (!ok) erreurs.push(`${outil} : registre ${licence}, GitHub ${spdx}`);
    if (spdx === 'NOASSERTION' && !(detail?.length > 10)) erreurs.push(`${outil} : licence mixte non détaillée`);
  } else if (depot.startsWith('hf.co/')) {
    // Modèle Hugging Face : la licence de la fiche (API publique) doit figurer dans le détail.
    const id = depot.slice(6);
    const lic = (await (await fetch(`https://huggingface.co/api/models/${id}`)).json()).cardData?.license ?? 'AUCUNE';
    const ok = detail?.toLowerCase().includes(lic.toLowerCase());
    console.log(`${outil.padEnd(22)} ${depot.padEnd(42)} HF=${lic.padEnd(12)} ${ok ? 'ok' : 'DIFFÉRENT'}`);
    if (!ok) erreurs.push(`${outil} : licence Hugging Face ${lic} absente du détail`);
  } else {
    console.log(`${outil.padEnd(22)} ${depot.padEnd(42)} hors GitHub : détail=${detail}`);
    if (!(detail?.length > 10)) erreurs.push(`${outil} : source hors GitHub sans détail de licence`);
  }
}
console.log(`${lignes.length} outils : ${Object.entries(statuts).map(([k, v]) => `${k}=${v}`).join(', ')}`);
if (Object.values(statuts).some(v => v === 0)) erreurs.push('une catégorie de statut est vide');
if (erreurs.length) { console.log('ÉCHEC\n' + erreurs.join('\n')); process.exit(1); }
console.log('REGISTRE_V5_OK');
