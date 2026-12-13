---
topics: [module-identities]
plans: [2026-12-13-verify-behavior-across-existing-module-families-418a787c56.md]
issue: 'https://github.com/JFusco/module-catalog/issues/33'
issues: ['https://github.com/JFusco/module-catalog/issues/33']
---

# Family behavior in lookup

Added minimum checks for listings of results, events and people, card carousels,
image galleries and navigation. A sibling term or merged name should return
the same checks. The lookup tests cover both routes and confirm that a
conditional label or a UI reference alone gives no rendering requirements.
The original seed count uses the section boundary because existing rows now
carry references too.
