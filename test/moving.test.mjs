/* Where the panel of the desktop app is, once you have dragged it */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { CORNER, placeIn, placeOf, wayOut } from '../desktop/src/moving.js';

test('a place is a part of the room there is, and close to a side is at it', () => {
  const size = [420, 740],
    all = [1920, 1040];
  assert.deepEqual(placeOf([1488, 288], size, all), CORNER);
  assert.deepEqual(placeOf([12, 68], size, all), [0, 0]);
  assert.deepEqual(placeOf([-500, 5000], size, all), [0, 1], 'never outside');
  assert.deepEqual(placeOf([750, 178], size, all), [0.5, 0.5]);
  assert.deepEqual(placeOf([1470, 284], size, all), [1, 1]);
  assert.deepEqual(placeOf([300, 68], size, [1366, 768])[1], 1, 'as high as the screen: only across');
});
test('nonsense from a file is the corner', () => {
  for (const x of [null, [], [2, 0], ['0', 0], [NaN, 0], [0.5]]) assert.equal(placeIn(x), CORNER);
  assert.deepEqual(placeIn([0, 0.25]), [0, 0.25]);
});
test('who is in its way runs out on the closer side with room', () => {
  const s = { x0: 0, x1: 1920 },
    way = (x, x0) => wayOut(x, { x0, x1: x0 + 420 }, s, 160);
  assert.equal(way(1700, 1488), -1);
  assert.equal(way(100, 12), 1);
  assert.deepEqual([way(800, 750), way(1100, 750)], [-1, 1]);
  assert.equal(wayOut(200, { x0: 100, x1: 500 }, { x0: 0, x1: 600 }, 160), 0, 'nowhere to go');
});

test('the app needs nothing that is not packed into it', () => {
  const dir = new URL('../desktop/main/', import.meta.url);
  for (const f of readdirSync(dir).filter(f => /\.c?js$/.test(f)))
    assert.doesNotMatch(readFileSync(new URL(f, dir), 'utf8'), /(from |require\(|import\()'\.\.\//, f);
});
