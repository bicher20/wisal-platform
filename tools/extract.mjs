// Extraction de l'index du système Wisal à partir du code des 4 sous-modules (analyse statique, sans exécution).
// Sortie : reports/index.json. Chaque élément porte sa preuve (fichier:ligne). Voir docs/impact/CHANGE_IMPACT_GUIDE.md.
import { readFileSync, readdirSync, statSync, existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname, relative, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { parse as parseYaml } from 'yaml';
import { matchParen, matchBrace, splitArgs, lineOf, literal, templatePath, skipString, skipComment } from './lib/lexer.mjs';

export const PLATFORM = join(dirname(fileURLToPath(import.meta.url)), '..');
export const REPOS = join(PLATFORM, 'repos');
const R = { back: 'wisal-backend', front: 'wisal-front', admin: 'wisal-admin', deploy: 'wisal-Deploy' };

const IGNORE = new Set(['node_modules', '.next', 'dist', '.git', 'coverage', '.turbo', 'out']);
function walk(dir, filter, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir).sort()) {                          // l'ordre du système diffère entre Windows et Linux
    if (IGNORE.has(name)) continue;
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) walk(p, filter, acc);
    else if (filter(p)) acc.push(p);
  }
  return acc;
}
const rel = (p) => relative(REPOS, p).split('\\').join('/');            // « wisal-backend/src/… »
const read = (p) => readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
const isTs = (p) => /\.(ts|tsx|mts)$/.test(p) && !/\.d\.ts$/.test(p);
const isTest = (p) => /(__tests__|\.test\.|\.spec\.)/.test(p);

// ----------------------------------------------------------------------------------------------- imports
const IMPORT_RE = /(?:^|\n)\s*(?:import|export)\s+(type\s+)?([\s\S]*?)\s+from\s+['"]([^'"]+)['"]/g;
function resolveImport(fromFile, spec, srcRoot) {
  let base;
  if (spec.startsWith('.')) base = join(dirname(fromFile), spec);
  else if (spec.startsWith('@/')) base = join(srcRoot, spec.slice(2));
  else return null; // paquet npm
  const noExt = base.replace(/\.(js|mjs|ts|tsx)$/, '');
  for (const c of [base, `${noExt}.ts`, `${noExt}.tsx`, `${noExt}.mts`, join(noExt, 'index.ts'), join(noExt, 'index.tsx')]) {
    if (existsSync(c) && statSync(c).isFile()) return c;
  }
  return null;
}
/** { local → { file, name } } et espaces de noms { ns → file }, plus liste des fichiers importés. */
function parseImports(file, src, srcRoot) {
  // Objets sans prototype : un appel « toString( » ou « constructor( » ne doit pas passer pour un import
  const named = Object.create(null), namespaces = Object.create(null), files = new Set(), packages = new Set();
  for (const m of src.matchAll(IMPORT_RE)) {
    const clause = m[2], spec = m[3];
    const target = resolveImport(file, spec, srcRoot);
    if (!target) { if (!spec.startsWith('.') && !spec.startsWith('@/')) packages.add(spec.startsWith('@') ? spec.split('/').slice(0, 2).join('/') : spec.split('/')[0]); continue; }
    files.add(target);
    const ns = clause.match(/\*\s+as\s+(\w+)/);
    if (ns) namespaces[ns[1]] = target;
    const braces = clause.match(/\{([\s\S]*)\}/);
    if (braces) for (const part of braces[1].split(',')) {
      const t = part.replace(/\btype\s+/, '').trim();
      if (!t) continue;
      const [orig, alias] = t.split(/\s+as\s+/).map((x) => x.trim());
      named[alias || orig] = { file: target, name: orig };
    }
    const def = clause.replace(/\{[\s\S]*\}/, '').replace(/\*\s+as\s+\w+/, '').replace(/,/g, '').replace(/^type\s+/, '').trim();
    if (def && /^\w+$/.test(def)) named[def] = { file: target, name: 'default' };
  }
  return { named, namespaces, files: [...files], packages: [...packages] };
}

// ----------------------------------------------------------------------------------------------- découpage en déclarations
/** Déclarations de premier niveau (colonne 0) : nom, ligne, texte jusqu'à la déclaration suivante. */
function topLevelDecls(src) {
  const re = /^(?:export\s+)?(?:default\s+)?(?:async\s+)?(?:function\*?\s+(\w+)|(?:const|let)\s+(\w+)\s*[:=])/gm;
  const hits = [...src.matchAll(re)].map((m) => ({ name: m[1] || m[2], start: m.index }));
  return hits.map((h, i) => ({ name: h.name, start: h.start, end: i + 1 < hits.length ? hits[i + 1].start : src.length }));
}

