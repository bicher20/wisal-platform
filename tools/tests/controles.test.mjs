// Chaque contrôle doit accepter le dépôt actuel et refuser l'erreur qu'il est censé trouver.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PLATFORM, extract } from '../extract.mjs';
import { analyse, rendre } from '../impact.mjs';
import { chiffresRecopies, cheminsSuivis, documentsGeneres, domainesFaux, ecarts, referencesFausses } from '../controles.mjs';

const idx = extract();
const cfg = JSON.parse(readFileSync(join(PLATFORM, 'config', 'domaines.json'), 'utf8'));
const suivis = cheminsSuivis(['wisal-front', 'wisal-backend', 'wisal-admin', 'wisal-Deploy']);

test('fraîcheur : un seul caractère changé, un fichier absent ou en trop sont signalés', () => {
  const attendus = documentsGeneres(idx);
  const disque = { ...attendus };
  const lire = (p) => disque[p] ?? null;
  assert.deepEqual(ecarts(attendus, lire, Object.keys(disque)), []);
  const schema = 'docs/data/DATABASE_SCHEMA.md';
  disque[schema] = attendus[schema].replace(/\n/g, '\r\n');
  assert.deepEqual(ecarts(attendus, lire), [], 'les fins de ligne Windows ne comptent pas');
  disque[schema] = attendus[schema].replace('non nul', 'non nuL');
  assert.deepEqual(ecarts(attendus, lire), [`périmé ou modifié à la main : ${schema}`]);
  delete disque[schema];
  assert.deepEqual(ecarts(attendus, lire), [`absent : ${schema}`]);
  disque[schema] = attendus[schema];
  disque['docs/domains/ANCIEN.md'] = attendus['docs/domains/EMPLOI.md'];
  assert.deepEqual(ecarts(attendus, lire, Object.keys(disque)), ['plus produit par les outils, à supprimer : docs/domains/ANCIEN.md']);
});

test('références : fichier absent, casse différente, ligne vide ou hors du fichier, lien cassé', () => {
  const connus = new Set(['README.md', 'docs', 'docs/a.md', 'repos/wisal-front/src/x.ts']);
  const lire = () => 'un\n\ntrois';
  const fausses = (t, doc = 'docs/b.md') => referencesFausses(doc, t, connus, lire).erreurs.length;
  assert.equal(fausses('`wisal-front/src/x.ts:1` `wisal-front/src/x.ts` [a](a.md#titre) [b](../README.md) [c](https://exemple.ma)'), 0);
  for (const t of ['`wisal-front/src/y.ts`', '`wisal-front/src/X.ts:1`', '`wisal-front/src/x.ts:2`', '`wisal-front/src/x.ts:9`', '[a](absent.md)']) assert.equal(fausses(t), 1, t);
  assert.equal(fausses('`wisal-front/src/x.ts:2`', 'docs/audits/x.md'), 0, 'document daté');
});

test('chiffres recopiés : refusés dans un document manuel, admis dans un document généré ou daté', () => {
  const t = 'La base compte 105 tables et 53 migrations ; 320/320 routes contrôlées.';
  assert.equal(chiffresRecopies('docs/overview/X.md', t).length, 3);
  assert.equal(chiffresRecopies('docs/audits/X.md', t).length, 0);
  assert.equal(chiffresRecopies('docs/data/X.md', `# X\n\n> Généré par \`tools/docs.mjs\`\n${t}`).length, 0);
  assert.equal(chiffresRecopies('docs/overview/X.md', 'PostgreSQL 16, douze domaines, 5 essais').length, 0);
});

test('config/domaines.json correspond au code ; une table, un module, une route ou un dossier inconnus sont signalés', () => {
  assert.deepEqual(domainesFaux(cfg, idx, suivis), []);
  const faux = { domaines: [{ id: 'x', tables: ['absente'], modules: ['absent'], api: ['/api/absente'], front: ['src/absent'], admin: ['src/absent'] }], socle: [] };
  assert.equal(domainesFaux(faux, idx, suivis).length, 5);
});

test('moteur d\'impact : chaque domaine est reconnu et relié à la base, à l\'API et aux tests', () => {
  for (const d of [...cfg.domaines, ...cfg.socle]) {
    const r = analyse(`Ajouter un champ : ${d.motsCles[0]}`, idx);
    assert.ok(r.domaines.includes(d.id), d.id);
    for (const s of (d.tables ?? []).length ? ['base', 'api', 'tests'] : ['api']) assert.ok(r.items.some((x) => x.section === s), `${d.id} : section ${s} vide`);
  }
  assert.match(rendre(analyse('Ajouter un statut aux annonces immobilières', idx)), /^# CHANGE IMPACT REPORT/);
});
