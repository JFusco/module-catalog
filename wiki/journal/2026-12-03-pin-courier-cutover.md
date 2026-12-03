---
topics: [release-operations]
plans: [2026-12-03-move-version-updates-to-pin-courier-97f04e3b22.md]
issue: 'https://github.com/jfusco/module-catalog/issues/22'
issues: ['https://github.com/jfusco/module-catalog/issues/22']
---

# Move version updates to Pin Courier

The existing Pin Courier App installation now includes this repository. The
first successful scan used a repository-scoped token and extracted 13 npm
dependencies and 44 GitHub Actions dependencies. [Pin Courier run](https://github.com/JFusco/renovate-config/actions/runs/47175788453)

After the scan, Dependabot alerts and security update pull requests were
enabled. Both Dependabot version-update pull request limits are zero to avoid
duplicate version PRs. See the [operator instructions](../../OPERATING.md#dependency-updates)
for the dedicated scan command.
