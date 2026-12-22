// Documentation générée depuis l'index : registres (API, consommateurs, droits, tâches, base, relations, flux,
// dépendances) et fiches des 12 domaines. Les documents d'architecture rédigés à la main sont à côté ; ceux-ci sont
// régénérés par « wisal graph » / « node tools/docs.mjs » et ne doivent pas être modifiés à la main.
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { PLATFORM } from './extract.mjs';
import { loadIndex, importers } from './impact.mjs';
import { diagrams } from './graph.mjs';

const cell = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const code = (s) => `\`${s}\``;

export function generer(idx = loadIndex()) {
  const b = idx.backend, f = idx.front, a = idx.admin, d = idx.deploy;
  const cfg = JSON.parse(readFileSync(join(PLATFORM, 'config', 'domaines.json'), 'utf8'));
  const entete = (titre, but) => [`# ${titre}`, '', `> Généré par \`tools/docs.mjs\` depuis le code (${Object.entries(idx.reference).map(([r, s]) => `${r}@${s.slice(0, 7)}`).join(', ')}). Ne pas modifier à la main : relancer \`wisal graph\`.`, '', but, ''];
  const docs = {};
  const tableByIdent = Object.fromEntries(b.tables.map((t) => [t.ident, t]));
  const routeById = Object.fromEntries(b.routes.map((r) => [r.id, r]));
  const consumers = (rid) => ({ front: f.apiCalls.filter((c) => c.routes?.includes(rid)), admin: a.apiCalls.filter((c) => c.routes?.includes(rid)) });
  const tname = (id) => tableByIdent[id]?.name ?? id;

  // ---------------------------------------------------------------- API
  {
    const L = entete('Contrats d\'API (registre complet)', `${b.routes.length} routes montées. Colonnes : authentification (aucune / facultative / obligatoire), droits OpenFGA au montage (\`requireRelation\`) et dans le handler (\`check\`), validation Zod, tables atteintes (lecture/écriture, par les appels du handler), consommateurs. Spécification OpenAPI : **aucune n'existe** dans les dépôts ; voir \`docs/integrations/API_CONSUMERS.md\` pour la conformité des appels.`);
    for (const m of [...new Set(b.routes.map((r) => r.module))].sort()) {
      const rs = b.routes.filter((r) => r.module === m);
      L.push(`## Module ${m} (${rs.length})`, '', '| Méthode | Chemin | Auth | Droits | Validation | Tables (lecture/écriture) | Site | Admin | Source |', '|---|---|---|---|---|---|---|---|---|');
      for (const r of rs) {
        const c = consumers(r.id);
        const tabs = Object.entries(r.tables ?? {}).filter(([, v]) => v.depth <= 2).map(([t, v]) => `${tname(t)} (${v.ops.join('/')})`).slice(0, 6).join(', ');
        L.push(`| ${r.method} | ${code(r.path)} | ${r.auth} | ${cell([...r.relations, ...r.handlerRelations.map((x) => `${x}*`)].join(', '))} | ${cell(r.validation.join(' ; ').slice(0, 80))} | ${cell(tabs)} | ${c.front.length} | ${c.admin.length} | ${code(`${r.file}:${r.line}`)} |`);
      }
      L.push('');
    }
    L.push('`*` : contrôle fait dans le handler ou une fonction locale appelée par lui. Tables : profondeur d\'appel ≤ 2.');
    docs['integrations/API_CONTRACTS.md'] = L;
  }
  {
    const L = entete('Consommateurs de l\'API (site et admin)', 'Chaque appel `/api` du code non testé, la route qu\'il atteint et la fiabilité du rattachement (VERIFIED : chemin littéral et méthode connue, route choisie selon l\'ordre d\'Express ; INFERRED : chemin calculé ou méthode dynamique ; NON_APPEL : simple mention).');
    for (const [app, data] of [['wisal-front', f], ['wisal-admin', a]]) {
      const cnt = (k) => data.apiCalls.filter((c) => c.confidence === k).length;
      L.push(`## ${app}`, '', `${data.apiCalls.length} appels : ${cnt('VERIFIED')} VERIFIED, ${cnt('INFERRED')} INFERRED, ${cnt('UNKNOWN')} UNKNOWN, ${cnt('NON_APPEL')} NON_APPEL.`, '', '| Fiabilité | Méthode | Chemin appelé | Route(s) | Source |', '|---|---|---|---|---|');
      for (const c of data.apiCalls) L.push(`| ${c.confidence} | ${c.method ?? '?'} | ${code(c.path)} | ${cell(c.routes?.join(', ') ?? '')} | ${code(`${c.file}:${c.line}`)} |`);
      L.push('');
    }
    const unused = b.routes.filter((r) => r.path?.startsWith('/api') && !f.apiCalls.some((c) => c.routes?.includes(r.id)) && !a.apiCalls.some((c) => c.routes?.includes(r.id)));
    L.push(`## Routes sans consommateur trouvé dans le site ni l'admin (${unused.length})`, '', 'Appelées par d\'autres moyens (webhooks, banque, e-mails, robots, scripts e2e) ou par un chemin que l\'analyse statique ne reconstitue pas : à vérifier avant toute suppression.', '');
    for (const r of unused) L.push(`- ${code(r.id)} — ${code(`${r.file}:${r.line}`)}`);
    docs['integrations/API_CONSUMERS.md'] = L;
  }
  // ---------------------------------------------------------------- Droits
  {
    const L = entete('Droits et autorisations', `Modèle OpenFGA : ${code(b.authz.file)}. Les droits sont toujours contrôlés par l'API ; l'admin masque seulement les écrans (SECTION_PERMISSIONS).`);
    for (const t of b.authz.types) {
      L.push(`## Type ${t.type}`, '', '| Relation | Définition | Routes (montage) | Routes (handler) |', '|---|---|---|---|');
      for (const r of t.relations) {
        const m = b.routes.filter((x) => x.relations.includes(r.name)).length;
        const h = b.routes.filter((x) => x.handlerRelations.includes(r.name)).length;
        L.push(`| ${code(r.name)} | ${cell(r.definition.slice(0, 120))} | ${m} | ${h} |`);
      }
      L.push('', `Source : ${code(`${b.authz.file}:${t.line}`)}`, '');
    }
    L.push('## Routes par authentification', '', ...['aucune', 'facultative', 'obligatoire'].map((k) => `- ${k} : ${b.routes.filter((r) => r.auth === k).length} routes`), '');
    const admin = b.routes.filter((r) => r.path?.startsWith('/api/admin'));
    L.push(`Routes \`/api/admin\` avec un contrôle de droit identifié : ${admin.filter((r) => r.relations.length || r.handlerRelations.length).length} / ${admin.length}.`, '');
    L.push('## Écrans de l\'admin (affichage)', '', '| Préfixe | Droits (l\'un suffit) | Source |', '|---|---|---|', ...(a.sectionPermissions ?? []).map((s) => `| ${code(s.prefix)} | ${s.relations.join(', ')} | ${code(`${s.file}:${s.line}`)} |`));
    docs['integrations/PERMISSIONS.md'] = L;
  }
  // ---------------------------------------------------------------- Tâches
  {
    const L = entete('Événements et tâches asynchrones', 'Toutes les tâches tournent dans le processus `worker` (Compose), jamais dans le serveur web. Files BullMQ dans Redis ; boucle outbox pour les droits OpenFGA.');
    L.push('| Tâche | File | Planification | Traitement | Tables (lecture/écriture) | Source |', '|---|---|---|---|---|---|');
    for (const j of b.jobs) L.push(`| ${code(j.name)} | ${j.queue} | ${cell(j.schedule?.schedule ?? 'à la demande')} | ${cell(j.handlers.map((h) => h.split('#')[1] + '()').join(', '))} | ${cell(Object.entries(j.tables ?? {}).slice(0, 8).map(([t, v]) => `${tname(t)} (${v.ops.join('/')})`).join(', '))} | ${code(`wisal-backend/src/worker.ts:${j.line}`)} |`);
    L.push('', '## Déclencheurs à la demande (`queue.add`)', '', ...b.producers.map((p) => `- ${code(p.job)} ajouté par ${code(`${p.file}:${p.line}`)}`), '');
    L.push('## Planifications déclarées', '', ...b.schedules.map((s) => `- ${code(s.name)} : ${cell(s.schedule)} — ${code(`${s.file}:${s.line}`)}`), '');
    const hooks = b.routes.filter((r) => /webhooks|payments\/cmi|emails\/unsubscribe|promotions\/events/.test(r.path ?? ''));
    L.push('## Webhooks et points d\'entrée externes (hors CSRF)', '', ...hooks.map((r) => `- ${code(r.id)} — ${code(`${r.file}:${r.line}`)}`));
    docs['integrations/EVENTS_AND_JOBS.md'] = L;
  }
  // ---------------------------------------------------------------- Base
  {
    const L = entete('Schéma de la base de données', `${b.tables.length} tables, ${b.enums.length} types énumérés, ${b.migrations.length} migrations (Drizzle, PostgreSQL 16 + PostGIS). Pour chaque table : colonnes, clés étrangères, index, fonctions qui la lisent ou l'écrivent, routes qui l'atteignent, écrans qui consomment ces routes, tâches.`);
    for (const t of b.tables) {
      const fns = Object.values(b.functions).filter((fn) => fn.tables[t.ident]);
      const writers = fns.filter((fn) => fn.tables[t.ident].includes('écrit'));
      const readers = fns.filter((fn) => !fn.tables[t.ident].includes('écrit'));
      const rts = b.routes.filter((r) => (r.tables?.[t.ident]?.depth ?? 9) <= 1);
      const fr = new Set(rts.flatMap((r) => consumers(r.id).front.map((c) => c.file)));
      const ad = new Set(rts.flatMap((r) => consumers(r.id).admin.map((c) => c.file)));
      const jobs = b.jobs.filter((j) => (j.tables?.[t.ident]?.depth ?? 9) <= 2);
      L.push(`## ${t.name}`, '', `Source : ${code(`${t.file}:${t.line}`)} · constante Drizzle \`${t.ident}\``, '', '| Colonne | Type | Contraintes | Référence |', '|---|---|---|---|');
      for (const c of t.columns) {
        if (c.spread) { L.push(`| … | colonnes communes \`${c.spread}\` | | |`); continue; }
        L.push(`| ${c.column} | ${c.enum ? `enum ${c.enum}` : c.type} | ${[c.primaryKey && 'PK', c.notNull && 'non nul', c.unique && 'unique', c.hasDefault && 'défaut'].filter(Boolean).join(', ')} | ${c.references ? `${tname(c.references.table)}.${c.references.column}${c.references.onDelete ? ` (onDelete ${c.references.onDelete})` : ''}` : ''} |`);
      }
      if (t.indexes.length) L.push('', `Index et contraintes : ${t.indexes.map((x) => `${x.kind} ${code(x.name)}`).join(', ')}`);
      L.push('', `- Écrite par : ${writers.slice(0, 12).map((fn) => code(`${fn.file}:${fn.line}`) + ` ${fn.name}()`).join(', ') || '—'}${writers.length > 12 ? ` (+${writers.length - 12})` : ''}`,
        `- Lue par : ${readers.slice(0, 12).map((fn) => code(`${fn.file}:${fn.line}`) + ` ${fn.name}()`).join(', ') || '—'}${readers.length > 12 ? ` (+${readers.length - 12})` : ''}`,
        `- Routes (profondeur ≤ 1) : ${rts.slice(0, 15).map((r) => code(r.id)).join(', ') || '—'}${rts.length > 15 ? ` (+${rts.length - 15})` : ''}`,
        `- Site : ${[...fr].slice(0, 8).map(code).join(', ') || '—'} · Admin : ${[...ad].slice(0, 8).map(code).join(', ') || '—'}`,
        `- Tâches : ${jobs.map((j) => code(j.name)).join(', ') || '—'}`,
        `- Migrations : ${b.migrations.filter((m) => m.tables.includes(t.name)).map((m) => m.file.split('/').pop()).join(', ') || '—'}`, '');
    }
    L.push('## Types énumérés', '', ...b.enums.map((e) => `- ${code(e.name)} : ${e.values.join(', ')} — ${code(`${e.file}:${e.line}`)}`));
    docs['data/DATABASE_SCHEMA.md'] = L;
  }
  {
    const dg = diagrams(idx);
    const fks = b.tables.flatMap((t) => t.columns.filter((c) => c.references).map((c) => ({ t, c })));
    const L = entete('Relations entre entités', `${fks.length} clés étrangères déclarées. Diagramme complet : \`docs/diagrams/DATABASE_RELATIONSHIPS.mmd\`.`);
    L.push('```mermaid', dg.DATABASE_RELATIONSHIPS.split('\n').slice(1).join('\n'), '```', '', '| Table | Colonne | Référence | onDelete | Source |', '|---|---|---|---|---|');
    for (const { t, c } of fks) L.push(`| ${t.name} | ${c.column} | ${tname(c.references.table)}.${c.references.column} | ${c.references.onDelete ?? '—'} | ${code(`${t.file}:${t.line}`)} |`);
    const nofk = b.tables.filter((t) => !t.columns.some((c) => c.references) && !fks.some(({ c }) => c.references.table === t.ident));
    L.push('', `## Tables sans clé étrangère déclarée (${nofk.length})`, '', 'Liens éventuels portés par l\'application (identifiants en texte, polymorphisme) : à connaître avant toute suppression.', '', ...nofk.map((t) => `- ${t.name} — ${code(`${t.file}:${t.line}`)}`));
    docs['data/ENTITY_RELATIONSHIPS.md'] = L;
  }
  // ---------------------------------------------------------------- Parcours
  {
    const parcours = [
      ['Demande de contact sur une annonce immobilière', 'POST /api/immo/listings/:id/contact'],
      ['Demande générique (cession, rubriques) via le moteur de leads', 'POST /api/leads'],
      ['Demande de financement', 'POST /api/finance/requests'],
      ['Inscription à une session de formation', 'POST /api/academy/sessions/:id/register'],
      ['Candidature à une offre d\'emploi', 'POST /api/career/jobs/:id/apply'],
      ['Demande de projet (aménagement, travaux)', 'POST /api/projects'],
      ['Commande de fournitures', 'POST /api/supply/checkout'],
      ['Demande de devis fournitures', 'POST /api/supply/quotes'],
      ['Bon de travail laboratoire', 'POST /api/lab/orders'],
    ].filter(([, id]) => id && routeById[id]);
    const L = entete('Flux de données (parcours métier)', 'Chaque parcours part d\'une route réelle et suit l\'index : appel du site → route (contrôles) → fonctions → tables écrites → tâches qui relisent ces tables → écrans de l\'admin qui consomment des routes lisant ces tables. Seules les relations trouvées dans le code sont dessinées.');
    for (const [titre, id] of parcours) {
      const r = routeById[id];
      const callers = [...new Map(consumers(id).front.map((c) => [c.file, c])).values()];
      const TRANSVERSES = new Set(['notifications', 'outbox', 'settings', 'auditLogs', 'staffNotifications', 'emailDeliveries', 'contentEntries']);
      const writtenAll = Object.entries(r.tables).filter(([, v]) => v.ops.includes('écrit') && v.depth <= 2).map(([t]) => t);
      const written = writtenAll.filter((t) => !TRANSVERSES.has(t));
      const transverses = writtenAll.filter((t) => TRANSVERSES.has(t));
      const jobs = b.jobs.filter((j) => written.some((t) => (j.tables?.[t]?.depth ?? 9) <= 1));
      const adminRoutes = b.routes.filter((x) => x.path?.startsWith('/api/admin') && written.some((t) => (x.tables?.[t]?.depth ?? 9) <= 1));
      const adminFiles = [...new Set(adminRoutes.flatMap((x) => consumers(x.id).admin.map((c) => c.file)))];
      L.push(`## ${titre}`, '', '```text', 'Professionnel', '      │', '      ▼', `Site : ${callers.slice(0, 3).map((c) => c.file.replace('wisal-front/', '')).join(', ') || '(aucun appel trouvé)'}`, '      │', '      ▼',
        `API ${r.id}  (${r.file.replace('wisal-backend/', '')}:${r.line})`, `      ├── authentification : ${r.auth}`, `      ├── validation : ${r.validation.length ? 'Zod (validate)' : 'aucune déclarée au montage'}`, `      ├── droits : ${[...r.relations, ...r.handlerRelations].join(', ') || 'aucun'}`,
        '      │', '      ▼', `Fonctions : ${r.calls.slice(0, 4).map((c) => c.split('#')[1] + '()').join(', ')}`, '      │', '      ▼', `PostgreSQL (écrit) : ${written.map(tname).join(', ') || '—'}`, `      ├── effets transverses : ${transverses.map(tname).join(', ') || '—'}`,
        '      │', `      ├── tâches qui relisent ces données : ${jobs.map((j) => j.name).join(', ') || '—'}`, '      ▼', `Admin : ${adminFiles.slice(0, 4).map((x) => x.replace('wisal-admin/', '')).join(', ') || '—'}`, '```', '');
    }
    docs['data/DATA_FLOWS.md'] = L;
  }
  // ---------------------------------------------------------------- Dépendances
  {
    const modOf = (file) => file.match(/src\/modules\/([^/]+)\//)?.[1] ?? (file.includes('/shared/') ? 'shared' : null);
    const deps = {};
    for (const [file, ds] of Object.entries(b.importGraph)) { const m = modOf(file); if (!m) continue; for (const x of ds) { const n = modOf(x); if (n && n !== m) (deps[m] ??= new Set()).add(n); } }
    const L = entete('Carte des dépendances', 'Dépendances entre modules du backend (imports statiques), puis dossiers du site et de l\'admin vers les modules d\'API qu\'ils appellent. Une flèche « A → B » signifie : modifier B peut casser A.');
    L.push('## Backend : module → modules importés', '', '| Module | Dépend de | Est utilisé par |', '|---|---|---|');
    for (const m of Object.keys(deps).sort()) L.push(`| ${m} | ${[...deps[m]].sort().join(', ')} | ${Object.entries(deps).filter(([, s]) => s.has(m)).map(([k]) => k).sort().join(', ')} |`);
    for (const [app, data] of [['wisal-front', f], ['wisal-admin', a]]) {
      const map = {};
      for (const c of data.apiCalls) for (const id of c.routes ?? []) { const dir = c.file.split('/').slice(1, 4).join('/'); (map[dir] ??= new Set()).add(routeById[id]?.module); }
      L.push('', `## ${app} : dossier → modules d'API appelés`, '', '| Dossier | Modules |', '|---|---|', ...Object.keys(map).sort().map((k) => `| ${code(k)} | ${[...map[k]].filter(Boolean).sort().join(', ')} |`));
    }
    L.push('', '## Infrastructure', '', '| Service | Construit depuis / image | Dépend de | Réseaux | Volumes |', '|---|---|---|---|---|', ...d.services.map((s) => `| ${s.name} | ${cell(s.build ?? s.image)} | ${s.dependsOn.join(', ')} | ${s.networks.join(', ')} | ${cell(s.volumes.join(', '))} |`));
    L.push('', '## Configuration partagée du Compose', '', ...d.anchors.map((x) => `- ${code(x.key)} (&${x.anchor}) : ${x.services.join(', ')} — ${code(`${d.composeFile}:${x.line}`)}`));
    docs['impact/DEPENDENCY_MAP.md'] = L;
  }
  // ---------------------------------------------------------------- Domaines
  const fichierDomaine = { immobilier: 'IMMOBILIER', cession: 'CESSION_REPRISE', financement: 'FINANCEMENT', equipement: 'EQUIPEMENT', emploi: 'EMPLOI', academy: 'ACADEMY', amenagement: 'AMENAGEMENT', travaux: 'TRAVAUX', fournitures: 'FOURNITURES', campus: 'CAMPUS', laboratoires: 'LABORATOIRES', actualites: 'ACTUALITES' };
  for (const dom of cfg.domaines) {
    const inDirs = (file, app) => (dom[app] ?? []).some((x) => file.startsWith(`${app === 'front' ? 'wisal-front' : 'wisal-admin'}/${x}`));
    const rts = b.routes.filter((r) => dom.api.some((p) => r.path === p || r.path?.startsWith(`${p}/`)));
    const tables = dom.tables.filter((t) => b.tables.some((x) => x.name === t));
    const idents = new Set(tables.map((t) => b.tables.find((x) => x.name === t).ident));
    const appPages = (app, data) => {
      const callFiles = new Set(data.apiCalls.filter((c) => c.routes?.some((id) => rts.some((r) => r.id === id))).map((c) => c.file));
      const pages = data.pages.filter((p) => callFiles.has(p.file) || importers(data.importGraph, callFiles, 5).has(p.file) || inDirs(p.file, app));
      return { callFiles, pages };
    };
    const fp = appPages('front', f), ap = appPages('admin', a);
    const relations = [...new Set(rts.flatMap((r) => [...r.relations, ...r.handlerRelations]))];
    const jobs = b.jobs.filter((j) => [...idents].some((t) => (j.tables?.[t]?.depth ?? 9) <= 2));
    const tests = b.tests.filter((t) => t.tables.some((x) => idents.has(x)) || t.paths.some((p) => dom.api.some((x) => p.startsWith(x))));
    const ftests = Object.entries(f.testImports).filter(([, ds]) => ds.some((x) => fp.callFiles.has(x) || inDirs(x, 'front'))).map(([t]) => t);
    const atests = Object.entries(a.testImports).filter(([, ds]) => ds.some((x) => ap.callFiles.has(x) || inDirs(x, 'admin'))).map(([t]) => t);
    const fks = b.tables.filter((t) => idents.has(t.ident)).flatMap((t) => t.columns.filter((c) => c.references).map((c) => `${t.name}.${c.column} → ${tname(c.references.table)}`));
    const others = cfg.domaines.filter((o) => o.id !== dom.id && o.tables.some((t) => tables.includes(t))).map((o) => `${o.titre} (tables partagées : ${o.tables.filter((t) => tables.includes(t)).join(', ')})`);
    const writes = new Set(rts.filter((r) => r.method !== 'GET').flatMap((r) => Object.entries(r.tables).filter(([, v]) => v.ops.includes('écrit')).map(([t]) => tname(t))));
    const L = entete(`Domaine : ${dom.titre}`, `Points d'entrée (config/domaines.json) : préfixes d'API ${dom.api.map(code).join(', ')} ; modules ${dom.modules.map(code).join(', ')}. Tout le reste est déduit du code.`);
    L.push('## Vue d\'ensemble', '', `- ${rts.length} routes (${rts.filter((r) => r.path.startsWith('/api/admin')).length} d'administration), ${tables.length} tables propres, ${fp.pages.length} pages du site, ${ap.pages.length} écrans d'admin, ${jobs.length} tâches, ${tests.length} fichiers de tests d'API/e2e.`,
      `- Tables écrites par les routes du domaine : ${[...writes].join(', ') || '—'}.`, '');
    L.push('## Pages du site', '', ...(fp.pages.length ? fp.pages.map((p) => `- ${code(p.route)} — ${code(p.file)}`) : ['—']), '');
    L.push('## Composants et modules du site qui appellent l\'API du domaine', '', ...([...fp.callFiles].map((x) => `- ${code(x)}`).concat(fp.callFiles.size ? [] : ['—'])), '');
    L.push('## Écrans de l\'admin', '', ...(ap.pages.length ? ap.pages.map((p) => `- ${code(p.route)} — ${code(p.file)}`) : ['—']), '');
    L.push('## Endpoints', '', '| Méthode | Chemin | Auth | Droits | Source |', '|---|---|---|---|---|', ...rts.map((r) => `| ${r.method} | ${code(r.path)} | ${r.auth} | ${cell([...r.relations, ...r.handlerRelations].join(', '))} | ${code(`${r.file}:${r.line}`)} |`), '');
    L.push('## Services backend (fonctions appelées par les routes)', '', ...[...new Set(rts.flatMap((r) => r.calls))].map((c) => b.functions[c]).filter(Boolean).slice(0, 40).map((fn) => `- ${fn.name}() — ${code(`${fn.file}:${fn.line}`)}`), '');
    L.push('## Tables et relations', '', ...tables.map((t) => { const x = b.tables.find((y) => y.name === t); return `- ${t} — ${code(`${x.file}:${x.line}`)}`; }), '', ...(fks.length ? ['Clés étrangères :', '', ...fks.map((x) => `- ${x}`)] : []), '');
    L.push('## Droits', '', relations.length ? relations.map(code).join(', ') : 'Aucun droit OpenFGA sur les routes publiques du domaine.', '');
    L.push('## Tâches asynchrones', '', ...(jobs.length ? jobs.map((j) => `- ${code(j.name)} (${j.schedule?.schedule ?? 'à la demande'}) — ${code(`wisal-backend/src/worker.ts:${j.line}`)}`) : ['—']), '');
    L.push('## Infrastructure', '', `- API et worker : services ${code('api')} et ${code('worker')} (${code(`${d.composeFile}:${d.services.find((s) => s.name === 'api')?.line}`)}), PostgreSQL, Redis, OpenFGA.`, ...(rts.some((r) => r.revalidate) ? ['- Écritures suivies d\'une revalidation du cache du site (`revalidateOnWrite`).'] : []), ...(rts.some((r) => /photo|upload|document|file/.test(r.path)) ? [`- Fichiers : volume ${code('storage')}, service ${code('statique')} (médias publics), ClamAV pour les documents privés.`] : []), '');
    L.push('## Tests', '', ...tests.map((t) => `- ${t.kind === 'e2e' ? 'e2e' : 'API'} ${code(t.file)}`), ...ftests.map((t) => `- site ${code(t)}`), ...atests.map((t) => `- admin ${code(t)}`), ...(tests.length + ftests.length + atests.length ? [] : ['—']), '');
    L.push('## Dépendances envers les autres domaines', '', ...(others.length ? others.map((o) => `- ${o}`) : ['—']), '');
    docs[`domains/${fichierDomaine[dom.id]}.md`] = L;
  }
  return docs;
}

if (process.argv[1] && process.argv[1].endsWith('docs.mjs')) {
  const docs = generer();
  for (const [p, lines] of Object.entries(docs)) {
    const full = join(PLATFORM, 'docs', p);
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, `${lines.join('\n')}\n`);
    console.log(`docs/${p} (${lines.length} lignes)`);
  }
}
