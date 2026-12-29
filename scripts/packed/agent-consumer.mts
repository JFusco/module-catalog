import { explain, type Explanation, type Reason, type Role } from 'module-catalog/agent';

const result: Explanation = explain('Store locator');
const version: 1 = result.responseVersion;
const reason: Reason = result.reasons[0];
const role: Role = result.definitions[0].role;
for (const alias of result.aliases) {
  if (alias.relatedCondition) alias.relatedCondition.condition.toLowerCase();
  // @ts-expect-error A reference link is optional.
  alias.sourceUrl.toUpperCase();
}
for (const family of result.families) {
  for (const check of family.checks) check.acceptance.toUpperCase();
}
// @ts-expect-error No approval or support status is inferred.
result.support;
// @ts-expect-error Names must be strings.
explain(42);
// @ts-expect-error A successful operation is not a reason.
const invalid: Reason = 'approved';

import { search, type SearchResponse } from 'module-catalog/agent';
const suggestions: SearchResponse = search('show an inline PDF', { limit: 2, role: 'module' });
const advisory: true = suggestions.advisory;
const original: Explanation = suggestions.results[0].explanation;
// @ts-expect-error No owner selection is implied.
suggestions.owner;
// @ts-expect-error Only actual vocabulary roles are accepted.
search('examples', { role: 'owner' });
// @ts-expect-error The limit is numeric.
search('examples', { limit: '2' });
