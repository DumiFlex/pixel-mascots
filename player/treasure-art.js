/* What lies where the X is on the maps after the first one (story.js), { w, h, px } like everything in story-art.js. `low` is how many
   rows of the picture are under the ground it stands on. The book shows the same ones, open */
import { BOX, HOARD, LID, OPEN } from './story-art.js';

const INK = '#1d1420';
/* a sheet to draw on: layers one over the other */
function sheet(w, h, low, ...layers) {
  const px = new Array(w * h).fill(null);
  const box = (c, a, b, dw = 1, dh = 1) => {
    [a, b] = [Math.round(a), Math.round(b)];
    for (let y = Math.max(0, b); y < Math.min(h, b + dh); y++)
      for (let x = Math.max(0, a); x < Math.min(w, a + dw); x++) px[y * w + x] = c;
  };
  const s = {
    box,
    /* a picture, a and b: where the middle of its foot is */
    put: (q, a, b) => q.px.forEach((c, i) => c && box(c, a - (q.w >> 1) + (i % q.w), b - q.h + Math.floor(i / q.w))),
    /* something with a line round it: draw(p) with p(colour, x, y, w, h) on a sheet of its own size */
    stand([dw, dh], draw, a, b, ink = INK) {
      const q = sheet(dw + 2, dh + 2, 0, o => draw((c, x, y, ...at) => c && o.box(c, x + 1, y + 1, ...at))),
        is = (i, j) => i >= 0 && j >= 0 && i < q.w && j < q.h && !!q.px[j * q.w + i],
        [l, t] = [Math.round(a - dw / 2) - 1, Math.round(b) - dh - 1];
      q.px.forEach((c, n) => {
        const [i, j] = [n % q.w, Math.floor(n / q.w)];
        if (c || is(i + 1, j) || is(i - 1, j) || is(i, j + 1) || is(i, j - 1)) box(c || ink, l + i, t + j);
      });
    },
  };
  for (const f of layers) f(s);
  return { w, h, px, low };
}
/* every spot of a round thing: fn(u, v) with both from -1 to 1 */
const round = (put, a, b, rx, ry, fn) => {
  for (let j = Math.floor(b - ry); j <= b + ry; j++)
    for (let i = Math.floor(a - rx); i <= a + rx; i++) {
      const [u, v] = [(i - a) / rx, (j - b) / ry];
      if (u * u + v * v <= 1) put(fn(u, v), i, j);
    }
};
const chest = (a, b) => s => {
  s.put(OPEN, a, b - BOX.h + 1);
  s.put(HOARD, a, b - BOX.h + 2);
  s.put(BOX, a, b);
};
export const SHUT = sheet(34, 26, 0, s => (s.put(LID, 17, 11), s.put(BOX, 17, 26)));

/* ---- a chest that was frozen in ---- */
const ICE = '#3f6f9c';
const puddle = s => round(s.box, 33, 50, 31, 3.4, (u, v) => (u * u + v * v > 0.8 ? '#6fb0d8' : v < -0.2 ? '#dff6ff' : '#a9dcf2')),
  shard = (a, b, w, h, lean) => s =>
    s.stand(
      [w, h],
      p => {
        for (let j = 0; j < h; j++) {
          const top = Math.round((1 - j / h) ** 1.4 * w * 0.62);
          for (let i = 0; i < w; i++) {
            const q = lean < 0 ? w - 1 - i : i;
            if (q < top) continue;
            p(
              q < top + 2 ? '#ffffff' : (i * 2 + j) % 13 < 2 ? '#ecfaff' : lean > 0 === i > w * 0.5 ? '#8cc8e8' : '#b4e0f4',
              i,
              j,
            );
          }
        }
      },
      a,
      b,
      ICE,
    ),
  shards = [shard(9, 51, 14, 24, 1), shard(57, 51, 14, 19, -1), shard(20, 53, 11, 8, 1), shard(46, 53, 12, 7, -1)],
  icicles = s => {
    for (const i of [20, 26, 38, 44])
      for (let j = 0; j < 4 + (i % 5); j++) s.box(j < 3 ? '#d8f3ff' : '#8cc8e8', i, 22 + j, j < 3 ? 2 : 1);
  };
