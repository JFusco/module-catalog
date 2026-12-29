import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { originalCatalog, originalLookup } from './packed/version-two.mjs';

// The public 1.2.2 archive was published from commit 82272c1f5a6e14a126fc5ce4bd38142503b1f457.
const baselineIntegrity = 'sha512-QK5l6Xy2UZ79qA9/ckNhG8gEdjEnAhYVfmNg9swpjWSKto3gucoZJucbu50TxWw31BBwWVlGzeFwen8EfuNxpA==';

function assertIntegrity(bytes, expected, label) {
  const digest = createHash('sha512').update(bytes).digest('base64');
  assert.equal('sha512-' + digest, expected, label + ' archive integrity');
}

async function readBaseline() {
  // An offline run can use a copy of the same pinned archive.
  const localArchive = process.env.MODULE_CATALOG_BASELINE_TARBALL;
  if (localArchive) return readFileSync(localArchive);
  const response = await fetch('https://registry.npmjs.org/module-catalog/-/module-catalog-1.2.2.tgz',
    { redirect: 'error', signal: AbortSignal.timeout(30_000) });
  assert.ok(response.ok, 'Unable to download public module-catalog@1.2.2 (HTTP ' + response.status + ')');
  return Buffer.from(await response.arrayBuffer());
}

function installConsumer(consumer, tarball) {
  writeFileSync(join(consumer, 'package.json'), '{"name":"catalog-test-consumer","private":true}');
  execFileSync('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', tarball], { cwd: consumer });
}

