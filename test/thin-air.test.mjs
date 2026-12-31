/* Nothing comes out of thin air and nothing melts into it: whole things that stand free of everybody
   may not be there from one picture to the next. These are the places where it once went wrong. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';

const NEAR = 6; // how far something may move from one picture to the next and still be the same thing
const SMALL = 28; // sparks, drops and flakes may come and go

/* The biggest thing in `now` with nothing near it in `then`. What touches the upper or the lower edge comes from outside. */
const alone = ({ W, H }, now, then) => {
  const seen = new Uint8Array(W * H);
  let most = 0;
  const round = (i, r, hit) => {
    const x = i % W,
      y = (i / W) | 0;
    for (let v = Math.max(0, y - r); v <= Math.min(H - 1, y + r); v++)
      for (let u = Math.max(0, x - r); u <= Math.min(W - 1, x + r); u++) if (hit(v * W + u)) return true;
    return false;
  };
  for (let s = 0; s < W * H; s++) {
    if (!now[s] || seen[s]) continue;
    const thing = [s];
    seen[s] = 1;
    for (const i of thing)
      round(i, 1, j => {
        if (now[j] && !seen[j]) {
          seen[j] = 1;
          thing.push(j);
        }
      });
    if (thing.length <= most) continue;
    if (thing.some(i => i < 3 * W || i >= (H - 3) * W)) continue;
    if (!thing.some(i => round(i, NEAR, j => then[j]))) most = thing.length;
  }
  return most;
};

/* who, what, from which picture to which */
const FREE = [
  ['bruno', 'boom', 52, 58],
  ['brick', 'thinker', 73, 78],
  ['brick', 'thinker', 146, 153],
  ['nimbo', 'starry', 196, 202],
  ['nimbo', 'ballad', 112, 122],
  ['nimbo', 'lowbatt', 46, 60],
  ['nimbo', 'lowbatt', 100, 118],
  ['nook', 'train', 28, 40],
  ['nook', 'train', 184, 200],
  ['gus', 'ring', 118, 126],
  ['nook', 'sudo', 142, 158],
  ['bruno', 'fanfare', 0, 14],
  ['bruno', 'fanfare', 172, 183],
];
for (const [id, move, from, to] of FREE)
  test(`${id}: everything in ${move} comes from somewhere, pictures ${from} to ${to}`, () => {
    const p = packs.find(p => p.id === id);
    let was = p.draw(move, from, {});
    for (let f = from + 1; f <= to; f++) {
      const is = p.draw(move, f, {});
      assert.ok(alone(p, is, was) <= SMALL, `picture ${f}: something is there at once`);
      assert.ok(alone(p, was, is) <= SMALL, `picture ${f}: something is gone at once`);
      was = is;
    }
  });

test('Gus pulls the megaphone out from under his wing bit by bit', () => {
  const p = packs.find(p => p.id === 'gus'),
    own = new Set(p.draw('loud', 0, {}).filter(Boolean)),
    seen = f => p.draw('loud', f, {}).filter(c => c && !own.has(c)).length;
  let was = 0;
  for (let f = 8; f <= 15; f++) {
    const is = seen(f);
    assert.ok(is - was < 100, `picture ${f}: the megaphone is there at once`);
    was = is;
  }
  assert.ok(was > 150, 'he has it');
});

/* What somebody holds or wears for one animation only: it is taken out when the animation begins and put away after it.
   In the first picture of the change most of it may not be there yet, and before the last one most of it has gone. */
const OWN = [
  ['dunk', 'fiddle'],
  ['noodle', 'tunes'],
  ['mop', 'tunes'],
  ['bruno', 'trumpet'],
  ['cobble', 'guitar'],
];
for (const [id, move] of OWN)
  test(`${id}: what ${move} needs is taken out and put away`, () => {
    const p = packs.find(p => p.id === id),
      idle = p.draw('idle', 4, {}),
      known = new Set(idle.filter(Boolean)),
      own = d => d.filter(c => c && !known.has(c)).length,
      there = p.draw(move, 4, {}),
      all = own(there);
    assert.ok(all > 10, 'it can be seen');
    assert.ok(own(p.draw(move, 0, { from: idle, mix: 0.2 })) < all * 0.8, 'it is there at once');
    assert.ok(own(p.draw('idle', 3, { from: there, mix: 0.8 })) < all * 0.8, 'it is still there just before the end');
    assert.ok(own(p.draw('idle', 0, { from: there, mix: 0.2 })) > all * 0.2, 'it is gone at once');
  });
