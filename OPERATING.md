# Package development and releases

Use Node 24.14 or later and the pnpm version in package.json. Install with `corepack pnpm install --frozen-lockfile`. Open an issue and use an issue branch and the pull request template for the change. Add source-backed families or aliases to catalog/modules.json, retain stable IDs, and record any meaning or ownership changes. Run `pnpm verify:ci` before pushing.

The main-branch release workflow follows the sibling packages’ conventional commit rules. It builds release notes, verifies the npm tarball in a clean consumer, publishes with GitHub Actions OIDC, tags the release, and checks registry availability. Configure the npm trusted publisher for JFusco/module-catalog and release.yml with permission to publish. The wiki writer and shared Graphify refresh use BOT_TOKEN. Pin Courier uses the Renovate GitHub App installation and repository access. Credentials belong in the publishing account and GitHub settings.

The workflow verifies and packs the package on Node 24. The publish step
runs semantic-release on Node 26.13 or later. Running `pnpm release:dry`
locally also requires Node 26.13 or later.

## Dependency updates

The shared Pin Courier runner scans npm and GitHub Actions for version updates.
Dependabot alerts and security update pull requests are enabled. Both
Dependabot version-update pull request limits are zero.

Run a dedicated scan from the Pin Courier repository and check that the
`module-catalog / renovate` job completes successfully.

```sh
gh workflow run renovate.yml --repo JFusco/renovate-config --ref main \
  -f module_catalog_only=true
```

## Replay a release notification

Run the Release workflow on `main`, choose `notify`, and enter an existing
release tag. For example, to replay the `v1.0.0` notification from the CLI, run

```sh
gh workflow run release.yml --repo JFusco/module-catalog --ref main \
  -f mode=notify -f release_tag=v1.0.0
```

The replay verifies the published GitHub release and matches the tag's commit
to the npm publication. It then uses the workflow's Pin Courier App token to
send the original release metadata. The replay job has read-only repository
permissions and no publishing steps. Check the Release run for the replay
result and the Pin Courier consumer run for delivery. For a normal manual
release, choose `publish` and leave the tag blank.
