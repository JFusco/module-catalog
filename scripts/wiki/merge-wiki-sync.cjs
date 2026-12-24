"use strict";

const { mergeGh } = require("./lib/merge-reads.cjs");
const { parseArgs } = require("./reconcile-merges.cjs");

const branch = "bot/wiki-maintenance";
const title = "docs(wiki): reconcile context wiki [skip release]";
const summary = /^Automated, reviewable reconciliation of merged PRs and cited issue state\. Processed (\d+) merged PRs: (\d+) changed, (\d+) unchanged, 0 errors\.$/;
const required = ["Quality", "Commit message lint", "Wiki integrity"];
const bot = (user) => user?.login === "github-actions[bot]" && user.id === 41898282;
const journal = (path) => /^wiki\/(?:journal|topics)\/[\w.-]+\.md$/.test(path);

function eligible(pr, repository, owner, head) {
  const counts = summary.exec(pr.body);
  return pr.state === "open" && pr.draft === false && pr.title === title &&
    counts && BigInt(counts[1]) === BigInt(counts[2]) + BigInt(counts[3]) &&
    Number.isSafeInteger(owner) && owner > 0 && pr.user?.id === owner &&
    pr.base?.repo?.full_name === repository && pr.base.ref === "main" &&
    pr.head?.repo?.full_name === repository && pr.head.ref === branch &&
    /^[a-f0-9]{40}$/.test(head) && pr.head.sha === head && pr.commits === 1;
}

// An edited PR can cancel an older run. Only a later success supersedes it.
// A rerun can be queued before its job is present in the PR rollup.
function gate(rollup, page) {
  if (!Array.isArray(page.workflow_runs) || page.total_count !== page.workflow_runs.length) return "pending";
  const runs = page.workflow_runs.filter((r) => r.event === "pull_request" && required.includes(r.name));
  const latestRuns = required.map((name) => runs.filter((run) => run.name === name)
    .sort((a, b) => (b.run_started_at ?? b.created_at ?? "")
      .localeCompare(a.run_started_at ?? a.created_at ?? "") || b.id - a.id)[0]);
  if (latestRuns.some((run) => run?.status === "completed" && run.conclusion !== "success")) return "failed";
  if (runs.some((r) => r.status !== "completed")) return "pending";

  const failedJob = (job) => job.conclusion !== "SUCCESS" &&
    (required.includes(job.workflowName) || !["SKIPPED", "NEUTRAL"].includes(job.conclusion));
  const latest = new Map();
  for (const job of rollup) {
    if (job.context) {
      if (job.state !== "SUCCESS") return ["EXPECTED", "PENDING"].includes(job.state) ? "pending" : "failed";
      continue;
    }
    if (job.status !== "COMPLETED") return "pending";
    const key = JSON.stringify([job.workflowName, job.name]);
    const prior = latest.get(key);
    if (!prior || job.startedAt > prior.startedAt ||
        (job.startedAt === prior.startedAt && failedJob(job))) latest.set(key, job);
  }
  const jobs = [...latest.values()];
  if (jobs.some(failedJob)) return "failed";
  if (latestRuns.some((run) => !run || !jobs.some((job) => job.workflowName === run.name))) return "pending";
  return "passed";
}

function mergeWikiSync(gh = mergeGh(), repository = process.env.GITHUB_REPOSITORY) {
  if (!/^[\w.-]+\/[\w.-]+$/.test(repository)) throw Error("Missing repository");
  const repo = "repos/" + repository;
  const read = (path) => JSON.parse(gh("api", repo + "/" + path));
  const candidates = read("pulls?state=open&base=main&head=" + encodeURIComponent(repository.split("/")[0] + ":" + branch));
  if (!candidates.length) return "No pending wiki update";
  if (candidates.length !== 1) throw Error("Ambiguous wiki update");
  const { number, head: { sha } } = candidates[0];
  const path = "pulls/" + number;
  const owner = JSON.parse(gh("api", "user")).id;
  const pr = read(path);
  if (!eligible(pr, repository, owner, sha)) throw Error("Unexpected wiki proposal");
  const files = JSON.parse(gh("api", "--paginate", "--slurp", repo + "/" + path + "/files?per_page=100")).flat();
  const commits = read(path + "/commits");
  const commit = commits[0];
  if (!files.length || files.length !== pr.changed_files ||
      !files.every((file) => ["modified", "added"].includes(file.status) && journal(file.filename) && !file.previous_filename) ||
      commits.length !== 1 || commit.sha !== sha || !bot(commit.author) || !bot(commit.committer) ||
      !commit.commit.message.startsWith(title + "\n\n"))
    throw Error("Unexpected wiki files or commit");
  const audit = /^Wiki-Reconcile-Since: (\d{4}-\d{2}-\d{2})$/.exec(commit.commit.message.slice(title.length + 2));
  if (!audit) throw Error("Unexpected wiki files or commit");
  parseArgs(["--since", audit[1]]);
  const base = pr.base.sha;
  if (commit.parents.length !== 1 || commit.parents[0].sha !== base || read("git/ref/heads/main").object.sha !== base)
    return "Waiting for the wiki writer to refresh the base";
  function passing() {
    const view = JSON.parse(gh("pr", "view", String(number), "--repo", repository, "--json", "headRefOid,baseRefOid,statusCheckRollup"));
    if (view.headRefOid !== sha || view.baseRefOid !== base) return false;
    const state = gate(view.statusCheckRollup, read("actions/runs?head_sha=" + sha + "&per_page=100"));
    if (state === "failed") throw Error("Wiki PR #" + number + " has failed checks");
    return state === "passed";
  }
  if (!passing()) return "Waiting for wiki checks";
  const current = read(path);
  if (!eligible(current, repository, owner, sha) || current.base.sha !== base || current.mergeable !== true ||
      current.mergeable_state !== "clean" || !passing() || read("git/ref/heads/main").object.sha !== base)
    return "Wiki update changed or is not ready";
  gh("pr", "merge", String(number), "--repo", repository, "--merge", "--match-head-commit", sha);
  return "Merged wiki PR #" + number;
}

if (require.main === module) console.log(mergeWikiSync());
module.exports = { mergeWikiSync, gate };
