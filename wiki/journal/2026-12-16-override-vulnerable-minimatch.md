---
topics: []
plans: []
issue: 'https://github.com/jfusco/module-catalog/issues/52'
issues: ['https://github.com/jfusco/module-catalog/issues/52']
---
# Override vulnerable minimatch

## Why

Dependabot alert 3 (GHSA-c859-jr93-m5j4) flagged `minimatch@10.2.6`: `minimatch.escape()` output can match more or less than the literal input. Versions 7.4.0 through 11.0.7 are affected, and 11.0.8 is the first fixed version. The package arrives only through the `sigstore@4.1.1` devDependency, by two paths: `@sigstore/tuf` → `tuf-js@4` → `@tufjs/models@4.1.0` (`minimatch@^10.1.1`), and `make-fetch-happen@15` → `cacache@20.0.4` → `glob@13.0.7` (`minimatch@^10.2.2`). No 10.x release has the fix.

## What changed

`pnpm-workspace.yaml` now has the override `minimatch@>=7.4.0 <11.0.8: ^11.0.8`, so the lockfile resolves `minimatch@11.0.13`. It also has the override `glob@<14.0.6: ^14.0.6`, which resolves `glob@14.0.9`. The glob override is required because minimatch 11 replaces the `RegExp` items in `Minimatch.set` with `Matcher` objects. `glob@13` only handles strings, `RegExp` and `GLOBSTAR`, so it would silently stop matching under minimatch 11. `glob@14` declares `minimatch@^11.0.8`. The glob override is the same line as the one prepared for issue 51 (Dependabot alert 4, glob).

`@tufjs/models` only calls `minimatch(targetPart, patternPart)` per path portion in `DelegatedRole.isDelegatedPath`. The minimatch 11 removals (`makeRe`, `regexp`, `AST`, `matchOne`, `debug`) do not affect that call. A local smoke test confirmed delegated-path matching and the `cacache` `verify` and `rm.all` glob calls on the new versions. Upgrading to `sigstore@5` was not used because that chain requires Node `^24.15.0` and every workflow pins Node 24.14.0. The published package does not change, so the commit skips release.

## Files

- `pnpm-workspace.yaml`
- `pnpm-lock.yaml`

## Follow-ups

Remove both overrides when `sigstore` moves to 5.x with a Node pin that its dependency chain supports. If issue 51 merges first, keep its glob line and add only the minimatch line.
