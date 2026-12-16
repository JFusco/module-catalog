---
topics: []
plans: []
---

# Override transitive minimatch for GHSA-g3hv-75wg-m249

## Why

Dependabot alert 1 (GHSA-g3hv-75wg-m249, globParts amplification denial of service) covered minimatch `>=7.0.0 <11.0.1`. The lockfile resolved minimatch 10.2.6 through two development-only paths below `sigstore@4.1.1`:

- `@sigstore/tuf` > `tuf-js@4.1.0` > `@tufjs/models@4.1.0` (`minimatch ^10.2.1`)
- `make-fetch-happen@15` > `cacache@20.0.4` > `glob@13.0.7` (`minimatch ^10.2.2`)

No fixed version installs under those ranges. Upgrading `sigstore` to 5 moves the whole chain to minimatch 11, but sigstore 5 requires Node `^24.15.0`, above the repository's Node 24.14.0 pin.

## What changed

- `pnpm-workspace.yaml` overrides `minimatch@>=7.0.0 <11.0.1` to `^11.0.1` (resolves 11.0.13).
- glob 13 accepts only string or `RegExp` pattern parts, and minimatch 11 returns `Matcher` objects. A minimatch-only override would make glob 13 silently stop matching wildcard segments. glob therefore has to stay on 14 (resolves 14.0.9, the line built for minimatch 11). The `glob@<14.0.6: ^14.0.6` override from the glob alert fix (JFusco/module-catalog#51) already does this, so this change keeps that override and does not add a second glob entry. cacache only calls the top-level `glob()` function, and glob 14 keeps that API.
- `@tufjs/models` calls only `minimatch(target, pattern)`, which minimatch 11 keeps.

## Evidence

- `pnpm why minimatch glob` reports one version of each: minimatch 11.0.13 and glob 14.0.9.
- `pnpm install --frozen-lockfile` and `pnpm run verify:ci` pass on Node 24.14.0.
