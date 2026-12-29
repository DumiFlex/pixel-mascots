/* The torn map of the story, as large as it lies in the book: the island, the way to the X, and the five pieces it is torn into.
   Drawn once, and then only the pieces that are there are put together. */
import { box, dice, dots, grain, make, mix, title, wide } from './grid.js';
import { ISLANDS } from './islands.js';
import { INK, compass, noise, steps } from './land.js';

export const W = 640,
  H = 344;
const HEX = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
/* no puddles on the land, and no crumbs of it in the sea: what is smaller than least belongs to what is around it */
function tidied(M, least) {
  const seen = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) {
    if (seen[i]) continue;
    const l = [i];
    seen[i] = 1;
    for (const q of l)
      for (const k of [q % W && q - 1, (q + 1) % W && q + 1, q - W, q + W])
        if (k > 0 && k < W * H && !seen[k] && M[k] === M[i]) l.push(k) && (seen[k] = 1);
    if (l.length < least[M[i]]) for (const q of l) M[q] = 1 - M[q];
  }
}
/* the edge of the land towards you is a cliff that goes down to the water */
function cliffs(x, M, n, { rock, tall = 5, foam }) {
  for (let a = 1; a < W - 1; a++)
    for (let y = 1; y < H - 12; y++) {
      if (!M[y * W + a] || M[(y + 1) * W + a]) continue;
      let h = 0;
      while (h < 9 && y - h > 0 && M[(y - h) * W + a]) h++;
      h = Math.round(Math.min(h * 0.7, tall + (n(a / 13, y / 13) - 0.5) * 5));
      for (let j = 1; j <= h + 2; j++) {
        if (M[(y + j) * W + a]) break;
        const v = n(a / 2.6, 40) + (j / h) * 0.25;
        box(x, j > h + 1 ? foam : j > h ? rock[3] : v < 0.42 ? rock[0] : v < 0.72 ? rock[1] : rock[2], a, y + j);
      }
    }
}
/* ---- all of it ---- */
function island(name, def) {
  const { ink: L = INK, spots, old = '#b98a4c' } = def;
  const [c, x] = make(W, H),
    n1 = noise(def.seeds[0]),
    n2 = noise(def.seeds[1]),
    r = dice(def.seeds[2]);
  const land = (a, b) => def.is(a, b, n1);
  /* what is land, and how far every spot is from the shore */
  const M = new Uint8Array(W * H),
    D = new Int16Array(W * H).fill(999);
  for (let i = 0; i < W * H; i++) M[i] = land(i % W, Math.floor(i / W)) ? 1 : 0;
  if (def.crumbs) tidied(M, def.crumbs);
  const l = [];
  for (let y = 0; y < H; y++)
    for (let a = 0; a < W; a++) {
      const i = y * W + a;
      for (const [p, q] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const X = a + p,
          Y = y + q;
        if (X >= 0 && Y >= 0 && X < W && Y < H && M[Y * W + X] !== M[i]) {
          D[i] = 0;
          l.push(i);
          break;
        }
      }
    }
  for (let i = 0; i < l.length; i++) {
    const a = l[i] % W,
      y = Math.floor(l[i] / W);
    for (const [p, q] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const X = a + p,
        Y = y + q,
        j = Y * W + X;
      if (X >= 0 && Y >= 0 && X < W && Y < H && D[j] === 999) {
        D[j] = D[l[i]] + 1;
        l.push(j);
      }
    }
  }
  const im = x.createImageData(W, H);
  for (let y = 0; y < H; y++)
    for (let a = 0; a < W; a++) {
      const i = y * W + a,
        d = D[i],
        v = n2(a / 40, y / 40);
      let col;
      if (M[i]) col = d === 0 ? L : d < 3 ? def.beach : steps(def.ground, (n2(a / 30 + 9, y / 30) - 0.3) * 1.3 + d / 160, a, y);
      else {
        col = d === 0 ? def.shore : steps(def.sea, d / 46 + (v - 0.5) * 0.25, a, y);
        if ([4, 9].includes(d) && (a + y) % 9 < 6) col = def.foam;
      }
      const e = Math.min(a, y, W - 1 - a, H - 1 - y),
        s = (1 - e / 26) * 0.8 + (n2(a / 14, y / 14 + 30) - 0.55) * 0.55;
      if (e < 30 && s > grain(a, y)) col = mix(col, old, e < 5 ? 0.55 : 0.33);
      if (r() > 0.985) col = mix(col, '#8a6238', 0.22);
      im.data.set([...HEX(col), 255], i * 4);
    }
  x.putImageData(im, 0, 0);
  for (let i = 0; i < 60; i++) {
    const a = Math.floor(12 + r() * (W - 30)),
      y = Math.floor(12 + r() * (H - 24));
    if (!M[y * W + a] && D[y * W + a] > 13) {
      for (const q of [0, 6]) dots(x, ['.ww...', 'w..w..'], { w: def.wave }, a + q, y);
    }
  }
  if (def.cliff) cliffs(x, M, n1, { foam: def.foam, ...def.cliff });
  def.under?.({ x, M, D, r });
  const at = i => [Math.round(spots[i][0] * W), Math.round(spots[i][1] * H)];
  /* the way there */
  const way = def.way.map(w => (typeof w === 'number' ? at(w) : [w[0] * W, w[1] * H])),
    cr = (p0, p1, p2, p3, t) =>
      0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3);
  let far = 0,
    last;
  for (let i = 0; i < way.length - 1; i++)
    for (let t = 0; t < 1; t += 0.002) {
      const q = [0, 1].map(j => cr((way[i - 1] || way[i])[j], way[i][j], way[i + 1][j], (way[i + 2] || way[i + 1])[j], t));
      if (last) far += Math.hypot(q[0] - last[0], q[1] - last[1]);
      last = q;
      if (far % 9 < 5) box(x, def.trail || '#c3392c', q[0], q[1] + 4, 3, 2);
    }
  /* whatever stands further down is in front */
  const T = [],
    put = (y, f) => T.push([y, f]),
    q = (a, b) => [Math.round(a * W), Math.round(b * H)];
  /* is there land at a, b, and d further to every side */
  const dry = (a, b, d = 4) => M[Math.round(b) * W + Math.round(a)] && D[Math.round(b) * W + Math.round(a)] >= d;
  def.lay({ x, put, at, q, dry });
  T.sort((a, b) => a[0] - b[0]).forEach(t => t[1]());
  def.loose({ x });
  compass(x, Math.round(0.925 * W), Math.round(0.17 * H) + 6, 23, def.north);
  /* it was folded */
  for (const [f, v] of [
    [1 / 4, 1],
    [1 / 2, 1],
    [3 / 4, 1],
    [1 / 2, 0],
  ])
    for (let i = 0; i < (v ? H : W); i++) {
      const p = Math.round(f * (v ? W : H));
      if (v) {
        box(x, '#6b442820', p, i);
        box(x, '#fffbe440', p + 1, i);
      } else {
        box(x, '#6b442820', i, p);
        box(x, '#fffbe440', i, p + 1);
      }
    }
  {
    const m = Math.round(0.36 * W),
      Y = 12,
      t = wide(name) + 30,
      a = m - (t >> 1);
    for (const s of [-1, 1])
      for (let j = 0; j < 17; j++)
        for (let i = 0; i < 17; i++) {
          const e = i > 11 + Math.abs(j - 8) * 0.6;
          if (!e)
            box(
              x,
              j === 0 || j === 16 || i > 9 + Math.abs(j - 8) * 0.6 ? L : '#c98f55',
              s < 0 ? a - i + 3 : a + t - 4 + i,
              Y + 6 + j,
            );
        }
    box(x, L, a, Y, t, 21);
    box(x, '#fbeac0', a + 1, Y + 1, t - 2, 19);
    box(x, '#e6c98e', a + 1, Y + 17, t - 2, 3);
    title(x, name, m, Y + 16, { colour: INK, align: 'center' });
  }
  return c;
}

