/* Small pictures: the smoke above a chimney goes, the mascot, its hat and its shadow stay */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs, tidy } from '../dist/pixel-mascots.mjs';

const boxOf = (pack, px) => {
  let [x0, x1, y0, y1] = [pack.W, 0, pack.H, 0];
  px.forEach((on, i) => {
    if (!on) return;
    const x = i % pack.W,
      y = Math.floor(i / pack.W);
    [x0, x1, y0, y1] = [Math.min(x0, x), Math.max(x1, x + 1), Math.min(y0, y), Math.max(y1, y + 1)];
  });
  return [x0, x1, y0, y1];
};

test('smoke makes nobody small, and nothing else is lost', () => {
  for (const pack of packs)
    for (const w of pack.wear) {
      const px = pack.draw(pack.states.idle[0], 0, pack.dress(w.id, pack.colours[0]?.id)),
        out = tidy(pack, px),
        [a, b] = [px, out].map(l => boxOf(pack, l)),
        gone = px.filter((v, i) => v && !out[i]).length;
      assert.equal(b[3], a[3], `${pack.id} ${w.id} stands where it stood`);
      if (pack.id !== 'nook') assert.ok(gone < 6, `${pack.id} in ${w.id} lost ${gone} pixels`);
    }
  const nook = packs.find(p => p.id === 'nook'),
    [, , top, feet] = boxOf(nook, tidy(nook, nook.draw(nook.states.idle[0], 0, nook.dress('plain'))));
  assert.ok(feet - top <= nook.body.h + 14, `nook is ${feet - top} high`);
});

test('a loose thing above, a large one and what is on the ground', () => {
  const pack = { W: 12, H: 14 },
    px = Array(12 * 14).fill(null),
    fill = (x, y, w, h) => {
      for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) px[j * 12 + i] = '#123456';
    };
  fill(3, 5, 6, 7);
  fill(5, 1, 1, 1); // a puff of smoke
  fill(4, 13, 1, 1); // a bit of its shadow
  assert.deepEqual(boxOf(pack, tidy(pack, px)), [3, 9, 5, 14]);
  fill(10, 6, 2, 3); // a thing of its own
  assert.deepEqual(boxOf(pack, tidy(pack, px)), [3, 12, 5, 14]);
});
