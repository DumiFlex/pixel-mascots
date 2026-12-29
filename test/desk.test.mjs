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

/* the picture frame and the panel */
function ours(t) {
  let clock = 5000;
  t.mock.method(performance, 'now', () => clock);
  const made = [];
  globalThis.document = {
    createElement: () => {
      const e = { style: {}, there: true, remove: () => (e.there = false) };
      made.push(e);
      return e;
    },
  };
  t.after(() => delete globalThis.document);
  const box = () => ({ style: {}, appendChild: e => e, getBoundingClientRect: () => ({ left: 0, top: 0 }) }),
    desk = createDesk({ layer: box(), marks: box() }),
    survey = { w: 1000, h: 700, at: [0, 0], since: 60, floors: [], ceilings: [], edges: [] };
  desk.take({ ...survey, screens: [{ id: 'a', x0: 0, y0: 0, x1: 1000, y1: 700, work: { x0: 0, y0: 0, x1: 1000, y1: 660 } }] });
  return { desk, survey, pass: ms => (clock += ms), made };
}
const things = desk => desk.places.find(p => p.id === 'things').elements();

test('something of ours is a place to stand for as long as it is there', t => {
  const { desk, survey } = ours(t);
  assert.equal(things(desk).length, 0);
  desk.stand('frame', { x0: 100, x1: 280, y: 480 });
  assert.equal(things(desk).length, 1);
  assert.equal(things(desk)[0].style.top, '480px');
  /* the windows are looked at all the time, and that is none of them */
  desk.take({ ...survey, screens: desk.screens() });
  assert.equal(things(desk).length, 1);
  desk.stand('frame', null);
  assert.equal(things(desk).length, 0);
});
test('there is no room on it right under the top of the screen', t => {
  const { desk } = ours(t);
  desk.stand('frame', { x0: 100, x1: 280, y: 480 });
  assert.equal(desk.stand('frame', { x0: 100, x1: 280, y: 20 }), null);
  assert.equal(things(desk).length, 0);
});
test('carried about slowly they hold on, and with a yank they don’t', t => {
  const { desk, pass } = ours(t),
    at = x => desk.stand('frame', { x0: x, x1: x + 180, y: 480 });
  at(100);
  assert.equal(at(100).moved, false);
  pass(3000);
  let most = 0;
  for (let i = 1; i < 12; i++, pass(16)) {
    const l = at(100 + i * 8);
    assert.ok(l.moved);
    most = Math.max(most, Math.hypot(l.vx, l.vy));
  }
  assert.ok(most < 700, `${most}`);
  pass(3000);
  most = 0;
  for (let i = 1; i < 8; i++, pass(16)) most = Math.max(most, at(188 + i * 60).vx);
  assert.ok(most > PULL, `${most}`);
});
