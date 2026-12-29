---
pr: 'https://github.com/jfusco/module-catalog/pull/77'
issue: 'https://github.com/jfusco/module-catalog/issues/105'
issues: ['https://github.com/jfusco/module-catalog/issues/105']
topics: []
plans: []
draft: github-reconciliation
---

# PR #77: chore(deps): bump @semantic-release/commit-analyzer to v14 [skip release]

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- chore(deps): bump @semantic-release/commit-analyzer to v14 [skip release]
- test(release): exercise v14 footers on Node 26
- fix(release): guard indented breaking footers

## Files

- `.github/workflows/quality.yml`
- `.github/workflows/release.yml`
- `package.json`
- `pnpm-lock.yaml`
- `scripts/check-release-commit.cjs`
- `scripts/check-release-commit.selftest.cjs`
- `test/release-classification.test.mjs`
