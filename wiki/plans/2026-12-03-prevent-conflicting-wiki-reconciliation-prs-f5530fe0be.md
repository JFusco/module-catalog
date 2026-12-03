---
status: "implemented"
executed: true
evidence: [".github/workflows/wiki-sync.yml and JFusco/module-catalog#25"]
source_tool: "repository"
source: "/tmp/module-catalog-wiki-sync.P954l6/wiki-sync-plan.md"
topics: ["release-operations"]
digest: "f5530fe0beb17a708ae159c6efcbf7aac3b34de0f5c397d0c1db9e44b6aadf5f"
---

# Prevent conflicting wiki reconciliation PRs

1. Route merge events, manual replay and scheduled issue refresh through one serialized writer and one review branch.
2. Rebuild pending wiki content from the latest default branch, retain the oldest pending replay date, and use an explicit lease for branch updates.
3. Exercise burst merges, earlier replay retention and unchanged reruns, then run the repository checks and independent review.
