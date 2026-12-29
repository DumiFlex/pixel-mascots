/* What docs/MASCOTS.md says about hats: they fit from the front, from the side and when somebody looks back, and the eyes stay free */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { treasures } from '../player/treasures.js';
import { STORY_HATS, storyHat } from '../player/story-hats.js';

/* Who blinks in which picture of his idle, and in which rows: what changes there are his eyes.
   Mop has his under his hair, and Nook sits behind his glass, where no hat gets */
const BLINK = {
  cobble: [30, 60, 62],
  rollo: [30, 27, 35],
  bruno: [30, 46, 50],
  gus: [30, 45, 47],
  moby: [32, 59, 62],
  brick: [30, 67, 73],
  nimbo: [30, 64, 69],
  dunk: [30, 45, 48],
  lump: [10, 60, 64],
  noodle: [33, 47, 55],
};
/* those who are seen from the side, and from the front while they look at you */
const TURNS = ['rollo', 'bruno', 'gus', 'mop', 'dunk', 'moby'];
const HATS = [...Object.keys(STORY_HATS), 'story:pirate'];

for (const p of packs) {
  treasures(p);
  const idle = [p.states.idle].flat(2)[0],
    draw = (hat, f, x) =>
      p.draw(idle, f, { dir: p.faces, ...p.dress(hat, p.colours[0].id), gaze: { k: 1, qk: 1, x, y: 0, qx: x, qy: 0 } });

  if (BLINK[p.id])
    test(`${p.name} sees something under every hat, wherever he looks`, () => {
      const [f, top, end] = BLINK[p.id],
        wrong = [];
      for (const x of [-1, -0.5, 0, 0.5, 1]) {
        const [open, shut] = [draw(null, f - 1, x), draw(null, f, x)],
          eyes = open.flatMap((c, i) => (c !== shut[i] && i >= top * p.W && i < (end + 1) * p.W ? [i] : []));
        assert.ok(eyes.length > 3, `he blinks in picture ${f}, looking to ${x}`);
        for (const hat of HATS) {
          const [a, b] = [draw(hat, f - 1, x), draw(hat, f, x)],
            hidden = eyes.filter(i => a[i] === b[i]).length;
          if (hidden > eyes.length * 0.2) wrong.push(`${hat}, looking to ${x}: ${hidden} of ${eyes.length}`);
        }
      }
      assert.deepEqual(wrong, []);
    });

  test(`the hats of ${p.name} sit on him`, () => {
    const { W, H } = p,
      wrong = [];
    for (const hat of HATS)
      for (const x of [-1, -0.5, 0, 0.5, 1]) {
        const d = draw(hat, 0, x),
          bare = draw(null, 0, x),
          seen = new Set(),
          todo = [bare.findIndex((c, i) => c && c === d[i] && i > W * H * 0.6 && d[i + 1] && d[i - 1])];
        while (todo.length) {
          const i = todo.pop();
          if (seen.has(i) || !d[i]) continue;
          seen.add(i);
          todo.push(i - 1, i + 1, i - W, i + W);
        }
        const loose = d.filter((c, i) => c && c !== bare[i] && !seen.has(i)).length;
        if (loose) wrong.push(`${hat}, looking to ${x}: ${loose} pixels beside him`);
      }
    assert.deepEqual(wrong, []);
  });
}

test('who turns to you turns his hat as well, and it sits in the middle', () => {
  for (const id of Object.keys(STORY_HATS))
    for (const who of TURNS) {
      const p = storyHat(id.slice(6), who);
      assert.ok(p.front, `${id} of ${who} from the front`);
      assert.notDeepEqual(p.front.px, p.px, `${id} of ${who} is another picture from the front`);
      assert.ok(Math.abs(p.front.pin[0] - (p.front.w - 1) / 2) <= 1, `${id} of ${who} in the middle`);
    }
});
