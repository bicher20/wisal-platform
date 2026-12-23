// « wisal sync-check » sur un faux dépôt central : le succès n'est annoncé que si GitHub a vraiment été interrogé.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PLATFORM } from '../extract.mjs';

const DEPOTS = ['wisal-front', 'wisal-backend', 'wisal-admin', 'wisal-Deploy'];
const git = (dir, ...a) => execFileSync('git', ['-C', dir, '-c', 'user.name=test', '-c', 'user.email=test@example.invalid', '-c', 'commit.gpgsign=false', '-c', 'core.autocrlf=false', ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

function fauxCentral(t) {
  const base = mkdtempSync(join(tmpdir(), 'wisal-sync-'));
  t.after(() => rmSync(base, { recursive: true, force: true, maxRetries: 5 }));
  const central = join(base, 'central');
  cpSync(join(PLATFORM, 'tools'), join(central, 'tools'), { recursive: true });
  // Le vrai paquet yaml n'est pas nécessaire à sync-check
  mkdirSync(join(central, 'node_modules', 'yaml'), { recursive: true });
  writeFileSync(join(central, 'node_modules', 'yaml', 'package.json'), '{"name":"yaml","type":"module","main":"index.js"}');
  writeFileSync(join(central, 'node_modules', 'yaml', 'index.js'), 'export const parse = () => ({});');
  mkdirSync(join(central, 'config'));
  writeFileSync(join(central, 'config', 'reference.json'), '{}');
  git(base, 'init', '-q', '-b', 'main', central);
  for (const r of DEPOTS) {
    const amont = join(base, 'amont', r);
    mkdirSync(amont, { recursive: true });
    git(amont, 'init', '-q', '-b', 'main');
    git(amont, 'commit', '-q', '--allow-empty', '-m', 'un');
    git(base, 'clone', '-q', amont, join(central, 'repos', r));
    git(central, 'update-index', '--add', '--cacheinfo', `160000,${git(amont, 'rev-parse', 'HEAD')},repos/${r}`);
  }
  git(central, 'commit', '-q', '-m', 'référence');
  const lancer = () => { const s = spawnSync(process.execPath, [join(central, 'tools', 'wisal.mjs'), 'sync-check'], { encoding: 'utf8' }); return { code: s.status, sortie: s.stdout + s.stderr }; };
  return { base, central, lancer };
}

test('à jour : SYNC_OK ; commit en avance : signalé sans échec', (t) => {
  const { base, lancer } = fauxCentral(t);
  assert.deepEqual([lancer().code, /SYNC_OK/.test(lancer().sortie)], [0, true]);
  git(join(base, 'amont', 'wisal-front'), 'commit', '-q', '--allow-empty', '-m', 'deux');
  const r = lancer();
  assert.equal(r.code, 0);
  assert.match(r.sortie, /MISES_A_JOUR_DISPONIBLES/);
});

test('dépôt distant injoignable : code 1, jamais SYNC_OK', (t) => {
  const { base, central, lancer } = fauxCentral(t);
  git(join(central, 'repos', 'wisal-admin'), 'remote', 'set-url', 'origin', join(base, 'absent'));
  const r = lancer();
  assert.equal(r.code, 1, r.sortie);
  assert.doesNotMatch(r.sortie, /SYNC_OK/);
  assert.match(r.sortie, /wisal-admin : .*impossible/);
});

test('sous-module non récupéré : code 1', (t) => {
  const { central, lancer } = fauxCentral(t);
  rmSync(join(central, 'repos', 'wisal-front'), { recursive: true, force: true, maxRetries: 5 });
  const r = lancer();
  assert.equal(r.code, 1, r.sortie);
  assert.match(r.sortie, /wisal-front : sous-module absent/);
});

test('commit enregistré absent de main : code 1', (t) => {
  const { central, lancer } = fauxCentral(t);
  const depot = join(central, 'repos', 'wisal-backend');
  git(depot, 'commit', '-q', '--allow-empty', '-m', 'jamais poussé');
  git(central, 'update-index', '--cacheinfo', `160000,${git(depot, 'rev-parse', 'HEAD')},repos/wisal-backend`);
  git(central, 'commit', '-q', '-m', 'mauvaise référence');
  const r = lancer();
  assert.equal(r.code, 1, r.sortie);
  assert.match(r.sortie, /DIVERGENTE/);
});
