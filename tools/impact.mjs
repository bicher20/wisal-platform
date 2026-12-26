// Moteur d'analyse d'impact : « wisal impact "<changement demandé>" ».
// Points d'entrée : config/domaines.json (mots-clés → domaines, notions). Propagation : reports/index.json (code réel).
// Fiabilité : VERIFIED = référence directe dans le code (import, appel, déclaration) ; INFERRED = relation probable
// (mot-clé, profondeur d'appel ≥ 2, chemin d'API calculé) ; UNKNOWN = non vérifiable statiquement.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { extract, PLATFORM, REPOS } from './extract.mjs';

const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const V = 'VERIFIED', I = 'INFERRED', U = 'UNKNOWN';

export function loadIndex() {
  const p = join(PLATFORM, 'reports', 'index.json');
  const heads = Object.fromEntries(['wisal-backend', 'wisal-front', 'wisal-admin', 'wisal-Deploy'].map((r) => [r, execFileSync('git', ['-C', join(REPOS, r), 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()]));
  if (existsSync(p)) {
    const idx = JSON.parse(readFileSync(p, 'utf8'));
    if (Object.entries(heads).every(([r, s]) => idx.reference?.[r] === s)) return idx;
  }
  const idx = extract();
  mkdirSync(join(PLATFORM, 'reports'), { recursive: true });
  writeFileSync(p, JSON.stringify(idx));
  return idx;
}

const config = () => JSON.parse(readFileSync(join(PLATFORM, 'config', 'domaines.json'), 'utf8'));

/** Fichiers qui importent (directement ou transitivement, profondeur bornée) l'un des fichiers donnés. */
export function importers(graph, targets, maxDepth = 4) {
  const rev = {};
  for (const [f, deps] of Object.entries(graph)) for (const d of deps) (rev[d] ??= []).push(f);
  const out = new Map();
  let frontier = [...targets].map((t) => [t, 0]);
  while (frontier.length) {
    const next = [];
    for (const [f, d] of frontier) for (const imp of rev[f] ?? []) {
      if (out.has(imp) || targets.has(imp) || d + 1 > maxDepth) continue;
      out.set(imp, { depth: d + 1, via: f });
      next.push([imp, d + 1]);
    }
    frontier = next;
  }
  return out;
}

export function analyse(demande, idx = loadIndex()) {
  const cfg = config();
  const q = ` ${norm(demande)} `;
  const items = [];
  // score : 3 = cœur du changement (domaine visé, écriture), 2 = consommateur direct, 1 = périphérique (simple lecture ailleurs)
  const add = (section, quoi, ou, confiance, pourquoi, score = 2) => {
    if (!items.some((x) => x.section === section && x.quoi === quoi && x.ou === ou)) items.push({ section, quoi, ou, confiance, pourquoi, score });
  };
  const hit = (kws) => kws.find((k) => q.includes(norm(k)));

  // 1. Domaines et notions reconnus dans la demande
  const domaines = [...cfg.domaines, ...cfg.socle].map((d) => ({ d, k: hit(d.motsCles) })).filter((x) => x.k);
  const notions = cfg.notions.map((n) => ({ n, k: hit(n.motsCles) })).filter((x) => x.k);
  for (const { d, k } of domaines) add('domaines', d.titre, 'config/domaines.json', I, `mot-clé « ${k} » dans la demande`);
  const has = (id) => notions.some((x) => x.n.id === id);

  const b = idx.backend;
  const tableBySql = Object.fromEntries(b.tables.map((t) => [t.name, t]));
  const enumByName = Object.fromEntries(b.enums.map((e) => [e.name, e]));

  // 2. Tables de départ (et colonnes visées)
  const seedTables = new Set();
  const dataNotion = has('statut') || has('champ') || (!notions.length && domaines.length);
  for (const { d } of domaines) {
    const tlist = (d.tables ?? []).filter((t) => tableBySql[t]);
    if (!tlist.length) continue;
    if (has('statut')) {
      // Colonnes de statut : celles nommées status/stage/state ; les colonnes énumérées seulement si le domaine n'en a aucune
      const isNamed = (c) => /(^|_)(status|stage|state)$/.test(c.column ?? '');
      const domainHasNamed = tlist.some((t) => tableBySql[t].columns.some(isNamed));
      for (const t of tlist) {
        const tb = tableBySql[t];
        const cols = domainHasNamed ? tb.columns.filter(isNamed) : tb.columns.filter((c) => c.enum);
        if (cols.length || /stage|status/.test(t)) {
          seedTables.add(t);
          for (const c of cols) {
            add('base', `${t}.${c.column}${c.enum ? ` (enum ${c.enum} : ${enumByName[c.enum]?.values.join(', ')})` : ''}`, `${tb.file}:${tb.line}`, V, 'colonne de statut de la table du domaine');
            if (c.enum && enumByName[c.enum]) add('base', `type énuméré ${c.enum}`, `${enumByName[c.enum].file}:${enumByName[c.enum].line}`, V, 'définition pgEnum à modifier');
          }
          if (/stage|status/.test(t)) add('base', `table de référence ${t} (valeurs en lignes, pas en enum)`, `${tb.file}:${tb.line}`, V, 'statuts stockés comme données');
        }
      }
    } else if (dataNotion) {
      const main = tlist[0];
      seedTables.add(main);
      add('base', `table principale ${main} (${tableBySql[main].columns.length} colonnes)`, `${tableBySql[main].file}:${tableBySql[main].line}`, V, 'table d\'entrée du domaine');
    }
  }
  // Migration nommée par son numéro (« migration 0060 ») : ses tables sont le point de départ
  // Aussi « migrations 0059 et 0060 », « migration n° 0060 », « 0060_nom.sql »
  const numeros = [...q.matchAll(/\bmigrations?((?:[\s,;&]+|et |n[°o]s? ?|\d{4}(?:_\w+(?:\.sql)?)?(?![\d\w]))+)/g)].flatMap((m) => [...m[1].matchAll(/(?<![\w])\d{4}(?=_|\b)/g)].map((x) => x[0]));
  numeros.push(...[...q.matchAll(/(?<![\w])(\d{4})_\w+\.sql\b/g)].map((x) => x[1]));
  for (const numero of new Set(numeros)) {
    const m = b.migrations.find((x) => x.file.split('/').pop().startsWith(`${numero}_`));
    if (!m) { add('inconnues', `migration ${numero} absente de la référence analysée (dernière : ${b.migrations.at(-1)?.file.split('/').pop() ?? 'aucune'}) : rien n'est analysé pour elle`, 'config/reference.json', U, 'branche non fusionnée ou numéro faux'); continue; }
    add('base', `migration ${m.file.split('/').pop()} : ${m.tables.length} table(s)`, m.file, V, 'migration nommée dans la demande', 3);
    for (const t of m.tables) seedTables.add(t);
  }
  // CRM « statut » : la table d'étapes est dans le socle
  const seedIdents = new Set([...seedTables].map((t) => tableBySql[t].ident));

  // 3. Base : définitions, migrations existantes, clés étrangères entrantes
  for (const t of seedTables) {
    const tb = tableBySql[t];
    add('fichiers_directs', `schéma Drizzle de ${t}`, `${tb.file}:${tb.line}`, V, 'déclaration pgTable');
    const migs = b.migrations.filter((m) => m.tables.includes(t));
    if (migs.length) add('base', `${migs.length} migration(s) existante(s) touchent ${t} (dernière : ${migs.at(-1).file.split('/').pop()})`, migs.at(-1).file, V, 'historique des migrations');
    add('base', `nouvelle migration Drizzle à générer (npm run db:generate) pour ${t}`, 'wisal-backend/drizzle/', I, 'tout changement de schéma passe par une migration générée (wisal-backend/AGENTS.md)');
    for (const other of b.tables) for (const c of other.columns) if (c.references && tableBySql[t] && c.references.table === tableBySql[t].ident) {
      add('base', `clé étrangère ${other.name}.${c.column} → ${t}.${c.references.column}${c.references.onDelete ? ` (onDelete ${c.references.onDelete})` : ''}`, `${other.file}:${other.line}`, V, 'référence déclarée');
    }
  }

  // 4. Fonctions et fichiers backend qui lisent ou écrivent ces tables
  const domainModules = new Set(domaines.flatMap(({ d }) => d.modules ?? []));
  const moduleOf = (f) => f.match(/src\/modules\/([^/]+)\//)?.[1];
  const backFiles = new Map();
  for (const fn of Object.values(b.functions)) for (const [id, ops] of Object.entries(fn.tables)) if (seedIdents.has(id)) {
    const inDomain = domainModules.has(moduleOf(fn.file));
    const writes = ops.includes('écrit');
    const score = inDomain ? 3 : writes ? 2 : 1;
    add('backend', `${fn.name}() — ${ops.join('/')} ${id}`, `${fn.file}:${fn.line}`, V, inDomain ? 'référence directe à la table (module du domaine)' : writes ? 'écrit la table depuis un autre domaine : concerné si la colonne est obligatoire sans défaut, ou pour un statut/renommage' : 'lecture depuis un autre domaine', score);
    backFiles.set(fn.file, Math.max(backFiles.get(fn.file) ?? 0, score));
  }
  for (const [f, s] of backFiles) {
    if (s >= 3) add('fichiers_directs', f.split('/').pop(), f, V, 'lit ou écrit une table concernée dans un module du domaine', 3);
    else if (s === 2) add('indirects', `${f.split('/').pop()} écrit la table (autre domaine)`, f, V, 'à modifier si la colonne est obligatoire sans défaut, ou si un statut/une valeur change', 2);
    else add('indirects', `${f.split('/').pop()} lit seulement la table (autre domaine)`, f, V, 'lecture : rarement cassée par un ajout facultatif, à vérifier pour un renommage ou une suppression', 1);
  }

  // 5. Routes atteintes (par les tables) et routes visées (par les préfixes d'API du domaine)
  const routes = new Map();
  for (const r of b.routes) for (const id of seedIdents) {
    const t = r.tables?.[id];
    if (!t) continue;
    const conf = t.depth <= 1 ? V : I;
    const prev = routes.get(r.id);
    if (!prev || (prev.conf === I && conf === V)) routes.set(r.id, { r, conf, why: t.depth === 0 ? `requête directe sur ${id}` : `${id} atteinte via ${t.via.split('#').pop()}() (profondeur ${t.depth})` });
  }
  if (has('contrat_api') || (!dataNotion && domaines.length && !notions.some((n) => ['upload', 'redis', 'docker', 'email', 'paiement'].includes(n.n.id)))) {
    for (const { d } of domaines) for (const p of d.api ?? []) for (const r of b.routes) if (r.path && (r.path === p || r.path.startsWith(`${p}/`))) {
      if (!routes.has(r.id)) routes.set(r.id, { r, conf: V, why: `préfixe d'API du domaine ${p}` });
    }
  }
  // Notions « fichiers » (upload, e-mail, paiement…) : routes des fichiers concernés
  const notionBackFiles = new Set();
  for (const { n } of notions) for (const dir of n.backend ?? []) for (const f of b.files) if (f.startsWith(`wisal-backend/${dir}`)) notionBackFiles.add(f);
  for (const f of notionBackFiles) add('fichiers_directs', f.split('/').pop(), f, I, 'fichier de la notion visée (config/domaines.json)');
  if (notionBackFiles.size) {
    for (const r of b.routes) if (notionBackFiles.has(r.file) || r.functions?.some((fn) => notionBackFiles.has(fn.split('#')[0]))) {
      if (!routes.has(r.id)) routes.set(r.id, { r, conf: notionBackFiles.has(r.file) ? V : I, why: notionBackFiles.has(r.file) ? 'route déclarée dans un fichier de la notion' : 'appelle une fonction d\'un fichier de la notion' });
    }
    const imp = importers(b.importGraph, notionBackFiles, 2);
    for (const [f, info] of imp) add('backend', `importe ${info.via.split('/').pop()}`, f, info.depth === 1 ? V : I, `import statique (profondeur ${info.depth})`);
  }
  // Notion « paquets » (Redis…) : fichiers qui importent ces paquets
  for (const { n } of notions) for (const pkg of n.paquets ?? []) for (const [f, pkgs] of Object.entries(b.filePackages)) if (pkgs.includes(pkg)) {
    add('fichiers_directs', `${f.split('/').pop()} (importe ${pkg})`, f, V, `import du paquet ${pkg}`);
    const imp = importers(b.importGraph, new Set([f]), 1);
    for (const [g] of imp) add('backend', `utilise ${f.split('/').pop()} (${pkg})`, g, V, 'import statique');
  }
  const domainApi = domaines.flatMap(({ d }) => d.api ?? []);
  const routeScore = (r) => (domainModules.has(r.module) || domainApi.some((p) => r.path === p || r.path?.startsWith(`${p}/`)) ? 3 : 1);
  for (const [, { r, conf, why }] of routes) {
    add('api', `${r.id} (auth ${r.auth}${r.relations.length ? ` ; droits ${r.relations.join(', ')}` : ''})`, `${r.file}:${r.line}`, conf, why, routeScore(r));
    if (r.relations.length || r.handlerRelations.length) add('permissions', `${r.id} : ${[...r.relations, ...r.handlerRelations.map((x) => `${x} (dans le handler)`)].join(', ')}`, `${r.file}:${r.line}`, V, 'requireRelation / check OpenFGA');
    if (r.validation.length) add('backend', `validation Zod de ${r.id} : ${r.validation.join(' ; ').slice(0, 140)}`, `${r.file}:${r.line}`, conf, 'middleware validate()');
    if (r.revalidate) add('frontend', `cache du site revalidé après écriture sur ${r.id}`, r.mountedAt, V, 'revalidateOnWrite au montage');
  }
  // Services métier appelés directement par les routes concernées (premier niveau d'appel)
  for (const [, { r, conf }] of routes) for (const c of r.calls ?? []) {
    const fn = b.functions[c];
    if (!fn) continue;
    const inDomain = domainModules.has(moduleOf(fn.file));
    add('backend', `${fn.name}() appelée par ${r.id}`, `${fn.file}:${fn.line}`, conf, inDomain ? 'appel direct depuis le handler de la route' : 'utilitaire transverse appelé par la route', inDomain ? routeScore(r) : 1);
    if (routeScore(r) >= 3 && inDomain) add('fichiers_directs', fn.file.split('/').pop(), fn.file, conf, 'service métier d\'une route du domaine', 3);
  }
  // Fichiers de routes du domaine et leurs schémas Zod : presque toujours à modifier avec le contrat ou les données
  const coreRouteFiles = new Set([...routes.values()].filter(({ r, conf }) => routeScore(r) >= 3 && conf === V && domainModules.has(r.module)).map((x) => x.r.file));
  for (const f of coreRouteFiles) add('fichiers_directs', f.split('/').pop(), f, V, 'routes du domaine concernées', 3);
  for (const f of new Set([...routes.values()].map((x) => x.r.file))) for (const dep of b.importGraph[f] ?? []) if (/\.schema\.ts$/.test(dep)) {
    add('backend', `schéma de validation ${dep.split('/').pop()}`, dep, V, `importé par ${f.split('/').pop()}`, coreRouteFiles.has(f) ? 3 : 2);
    if (coreRouteFiles.has(f)) add('fichiers_directs', dep.split('/').pop(), dep, V, `validation Zod des routes du domaine (${f.split('/').pop()})`, 3);
  }

  // 6. Consommateurs : site et admin
  const routeIds = new Set(routes.keys());
  for (const [app, sec] of [['front', 'frontend'], ['admin', 'admin']]) {
    const a = idx[app];
    const callFiles = new Set();
    for (const c of a.apiCalls) if (c.routes?.some((id) => routeIds.has(id))) {
      const rConf = c.routes.map((id) => routes.get(id)?.conf).includes(V) ? V : I;
      const conf = c.confidence === V && rConf === V ? V : I;
      const sc = Math.max(...c.routes.filter((id) => routeIds.has(id)).map((id) => routeScore(routes.get(id).r)));
      add(sec, `${c.method ?? '?'} ${c.path}`, `${c.file}:${c.line}`, conf, `appel ${c.fn ?? 'littéral'} → ${c.routes.filter((id) => routeIds.has(id)).join(', ')}`, sc);
      callFiles.add(c.file);
    }
    // Modules du domaine importés par un consommateur (types, modèle de formulaire, conversion de charge utile)
    const repoName = app === 'front' ? 'wisal-front' : 'wisal-admin';
    const domainDirs = domaines.flatMap(({ d }) => d[app] ?? []).map((d) => `${repoName}/${d}`);
    for (const f of callFiles) for (const dep of a.importGraph[f] ?? []) {
      if (callFiles.has(dep) || !domainDirs.some((d) => dep.startsWith(d))) continue;
      add(sec, `module importé par ${f.split('/').pop()} (types, formulaire ou conversion des données)`, dep, I, 'dépendance d\'un consommateur, dans un dossier du domaine', 2);
    }
    const pageFiles = new Set(a.pages.map((p) => p.file));
    const pagesHit = new Map();
    for (const f of callFiles) if (pageFiles.has(f)) pagesHit.set(f, { depth: 0, via: f });
    for (const [f, info] of importers(a.importGraph, callFiles, 5)) if (pageFiles.has(f)) pagesHit.set(f, info);
    for (const [f, info] of pagesHit) {
      const route = a.pages.find((p) => p.file === f)?.route;
      add(sec, `page ${route}`, f, V, info.depth === 0 ? 'appelle l\'API directement' : `importe (profondeur ${info.depth}) un fichier qui appelle l'API`);
    }
    // Dossiers du domaine et notion : textes qui citent les colonnes visées (types, filtres, badges, formulaires)
    const dirs = [...domaines.flatMap(({ d }) => d[app] ?? []), ...notions.flatMap(({ n }) => n[app] ?? [])];
    const colNames = [...seedTables].flatMap((t) => tableBySql[t].columns.filter((c) => c.prop && (has('statut') ? c.enum || /status|stage/.test(c.column) : false)).map((c) => c.prop));
    for (const f of a.files) if (dirs.some((d) => f.startsWith(`${app === 'front' ? 'wisal-front' : 'wisal-admin'}/${d}`))) {
      let text = '';
      try { text = readFileSync(join(REPOS, f), 'utf8'); } catch { continue; }
      const mentions = colNames.filter((c) => new RegExp(`\\b${c}\\b`).test(text));
      if (mentions.length) add(sec, `cite ${mentions.join(', ')} (type, filtre, badge ou formulaire)`, f, I, 'dossier du domaine + nom de colonne');
      else if (!callFiles.has(f) && notions.some(({ n }) => (n[app] ?? []).some((d) => f.startsWith(`${app === 'front' ? 'wisal-front' : 'wisal-admin'}/${d}`)))) add(sec, 'fichier de la notion visée', f, I, 'config/domaines.json');
    }
    // Droits d'affichage de l'admin pour les pages touchées
    if (app === 'admin') for (const [f] of pagesHit) {
      const route = a.pages.find((p) => p.file === f)?.route ?? '';
      const sp = (a.sectionPermissions ?? []).filter((s) => route === s.prefix || route.startsWith(`${s.prefix}/`)).sort((x, y) => y.prefix.length - x.prefix.length)[0];
      if (sp) add('permissions', `écran ${route} affiché si ${sp.relations.join(' ou ')}`, `${sp.file}:${sp.line}`, V, 'SECTION_PERMISSIONS');
    }
    // Tests du site / de l'admin qui importent un fichier touché
    const touched = new Set([...callFiles, ...pagesHit.keys()]);
    for (const [t, deps] of Object.entries(a.testImports ?? {})) if (deps.some((d) => touched.has(d))) add('tests', `test ${app} ${t.split('/').pop()}`, t, V, 'importe un fichier touché');
  }

  // 7. Tâches asynchrones
  for (const j of b.jobs) for (const id of seedIdents) {
    const t = j.tables?.[id];
    if (t) add('taches', `${j.name} (file ${j.queue}${j.schedule?.schedule ? ` ; ${j.schedule.schedule}` : ''}) — ${t.ops.join('/')} ${id}`, `${j.file}:${j.line}`, t.depth <= 1 ? V : I, `via ${t.via.split('#').pop()}()`);
  }
  for (const j of b.jobs) if (j.handlers.some((h) => notionBackFiles.has(h.split('#')[0]))) add('taches', `${j.name} (file ${j.queue})`, `${j.file}:${j.line}`, V, 'traitée par un fichier de la notion');
  if (has('redis')) for (const j of b.jobs) add('taches', `${j.name} (file ${j.queue}) dépend de Redis`, `${j.file}:${j.line}`, j.queue === 'boucle du worker' ? I : V, 'BullMQ stocke ses files dans Redis');

  // 8. Tests backend
  const touchedBack = new Set([...backFiles.keys(), ...[...routes.values()].map((x) => x.r.file), ...notionBackFiles]);
  const routePaths = [...routes.values()].map((x) => x.r.path);
  for (const t of b.tests) {
    const byTable = t.tables.filter((x) => seedIdents.has(x));
    const byImport = (t.imports ?? []).filter((x) => touchedBack.has(x));
    const byPath = t.paths.filter((p) => routePaths.some((rp) => rp && new RegExp(`^${rp.replace(/:[\w]+/g, '[^/]+').replace(/\*\w+/g, '.+')}$`).test(p.replace(/:p/g, 'x'))));
    if (byTable.length || byImport.length || byPath.length) add('tests', `${t.kind === 'e2e' ? 'e2e' : 'test d\'API (base réelle, CI)'} ${t.file.split('/').pop()}`, t.file, V, [byTable.length && `tables ${byTable.join(', ')}`, byImport.length && 'importe un fichier touché', byPath.length && `appelle ${byPath.slice(0, 2).join(', ')}`].filter(Boolean).join(' ; '));
  }

  // 9. Infrastructure et déploiement
  const d = idx.deploy;
  const touches = { back: touchedBack.size > 0 || seedTables.size > 0, front: items.some((x) => x.section === 'frontend'), admin: items.some((x) => x.section === 'admin') };
  if (touches.back) for (const s of d.services.filter((x) => (x.build ?? '').includes('wisal-backend'))) add('infra', `service ${s.name} reconstruit depuis wisal-backend`, `${d.composeFile}:${s.line}`, V, 'build.context du Compose');
  if (seedTables.size) {
    const api = d.services.find((s) => s.name === 'api');
    if (api) add('deploiement', 'les migrations s\'appliquent au démarrage de l\'API (migrate.js avant server.js) : le worker démarre après l\'API', `${d.composeFile}:${api.line}`, V, `command : ${api.command?.slice(0, 90)}`);
  }
  if (touches.front) add('infra', 'application Dokploy « wisal-front » (branche production)', 'wisal-Deploy/README.md:41', V, 'versions.env → branche production → Dokploy');
  if (touches.admin) add('infra', 'application Dokploy « wisal-admin » (branche production)', 'wisal-Deploy/README.md:42', V, 'versions.env → branche production → Dokploy');
  if (has('docker') || has('redis') || has('upload')) {
    const wanted = new Set(notions.flatMap(({ n }) => n.services ?? []));
    const shared = d.anchors.filter((a) => a.services.length > 1);
    if (has('docker')) for (const a of shared) add('infra', `configuration partagée ${a.key} (&${a.anchor}) utilisée par ${a.services.length} services : ${a.services.join(', ')}`, `${d.composeFile}:${a.line}`, V, 'ancre YAML référencée par plusieurs services');
    for (const s of d.services) if (wanted.has(s.name) || (has('docker') && s.dependsOn.length)) add('infra', `service ${s.name}${s.dependsOn.length ? ` (dépend de ${s.dependsOn.join(', ')})` : ''}${s.healthcheck ? ' ; contrôle de santé' : ''}`, `${d.composeFile}:${s.line}`, V, 'docker-compose.yml');
    for (const s of d.services) if (wanted.size && s.dependsOn.some((x) => wanted.has(x))) add('infra', `service ${s.name} dépend de ${s.dependsOn.filter((x) => wanted.has(x)).join(', ')}`, `${d.composeFile}:${s.line}`, V, 'depends_on');
    for (const v of notions.flatMap(({ n }) => n.volumes ?? [])) for (const s of d.services.filter((x) => x.volumes.some((y) => y.startsWith(`${v}:`)))) add('infra', `volume ${v} monté par ${s.name}`, `${d.composeFile}:${s.line}`, V, 'volumes du service');
    for (const e of notions.flatMap(({ n }) => n.env ?? [])) {
      add('infra', `variable ${e} : compose, dokploy/env.exemple et dokploy/recette/env.exemple, guide § 8`, 'wisal-Deploy/AGENTS.md:23', V, 'règle de cohérence contrôlée par tests/verifier-config.py');
      for (const [f, vars] of Object.entries(b.envUses)) if (vars.includes(e)) add('backend', `lit env.${e}`, f, V, 'référence directe');
    }
    if (has('docker')) {
      for (const t of ['tests/verifier-config.py', 'tests/verifier-env-api.py', 'tests/tester-doctor.sh']) if (existsSync(join(REPOS, 'wisal-Deploy', t))) add('tests', `contrôle de configuration ${t.split('/').pop()}`, `wisal-Deploy/${t}`, V, 'CI de wisal-Deploy');
      add('fichiers_directs', 'docker-compose.yml (production) et ses variables', d.composeFile, V, 'fichier Compose unique de Dokploy');
      add('fichiers_directs', 'routage Traefik', d.traefik.file, V, 'routeurs et services HTTP');
      add('fichiers_directs', 'modèle de variables de production', 'wisal-Deploy/dokploy/env.exemple', V, 'chaque variable du compose y figure (wisal-Deploy/AGENTS.md:23)', 3);
      add('fichiers_directs', 'modèle de variables de recette', 'wisal-Deploy/dokploy/recette/env.exemple', V, 'chaque variable du compose y figure (wisal-Deploy/AGENTS.md:23)', 3);
      add('fichiers_directs', 'guide de déploiement (§ 8 variables, § 16 points à vérifier sur le serveur)', 'wisal-Deploy/docs/09-deploiement.md', V, 'chaque variable y est expliquée (contrôlé)', 3);
      add('deploiement', 'redéployer le Compose « wisal » dans Dokploy (tous les services du fichier redémarrent si leur définition change)', 'wisal-Deploy/docs/09-deploiement.md', I, 'Compose unique');
    }
  }
  if (touches.back || touches.front || touches.admin) add('deploiement', 'publier par versions.sh proposer → publier (commits exacts dans versions.env), puis Deploy dans Dokploy', 'wisal-Deploy/README.md:21', V, 'procédure de mise en ligne');
  if (touches.back && (touches.front || touches.admin)) add('deploiement', 'ordre : API compatible avec l\'ancien site/admin d\'abord (contrat rétrocompatible), puis site et admin', 'wisal-Deploy/README.md:38', I, 'trois applications aux versions indépendantes');

  // 10. Risques et inconnues
  const shared = [...seedTables].filter((t) => cfg.domaines.filter((x) => x.tables?.includes(t)).length > 1);
  for (const t of shared) add('risques', `table ${t} partagée par plusieurs domaines (${cfg.domaines.filter((x) => x.tables?.includes(t)).map((x) => x.titre).join(', ')}) : vérifier chaque rubrique`, `${tableBySql[t].file}:${tableBySql[t].line}`, V, 'config/domaines.json + schéma');
  if (has('statut') && [...seedTables].some((t) => tableBySql[t].columns.some((c) => c.enum))) add('risques', 'ajouter une valeur à un pgEnum (ALTER TYPE … ADD VALUE) : valeur inutilisable dans la même transaction', 'wisal-backend/docs/00-decisions.md:418', V, 'précédent documenté (migration 0031)');
  const bothConsumers = [...routes.values()].filter(({ r }) => ['front', 'admin'].every((a) => idx[a].apiCalls.some((c) => c.routes?.includes(r.id))));
  for (const { r } of bothConsumers) add('risques', `${r.id} consommée par le site ET l'admin : tout changement de contrat touche deux applications`, `${r.file}:${r.line}`, V, 'appels des deux côtés');
  const dyn = items.filter((x) => (x.section === 'frontend' || x.section === 'admin') && x.confiance === I).length;
  if (dyn) add('inconnues', `${dyn} élément(s) du site/admin déduits (chemin d'API calculé, méthode dynamique ou mot-clé) : à confirmer`, '—', I, 'analyse statique');
  add('inconnues', 'SQL brut (sql`…`), contenus du CMS et appels construits à l\'exécution peuvent échapper à l\'analyse', '—', U, 'limite de l\'analyse statique');
  if (!domaines.length && !notions.length && !seedTables.size) add('inconnues', 'aucun domaine ni notion reconnu dans la demande : préciser le vocabulaire (voir config/domaines.json)', 'config/domaines.json', U, 'aucun point d\'entrée');

  return { demande, domaines: domaines.map((x) => x.d.id), notions: notions.map((x) => x.n.id), items, reference: idx.reference, tables: [...seedTables], routes: [...routes.keys()] };
}

const SECTIONS = [
  ['Requested change', null], ['Business domains involved', 'domaines'], ['Directly affected files', 'fichiers_directs'],
  ['Indirectly affected components', 'indirects'], ['Frontend impact', 'frontend'], ['Backend impact', 'backend'], ['Admin impact', 'admin'],
  ['Database impact', 'base'], ['API impact', 'api'], ['Permission impact', 'permissions'], ['Background jobs impact', 'taches'],
  ['Infrastructure impact', 'infra'], ['Tests to execute', 'tests'], ['Deployment implications', 'deploiement'], ['Risks', 'risques'],
  ['Recommended implementation order', null], ['Confidence level', null], ['Unknowns', 'inconnues'],
];

export function rendre(res, { limite = 60 } = {}) {
  const L = [];
  const by = (s) => res.items.filter((x) => x.section === s);
  const ligne = (x) => `| ${x.confiance} | ${x.quoi.replace(/\|/g, '\\|')} | \`${x.ou}\` | ${x.pourquoi.replace(/\|/g, '\\|')} |`;
  const tableau = (rows) => {
    if (!rows.length) return ['_Aucun élément trouvé dans l\'index pour cette section._'];
    const rang = { [V]: 0, [I]: 1, [U]: 2 };
    const sorted = [...rows].sort((a, b) => (b.score ?? 2) - (a.score ?? 2) || rang[a.confiance] - rang[b.confiance]);
    const out = ['| Fiabilité | Élément | Preuve | Raison |', '|---|---|---|---|', ...sorted.slice(0, limite).map(ligne)];
    if (sorted.length > limite) out.push(``, `… et ${sorted.length - limite} autre(s) (voir le JSON : \`reports/impact/*.json\`).`);
    return out;
  };
  L.push('# CHANGE IMPACT REPORT', '');
  L.push(`Généré le ${new Date().toISOString().slice(0, 10)} sur les commits : ${Object.entries(res.reference).map(([r, s]) => `${r}@${s.slice(0, 7)}`).join(', ')}.`, '');
  L.push('> Analyse statique : elle ne prétend pas être exhaustive. VERIFIED = preuve directe dans le code ; INFERRED = relation probable ; UNKNOWN = non vérifié.', '');
  const n = (s) => by(s).length;
  const indirect = res.items.filter((x) => x.section === 'indirects' || (['backend', 'frontend', 'admin'].includes(x.section) && /importe|page|via|profondeur/.test(x.pourquoi)));
  for (const [titre, key] of SECTIONS) {
    L.push(`## ${titre}`, '');
    if (titre === 'Requested change') { L.push(`« ${res.demande} »`, '', `Domaines reconnus : ${res.domaines.join(', ') || 'aucun'} · notions : ${res.notions.join(', ') || 'aucune'}.`); }
    else if (key === 'indirects') L.push(...tableau(indirect));
    else if (titre === 'Recommended implementation order') {
      const steps = [];
      if (n('base')) steps.push('Schéma Drizzle + migration générée (rétrocompatible : colonne facultative ou valeur d\'enum ajoutée, jamais retirée dans le même lot)');
      if (n('backend') || n('api')) steps.push('Backend : validation Zod, services, routes ; messages d\'erreur (errors-extract) ; tests d\'API');
      if (n('taches')) steps.push('Tâches du worker qui lisent ou écrivent ces données');
      if (n('permissions')) steps.push('Droits OpenFGA (authz/model.fga + tests du modèle) et SECTION_PERMISSIONS de l\'admin si un écran change');
      if (n('admin')) steps.push('Admin : types, tableaux, filtres, formulaires, actions');
      if (n('frontend')) steps.push('Site : types, fiches, filtres, badges, formulaires ; clés de dictionnaire (« rien en dur ») déclarées côté API');
      if (n('infra')) steps.push('wisal-Deploy : compose, variables (env.exemple ×2, guide § 8), verifier-config.py');
      steps.push('Contrôles locaux (lint, typecheck, tests) puis CI verte, puis versions.sh proposer/publier');
      L.push(...steps.map((s, i) => `${i + 1}. ${s}`));
    } else if (titre === 'Confidence level') {
      const tot = res.items.length || 1;
      const c = (k) => res.items.filter((x) => x.confiance === k).length;
      const ratio = c(V) / tot;
      L.push(`${c(V)} VERIFIED, ${c(I)} INFERRED, ${c(U)} UNKNOWN sur ${res.items.length} éléments (${Math.round(ratio * 100)} % vérifiés).`, '', `Niveau : **${ratio >= 0.7 ? 'élevé' : ratio >= 0.4 ? 'moyen' : 'faible'}** pour les relations listées ; aucune garantie d'exhaustivité.`);
    } else L.push(...tableau(by(key)));
    L.push('');
  }
  // Graphe Mermaid : domaines → tables → routes → écrans
  const g = ['```mermaid', 'flowchart LR'];
  const id = (s) => `n${Buffer.from(s).toString('hex').slice(0, 24)}`;
  const lab = (s) => s.replace(/["[\]{}()<>|]/g, ' ').slice(0, 60);
  const nodes = new Set();
  const node = (s, label) => { if (!nodes.has(s)) { nodes.add(s); g.push(`  ${id(s)}["${lab(label)}"]`); } return id(s); };
  for (const dmn of res.domaines) for (const t of res.tables) g.push(`  ${node(`d:${dmn}`, dmn)} --> ${node(`t:${t}`, `table ${t}`)}`);
  for (const r of res.routes.slice(0, 12)) {
    const it = res.items.find((x) => x.section === 'api' && x.quoi.startsWith(r));
    const tb = res.tables.find(() => true);
    if (tb) g.push(`  ${node(`t:${tb}`, `table ${tb}`)} --> ${node(`r:${r}`, r)}`);
    else for (const dmn of res.domaines.slice(0, 1)) g.push(`  ${node(`d:${dmn}`, dmn)} --> ${node(`r:${r}`, r)}`);
    for (const c of res.items.filter((x) => (x.section === 'frontend' || x.section === 'admin') && x.pourquoi.includes(r)).slice(0, 3)) {
      g.push(`  ${node(`r:${r}`, r)} --> ${node(`c:${c.ou.split(':')[0]}`, `${c.section === 'admin' ? 'admin' : 'site'} ${c.ou.split(':')[0].split('/').slice(-2).join('/')}`)}`);
    }
    void it;
  }
  g.push('```');
  if (g.length > 3) L.push('## Graph', '', ...g, '');
  return L.join('\n');
}

export function slug(s) { return norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'impact'; }

if (process.argv[1] && process.argv[1].endsWith('impact.mjs')) {
  const demande = process.argv.slice(2).join(' ').trim();
  if (!demande) { console.error('Usage : node tools/impact.mjs "<changement demandé>"'); process.exit(2); }
  const res = analyse(demande);
  const dir = join(PLATFORM, 'reports', 'impact');
  mkdirSync(dir, { recursive: true });
  const base = join(dir, slug(demande));
  writeFileSync(`${base}.md`, rendre(res));
  writeFileSync(`${base}.json`, JSON.stringify(res, null, 1));
  const c = (k) => res.items.filter((x) => x.confiance === k).length;
  console.log(`Rapport : ${base}.md (${res.items.length} éléments : ${c(V)} VERIFIED, ${c(I)} INFERRED, ${c(U)} UNKNOWN)`);
}
