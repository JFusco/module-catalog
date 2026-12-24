---
title: "Merge checked wiki maintenance updates"
date: 2026-12-24
topics: [release-operations]
plans: [2026-12-24-merge-checked-aggregate-wiki-updates-11df431bfa.md]
issue: 'https://github.com/jfusco/module-catalog/issues/70'
issues: ['https://github.com/jfusco/module-catalog/issues/70']
---

# Merge checked wiki maintenance updates

PR #67 needed a manual merge after a successful lint run superseded a
cancelled run. The existing aggregate writer keeps its replay window.
A separate workflow verifies its proposal and merges the checked head
through the shared release queue. The cases in `test/wiki-merge.test.mjs`
cover a successful rerun, failed checks, changed ownership and stale heads.
