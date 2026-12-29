# Graph Report - module-catalog  (2026-12-29)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 452 nodes · 1056 edges · 15 communities
- Extraction: 85% EXTRACTED · 15% INFERRED · 0% AMBIGUOUS · INFERRED: 161 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1e64838a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- contract-v1.mjs
- Wiki Graph Builder
- plans.cjs
- search.mjs
- Plan Candidate Auditing
- archive-plan.cjs
- audit-plan-candidates.cjs
- reconcile-merges.cjs
- routing.cjs
- Merge Reconciliation and Packaging
- semantic-release-notes.cjs
- dates.cjs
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
7. `walk()` - 14 edges
8. `inferPlanDate()` - 13 edges
9. `discover()` - 13 edges
10. `validateArchiveInput()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `discover()` --indirect_call--> `missing()`  [INFERRED]
  lib/search.mjs → scripts/release/attestation-contract.mjs
- `main()` --indirect_call--> `verifyPublication()`  [INFERRED]
  scripts/release/coordinate.cjs → scripts/release/publication.cjs
- `verifyBase()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → scripts/graphify/map-files.cjs
- `refreshNeeded()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify/refresh.cjs → scripts/graphify/map-files.cjs
- `isRefreshPR()` --calls--> `mapOnly()`  [EXTRACTED]
  scripts/graphify/refresh-pr.cjs → scripts/graphify/map-files.cjs

## Import Cycles
- None detected.

## Communities (15 total, 0 thin omitted)

### Community 0 - "contract-v1.mjs"
Cohesion: 0.07
Nodes (33): run(), missing(), commit, source, admit(), checkRange(), confirm(), descendant() (+25 more)

### Community 1 - "Wiki Graph Builder"
Cohesion: 0.06
Nodes (36): git(), readReleaseCommits(), { spawnSync }, validateReleaseCommit(), validateReleaseCommits(), changedPaths(), { execFileSync }, files (+28 more)

### Community 2 - "plans.cjs"
Cohesion: 0.09
Nodes (48): fs, main(), parse(), path, crypto, { execFileSync }, fs, git() (+40 more)

### Community 3 - "search.mjs"
Cohesion: 0.07
Nodes (32): [command, ...args], bytes, describeAlias(), describeFamily(), explain(), provenance, reasonsFor(), search() (+24 more)

### Community 4 - "Plan Candidate Auditing"
Cohesion: 0.12
Nodes (38): atomicWrite(), ensureInside(), hasSymlinkComponent(), slugify(), splitFrontmatter(), advanceFence(), closingIssues(), githubRefs() (+30 more)

### Community 5 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 6 - "audit-plan-candidates.cjs"
Cohesion: 0.13
Nodes (30): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+22 more)

### Community 7 - "reconcile-merges.cjs"
Cohesion: 0.12
Nodes (24): { execFileSync }, mergeGh(), repositoryRead(), bot(), eligible(), gate(), journal(), mergeWikiSync() (+16 more)

### Community 8 - "routing.cjs"
Cohesion: 0.17
Nodes (22): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatGithubRef(), fs, githubRefText() (+14 more)

### Community 9 - "Merge Reconciliation and Packaging"
Cohesion: 0.17
Nodes (7): additions, originalCatalog(), originalDefinition(), originalLookup(), malformedCatalogError(), root, runCli()

### Community 10 - "semantic-release-notes.cjs"
Cohesion: 0.28
Nodes (9): filterReleaseCommits(), analyzeCommits(), classify(), clean(), compareText(), generateNotes(), GROUPS, plural() (+1 more)

### Community 11 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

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

- **Why does `referencesRetiredConnections()` connect `plans.cjs` to `retired-links.cjs`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `contract-v1.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07393483709273183 - nodes in this community are weakly interconnected._
- **Why does `repoRoot()` connect `plans.cjs` to `Plan Candidate Auditing`, `archive-plan.cjs`, `audit-plan-candidates.cjs`, `reconcile-merges.cjs`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `Wiki Graph Builder` be split into smaller, more focused modules?**
  _Cohesion score 0.05649350649350649 - nodes in this community are weakly interconnected._
- **Should `plans.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.0861952861952862 - nodes in this community are weakly interconnected._
- **Should `search.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07346938775510205 - nodes in this community are weakly interconnected._
- **Should `Plan Candidate Auditing` be split into smaller, more focused modules?**
  _Cohesion score 0.12195121951219512 - nodes in this community are weakly interconnected._