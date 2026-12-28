/* Salty's place: inside the mountain, among columns of basalt. The lava comes out of a tunnel, runs over its edge and into
   a lake. The columns are those of real basalt: six sides, side by side, broken off at different heights. */
import { B, INK, L, Picture, R, T, along, full, hash, mix, mod, rough, shadow, sheet, stone, tones } from './brushes.js';

/* one column with six sides, of which three show. Where it broke off you see its end; joints go across it here and there */
const column = (p, x, w, top, low, c, seed) => {
  const [a, b, d, e] = tones(c),
    dark = mix(a, INK, 0.45),
    l = Math.max(2, Math.round(w * 0.27)),
    r = w - l,
    bow = i => (i < l ? Math.floor((i * 2) / l) : i >= r ? Math.floor(((w - 1 - i) * 2) / l) : 2);
  for (let i = 0; i < w; i++) {
    const side = i < l ? d : i < r ? b : a,
      from = top + bow(i);
    for (let y = top - bow(i) + 1; y < from; y++) p.put(x + i, y, mix(d, e, i < l ? 0.75 : 0.4));
    p.put(x + i, from, i >= r ? b : e);
    for (let y = from + 1; y < low; y++) p.put(x + i, y, i === w - 1 ? dark : i === 0 ? mix(d, b, 0.4) : side);
    for (let y = top + 9 + hash(seed) * 16, k = 0; y < low; k++, y += 9 + hash(seed + k * 3 + 1) * 27) {
      const at = Math.round(y) + bow(i);
      if (at >= low - 1) break;
      p.put(x + i, at, dark);
      p.put(x + i, at + 1, i < l ? e : i < r ? d : b);
    }
  }
  /* chipped corners */
  for (let k = 0; k < (low - top) / 26; k++) {
    const y = top + 5 + hash(seed * 3 + k) * (low - top - 8);
    if (y < low - 3) p.rect(x + (k % 2 ? r - 1 : l), y, 1, 2 + hash(seed + k) * 3, k % 2 ? dark : e);
  }
};
/* side by side from one end to the other. top(x): how high they stand there, by whole steps */
const columns = (p, from, to, w, c, seed, top, low) => {
  for (let i = Math.floor(from / w) - 1; i * w < to; i++) {
    const x = i * w + Math.round(hash(i + seed) * 2),
      y = top(x + w / 2, i);
    if (y !== null && x + w > from && x < to) column(p, x, w + 1, Math.round(y), low, mix(c, INK, hash(i * 3 + seed) * 0.16), i + seed * 17);
  }
};
/* the ends of those that hang from the roof */
const hanging = (p, w, c, seed, low) => {
  for (let i = Math.floor(L / w) - 1; i * w < R; i++) {
    const x = i * w,
      [a, b, d] = tones(mix(c, INK, hash(i * 7 + seed) * 0.2)),
      y = Math.round(low(x + w / 2, i)),
      l = Math.max(2, Math.round(w * 0.27));
    for (let j = 0; j < w; j++) {
      const up = j < l ? Math.floor((j * 2) / l) : j >= w - l ? Math.floor(((w - 1 - j) * 2) / l) : 2;
      for (let q = T; q < y - up; q++) p.put(x + j, q, j === 0 ? INK : j < l ? d : j < w - l ? b : a);
      for (let q = y - up; q < y + up; q++) p.put(x + j, q, mix(a, INK, 0.35));
      p.put(x + j, y + up, INK);
      for (let k = 0, q = y - 9 - hash(i + seed) * 8; q > T; k++, q -= 9 + hash(i + k * 5) * 12) p.put(x + j, q - up, INK);
    }
  }
};
const crystal = (p, x, y, h, w, lean, c) =>
  p.part(t => {
    const [a, b, d, e] = tones(c);
    for (let j = 0; j < h; j++) {
      const u = j / h,
        half = u > 0.72 ? w * (1 - (u - 0.72) / 0.28) : w * (0.72 + u * 0.4),
        m = x + lean * j;
      for (let i = -half; i <= half; i++) t.put(m + i, y - j, i < -half * 0.3 ? d : i < half * 0.35 ? (u > 0.72 ? e : b) : a);
      t.put(m - half * 0.3, y - j, e);
    }
  }, '#1a1028');
const fx = 124, // where the lava falls
  LIP = 35, // the edge it runs over
  LAKE = 77,
  HOT = ['#fff6c8', '#ffe07a', '#ffae38', '#f47420', '#d2431c'];
/* first onto a step, in one piece, and from there on both sides of a column. A run: its middle and half its width at a row */
const STEP = 56,
  RUNS = [
    [LIP - 6, STEP + 2, y => [fx, 8.4 - Math.min(1.8, Math.max(0, y - LIP)) + Math.max(0, y - STEP + 5) * 1.1]],
    [STEP, LAKE + 1, y => [fx - 9, 4.6 + (rough(y, 5, 7) - 0.5) * 1.4 + Math.max(0, y - LAKE + 4)]],
    [STEP, LAKE + 1, y => [fx + 8, 5.8 + (rough(y, 9, 7) - 0.5) * 1.4 + Math.max(0, y - LAKE + 4)]],
  ];
