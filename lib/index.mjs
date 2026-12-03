import catalog from '../catalog/modules.json' with { type: 'json' };

export { catalog };
export function normalizeName(value) {
  return value.replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2').replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[-_\s]+/g, ' ').trim().toLowerCase();
}
export function lookup(term) {
  const key = normalizeName(term);
  const definitions = catalog.definitions.filter((row) => [row.term, row.family, row.id].some((name) => normalizeName(name) === key));
  const aliases = catalog.aliases.filter((row) => normalizeName(row.alias) === key);
  const families = new Set(definitions.filter((row) => row.role === 'module' && row.decision !== 'context-required').map((row) => row.family));
  for (const alias of aliases.filter((row) => row.mode === 'equivalent')) {
    for (const family of alias.families) {
      if (catalog.definitions.some((row) => row.role === 'module' && row.family === family)) families.add(family);
    }
  }
  const targets = catalog.definitions.filter((row) => families.has(row.family));
  return { term, definitions, aliases, families: [...families], requiredCapabilities: [...new Set(targets.flatMap((row) => row.capabilities ?? []))] };
}
