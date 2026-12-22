// Diagrammes Mermaid générés depuis l'index (docs/diagrams/*.mmd). Rien n'est dessiné à la main : relancer « wisal graph »
// après toute mise à jour des sous-modules.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { PLATFORM } from './extract.mjs';
import { loadIndex } from './impact.mjs';

const esc = (s) => String(s).replace(/["[\]{}()<>|#;`&]/g, ' ').replace(/\s+/g, ' ').trim();
const ident = (s) => String(s).replace(/[^A-Za-z0-9_]/g, '_');

export function diagrams(idx = loadIndex()) {
  const b = idx.backend, d = idx.deploy;
  const ref = `%% Généré par tools/graph.mjs depuis ${Object.entries(idx.reference).map(([r, s]) => `${r}@${s.slice(0, 7)}`).join(', ')}`;
  const out = {};
  const linked = (app) => idx[app].apiCalls.filter((c) => c.routes?.length);
  const modulesOf = (app) => {
    const m = {};
    for (const c of linked(app)) for (const id of c.routes) { const r = b.routes.find((x) => x.id === id); if (r) m[r.module] = (m[r.module] ?? 0) + 1; }
    return m;
  };

  // 1. Vue d'ensemble du système
  const ext = [
    ['resend', 'Resend e-mails', ['RESEND_API_KEY']], ['cmi', 'Banque CMI paiements', ['CMI_CLIENT_ID']], ['google', 'Google Maps, Places, connexion', ['GOOGLE_MAPS_BROWSER_KEY', 'GOOGLE_CLIENT_ID']],
  ].filter(([, , vars]) => vars.some((v) => b.envVars.some((e) => e.name === v)));
  out.SYSTEM_OVERVIEW = [ref, 'flowchart LR',
    '  visiteur(["Professionnel / visiteur"]) --> front["wisal-front site public Next.js"]',
    '  equipe(["Équipe Wisal"]) --> admin["wisal-admin back-office et CRM"]',
    `  front -- "${linked('front').length} appels /api" --> api["API Express wisal-backend"]`,
    `  admin -- "${linked('admin').length} appels /api" --> api`,
    ...d.services.filter((s) => ['postgres', 'redis', 'openfga', 'clamav'].includes(s.name)).map((s) => `  api --> ${ident(s.name)}[("${s.name}")]`),
    '  worker["worker BullMQ"] --> redis', '  worker --> postgres', '  worker -- "revalidation" --> front',
    '  statique["statique Caddy media et tuiles"] -. "lecture seule" .- vstorage[("volume storage")]', '  api --> vstorage',
    '  sauvegarde["sauvegarde restic"] --> postgres', '  sauvegarde --> vstorage',
    ...ext.map(([k, label]) => `  api --> ${k}{{"${label}"}}`),
  ].join('\n');

  // 2. Dépendances entre dépôts
  const fm = modulesOf('front'), am = modulesOf('admin');
  out.REPOSITORY_DEPENDENCIES = [ref, 'flowchart LR',
    '  F["wisal-front"]', '  A["wisal-admin"]', '  B["wisal-backend"]', '  D["wisal-Deploy"]',
    `  F -- "HTTP : ${linked('front').length} appels vers ${Object.keys(fm).length} modules" --> B`,
    `  A -- "HTTP : ${linked('admin').length} appels vers ${Object.keys(am).length} modules" --> B`,
    '  B -- "POST /api/revalidate du site REVALIDATE_TOKEN" --> F',
    '  F -. "clés du dictionnaire rien en dur déclarées dans le registre de l\'API" .-> B',
    `  D -- "construit api et worker depuis la branche production" --> B`,
    '  D -- "versions.env : commits déployés" --> F', '  D -- "versions.env" --> A',
    '  D -. "CI : contrat env.schema.json de l\'API" .-> B',
  ].join('\n');

  // 3. Flux API : consommateurs → modules → tables
  const mods = [...new Set(b.routes.map((r) => r.module))].sort();
  const tablesByModule = {};
  for (const r of b.routes) for (const t of Object.keys(r.tables ?? {})) (tablesByModule[r.module] ??= new Set()).add(t);
  out.API_FLOW = [ref, 'flowchart LR', '  F["wisal-front"]', '  A["wisal-admin"]',
    ...mods.map((m) => `  m_${ident(m)}["${esc(m)} : ${b.routes.filter((r) => r.module === m).length} routes, ${tablesByModule[m]?.size ?? 0} tables"]`),
    ...Object.entries(fm).map(([m, n]) => `  F -- "${n}" --> m_${ident(m)}`),
    ...Object.entries(am).map(([m, n]) => `  A -- "${n}" --> m_${ident(m)}`),
  ].join('\n');

  // 4. Relations entre tables (clés étrangères déclarées)
  const byIdent = Object.fromEntries(b.tables.map((t) => [t.ident, t]));
  const rels = [];
  for (const t of b.tables) for (const c of t.columns) if (c.references && byIdent[c.references.table]) rels.push(`  ${ident(byIdent[c.references.table].name)} ||--o{ ${ident(t.name)} : "${esc(c.column)}"`);
  const enumCols = (t) => t.columns.filter((c) => c.column).slice(0, 6).map((c) => `    ${ident(c.type)} ${ident(c.column)}${c.primaryKey ? ' PK' : c.references ? ' FK' : ''}`);
  out.DATABASE_RELATIONSHIPS = [ref, 'erDiagram', ...b.tables.map((t) => [`  ${ident(t.name)} {`, ...enumCols(t), '  }'].join('\n')), ...rels].join('\n');

  // 5. Déploiement : services, réseaux, volumes, routage
  const lines = [ref, 'flowchart TB', '  traefik{{"Traefik Dokploy HTTPS"}}'];
  for (const s of d.services) lines.push(`  s_${ident(s.name)}["${esc(s.name)}${s.memory ? ` ${s.memory}` : ''}${s.profiles.length ? ' profil secours' : ''}"]`);
  lines.push('  app_front["Application Dokploy wisal-front"]', '  app_admin["Application Dokploy wisal-admin"]');
  for (const s of d.services) for (const dep of s.dependsOn) lines.push(`  s_${ident(s.name)} --> s_${ident(dep)}`);
  for (const v of d.volumes) {
    lines.push(`  v_${ident(v)}[("volume ${esc(v)}")]`);
    for (const s of d.services) if (s.volumes.some((x) => x.startsWith(`${v}:`))) lines.push(`  s_${ident(s.name)} -.- v_${ident(v)}`);
  }
  const svcFor = (url) => (url.match(/wisal-api/) ? 's_api' : url.match(/wisal-statique/) ? 's_statique' : url.match(/wisal-front/) ? 'app_front' : url.match(/wisal-admin/) ? 'app_admin' : null);
  for (const r of d.traefik.routers) {
    const svc = d.traefik.services.find((x) => x.name === r.service);
    const target = svc ? svcFor(svc.urls.join(' ')) : null;
    if (target) lines.push(`  traefik -- "${esc((r.rule ?? '').replace(/Host\(`?|`?\)/g, ''))}" --> ${target}`);
  }
  lines.push('  app_front --> s_api', '  app_admin --> s_api');
  out.DEPLOYMENT_ARCHITECTURE = lines.join('\n');
  return out;
}

if (process.argv[1] && process.argv[1].endsWith('graph.mjs')) {
  const dir = join(PLATFORM, 'docs', 'diagrams');
  mkdirSync(dir, { recursive: true });
  for (const [name, text] of Object.entries(diagrams())) { writeFileSync(join(dir, `${name}.mmd`), `${text}\n`); console.log(`docs/diagrams/${name}.mmd`); }
}
