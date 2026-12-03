'use strict';

const fs = require('node:fs');
const { execFileSync } = require('node:child_process');

function resolvePublishedRelease({ tag, repository, packageName }, run = execFileSync) {
  if (typeof tag !== 'string' || !/^v\d+\.\d+\.\d+(?:-[\da-zA-Z-]+(?:\.[\da-zA-Z-]+)*)?$/.test(tag)) {
    throw new Error('Enter an existing release tag such as v1.0.0.');
  }

  const query = (command, args) =>
    run(command, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim();
  const release = JSON.parse(query('gh', [
    'release', 'view', tag, '--repo', repository, '--json', 'tagName,isDraft',
  ]));
  if (release.tagName !== tag || release.isDraft !== false) {
    throw new Error(`${tag} must be a published GitHub release.`);
  }

  const revision = query('git', ['rev-parse', '--verify', `refs/tags/${tag}^{commit}`]);
  const { name, version } = JSON.parse(query('git', ['show', `${revision}:package.json`]));
  if (name !== packageName || tag !== `v${version}`) {
    throw new Error(`The package at ${tag} must match ${packageName}@${tag.slice(1)}.`);
  }

  const npmRevision = query('npm', ['view', `${name}@${version}`, 'gitHead']);
  if (npmRevision !== revision) {
    throw new Error(`The npm publication for ${name}@${version} must match the tagged revision.`);
  }
  return revision;
}

if (require.main === module) {
  const { name: packageName } = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const tag = process.env.RELEASE_TAG;
  const revision = resolvePublishedRelease({ tag, packageName, repository: process.env.GITHUB_REPOSITORY });
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `revision=${revision}\n`);
  console.log(`Verified ${packageName} ${tag} at ${revision}.`);
}

module.exports = { resolvePublishedRelease };
