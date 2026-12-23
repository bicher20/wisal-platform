// Même commit, mêmes documents : ni l'ordre de lecture des dossiers, ni l'heure ne doivent compter.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { PLATFORM } from '../extract.mjs';

const url = (...p) => pathToFileURL(join(PLATFORM, 'tools', ...p)).href;
const script = `import { extract } from '${url('extract.mjs')}';
import { documentsGeneres } from '${url('controles.mjs')}';
process.stdout.write(JSON.stringify(documentsGeneres(extract())));`;
const generer = (...options) => JSON.parse(execFileSync(process.execPath, [...options, '--input-type=module', '-e', script], { encoding: 'utf8', maxBuffer: 2 ** 28 }));

test('les documents ne dépendent ni de l\'ordre des fichiers ni de la date', () => {
  const normal = generer();
  const inverse = generer('--import', url('tests', 'ordre-inverse.mjs'));
  assert.ok(Object.keys(normal).length > 20);
  assert.deepEqual(Object.keys(normal).filter((p) => normal[p] !== inverse[p]), []);
  assert.doesNotMatch(normal['reports/AUDIT.md'], /\d{4}-\d{2}-\d{2}T/);
});
