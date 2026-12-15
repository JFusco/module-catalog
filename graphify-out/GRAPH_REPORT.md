# Graph Report - module-catalog  (2026-12-15)

## Corpus Check
- 45 files · ~21,086 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 401 nodes · 983 edges · 15 communities (14 shown, 1 thin omitted)
- Extraction: 84% EXTRACTED · 16% INFERRED · 0% AMBIGUOUS · INFERRED: 155 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5c4f59a4`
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
- GitHub Reference Parsing
- Merge Reconciliation and Packaging
- Semantic Release Notes
- PR Body Validation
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
- `main()` --calls--> `inferPlanDate()`  [EXTRACTED]
  scripts/wiki/apply-plan-audit.cjs → scripts/wiki/lib/dates.cjs

## Import Cycles
- None detected.

## Communities (15 total, 1 thin omitted)

### Community 0 - "Code Map Refresh Publishing"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 1 - "Wiki Graph Builder"
Cohesion: 0.06
Nodes (36): git(), readReleaseCommits(), { spawnSync }, validateReleaseCommit(), validateReleaseCommits(), changedPaths(), { execFileSync }, files (+28 more)

### Community 2 - "contract-v1.mjs"
Cohesion: 0.09
Nodes (28): commit, source, admit(), checkRange(), confirm(), descendant(), fs, { join } (+20 more)

### Community 3 - "Wiki Integrity Checks"
Cohesion: 0.14
Nodes (23): fs, main(), parse(), path, walk(), association(), auditedDigests(), candidate() (+15 more)

### Community 4 - "Plan Candidate Auditing"
Cohesion: 0.10
Nodes (43): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+35 more)

### Community 5 - "Wiki Graph Viewer UI"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 6 - "Plan Discovery"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 7 - "Frontmatter Parsing and Merge Sync"
Cohesion: 0.09
Nodes (49): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+41 more)

### Community 8 - "GitHub Reference Parsing"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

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

### Community 15 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `repoRoot()` connect `Frontmatter Parsing and Merge Sync` to `Code Map Refresh Publishing`, `Wiki Integrity Checks`, `Plan Candidate Auditing`, `Wiki Graph Viewer UI`, `GitHub Reference Parsing`, `Semantic Release Notes`, `refresh-issue-state.cjs`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `Wiki Graph Builder` be split into smaller, more focused modules?**
  _Cohesion score 0.05513784461152882 - nodes in this community are weakly interconnected._
- **Why does `analyzeCommits()` connect `Merge Reconciliation and Packaging` to `contract-v1.mjs`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `contract-v1.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08865248226950355 - nodes in this community are weakly interconnected._
- **Should `Wiki Integrity Checks` be split into smaller, more focused modules?**
  _Cohesion score 0.14153846153846153 - nodes in this community are weakly interconnected._
- **Should `Plan Candidate Auditing` be split into smaller, more focused modules?**
  _Cohesion score 0.09696969696969697 - nodes in this community are weakly interconnected._
- **Should `Wiki Graph Viewer UI` be split into smaller, more focused modules?**
  _Cohesion score 0.1354679802955665 - nodes in this community are weakly interconnected._