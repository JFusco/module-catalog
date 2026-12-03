import { test } from 'node:test';
import assert from 'node:assert/strict';
import catalog from '../catalog/modules.json' with { type: 'json' };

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
  assert.equal(catalog.definitions.filter((row) => !row.sourceUrl).length, 158);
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
