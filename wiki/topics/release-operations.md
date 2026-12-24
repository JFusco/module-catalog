# Release operations

The release workflow has a manual notification mode for replaying an existing
publication. A replay matches the published GitHub tag and npm release commit
before requesting the Pin Courier token. The notification job carries read-only
repository permissions. The publishing job requires its own trigger and
permissions.

Use the [replay instructions](../../OPERATING.md#replay-a-release-notification)
for the workflow inputs and delivery checks.

## Wiki reconciliation

Merge events, manual replays and the weekly schedule share one wiki review
PR. The single writer reconciles pending journal entries and issue links.
The wiki merger shares the `npm-main-writers` queue with releases and
Graphify. It verifies the current maintenance commit, its release marker
and all three required workflows before merging.
See [wiki mechanics](../MECHANICS.md) for replay and recovery behavior.

## Dependency updates

Pin Courier runs npm and GitHub Actions version scans for this repository.
Dependabot alerts and security update pull requests are enabled, with both
version-update pull request limits set to zero. The [operator instructions](../../OPERATING.md#dependency-updates)
give the dedicated scan command and the job to verify.

When an alert has no fixed version under the current ranges, use the smallest
fix that works: update the parent, or add a pnpm override that covers the
vulnerable range. `pnpm-workspace.yaml` overrides `glob@<14.0.6` to `^14.0.6`
for `cacache@20` under `sigstore@4`, which resolves Dependabot alerts 2 and 4.
`sigstore@5` would require Node above the supported 24.14.0. Remove the override once the parent no longer
installs a vulnerable glob, together with the minimatch override that relies on glob 14. See the [override record](../journal/2026-12-16-override-glob-alert-2.md).

## Coordinating npm publication

The [release workflow](../../.github/workflows/release.yml) uses trusted publishing for `module-catalog` from main. Its `npm-main-writers` queue also covers Graphify merges. The queue is bounded, so check canceled runs and confirm that a later successful run covers each eligible commit. Push and manual publication both require the current main revision.

Read the `npm-release-v1` record in the job log. For a missing record, partial publication or uncovered revision, the maintainer checks the run and rereads main, the version tag, GitHub Release, npm metadata, tarball and provenance within 15 minutes. Confirm the tag and npm commit agree and that the signed run covers the intended changes. Leave publication paused if evidence conflicts. Do not force a push, move a tag or request a speculative version. If publication succeeded and the Renovate dispatch failed, verify delivery before using the existing notification replay mode.

To roll back, pause automatic merges, let in-flight operations settle and reconcile their effects before reverting the coordination change. Keep published releases intact. See the [implementation record](../journal/2026-12-14-coordinate-npm-releases.md).

When main advances before publication, a stale job may return `waiting` only after identifying one pending Release for the new commit and rereading its identity. The job relinquishes its queue slot immediately. Follow the recorded run within 15 minutes and verify the package or analyzer decision. A cancellation or missing successor reopens the original release obligation.

npm can expose a package before its signed attestation reaches every registry reader. During post-publication verification, an HTTP 404 for that exact attestation now triggers bounded reads. Checks pause for 5, 10 and 20 seconds and then at most 30 seconds until the ten-minute deadline. Other errors keep their existing handling. A timeout records the observed commit, version and missing URL. Verify the original signature and digest before any notification recovery. Never republish to recover a missing proof. See the [implementation record](../journal/2026-12-14-wait-for-npm-provenance.md).

## Shared code map

GitHub publishes the six shared Graphify files through a checked pull request.
Keep local previews isolated so ordinary Git operations leave the map clean.
See the [Graphify skill](../../.agents/skills/graphify/SKILL.md) and the
[publishing decision](../journal/2026-12-24-graphify-publishing.md).
