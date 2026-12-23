// « wisal references » ne change un numéro que si tout est prouvé. La commande complète est lancée sur un faux dépôt central.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PLATFORM } from '../extract.mjs';
import { extraire, recaler, referencesDecalees, retrouver } from '../references.mjs';

const F = 'wisal-front/f.ts';
const D = 'docs/a.md';
const source = 'import a\nconst b = 1\n\nconst c = 2\nconst d = 3\nexport function cible() {\n  return b;\n}\n';
const doc = (...n) => `${n.map((x) => `Voir \`${F}:${x}\`.`).join('\n')}\n`;
const lecteur = (t) => (p) => (p === `repos/${F}` ? t : null);

function fauxCentral(t, docs) {
  const central = mkdtempSync(join(tmpdir(), 'wisal-refs-'));
  t.after(() => rmSync(central, { recursive: true, force: true, maxRetries: 5 }));
  const git = (dir, ...a) => execFileSync('git', ['-C', dir, '-c', 'core.autocrlf=false', ...a], { stdio: 'pipe' });
  const ecrire = (p, x) => writeFileSync(join(central, p), x);
  cpSync(join(PLATFORM, 'tools'), join(central, 'tools'), { recursive: true });
  for (const d of ['docs', 'config', 'node_modules/yaml']) mkdirSync(join(central, d), { recursive: true });
  ecrire('node_modules/yaml/package.json', '{"name":"yaml","type":"module","main":"index.js"}');
  ecrire('node_modules/yaml/index.js', 'export const parse = () => ({});');
  for (const r of ['wisal-front', 'wisal-backend', 'wisal-admin', 'wisal-Deploy']) {
    mkdirSync(join(central, 'repos', r), { recursive: true });
    git(join(central, 'repos', r), 'init', '-q');
  }
  ecrire(`repos/${F}`, source);
  git(join(central, 'repos/wisal-front'), 'add', '.');
  for (const [p, x] of Object.entries(docs)) ecrire(p, x);
  git(central, 'init', '-q');
  git(central, 'add', 'docs');
  const lire = (p) => readFileSync(join(central, p), 'utf8');
  const lancer = (...a) => { const s = spawnSync(process.execPath, [join(central, 'tools/wisal.mjs'), 'references', ...a], { encoding: 'utf8' }); return { code: s.status, sortie: s.stdout + s.stderr }; };
  const premier = lancer();
  assert.equal(premier.code, 0, premier.sortie);
  return { ecrire, lire, lancer };
}

test('commande : lignes déplacées corrigées, second passage sans effet', (t) => {
  const { ecrire, lire, lancer } = fauxCentral(t, { [D]: doc(2, 4) });
  ecrire(`repos/${F}`, `// ajout\n${source}`);
  assert.equal(lancer().code, 0);
  assert.equal(lire(D), doc(3, 5));
  assert.equal(lancer().code, 0);
  assert.equal(lire(D), doc(3, 5));
});

test('commande, cas E1 : un numéro juste corrigé à la main n\'est jamais remplacé', (t) => {
  const { ecrire, lire, lancer } = fauxCentral(t, { [D]: doc(5, 6), 'docs/b.md': doc(6) });
  ecrire(`repos/${F}`, `// ajout\n${source}`);
  ecrire(D, doc(6, 6)); // 5 → 6 est juste ; 6 est aussi un ancien numéro enregistré
  const avant = JSON.parse(lire('config/references.json'))[D];
  for (let i = 0; i < 2; i++) {
    const r = lancer();
    assert.equal(r.code, 1);
    assert.match(r.sortie, /numéros changés à la main \(6, 6\)/);
    assert.equal(lire(D), doc(6, 6));
    assert.deepEqual(JSON.parse(lire('config/references.json'))[D], avant);
  }
  assert.equal(lire('docs/b.md'), doc(7), 'un autre document, non modifié, est corrigé');
  ecrire(D, doc(6, 7));
  assert.equal(lancer().code, 1, 'une correction complète demande encore l\'accord');
  assert.equal(lancer(D, F).code, 0);
  assert.equal(lancer().code, 0);
  assert.equal(lire(D), doc(6, 7));
});

