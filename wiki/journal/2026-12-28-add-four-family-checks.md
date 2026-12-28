---
topics: [module-identities]
plans: [2026-12-28-add-four-minimum-rendering-contracts-04e6d114b3.md]
issue: 'https://github.com/JFusco/module-catalog/issues/95'
issues: ['https://github.com/JFusco/module-catalog/issues/95']
---

# Add checks to four existing families

[Issue 95](https://github.com/JFusco/module-catalog/issues/95) strengthens Accordion, Tabs, Breadcrumbs and Language selector. The [catalog](../../catalog/modules.json) now supplies checks for 21 of the original 105 direct families. Nine more labels inherit them, for 46 of 214 normalized names. The original 57 exclusions remain without candidates.

The [comparison](../../scripts/packed/version-two.mjs) verifies the four permitted contracts and checks all other data against 1.2.2. [Installed examples](../../scripts/verify-packed-consumer.mjs) exercise evidence handling. Stronger requirements can change consumer assessments, so they require a major version. Keep prior pins available and revalidate evidence for the new digest.
