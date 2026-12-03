import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = mkdtempSync(join(tmpdir(), 'module-catalog-package-'));
try {
  const [archive] = JSON.parse(execFileSync('npm', ['pack', '--json', '--ignore-scripts', '--pack-destination', root], { encoding: 'utf8' }));
  const consumer = join(root, 'consumer');
  mkdirSync(consumer);
  writeFileSync(join(consumer, 'package.json'), '{"name":"catalog-test-consumer","private":true}');
  execFileSync('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', join(root, archive.filename)], { cwd: consumer });
  const result = execFileSync('node', ['--input-type=module', '-e',
    "import {lookup} from 'module-catalog'; import c from 'module-catalog/catalog' with {type:'json'}; import s from 'module-catalog/schema' with {type:'json'}; console.log(JSON.stringify([lookup('Store locator').families,c.schemaVersion,s.type]))"], { cwd: consumer, encoding: 'utf8' });
  assert.deepEqual(JSON.parse(result), [['Location finder'], 1, 'object']);
  const cli = execFileSync(join(consumer, 'node_modules/.bin/module-catalog'), ['validate'], { encoding: 'utf8' });
  assert.match(cli, /definitions and .* alias rules/);
  const installedData = join(consumer, 'node_modules/module-catalog/catalog/modules.json');
  const malformed = JSON.parse(readFileSync(installedData, 'utf8'));
  malformed.aliases[0].mode = 'invalid';
  writeFileSync(installedData, JSON.stringify(malformed));
  assert.throws(() => execFileSync(join(consumer, 'node_modules/.bin/module-catalog'), ['validate'], { stdio: 'pipe' }),
    /Invalid catalog/);
  console.log('Packed consumer passed ESM, JSON, schema and CLI checks.');
} finally {
  rmSync(root, { recursive: true, force: true });
}
