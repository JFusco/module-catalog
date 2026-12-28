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
