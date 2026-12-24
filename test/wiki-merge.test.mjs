import assert from 'node:assert/strict';
import test from 'node:test';
import { mergeWikiSync } from '../scripts/wiki/merge-wiki-sync.cjs';

const repo = 'owner/module-catalog';
const sha = 'a'.repeat(40);
const base = 'b'.repeat(40);
const title = 'docs(wiki): reconcile context wiki [skip release]';
const bot = { login: 'github-actions[bot]', id: 41898282 };

function fixture() {
  const pr = {
    number: 67, state: 'open', draft: false, user: { id: 10 }, title,
    body: 'Automated, reviewable reconciliation of merged PRs and cited issue state. Processed 35 merged PRs: 2 changed, 33 unchanged, 0 errors.',
    head: { sha, ref: 'bot/wiki-maintenance', repo: { full_name: repo } },
    base: { sha: base, ref: 'main', repo: { full_name: repo } },
    commits: 1, changed_files: 1, mergeable: true, mergeable_state: 'clean',
  };
  const commit = { sha, author: bot, committer: bot, parents: [{ sha: base }],
    commit: { message: title + '\n\nWiki-Reconcile-Since: 2026-09-25' } };
  const file = { filename: 'wiki/journal/example.md', status: 'added' };
  const names = ['Quality', 'Commit message lint', 'Wiki integrity'];
  const jobs = names.map((workflowName) => ({ workflowName, name: 'check',
    status: 'COMPLETED', conclusion: 'SUCCESS', startedAt: '2026-12-24T15:21:00Z' }));
  const runs = names.map((name, id) => ({ name, id, event: 'pull_request', status: 'completed',
    conclusion: 'success', run_started_at: jobs[0].startedAt }));
  const merges = [];
  let reads = 0;
  const data = { pr, commit, file, jobs, runs, merges, final: {} };
  function gh(...args) {
    const path = args.at(-1);
    if (args[0] === 'pr' && args[1] === 'merge') return merges.push(args);
    if (args[0] === 'pr') return JSON.stringify({ headRefOid: sha, baseRefOid: base, statusCheckRollup: jobs });
    const response = () => {
      if (path === 'user') return { id: 10 };
      if (path.includes('pulls?')) return [pr];
      if (path.includes('/files?')) return [[file]];
      if (path.endsWith('/commits')) return [commit];
      if (path.endsWith('/pulls/67')) return ++reads === 1 ? pr : { ...pr, ...data.final };
      if (path.endsWith('/git/ref/heads/main')) return { object: { sha: base } };
      if (path.includes('/actions/runs?')) return { total_count: runs.length, workflow_runs: runs };
      assert.fail(path);
    };
    return JSON.stringify(response());
  }
  return { ...data, run: () => mergeWikiSync(gh, repo) };
}

test('a newer successful lint supersedes cancellation on the aggregate writer head', () => {
  const f = fixture();
  f.jobs.unshift({ ...f.jobs[1], startedAt: '2026-12-24T15:20:37Z', conclusion: 'CANCELLED' });
  f.runs.unshift({ ...f.runs[1], run_started_at: '2026-12-24T15:20:37Z', conclusion: 'cancelled' });
  assert.match(f.run(), /Merged/);
  assert.deepEqual(f.merges, [['pr', 'merge', '67', '--repo', repo, '--merge', '--match-head-commit', sha]]);
});

test('optional skipped and neutral jobs allow the checked head to merge', () => {
  for (const conclusion of ['SKIPPED', 'NEUTRAL']) {
    const f = fixture();
    f.jobs.push({ workflowName: 'Sync context wiki', name: 'sync', status: 'COMPLETED', conclusion });
    assert.equal(f.run(), 'Merged wiki PR #67');
    assert.equal(f.merges.length, 1);
  }
});

test('untrusted, widened or failed proposals stop visibly without merging', () => {
  for (const change of [
    f => f.pr.user.id++, f => f.pr.draft = true, f => f.pr.title = 'docs(wiki): reconcile context wiki',
    f => f.pr.body = f.pr.body.replace('35', '36'), f => f.pr.head.ref = 'bot/wiki-sync/42',
    f => f.pr.head.repo.full_name = 'fork/module-catalog', f => f.commit.author = { id: 10 },
    f => f.commit.commit.message = title, f => f.file.filename = 'scripts/wiki/check.cjs',
    f => f.file.status = 'removed', f => f.file.previous_filename = 'README.md',
    f => f.pr.changed_files++, f => f.runs[0].conclusion = 'failure',
    f => f.jobs[0].conclusion = 'FAILURE', f => f.jobs[2].conclusion = 'SKIPPED',
    f => f.jobs.push({ workflowName: 'Sync context wiki', name: 'sync', status: 'COMPLETED', conclusion: 'FAILURE' }),
  ]) {
    const f = fixture();
    change(f);
    assert.throws(f.run, /Unexpected wiki|failed checks/);
    assert.deepEqual(f.merges, []);
  }
});

test('an impossible audit date is refused before merging', () => {
  const f = fixture();
  f.commit.commit.message = title + '\n\nWiki-Reconcile-Since: 2026-02-30';
  assert.throws(f.run, /must be a real calendar date/);
  assert.deepEqual(f.merges, []);
});

test('a failed Quality run is visible with a missing rollup job or a queued sibling', () => {
  for (const change of [
    f => f.jobs.shift(),
    f => Object.assign(f.runs[1], { status: 'queued', conclusion: null }),
  ]) {
    const f = fixture();
    f.runs[0].conclusion = 'failure';
    change(f);
    assert.throws(f.run, /failed checks/);
    assert.deepEqual(f.merges, []);
  }
});

test('an older Quality failure waits for a newer queued Quality run', () => {
  const f = fixture();
  f.runs[0].conclusion = 'failure';
  f.jobs[0].conclusion = 'FAILURE';
  f.runs.push({ ...f.runs[0], id: 3, status: 'queued', conclusion: null,
    run_started_at: null, created_at: '2026-12-24T15:22:00Z' });
  assert.equal(f.run(), 'Waiting for wiki checks');
  assert.deepEqual(f.merges, []);
});

test('pending checks, missing runs, changed heads and blocked merges wait for a fresh observation', () => {
  for (const change of [
    f => f.jobs.pop(), f => f.runs.pop(), f => f.runs[0].status = 'queued',
    f => f.jobs[1].status = 'IN_PROGRESS', f => f.commit.parents[0].sha = sha,
    f => f.final.head = { ...f.pr.head, sha: base }, f => f.final.mergeable_state = 'blocked',
    f => f.final.draft = true, f => f.final.body = 'Edited',
  ]) {
    const f = fixture();
    change(f);
    assert.match(f.run(), /Waiting|not ready/);
    assert.deepEqual(f.merges, []);
  }
});
