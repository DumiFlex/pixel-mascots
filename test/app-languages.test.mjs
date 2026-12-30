/* The desktop app speaks the languages of the plugin: on its pages, and in the menu by the clock */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SAYS, TONGUES, dayIn, saysIn, tongueOf } from '../desktop/main/tongue.js';
import { cleanOwn } from '../desktop/main/files.js';
import { LINUX, MAC, NO_OVER, NO_WINDOWS, WORDS } from '../desktop/src/words.js';

const IDS = Object.keys(TONGUES).filter(id => id !== 'en'),
  read = p => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8')),
  places = s => (s.match(/\{\w+\}/g) || []).sort().join(),
  lines = s => s.split('|').length,
  PARTS = { words: WORDS, linux: LINUX, mac: MAC, noWindows: NO_WINDOWS, noOver: NO_OVER };

test('it speaks what the plugin speaks', () => {
  for (const id of IDS) assert.ok(read(`../plugin/src/lang/${id}.json`).words, id);
  assert.equal(IDS.length, 7);
});
for (const id of IDS)
  test(`${id}: every word of the app is there, with its places and as many lines`, () => {
    const mine = read(`../desktop/src/lang/${id}.json`);
    assert.deepEqual(Object.keys(mine).sort(), [...Object.keys(PARTS), 'texts'].sort());
    for (const [part, english] of Object.entries(PARTS)) {
      assert.deepEqual(Object.keys(mine[part]).sort(), Object.keys(english).sort(), part);
      for (const [k, v] of Object.entries(english)) {
        assert.ok(mine[part][k].trim(), k);
        assert.equal(places(mine[part][k]), places(v), k);
        assert.equal(lines(mine[part][k]), lines(v), k);
      }
    }
  });
test('the menu by the clock and the questions are in all of them', () => {
  for (const id of IDS) {
    assert.deepEqual(Object.keys(SAYS[id]).sort(), Object.keys(SAYS.en).sort(), id);
    for (const [k, v] of Object.entries(SAYS.en)) {
      assert.ok(SAYS[id][k].trim(), `${id} ${k}`);
      assert.equal(places(SAYS[id][k]), places(v), `${id} ${k}`);
    }
  }
  assert.equal(saysIn('en', 'focus', { n: 25 }), 'Focus for 25 minutes');
  assert.match(dayIn('en', +new Date(2026, 11, 30, 12)), /^30\/12\/2026$/);
});
test('yours comes first, then the first of the system’s it knows, then English', () => {
  assert.equal(tongueOf('ja', ['de-DE']), 'ja');
  assert.equal(tongueOf('', ['nl-NL', 'pt-BR', 'en-US']), 'pt');
  assert.equal(tongueOf('', ['zh_CN']), 'zh');
  assert.equal(tongueOf('', ['nl']), 'en');
  assert.equal(tongueOf('constructor', []), 'en');
  assert.equal(cleanOwn({ language: 'ru' }).language, 'ru');
  assert.equal(cleanOwn({ language: 'xx' }).language, '');
  assert.equal(cleanOwn({}).language, '');
});
