import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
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
