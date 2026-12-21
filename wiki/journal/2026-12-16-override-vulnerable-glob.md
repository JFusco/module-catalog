---
topics: []
plans: []
issue: 'https://github.com/jfusco/module-catalog/issues/51'
issues: ['https://github.com/jfusco/module-catalog/issues/51']
---
# Override vulnerable glob

## Why

Dependabot alert 4 (GHSA-c6wh-w8c3-cv3g) flagged `glob@13.0.7`. Versions up to 14.0.5 are affected, and 14.0.6 is the first fixed version. The package arrived only through the `sigstore@4.1.1` devDependency: `sigstore` → `@sigstore/sign` / `@sigstore/tuf` → `make-fetch-happen@15` → `cacache@20.0.4` → `glob@^13`. No 13.x release has the fix.

## What changed

`pnpm-workspace.yaml` now has the override `glob@<14.0.6: ^14.0.6`, so the lockfile resolves `glob@14.0.9`. The other option was upgrading to `sigstore@5`, which reaches `glob@14` through `cacache@21`. It was not used because that chain requires Node `^24.15.0` and every workflow pins Node 24.14.0. `cacache@20` only calls `glob(pattern, options)` for `verify` and `rm.all`. The breaking changes in glob 14 (walker return types, root-relative absolute `ignore`, removed `debug`) do not touch that call. The published package does not change, so the commit skips release.

## Files

- `pnpm-workspace.yaml`
- `pnpm-lock.yaml`

## Follow-ups

Remove the override when `sigstore` moves to 5.x with a Node pin that `cacache@21` supports. `pnpm audit` still reports separate `minimatch@10.2.6` advisories through `@tufjs/models`. Those are outside this change.
