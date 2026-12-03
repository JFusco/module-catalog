---
status: "implemented"
executed: true
evidence: ["https://github.com/JFusco/module-catalog/issues/12", "test/published-release.test.mjs"]
source_tool: "codex"
source: "Module Catalog notification replay for issue #12"
topics: ["release-operations"]
digest: "126e9adfba9aaa50699855575a40340ce4501f1532af88d271b1d7d365eeb460"
---

# Replay existing Module Catalog releases

1. Route a tagged notification-only dispatch separately from normal releases.
2. Confirm the GitHub release, tag, package identity, and npm publication commit.
3. Reuse the release Pin Courier token and notifier after verification.
4. Record operating steps, test failure cases, and verify a replay on main.
