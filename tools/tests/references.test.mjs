// Une ligne citée qui se déplace est retrouvée ; un code qui change est signalé, jamais accepté en silence.
import test from 'node:test';
import assert from 'node:assert/strict';
import { extraire, recaler, referencesDecalees } from '../references.mjs';

const avant = 'import a\n\napi:\n  sante: x\nworker:\n  sante: x\nexport function cible() {';
const doc = 'Voir `wisal-front/f.ts:7` et `wisal-front/f.ts:6`.';
const lecteur = (t) => (p) => (p === 'repos/wisal-front/f.ts' ? t : null);
const { extraits } = recaler({ 'd.md': doc }, {}, lecteur(avant));
const decalees = (texte, source) => referencesDecalees('d.md', texte, extraits, lecteur(source));

test('extrait : la ligne seule si elle est unique, sinon précédée de son contexte ; jamais une ligne vide', () => {
  assert.deepEqual(extraits, { 'wisal-front/f.ts:6': 'worker:\nsante: x', 'wisal-front/f.ts:7': 'export function cible() {' });
  assert.equal(extraire(avant, 2), null);
  assert.equal(extraire(avant, 99), null);
});

test('code inchangé : rien à signaler, fins de ligne Windows comprises', () => {
  assert.deepEqual(decalees(doc, avant.replace(/\n/g, '\r\n')), []);
});

test('lignes déplacées : signalées même si la nouvelle ligne n\'est pas vide, puis corrigées', () => {
  const apres = `// ajout\n// ajout\n${avant}`;
  assert.equal(decalees(doc, apres).length, 2);
  const r = recaler({ 'd.md': doc }, extraits, lecteur(apres));
  assert.deepEqual([r.docs['d.md'], r.arelire], ['Voir `wisal-front/f.ts:9` et `wisal-front/f.ts:8`.', []]);
  assert.deepEqual(referencesDecalees('d.md', r.docs['d.md'], r.extraits, lecteur(apres)), []);
});

test('code cité modifié : à relire, y compris au second passage, jusqu\'à acceptation explicite', () => {
  const apres = avant.replace('cible()', 'autre()');
  let r = recaler({ 'd.md': doc }, extraits, lecteur(apres));
  assert.equal(r.arelire.length, 1);
  r = recaler(r.docs, r.extraits, lecteur(apres));
  assert.equal(r.arelire.length, 1);
  assert.match(decalees(doc, apres)[0], /a changé/);
  r = recaler(r.docs, r.extraits, lecteur(apres), new Set(['wisal-front/f.ts:7']));
  assert.deepEqual([r.arelire, r.extraits['wisal-front/f.ts:7']], [[], 'export function autre() {']);
});

test('citation à relire et citation déplacée au même numéro : rien n\'est écrit', () => {
  const r = recaler({ 'd.md': doc }, extraits, lecteur('// ajout\nimport a\n\napi:\n  sante: x\nworker:\n  sante: x'));
  assert.deepEqual([r.docs['d.md'], r.extraits, r.arelire.length], [doc, extraits, 1]);
});

test('citation nouvelle : validate la refuse tant qu\'elle n\'est pas enregistrée', () => {
  assert.match(decalees('`wisal-front/f.ts:1`', avant)[0], /pas enregistrée/);
});
