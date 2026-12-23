// Commande « wisal » : point d'entrée unique (lanceurs ./wisal, wisal.ps1, wisal.cmd).
//   wisal status | repos | sync-check | audit | graph | impact "<changement>" | validate
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { PLATFORM, REPOS, extract } from './extract.mjs';

const DEPOTS = ['wisal-front', 'wisal-backend', 'wisal-admin', 'wisal-Deploy'];
const git = (dir, ...a) => { try { return execFileSync('git', ['-C', dir, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim(); } catch (e) { return null; } };
const reference = () => JSON.parse(readFileSync(join(PLATFORM, 'config', 'reference.json'), 'utf8'));
const node = (script, args = []) => spawnSync(process.execPath, [join(PLATFORM, 'tools', script), ...args], { stdio: 'inherit' }).status ?? 1;

function etat(r) {
  const dir = join(REPOS, r);
  if (!existsSync(join(dir, '.git'))) return { r, present: false };
  const enregistre = git(PLATFORM, 'ls-tree', 'HEAD', `repos/${r}`)?.split(/\s+/)[2] ?? null;
  const head = git(dir, 'rev-parse', 'HEAD');
  const branche = git(dir, 'symbolic-ref', '--short', '-q', 'HEAD') || '(HEAD détachée)';
  const modifs = (git(dir, 'status', '--porcelain') ?? '').split('\n').filter(Boolean).length;
  return { r, present: true, enregistre, head, branche, modifs, ref: reference()[r]?.sha };
}

const commandes = {
  status() {
    console.log('Dépôt central :', git(PLATFORM, 'rev-parse', '--short', 'HEAD') ?? '(aucun commit)', '·', (git(PLATFORM, 'status', '--porcelain') ?? '').split('\n').filter(Boolean).length, 'fichier(s) modifié(s)');
    let ok = true;
    for (const r of DEPOTS) {
      const e = etat(r);
      if (!e.present) { console.log(`✘ ${r} : sous-module non initialisé (git submodule update --init --recursive)`); ok = false; continue; }
      const aligne = e.head === e.enregistre;
      if (!aligne || e.modifs) ok = false;
      console.log(`${aligne && !e.modifs ? '✔' : '✘'} ${r} : ${e.branche} @ ${e.head.slice(0, 7)} · enregistré ${e.enregistre?.slice(0, 7) ?? '?'}${aligne ? '' : ' (DIFFÉRENT)'} · ${e.modifs} modification(s) locale(s)`);
    }
    console.log(ok ? 'STATUS_OK' : 'STATUS_ECARTS');
    return 0;
  },
  repos() {
    const ref = reference();
    for (const r of DEPOTS) console.log(`${r}\n  ${ref[r]?.url}\n  branche ${ref[r]?.branche} · référence ${ref[r]?.sha} (${ref[r]?.date})`);
    return 0;
  },
  'sync-check'() {
    let ecart = false, erreurs = 0;
    const ko = (m) => { erreurs++; console.log(`✘ ${m}`); };
    for (const r of DEPOTS) {
      const dir = join(REPOS, r);
      const e = etat(r);
      if (!e.present) { ko(`${r} : sous-module absent (git submodule update --init)`); continue; }
      if (!e.enregistre) { ko(`${r} : aucun commit enregistré dans le dépôt central`); continue; }
      // Sans réponse de GitHub, origin/main est une ancienne copie : comparer avec elle ferait croire que tout est à jour
      if (git(dir, 'fetch', '-q', 'origin') === null) { ko(`${r} : lecture de GitHub impossible (réseau ou accès), comparaison non faite`); continue; }
      const distant = git(dir, 'rev-parse', 'origin/main');
      const nouveaux = (git(dir, 'log', '--format=%h %s', `${e.enregistre}..origin/main`) ?? '').split('\n').filter(Boolean);
      const ancetre = spawnSync('git', ['-C', dir, 'merge-base', '--is-ancestor', e.enregistre, 'origin/main']).status === 0;
      if (nouveaux.length) ecart = true;
      console.log(`${r} : enregistré ${e.enregistre.slice(0, 7)} · origin/main ${distant.slice(0, 7)} · ${ancetre ? `${nouveaux.length} commit(s) en avance sur GitHub` : 'HISTOIRE DIVERGENTE'}`);
      for (const n of nouveaux.slice(0, 10)) console.log(`    ${n}`);
      if (!ancetre) ko(`${r} : le commit enregistré n'est pas sur main`);
    }
    if (erreurs) { console.log(`SYNC_ECHEC (${erreurs})`); return 1; }
    console.log(ecart ? 'MISES_A_JOUR_DISPONIBLES (git submodule update --remote, puis wisal audit et commit du dépôt central)' : 'SYNC_OK');
    return 0;
  },
  audit() {
    const idx = extract();
    mkdirSync(join(PLATFORM, 'reports'), { recursive: true });
    writeFileSync(join(PLATFORM, 'reports', 'index.json'), JSON.stringify(idx));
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
    const L = ['# Audit automatique', '', `Commits : ${Object.entries(idx.reference).map(([r, s]) => `${r}@${s.slice(0, 7)}`).join(', ')} · ${idx.generatedAt}`, ''];
    L.push('| Indicateur | Valeur |', '|---|---|',
      `| Routes montées | ${b.routes.length} (routeurs non montés : ${b.unmountedRouters.length}) |`,
      `| Routes /api/admin sans contrôle de droit identifié | ${b.routes.filter((r) => r.path?.startsWith('/api/admin') && !r.relations.length && !r.handlerRelations.length).length} |`,
      `| Tables / types énumérés / migrations | ${b.tables.length} / ${b.enums.length} / ${b.migrations.length} |`,
      `| Tâches du worker | ${b.jobs.length} |`,
      ...['front', 'admin'].map((a) => `| Appels /api ${a} (VERIFIED / INFERRED / UNKNOWN) | ${['VERIFIED', 'INFERRED', 'UNKNOWN'].map((k) => idx[a].apiCalls.filter((c) => c.confidence === k).length).join(' / ')} |`),
      `| Routes sans consommateur dans le site ni l'admin | ${b.routes.filter((r) => r.path?.startsWith('/api') && !['front', 'admin'].some((a) => idx[a].apiCalls.some((c) => c.routes?.includes(r.id)))).length} |`,
      ...[['backend', b.importGraph], ['front', idx.front.importGraph], ['admin', idx.admin.importGraph]].map(([n, g]) => `| Cycles d'imports ${n} | ${cycles(g).length} |`));
    for (const [n, g] of [['backend', b.importGraph], ['front', idx.front.importGraph], ['admin', idx.admin.importGraph]]) {
      const cs = cycles(g);
      if (cs.length) L.push('', `## Cycles d'imports (${n})`, '', ...cs.map((c) => `- ${c.map((x) => `\`${x}\``).join(' → ')}`));
    }
    writeFileSync(join(PLATFORM, 'reports', 'AUDIT.md'), `${L.join('\n')}\n`);
    console.log(L.slice(4).join('\n'));
    console.log('\nreports/index.json et reports/AUDIT.md écrits');
    return 0;
  },
  graph() { return node('graph.mjs') || node('docs.mjs'); },
  impact(args) { return node('impact.mjs', args); },
  validate() {
    let erreurs = 0;
    const ko = (m) => { erreurs++; console.log(`✘ ${m}`); };
    const ref = reference();
    for (const r of DEPOTS) {
      const e = etat(r);
      if (!e.present) { ko(`${r} : sous-module absent`); continue; }
      if (e.enregistre !== ref[r]?.sha) ko(`${r} : sous-module enregistré ${e.enregistre?.slice(0, 7)} ≠ référence ${ref[r]?.sha.slice(0, 7)}`);
      if (e.head !== e.enregistre) ko(`${r} : copie extraite ${e.head.slice(0, 7)} ≠ sous-module enregistré`);
    }
    // Chemins cités dans la documentation
    const docs = [];
    const walk = (d) => { for (const n of readdirSync(d)) { const p = join(d, n); statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') && docs.push(p); } };
    walk(join(PLATFORM, 'docs'));
    let cites = 0;
    for (const f of docs) for (const m of readFileSync(f, 'utf8').matchAll(/`(wisal-(?:front|backend|admin|Deploy)\/[^`:]+?)(?::(\d+))?`/g)) {
      cites++;
      const p = join(REPOS, m[1]);
      if (!existsSync(p)) { ko(`${f.replace(PLATFORM, '')} cite un fichier absent : ${m[1]}`); continue; }
      if (m[2] && statSync(p).isFile() && readFileSync(p, 'utf8').split('\n').length < Number(m[2])) ko(`${f.replace(PLATFORM, '')} : ligne ${m[2]} hors de ${m[1]}`);
    }
    // Index à jour
    const idxPath = join(PLATFORM, 'reports', 'index.json');
    if (existsSync(idxPath)) { const idx = JSON.parse(readFileSync(idxPath, 'utf8')); for (const r of DEPOTS) if (idx.reference[r] !== etat(r).head) ko(`index périmé pour ${r} : relancer wisal audit`); }
    console.log(`${docs.length} documents, ${cites} chemins cités vérifiés`);
    console.log(erreurs ? `VALIDATE_ECHEC (${erreurs})` : 'VALIDATE_OK');
    return erreurs ? 1 : 0;
  },
};

const [cmd, ...rest] = process.argv.slice(2);
if (!commandes[cmd]) {
  console.log('Usage : wisal <status | repos | sync-check | audit | graph | impact "<changement>" | validate>');
  process.exit(cmd ? 2 : 0);
}
process.exit(commandes[cmd](rest));
