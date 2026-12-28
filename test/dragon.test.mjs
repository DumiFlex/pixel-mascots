/* The dragon walks like a dog: a foot that is on the ground stays where it is while he moves over it, and one that is in the air
   goes the way he goes. His picture looks to the left, so that way is the smaller x. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { GAITS, H, Lance, W, draw, footOf, roundOf } from '../player/dragon.js';

const FEET = [
  [true, false],
  [true, true],
  [false, false],
  [false, true],
];

for (const gait of Object.keys(GAITS)) {
  test(`${gait}: feet on the ground don't slide, feet in the air go forward`, () => {
    const N = 400;
    for (const foot of FEET) {
      let ground = 0,
        forward = 0;
      for (let i = 0; i < N; i++) {
        const [a, up] = footOf({ gait, step: i / N }, ...foot),
          [b, next] = footOf({ gait, step: (i + 1) / N }, ...foot);
        if (!up && !next) {
          ground++;
          assert.ok(Math.abs(b - a - roundOf(gait) / N) < 1e-6, `slides at ${i / N}`);
        } else if (up && next) forward += b - a;
      }
      assert.ok(ground > N * (GAITS[gait].on - 0.02));
      assert.ok(forward < -GAITS[gait].reach, 'a lifted foot goes to where he is going');
    }
  });
}

test('a walk has four beats and three feet on the ground or two', () => {
  for (let i = 0; i < 64; i++) {
    const down = FEET.filter(foot => !footOf({ gait: 'walk', step: i / 64 }, ...foot)[1]).length;
    assert.ok(down >= 2 && down <= 3, `${down} at ${i / 64}`);
  }
});

test('nothing of him, his tongue or what he carries is cut off by the edge of his picture', () => {
  const poses = [];
  for (const bow of [0, 1])
    for (const tongue of ['', 'out', 'side', 'lick'])
      for (const flap of [-1, 0, 0.5, 1])
        for (const wag of [-1, 1]) for (const up of [-1, 1]) poses.push({ bow, tongue, flap, wag, up });
  for (const hold of ['log', 'lance'])
    for (const bow of [0, 1]) for (const yaw of [undefined, 0, 0.4, 0.8, 1.2, 1.57, 2, 2.6, 3.14]) poses.push({ hold, bow, yaw });
  for (const pose of poses) {
    const { px } = draw(pose);
    for (let y = 0; y < H; y++) assert.ok(!px[y * W] && !px[y * W + W - 1], `cut at the side: ${JSON.stringify(pose)}`);
    for (let x = 0; x < W; x++) assert.ok(!px[x], `cut at the top: ${JSON.stringify(pose)}`);
  }
});

test('the lance is seen until the screen ends, not only over what they stand on', () => {
  const style = {},
    ctx = { putImageData() {}, createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) },
    s = {
      u: 2,
      ground: { x0: 200, x1: 600, y: 300 },
      world: { view: () => ({ x0: 0, y0: 0, x1: 1000, y1: 400 }) },
      prop: () => ({ el: { style, getContext: () => ctx } }),
    },
    pole = new Lance(s, []),
    cut = x => (pole.show(x, 200, 0), style.clipPath.match(/[\d.]+/g).reduce((a, n) => a + Number(n), 0));
  assert.equal(cut(800), 0);
  assert.equal(cut(100), 0);
  assert.ok(cut(1000) > 0);
});
