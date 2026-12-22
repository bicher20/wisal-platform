// G1 : les diagnostics A, B, C existent ; les 12 rubriques sont couvertes ; les chiffres de divergence main / integration
// cités correspondent à une mesure Git refaite maintenant ; chaque chemin cité existe.
import { join } from 'node:path';
import { DOCS, DEPOTS, lire, git, cheminsAbsents, tableau } from './lib.mjs';

const doc = lire(join(DOCS, 'DIAGNOSTIC.md'));
const erreurs = [];
for (const s of ['## A. Diagnostic produit', '## B. Diagnostic technique', '## C. Diagnostic UX/UI'])
  if (!doc.includes(s)) erreurs.push(`section manquante : ${s}`);

const rubriques = ['Immobilier dentaire', 'Cession et reprise', 'Financement', 'Équipement', 'Emploi et recrutement',
  'Formation et Academy', 'Aménagement et design', 'Travaux et construction', 'Fournitures et Supply', 'Campus',
  'Laboratoires', 'Actualités et guides'];
const lignesUx = tableau(doc, '## C. Diagnostic UX/UI');
for (const r of rubriques) {
  const l = lignesUx.find(c => c[0] === r);
  if (!l) erreurs.push(`rubrique absente du diagnostic UX : ${r}`);
  else if (!(l[1]?.length > 40 && /P[0-3]/.test(l[2] ?? ''))) erreurs.push(`rubrique ${r} : constat ou priorité vide`);
}

const lignesGit = tableau(doc, '**Git : divergence');
for (const d of DEPOTS) {
  git(d, ['fetch', '-q', 'origin']);
  const plus = git(d, ['rev-list', '--count', 'origin/main..origin/integration-2026-12-21']);
  const moins = git(d, ['rev-list', '--count', 'origin/integration-2026-12-21..origin/main']);
  const l = lignesGit.find(c => c[0] === d);
  if (!l) { erreurs.push(`divergence non documentée : ${d}`); continue; }
  if (l[1] !== plus || l[2] !== moins) erreurs.push(`${d} : document ${l[1]}/${l[2]}, mesuré ${plus}/${moins}`);
  console.log(`${d} : integration→main ${plus}, main→integration ${moins} (document ${l[1]}/${l[2]})`);
}

const { absents, nb } = cheminsAbsents(doc);
console.log(`${nb} chemins cités, ${absents.length} absents`);
erreurs.push(...absents.map(a => `chemin inexistant : ${a}`));
if (erreurs.length) { console.log('ÉCHEC\n' + erreurs.join('\n')); process.exit(1); }
console.log('DIAGNOSTIC_OK');
