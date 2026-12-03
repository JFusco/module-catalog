# Graph Report - module-catalog-12-replay  (2026-12-03)

## Corpus Check
- 39 files · ~17,854 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 359 nodes · 877 edges · 16 communities (15 shown, 1 thin omitted)
- Extraction: 84% EXTRACTED · 16% INFERRED · 0% AMBIGUOUS · INFERRED: 144 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `713adbc3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Code Map Refresh Publishing
- Wiki Graph Builder
- Plan Archiving and Audit
- Wiki Integrity Checks
- Plan Candidate Auditing
- Wiki Graph Viewer UI
- Plan Discovery
- Frontmatter Parsing and Merge Sync
- GitHub Reference Parsing
- Merge Reconciliation and Packaging
- Semantic Release Notes
- PR Body Validation
- Module Catalog CLI
- Release Commit Validation
- Graph Route Finding
- refresh-issue-state.cjs

## God Nodes (most connected - your core abstractions)
1. `repoRoot()` - 26 edges
2. `reconcile()` - 23 edges
3. `collect()` - 19 edges
4. `slash()` - 18 edges
5. `git()` - 17 edges
6. `discover()` - 15 edges
7. `walk()` - 14 edges
8. `validateArchiveInput()` - 13 edges
9. `classify()` - 13 edges
10. `ensureInside()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `verifyBase()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → scripts/graphify/map-files.cjs
- `refreshNeeded()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify/refresh.cjs → scripts/graphify/map-files.cjs
- `isRefreshPR()` --calls--> `mapOnly()`  [EXTRACTED]
  scripts/graphify/refresh-pr.cjs → scripts/graphify/map-files.cjs
- `main()` --calls--> `repoRoot()`  [EXTRACTED]
  scripts/wiki/apply-plan-audit.cjs → scripts/wiki/lib/common.cjs
- `fromArgs()` --calls--> `slash()`  [EXTRACTED]
  scripts/wiki/archive-plan.cjs → scripts/wiki/lib/common.cjs

## Import Cycles
- None detected.

## Communities (16 total, 1 thin omitted)

### Community 0 - "Code Map Refresh Publishing"
Cohesion: 0.13
Nodes (35): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+27 more)

### Community 1 - "Wiki Graph Builder"
Cohesion: 0.06
Nodes (31): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+23 more)

### Community 2 - "Plan Archiving and Audit"
Cohesion: 0.11
Nodes (34): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+26 more)

### Community 3 - "Wiki Integrity Checks"
Cohesion: 0.17
Nodes (20): remoteSlug(), walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover() (+12 more)

### Community 4 - "Plan Candidate Auditing"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 5 - "Wiki Graph Viewer UI"
Cohesion: 0.15
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 6 - "Plan Discovery"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 7 - "Frontmatter Parsing and Merge Sync"
Cohesion: 0.11
Nodes (32): connections(), fs, main(), path, fs, main(), parse(), path (+24 more)

### Community 8 - "GitHub Reference Parsing"
Cohesion: 0.15
Nodes (15): root, collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 9 - "Merge Reconciliation and Packaging"
Cohesion: 0.25
Nodes (9): filterReleaseCommits(), analyzeCommits(), classify(), clean(), compareText(), generateNotes(), GROUPS, plural() (+1 more)

### Community 10 - "Semantic Release Notes"
Cohesion: 0.22
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 11 - "PR Body Validation"
Cohesion: 0.36
Nodes (10): closesFence(), fenceMarker(), fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections() (+2 more)

### Community 12 - "Module Catalog CLI"
Cohesion: 0.32
Nodes (3): [command, ...args], lookup(), normalizeName()

### Community 13 - "Release Commit Validation"
Cohesion: 0.47
Nodes (5): git(), readReleaseCommits(), { spawnSync }, validateReleaseCommit(), validateReleaseCommits()

### Community 15 - "refresh-issue-state.cjs"
Cohesion: 0.23
Nodes (12): advanceFence(), key(), { execFileSync }, fs, issueRefs(), main(), markClosed(), openThreadLineIndexes() (+4 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `repoRoot()` connect `Frontmatter Parsing and Merge Sync` to `Code Map Refresh Publishing`, `Plan Archiving and Audit`, `Plan Candidate Auditing`, `GitHub Reference Parsing`, `Semantic Release Notes`, `refresh-issue-state.cjs`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `Code Map Refresh Publishing` be split into smaller, more focused modules?**
  _Cohesion score 0.13225371120107962 - nodes in this community are weakly interconnected._
- **Why does `git()` connect `Plan Candidate Auditing` to `Plan Archiving and Audit`, `Wiki Integrity Checks`, `Frontmatter Parsing and Merge Sync`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `Wiki Graph Builder` be split into smaller, more focused modules?**
  _Cohesion score 0.06274509803921569 - nodes in this community are weakly interconnected._
- **Why does `atomicWrite()` connect `Frontmatter Parsing and Merge Sync` to `Code Map Refresh Publishing`, `Plan Archiving and Audit`, `Plan Candidate Auditing`, `refresh-issue-state.cjs`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `Plan Archiving and Audit` be split into smaller, more focused modules?**
  _Cohesion score 0.11411411411411411 - nodes in this community are weakly interconnected._
- **Should `Plan Candidate Auditing` be split into smaller, more focused modules?**
  _Cohesion score 0.1350806451612903 - nodes in this community are weakly interconnected._