/* torn into five: which one every pixel belongs to, or -1 where the edge of it is gone */
function tear() {
  const n = noise(17),
    of = new Int8Array(W * H),
    seeds = [
      [0.19, 0.22],
      [0.22, 0.8],
      [0.48, 0.5],
      [0.8, 0.22],
      [0.79, 0.8],
    ];
  const rough = (x, y, a, b) => (n(x / 11 + a, y / 11) - 0.5) * 15 + (n(x / 4, y / 4 + b) - 0.5) * 5;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const e = Math.min(x, y, W - 1 - x, H - 1 - y),
        X = x + rough(x, y, 0, 0),
        Y = y + rough(x, y, 50, 60),
        far = seeds.map(([p, q], i) => Math.hypot((X - p * W) * (i === 2 ? 1.12 : 1), (Y - q * H) * 1.25));
      of[y * W + x] = e < 1 + n(x / 6, y / 6) * 4.4 ? -1 : far.indexOf(Math.min(...far));
    }
  /* no crumbs: a spot of one piece in the middle of another belongs to that */
  const seen = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) {
    if (seen[i] || of[i] < 0) continue;
    const l = [i];
    let beside = -1;
    seen[i] = 1;
    for (const q of l)
      for (const k of [q - 1, q + 1, q - W, q + W]) {
        if (of[k] === undefined) continue;
        if (of[k] !== of[i]) beside = Math.max(beside, of[k]);
        else if (!seen[k]) l.push(k) && (seen[k] = 1);
      }
    if (l.length < 2000) for (const q of l) of[q] = beside;
  }
  return of;
}

