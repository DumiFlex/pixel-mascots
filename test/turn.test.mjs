/* a page that is turned lifts towards you and comes down on the other side, and the book opens in both widths */
import assert from 'node:assert/strict';
import test from 'node:test';
import { BOOK } from '../desktop/src/pictures/book.js';
import { ONE } from '../desktop/src/pictures/one.js';
import { roomOf, swingOne, swingOpen, turnOne, turnPage } from '../desktop/src/pictures/turn.js';

const A = { name: 'a' },
  B = { name: 'b' },
  FLAT = 362, // how tall a page is that lies there
  SPINE = { both: 355, one: 26 },
  cover = { im: A, h: BOOK.h, k: 1 };
/* writes down each column of whatever stands up, in the order it is drawn, and when the book itself was drawn */
const paper = () => {
  const l = [];
  return {
    l,
    save() {},
    restore() {},
    beginPath() {},
    rect() {},
    clip() {},
    fillRect() {},
    drawImage: (im, ...at) =>
      l.push(at.length === 8 ? { im: im.name, x: at[4], y: at[5], h: at[7] } : { book: im.name, x: at[0] }),
  };
};
const draw = (how, ...rest) => {
  const x = paper();
  how(x, 1, ...rest);
  return { all: x.l, cols: x.l.filter(c => c.im) };
};
const Q = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];

for (const [what, how, spine] of [
  ['both pages', turnPage, SPINE.both],
  ['one page', turnOne, SPINE.one],
])
  test(`${what}: the free edge comes towards you, forwards and backwards`, () => {
    for (const dir of [1, -1]) {
      const tallest = Q.map(q => Math.max(0, ...draw(how, A, B, q, dir).cols.map(c => c.h)));
      assert.ok(Math.max(...tallest) > FLAT * 1.12, `it only got to ${Math.max(...tallest)}`);
      for (const q of Q) {
        const { cols } = draw(how, A, B, q, dir),
          near = cols.filter(c => Math.abs(c.x - spine) < 4);
        /* unless it stands on end and its free edge is right in front of that */
        if (new Set(cols.map(c => c.x)).size > 150)
          for (const c of near) assert.ok(Math.abs(c.h - FLAT) < 14, 'where it is held it stays on the book');
        for (const c of cols) assert.ok(c.h >= FLAT * 0.8, 'nothing sinks into the book');
      }
    }
  });

test('both pages: what is on the right goes over to the left, and the back of it is the next page', () => {
  const side = q => draw(turnPage, A, B, q, 1).cols;
  assert.ok(side(0.15).every(c => c.im === 'a' && c.x >= SPINE.both - 1));
  assert.ok(side(0.95).every(c => c.im === 'b' && c.x <= SPINE.both));
  const back = q => draw(turnPage, A, B, q, -1).cols;
  assert.ok(back(0.15).every(c => c.im === 'a' && c.x <= SPINE.both));
  assert.ok(back(0.95).every(c => c.im === 'b' && c.x >= SPINE.both - 1));
});

test('one page: the first and the last moment show the page that lies there, without a flash of the other', () => {
  for (const dir of [1, -1])
    for (const [q, is] of [
      [0, 'a'],
      [1, 'b'],
    ]) {
      const { all } = draw(turnOne, A, B, q, dir);
      assert.equal(all.at(-1).im || all.at(-1).book, is, `dir ${dir}, q ${q}`);
    }
});

test('the cover swings open in both widths, stays within its canvas, and is gone at the end', () => {
  for (const [how, one] of [
    [swingOpen, false],
    [swingOne, true],
  ]) {
    const room = roomOf(one);
    assert.ok(Math.max(...Q.map(q => Math.max(0, ...draw(how, cover, B, q).cols.map(c => c.h)))) > BOOK.tall * 1.12);
    for (const q of Q)
      for (const c of draw(how, cover, B, q).cols) {
        assert.ok(c.y >= -room.y && c.y + c.h <= BOOK.h + room.y, `${how.name} ${q}: ${c.y} ${c.h}`);
        assert.ok(c.x >= -room.x && c.x < (one ? ONE : BOOK.w) + room.x, `${how.name} ${q}: ${c.x}`);
      }
    const end = draw(how, cover, B, 1).all;
    assert.equal(Math.abs(end.findLast(c => c.book)?.x), 0, 'the pages end where they stay');
  }
});
