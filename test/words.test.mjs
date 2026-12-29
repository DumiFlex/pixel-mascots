/* The player speaks for itself: without a `t` it says everything in English, and the example on the website runs as it stands there */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { setTimeout as rest } from 'node:timers/promises';
import * as page from '../claude/src/page.js';
import { PLAIN, plain } from '../player/words.js';

const root = new URL('../', import.meta.url),
  read = p => readFileSync(new URL(p, root), 'utf8').replace(/\r\n/g, '\n'),
  files = readdirSync(new URL('player/', root), { recursive: true }).filter(f => f.endsWith('.js') && f !== 'words.js'),
  code = files.map(f => read(`player/${f}`)).join('\n'),
  bare = ['board.js', 'games.js', 'pet.js', 'post.js', 'spot.js', 'store.js'].map(f => read(`player/${f}`)).join('\n'); // here it is `t` or `word` alone

test('every word the player asks for is there, and none too many', () => {
  /* t('key'), t(a ? 'one' : 'other'), word('key'), words('key'), and what the list of wishes names */
  const asked = new Set(
    [...code.matchAll(/\.(?:t|words?)\(([^,()]*)/g), ...bare.matchAll(/(?<![\w$.])(?:t|word)\(([^,()]*)/g)].flatMap(m =>
      [...m[1].matchAll(/(?<!=== )'(\w+)'/g)].map(x => x[1]),
    ),
  );
  for (const [, k] of code.matchAll(/\b(?:words|all): '(wish\w+)'/g)) asked.add(k);
  assert.deepEqual(
    [...asked].filter(k => !PLAIN[k]),
    [],
    'put it into player/words.js',
  );
  const made = /^(did_|game_sign)/; // from the kind of memory and the number of the sign
  assert.deepEqual(
    Object.keys(PLAIN).filter(k => !asked.has(k) && !made.test(k)),
    [],
    'nobody says these anymore',
  );
});

test('places are filled in, and a key nobody knows is left out', () => {
  assert.equal(plain('open', { name: 'Gus' }), "Open Gus's panel");
  assert.equal(plain('nothingLikeIt'), '');
});

test('the example on a mascot’s page runs as it stands there', async t => {
  for (const [k, v] of Object.entries(page))
    Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
  Object.assign(page.document, { head: { append() {} }, querySelectorAll: () => [], getElementById: () => page.layer });
  Object.assign(page.layer.style, { width: '900px', height: '600px' });
  const shown = read('site/pages/gus.html')
    .match(/<pre id="code">([^]*?)<\/pre>/)[1]
    .replace(/&(lt|gt|amp|quot);/g, (_, k) => ({ lt: '<', gt: '>', amp: '&', quot: '"' })[k]);
  assert.match(shown, /import .* from '\.\/pixel-mascots\.mjs'/);
  const kit = await import('../dist/pixel-mascots.mjs'),
    wrong = t.mock.method(console, 'error', () => {}),
    run = new Function('kit', shown.replace(/import (.*) from '.*';/, 'const $1 = kit;') + '\nreturn mascots;'),
    mascots = run(kit);
  for (let i = 0; i < 20; i++) {
    await rest(15);
    page.run();
  }
  assert.equal(mascots.world.pets.length, 1);
  assert.equal(mascots.world.pets[0].hit.ariaLabel, "Open Gus's panel");
  assert.equal(wrong.mock.callCount(), 0, String(wrong.mock.calls[0]?.arguments));
});
