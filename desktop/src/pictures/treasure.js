/* What lies where the X is on the other maps, open. Each gives [canvas, where its middle is, where it stands] */
import { BOX, HOARD, OPEN } from '../../../player/story-art.js';
import { box, make } from './grid.js';
import { round, stand } from './land.js';

const INK = '#1d1420',
  put = (x, q, a, y) => q.px.forEach((k, i) => k && box(x, k, a - (q.w >> 1) + (i % q.w), y - q.h + Math.floor(i / q.w))),
  open = (x, a, b) => {
    put(x, OPEN, a, b - BOX.h + 1);
    put(x, HOARD, a, b - BOX.h + 2);
    put(x, BOX, a, b);
  };
/* it was frozen in, and most of the block has melted */
export function thawed() {
  const [c, x] = make(66, 54);
  round(
    (k, i, j) => box(x, k, i, j),
    33,
    50,
    31,
    3.4,
    (u, v) => (u * u + v * v > 0.8 ? '#6fb0d8' : v < -0.2 ? '#dff6ff' : '#a9dcf2'),
  );
  open(x, 33, 50);
  const lump = (a, b, w, h, lean) =>
    stand(
      x,
      [w, h],
      p => {
        for (let j = 0; j < h; j++) {
          const top = Math.round((1 - j / h) ** 1.4 * w * 0.62);
          for (let i = 0; i < w; i++) {
            const q = lean < 0 ? w - 1 - i : i;
            if (q >= top)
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
      '#3f6f9c',
    );
  lump(9, 51, 14, 24, 1);
  lump(57, 51, 14, 19, -1);
  lump(20, 53, 11, 8, 1);
  lump(46, 53, 12, 7, -1);
  for (const i of [20, 26, 38, 44])
    for (let j = 0; j < 4 + (i % 5); j++) box(x, j < 3 ? '#d8f3ff' : '#8cc8e8', i, 22 + j, j < 3 ? 2 : 1); // from the lid
  return [c, 33, 52];
}
/* a coffin of gold that stands up, with its lid beside it */
export function coffin() {
  const [c, x] = make(70, 62),
    shape = j => (j < 12 ? 7 + Math.sqrt(144 - (12 - j) ** 2) * 0.33 : j < 20 ? 11 + (j - 12) * 0.35 : 13.6 - (j - 20) * 0.14);
  stand(
    x,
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
    24,
    60,
    INK,
  );
  HOARD.px.forEach(
    (k, i) => k && Math.abs((i % HOARD.w) - 13.5) < 10 && box(x, k, 10 + (i % HOARD.w), 51 + Math.floor(i / HOARD.w)),
  );
  box(x, '#ffc93f', 14, 56, 21, 2);
  stand(
    x,
    [28, 54],
    p => {
      for (let j = 0; j < 54; j++) {
        const w = Math.round(shape(j));
        for (let i = -w; i <= w; i++) {
          const a = Math.abs(i);
          let k = j % 6 < 3 ? '#2f6fc4' : i < 0 ? '#ffc93f' : '#d9952a';
          if (j < 20 && a < 6 && j > 4) k = '#f0b84a'; // the face
          if (j >= 20 && j < 26) k = j % 2 ? '#e2495b' : '#ffd95e';
          if (j > 34 && a < 2) k = '#fff0ab';
          if (a === w) k = i < 0 ? '#fff0ab' : '#a86a1e';
          p(k, 14 + i, j);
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
    54,
    61,
    INK,
  );
  return [c, 35, 60];
}
/* a shell as large as a bath, with a pearl */
export function clam() {
  const [c, x] = make(66, 52);
  stand(
    x,
    [58, 30],
    p =>
      round(p, 28.5, 29, 28.5, 29, (u, v) => {
        if (v > 0) return null;
        const t = Math.atan2(u, -v),
          d = Math.hypot(u, v),
          rib = Math.abs(Math.sin(t * 5));
        if (d > 0.86 + rib * 0.14) return null;
        return d > 0.8 ? '#fff0f4' : rib > 0.92 ? '#fff0f4' : rib < 0.25 ? '#d86a94' : u < 0 ? '#ffb3cc' : '#f08cb0';
      }),
    33,
    33,
    INK,
  );
  round(
    (k, i, j) => box(x, k, i, j),
    33,
    33,
    24,
    6,
    (u, v) => (v < 0 ? '#6e2f56' : '#a04a78'),
  );
  put(x, HOARD, 22, 36);
  put(x, HOARD, 45, 37);
  round(
    (k, i, j) => box(x, k, i, j),
    33,
    26,
    9,
    9,
    (u, v) =>
      u * u + v * v > 0.84
        ? INK
        : u < -0.25 && v < -0.25 && u > -0.65
          ? '#ffffff'
          : u + v > 0.5
            ? '#c3b4dc'
            : u + v > 0
              ? '#e6dcf4'
              : '#faf4ff',
  );
  stand(
    x,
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
    INK,
  );
  return [c, 33, 51];
}
/* it hangs from balloons and has just come down */
export function aloft() {
  const [c, x] = make(64, 92);
  for (const [a, b] of [
    [15, 30],
    [49, 30],
    [32, 22],
  ])
    for (let t = 0; t < 1; t += 0.02) box(x, '#6b4a3a', 32 + (a - 32) * t, 66 + (b - 60) * t - 6);
  for (const [a, b, l, m, d] of [
    [15, 18, '#ffb0b8', '#e2495b', '#a82c47'],
    [49, 18, '#bfe6ff', '#5aa9e6', '#3a78b8'],
    [32, 13, '#fff0ab', '#ffc93f', '#d9952a'],
  ])
    stand(
      x,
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
      INK,
    );
  open(x, 32, 91);
  return [c, 32, 91];
}
