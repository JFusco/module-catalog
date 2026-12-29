import { test } from 'node:test';
import assert from 'node:assert/strict';
import config from '../.releaserc.cjs';
import { validateReleaseCommit } from '../scripts/check-release-commit.cjs';
import { analyzeCommits } from '../scripts/semantic-release-analyzer.cjs';

const options = config.plugins.find(p => Array.isArray(p) && p[0] === './scripts/semantic-release-analyzer.cjs')[1];
async function classify(subject, body) {
  assert.deepEqual(validateReleaseCommit({ subject, body }), []);
  return analyzeCommits(options, {
    cwd: process.cwd(), env: {}, logger: { log() {} },
    commits: [{ message: body ? subject + '\n\n' + body : subject, hash: '0'.repeat(40) }],
  });
}

test('intended release headers classify with and without a squash body', async () => {
  for (const [subject, expected] of [
    ['feat(agent): explain catalog matches', 'minor'],
    ['feat(agent): search by purpose', 'minor'],
    ['feat(catalog)!: add four family checks', 'major'],
    ['feat(catalog): add reviewed families', 'minor'],
  ]) {
    for (const body of ['', 'Document the public behavior and its consumer checks.']) {
      assert.equal(await classify(subject, body), expected);
    }
  }
});

test('a skip marker anywhere suppresses even a preflight-valid breaking change', async () => {
  assert.equal(await classify('feat(catalog)!: add four family checks', 'Earlier docs [skip release]'), null);
  assert.equal(await classify('docs(agent): describe checks [skip release]', ''), null);
});

test('only a breaking footer in column one raises a fix to major', async () => {
  // Exercise the parser directly. Release preflight separately rejects breaking bodies.
  for (const [indent, expected] of [['', 'major'], [' ', 'patch']]) {
    const message = `fix(api): change format\n\n${indent}BREAKING CHANGE: prior format removed`;
    const release = await analyzeCommits(options, {
      cwd: process.cwd(), env: {}, logger: { log() {} },
      commits: [{ message, hash: 'a'.repeat(40) }],
    });
    assert.equal(release, expected, JSON.stringify(message));
  }
});
