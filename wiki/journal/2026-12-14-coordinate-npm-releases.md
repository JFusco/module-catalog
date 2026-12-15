---
topics: [release-operations]
plans: [2026-12-14-coordinate-npm-releases-with-automated-merges-39b8054f71.md]
issue: 'https://github.com/JFusco/module-catalog/issues/45'
---
# Coordinate npm releases with automated merges

An automated merge can move main while semantic-release is preparing a commit. The release job now shares a queue with Graphify merges. The checks these mergers wait for run outside the queue. Human merges and other external writes still require a final revision check.

The release scripts verify the previous publication before authorizing a new one. An interrupted push keeps its original failure. The release report records publication separately from notification. Disposable Git and provider fixtures exercise competing pushes, missing tags, replay and an invalid package digest. The next authorized release supplies live evidence.

See the [release procedure](../topics/release-operations.md) and [implementation plan](../plans/2026-12-14-coordinate-npm-releases-with-automated-merges-39b8054f71.md).