const drawn = new Map();
let whole = null;
/* the first n pieces of it, with torn edges and their shadow on the paper. name: what is written on it */
export function mapOf(n, name, id = 'map') {
  const key = `${id} ${n} ${name}`;
  if (drawn.has(key)) return drawn.get(key);
  if (whole?.name !== name || whole.id !== id) {
    whole = { id, name, of: whole?.of || tear(), px: island(name, ISLANDS[id]).getContext('2d').getImageData(0, 0, W, H).data };
    drawn.clear();
  }
  const { of, px } = whole,
    [c, x] = make(W + 4, H + 4),
    im = x.createImageData(W + 4, H + 4),
    at = (a, y) => {
      const i = a >= 0 && y >= 0 && a < W && y < H ? of[y * W + a] : -1;
      return i < n ? i : -1;
    };
  for (let y = 0; y < H + 4; y++)
    for (let a = 0; a < W + 4; a++) {
      const me = at(a, y),
        to = (y * (W + 4) + a) * 4;
      if (me < 0) {
        const d = [1, 2, 3].find(q => at(a - q, y - q) >= 0);
        if (d) im.data.set([94, 62, 30, [0, 77, 51, 31][d]], to);
        continue;
      }
      const near = (l, is) => l.some(([p, q]) => is(at(a + p, y + q))),
        sides = [
          [1, 0],
          [0, 1],
          [-1, 0],
          [0, -1],
        ],
        further = [
          [2, 0],
          [-2, 0],
          [0, 2],
          [0, -2],
          [1, 1],
          [-1, -1],
          [1, -1],
          [-1, 1],
        ];
      const colour = near(sides, i => i < 0)
        ? '#7b5636'
        : near(sides.slice(0, 2), i => i !== me)
          ? '#a47b4a'
          : near(further, i => i < 0) || near(sides.slice(2), i => i !== me)
            ? '#fff5d8'
            : null;
      const from = (y * W + a) * 4;
      im.data.set(colour ? [...HEX(colour), 255] : px.subarray(from, from + 4), to);
    }
  x.putImageData(im, 0, 0);
  drawn.set(key, c);
  return c;
}
