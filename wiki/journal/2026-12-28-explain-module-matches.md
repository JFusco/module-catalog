---
topics: [module-identities]
plans: [2026-12-28-explain-module-matches-with-their-checks-49b6149943.md]
issue: 'https://github.com/JFusco/module-catalog/issues/88'
issues: ['https://github.com/JFusco/module-catalog/issues/88']
---

# Explain inherited rendering checks

Twenty of 37 names with capabilities required another lookup to find the practical test. The [explanation](../../lib/agent.mjs) now supplies those checks with the original conditions. [Regression tests](../../test/agent.test.mjs) cover 214 labels and protect the 57 exclusions. [Packed fixtures](../../scripts/verify-packed-consumer.mjs) exercise the opt-in interface alongside the existing API. A separate [release test](../../test/release-classification.test.mjs) checks complete messages before publication.
