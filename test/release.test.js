'use strict';

// A release is described in several files. If one is missed, a package ships
// under the new version number with old contents, or CI fails after an hour.

const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const { version } = JSON.parse(read('package.json'));
const electronOf = (lock) => JSON.parse(lock).packages['node_modules/electron'].version;
const snapField = (re) => read('snap/snapcraft.yaml').match(re)[1];

const git = (...args) => execFileSync('git', args, {
  cwd: ROOT, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'],
});

test('every release file carries the version in package.json', () => {
  assert.strictEqual(JSON.parse(read('package-lock.json')).version, version, 'package-lock.json');
  assert.strictEqual(snapField(/^version: '([^']+)'/m), version, 'snap/snapcraft.yaml');
  assert.strictEqual(read('CHANGELOG.md').match(/^## \[([^\]]+)\]/m)[1], version, 'CHANGELOG.md');
  for (const id of ['com.dhivalabs.flint', 'com.dhivalabs.flintplus']) {
    const file = `packaging/flatpak/${id}.metainfo.xml`;
    assert.strictEqual(read(file).match(/<release version="([^"]+)"/)[1], version, file);
  }
});

test('the snap is built from a commit with this version and this Electron', (t) => {
  const commit = snapField(/^ +source-commit: ([0-9a-f]{40})\r?$/m);
  try {
    git('cat-file', '-e', `${commit}^{commit}`);
  } catch {
    // Only the snap job checks out the whole history. It must find the commit.
    if (process.env.FLINT_FULL_HISTORY) throw new Error(`source-commit ${commit} is not in the repository`);
    t.skip('shallow checkout without the pinned commit');
    return;
  }
  assert.strictEqual(JSON.parse(git('show', `${commit}:package.json`)).version, version);
  assert.strictEqual(electronOf(git('show', `${commit}:package-lock.json`)), electronOf(read('package-lock.json')));
});
