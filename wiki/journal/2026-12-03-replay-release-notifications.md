---
topics: [release-operations]
plans: [2026-12-03-replay-existing-module-catalog-releases-126e9adfba.md]
issue: 'https://github.com/JFusco/module-catalog/issues/12'
issues: ['https://github.com/JFusco/module-catalog/issues/12']
---

# Replay an existing release notification

The initial release published the package before the Pin Courier credentials were
available. A notification-only Actions run later verified that the release
workflow can mint the App token and trigger a Migrator scan.

The Release workflow now accepts a manual `notify` mode with an existing tag.
It verifies the GitHub release, tagged package identity and the npm publication's
Git revision before requesting the App token. The notifier reads the package
metadata from that verified revision and sends the existing release event.
Publishing permissions belong to the separate release job.

The resolver tests cover valid releases, invalid tags, draft or mismatched
releases, package identity and publication drift. See the
[operator instructions](../../OPERATING.md#replay-a-release-notification) for
the replay command.
