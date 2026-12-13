import { test } from 'node:test';
import assert from 'node:assert/strict';
import catalog from '../catalog/modules.json' with { type: 'json' };
import { lookup } from '../lib/index.mjs';

test('definitions have stable identities, named families and explicit ownership', () => {
  const ids = new Set();
  const roles = new Set(['module', 'container', 'primitive', 'page-type', 'platform-utility']);
  const families = new Map();
  for (const entry of catalog.definitions) {
    assert.match(entry.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(!ids.has(entry.id), entry.id);
    ids.add(entry.id);
    assert.ok(roles.has(entry.role) && entry.term && entry.family && entry.purpose, entry.id);
    if (families.has(entry.familyId)) assert.equal(families.get(entry.familyId), entry.family);
    families.set(entry.familyId, entry.family);
  }
  for (const alias of catalog.aliases) {
    assert.ok(alias.alias && alias.condition && alias.families.length);
    assert.ok(['equivalent', 'conditional', 'composition', 'category'].includes(alias.mode));
  }
});

test('the r02 seed retains the source definitions and conditional aliases', () => {
  assert.equal(catalog.definitions.filter((row) => row.section !== 'Shared rendering families').length, 158);
  assert.equal(catalog.aliases.filter((row) => !row.sourceUrl).length, 41);
  assert.equal(catalog.definitions.find((row) => row.term === 'Stat card row').family, 'Statistics collection');
  assert.equal(catalog.aliases.find((row) => row.alias === 'S-Curve').mode, 'conditional');
});

test('researched module behaviors have distinct keys, a practical check and a primary reference', () => {
  for (const entry of catalog.definitions.filter((row) => row.sourceUrl)) {
    assert.equal(new URL(entry.sourceUrl).protocol, 'https:');
    assert.ok(entry.acceptance && entry.capabilities.length > 0);
    assert.deepEqual([...new Set(entry.capabilities)], entry.capabilities);
  }
  const locator = catalog.definitions.find((row) => row.id === 'location-finder');
  assert.deepEqual(locator.capabilities, ['location-query', 'location-results']);
  assert.ok(catalog.aliases.find((row) => row.alias === 'Store locator').families.includes(locator.family));
});

test('the public catalog matches its exported JSON Schema', async () => {
  const { default: Ajv } = await import('ajv/dist/2020.js');
  const { default: schema } = await import('../schemas/catalog.schema.json', { with: { type: 'json' } });
  const validate = new Ajv({ strict: true }).compile(schema);
  assert.ok(validate(catalog), JSON.stringify(validate.errors));
});

test('release notifications use the shared package event', async () => {
  const { releasePayload } = await import('../scripts/notify-pin-courier.cjs');
  const event = releasePayload({publisher: 'JFusco/module-catalog', name: 'module-catalog', version: '1.0.0', revision: 'fixture'});
  assert.equal(event.event_type, 'package-released');
  assert.equal(event.client_payload.package, 'module-catalog');
});

for (const [term, required] of [
  ['Filtered listing', ['filter-state', 'filtered-results']],
  ['Content card carousel', ['ordered-cards', 'card-traversal']],
  ['Image gallery', ['gallery-items', 'gallery-order']],
  ['Event listing card grid', ['event-identity', 'event-dates']],
  ['People listing', ['person-identity', 'person-details']],
  ['Utility navigation', ['navigation-labels', 'navigation-destinations']],
]) {
  test(`${term} inherits only its family's minimum requirements`, () => {
    const result = lookup(term);
    assert.equal(result.families.length, 1);
    assert.deepEqual(result.requiredCapabilities, required);
    const contract = catalog.definitions.find(row => row.family === result.families[0] && row.capabilities);
    assert.ok(contract?.acceptance && contract.sourceUrl);
  });
}

for (const [family, terms, keys] of [
  ['Testimonial carousel', ['QuoteCarousel'], ['testimonial-attribution', 'testimonial-traversal']],
  ['Search results', ['SearchResults', 'Search results module'], ['search-query-results', 'search-empty-state', 'search-failure-state']],
  ['Statistics collection', ['Stat card row', 'Stats highlights row', 'DetailStats', 'Stats cards container'],
    ['statistic-value-label', 'statistic-layout-integrity']],
]) {
  test(`${family} shares a single behavior contract across its names`, () => {
    const contracts = catalog.definitions.filter(row => row.family === family && row.capabilities);
    assert.equal(contracts.length, 1);
    assert.ok(contracts[0].sourceUrl && contracts[0].acceptance);
    for (const name of [family, ...terms]) {
      const match = lookup(name);
      assert.deepEqual(match.families, [family], name);
      assert.deepEqual(match.requiredCapabilities, keys, name);
    }
  });
}

test('a single item or result region does not inherit the enclosing module checks', () => {
  for (const term of ['Testimonial', 'Quote card', 'Stat card', 'Result card', 'Search listing']) {
    assert.deepEqual(lookup(term).requiredCapabilities, [], term);
  }
});

test('UI guidance and conditional or composite aliases do not grant ownership', () => {
  for (const term of ['Data table', 'Banner', 'Card listing', 'Breadcrumb and share', 'XML sitemap']) {
    assert.deepEqual(lookup(term).families, [], term);
    assert.deepEqual(lookup(term).requiredCapabilities, [], term);
  }
  assert.deepEqual(lookup('FAQAccordion').families, ['Accordion']);
  assert.deepEqual(lookup('CTAWrapper').families, ['CTA wrapper']);
});

test('comparison selection owns the changing set and leaves static matrices separate', () => {
  for (const term of ['ComparisonSelector', 'Comparison tray']) {
    const match = lookup(term);
    assert.deepEqual(match.families, ['Comparison selector']);
    assert.deepEqual(match.requiredCapabilities, [
      'comparison-selection', 'comparison-add-remove', 'comparison-duplicates', 'comparison-limits', 'comparison-handoff',
    ]);
  }
  assert.deepEqual(lookup('Comparison table').families, []);
  assert.deepEqual(lookup('Image comparison').families, ['Image comparison']);
});

test('native estimates require computation and recovery without changing embed requirements', () => {
  for (const term of ['Calculator', 'Estimator', 'Calculator / estimator']) {
    const match = lookup(term);
    assert.deepEqual(match.families, ['Calculator']);
    assert.deepEqual(match.requiredCapabilities, ['calculation-validation', 'calculation-execution', 'calculation-result']);
  }
  assert.deepEqual(lookup('Interactive embed').requiredCapabilities, []);
  assert.deepEqual(lookup('Embedded calculator').families, ['Interactive embed']);
  assert.deepEqual(lookup('Embedded calculator').requiredCapabilities, []);
});
