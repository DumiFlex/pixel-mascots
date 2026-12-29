/* How fast a window moves, from a few looks at it: whoever stands on it holds on, or doesn't. How it looks is not to be tested here */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createDesk } from '../desktop/src/desk.js';

const PULL = 2300; // as in desktop/src/life.js

function windows(t) {
  let clock = 5000;
  t.mock.method(performance, 'now', () => clock);
  globalThis.document = { createElement: () => ({ style: {}, remove() {} }) };
  t.after(() => delete globalThis.document);
  const box = () => ({ style: {}, appendChild: e => e, getBoundingClientRect: () => ({ left: 0, top: 0 }) }),
    desk = createDesk({ layer: box(), marks: box() });
  /* the window at x, ms after the last time something was sent, and since ms after the look before */
  return (x, ms, since = ms) => {
    clock += ms;
    const { moved } = desk.take({
      w: 1000,
      h: 700,
      at: [0, 0],
      since,
      screens: [],
      floors: [],
      ceilings: [],
      edges: [{ key: 'w1', win: 1, x0: x, x1: x + 400, y: 300, all: [x, x + 400] }],
    });
    return Math.max(0, ...moved.map(l => Math.hypot(l.vx, l.vy)));
  };
}

test('a short yank out of rest is as fast as it is, also when nobody looked at its beginning', t => {
  const at = windows(t);
  at(80, 0);
  /* 420 px in 94 ms, and the first look comes 60 ms into it */
  assert.equal(at(348, 2000, 60), 0, 'one look isn’t enough');
  assert.ok(at(420, 16) > PULL);
});
test('a window that is only put somewhere else throws nobody off', t => {
  const at = windows(t);
  at(80, 0);
  assert.equal(at(980, 2000, 60), 0);
  assert.ok(at(981, 16) < PULL, 'not when its edge settles either');
});
test('a slow ride stays slow', t => {
  const at = windows(t);
  at(80, 0);
  at(90, 2000, 60);
  for (let i = 1; i < 10; i++) assert.ok(at(90 + i * 8, 16) < 700);
});
