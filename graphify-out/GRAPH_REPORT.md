# Graph Report - module-catalog  (2026-12-02)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 354 nodes · 871 edges · 15 communities (14 shown, 1 thin omitted)
- Extraction: 84% EXTRACTED · 16% INFERRED · 0% AMBIGUOUS · INFERRED: 143 edges (avg confidence: 0.85)
- Token cost: 38,651 input · 237 output

## Graph Freshness
- Built from commit: `bf447a70`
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

## God Nodes (most connected - your core abstractions)
1. `repoRoot()` - 26 edges
2. `reconcile()` - 23 edges
3. `collect()` - 19 edges
4. `slash()` - 18 edges
5. `git()` - 17 edges
6. `discover()` - 15 edges
7. `walk()` - 14 edges
8. `ensureInside()` - 13 edges
9. `validateArchiveInput()` - 13 edges
10. `atomicWrite()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `verifyBase()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → scripts/graphify/map-files.cjs
- `refreshNeeded()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify/refresh.cjs → scripts/graphify/map-files.cjs
- `isRefreshPR()` --calls--> `mapOnly()`  [EXTRACTED]
  scripts/graphify/refresh-pr.cjs → scripts/graphify/map-files.cjs
- `main()` --calls--> `atomicWrite()`  [EXTRACTED]
  scripts/wiki/build-graph.cjs → scripts/wiki/lib/common.cjs
- `validateArchiveInput()` --calls--> `ensureInside()`  [EXTRACTED]
  scripts/wiki/archive-plan.cjs → scripts/wiki/lib/common.cjs

## Import Cycles
- None detected.

## Communities (15 total, 1 thin omitted)

### Community 0 - "Code Map Refresh Publishing"
Cohesion: 0.07
Nodes (29): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+21 more)

### Community 1 - "Wiki Graph Builder"
Cohesion: 0.09
Nodes (38): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+30 more)

### Community 2 - "Plan Archiving and Audit"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 3 - "Wiki Integrity Checks"
Cohesion: 0.11
Nodes (31): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+23 more)

### Community 4 - "Plan Candidate Auditing"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 5 - "Wiki Graph Viewer UI"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 6 - "Plan Discovery"
Cohesion: 0.15
Nodes (22): fs, main(), parse(), path, walk(), association(), auditedDigests(), candidate() (+14 more)

### Community 7 - "Frontmatter Parsing and Merge Sync"
Cohesion: 0.18
Nodes (23): slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+15 more)

### Community 8 - "GitHub Reference Parsing"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 9 - "Merge Reconciliation and Packaging"
Cohesion: 0.15
Nodes (16): root, remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest() (+8 more)

### Community 10 - "Semantic Release Notes"
Cohesion: 0.25
Nodes (9): filterReleaseCommits(), analyzeCommits(), classify(), clean(), compareText(), generateNotes(), GROUPS, plural() (+1 more)

### Community 11 - "PR Body Validation"
Cohesion: 0.36
Nodes (10): closesFence(), fenceMarker(), fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections() (+2 more)

### Community 12 - "Module Catalog CLI"
Cohesion: 0.38
Nodes (3): [command, ...args], lookup(), normalizeName()

### Community 13 - "Release Commit Validation"
Cohesion: 0.47
Nodes (5): git(), readReleaseCommits(), { spawnSync }, validateReleaseCommit(), validateReleaseCommits()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `repoRoot()` connect `Wiki Graph Builder` to `Plan Archiving and Audit`, `Wiki Integrity Checks`, `Plan Candidate Auditing`, `Plan Discovery`, `Frontmatter Parsing and Merge Sync`, `GitHub Reference Parsing`, `Merge Reconciliation and Packaging`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `Code Map Refresh Publishing` be split into smaller, more focused modules?**
  _Cohesion score 0.06938020351526364 - nodes in this community are weakly interconnected._
- **Why does `git()` connect `Plan Candidate Auditing` to `Wiki Graph Builder`, `Plan Archiving and Audit`, `Merge Reconciliation and Packaging`, `Plan Discovery`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `Wiki Graph Builder` be split into smaller, more focused modules?**
  _Cohesion score 0.09178743961352658 - nodes in this community are weakly interconnected._
- **Why does `atomicWrite()` connect `Plan Archiving and Audit` to `Wiki Graph Builder`, `Plan Candidate Auditing`, `Plan Discovery`, `Frontmatter Parsing and Merge Sync`, `GitHub Reference Parsing`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `Plan Archiving and Audit` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `Wiki Integrity Checks` be split into smaller, more focused modules?**
  _Cohesion score 0.11174242424242424 - nodes in this community are weakly interconnected._