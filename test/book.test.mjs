/* the book on a screen both pages don't fit on: one page at a time, and always a whole book */
import assert from 'node:assert/strict';
import test from 'node:test';
import { BOOK, PAGE, fold, seatsOf } from '../desktop/src/pictures/book.js';
import { ONE, onePage } from '../desktop/src/pictures/one.js';

/* a canvas that only writes down what is drawn */
const drawn = [],
  filled = [];
globalThis.document ??= {
  createElement: () => ({
    getContext: () => ({
      save() {},
      restore() {},
      scale() {},
      fillRect: (...at) => filled.push(at),
      drawImage: (_, ...at) => drawn.push(at),
    }),
  }),
};
const t = x => x,
  RIGHT = PAGE.x + PAGE.w,
  both = {
    w: BOOK.w,
    h: BOOK.h,
    note: { x: RIGHT + 24, y: 120, w: 280, h: 200 },
    spots: [
      { does: { tab: 'days' }, x: 700, y: 74, w: 34, h: 40 },
      { does: { who: 'nook' }, x: 327, y: 0, w: 46, h: 48 },
      { does: { take: 'left' }, x: 60, y: 120, w: 88, h: 132 },
      { does: { take: 'right' }, x: RIGHT + 24, y: 120, w: 88, h: 132 },
    ],
  };
const names = l => l.map(s => Object.values(s.does)[0]);

test('one page has what is on it, the ribbons, the tabs, and a corner to the other one', () => {
  const [left, right] = [0, 1].map(side => onePage(both, {}, 1, side, t).p);
  assert.deepEqual(names(left.spots), ['days', 'nook', 'left', 1]);
  assert.deepEqual(names(right.spots), ['days', 'nook', 'right', -1]);
  assert.equal(left.note, undefined, 'what you write is on the right one');
  for (const { spots, note, w } of [left, right]) {
    assert.equal(w, ONE);
    for (const s of [...spots, note].filter(Boolean)) assert.ok(s.x >= 0 && s.x + s.w <= ONE, JSON.stringify(s));
  }
});
test('it is put together without a gap: the half that is bent back, the page, the edge of the book', () => {
  for (const side of [0, 1]) {
    drawn.length = filled.length = 0;
    onePage(both, {}, 1, side, t);
    const row = drawn.filter(([, y, , h]) => y <= 200 && y + h > 200).map(([, , w, , to]) => [to, to + w]);
    const bent = new Set(filled.filter(([, y, , h]) => y <= 200 && y + h > 200).map(([x]) => x));
    for (let x = 1; x < PAGE.x; x++) assert.ok(bent.has(x), `nothing at ${x}`);
    assert.equal(row[0][0], PAGE.x);
    assert.equal(row[0][1], row[1][0]);
    assert.equal(row[1][1], ONE);
  }
});
test('the corners to another day stay', () => {
  const p = { ...both, spots: [], top: { fillRect() {} } };
  fold(p, -1, PAGE.x, t);
  fold(p, 1, PAGE.x + PAGE.w * 2 - 1, t);
  for (const side of [0, 1]) assert.deepEqual(names(onePage(p, {}, 1, side, t).p.spots).sort(), [-1, 1]);
});
test('the tabs of the mascots: beside each other while there is room, then each face still shows', () => {
  const ids = n => Array.from({ length: n }, (_, i) => `m${i}`);
  for (const half of [true, false])
    for (let n = 1; n <= 16; n++)
      for (const who of ids(n)) {
        const l = seatsOf(ids(n), who, half),
          end = half ? ONE : BOOK.w,
          me = l[ids(n).indexOf(who)];
        assert.equal(me.seen, me.w, 'whoever it is about is seen as a whole');
        l.forEach(({ a, seen }, i) => {
          assert.ok(seen >= 17, `${n}: ${seen}`);
          if (l[i + 1]) assert.ok(a + seen <= l[i + 1].a, 'nobody is pressed by mistake');
        });
        assert.ok(l.at(-1).a + l.at(-1).w <= end - 30, `${n}, ${half}`);
        if (n <= 7 || !half) assert.ok(n > 13 || l.every(q => q.seen === q.w));
      }
});
