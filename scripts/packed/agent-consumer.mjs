import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import Ajv from 'ajv/dist/2020.js';
import { lookup, catalog } from 'module-catalog';
import { explain } from 'module-catalog/agent';
import schema from 'module-catalog/explain.schema.json' with { type: 'json' };

const require = createRequire(import.meta.url);
assert.equal(require('module-catalog').lookup, lookup);
assert.deepEqual(require('module-catalog/catalog'), catalog);
assert.equal(require('module-catalog/schema').type, 'object');
assert.equal(require('module-catalog/agent').explain, explain);
assert.equal(schema.properties.responseVersion.const, 1);
assert.equal(explain('Store locator').packageVersion, require('module-catalog/package.json').version);
assert.equal(explain('Utility navigation').families[0].checks[0].definitionId, 'primary-navigation');
const embed = explain('Embedded calculator');
assert.deepEqual(embed.families.map(({ family }) => family), ['Interactive embed']);
assert.deepEqual(embed.families[0].checks, []);
assert.match(embed.aliases[0].sourceUrl, /desmos/);
assert.equal(embed.aliases[0].condition, lookup('Embedded calculator').aliases[0].condition);

function run(args, status = 0) {
  const result = spawnSync('node_modules/.bin/module-catalog', args, { encoding: 'utf8' });
  assert.equal(result.status, status, result.error?.message ?? result.stderr);
  return result;
}
for (const term of ['Store locator', 'CTAWrapper', 'unknown name', 'Data table', 'Card listing']) {
  const result = run(['explain', ...term.split(' ')]);
  assert.deepEqual(JSON.parse(result.stdout), explain(term));
  assert.equal(result.stderr, '');
}
for (const args of [['explain'], ['explain', '   ']]) {
  const error = run(args, 1);
  assert.match(error.stderr, /^Expected a non-empty module name\n$/);
  assert.equal(error.stdout, '');
}

for (const [name, id, keys] of [
  ['FAQAccordion', 'general-accordion', ['accordion-section-content']],
  ['Vertical tabs', 'tabbed-content', ['tab-panel-association']],
  ['Breadcrumbs', 'breadcrumbs', ['breadcrumb-ancestor-order', 'breadcrumb-destinations']],
  ['Language selector', 'language-selector', ['language-choice-destination']],
]) {
  const answer = explain(name);
  const [family] = answer.families;
  assert.equal(family.checks.length, 1);
  const [check] = family.checks;
  assert.equal(check.definitionId, id);
  assert.deepEqual(check.capabilities, keys);
  assert.ok(check.acceptance && check.sourceUrl.startsWith('https://experienceleague.adobe.com/'));
  assert.deepEqual(JSON.parse(run(['explain', name]).stdout), answer);
}

import { search } from 'module-catalog/agent';
import searchSchema from 'module-catalog/search.schema.json' with { type: 'json' };
assert.equal(searchSchema.properties.responseVersion.const, 1);
assert.equal(require('module-catalog/agent').search, search);
assert.deepEqual(require('module-catalog/search.schema.json'), searchSchema);
const validateSearch = new Ajv({ strict: true }).addSchema(schema).compile(searchSchema);
for (const query of ['Find the nearest branch by postal code', 'Order pizza online', 'Side form', 'Callout box']) {
  const response = search(query, { role: 'module', limit: 1 });
  assert.ok(validateSearch(response), JSON.stringify(validateSearch.errors));
  const result = run(['search', query, '--role', 'module', '--limit', '1']);
  assert.deepEqual(JSON.parse(result.stdout), response);
  assert.equal(result.stderr, '');
}
assert.equal(search('Order pizza online').status, 'no-match');
// A name shared by a definition and a conditional alias still needs the author's intent.
const term = 'S-Curve';
const exact = lookup(term);
assert.deepEqual(exact.families, []);
assert.equal(exact.aliases[0].mode, 'conditional');
assert.ok(exact.aliases[0].condition);
const explanation = explain(term);
assert.deepEqual(explanation.families, []);
assert.deepEqual(explanation.aliases, exact.aliases);
const advisory = search(term);
assert.equal(advisory.status, 'needs-context');
assert.deepEqual(advisory.results.find(row => row.explanation.term === term)?.explanation, explanation);

const found = search('Find a nearby store');
assert.equal(found.results[0].explanation.term, 'Location finder');
assert.equal(found.packageVersion, require('module-catalog/package.json').version);
assert.equal(found.catalogSha256, explain('Location finder').catalogSha256);
for (const args of [[], ['---'], ['label', '--role', 'owner'], ['label', '--limit', '0'],
  ['label', '--limit', 'abc'], ['label', '--job', 'test']]) {
  const error = run(['search', ...args], 1);
  assert.equal(error.stdout, '');
  assert.match(error.stderr, /^[^\n]+\n$/);
}
