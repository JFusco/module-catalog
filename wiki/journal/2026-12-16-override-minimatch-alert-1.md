---
topics: []
plans: []
issue: 'https://github.com/jfusco/module-catalog/issues/54'
issues: ['https://github.com/jfusco/module-catalog/issues/54']
---

# Override transitive minimatch for GHSA-g3hv-75wg-m249

## Why

Dependabot alert 1 (GHSA-g3hv-75wg-m249, globParts amplification denial of service) covered minimatch `>=7.0.0 <11.0.1`. The lockfile resolved minimatch 10.2.6 through two development-only paths below `sigstore@4.1.1`:

- `@sigstore/tuf` > `tuf-js@4.1.0` > `@tufjs/models@4.1.0` (`minimatch ^10.1.1`)
- `make-fetch-happen@15` > `cacache@20.0.4` > `glob@13.0.7` (`minimatch ^10.2.2`)

No fixed version installs under those ranges. Upgrading `sigstore` to 5 moves the whole chain to minimatch 11, but sigstore 5 requires Node `^24.15.0`, above the repository's Node 24.14.0 pin.

## What changed

- `pnpm-workspace.yaml` overrides `minimatch@>=7.0.0 <11.0.1` to `^11.0.8` (resolves 11.0.13).
- The minimatch escape fix (JFusco/module-catalog#52, alert 3) merged first with `minimatch@>=7.4.0 <11.0.8: ^11.0.8`. That override is kept unchanged. This change adds only the alert 1 selector, which also covers 7.0.0 through 7.3.x. When several override selectors match one dependency range, pnpm picks between them by sort order. Both entries therefore target `^11.0.8`, so either choice yields a version fixed for both alerts.
- Today every installed minimatch parent range falls inside the alert 3 selector, so pnpm reports the alert 1 entry as matching no dependency. The entry stays so the 7.0.0 through 7.3.x part of the alert 1 range remains covered if a parent ever requests it.
- glob 13 accepts only string or `RegExp` pattern parts, and minimatch 11 returns `Matcher` objects. A minimatch-only override would make glob 13 silently stop matching wildcard segments. glob therefore has to stay on 14 (resolves 14.0.9, the line built for minimatch 11). The `glob@<14.0.6: ^14.0.6` override from the glob alert fix (JFusco/module-catalog#51) already does this, so this change keeps that override and does not add a second glob entry. cacache only calls the top-level `glob()` function, and glob 14 keeps that API.
- `@tufjs/models` calls only `minimatch(target, pattern)`, which minimatch 11 keeps.

## Evidence

- `pnpm why minimatch glob` reports one version of each: minimatch 11.0.13 and glob 14.0.9.
- `pnpm install --frozen-lockfile` and `pnpm run verify:ci` pass on Node 24.14.0.
