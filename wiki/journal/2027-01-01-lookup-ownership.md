---
topics: [module-identities]
plans: [2027-01-01-keep-conditional-aliases-consistent-across-consumers-87833c1959.md]
issue: 'https://github.com/jfusco/module-catalog/issues/126'
issues: ['https://github.com/jfusco/module-catalog/issues/126']
---

# Keep conditional aliases consistent across consumers

[Issue #126](https://github.com/JFusco/module-catalog/issues/126) records the reason for this change.

One [root agreement](../../AGENTS.md) covers the lookup path. The catalog owns the alias condition. Exact lookup and agent explanations keep S-Curve unresolved until the author distinguishes a single band from a sequence. Advisory search asks for context. The [packed consumer](../../scripts/packed/agent-consumer.mjs) checks that the condition survives all three paths without imposing a search rank.

## Evidence

See scripts/packed/agent-consumer.mjs and test/instructions.test.mjs. The [decision](../topics/module-identities.md) and [executed plan](../plans/2027-01-01-keep-conditional-aliases-consistent-across-consumers-87833c1959.md) describe the boundaries.
