#!/usr/bin/env node
import { catalog, lookup } from '../lib/index.mjs';
const [command, ...args] = process.argv.slice(2);
if (command === 'lookup' && args.length) console.log(JSON.stringify(lookup(args.join(' ')), null, 2));
else if (command === 'validate') {
  const { default: Ajv } = await import('ajv/dist/2020.js');
  const { default: schema } = await import('../schemas/catalog.schema.json', { with: { type: 'json' } });
  const validate = new Ajv({ strict: true }).compile(schema);
  if (!validate(catalog)) throw Error('Invalid catalog: ' + JSON.stringify(validate.errors));
  const ids = new Set();
  const roles = new Set(['module', 'container', 'primitive', 'page-type', 'platform-utility']);
  for (const row of catalog.definitions) {
    if (ids.has(row.id) || !roles.has(row.role) || !row.term || !row.familyId || !row.purpose) throw Error('Invalid definition ' + row.id);
    ids.add(row.id);
  }
  console.log(catalog.definitions.length + ' definitions and ' + catalog.aliases.length + ' alias rules');
} else { console.log('module-catalog lookup <term> | validate'); if (command && command !== '--help') process.exitCode = 1; }