export const PUDDLE = sheet(66, 54, 2, puddle),
  SHARDS = sheet(66, 54, 2, ...shards);
export const thawed = () => sheet(66, 54, 2, puddle, chest(33, 50), ...shards, icicles);
/* the block it comes out of the snow in, with so many cracks */
const mix = (a, b, k) =>
  '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join(''); // prettier-ignore
const CRACKS = [
  [[4, 6], [9, 12], [8, 18], [15, 25], [13, 31]],
  [[44, 3], [36, 11], [39, 19], [30, 24], [33, 36]],
  [[15, 25], [22, 20], [30, 24], [24, 33], [25, 41]],
]; // prettier-ignore
export const BLOCKS = [0, 1, 2, 3].map(n =>
  sheet(48, 42, 0, s => {
    s.stand(
      [46, 40],
      p => {
        for (let j = 0; j < 40; j++)
          for (let i = 0; i < 46; i++) {
            if ((i < 2 || i > 43) && (j < 2 - (i % 44) || (j > 38 && i % 45 === 0))) continue;
            const inside = SHUT.px[(j - 10) * 34 + i - 6],
              ice = j < 5 ? '#ecfaff' : i > 40 ? '#8cc8e8' : (i + j * 0.6) % 26 < 5 ? '#dff6ff' : '#b4e0f4';
            p(j > 9 && j < 36 && i > 5 && i < 40 && inside ? mix(inside, ice, 0.5) : ice, i, j);
          }
      },
      24,
      41,
      ICE,
    );
    for (const l of CRACKS.slice(0, n))
      for (let k = 1; k < l.length; k++)
        for (let t = 0; t <= 1; t += 0.05) {
          const [x, y] = [0, 1].map(i => l[k - 1][i] + (l[k][i] - l[k - 1][i]) * t);
          s.box('#ffffff', x + 1, y);
          s.box('#3f86b4', x, y);
        }
  }),
);

/* ---- a coffin of gold that stands up ---- */
const shape = j => (j < 12 ? 7 + Math.sqrt(144 - (12 - j) ** 2) * 0.33 : j < 20 ? 11 + (j - 12) * 0.35 : 13.6 - (j - 20) * 0.14);
const lying = (a, b) => s => {
    s.stand(
      [30, 54],
      p => {
        for (let j = 0; j < 54; j++) {
          const w = Math.round(shape(j));
          for (let i = -w; i <= w; i++) {
            const rim = Math.abs(i) > w - 3 || j < 3 || j > 50;
            p(rim ? (i < 0 ? '#ffd95e' : '#d9952a') : Math.abs(i) > w - 4 || j < 4 ? '#6e3f1c' : '#34202e', 15 + i, j);
          }
        }
      },
      a,
      b,
    );
    HOARD.px.forEach(
      (c, i) => c && Math.abs((i % HOARD.w) - 13.5) < 10 && s.box(c, a - 14 + (i % HOARD.w), b - 9 + Math.floor(i / HOARD.w)),
    );
    s.box('#ffc93f', a - 10, b - 4, 21, 2);
  },
  face = (a, b) => s =>
    s.stand(
      [28, 54],
      p => {
        for (let j = 0; j < 54; j++) {
          const w = Math.round(shape(j));
          for (let i = -w; i <= w; i++) {
            const m = Math.abs(i);
            let c = j % 6 < 3 ? '#2f6fc4' : i < 0 ? '#ffc93f' : '#d9952a';
            if (j < 20 && m < 6 && j > 4) c = '#f0b84a'; // the face
            if (j >= 20 && j < 26) c = j % 2 ? '#e2495b' : '#ffd95e';
            if (j > 34 && m < 2) c = '#fff0ab';
            if (m === w) c = i < 0 ? '#fff0ab' : '#a86a1e';
            p(c, 14 + i, j);
          }
        }
        for (const i of [10, 16]) {
          p('#ffffff', i, 10, 3, 2);
          p('#22304e', i + 1, 10, 1, 2);
          p('#22304e', i - (i < 14 ? 1 : 0), 12, 4);
        }
        p('#b9742a', 13, 15, 3);
        p('#1f4a8f', 13, 18, 3, 7); // the beard
        for (let q = 0; q < 8; q++) {
          p('#f0b84a', 6 + q, 27 + (q >> 1), 2, 2);
          p('#f0b84a', 21 - q, 27 + (q >> 1), 2, 2);
        }
        p('#e2495b', 11, 1, 6, 2);
      },
      a,
      b,
    );
