// Contrôles du dépôt central, sans rien écrire : contenu attendu des documents générés, références citées, chiffres
// recopiés à la main, points d'entrée de config/domaines.json. Utilisés par « wisal validate » et « wisal fraicheur ».
import { execFileSync } from 'node:child_process';
import { posix } from 'node:path';
import { PLATFORM } from './extract.mjs';
import { generer } from './docs.mjs';
import { diagrams } from './graph.mjs';

/** Texte de reports/AUDIT.md. Aucune date : le même commit donne le même texte. */
export function rapportAudit(idx) {
  const b = idx.backend;
  // Cycles d'imports (Tarjan) dans chaque application
  const cycles = (graph) => {
    let i = 0; const st = [], on = new Set(), ix = {}, low = {}, out = [];
    const visit = (v) => { ix[v] = low[v] = i++; st.push(v); on.add(v);
      for (const w of graph[v] ?? []) { if (ix[w] === undefined) { visit(w); low[v] = Math.min(low[v], low[w]); } else if (on.has(w)) low[v] = Math.min(low[v], ix[w]); }
      if (low[v] === ix[v]) { const c = []; let w; do { w = st.pop(); on.delete(w); c.push(w); } while (w !== v); if (c.length > 1) out.push(c); } };
    for (const v of Object.keys(graph)) if (ix[v] === undefined) visit(v);
    return out;
  };
  const graphes = [['backend', b.importGraph], ['front', idx.front.importGraph], ['admin', idx.admin.importGraph]];
  const L = ['# Audit automatique', '', `Commits : ${Object.entries(idx.reference).map(([r, s]) => `${r}@${s.slice(0, 7)}`).join(', ')}`, ''];
  L.push('| Indicateur | Valeur |', '|---|---|',
    `| Routes montées | ${b.routes.length} (routeurs non montés : ${b.unmountedRouters.length}) |`,
    `| Routes /api/admin sans contrôle de droit identifié | ${b.routes.filter((r) => r.path?.startsWith('/api/admin') && !r.relations.length && !r.handlerRelations.length).length} |`,
    `| Tables / types énumérés / migrations | ${b.tables.length} / ${b.enums.length} / ${b.migrations.length} |`,
    `| Tâches du worker (dont file \`leads\`) | ${b.jobs.length} (${b.jobs.filter((j) => j.queue === 'leads').length}) |`,
    `| Pages du site / écrans de l'admin | ${idx.front.pages.length} / ${idx.admin.pages.length} |`,
    `| Services du Compose | ${idx.deploy.services.length} |`,
    ...['front', 'admin'].map((a) => `| Appels /api ${a} (VERIFIED / INFERRED / UNKNOWN) | ${['VERIFIED', 'INFERRED', 'UNKNOWN'].map((k) => idx[a].apiCalls.filter((c) => c.confidence === k).length).join(' / ')} |`),
    `| Routes sans consommateur dans le site ni l'admin | ${b.routes.filter((r) => r.path?.startsWith('/api') && !['front', 'admin'].some((a) => idx[a].apiCalls.some((c) => c.routes?.includes(r.id)))).length} |`,
    ...graphes.map(([n, g]) => `| Cycles d'imports ${n} | ${cycles(g).length} |`));
  for (const [n, g] of graphes) {
    const cs = cycles(g);
    if (cs.length) L.push('', `## Cycles d'imports (${n})`, '', ...cs.map((c) => `- ${c.map((x) => `\`${x}\``).join(' → ')}`));
  }
  return `${L.join('\n')}\n`;
}

/** { chemin → texte } de tous les documents que « wisal audit » et « wisal graph » écrivent. */
export function documentsGeneres(idx) {
  const out = { 'reports/AUDIT.md': rapportAudit(idx) };
  for (const [nom, texte] of Object.entries(diagrams(idx))) out[`docs/diagrams/${nom}.mmd`] = `${texte}\n`;
  for (const [p, lignes] of Object.entries(generer(idx))) out[`docs/${p}`] = `${lignes.join('\n')}\n`;
  return out;
}

export const estGenere = (texte) => /Généré par `?tools\//.test(texte.split('\n', 5).join('\n'));

/** Écarts entre les documents attendus et le disque (`lire` rend null si le fichier manque). Fins de ligne ignorées. */
export function ecarts(attendus, lire, presents = []) {
  const net = (t) => t?.replace(/\r\n/g, '\n') ?? null;
  const out = [];
  for (const p of Object.keys(attendus).sort()) {
    const t = net(lire(p));
    if (t === null) out.push(`absent : ${p}`);
    else if (t !== attendus[p]) out.push(`périmé ou modifié à la main : ${p}`);
  }
  for (const p of presents) if (!(p in attendus) && estGenere(net(lire(p)) ?? '')) out.push(`plus produit par les outils, à supprimer : ${p}`);
  return out;
}

const lsFiles = (dir) => execFileSync('git', ['-C', dir, 'ls-files', '-z'], { encoding: 'utf8', maxBuffer: 2 ** 28 }).split('\0').filter(Boolean);

/** Fichiers et dossiers suivis par Git (dépôt central et sous-modules sous repos/) : même casse exigée sous Windows et Linux. */
export function cheminsSuivis(depots) {
  const out = new Set();
  const ajouter = (p) => { for (let d = p; d !== '.' && !out.has(d); d = posix.dirname(d)) out.add(d); };
  lsFiles(PLATFORM).forEach(ajouter);
  for (const r of depots) lsFiles(posix.join(PLATFORM.split('\\').join('/'), 'repos', r)).forEach((p) => ajouter(`repos/${r}/${p}`));
  return out;
}

// Documents datés : leurs chiffres et leurs numéros de ligne décrivent l'état d'un jour donné
export const DATES = /^docs\/(?:audits|produit)\/|^docs\/impact\/VALIDATION_IMPACT\.md$/;

/** Fichiers cités et liens Markdown relatifs qui n'existent pas. Les numéros de ligne sont contrôlés par references.mjs. */
export function referencesFausses(doc, texte, suivis) {
  const erreurs = [];
  let cites = 0;
  for (const [, chemin] of texte.matchAll(/`(wisal-(?:front|backend|admin|Deploy)\/[^`:]+?)(?::\d+)?`/g)) {
    cites++;
    if (!suivis.has(`repos/${chemin.replace(/\/$/, '')}`)) erreurs.push(`${doc} cite un fichier absent : ${chemin}`);
  }
  for (const [, cible] of texte.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(?:[a-z]+:|#)/i.test(cible)) continue;
    cites++;
    if (!suivis.has(posix.join(posix.dirname(doc), decodeURI(cible.split('#')[0])).replace(/\/$/, ''))) erreurs.push(`${doc} : lien vers un fichier absent : ${cible}`);
  }
  return { erreurs, cites };
}

const NOMS = 'routes|tables|migrations|types énumérés|`?pgEnum`?|tâches|pages|écrans|appels|modules|services Docker|fichiers (?:de tests?|vitest|de scripts)';
// « 105 tables », « **105** tables », « 19 des 22 tâches » ; pas une version ni un code d'erreur (« PostgreSQL 16 tables », « erreur 404 pages »)
const AVANT = new RegExp(`(?<!(?:PostgreSQL|PostGIS|Redis|Node(?:\\.js)?|Next\\.js|React|Express|Compose|version|erreur)\\s)(?<![\\d.])\\d{2,}\\*{0,2}\\s+(?:des\\s+\\*{0,2}\\d+\\*{0,2}\\s+)?\\*{0,2}(?:${NOMS})(?!\\p{L})`, 'giu');
// « tables : 105 », « | Tables | 105 | », « routes (639) » ; pas une durée ni une taille (« tâches : 15 min »)
const APRES = new RegExp(`(?<!\\p{L})(?:${NOMS})\\*{0,2}\\s*[:|(]\\s*\\*{0,2}\\d{2,}\\*{0,2}(?=\\s*(?:$|[|,;/)]|\\.(?!\\d)))`, 'gimu');
/** Volumes recopiés à la main (à partir de deux chiffres) : ils se périment ; seule la valeur produite par l'outil est à jour. */
export function chiffresRecopies(doc, texte) {
  if (DATES.test(doc) || estGenere(texte)) return [];
  return [...texte.matchAll(AVANT), ...texte.matchAll(APRES)].map((m) => `${doc} : chiffre recopié « ${m[0]} » (renvoyer à reports/AUDIT.md ou au document généré)`);
}

/** Points d'entrée de config/domaines.json absents du code : le moteur d'impact les ignorerait sans rien dire. */
export function domainesFaux(cfg, idx, suivis) {
  const tables = new Set(idx.backend.tables.map((t) => t.name));
  const out = [];
  for (const d of [...cfg.domaines, ...cfg.socle]) {
    const ko = (quoi) => out.push(`config/domaines.json, ${d.id} : ${quoi}`);
    for (const t of d.tables ?? []) if (!tables.has(t)) ko(`table absente du schéma : ${t}`);
    for (const m of d.modules ?? []) if (!suivis.has(`repos/wisal-backend/src/modules/${m}`)) ko(`module absent : ${m}`);
    for (const p of d.api ?? []) if (!idx.backend.routes.some((r) => r.path === p || r.path?.startsWith(`${p}/`))) ko(`aucune route sous ${p}`);
    for (const app of ['front', 'admin']) for (const x of d[app] ?? []) if (![...suivis].some((s) => s.startsWith(`repos/wisal-${app}/${x}`))) ko(`chemin absent de wisal-${app} : ${x}`);
  }
  return out;
}

/** Ce que l'extraction ne voit plus après une réorganisation du code : sans ce contrôle, les documents perdraient ces relations sans rien dire. */
export function indexIncomplet(idx) {
  const { jobs, schedules, envVars, functions } = idx.backend;
  const out = schedules.filter((s) => !jobs.some((j) => j.name === s.name)).map((s) => `tâche planifiée sans traitement trouvé : ${s.name} (${s.file}:${s.line}) ; adapter tools/extract.mjs`);
  // Traitement vide (forme de code non lue) ou fonction disparue : la tâche resterait listée, sans ses tables. `battement` ne fait que témoigner.
  for (const j of jobs) {
    if (!j.handlers.length && j.name !== 'battement') out.push(`tâche sans fonction trouvée : ${j.name} (${j.file}:${j.line}) ; adapter tools/extract.mjs`);
    for (const h of j.handlers) if (!functions[h]) out.push(`tâche ${j.name} : fonction absente du code : ${h} ; adapter tools/extract.mjs`);
  }
  if (!envVars.length) out.push('aucune variable d\'environnement lue dans wisal-backend/src/config ; adapter tools/extract.mjs');
  return out;
}
