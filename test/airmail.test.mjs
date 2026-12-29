/* Airmail: what the edge of a card says is read again from a picture that went through a chat */
import test from 'node:test';
import assert from 'node:assert/strict';
import { backgrounds, packs } from '../dist/pixel-mascots.mjs';
import {
  SIZES,
  RED,
  CREAM,
  BLUE,
  around,
  found,
  guard,
  hash,
  meant,
  mend,
  short,
  stripes,
} from '../desktop/src/pictures/airmail.js';

const HUES = [RED, CREAM, BLUE];
/* k: how large a pixel of the grid is, any number. noise: by how much each colour is off at most */
function picture(visit, [w, h], k, noise = 0, seed = 1) {
  const a = around(w, h),
    hues = stripes(visit, a.cells),
    grid = new Uint8Array(a.w * a.h).fill(1);
  a.cells.forEach(([x, y, cw, ch], i) => {
    for (let q = y; q < y + ch; q++) for (let p = x; p < x + cw; p++) grid[q * a.w + p] = hues[i];
  });
  const width = Math.round(a.w * k),
    height = Math.round(a.h * k),
    data = new Uint8ClampedArray(width * height * 4);
  const dice = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  /* each pixel is what lies under it, as when a chat makes it smaller */
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++)
      for (let c = 0; c < 3; c++) {
        let s = 0;
        for (const [p, q] of [
          [0.1, 0.1],
          [0.9, 0.1],
          [0.1, 0.9],
          [0.9, 0.9],
        ])
          // prettier-ignore
          s += HUES[grid[Math.floor((y + q) / k) * a.w + Math.min(a.w - 1, Math.floor((x + p) / k))] ?? 1][c] / 4;
        data[4 * (y * width + x) + c] = s + (dice() - 0.5) * 2 * noise;
      }
  return { data, width, height };
}
const { SCENES } = backgrounds,
  gus = packs.find(p => p.id === 'gus'),
  slot = k => gus.wear.find(x => gus.slots[k].includes(x.id)).id,
  WEAR = [slot('head'), slot('neck')].join('+');
const visit = { pack: 'gus', colour: gus.colours[2].id, wear: WEAR, scene: 'room:gus', of: 'Mia', nr: 40321 };

test('repairs put right as many bytes as they can, and never guess', () => {
  const data = Array.from({ length: 28 }, (_, i) => (i * 37 + 5) & 255),
    whole = guard(data, 28);
  for (let wrong = 0; wrong <= 14; wrong++) {
    const b = [...whole];
    for (let i = 0; i < wrong; i++) b[(i * 11 + wrong) % 56] ^= 1 + ((i * 53) % 255);
    assert.deepEqual(mend(b, 28), data, `${wrong} wrong`);
  }
  for (let t = 0; t < 200; t++) {
    const b = [...whole];
    for (let i = 0; i < 22; i++) b[(i * 5 + t) % 56] ^= 1 + ((i * 29 + t * 7) % 255);
    const got = mend(b, 28);
    assert.ok(got === null || JSON.stringify(got) === JSON.stringify(data));
  }
});

test('the names of all mascots, colours and things have numbers of their own', () => {
  const alone = (l, of) => assert.equal(new Set(l.map(of)).size, l.length);
  alone(packs.map(p => p.id), hash); // prettier-ignore
  alone(SCENES, hash);
  for (const p of packs) {
    alone(p.wear.map(x => x.id), id => hash(id) || 1); // prettier-ignore
    alone((p.colours || []).map(c => c.id), id => hash(id) & 255 || 1); // prettier-ignore
  }
});

test('a card is read at any size down to a third, also when its colours are off', () => {
  for (const size of SIZES)
    for (const k of [4, 3.1, 2, 1.7, 1.35]) {
      const got = meant(found(picture(visit, size, k, 60)), packs, SCENES);
      assert.deepEqual(got, visit, `${size} at ${k}`);
    }
});

test('what is no card says nothing', () => {
  const p = picture(visit, SIZES[0], 4);
  for (let i = 0; i < p.data.length; i++) p.data[i] = (i * 7919) & 255;
  assert.equal(found(p), null);
  assert.equal(found({ data: new Uint8ClampedArray(400), width: 10, height: 10 }), null);
  assert.equal(meant([9, ...new Array(27).fill(0)], packs, SCENES), null, 'a later kind of card');
  assert.equal(meant([1, ...new Array(27).fill(0)], packs, SCENES), null, 'a mascot nobody knows');
});

test('a long name is cut between two letters, and nothing but a name gets through', () => {
  assert.equal(short('Maximiliane Wurzelbacher'), 'Maximiliane');
  assert.equal(short('ミアミアミアミア'), 'ミアミア');
  const of = name => meant(found(picture({ ...visit, of: name }, SIZES[0], 4)), packs, SCENES).of;
  assert.equal(of('Zoë <b>'), 'Zoë b');
  assert.equal(of(''), '');
});
