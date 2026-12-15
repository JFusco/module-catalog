---
status: "implemented"
executed: true
evidence: ["scripts/release/coordinate.cjs and scripts/release/contract-v1.mjs"]
source_tool: "codex"
source: "JFusco/module-catalog/issues/45"
topics: ["release-operations"]
digest: "39b8054f710f316d4faa923ac39757635e37a5f48b226b30e78e0af439829513"
---

# Coordinate npm releases with automated merges

1. Serialize release and Graphify merges while leaving required checks independent.
2. Verify the tested revision, previous release and package identity before semantic-release.
3. Check the release commit, Git tag, GitHub Release, registry integrity and signed provenance before notification.
4. Rehearse competing pushes and partial failures in disposable Git repositories. Verify the next authorized production release separately.
