---
title: "Serialize wiki reconciliation"
date: 2026-12-03
topics: [release-operations]
issue: 'https://github.com/jfusco/module-catalog/issues/25'
issues: ['https://github.com/jfusco/module-catalog/issues/25']
---

# Serialize wiki reconciliation

Six separate reconciliation PRs needed their generated wiki files rebuilt in
merge order. Merge events, replay, and the weekly issue refresh now queue for
one writer and update the same review branch. Each run starts from the default
branch and retains the oldest pending replay date.

Tracking issue: https://github.com/JFusco/module-catalog/issues/25
