// Commande « wisal » : point d'entrée unique (lanceurs ./wisal, wisal.ps1, wisal.cmd).
//   wisal status | repos | sync-check | audit | graph | impact "<changement>" | validate | fraicheur | references
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { PLATFORM, REPOS, extract } from './extract.mjs';
import { DATES, chiffresRecopies, cheminsSuivis, documentsGeneres, estGenere, domainesFaux, ecarts, indexIncomplet, rapportAudit, referencesFausses } from './controles.mjs';
import { recaler, referencesDecalees } from './references.mjs';

const DEPOTS = ['wisal-front', 'wisal-backend', 'wisal-admin', 'wisal-Deploy'];
const git = (dir, ...a) => { try { return execFileSync('git', ['-C', dir, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim(); } catch (e) { return null; } };
const reference = () => JSON.parse(readFileSync(join(PLATFORM, 'config', 'reference.json'), 'utf8'));
const lire = (p) => { try { return readFileSync(join(PLATFORM, p), 'utf8'); } catch { return null; } };
const extraitsCites = () => JSON.parse(lire('config/references.json') ?? '{}');
const documents = (suivis) => [...suivis].filter((p) => /^(?:docs\/.+|README|CLAUDE)\.md$/.test(p) && existsSync(join(PLATFORM, p))).sort();
const aLaMain = (p, texte) => !DATES.test(p) && !estGenere(texte);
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
    const rapport = rapportAudit(idx);
    writeFileSync(join(PLATFORM, 'reports', 'AUDIT.md'), rapport);
    console.log(rapport.split('\n').slice(4).join('\n'));
    console.log('reports/index.json et reports/AUDIT.md écrits');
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
    if (DEPOTS.some((r) => !etat(r).present)) { console.log(`VALIDATE_ECHEC (${erreurs})`); return 1; }
    // Références citées, chiffres recopiés à la main
    const suivis = cheminsSuivis(DEPOTS);
    const docs = documents(suivis), extraits = extraitsCites();
    let cites = 0;
    for (const p of docs) {
      const texte = lire(p);
      const refs = referencesFausses(p, texte, suivis);
      cites += refs.cites;
      [...refs.erreurs, ...(aLaMain(p, texte) ? referencesDecalees(p, texte, extraits[p], lire) : []), ...chiffresRecopies(p, texte)].forEach(ko);
    }
    // Index à jour
    const idxPath = join(PLATFORM, 'reports', 'index.json');
    if (existsSync(idxPath)) { const idx = JSON.parse(readFileSync(idxPath, 'utf8')); for (const r of DEPOTS) if (idx.reference[r] !== etat(r).head) ko(`index périmé pour ${r} : relancer wisal audit`); }
    console.log(`${docs.length} documents, ${cites} références vérifiées`);
    console.log(erreurs ? `VALIDATE_ECHEC (${erreurs})` : 'VALIDATE_OK');
    return erreurs ? 1 : 0;
  },
  /** Recalcule tout en mémoire et compare au disque : rien n'est écrit. */
  fraicheur() {
    const idx = extract();
    const suivis = cheminsSuivis(DEPOTS);
    const attendus = documentsGeneres(idx);
    const erreurs = [
      ...ecarts(attendus, lire, [...suivis].filter((p) => /^docs\/.+\.(?:md|mmd)$/.test(p))),
      ...domainesFaux(JSON.parse(lire('config/domaines.json')), idx, suivis),
      ...indexIncomplet(idx),
    ];
    for (const e of erreurs) console.log(`✘ ${e}`);
    console.log(erreurs.length ? `FRAICHEUR_ECHEC (${erreurs.length}) : lancer wisal audit puis wisal graph, et committer` : `FRAICHEUR_OK (${Object.keys(attendus).length} documents)`);
    return erreurs.length ? 1 : 0;
  },
  /** Suit le code cité : corrige les numéros déplacés ; « references <document> <dépôt/chemin> » accepte les numéros relus. */
  references(args) {
    const suivis = cheminsSuivis(DEPOTS);
    const textes = Object.fromEntries(documents(suivis).map((p) => [p, lire(p)]).filter(([p, t]) => aLaMain(p, t)));
    const [doc, chemin] = args;
    if (args.length && (args.length !== 2 || !textes[doc]?.includes(`\`${chemin}:`))) {
      console.log('Usage : wisal references [<document> <dépôt/chemin>] ; le document doit citer ce fichier avec un numéro de ligne');
      return 2;
    }
    const r = recaler(textes, extraitsCites(), lire, new Set(args.length ? [`${doc} ${chemin}`] : []));
    for (const [p, t] of Object.entries(r.docs)) if (t !== textes[p]) writeFileSync(join(PLATFORM, p), t);
    writeFileSync(join(PLATFORM, 'config', 'references.json'), `${JSON.stringify(r.extraits, null, 1)}\n`);
    for (const d of r.deplacees) console.log(`↻ ${d}`);
    for (const a of r.arelire) console.log([`✘ ${a.doc} : ${a.chemin}, aucun numéro modifié`, ...a.details].join('\n    '));
    if (r.arelire.length) console.log('Relire et corriger tous les numéros de ce fichier dans ce document, puis : wisal references <document> <dépôt/chemin>');
    console.log(r.arelire.length ? `REFERENCES_A_RELIRE (${r.arelire.length})` : `REFERENCES_OK (${Object.values(r.extraits).flatMap(Object.values).flat().length} citations, ${r.deplacees.length} déplacées)`);
    return r.arelire.length ? 1 : 0;
  },
};

const [cmd, ...rest] = process.argv.slice(2);
if (!commandes[cmd]) {
  console.log('Usage : wisal <status | repos | sync-check | audit | graph | impact "<changement>" | validate | fraicheur | references>');
  process.exit(cmd ? 2 : 0);
}
process.exit(commandes[cmd](rest));