// ----------------------------------------------------------------------------------------------- backend
function extractBackend() {
  const root = join(REPOS, R.back);
  const srcRoot = join(root, 'src');
  const files = walk(srcRoot, isTs).filter((p) => !isTest(p));
  const texts = Object.fromEntries(files.map((f) => [f, read(f)]));
  const imports = Object.fromEntries(files.map((f) => [f, parseImports(f, texts[f], srcRoot)]));

  // --- schéma : tables, colonnes, clés étrangères, index, enums
  const schemaFiles = files.filter((f) => /[\\/]db[\\/]schema(\.ts|[\\/])/.test(f));
  const enums = [], tables = [];
  for (const f of schemaFiles) {
    const src = texts[f];
    for (const m of src.matchAll(/export const (\w+)\s*=\s*pgEnum\(\s*'([^']+)'\s*,\s*\[/g)) {
      const open = src.indexOf('[', m.index + m[0].length - 1);
      let depth = 0, end = open;
      for (let j = open; j < src.length; j++) { if (src[j] === '[') depth++; else if (src[j] === ']') { depth--; if (!depth) { end = j; break; } } }
      const values = [...src.slice(open, end).matchAll(/'([^']+)'/g)].map((v) => v[1]);
      enums.push({ ident: m[1], name: m[2], values, file: rel(f), line: lineOf(src, m.index) });
    }
    for (const m of src.matchAll(/export const (\w+)\s*=\s*pgTable\(\s*'([^']+)'\s*,/g)) {
      const callOpen = src.indexOf('(', m.index);
      const callEnd = matchParen(src, callOpen);
      const args = splitArgs(src.slice(callOpen + 1, callEnd));
      const colsText = (args[1] || '').replace(/^\{|\}$/g, '');
      const columns = [];
      for (const entry of splitArgs(colsText)) {
        const c = entry.match(/^(\w+)\s*:\s*(\w+)\(\s*'([^']+)'/s);
        if (!c) { if (entry.startsWith('...')) columns.push({ spread: entry.slice(3).trim() }); continue; }
        const ref = entry.match(/\.references\(\s*\(\)\s*(?::\s*\w+\s*)?=>\s*(\w+)\.(\w+)(?:\s*,\s*\{[^}]*onDelete:\s*'([\w ]+)')?/);
        columns.push({
          prop: c[1], type: c[2], column: c[3], notNull: /\.notNull\(\)/.test(entry), primaryKey: /\.primaryKey\(\)/.test(entry),
          unique: /\.unique\(\)/.test(entry), hasDefault: /\.default(Random|Now)?\(/.test(entry),
          ...(ref ? { references: { table: ref[1], column: ref[2], onDelete: ref[3] || null } } : {}),
        });
      }
      const extras = args.slice(2).join(',');
      const indexes = [...extras.matchAll(/(uniqueIndex|index|unique|check)\(\s*'([^']+)'/g)].map((x) => ({ kind: x[1], name: x[2] }));
      tables.push({ ident: m[1], name: m[2], file: rel(f), line: lineOf(src, m.index), columns, indexes });
    }
  }
  const tableIdents = new Set(tables.map((t) => t.ident));
  const enumByIdent = Object.fromEntries(enums.map((e) => [e.ident, e]));
  for (const t of tables) for (const c of t.columns) if (c.type && enumByIdent[c.type]) c.enum = enumByIdent[c.type].name;

  // --- fonctions : tables lues/écrites et appels (pour la propagation table → service → route)
  const fileTables = {};
  const functions = {};
  const tableOps = (text, idents) => {
    const out = {};
    for (const id of idents) {
      if (!new RegExp(`\\b${id}\\b`).test(text)) continue;
      const ops = new Set();
      if (new RegExp(`\\.(insert|update|delete)\\(\\s*${id}\\b`).test(text)) ops.add('écrit');
      if (new RegExp(`\\.(from|innerJoin|leftJoin|rightJoin|fullJoin)\\(\\s*${id}\\b|query\\.${id}\\b`).test(text)) ops.add('lit');
      if (!ops.size) ops.add('référence');
      out[id] = [...ops];
    }
    return out;
  };
  const callsIn = (text, file) => {
    const imp = imports[file];
    const out = new Set();
    for (const m of text.matchAll(/\b(\w+)\.(\w+)\s*\(/g)) if (imp.namespaces[m[1]]) out.add(`${rel(imp.namespaces[m[1]])}#${m[2]}`);
    for (const m of text.matchAll(/\b(\w+)\s*\(/g)) {
      const n = imp.named[m[1]];
      if (n) out.add(`${rel(n.file)}#${n.name}`);
    }
    return out;
  };
  for (const f of files) {
    const src = texts[f];
    const imp = imports[f];
    const schemaIdents = Object.entries(imp.named).filter(([, v]) => tableIdents.has(v.name)).map(([k]) => k);
    const localTables = schemaFiles.includes(f) ? [] : schemaIdents;
    if (localTables.length) fileTables[rel(f)] = tableOps(src, localTables);
    const decls = topLevelDecls(src);
    const localNames = new Set(decls.map((d) => d.name));
    for (const d of decls) {
      const text = src.slice(d.start, d.end);
      const calls = callsIn(text, f);
      for (const n of localNames) if (n !== d.name && new RegExp(`\\b${n}\\s*\\(`).test(text)) calls.add(`${rel(f)}#${n}`);
      const named = (id) => imp.named[id]?.name ?? id;
      const tbl = Object.fromEntries(Object.entries(tableOps(text, localTables)).map(([k, v]) => [named(k), v]));
      functions[`${rel(f)}#${d.name}`] = { file: rel(f), name: d.name, line: lineOf(src, d.start), tables: tbl, calls: [...calls] };
    }
  }

  // --- routeurs et routes
  const routers = {}; // `${file}#${name}` → { routes, uses }
  const routerDecl = /(?:export\s+)?const\s+(\w+)\s*=\s*(?:express\.)?Router\(/g;
  for (const f of files) {
    const src = texts[f];
    // Alias de middlewares d'autorisation : « const catalog = requireRelation('can_manage_catalog', …) »
    const aliasRel = Object.fromEntries([...src.matchAll(/const\s+(\w+)\s*=\s*requireRelation\(\s*'(\w+)'/g)].map((m) => [m[1], m[2]]));
    // Fonctions locales qui contrôlent un droit (« check(userId, 'can_manage_leads', …) »), transitivement (3 niveaux)
    const localDecls = topLevelDecls(src).map((d) => ({ name: d.name, text: src.slice(d.start, d.end) }));
    const relOfLocal = {};
    const relsIn = (text) => [...text.matchAll(/\b(?:check\w*|requireRelation|can\w*)\(\s*[^,()]*,\s*'(can_\w+)'|\brequireRelation\(\s*'(can_\w+)'/g)].map((x) => x[1] ?? x[2]);
    for (const d of localDecls) relOfLocal[d.name] = new Set(relsIn(d.text));
    for (let pass = 0; pass < 3; pass++) for (const d of localDecls) for (const o of localDecls) if (o.name !== d.name && new RegExp(`\\b${o.name}\\s*\\(`).test(d.text)) for (const r of relOfLocal[o.name]) relOfLocal[d.name].add(r);
    const helperRels = (text) => {
      const out = new Set(relsIn(text));
      for (const d of localDecls) if (relOfLocal[d.name].size && new RegExp(`\\b${d.name}\\s*\\(`).test(text)) for (const r of relOfLocal[d.name]) out.add(r);
      return [...out];
    };
    for (const d of src.matchAll(routerDecl)) {
      const name = d[1];
      const key = `${rel(f)}#${name}`;
      const entry = { file: rel(f), name, line: lineOf(src, d.index), uses: [], routes: [] };
      for (const m of src.matchAll(new RegExp(`\\b${name}\\.(get|post|put|patch|delete|use)\\(`, 'g'))) {
        const open = m.index + m[0].length - 1;
        const close = matchParen(src, open);
        const args = splitArgs(src.slice(open + 1, close));
        const line = lineOf(src, m.index);
        if (m[1] === 'use') { entry.uses.push({ pos: m.index, line, text: args.join(', ') }); continue; }
        let path = literal(args[0] ?? '');
        // Gabarit fait de constantes du fichier (« `/${LOGO_FILE}` ») : résolu si chaque constante est un littéral
        if (path === null && /^`[^`]*`$/.test((args[0] ?? '').trim())) {
          let ok = true;
          path = args[0].trim().slice(1, -1).replace(/\$\{(\w+)\}/g, (_, id) => {
            const imp = imports[f].named[id];
            const where = imp ? texts[imp.file] ?? read(imp.file) : src;
            const v = where?.match(new RegExp(`const\\s+${imp?.name ?? id}\\s*=\\s*'([^']+)'`))?.[1];
            if (v === undefined) ok = false;
            return v ?? '';
          });
          if (!ok) path = null;
        }
        const middlewares = args.slice(1, -1);
        const handler = args[args.length - 1] ?? '';
        const before = entry.uses.filter((u) => u.pos < m.index).map((u) => u.text).join(' ');
        const mwText = `${before} ${middlewares.join(' ')}`;
        const relations = [...new Set([
          ...[...mwText.matchAll(/requireRelation\(\s*'(\w+)'/g)].map((x) => x[1]),
          ...Object.entries(aliasRel).filter(([alias]) => new RegExp(`(^|[\\s,(])${alias}([\\s,)]|$)`).test(mwText)).map(([, r]) => r),
        ])];
        const inHandler = helperRels(handler);
        const auth = /requireAuth|requireStaff|requireUser/.test(mwText) ? 'obligatoire' : /optionalAuth/.test(mwText) ? 'facultative' : 'aucune';
        const validation = [...mwText.matchAll(/validate\(\s*\{([^}]*)\}/g)].map((x) => x[1].replace(/\s+/g, ' ').trim());
        const limiters = [...new Set([...mwText.matchAll(/\b(\w+Limiter)\b/g)].map((x) => x[1]))];
        const calls = [...callsIn(handler, f)];
        const directTables = tableOps(handler, Object.entries(imports[f].named).filter(([, v]) => tableIdents.has(v.name)).map(([k]) => k));
        entry.routes.push({ method: m[1].toUpperCase(), path, line, relations, handlerRelations: inHandler, auth, validation, limiters, calls, directTables, dynamicPath: path === null });
      }
      routers[key] = entry;
    }
  }

  // --- montage (app.ts) : préfixes complets
  const appFile = join(srcRoot, 'app.ts');
  const appSrc = texts[appFile];
  const appImp = imports[appFile];
  const mounts = [];
  for (const m of appSrc.matchAll(/\b(app|api)\.use\(/g)) {
    const open = m.index + m[0].length - 1;
    const args = splitArgs(appSrc.slice(open + 1, matchParen(appSrc, open)));
    const prefix = literal(args[0] ?? '');
    if (prefix === null) continue;
    const last = args[args.length - 1];
    const id = last.match(/^(\w+)$/)?.[1];
    const target = id && appImp.named[id];
    if (!target) continue;
    const key = `${rel(target.file)}#${target.name}`;
    const full = (m[1] === 'api' ? '/api' : '') + prefix;
    const middlewares = args.slice(1, -1);
    mounts.push({ prefix: full, router: key, local: id, line: lineOf(appSrc, m.index), mountMiddlewares: middlewares });
  }
  const routes = [];
  for (const mt of mounts) {
    const r = routers[mt.router];
    if (!r) continue;
    for (const rt of r.routes) {
      const fullPath = rt.path === null ? null : (`${mt.prefix}/${rt.path}`).replace(/\/+/g, '/').replace(/(.)\/$/, '$1');
      const module = r.file.match(/src\/modules\/([^/]+)\//)?.[1] ?? 'app';
      routes.push({ id: `${rt.method} ${fullPath}`, method: rt.method, path: fullPath, module, file: r.file, line: rt.line, router: r.name,
        auth: rt.auth, relations: rt.relations, handlerRelations: rt.handlerRelations, validation: rt.validation, limiters: rt.limiters,
        calls: rt.calls, directTables: rt.directTables, mountedAt: `wisal-backend/src/app.ts:${mt.line}`, revalidate: mt.mountMiddlewares.some((x) => /revalidateOnWrite/.test(x)) });
    }
  }
  // Sous-routeurs : « parent.use('/prefixe', enfant) » où enfant est un routeur déclaré dans le même fichier
  const subMounts = [];
  for (const mt of mounts) {
    const parent = routers[mt.router];
    if (!parent) continue;
    for (const u of parent.uses) {
      const ua = splitArgs(u.text);
      const p = literal(ua[0] ?? '');
      const child = ua[ua.length - 1]?.match(/^(\w+)$/)?.[1];
      const childKey = child && `${parent.file}#${child}`;
      if (p !== null && childKey && routers[childKey]) {
        const sm = { prefix: `${mt.prefix}${p}`, router: childKey, local: child, line: u.line, file: parent.file, mountMiddlewares: mt.mountMiddlewares, parentRouter: mt.router };
        subMounts.push(sm);
        for (const rt of routers[childKey].routes) {
          const fullPath = rt.path === null ? null : (`${sm.prefix}/${rt.path}`).replace(/\/+/g, '/').replace(/(.)\/$/, '$1');
          const module = parent.file.match(/src\/modules\/([^/]+)\//)?.[1] ?? 'app';
          // Middlewares du routeur parent déclarés avant le montage du sous-routeur
          const parentMw = parent.uses.filter((x) => x.pos < u.pos).map((x) => x.text).join(' ');
          const rels = [...new Set([...rt.relations, ...[...parentMw.matchAll(/requireRelation\(\s*'(\w+)'/g)].map((x) => x[1])])];
          routes.push({ id: `${rt.method} ${fullPath}`, method: rt.method, path: fullPath, module, file: routers[childKey].file, line: rt.line, router: child,
            auth: rt.auth !== 'aucune' ? rt.auth : /requireAuth|requireStaff/.test(parentMw) ? 'obligatoire' : rt.auth, relations: rels, handlerRelations: rt.handlerRelations,
            validation: rt.validation, limiters: rt.limiters, calls: rt.calls, directTables: rt.directTables, mountedAt: `${parent.file}:${u.line}`, revalidate: sm.mountMiddlewares.some((x) => /revalidateOnWrite/.test(x)) });
        }
      }
    }
  }
  mounts.push(...subMounts);
  const mountedKeys = new Set(mounts.map((m) => m.router));
  const unmountedRouters = Object.keys(routers).filter((k) => !mountedKeys.has(k) && routers[k].routes.length);
  // Ordre d'essai d'Express : ligne de montage dans app.ts, puis ligne du sous-montage, puis ligne de la route
  for (const r of routes) {
    const sub = subMounts.find((s) => s.router === `${r.file}#${r.router}`);
    const top = sub ? mounts.find((m) => m.router === sub.parentRouter) : mounts.find((m) => m.router === `${r.file}#${r.router}`);
    r.order = [top?.line ?? 0, sub ? sub.line : 0, r.line];
  }

  // tables atteintes par chaque route (appels transitifs, profondeur bornée)
  const reach = (startCalls, maxDepth = 4) => {
    const seen = new Map(); // fn → profondeur
    let frontier = startCalls.map((c) => [c, 1]);
    while (frontier.length) {
      const next = [];
      for (const [c, d] of frontier) {
        if (seen.has(c) || d > maxDepth) continue;
        seen.set(c, d);
        for (const cc of functions[c]?.calls ?? []) next.push([cc, d + 1]);
      }
      frontier = next;
    }
    const tablesOut = {};
    for (const [fn, d] of seen) for (const [t, ops] of Object.entries(functions[fn]?.tables ?? {})) {
      const prev = tablesOut[t];
      if (!prev || prev.depth > d) tablesOut[t] = { ops, depth: d, via: fn };
    }
    return { functions: [...seen.keys()], tables: tablesOut };
  };
  for (const r of routes) {
    const rr = reach(r.calls);
    r.functions = rr.functions;
    r.tables = rr.tables;
    const nameOf = (id) => imports[join(REPOS, r.file)]?.named[id]?.name ?? id;
    for (const [t, ops] of Object.entries(r.directTables)) r.tables[nameOf(t)] = { ops, depth: 0, via: `${r.file}:${r.line}` };
  }

  // --- tâches : nom → traitement. Table TACHES de worker.jobs.ts (file `leads`) ; avant elle, une suite de « if (job.name === … » dans worker.ts
  const workerFile = join(srcRoot, 'worker.ts');
  const wsrc = texts[workerFile];
  const tachesFile = join(srcRoot, 'worker.jobs.ts');
  const constante = (f, id) => {
    const t = imports[f].named[id];
    return texts[t?.file ?? f]?.match(new RegExp(`(?:export )?const ${t?.name ?? id}\\s*=\\s*'([^']+)'`))?.[1] ?? id;
  };
  // Fonctions importées appelées par un traitement ; les fichiers de files (`getEmailQueue`) et la table elle-même n'en sont pas
  const traitements = (f, corps) => [...new Set([...corps.matchAll(/\b(\w+)\(/g)].map((x) => imports[f].named[x[1]]).filter((t) => t && t.file !== tachesFile && !rel(t.file).includes('/shared/jobs/')).map((t) => `${rel(t.file)}#${t.name}`))];
  const jobs = [];
  for (const m of wsrc.matchAll(/job\.name\s*===\s*(?:'([^']+)'|(\w+))\)?([^\n]*(?:\n(?!\s*if \(job\.name)[^\n]*){0,4})/g)) {
    jobs.push({ name: m[1] ?? constante(workerFile, m[2]), queue: 'leads', handlers: traitements(workerFile, m[3]), file: rel(workerFile), line: lineOf(wsrc, m.index) });
  }
  const tsrc = texts[tachesFile] ?? '';
  const table = tsrc.match(/export const TACHES\b[^\n]*\n([\s\S]*?)\n\};/);
  if (table) {
    const debut = table.index + table[0].indexOf('\n') + 1;
    for (const m of table[1].matchAll(/^ {2}(?:'([^']+)'|\[(\w+)\]|\.\.\.[^\n]*?\b([A-Z][A-Z0-9_]+)\b)([^\n]*(?:\n {3,}[^\n]*)*)/gm)) {
      // « ...Object.fromEntries(Object.entries(AUTOMATION_JOBS)… » : une tâche par clé de cet objet
      const noms = m[3] ? [...(texts[imports[tachesFile].named[m[3]]?.file]?.match(new RegExp(`const ${m[3]}\\s*=\\s*\\{([\\s\\S]*?)\\n\\}`))?.[1] ?? '').matchAll(/^\s*'([^']+)'\s*:/gm)].map((x) => x[1]) : [m[1] ?? constante(tachesFile, m[2])];
      for (const name of noms) jobs.push({ name, queue: 'leads', handlers: traitements(tachesFile, m[4]), file: rel(tachesFile), line: lineOf(tsrc, debut + m.index) });
    }
  }
  const schedules = [];
  for (const f of files) for (const m of texts[f].matchAll(/upsertJobScheduler\(\s*(?:'([^']+)'|(\w+))\s*,\s*\{([^}]*)\}/g)) {
    const name = m[1] ?? constante(f, m[2]);
    schedules.push({ name, schedule: m[3].replace(/\s+/g, ' ').trim(), file: rel(f), line: lineOf(texts[f], m.index) });
  }
  const automationJobs = schedules.filter((s) => s.file.includes('automations.jobs')).map((s) => s.name);
  if (/job\.name in AUTOMATION_JOBS/.test(wsrc)) for (const n of automationJobs) if (!jobs.some((j) => j.name === n)) jobs.push({ name: n, queue: 'leads', handlers: ['wisal-backend/src/modules/automations/automations.service.ts#runCadence'], file: rel(workerFile), line: lineOf(wsrc, wsrc.indexOf('AUTOMATION_JOBS)')) });
  for (const j of jobs) { j.schedule = schedules.find((s) => s.name === j.name) ?? null; const rr = reach(j.handlers); j.tables = rr.tables; }
  const producers = [];
  for (const f of files) for (const m of texts[f].matchAll(/\.(?:add|ajouter)\(\s*(?:'([^']+)'|([A-Z][A-Z0-9_]+))/g)) producers.push({ job: m[1] ?? constante(f, m[2]), file: rel(f), line: lineOf(texts[f], m.index) });
  jobs.push({ name: 'send (e-mails)', queue: 'emails', handlers: ['wisal-backend/src/shared/email/mailer.ts#deliverMail'], line: lineOf(wsrc, wsrc.indexOf('QUEUES.emails')), schedule: null, tables: reach(['wisal-backend/src/shared/email/mailer.ts#deliverMail']).tables });
  if (/executerGeneration/.test(wsrc)) jobs.push({ name: 'generer (studio visuel)', queue: 'visuels', handlers: ['wisal-backend/src/modules/visuels/visuels.service.ts#executerGeneration'], line: lineOf(wsrc, wsrc.indexOf('visuelsWorker')), schedule: null, tables: reach(['wisal-backend/src/modules/visuels/visuels.service.ts#executerGeneration']).tables });
  jobs.push({ name: 'revalidate (site)', queue: 'site-revalidate', handlers: ['wisal-backend/src/shared/revalidate.ts#callSiteRevalidate'], line: lineOf(wsrc, wsrc.indexOf('SITE_QUEUE')), schedule: null, tables: {} });
  jobs.push({ name: 'outbox (droits OpenFGA)', queue: 'boucle du worker', handlers: ['wisal-backend/src/modules/outbox/outbox.processor.ts#processOutboxBatch'], line: lineOf(wsrc, wsrc.indexOf('outboxLoop')), schedule: { schedule: 'boucle continue (1 s à vide)' }, tables: reach(['wisal-backend/src/modules/outbox/outbox.processor.ts#processOutboxBatch']).tables });

  for (const j of jobs) j.file ??= rel(workerFile);

  // --- variables d'environnement (schéma Zod : env.schema.ts, dans env.ts avant le 22/12/2026)
  const envFile = [join(srcRoot, 'config', 'env.schema.ts'), join(srcRoot, 'config', 'env.ts')].find((f) => texts[f]);
  const envSrc = texts[envFile] ?? '';
  const envVars = [...envSrc.matchAll(/^[ \t]+([A-Z][A-Z0-9_]+)\s*:/gm)].map((m) => ({ name: m[1], line: lineOf(envSrc, m.index + m[0].indexOf(m[1])) }));
  const envDirect = [];
  for (const f of files) for (const m of texts[f].matchAll(/process\.env\.([A-Z][A-Z0-9_]+)/g)) if (!f.endsWith('env.ts')) envDirect.push({ name: m[1], file: rel(f), line: lineOf(texts[f], m.index) });

  // --- migrations
  const migDir = join(root, 'drizzle');
  const migrations = existsSync(migDir) ? readdirSync(migDir).filter((n) => n.endsWith('.sql')).sort().map((n) => {
    const s = read(join(migDir, n));
    const t = new Set([...s.matchAll(/(?:CREATE TABLE(?: IF NOT EXISTS)?|ALTER TABLE|INSERT INTO|UPDATE|ON|DROP TABLE(?: IF EXISTS)?)\s+(?:ONLY\s+)?"?(?:public"?\."?)?([a-z_][a-z0-9_]*)"?/gi)].map((m) => m[1].toLowerCase()));
    return { file: `wisal-backend/drizzle/${n}`, tables: [...t].filter((x) => tables.some((tt) => tt.name === x)) };
  }) : [];

  // --- tests (API, base réelle) et e2e
  const testFiles = walk(join(root, 'tests'), (p) => /\.test\.ts$/.test(p));
  const e2eFiles = walk(join(root, 'e2e'), (p) => /\.(mjs|mts|ts|js)$/.test(p));
  const tests = [...testFiles, ...e2eFiles].map((f) => {
    const s = read(f);
    const paths = [...new Set([...s.matchAll(/['"`](\/api\/[^'"`?\s]*)/g)].map((m) => m[1].replace(/\$\{[^}]*\}/g, ':p')))];
    const tablesUsed = [...tableIdents].filter((id) => new RegExp(`\\b${id}\\b`).test(s));
    const modules = [...new Set([...s.matchAll(/src\/modules\/([\w-]+)\//g)].map((m) => m[1]))];
    return { file: rel(f), kind: f.includes(`${join(root, 'e2e')}`) ? 'e2e' : 'api', paths, tables: tablesUsed, modules };
  });

  // --- autorisations (OpenFGA)
  const fga = existsSync(join(root, 'authz', 'model.fga')) ? read(join(root, 'authz', 'model.fga')) : '';
  const fgaTypes = [];
  let cur = null;
  fga.split('\n').forEach((l, i) => {
    const t = l.match(/^type\s+(\w+)/); if (t) { cur = { type: t[1], line: i + 1, relations: [] }; fgaTypes.push(cur); return; }
    const d = l.match(/^\s+define\s+(\w+)\s*:\s*(.*)$/); if (d && cur) cur.relations.push({ name: d[1], definition: d[2].trim(), line: i + 1 });
  });

  // --- graphe des imports (pour les dépendances indirectes)
  const importGraph = Object.fromEntries(files.map((f) => [rel(f), imports[f].files.map(rel)]));
  const packages = [...new Set(files.flatMap((f) => imports[f].packages))].sort();
  const filePackages = Object.fromEntries(files.map((f) => [rel(f), imports[f].packages]).filter(([, p]) => p.length));
  for (const t of tests) { const tf = join(REPOS, t.file); t.imports = parseImports(tf, read(tf), srcRoot).files.map(rel); }
  const envUses = {};
  for (const f of files) { const used = [...new Set([...texts[f].matchAll(/\benv\.([A-Z][A-Z0-9_]+)/g)].map((m) => m[1]))]; if (used.length) envUses[rel(f)] = used; }

  return { filePackages, envUses, tables, enums, functions, fileTables, routes, mounts, unmountedRouters, jobs, schedules, producers, envVars, envDirect, migrations, tests, authz: { file: 'wisal-backend/authz/model.fga', types: fgaTypes }, importGraph, packages, files: files.map(rel) };
}

// ----------------------------------------------------------------------------------------------- site et admin
/** Nom de la fonction appelée dont l'argument commence à pos (remonte « fn<Générique…>( »), ou null. */
function calleeBefore(src, pos) {
  let j = pos - 1;
  while (j >= 0 && /\s/.test(src[j])) j--;
  if (src[j] !== '(') return null;
  j--;
  while (j >= 0 && /\s/.test(src[j])) j--;
  if (src[j] === '>') {
    let depth = 0;
    for (; j >= 0; j--) { if (src[j] === '>') depth++; else if (src[j] === '<') { depth--; if (!depth) break; } }
    j--;
  }
  const m = src.slice(Math.max(0, j - 60), j + 1).match(/(\w+)$/);
  return m ? m[1] : null;
}
const CALL_FNS = new Set(['clientFetch', 'serverGet', 'supplyFetch', 'api', 'download', 'openSignedLink']);
function extractNextApp(repo) {
  const root = join(REPOS, repo);
  const srcRoot = join(root, 'src');
  const all = walk(srcRoot, isTs);
  const files = all.filter((p) => !isTest(p));
  const tests = all.filter(isTest).map(rel);
  const texts = Object.fromEntries(files.map((f) => [f, read(f)]));
  const imports = Object.fromEntries(files.map((f) => [f, parseImports(f, texts[f], srcRoot)]));
  const appDir = join(srcRoot, 'app');
  const pages = files.filter((f) => /[\\/]page\.tsx$/.test(f) && f.startsWith(appDir)).map((f) => {
    const segs = relative(appDir, dirname(f)).split(/[\\/]/).filter((s) => s && !/^\(.*\)$/.test(s));
    return { route: `/${segs.join('/')}`, file: rel(f) };
  });
  const routeHandlers = files.filter((f) => /[\\/]route\.ts$/.test(f) && f.startsWith(appDir)).map((f) => {
    const segs = relative(appDir, dirname(f)).split(/[\\/]/).filter((s) => s && !/^\(.*\)$/.test(s));
    return { route: `/${segs.join('/')}`, file: rel(f) };
  });
  const apiCalls = [];
  for (const f of files) {
    const src = texts[f];
    // Recherche ciblée des littéraux « /api/… » : un parcours global des chaînes se décalerait sur les apostrophes
    // du texte JSX (« l'historique »), fréquentes en français
    for (const cand of src.matchAll(/(['"`])(\$\{[^}`]*\})?\/api\//g)) {
      const start = cand.index;
      const end = skipString(src, start);
      const lit = src.slice(start, end + 1);
      const pathRaw = templatePath(lit);
      const i = end;
      if (pathRaw === null) continue;
      const pm = pathRaw.match(/^(?::p)?(\/api\/[^?#\s]*)/);
      if (!pm) continue;
      const fn = calleeBefore(src, i - lit.length + 1);
      const concatenated = /^\s*\+/.test(src.slice(i + 1, i + 6));
      let method = null;
      if (fn && CALL_FNS.has(fn)) {
        const open = src.lastIndexOf('(', i - lit.length + 1);
        const close = matchParen(src, open);
        const args = splitArgs(src.slice(open + 1, close));
        const opts = args[1] ?? '';
        const mm = opts.match(/method\s*:\s*['"](\w+)['"]/);
        if (fn === 'serverGet' || fn === 'download' || fn === 'openSignedLink') method = 'GET';
        else if (mm) method = mm[1].toUpperCase();
        else if (/\bmethod\b/.test(opts)) method = null;                       // méthode calculée : inconnue statiquement
        else if (opts && !opts.trim().startsWith('{')) method = null;          // options passées par variable
        else method = /\b(body|form)\b/.test(opts) ? 'POST' : 'GET';           // règle de api.ts / clientFetch
      }
      const path = pm[1].replace(/\/$/, '') || '/api';
      // Simple mention (robots.txt, test de préfixe « startsWith('/api/auth') ») : pas un appel
      const notACall = path.split('/').length <= 3 && (!fn || !CALL_FNS.has(fn));
      apiCalls.push({ path, method, fn, file: rel(f), line: lineOf(src, i), dynamic: pathRaw.includes(':p') || concatenated, ...(concatenated ? { prefixOnly: true } : {}), ...(notACall ? { notACall: true } : {}) });
    }
  }
  const importGraph = Object.fromEntries(files.map((f) => [rel(f), imports[f].files.map(rel)]));
  const packages = [...new Set(files.flatMap((f) => imports[f].packages))].sort();
  const testImports = Object.fromEntries(all.filter(isTest).map((t) => [rel(t), parseImports(t, read(t), srcRoot).files.map(rel)]));
  return { pages, routeHandlers, apiCalls, importGraph, packages, tests, testImports, files: files.map(rel) };
}

function adminPermissions() {
  const f = join(REPOS, R.admin, 'src', 'lib', 'permissions.ts');
  if (!existsSync(f)) return [];
  const s = read(f);
  return [...s.matchAll(/\[\s*'([^']+)'\s*,\s*\[([^\]]*)\]\s*\]/g)].map((m) => ({ prefix: m[1], relations: [...m[2].matchAll(/'(\w+)'/g)].map((x) => x[1]), file: 'wisal-admin/src/lib/permissions.ts', line: lineOf(s, m.index) }));
}

// ----------------------------------------------------------------------------------------------- infrastructure
function extractDeploy() {
  const root = join(REPOS, R.deploy);
  const composePath = join(root, 'dokploy', 'docker-compose.yml');
  const composeSrc = read(composePath);
  const doc = parseYaml(composeSrc, { merge: true });
  const lineOfKey = (key) => { const m = composeSrc.match(new RegExp(`^  ${key}:`, 'm')); return m ? lineOf(composeSrc, m.index) : null; };
  const services = Object.entries(doc.services ?? {}).map(([name, s]) => ({
    name, line: lineOfKey(name), image: s.image ?? null,
    build: typeof s.build === 'string' ? s.build : s.build?.context ?? null,
    command: Array.isArray(s.command) ? s.command.join(' ') : s.command ?? null,
    dependsOn: Array.isArray(s.depends_on) ? s.depends_on : Object.keys(s.depends_on ?? {}),
    networks: Array.isArray(s.networks) ? s.networks : Object.keys(s.networks ?? {}),
    volumes: (s.volumes ?? []).map((v) => (typeof v === 'string' ? v : `${v.source}:${v.target}`)),
    env: Object.keys(s.environment ?? {}),
    healthcheck: s.healthcheck?.test ? [].concat(s.healthcheck.test).join(' ') : null,
    profiles: s.profiles ?? [], readOnly: !!s.read_only, memory: s.deploy?.resources?.limits?.memory ?? null,
  }));
  const traefikPath = join(root, 'dokploy', 'traefik', 'wisal.yml');
  const tsrc = existsSync(traefikPath) ? read(traefikPath) : '';
  const tdoc = tsrc ? parseYaml(tsrc) : {};
  const httpRouters = Object.entries(tdoc?.http?.routers ?? {}).map(([name, r]) => ({ name, rule: r.rule, service: r.service, middlewares: r.middlewares ?? [] }));
  const httpServices = Object.entries(tdoc?.http?.services ?? {}).map(([name, s]) => ({ name, urls: (s.loadBalancer?.servers ?? []).map((x) => x.url) }));
  // Ancres YAML partagées (« x-backend-env: &backend-env », « <<: *hardening ») : quels services en dépendent
  const anchors = [...composeSrc.matchAll(/^(x-[\w-]+):\s*&([\w-]+)/gm)].map((m) => ({ key: m[1], anchor: m[2], line: lineOf(composeSrc, m.index), services: [] }));
  // Blocs de services : de « ␣␣nom: » au service suivant, ou à la section de premier niveau suivante
  const svcStarts = [...composeSrc.matchAll(/^ {2}([\w-]+):\s*$/gm)].filter((m) => doc.services?.[m[1]]);
  const blocks = svcStarts.map((m, k) => {
    const nextTop = composeSrc.slice(m.index + 1).search(/^[a-z]/m);
    const end = k + 1 < svcStarts.length ? svcStarts[k + 1].index : nextTop >= 0 ? m.index + 1 + nextTop : composeSrc.length;
    return { name: m[1], start: m.index, text: composeSrc.slice(m.index, end) };
  });
  // Ancres définies dans un service (« build: &construction-api ») : partagées avec les services qui y renvoient
  for (const b of blocks) for (const d of b.text.matchAll(/&([\w-]+)/g)) {
    if (!anchors.some((x) => x.anchor === d[1])) anchors.push({ key: `services.${b.name}`, anchor: d[1], line: lineOf(composeSrc, b.start + d.index), services: [b.name] });
  }
  for (const b of blocks) for (const a of anchors) if (b.text.includes(`*${a.anchor}`) && !a.services.includes(b.name)) a.services.push(b.name);
  const versions = read(join(root, 'versions.env')).split('\n').filter((l) => /^WISAL_\w+_VERSION=/.test(l)).map((l) => { const [k, v] = l.split('='); return { name: k, sha: v.trim() }; });
  const envExample = read(join(root, 'dokploy', 'env.exemple')).split('\n').map((l) => l.match(/^([A-Z][A-Z0-9_]+)=/)?.[1]).filter(Boolean);
  return { composeFile: 'wisal-Deploy/dokploy/docker-compose.yml', anchors, services, volumes: Object.keys(doc.volumes ?? {}), networks: Object.entries(doc.networks ?? {}).map(([n, v]) => ({ name: n, internal: !!v?.internal, external: !!v?.external })), traefik: { file: 'wisal-Deploy/dokploy/traefik/wisal.yml', routers: httpRouters, services: httpServices }, versions, envExample };
}

// ----------------------------------------------------------------------------------------------- liens appels → routes
/** Compare un segment d'appel (« :p » = expression) à un segment de route (« :x » = paramètre Express). */
function segMatch(callSeg, routeSeg) {
  if (routeSeg.startsWith(':')) return callSeg.length > 0 ? 'param' : false;
  if (callSeg === routeSeg) return 'exact';
  if (callSeg.includes(':p')) {
    const re = new RegExp(`^${callSeg.split(':p').map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.+')}$`);
    return re.test(routeSeg) ? 'dynamic' : false;
  }
  return false;
}
const cmpOrder = (a, b) => a.order[0] - b.order[0] || a.order[1] - b.order[1] || a.order[2] - b.order[2];
function linkCalls(backend, app) {
  const routes = backend.routes.filter((r) => r.path);
  for (const call of app.apiCalls) {
    if (call.notACall) { call.routes = []; call.confidence = 'NON_APPEL'; continue; }
    // Suffixe calculé collé au dernier segment (« /applications${query} ») : chaîne de requête, pas un segment
    const path = call.path.replace(/([^/]):p$/, '$1');
    call.path = path;
    const segs = path.split('/');
    const matches = [];
    for (const r of routes) {
      if (call.method && r.method !== call.method) continue;
      let rs = r.path.split('/');
      // Joker Express 5 (« /*slug ») : un ou plusieurs segments
      const wild = rs.findIndex((s) => s.startsWith('*'));
      let cs = segs;
      if (wild >= 0) { if (segs.length <= wild) continue; rs = rs.slice(0, wild); cs = segs.slice(0, wild); }
      else if (call.prefixOnly) { if (rs.length < segs.length) continue; rs = rs.slice(0, segs.length); }
      else if (rs.length !== segs.length) continue;
      const kinds = cs.map((s, i) => segMatch(s, rs[i]));
      if (kinds.some((k) => k === false)) continue;
      matches.push({ r, dynamic: !!call.prefixOnly || kinds.includes('dynamic') || cs.some((s, i) => s === ':p' && !rs[i].startsWith(':')) });
    }
    let chosen = matches;
    let confidence;
    if (!matches.length) confidence = 'UNKNOWN';
    else if (!call.method || matches.some((m) => m.dynamic)) confidence = 'INFERRED';
    else {
      // Express sert la première route enregistrée qui correspond : c'est elle que l'appel atteint
      chosen = [matches.sort((a, b) => cmpOrder(a.r, b.r))[0]];
      confidence = 'VERIFIED';
    }
    call.routes = chosen.map((m) => m.r.id);
    call.confidence = confidence;
  }
}

// ----------------------------------------------------------------------------------------------- principal
export function extract() {
  const backend = extractBackend();
  const front = extractNextApp(R.front);
  const admin = extractNextApp(R.admin);
  admin.sectionPermissions = adminPermissions();
  linkCalls(backend, front);
  linkCalls(backend, admin);
  // Les appels du site vers ses propres routes Next (ex. /api/revalidate) ne sont pas des appels à l'API
  for (const c of front.apiCalls) if (front.routeHandlers.some((h) => h.route === c.path)) { c.routes = []; c.confidence = 'VERIFIED'; c.target = 'site'; }
  const deploy = extractDeploy();
  const reference = Object.fromEntries(Object.values(R).map((r) => [r, execFileSync('git', ['-C', join(REPOS, r), 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()]));
  return { generatedAt: new Date().toISOString(), reference, backend, front, admin, deploy };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const idx = extract();
  mkdirSync(join(PLATFORM, 'reports'), { recursive: true });
  writeFileSync(join(PLATFORM, 'reports', 'index.json'), JSON.stringify(idx));
  const b = idx.backend;
  console.log(`routes ${b.routes.length} (routeurs non montés : ${b.unmountedRouters.length}) · tables ${b.tables.length} · enums ${b.enums.length} · tâches ${b.jobs.length} · migrations ${b.migrations.length} · tests ${b.tests.length}`);
  for (const a of ['front', 'admin']) {
    const calls = idx[a].apiCalls;
    const by = (c) => calls.filter((x) => x.confidence === c).length;
    console.log(`${a} : pages ${idx[a].pages.length} · appels /api ${calls.length} (VERIFIED ${by('VERIFIED')}, INFERRED ${by('INFERRED')}, UNKNOWN ${by('UNKNOWN')})`);
  }
  console.log(`infra : services ${idx.deploy.services.length} · volumes ${idx.deploy.volumes.length} · routeurs Traefik ${idx.deploy.traefik.routers.length}`);
}
