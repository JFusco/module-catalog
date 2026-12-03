import assert from 'node:assert/strict';
import test from 'node:test';
import { resolvePublishedRelease } from '../scripts/resolve-published-release.cjs';

const input = {
  tag: 'v1.0.0',
  repository: 'JFusco/module-catalog',
  packageName: 'module-catalog',
};
const revision = '5eb6a3e44ae20e715ecd4363aefb0fb65eb6b0ac';
const published = { tagName: input.tag, isDraft: false };
const manifest = { name: input.packageName, version: '1.0.0' };

test('resolves a published tag and verifies its npm commit', () => {
  const calls = [];
  const responses = [JSON.stringify(published), revision, JSON.stringify(manifest), revision];
  const resolved = resolvePublishedRelease(input, (command, args) => {
    calls.push([command, ...args]);
    return responses.shift() + '\n';
  });

  assert.equal(resolved, revision);
  assert.deepEqual(calls, [
    ['gh', 'release', 'view', 'v1.0.0', '--repo', input.repository, '--json', 'tagName,isDraft'],
    ['git', 'rev-parse', '--verify', 'refs/tags/v1.0.0^{commit}'],
    ['git', 'show', `${revision}:package.json`],
    ['npm', 'view', 'module-catalog@1.0.0', 'gitHead'],
  ]);
});

test('rejects missing tags and refs before looking up a release', () => {
  for (const tag of ['', 'main', '--help', 'v1.0.0\n']) {
    assert.throws(
      () => resolvePublishedRelease({ ...input, tag }, () => assert.fail('unexpected command')),
      /Enter an existing release tag/,
    );
  }
});

test('rejects tags without a matching published GitHub release', () => {
  for (const release of [{ ...published, isDraft: true }, { ...published, tagName: 'v2.0.0' }]) {
    assert.throws(
      () => resolvePublishedRelease(input, (command) => {
        assert.equal(command, 'gh');
        return JSON.stringify(release);
      }),
      /must be a published GitHub release/,
    );
  }
});

test('rejects a tag with the wrong package identity before looking it up on npm', () => {
  for (const wrong of [{ ...manifest, name: 'another-package' }, { ...manifest, version: '2.0.0' }]) {
    const responses = [JSON.stringify(published), revision, JSON.stringify(wrong)];
    assert.throws(
      () => resolvePublishedRelease(input, (command) => {
        assert.notEqual(command, 'npm');
        return responses.shift();
      }),
      /must match module-catalog@1\.0\.0/,
    );
  }
});

test('rejects an npm publication with a missing or different revision', () => {
  for (const npmRevision of ['', '0'.repeat(40)]) {
    const responses = [JSON.stringify(published), revision, JSON.stringify(manifest), npmRevision];
    assert.throws(
      () => resolvePublishedRelease(input, () => responses.shift()),
      /must match the tagged revision/,
    );
  }
});
