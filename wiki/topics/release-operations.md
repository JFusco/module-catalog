# Release operations

The release workflow has a manual notification mode for replaying an existing
publication. A replay matches the published GitHub tag and npm release commit
before requesting the Pin Courier token. The notification job carries read-only
repository permissions. The publishing job requires its own trigger and
permissions.

Use the [replay instructions](../../OPERATING.md#replay-a-release-notification)
for the workflow inputs and delivery checks.

## Wiki reconciliation

Merge-triggered, manual, and scheduled wiki updates share one review PR. The
writer rebuilds the generated graph from the default branch and reconciles
pending journals together so proposals do not conflict over shared output.
See [wiki mechanics](../MECHANICS.md) for replay and recovery behavior.

## Dependency updates

Pin Courier runs npm and GitHub Actions version scans for this repository.
Dependabot alerts and security update pull requests are enabled, with both
version-update pull request limits set to zero. The [operator instructions](../../OPERATING.md#dependency-updates)
give the dedicated scan command and the job to verify.
