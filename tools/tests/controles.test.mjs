// Chaque contrôle doit accepter le dépôt actuel et refuser l'erreur qu'il est censé trouver.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PLATFORM, extract } from '../extract.mjs';
import { analyse, rendre } from '../impact.mjs';
import { chiffresRecopies, cheminsSuivis, documentsGeneres, domainesFaux, ecarts, indexIncomplet, referencesFausses } from '../controles.mjs';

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

test('références : fichier absent, casse différente, lien cassé', () => {
  const connus = new Set(['README.md', 'docs', 'docs/a.md', 'repos/wisal-front/src/x.ts']);
  const fausses = (t) => referencesFausses('docs/b.md', t, connus).erreurs.length;
  assert.equal(fausses('`wisal-front/src/x.ts:1` `wisal-front/src/x.ts` [a](a.md#titre) [b](../README.md) [c](https://exemple.ma)'), 0);
  for (const t of ['`wisal-front/src/y.ts`', '`wisal-front/src/X.ts:1`', '[a](absent.md)']) assert.equal(fausses(t), 1, t);
});

test('chiffres recopiés : refusés dans un document manuel, admis dans un document généré ou daté', () => {
  const t = 'La base compte 105 tables et 53 migrations ; 320/320 routes contrôlées.';
  assert.equal(chiffresRecopies('docs/overview/X.md', t).length, 3);
  assert.equal(chiffresRecopies('docs/audits/X.md', t).length, 0);
  assert.equal(chiffresRecopies('docs/data/X.md', `# X\n\n> Généré par \`tools/docs.mjs\`\n${t}`).length, 0);
  const nb = (x) => chiffresRecopies('docs/overview/X.md', x).length;
  for (const x of ['107 **tables**', '**107** tables', 'tables : 107', '**Tables** : 107.', '| Tables | 107 |', '| **Tables** | **107** |', '19 des 22 tâches', 'routes (639)']) assert.equal(nb(x), 1, x);
  for (const x of ['PostgreSQL 16, douze domaines, 5 essais', '3 écrans à créer', 'PostgreSQL 16 tables partitionnées', 'tâches : 15 min', 'Next.js 16.12 pages', 'erreur 404 pages', 'tâches (15 min)', '| Routes | 3 |']) assert.equal(nb(x), 0, x);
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

test('tâches du worker : chaque planification a son traitement ; une extraction qui ne les voit plus est signalée', () => {
  assert.deepEqual(indexIncomplet(idx), []);
  const { jobs } = idx.backend;
  const tache = (n) => jobs.find((j) => j.name === n);
  // Traitements suivis jusqu'aux tables, et ligne citée dans le bon fichier
  for (const [nom, fonction] of [['payments-expire', 'expireAbandonedPayments'], ['payments-expire', 'expireUnpaidRegistrations'], ['automations-daily', 'runCadence'], ['sla-check', 'checkSla']]) assert.ok(tache(nom)?.handlers.some((h) => h.endsWith(`#${fonction}`)), `${nom} → ${fonction}`);
  assert.ok(Object.keys(tache('payments-expire').tables).length > 0);
  const source = readFileSync(join(PLATFORM, 'repos', tache('sla-check').file), 'utf8').split('\n');
  assert.match(source[tache('sla-check').line - 1], /sla-check/);
  const perdue = { backend: { ...idx.backend, jobs: jobs.filter((j) => j.name !== 'daily-digest'), envVars: [] } };
  assert.equal(indexIncomplet(perdue).length, 2);
  const abimee = (handlers) => ({ backend: { ...idx.backend, jobs: jobs.map((j) => (j.queue === 'emails' ? { ...j, handlers } : j)) } });
  for (const handlers of [[], ['wisal-backend/src/shared/email/mailer.ts#disparue']]) assert.equal(indexIncomplet(abimee(handlers)).length, 1);
});

test('impact d\'une migration nommée : ses tables si elle est dans la référence, sinon un inconnu explicite', () => {
  const derniere = idx.backend.migrations.findLast((m) => m.tables.length);
  const numero = derniere.file.split('/').pop().slice(0, 4);
  const r = analyse(`migration ${numero}`, idx);
  assert.deepEqual([...r.tables].sort(), [...derniere.tables].sort());
  for (const s of ['base', 'backend', 'tests']) assert.ok(r.items.some((x) => x.section === s), `section ${s} vide`);
  // Autres façons de la nommer, dont le nom du fichier
  for (const d of [`migration n° ${numero}`, `migration ${derniere.file.split('/').pop()}`, `rejouer ${derniere.file.split('/').pop()}`, `migrations 9999 et ${numero}`]) assert.deepEqual([...analyse(d, idx).tables].sort(), [...derniere.tables].sort(), d);
  assert.ok(analyse(`migrations ${numero}, 9999`, idx).items.some((x) => x.quoi.includes('migration 9999 absente')));
  assert.ok(analyse('migration 9999', idx).items.some((x) => x.section === 'inconnues' && x.quoi.includes('migration 9999 absente')));
});
