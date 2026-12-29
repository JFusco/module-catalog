# Graph Report - module-catalog  (2026-12-29)

## Corpus Check
- 52 files · ~24,061 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 455 nodes · 1059 edges · 15 communities
- Extraction: 85% EXTRACTED · 15% INFERRED · 0% AMBIGUOUS · INFERRED: 161 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ee129fd3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- on-merge-sync.cjs
- Wiki Graph Builder
- contract-v1.mjs
- Plan Candidate Auditing
- plans.cjs
- reconcile-merges.cjs
- retired-links.cjs
- archive-plan.cjs
- Merge Reconciliation and Packaging
- check-release-commit.cjs
- validate_pr_body.cjs
- search.mjs
- routing.cjs
- verify-packed-consumer.mjs
- agent.d.mts

## God Nodes (most connected - your core abstractions)
1. `reconcile()` - 23 edges
2. `repoRoot()` - 22 edges
3. `collect()` - 20 edges
4. `git()` - 17 edges
5. `slash()` - 16 edges
6. `discover()` - 15 edges
7. `walk()` - 14 edges
8. `discover()` - 13 edges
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

### Community 0 - "on-merge-sync.cjs"
Cohesion: 0.11
Nodes (42): ensureInside(), hasSymlinkComponent(), slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar() (+34 more)

### Community 1 - "Wiki Graph Builder"
Cohesion: 0.06
Nodes (31): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+23 more)

### Community 2 - "contract-v1.mjs"
Cohesion: 0.08
Nodes (31): commit, source, admit(), checkRange(), confirm(), descendant(), fs, { join } (+23 more)

### Community 4 - "Plan Candidate Auditing"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 5 - "plans.cjs"
Cohesion: 0.09
Nodes (49): fs, main(), path, fs, main(), parse(), path, atomicWrite() (+41 more)

### Community 6 - "reconcile-merges.cjs"
Cohesion: 0.12
Nodes (24): { execFileSync }, mergeGh(), repositoryRead(), bot(), eligible(), gate(), journal(), mergeWikiSync() (+16 more)

### Community 7 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 8 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 9 - "Merge Reconciliation and Packaging"
Cohesion: 0.25
Nodes (9): filterReleaseCommits(), analyzeCommits(), classify(), clean(), compareText(), generateNotes(), GROUPS, plural() (+1 more)

### Community 10 - "check-release-commit.cjs"
Cohesion: 0.47
Nodes (5): git(), readReleaseCommits(), { spawnSync }, validateReleaseCommit(), validateReleaseCommits()

### Community 11 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (10): closesFence(), fenceMarker(), fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections() (+2 more)

### Community 12 - "search.mjs"
Cohesion: 0.07
Nodes (34): [command, ...args], bytes, describeAlias(), describeFamily(), explain(), provenance, reasonsFor(), search() (+26 more)

### Community 13 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 14 - "verify-packed-consumer.mjs"
Cohesion: 0.17
Nodes (7): additions, originalCatalog(), originalDefinition(), originalLookup(), malformedCatalogError(), root, runCli()

### Community 15 - "agent.d.mts"
Cohesion: 0.24
Nodes (9): Alias, Check, Definition, Explanation, Provenance, Reason, Role, SearchResponse (+1 more)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `referencesRetiredConnections()` connect `plans.cjs` to `retired-links.cjs`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `on-merge-sync.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.11008325624421832 - nodes in this community are weakly interconnected._
- **Why does `repoRoot()` connect `plans.cjs` to `on-merge-sync.cjs`, `Plan Candidate Auditing`, `reconcile-merges.cjs`, `archive-plan.cjs`, `routing.cjs`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `Wiki Graph Builder` be split into smaller, more focused modules?**
  _Cohesion score 0.06448979591836734 - nodes in this community are weakly interconnected._
- **Should `contract-v1.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07811447811447811 - nodes in this community are weakly interconnected._
- **Should `Plan Candidate Auditing` be split into smaller, more focused modules?**
  _Cohesion score 0.1350806451612903 - nodes in this community are weakly interconnected._
- **Should `plans.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08506493506493507 - nodes in this community are weakly interconnected._