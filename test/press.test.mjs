import test from 'node:test';
import assert from 'node:assert/strict';
import { presses } from '../desktop/main/press.js';

const told = (...l) => {
  let asked = 0;
  return { now: () => (asked++, l.shift() ?? false), asked: () => asked };
};

test('a press counts once, however long the button is held', () => {
  const b = presses(told(false, true, true, false, true).now);
  b.watch(true);
  assert.deepEqual([1, 2, 3, 4, 5].map(b.fresh), [false, true, false, false, true]);
});

test('the press that opened it is not one beside it', () => {
  const b = presses(told(true, true, false, true).now);
  b.watch(true);
  assert.deepEqual([1, 2, 3, 4].map(b.fresh), [false, false, false, true]);
});

test('nobody is asked about buttons while nothing is open', () => {
  const x = told(true, true),
    b = presses(x.now);
  assert.equal(b.fresh(), false);
  b.watch(true);
  b.watch(false);
  assert.equal(b.fresh(), false);
  assert.equal(x.asked(), 0);
});
