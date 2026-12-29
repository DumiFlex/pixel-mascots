import test from 'node:test';
import assert from 'node:assert/strict';
import { ICONS, iconOf, seatOf, snackFor } from '../desktop/src/quick.js';

const work = { x0: 0, y0: 0, x1: 1920, y1: 1040 },
  card = { w: 290, h: 250 };
const inside = ([x, y]) => x >= 0 && y >= 0 && x + card.w <= work.x1 && y + card.h <= work.y1;

test('the card sits over the head, and its dots stay free', () => {
  const [x, y] = seatOf(card, { x: 900, half: 40, y0: 960, y1: 1040 }, work);
  assert.equal(x, 755);
  assert.ok(y + card.h <= 960 - 30);
});

test('at the ceiling it hangs under it, and in between beside it', () => {
  const [, y] = seatOf(card, { x: 900, half: 40, y0: 0, y1: 80 }, work);
  assert.ok(y >= 110);
  const low = { ...work, y1: 420 },
    [x] = seatOf(card, { x: 900, half: 40, y0: 170, y1: 250 }, low);
  assert.ok(x >= 940);
  const [left] = seatOf(card, { x: 1870, half: 40, y0: 170, y1: 250 }, low);
  assert.ok(left + card.w <= 1830);
});

test('all of it is on the screen, wherever somebody stands', () => {
  for (const x of [0, 20, 960, 1900, 1920])
    for (const y1 of [80, 200, 500, 700, 1040]) {
      const at = seatOf(card, { x, half: 40, y0: y1 - 80, y1 }, work);
      assert.ok(inside(at), `${x}, ${y1}: ${at}`);
    }
});

test('a click gives what it has most of, and never what isn’t there', () => {
  const pack = { id: 'bruno', foods: [{ id: 'a' }, { id: 'b' }, { id: 'c' }] },
    own = n => ({ snacks: n, bought: [], wear: {}, xp: 0 });
  assert.equal(snackFor(pack, own({ a: 1, b: 4 }), { unlocked: true })?.id, 'b');
  assert.equal(snackFor(pack, own({ a: 0 }), { unlocked: true }), null);
});

test('the pictures are whole, and seen on a light and a dark card', () => {
  for (const [name, rows] of Object.entries(ICONS)) {
    assert.equal(rows.length, 11, name);
    for (const r of rows) assert.equal(r.length, 12, name);
    for (const ink of ['rgb(26, 26, 30)', 'rgba(240, 240, 245, 0.95)']) {
      const { px } = iconOf(name, ink);
      assert.equal(px.length, 132);
      assert.ok(
        px.every(c => c === null || /^#[0-9a-f]{6}$/.test(c)),
        name,
      );
    }
  }
  assert.ok(!iconOf('away', 'rgb(240, 240, 245)').px.includes('#fffdf7'));
});
