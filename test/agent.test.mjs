import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import Ajv from 'ajv/dist/2020.js';
import { catalog, lookup, normalizeName } from 'module-catalog';
import manifest from 'module-catalog/package.json' with { type: 'json' };
import { explain } from 'module-catalog/agent';
import schema from 'module-catalog/explain.schema.json' with { type: 'json' };

import { originalCatalog, originalLookup } from '../scripts/packed/version-two.mjs';

const digest = data => createHash('sha256').update(data).digest('hex');
const validate = new Ajv({ strict: true }).compile(schema);
const labels = [...new Set([...catalog.definitions.map(d => d.term), ...catalog.aliases.map(a => a.alias)].map(normalizeName))];

test('only four reviewed contracts differ from 1.2.2 data and ordered responses', () => {
  // Generated from the verified registry archive, independent of the current implementation.
  assert.equal(digest(JSON.stringify(originalCatalog(catalog), null, 2) + '\n'),
    '852bd1b722527983dbb8681ccf0e77a361cb13e2507ddf0dbe9e683a823955b1');
  assert.equal(digest(readFileSync(new URL('../schemas/catalog.schema.json', import.meta.url))),
    '24b614ddd1a4327a0b030b2c6ec599c006ad081d3b01b5aa8ac4f16fb3c599f6');
  const terms = [...catalog.definitions.flatMap(d => [d.term, d.id, d.family]),
    ...catalog.aliases.map(a => a.alias), 'FAQAccordion', 'CTAWrapper', 'No such module', ''];
  assert.equal(digest(JSON.stringify(terms.map(term => [normalizeName(term), originalLookup(lookup(term))]))),
    '9dface492d22434e2a8d00ca4f7eca91bd94e945e321477891aa67f7e22ea996');
});

test('each candidate inherits all and only its own evidence without adding owners', () => {
  let excluded = 0, checked = 0, inherited = 0;
  for (const term of labels) {
    const before = lookup(term);
    const answer = explain(term);
    assert.ok(validate(answer), JSON.stringify(validate.errors));
    assert.deepEqual(answer.families.map(f => f.family), before.families, term);
    assert.deepEqual(answer.definitions.map(d => d.id), before.definitions.map(d => d.id), term);
    assert.deepEqual(answer.aliases.map(({ relatedCondition, ...alias }) => alias), before.aliases);
    if (!before.families.length) excluded++;
    if (before.requiredCapabilities.length) {
      checked++;
      if (!before.definitions.some(row => row.acceptance)) inherited++;
      assert.deepEqual(answer.families.flatMap(f => f.checks.flatMap(c => c.capabilities)), before.requiredCapabilities);
    }
    for (const { family, familyId, checks } of answer.families) {
      const rows = catalog.definitions.filter(row => row.family === family);
      assert.ok(rows.length && rows.every(row => row.familyId === familyId));
      assert.deepEqual(checks, rows.filter(row => row.capabilities).map(row => ({
        definitionId: row.id, capabilities: row.capabilities, acceptance: row.acceptance, sourceUrl: row.sourceUrl,
      })));
    }
  }
  assert.deepEqual([labels.length, excluded, checked, inherited], [214, 57, 46, 25]);
});

test('sibling and alias evidence carries its own provenance without mutable references', () => {
  const answer = explain('Store locator');
  assert.equal(answer.packageVersion, manifest.version);
  assert.equal(answer.catalogSha256, digest(readFileSync(new URL('../catalog/modules.json', import.meta.url))));
  assert.equal(answer.families[0].checks[0].definitionId, 'location-finder');
  assert.equal(explain('Utility navigation').families[0].checks[0].definitionId, 'primary-navigation');
  answer.families[0].checks[0].capabilities.pop();
  answer.aliases[0].families.pop();
  assert.deepEqual(lookup('Store locator').requiredCapabilities, ['location-query', 'location-results']);
  const embed = explain('Embedded calculator');
  assert.match(embed.aliases[0].sourceUrl, /desmos/);
  assert.deepEqual(embed.reasons, ['candidate-without-checks']);
  assert.deepEqual(embed.families[0].checks, []);
  assert.equal(explain('Estimator').aliases[0].condition, lookup('Estimator').aliases[0].condition);
  const box = explain('Callout box').aliases[0];
  assert.equal(box.condition, 'As Summary box.');
  assert.deepEqual(box.relatedCondition, { alias: 'Summary box', condition: lookup('Summary box').aliases[0].condition });
});

test('reasons preserve roles, conflicting evidence, references and valid misses', () => {
  for (const [name, reason] of [
    ['Card listing', 'context-required'], ['Banner', 'context-required'], ['Breadcrumb and share', 'composition'],
    ['Globals', 'category'], ['Data table', 'reference-only'], ['XML sitemap', 'excluded-role'],
    ['Result card', 'excluded-role'], ['Contact card', 'candidate-without-checks'], ['No such module', 'unknown'],
  ]) assert.deepEqual(explain(name).reasons, [reason], name);
  assert.equal(explain('Callout').families[0].family, 'Content callout');
  assert.equal(explain('FAQAccordion').normalized, 'faq accordion');
  assert.equal(explain('CTAWrapper').term, 'CTAWrapper');
  for (const name of ['S-Curve', 'Related insights carousel', 'Detail table of contents']) {
    assert.ok(explain(name).aliases.length && explain(name).definitions.length, name);
  }
  assert.deepEqual(explain('Modal').reasons, ['candidate-without-checks', 'excluded-role']);
  const references = catalog.aliases.filter(a => a.mode === 'equivalent' && !lookup(a.alias).families.length);
  assert.equal(references.length, 6);
  for (const a of references) assert.ok(explain(a.alias).reasons.includes('reference-only'));
  for (const invalid of [null, undefined, {}, 7, '', '  ', '___']) assert.throws(() => explain(invalid), TypeError);
});

test('a local explanation never calls the network or waits to retry', t => {
  for (const name of ['fetch', 'setTimeout']) t.mock.method(globalThis, name, () => assert.fail(name));
  assert.deepEqual(explain('Store locator'), explain('Store locator'));
  assert.deepEqual(explain('Unheard of'), explain('Unheard of'));
  assert.throws(() => explain(null));
});
