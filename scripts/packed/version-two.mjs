import assert from 'node:assert/strict';

// The only changes permitted relative to the integrity-pinned 1.2.2 archive.
export const additions = [
  ['Accordion', 'general-accordion', ['accordion-section-content'], 'accordion'],
  ['Tabs', 'tabbed-content', ['tab-panel-association'], 'tabs'],
  ['Breadcrumbs', 'breadcrumbs', ['breadcrumb-ancestor-order', 'breadcrumb-destinations'], 'breadcrumb'],
  ['Language selector', 'language-selector', ['language-choice-destination'], 'language-navigation'],
];

function originalDefinition(row) {
  const allowed = additions.find(([, id]) => id === row.id);
  if (!allowed) return row;
  const [family, , keys, component] = allowed;
  const { capabilities, acceptance, sourceUrl, ...original } = row;
  assert.equal(row.family, family);
  assert.deepEqual(capabilities, keys);
  assert.ok(acceptance.trim());
  assert.equal(sourceUrl, 'https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/wcm-components/' + component);
  return original;
}

export function originalCatalog(catalog) {
  for (const [family, id] of additions) {
    const suppliers = catalog.definitions.filter(row => row.family === family && row.capabilities);
    assert.deepEqual(suppliers.map(row => row.id), [id]);
  }
  return { ...catalog, definitions: catalog.definitions.map(originalDefinition) };
}

export function originalLookup(result) {
  const changed = additions.find(([family]) => result.families.includes(family));
  if (changed) {
    assert.deepEqual(result.families, [changed[0]]);
    assert.deepEqual(result.requiredCapabilities, changed[2]);
  }
  return {
    ...result,
    definitions: result.definitions.map(originalDefinition),
    requiredCapabilities: changed ? [] : result.requiredCapabilities,
  };
}
