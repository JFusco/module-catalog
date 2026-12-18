---
topics: [release-operations]
plans: []
issue: 'https://github.com/jfusco/module-catalog/issues/53'
issues: ['https://github.com/jfusco/module-catalog/issues/53']
---
# Override glob for Dependabot alert 2

## Why

Dependabot alert 2 ([GHSA-qxr8-q827-836c](https://github.com/advisories/GHSA-qxr8-q827-836c), medium) reports that `glob` `>=13.0.5 <=14.0.5` applies no `braceExpandMax` limit to `ignore` patterns. The first fixed version is 14.0.6. The lockfile held `glob@13.0.7`. Its only consumer is `cacache@20.0.4`, a development dependency that arrives through `sigstore@4.1.1`, `@sigstore/sign@4.1.1` or `tuf-js@4.1.0`, and `make-fetch-happen@15.0.6`. `cacache@20` requires `glob ^13.0.0`, so no fixed version installs under the existing ranges. Dependabot therefore opened no pull request.

## What changed

`pnpm-workspace.yaml` overrides glob to `^14.0.6`, which resolves `glob@14.0.9`. This branch first added an override scoped to `glob@>=13.0.5 <14.0.6`. While it was in review, the [alert 4 fix](2026-12-16-override-vulnerable-glob.md) landed on main with the broader `glob@<14.0.6` override, which also covers the alert 2 range. The forward merge keeps that single override instead of two overlapping keys. Updating the parent instead would mean moving to `sigstore@5`. That version requires Node `^22.22.2 || ^24.15.0 || >=26.0.0`, while this repository supports Node 24.14.0. `cacache@21.0.2` declares `glob ^14.0.3` and calls glob the same way, so `cacache@20` with glob 14 is a known-compatible pairing.

## Evidence

- `pnpm why glob` reports only `glob@14.0.9`, under `cacache@20.0.4`.
- `pnpm audit` reports no glob advisory.
- The `cacache` `put`, `verify` and `rm.all` paths that call glob work with glob 14.0.9.
- `pnpm install --frozen-lockfile` and `pnpm run verify:ci` pass.

## Removal

Remove the override after `sigstore` moves to a release that no longer installs a vulnerable glob, for example once the supported Node baseline allows `sigstore@5`. The [minimatch override](2026-12-16-override-vulnerable-minimatch.md) also depends on it, because `glob@13` does not work with minimatch 11, so remove both together. Confirm with `pnpm why glob` after removing it. See [dependency updates](../topics/release-operations.md#dependency-updates).

## Follow-ups

When this branch was prepared, `pnpm audit` also reported two moderate `minimatch@10.2.6` advisories through `@tufjs/models`. They were outside this change and were handled separately by the [minimatch override](2026-12-16-override-vulnerable-minimatch.md) for issue 52, which main now carries.
