# Release operations

The release workflow has a manual notification mode for replaying an existing
publication. A replay matches the published GitHub tag and npm release commit
before requesting the Pin Courier token. The notification job carries read-only
repository permissions. The publishing job requires its own trigger and
permissions.

Use the [replay instructions](../../OPERATING.md#replay-a-release-notification)
for the workflow inputs and delivery checks.
