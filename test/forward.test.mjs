/* The website's old address: every page sends you to the same one at the new address */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { HOME, forward } from '../tools/forward.mjs';

const root = new URL('..', import.meta.url),
  pages = new URL('site/pages/', root);

test('every page forwards to itself and keeps its title', () => {
  for (const page of readdirSync(pages)) {
    const html = readFileSync(new URL(page, pages), 'utf8'),
      f = forward(page, html),
      to = HOME + (page === 'index.html' ? '' : page);
    assert.ok(f.includes(`content="0; url=${to}"`) && f.includes(`rel="canonical" href="${to}"`), page);
    assert.ok(f.includes(/<title>[^<]*<\/title>/.exec(html)[0]), page);
    assert.ok(f.includes(`data-to="${HOME}"`) && f.includes('site/forward.js'), page);
  }
  assert.ok(forward('404.html', '').includes(`url=${HOME}"`));
});

test('nothing links to the old address any more', () => {
  const files = execFileSync('git', ['grep', '-lI', 'dumiflex\\.github\\.io/pixel-mascots/'], { cwd: root, encoding: 'utf8' });
  assert.deepEqual(files.trim().split('\n'), ['plugin/CHANGELOG.md']);
});