test('commande : collision entre code changé et ligne déplacée, puis correction conseillée par l\'outil', (t) => {
  const { ecrire, lire, lancer } = fauxCentral(t, { [D]: doc(5, 6) });
  ecrire(`repos/${F}`, `// ajout\n${source.replace('cible()', 'autre()')}`);
  assert.equal(lancer().code, 1);
  assert.equal(lire(D), doc(5, 6), 'rien n\'est écrit');
  ecrire(D, doc(6, 7));
  assert.equal(lancer(D, F).code, 0);
  assert.equal(lancer().code, 0);
  assert.equal(lire(D), doc(6, 7));
});

test('commande : un accord sans document, ou sur un fichier non cité, est refusé', (t) => {
  const { lancer } = fauxCentral(t, { [D]: doc(5) });
  for (const a of [[`${F}:5`], [D, 'wisal-front/x.ts'], ['docs/x.md', F]]) assert.equal(lancer(...a).code, 2, a.join(' '));
});

test('cas E2 : ligne supprimée, copie identique ailleurs : à relire', () => {
  const compose = 'services:\n  api:\n    image: x\n  worker:\n    image: y\n';
  const { extraits } = recaler({ [D]: doc(2) }, {}, lecteur(compose));
  const r = recaler({ [D]: doc(2) }, extraits, lecteur('services:\n  worker:\n    image: y\nnetworks:\n  api:\n    driver: z\n'));
  assert.deepEqual([r.docs[D], r.extraits, r.arelire.length], [doc(2), extraits, 1]);
});

test('cas E2 en fin de fichier : la dernière ligne modifiée autour, avec une copie plus loin, est à relire', () => {
  const e = extraire('a:\n  x: 1\n  tls: y\n', 3);
  assert.equal(retrouver('a:\n  x: 2\n  tls: y\nb:\n  x: 1\n  tls: y\nc: 3\n', e), null);
});

test('cas E2 : original modifié autour et copie complète ajoutée ailleurs : à relire', () => {
  const e = extraire('a:\n  x: 1\n  tls: y\n  z: 1\n', 3);
  assert.equal(retrouver('a:\n  x: 2\n  tls: y\n  z: 1\nb:\n  x: 1\n  tls: y\n  z: 1\n', e), null);
});

test('cas E3 : extrait jamais unique refusé ; extrait devenu multiple à relire', () => {
  assert.equal(extraire('x\n'.repeat(60), 30), null);
  assert.equal(recaler({ [D]: doc(30) }, {}, lecteur('x\n'.repeat(60))).arelire.length, 1);
  assert.equal(retrouver(source + source, extraire(source, 5)), null);
});

test('extrait : ligne citée et voisines, lignes vides et fins de ligne Windows ignorées', () => {
  const e = extraire(source, 4);
  assert.deepEqual(e, { ligne: 4, exemplaires: 1, avant: 1, extrait: ['const b = 1', 'const c = 2', 'const d = 3'] });
  assert.equal(retrouver(source.replace(/\n/g, '\r\n'), e), 4);
  for (const n of [3, 99]) assert.equal(extraire(source, n), null);
});

test('validate : code déplacé, code changé, numéro modifié ou citation nouvelle sont signalés', () => {
  const { extraits } = recaler({ [D]: doc(5, 6) }, {}, lecteur(source));
  const nb = (texte, s) => referencesDecalees(D, texte, extraits[D], lecteur(s)).length;
  assert.equal(nb(doc(5, 6), source), 0);
  assert.equal(nb(doc(5, 6), `// ajout\n${source}`), 2);
  assert.ok(nb(doc(5, 6), source.replace('cible()', 'autre()')) > 0);
  assert.equal(nb(doc(6, 6), source), 1, 'numéro remplacé par un autre déjà cité');
  assert.equal(referencesDecalees('docs/b.md', doc(5), undefined, lecteur(source)).length, 1);
});
