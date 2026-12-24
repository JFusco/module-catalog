# Wiki mechanics

The wiki records why the project changed. Source code remains authoritative for current behavior, and navigation indexes Markdown pages only.

## Same-delivery rule

When Claude, Codex, or Cursor executes a plan or makes a substantive change:

1. Archive the executed plan with `node scripts/wiki/archive-plan.cjs <plan> --status implemented --evidence "<commit, PR, test, or exact path>" --topic "<slug>"`. Use `partial` when only part was delivered.
2. Add a dated page under `wiki/journal/` describing the change, rationale, evidence, and affected topic pages.
3. Update durable decisions under `wiki/topics/`.
4. Run `node scripts/wiki/check.cjs`.

Implemented and partial plan archives require evidence and at least one existing topic. Plans classified as `not-implemented`, `superseded`, or `out-of-scope` remain audit rows in [the plan ledger](./plans/INDEX.md); their bodies are not copied into the wiki and may remain topicless.

## Frontmatter relationships

Topic links may be declared with `topics: [topic-slug]`. Journal entries may link archived plans with `plans: [archive-filename.md]`. Every referenced topic and plan must exist; unresolved relationships fail validation.

Ordinary relative Markdown links between wiki pages are graph relationships too. Links to code or other files outside `wiki/`, like web citations, do not become nodes or edges.

## Recovery and checks

- `node scripts/wiki/navigate.cjs --intent why|wiring|impact --query "<terms>"` returns the deterministic, byte-counted Markdown itinerary. Use exact `--from`/`--to` IDs after an ambiguous result; never bulk-load the wiki.
- `node scripts/wiki/discover-plans.cjs` scans repository history plus Claude, Cursor, active Codex, and archived Codex plan stores.
- `node scripts/wiki/check.cjs` builds the relationship model in memory and rejects dangling relationships, non-wiki nodes, or executed archives without evidence and a topic.
- The installer-owned pre-commit block is fail-open: it warns without blocking uncertain execution classification or lifecycle failures. It preserves a preceding command's nonzero status so advisory wiki work cannot mask a blocking lint or test gate.

GitHub reconciliation uses the `Sync context wiki` and `Sync wiki issue state` Actions, Node 24.14.0, and a `BOT_TOKEN` secret with contents and pull-request write access. The weekly Action runs Mondays at `30 11 * * 1` and calls the same serialized writer as merge events and manual replays. The writer rebuilds one review PR on `bot/wiki-maintenance` from the default branch. Each run audits the last 90 days and refreshes cited issues. A numbered replay or an earlier `since` date extends that window. The proposal records the earliest pending date so a later run retains older replay work. Merging a wiki bot PR does not trigger reconciliation.

The writer validates the wiki and pushes with an explicit lease. It reuses the review head when the content, base, and audit date match, and reopens an unmerged proposal when needed. Failed issue lookups stop publication so a later run can retry without replacing pending issue updates. The jobs run Node scripts directly and set `GRAPHIFY_SKIP_HOOK=1`. Developer checkouts leave Graphify rebuild hooks uninstalled.

## Merging the maintenance PR

`Merge wiki PRs` runs trusted default-branch code after a maintenance PR
check completes, on an hourly schedule or by manual dispatch. It never
checks out the proposed branch. Only the single writer's aggregate PR
with its original title, zero-error counts, review account, bot commit,
audit date and `[skip release]` marker is eligible. Only added or modified
journal and topic Markdown can merge automatically.

Quality, Commit message lint and Wiki integrity must pass on the same
head. A failed check stops the merge and reports the failure. Pending
checks wait for a later run.

If a published release adds a `chore(release)` commit to `main` after the
writer builds its proposal, the proposal waits for the next run of
`Sync context wiki` to rebuild it on the new base with the recorded replay window.
To rebuild a stale proposal sooner, manually dispatch `Sync context wiki`
on `main` with both inputs blank. Review unexpected changes separately.
