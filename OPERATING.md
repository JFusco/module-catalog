# Package development and releases

Use Node 24.14 or later and the pnpm version in package.json. Install with `corepack pnpm install --frozen-lockfile`. Open an issue and use an issue branch and the pull request template for the change. Add source-backed families or aliases to catalog/modules.json, retain stable IDs, and record any meaning or ownership changes. Run `pnpm verify:ci` before pushing.

The main-branch release workflow follows the sibling packages’ conventional commit rules. It builds release notes, verifies the npm tarball in a clean consumer, publishes with GitHub Actions OIDC, tags the release, and checks registry availability. Configure the npm trusted publisher for JFusco/module-catalog and release.yml with permission to publish. The wiki writer and shared Graphify refresh use BOT_TOKEN. Pin Courier uses the Renovate GitHub App installation and repository access. Credentials belong in the publishing account and GitHub settings.

Dependabot checks npm and GitHub Actions weekly while the repository awaits enrollment in the shared Renovate runner. Once its installation and first scheduled run are verified, set both Dependabot pull request limits to zero to match the other packages.
