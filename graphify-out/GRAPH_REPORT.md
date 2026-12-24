# Graph Report - module-catalog  (2026-12-24)

## Corpus Check
- 46 files · ~20,723 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 387 nodes · 937 edges · 13 communities
- Extraction: 84% EXTRACTED · 16% INFERRED · 0% AMBIGUOUS · INFERRED: 150 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b1ca251d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- on-merge-sync.cjs
- Wiki Graph Builder
- contract-v1.mjs
- plans.cjs
- Plan Candidate Auditing
- Wiki Graph Viewer UI
- reconcile-merges.cjs
- retired-links.cjs
- common.cjs
- Merge Reconciliation and Packaging
- check-release-commit.cjs
- validate_pr_body.cjs
- Module Catalog CLI

## God Nodes (most connected - your core abstractions)
1. `reconcile()` - 23 edges
2. `repoRoot()` - 22 edges
3. `collect()` - 20 edges
4. `git()` - 17 edges
5. `slash()` - 16 edges
6. `discover()` - 15 edges
7. `walk()` - 14 edges
8. `validateArchiveInput()` - 13 edges
9. `classify()` - 13 edges
10. `inferPlanDate()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `verifyBase()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → scripts/graphify/map-files.cjs
- `refreshNeeded()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify/refresh.cjs → scripts/graphify/map-files.cjs
- `isRefreshPR()` --calls--> `mapOnly()`  [EXTRACTED]
  scripts/graphify/refresh-pr.cjs → scripts/graphify/map-files.cjs
- `main()` --indirect_call--> `verifyPublication()`  [INFERRED]
  scripts/release/coordinate.cjs → scripts/release/publication.cjs
- `fromArgs()` --calls--> `slash()`  [EXTRACTED]
  scripts/wiki/archive-plan.cjs → scripts/wiki/lib/common.cjs

## Import Cycles
- None detected.

## Communities (13 total, 0 thin omitted)

### Community 0 - "on-merge-sync.cjs"
Cohesion: 0.11
Nodes (44): atomicWrite(), ensureInside(), hasSymlinkComponent(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote() (+36 more)

### Community 1 - "Wiki Graph Builder"
Cohesion: 0.06
Nodes (31): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+23 more)

### Community 2 - "contract-v1.mjs"
Cohesion: 0.07
Nodes (32): commit, source, admit(), checkRange(), confirm(), descendant(), fs, { join } (+24 more)

### Community 3 - "plans.cjs"
Cohesion: 0.14
Nodes (23): fs, main(), parse(), path, walk(), association(), auditedDigests(), candidate() (+15 more)

### Community 4 - "Plan Candidate Auditing"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 5 - "Wiki Graph Viewer UI"
Cohesion: 0.09
Nodes (43): fs, main(), path, slash(), frontmatterProblems(), collect(), add(), frontmatterTarget() (+35 more)

### Community 6 - "reconcile-merges.cjs"
Cohesion: 0.11
Nodes (25): remoteSlug(), { execFileSync }, mergeGh(), repositoryRead(), bot(), eligible(), gate(), journal() (+17 more)

### Community 7 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 8 - "common.cjs"
Cohesion: 0.09
Nodes (40): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+32 more)

### Community 9 - "Merge Reconciliation and Packaging"
Cohesion: 0.25
Nodes (9): filterReleaseCommits(), analyzeCommits(), classify(), clean(), compareText(), generateNotes(), GROUPS, plural() (+1 more)

### Community 10 - "check-release-commit.cjs"
Cohesion: 0.47
Nodes (5): git(), readReleaseCommits(), { spawnSync }, validateReleaseCommit(), validateReleaseCommits()

### Community 11 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (10): closesFence(), fenceMarker(), fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections() (+2 more)

### Community 12 - "Module Catalog CLI"
Cohesion: 0.32
Nodes (3): [command, ...args], lookup(), normalizeName()

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `referencesRetiredConnections()` connect `Wiki Graph Viewer UI` to `retired-links.cjs`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `on-merge-sync.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.1054421768707483 - nodes in this community are weakly interconnected._
- **Why does `repoRoot()` connect `common.cjs` to `on-merge-sync.cjs`, `plans.cjs`, `Plan Candidate Auditing`, `Wiki Graph Viewer UI`, `reconcile-merges.cjs`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `Wiki Graph Builder` be split into smaller, more focused modules?**
  _Cohesion score 0.06448979591836734 - nodes in this community are weakly interconnected._
- **Should `contract-v1.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07130333138515488 - nodes in this community are weakly interconnected._
- **Should `plans.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.14153846153846153 - nodes in this community are weakly interconnected._
- **Should `Plan Candidate Auditing` be split into smaller, more focused modules?**
  _Cohesion score 0.1350806451612903 - nodes in this community are weakly interconnected._