function readLegacy(consumer, loader, version) {
  const result = execFileSync(process.execPath, ['--input-type=module', '-e', `
    import assert from 'node:assert/strict';
    import { createRequire } from 'node:module';
    const require = createRequire(import.meta.url);
    const [loader, version] = process.argv.slice(1);
    const load = loader === 'require' ? require : specifier => import(specifier);
    const loadJson = loader === 'require' ? require :
      async specifier => (await import(specifier, { with: { type: 'json' } })).default;
    const api = await load('module-catalog');
    const catalog = await loadJson('module-catalog/catalog');
    const schema = await loadJson('module-catalog/schema');
    const manifest = await loadJson('module-catalog/package.json');
    const { lookup, normalizeName } = api;
    assert.deepEqual(api.catalog, catalog);
    assert.equal(manifest.version, version);

    const aliases = catalog.aliases.map(row => row.alias);
    const labels = [...new Set([...catalog.definitions.map(row => row.term), ...aliases].map(normalizeName))];
    assert.equal(labels.length, 214);
    assert.equal(labels.filter(term => lookup(term).families.length).length, 157);
    const terms = [...new Set([
      ...labels, ...catalog.definitions.flatMap(row => [row.term, row.id, row.family]), ...aliases,
      'FAQAccordion', 'CTAWrapper', 'No such module', '',
    ])];
    const lookups = terms.map(term => [term, normalizeName(term), lookup(term)]);

    const legacyExports = Object.fromEntries(['.', './catalog', './schema', './package.json']
      .map(key => [key, manifest.exports[key]]));
    console.log(JSON.stringify({
      api: Object.keys(api), catalog, schema, labels, lookups,
      manifest: { name: manifest.name, type: manifest.type, bin: manifest.bin, exports: legacyExports,
        types: manifest.types, typings: manifest.typings, typesVersions: manifest.typesVersions },
    }));
  `, loader, version], { cwd: consumer, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
  return JSON.parse(result);
}

function runCli(consumer, args) {
  const result = spawnSync(process.execPath, [join(consumer, 'node_modules/.bin/module-catalog'), ...args],
    { cwd: consumer, encoding: 'utf8' });
  if (result.error) throw result.error;
  assert.equal(result.signal, null, JSON.stringify(args));
  const { status, stdout, stderr } = result;
  return { status, stdout, stderr };
}

function malformedCatalogError(consumer) {
  const installedData = join(consumer, 'node_modules/module-catalog/catalog/modules.json');
  const malformed = JSON.parse(readFileSync(installedData, 'utf8'));
  malformed.aliases[0].mode = 'invalid';
  writeFileSync(installedData, JSON.stringify(malformed));
  const { status, stdout, stderr } = runCli(consumer, ['validate']);
  assert.equal(status, 1, stderr);
  assert.equal(stdout, '');
  const diagnostic = stderr.match(/^Error: Invalid catalog: .+$/m);
  assert.ok(diagnostic, stderr);
  return diagnostic[0];
}

const root = mkdtempSync(join(tmpdir(), 'module-catalog-package-'));
try {
  const candidate = join(root, 'candidate');
  const baseline = join(root, 'baseline');
  mkdirSync(candidate);
  mkdirSync(baseline);
  const [archive] = JSON.parse(execFileSync('npm',
    ['pack', '--json', '--ignore-scripts', '--pack-destination', candidate], { encoding: 'utf8' }));
  const candidateTarball = join(candidate, archive.filename);
  assertIntegrity(readFileSync(candidateTarball), archive.integrity, 'Candidate');
  const baselineTarball = join(baseline, 'module-catalog-1.2.2.tgz');
  const baselineBytes = await readBaseline();
  assertIntegrity(baselineBytes, baselineIntegrity, 'Public 1.2.2');
  writeFileSync(baselineTarball, baselineBytes);
  installConsumer(baseline, baselineTarball);
  installConsumer(candidate, candidateTarball);

  for (const loader of ['import', 'require']) {
    const { lookups: expected, ...publishedExports } = readLegacy(baseline, loader, '1.2.2');
    const { lookups: actual, ...candidateExports } = readLegacy(candidate, loader, archive.version);
    candidateExports.catalog = originalCatalog(candidateExports.catalog);
    assert.deepEqual(candidateExports, publishedExports, loader + ' legacy exports and normalized labels');
    assert.equal(actual.length, expected.length, loader + ' lookup corpus size');
    for (const [index, row] of expected.entries()) {
      const [term, key, result] = actual[index];
      assert.deepEqual([term, key, originalLookup(result)], row, loader + ' lookup for ' + JSON.stringify(row[0]));
    }
  }

  const usage = 'module-catalog lookup <term> | validate\n';
  const valid = { status: 0, stdout: '166 definitions and 51 alias rules\n', stderr: '' };
  for (const [args, status] of [
    [['lookup', 'Store', 'locator'], 0], [['lookup', 'CTAWrapper'], 0], [['lookup', 'unknown name'], 0],
    [['lookup', 'Data table'], 0], [['lookup', 'Card listing'], 0], [[], 0], [['lookup'], 1], [['unknown'], 1],
  ]) {
    const published = runCli(baseline, args);
    assert.equal(published.status, status, JSON.stringify(args));
    assert.equal(published.stderr, '');
    assert.deepEqual(runCli(candidate, args), published, JSON.stringify(args));
  }
  assert.deepEqual(runCli(baseline, ['--help']), { status: 0, stdout: usage, stderr: '' });
  assert.deepEqual(runCli(candidate, ['--help']),
    { status: 0, stdout: 'module-catalog lookup <term> | explain <term> | search <description> [--role ROLE] [--limit N] | validate\n', stderr: '' });
  assert.deepEqual(runCli(baseline, ['validate']), valid);
  assert.deepEqual(runCli(candidate, ['validate']), valid);

  for (const file of ['agent-consumer.mjs', 'agent-consumer.mts']) {
    copyFileSync(new URL('./packed/' + file, import.meta.url), join(candidate, file));
  }
  execFileSync(process.execPath, ['agent-consumer.mjs'], { cwd: candidate, stdio: 'inherit' });
  execFileSync(process.execPath, [fileURLToPath(import.meta.resolve('typescript/bin/tsc')),
    '--noEmit', '--strict', '--module', 'NodeNext', '--target', 'es2022', 'agent-consumer.mts'],
    { cwd: candidate, stdio: 'inherit' });
  // Exercise each complete guide example in a fresh installed consumer.
  const guide = readFileSync(join(candidate, 'node_modules/module-catalog/README.md'), 'utf8');
  const examples = [...guide.matchAll(/^```js\n([\s\S]*?)^```$/gm)].map(match => match[1]);
  assert.equal(examples.length, 4);
  function example(directory, index, assertion) {
    return execFileSync(process.execPath, ['--input-type=module', '-e',
      "import assert from 'node:assert/strict';\n" + examples[index] + '\n' + assertion],
    { cwd: directory, encoding: 'utf8' });
  }
  assert.match(example(candidate, 0, "assert.equal(result.families[0].family, 'Location finder')"), /Location finder/);
  for (const consumer of [baseline, candidate]) {
    example(consumer, 1, "assert.deepEqual(checks.map(row => row.id), ['location-finder'])");
  }
  assert.match(example(candidate, 2, "assert.equal(viewer.families[0].family, 'PDF viewer')"), /PDF viewer/);
  assert.match(example(candidate, 3, "assert.equal(contract.definitionId, 'breadcrumbs')"), /unknown\nmissing\n$/);
  assert.equal(malformedCatalogError(candidate), malformedCatalogError(baseline));
  console.log(`Packed consumers passed the 1.2.2 comparison with four reviewed contracts and agent checks on Node ${process.version}.`);
} finally {
  rmSync(root, { recursive: true, force: true });
}
