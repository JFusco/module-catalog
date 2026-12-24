---
status: "implemented"
executed: true
evidence: ["scripts/wiki/merge-wiki-sync.cjs", "test/wiki-merge.test.mjs"]
source_tool: "repository"
source: "https://github.com/JFusco/module-catalog/issues/70"
topics: ["release-operations"]
digest: "11df431bfae8fddb65195f36f2944b7d75f9d665702200a3cdbe7d1e8adedc3e"
---

# Merge checked aggregate wiki updates

Preserve the single maintenance writer, its replay history and release marker.
Verify the exact writer identity, commit, changed paths and current checks
in a default-branch workflow. Serialize the merge with other main writers.
Check the accepted and refused cases before live delivery.
