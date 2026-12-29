# Graph Report - module-catalog  (2026-12-29)

## Corpus Check
- 52 files · ~24,482 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 458 nodes · 1065 edges · 15 communities
- Extraction: 85% EXTRACTED · 15% INFERRED · 0% AMBIGUOUS · INFERRED: 163 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0cfc4d76`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- contract-v1.mjs
- Wiki Graph Builder
- common.cjs
- search.mjs
- Plan Candidate Auditing
- plans.cjs
- audit-plan-candidates.cjs
- reconcile-merges.cjs
- routing.cjs
- Merge Reconciliation and Packaging
- semantic-release-notes.cjs
- check-release-commit.cjs
- validate_pr_body.cjs
- retired-links.cjs
- agent.d.mts

## God Nodes (most connected - your core abstractions)
1. `reconcile()` - 23 edges
2. `repoRoot()` - 22 edges
3. `collect()` - 20 edges
4. `git()` - 17 edges
5. `slash()` - 16 edges
6. `discover()` - 15 edges
7. `discover()` - 14 edges
8. `walk()` - 14 edges
9. `validateArchiveInput()` - 13 edges
10. `classify()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `discover()` --indirect_call--> `missing()`  [INFERRED]
  lib/search.mjs → scripts/release/attestation-contract.mjs
- `verifyBase()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → scripts/graphify/map-files.cjs
- `refreshNeeded()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify/refresh.cjs → scripts/graphify/map-files.cjs
- `isRefreshPR()` --calls--> `mapOnly()`  [EXTRACTED]
  scripts/graphify/refresh-pr.cjs → scripts/graphify/map-files.cjs
- `main()` --indirect_call--> `verifyPublication()`  [INFERRED]
  scripts/release/coordinate.cjs → scripts/release/publication.cjs

## Import Cycles
- None detected.

## Communities (15 total, 0 thin omitted)

### Community 0 - "contract-v1.mjs"
Cohesion: 0.07
Nodes (33): run(), missing(), commit, source, admit(), checkRange(), confirm(), descendant() (+25 more)

### Community 1 - "Wiki Graph Builder"
Cohesion: 0.06
Nodes (31): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+23 more)

### Community 2 - "common.cjs"
Cohesion: 0.09
Nodes (53): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+45 more)

### Community 3 - "search.mjs"
Cohesion: 0.07
Nodes (35): [command, ...args], bytes, describeAlias(), describeFamily(), explain(), provenance, reasonsFor(), search() (+27 more)

### Community 4 - "Plan Candidate Auditing"
Cohesion: 0.11
Nodes (41): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+33 more)

### Community 5 - "plans.cjs"
Cohesion: 0.16
Nodes (21): remoteSlug(), substantive(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover() (+13 more)

### Community 6 - "audit-plan-candidates.cjs"
Cohesion: 0.10
Nodes (43): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+35 more)

### Community 7 - "reconcile-merges.cjs"
Cohesion: 0.12
Nodes (24): { execFileSync }, mergeGh(), repositoryRead(), bot(), eligible(), gate(), journal(), mergeWikiSync() (+16 more)

### Community 8 - "routing.cjs"
Cohesion: 0.15
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 9 - "Merge Reconciliation and Packaging"
Cohesion: 0.17
Nodes (7): additions, originalCatalog(), originalDefinition(), originalLookup(), malformedCatalogError(), root, runCli()

### Community 10 - "semantic-release-notes.cjs"
Cohesion: 0.25
Nodes (9): filterReleaseCommits(), analyzeCommits(), classify(), clean(), compareText(), generateNotes(), GROUPS, plural() (+1 more)

### Community 11 - "check-release-commit.cjs"
Cohesion: 0.47
Nodes (5): git(), readReleaseCommits(), { spawnSync }, validateReleaseCommit(), validateReleaseCommits()

### Community 12 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (10): closesFence(), fenceMarker(), fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections() (+2 more)

### Community 13 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 14 - "agent.d.mts"
Cohesion: 0.24
Nodes (9): Alias, Check, Definition, Explanation, Provenance, Reason, Role, SearchResponse (+1 more)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `referencesRetiredConnections()` connect `common.cjs` to `retired-links.cjs`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `contract-v1.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07467532467532467 - nodes in this community are weakly interconnected._
- **Why does `repoRoot()` connect `common.cjs` to `Plan Candidate Auditing`, `plans.cjs`, `audit-plan-candidates.cjs`, `reconcile-merges.cjs`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Wiki Graph Builder` be split into smaller, more focused modules?**
  _Cohesion score 0.06448979591836734 - nodes in this community are weakly interconnected._
- **Should `common.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08579234972677596 - nodes in this community are weakly interconnected._
- **Should `search.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.06599326599326599 - nodes in this community are weakly interconnected._
- **Should `Plan Candidate Auditing` be split into smaller, more focused modules?**
  _Cohesion score 0.1072463768115942 - nodes in this community are weakly interconnected._