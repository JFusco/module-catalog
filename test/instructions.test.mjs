import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);

function agreement(name) {
  const path = new URL(name, root);
  assert.ok(lstatSync(path).isFile(), name);
  return readFileSync(path, 'utf8');
}

function importsAgreement(text) {
  const first = text.replace(/<!--[\s\S]*?-->/g, ' ').trim().split(/\r?\n/)[0];
  return first.trim() === '@AGENTS.md';
}

test('the shared root agreement is active for both clients', () => {
  assert.ok(agreement('AGENTS.md').trim());
  assert.equal(lstatSync(new URL('AGENTS.override.md', root), { throwIfNoEntry: false }), undefined);
  assert.ok(importsAgreement(agreement('CLAUDE.md')));
});

test('an example or a parent import cannot replace the sibling import', () => {
  assert.ok(importsAgreement('<!-- managed -->\n@AGENTS.md\n'));
  assert.ok(!importsAgreement('@AG<!-- split -->ENTS.md'));
  assert.ok(!importsAgreement(''));
  assert.ok(!importsAgreement('```\n@AGENTS.md\n```'));
  assert.ok(!importsAgreement('@../AGENTS.md'));
  assert.ok(!importsAgreement('<!--\n@AGENTS.md\n-->'));
});

// Check the local routes used by this guide, including its workflow anchors.
function brokenRoutes(guide) {
  const text = guide.replace(/<!--[\s\S]*?-->/g, ' ');
  const headings = new Set([...text.matchAll(/^#+ (.+)$/gm)].map(([, title]) =>
    '#' + title.toLowerCase().replace(/[^\w -]/g, '').replaceAll(' ', '-')));
  const links = [...text.matchAll(/\[[^\]\n]+\]\(([^)\n]+)\)/g)].map(match => match[1]);
  return links.filter(link => {
    if (link.startsWith('#')) return !headings.has(link);
    if (/^https?:\/\//.test(link)) return false;
    const path = new URL(link, root);
    return !path.href.startsWith(root.href) || !lstatSync(path, { throwIfNoEntry: false })?.isFile();
  });
}

test('local catalog and workflow links resolve from the root', () => {
  assert.deepEqual(brokenRoutes(agreement('AGENTS.md')), []);
  assert.deepEqual(brokenRoutes('## Git flow\n[Git](#git-flow) [Catalog](catalog/modules.json)'), []);
  assert.deepEqual(brokenRoutes('[Missing](absent.md) [Missing](#absent)'), ['absent.md', '#absent']);
});