export const coffin = () => sheet(70, 62, 2, lying(24, 60), face(54, 61));
export const COFFIN = sheet(34, 56, 1, lying(17, 55)),
  FACE = sheet(34, 56, 1, face(17, 55));

/* ---- a shell as large as a bath, with a pearl ---- */
const lit = (u, v) =>
  u * u + v * v > 0.84
    ? INK
    : u < -0.25 && v < -0.25 && u > -0.65
      ? '#ffffff'
      : u + v > 0.5
        ? '#c3b4dc'
        : u + v > 0
          ? '#e6dcf4'
          : '#faf4ff';
/* open: from 0 to 1 */
const shell = open => s => {
  const high = Math.round(9 + 20 * open),
    foot = Math.round(39 - 6 * open);
  s.stand(
    [58, high + 1],
    p =>
      round(p, 28.5, high, 28.5, high, (u, v) => {
        if (v > 0) return null;
        const d = Math.hypot(u, v),
          rib = Math.abs(Math.sin(Math.atan2(u, -v) * 5));
        if (d > 0.86 + rib * 0.14) return null;
        return d > 0.8 || rib > 0.92 ? '#fff0f4' : rib < 0.25 ? '#d86a94' : u < 0 ? '#ffb3cc' : '#f08cb0';
      }),
    33,
    foot,
  );
  if (open) round(s.box, 33, 33, 24, 6 * open, (u, v) => (v < 0 ? '#6e2f56' : '#a04a78'));
  if (open === 1) {
    s.put(HOARD, 22, 36);
    s.put(HOARD, 45, 37);
    round(s.box, 33, 26, 9, 9, lit);
  }
  s.stand(
    [58, 17],
    p => {
      for (let j = 0; j < 17; j++)
        for (let i = 0; i < 58; i++) {
          const u = (i - 28.5) / 29,
            low = 16 * Math.sqrt(Math.max(0, 1 - u * u)) + 1,
            top = 2.4 - 2.4 * Math.abs(Math.sin((i / 58) * Math.PI * 5));
          if (j < top || j > low) continue;
          const rib = Math.abs(Math.sin(Math.atan2(u, (j + 9) / 20) * 5));
          p(j < top + 2 ? '#fff0f4' : rib < 0.3 ? '#b85c8c' : i < 24 ? '#f0a0c0' : '#dc7ca4', i, j);
        }
    },
    33,
    51,
  );
};
export const CLAMS = [0, 0.35, 1].map(k => sheet(66, 52, 1, shell(k)));
export const clam = () => CLAMS[2];

/* ---- one that hangs from balloons ---- */
const balloons = s => {
  for (const [a, b] of [
    [15, 30],
    [49, 30],
    [32, 23],
  ])
    for (let t = 0; t < 1; t += 0.02) s.box('#6b4a3a', 32 + (a - 32) * t, 66 + (b - 60) * t - 6);
  for (const [a, b, l, m, d] of [
    [15, 18, '#ffb0b8', '#e2495b', '#a82c47'],
    [49, 18, '#bfe6ff', '#5aa9e6', '#3a78b8'],
    [32, 14, '#fff0ab', '#ffc93f', '#d9952a'],
  ])
    s.stand(
      [23, 26],
      p => {
        round(p, 11, 11, 11, 11.5, (u, v) =>
          (u + 0.4) ** 2 + (v + 0.45) ** 2 < 0.07 ? '#ffffff' : u < -0.2 && v < 0.2 ? l : u + v > 0.75 ? d : m,
        );
        p(d, 10, 22, 3, 2);
        p(d, 9, 24, 5, 1);
      },
      a,
      b + 13,
    );
};
export const aloft = () => sheet(64, 92, 1, balloons, chest(32, 91)),
  FLYING = sheet(64, 92, 1, balloons, s => (s.box('#6b4a3a', 32, 60, 1, 6), s.put(SHUT, 32, 91))),
  BALLOONS = sheet(64, 92, 1, balloons);
