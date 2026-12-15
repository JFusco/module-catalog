# Graph Report - module-catalog  (2026-12-15)

## Corpus Check
- 47 files · ~21,797 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 411 nodes · 1004 edges · 14 communities (13 shown, 1 thin omitted)
- Extraction: 84% EXTRACTED · 16% INFERRED · 0% AMBIGUOUS · INFERRED: 157 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `82272c1f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Code Map Refresh Publishing
- Wiki Graph Builder
- contract-v1.mjs
- Wiki Integrity Checks
- Plan Candidate Auditing
- Wiki Graph Viewer UI
- Plan Discovery
- Frontmatter Parsing and Merge Sync
- archive-plan.cjs
- Merge Reconciliation and Packaging
- ref_node_fs
- Module Catalog CLI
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
- `main()` --indirect_call--> `verifyPublication()`  [INFERRED]
  scripts/release/coordinate.cjs → scripts/release/publication.cjs
- `main()` --calls--> `repoRoot()`  [EXTRACTED]
  scripts/wiki/apply-plan-audit.cjs → scripts/wiki/lib/common.cjs

## Import Cycles
- None detected.

## Communities (14 total, 1 thin omitted)

### Community 0 - "Code Map Refresh Publishing"
Cohesion: 0.11
Nodes (36): remoteSlug(), slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+28 more)

### Community 1 - "Wiki Graph Builder"
Cohesion: 0.10
Nodes (24): git(), readReleaseCommits(), { spawnSync }, validateReleaseCommit(), validateReleaseCommits(), changedPaths(), { execFileSync }, files (+16 more)

### Community 2 - "contract-v1.mjs"
Cohesion: 0.07
Nodes (32): commit, source, admit(), checkRange(), confirm(), descendant(), fs, { join } (+24 more)

### Community 3 - "Wiki Integrity Checks"
Cohesion: 0.15
Nodes (22): fs, main(), parse(), path, walk(), association(), auditedDigests(), candidate() (+14 more)

### Community 4 - "Plan Candidate Auditing"
Cohesion: 0.10
Nodes (43): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+35 more)

### Community 5 - "Wiki Graph Viewer UI"
Cohesion: 0.11
Nodes (31): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+23 more)

### Community 6 - "Plan Discovery"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 7 - "Frontmatter Parsing and Merge Sync"
Cohesion: 0.09
Nodes (38): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+30 more)

### Community 8 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 9 - "Merge Reconciliation and Packaging"
Cohesion: 0.25
Nodes (9): filterReleaseCommits(), analyzeCommits(), classify(), clean(), compareText(), generateNotes(), GROUPS, plural() (+1 more)

### Community 11 - "ref_node_fs"
Cohesion: 0.08
Nodes (22): fs, { execFileSync }, fs, fs, main(), waitForRegistry(), { execFileSync }, fs (+14 more)

### Community 12 - "Module Catalog CLI"
Cohesion: 0.32
Nodes (3): [command, ...args], lookup(), normalizeName()

### Community 15 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `repoRoot()` connect `Frontmatter Parsing and Merge Sync` to `Code Map Refresh Publishing`, `Wiki Integrity Checks`, `Plan Candidate Auditing`, `Wiki Graph Viewer UI`, `archive-plan.cjs`, `refresh-issue-state.cjs`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `Code Map Refresh Publishing` be split into smaller, more focused modules?**
  _Cohesion score 0.1106612685560054 - nodes in this community are weakly interconnected._
- **Why does `analyzeCommits()` connect `Merge Reconciliation and Packaging` to `contract-v1.mjs`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `Wiki Graph Builder` be split into smaller, more focused modules?**
  _Cohesion score 0.10252100840336134 - nodes in this community are weakly interconnected._
- **Should `contract-v1.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07130333138515488 - nodes in this community are weakly interconnected._
- **Should `Wiki Integrity Checks` be split into smaller, more focused modules?**
  _Cohesion score 0.14666666666666667 - nodes in this community are weakly interconnected._
- **Should `Plan Candidate Auditing` be split into smaller, more focused modules?**
  _Cohesion score 0.09696969696969697 - nodes in this community are weakly interconnected._