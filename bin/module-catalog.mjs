#!/usr/bin/env node
import { catalog, lookup } from '../lib/index.mjs';
const [command, ...args] = process.argv.slice(2);
if (command === 'lookup' && args.length) console.log(JSON.stringify(lookup(args.join(' ')), null, 2));
else if (command === 'explain') {
  try {
    const { explain } = await import('../lib/agent.mjs');
    console.log(JSON.stringify(explain(args.join(' '))));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
} else if (command === 'search') {
  try {
    const { parseArgs } = await import('node:util');
    const { positionals, values } = parseArgs({
      args, allowPositionals: true, options: { role: { type: 'string' }, limit: { type: 'string' } },
    });
    if (values.limit !== undefined) {
      if (!/^[1-9][0-9]*$/.test(values.limit)) throw new TypeError('Expected an integer limit from 1 to 20');
      values.limit = Number(values.limit);
    }
    const { search } = await import('../lib/agent.mjs');
    console.log(JSON.stringify(search(positionals.join(' '), values)));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
} else if (command === '--help') {
  console.log('module-catalog lookup <term> | explain <term> | search <description> [--role ROLE] [--limit N] | validate');
} else if (command === 'validate') {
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
