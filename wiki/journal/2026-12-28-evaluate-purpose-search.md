---
topics: [module-identities]
plans: [2026-12-28-evaluate-search-by-purpose-327a93cbe0.md]
issue: 'https://github.com/jfusco/module-catalog/issues/93'
issues: ['https://github.com/jfusco/module-catalog/issues/93']
---

# Withhold search by purpose

The [evaluation](https://github.com/JFusco/module-catalog/issues/93) compared a packed prototype with exact lookup and reading the catalog. For each description, an expected family had to appear in an explanation of one of the first three suggestions. The prototype retrieved 5 of 20 answerable cases. Exact lookup retrieved none. The minimum was 16. For example, the prototype found PDF viewer for an inline annual report but missed Image comparison for a draggable before-and-after view.

The same catalog was available as a fallback for the decision exercise. A correct answer after reading it cannot count as a search hit. The failed retrieval threshold rules out publication. The [existing agent export](../../lib/agent.mjs), CLI, data and resolver behavior remain unchanged. Keep the prototype and evaluation records outside the shipped package.
