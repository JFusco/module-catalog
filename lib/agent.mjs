import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { catalog, lookup, normalizeName } from './index.mjs';
import { discover } from './search.mjs';
import manifest from '../package.json' with { type: 'json' };

const bytes = readFileSync(new URL('../catalog/modules.json', import.meta.url));
const provenance = {
  responseVersion: 1,
  packageVersion: manifest.version,
  catalogSha256: createHash('sha256').update(bytes).digest('hex'),
};

// This is an explicit editorial cross-reference. Never interpret alias prose as code.
function describeAlias(alias) {
  const result = structuredClone(alias);
  if (alias.alias === 'Callout box') {
    const { alias: name, condition } = catalog.aliases.find(row => row.alias === 'Summary box');
    result.relatedCondition = { alias: name, condition };
  }
  return result;
}

function describeFamily(family) {
  const members = catalog.definitions.filter(row => row.family === family);
  const checks = members.filter(row => row.capabilities).map(row => ({
    definitionId: row.id,
    capabilities: [...row.capabilities],
    acceptance: row.acceptance,
    sourceUrl: row.sourceUrl,
  }));
  return { family, familyId: members[0].familyId, checks };
}

// Return all applicable reasons. An alias and a definition can share a label.
function reasonsFor(definitions, aliases, families) {
  const reasons = new Set();
  for (const family of families) reasons.add(family.checks.length ? 'candidate-with-checks' : 'candidate-without-checks');
  for (const row of definitions) {
    if (row.decision === 'context-required') reasons.add('context-required');
    if (row.role !== 'module') reasons.add('excluded-role');
  }
  for (const alias of aliases) {
    if (alias.mode === 'conditional') reasons.add('context-required');
    else if (alias.mode !== 'equivalent') reasons.add(alias.mode);
    else if (!alias.families.some(name => families.some(row => row.family === name))) reasons.add('reference-only');
  }
  return reasons.size ? [...reasons] : ['unknown'];
}

export function explain(term) {
  if (typeof term !== 'string' || !normalizeName(term)) throw new TypeError('Expected a non-empty module name');
  const match = lookup(term);
  const definitions = match.definitions.map(({ id, term, family, familyId, role, decision, pattern, purpose }) =>
    ({ id, term, family, familyId, role, decision, pattern, purpose }));
  const aliases = match.aliases.map(describeAlias);
  const families = match.families.map(describeFamily);
  return {
    ...provenance, term, normalized: normalizeName(term),
    reasons: reasonsFor(definitions, aliases, families),
    definitions, aliases, families,
  };
}

export function search(query, options = {}) {
  return discover(query, options, explain);
}
