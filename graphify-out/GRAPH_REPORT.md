# Graph Report - module-catalog  (2026-12-02)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 354 nodes · 871 edges · 15 communities (14 shown, 1 thin omitted)
- Extraction: 84% EXTRACTED · 16% INFERRED · 0% AMBIGUOUS · INFERRED: 143 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d843300a`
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
8. `atomicWrite()` - 13 edges
9. `validateArchiveInput()` - 13 edges
10. `inferPlanDate()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `main()` --calls--> `digest()`  [EXTRACTED]
  scripts/wiki/check.cjs → scripts/wiki/lib/common.cjs
- `main()` --calls--> `hasSymlinkComponent()`  [EXTRACTED]
  scripts/wiki/check.cjs → scripts/wiki/lib/common.cjs
- `main()` --calls--> `repoRoot()`  [EXTRACTED]
  scripts/wiki/check.cjs → scripts/wiki/lib/common.cjs
- `main()` --calls--> `slash()`  [EXTRACTED]
  scripts/wiki/check.cjs → scripts/wiki/lib/common.cjs
- `main()` --calls--> `walk()`  [EXTRACTED]
  scripts/wiki/check.cjs → scripts/wiki/lib/common.cjs

## Import Cycles
- None detected.

## Communities (15 total, 1 thin omitted)

### Community 0 - "Code Map Refresh Publishing"
Cohesion: 0.10
Nodes (46): fs, main(), path, { spawnSync }, atomicWrite(), fieldSpan(), frontmatterProblems(), keyPattern() (+38 more)

### Community 1 - "Wiki Graph Builder"
Cohesion: 0.07
Nodes (29): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+21 more)

### Community 2 - "Plan Archiving and Audit"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fs (+24 more)

### Community 3 - "Wiki Integrity Checks"
Cohesion: 0.11
Nodes (30): fromArgs(), fs, main(), parse(), path, digest(), substantive(), walk() (+22 more)

### Community 4 - "Plan Candidate Auditing"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 5 - "Wiki Graph Viewer UI"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 6 - "Plan Discovery"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 7 - "Frontmatter Parsing and Merge Sync"
Cohesion: 0.17
Nodes (21): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+13 more)

### Community 8 - "GitHub Reference Parsing"
Cohesion: 0.15
Nodes (16): root, remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest() (+8 more)

### Community 9 - "Merge Reconciliation and Packaging"
Cohesion: 0.28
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

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `repoRoot()` connect `Plan Archiving and Audit` to `Code Map Refresh Publishing`, `Wiki Integrity Checks`, `Plan Candidate Auditing`, `Wiki Graph Viewer UI`, `Frontmatter Parsing and Merge Sync`, `GitHub Reference Parsing`, `Semantic Release Notes`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `Code Map Refresh Publishing` be split into smaller, more focused modules?**
  _Cohesion score 0.09728506787330317 - nodes in this community are weakly interconnected._
- **Why does `git()` connect `Plan Candidate Auditing` to `GitHub Reference Parsing`, `Plan Archiving and Audit`, `Wiki Integrity Checks`, `Frontmatter Parsing and Merge Sync`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `Wiki Graph Builder` be split into smaller, more focused modules?**
  _Cohesion score 0.06938020351526364 - nodes in this community are weakly interconnected._
- **Why does `atomicWrite()` connect `Code Map Refresh Publishing` to `Plan Archiving and Audit`, `Wiki Integrity Checks`, `Plan Candidate Auditing`, `Frontmatter Parsing and Merge Sync`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `Plan Archiving and Audit` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `Wiki Integrity Checks` be split into smaller, more focused modules?**
  _Cohesion score 0.10873440285204991 - nodes in this community are weakly interconnected._