export const lavafall = (p, f) => {
  for (const [from, to, at] of RUNS)
    for (let y = from; y < to; y++) {
      const [m, h] = at(y);
      for (let x = Math.ceil(m - h); x <= m + h; x++) {
        const k = x - fx + 60,
          /* long threads, each at a pace of its own, that end in a point */
          run = (n, long) => mod(y - f * (2 + n) + hash(Math.floor(k / 2) + n * 40) * 90 + (k % 2) * 2, long) / long,
          v = 1.02 - (Math.abs(x - m) / h) ** 2 * 0.85 + (run(1, 26) < 0.34 ? 0.3 : 0) - (run(0, 34) < 0.22 ? 0.42 : 0);
        p.put(x, y, HOT[y > to - 3 || v > 1.05 ? 0 : v > 0.72 ? 1 : v > 0.42 ? 2 : v > 0.14 ? 3 : 4]);
      }
    }
  /* where it comes down */
  for (let i = 0; i < 14; i++) {
    const a = mod(f / 6 + hash(i), 1),
      s = i % 2 ? 1 : -1;
    p.put(fx + s * (9 + hash(i + 3) * 7 + a * 5), LAKE - Math.sin(a * Math.PI) * (3 + hash(i + 8) * 6), HOT[a < 0.5 ? 0 : 2]);
  }
};
export function cave(more, { up, down } = {}) {
  const p = sheet(more, up, down),
    layer = () => Object.assign(new Picture(p.w, p.h), { ox: p.ox, oy: p.oy });
  /* the way in for the lava: hot at its far end, and a river on its floor */
  full(p, T, B - T, '#120c1c');
  for (let y = 8; y < LIP + 2; y++)
    for (let x = fx - 20; x < fx + 20; x++) {
      const far = Math.hypot((x - fx) / 15, (y - LIP + 2) / 20);
      p.put(x, y, far < 0.3 ? '#ffb347' : far < 0.48 ? '#e8662a' : far < 0.68 ? '#a03a2c' : far < 0.86 ? '#5c2432' : '#34182c');
    }
  for (let y = LIP - 8; y < LIP + 1; y++) {
    const h = 2.5 + (y - LIP + 8) * 0.75;
    for (let x = Math.ceil(fx - h); x <= fx + h; x++) p.put(x, y, HOT[Math.abs(x - fx) > h - 1.5 ? 3 : hash(Math.floor(x / 3) + y * 5) > 0.5 ? 0 : 1]);
  }
  /* the wall. Where the tunnel is, its columns broke off: some still hang, the others are the edge the lava runs over */
  const open = x => Math.abs(x - fx) < 17,
    wall = layer(),
    /* a high wall has a gallery up there, where something grows that shines */
    loft = T < -30,
    ground = i => -26 - Math.round(rough(i, 6, 4) * 4) * 3;
  if (loft) {
    columns(p, L, R, 6, '#2c2040', 5, () => T - 6, 0);
    for (let i = 0; i < (R - L) / 26; i++) {
      const x = L + 12 + i * 26 + hash(i) * 12;
      if (Math.abs(x - fx) < 26) continue;
      const c = i % 3 ? '#8a5ad8' : '#4aa8d8',
        y = ground(Math.floor(x / 8)) + 3;
      p.glow(x, y - 8, 22, 22, c, 0.8);
      for (const [dx, h, w, lean] of [
        [-4, 9, 1.6, -0.4],
        [4, 7, 1.5, 0.4],
        [0, 14, 2.2, 0.05],
      ])
        crystal(p, x + dx, y, h, w, lean, c);
    }
  }
  columns(wall, L, R, 8, '#4a3854', 2, (x, i) => (open(x) ? null : loft ? ground(i) : T - 6), 84);
  hanging(wall, 8, '#4a3854', 2, (x, i) =>
    open(x) ? 12 + Math.max(0, Math.abs(x - fx) - 4) * 0.8 : loft ? -58 + rough(i, 8, 3) * 16 : T - 9,
  );
  columns(wall, L, R, 8, '#54405c', 9, x => (open(x) ? LIP + (Math.abs(x - fx) > 9 ? -3 : 0) : null), 84);
  p.paste(wall, 0, 0);
  /* columns in front of it, higher the further away from the lava */
  const stand = (w, c, seed, base, steep, free) =>
    columns(
      p,
      L,
      R,
      w,
      c,
      seed,
      (x, i) => {
        const d = Math.abs(x - fx) - free;
        return d < 0 ? null : base - Math.min(1, d / 60) * steep - Math.round(rough(i, seed, 5) * 5) * 5;
      },
      86,
    );
  stand(9, '#5a4460', 4, 66, 26, 13);
  p.glow(fx, 58, 78, 66, '#ff7a30', 0.66, 7);
  stand(10, '#4e3a58', 7, 78, 22, 22);
  columns(p, fx - 16, fx + 16, 8, '#6a4c60', 3, x => (Math.abs(x - fx) < 18 ? STEP + (Math.abs(x - fx) > 12 ? 3 : 0) : null), 84);
  p.glow(fx, 78, 110, 34, '#ff7a30', 0.5, 6);
  lavafall(p, 0);
  /* the lake: brightest where the lava comes in, with a skin that breaks up on its way */
  for (let y = LAKE; y < 92; y++)
    for (let x = L; x < R; x++) {
      const d = Math.hypot((x - fx) / 46, (y - LAKE) / 9),
        long = 5 + (y - LAKE) * 0.7,
        k = hash(Math.floor((x + hash(y) * 40) / long) + y * 23),
        v = k * 0.75 + Math.max(0, 1 - d) * 0.8;
      p.put(x, y, y === LAKE && d > 0.4 ? '#ffb040' : HOT[v > 1.02 ? 0 : v > 0.7 ? 1 : v > 0.34 ? 2 : v > 0.1 ? 3 : 4]);
    }
  for (let i = 0; i < (R - L) / 13; i++) {
    const x = L + i * 13 + hash(i) * 9,
      y = LAKE + 3 + Math.floor(hash(i + 5) * 9),
      w = 6 + hash(i + 9) * 10;
    if (Math.abs(x + w / 2 - fx) < 17 && y < LAKE + 9) continue;
    p.rect(x + 1, y - 1, w - 2, 1, '#8a4a44');
    p.rect(x, y, w, 1, '#54303a');
    p.rect(x + 1, y + 1, w - 2, 1, '#3a2030');
    p.rect(x + 1, y + 2, w - 3, 1, '#ffe07a');
  }
  /* the ground they stand on: columns again, seen from above */
  for (let x = L; x < R; x++) {
    const edge = 88 + Math.round(rough(Math.floor((x + 3) / 7), 31, 3) * 3);
    for (let y = edge; y < B; y++) {
      /* which of the six-sided ends this is: the nearest middle */
      let best = [9e9],
        next = 9e9;
      for (let c = Math.floor(x / 13) - 1; c < x / 13 + 2; c++)
        for (let r = Math.floor((y - 88) / 9) - 1; r < (y - 88) / 9 + 2; r++) {
          const cx = c * 13 + (hash(c * 7 + r * 13) - 0.5) * 2,
            cy = 88 + (r + mod(c, 2) / 2) * 9,
            d = Math.hypot(x - cx, (y - cy) * 1.7);
          if (d < best[0]) [next, best] = [best[0], [d, c * 5 + r * 11, y - cy]];
          else if (d < next) next = d;
        }
      const k = hash(best[1]),
        c = mix('#5c4660', '#46344e', k);
      p.put(x, y, y === edge ? '#e08850' : next - best[0] < 1.7 ? '#231730' : best[2] < -2 ? mix(c, '#e8a07a', 0.32) : best[2] > 2 ? mix(c, INK, 0.25) : c);
    }
  }
  p.glow(fx, 88, 100, 12, '#ff8a3a', 0.4);
  /* crystals */
  const group = (x, y, k, l) => l.forEach(([dx, h, w, lean, c]) => crystal(p, x + dx * k, y, h * k, w * k, lean, c));
  shadow(p, 44, 96, 34);
  group(44, 96, 1, [
    [-10, 17, 3, -0.42, '#8a5ad8'],
    [9, 20, 3.4, 0.34, '#6f6ae0'],
    [-3, 33, 4.6, -0.1, '#a56af0'],
    [5, 14, 3, 0.1, '#c98aff'],
    [-15, 9, 2.4, -0.6, '#6f6ae0'],
  ]);
  p.glow(42, 78, 36, 38, '#a070ff', 0.7);
  shadow(p, 172, 98, 26);
  group(172, 98, 1, [
    [7, 18, 3, 0.38, '#4aa8d8'],
    [-6, 14, 2.8, -0.36, '#5ac8e0'],
    [0, 27, 4, 0.05, '#62d8ee'],
  ]);
  p.glow(172, 84, 28, 30, '#5ad8ff', 0.55);
  /* mushrooms, a cairn and sparks */
  for (const [x, y, k] of [
    [64, 97, 1],
    [70, 99, 0],
  ]) {
    p.part(t => {
      t.rect(x - 1, y - 5 - k * 2, 2, 5 + k * 2, '#e6d4d0');
      t.rect(x - 3 - k, y - 6 - k * 2, 7 + k * 2, 2, '#58d8b0');
      t.rect(x - 2 - k, y - 8 - k * 2, 5 + k * 2, 2, '#8af0cc');
    });
  }
  p.glow(67, 92, 15, 13, '#5affc8', 0.6);
  stone(p, 148, 97, 17, 7, '#5e4a5c');
  stone(p, 147, 90, 12, 6, '#6e586a');
  stone(p, 148, 84, 7, 5, '#5e4a5c');

  return p;
}
