/* Above the clouds in the evening: a castle, a mill, an island that floats, a rainbow between two clouds, and a ship that flies */
import { box, dice, dots, grain } from './grid.js';
import { aloft } from './treasure.js';
import { CROSS, S, round, shadow, stand, tree } from './land.js';

const W = 640,
  H = 344,
  L = '#4a3a6e';
const STONE = ['#fff4e6', '#e6d3dc', '#b59fc2'],
  ROOF = ['#ff8f7a', '#dc5240', '#a83a48'];
const SHADE = '#6a4a9a44';
/* clouds heap up around whatever stands on them: some behind it, the others before its foot. l: [x, y, how large] */
const heap = (x, a, b, l) => {
  for (const [i, j, r] of l)
    round(
      (k, u, v) => k && box(x, k, u, v),
      a + i,
      b + j,
      r,
      r * 0.8,
      (u, v) => {
        const d = u * u + v * v,
          t = v * 1.1 + u * 0.35;
        return d > 0.82 && v < 0.15
          ? '#c4aedb'
          : t < -0.35
            ? '#ffffff'
            : t < 0.25
              ? '#fdf3f8'
              : v > 0.55 && (1 - v) * 2.2 < grain(Math.round(a + i + u * r), Math.round(b + j + v * r * 0.8))
                ? null
                : '#eadcf0';
      },
    );
};
const castle = (x, a, b) => {
  heap(x, a, b, [[-34, -9, 13], [-22, -15, 12], [30, -13, 14], [42, -6, 11]]); // prettier-ignore
  shadow(x, a + 14, b + 1, 42, 7, SHADE);
  stand(
    x,
    [64, 56],
    put => {
      const tower = (i, top, w, cone) => {
        for (let j = top; j < 56; j++)
          for (let q = 0; q < w; q++)
            put(q < 2 ? STONE[0] : q > w - 3 ? STONE[2] : (j + (q >> 2) * 3) % 9 === 0 ? STONE[2] : STONE[1], i + q, j);
        for (let j = 0; j < cone; j++) {
          const r = ((w / 2 + 2) * (j + 1)) / cone;
          for (let q = -Math.floor(r); q < r; q++)
            put(q < -r * 0.3 ? ROOF[0] : q < r * 0.4 ? ROOF[1] : ROOF[2], i + w / 2 + q, top - cone + j);
        }
        put('#5a4a86', i + (w >> 1) - 1, top + 5, 2, 4);
      };
      put(STONE[1], 8, 34, 48, 22);
      for (let i = 8; i < 56; i += 6) put(STONE[0], i, 31, 3, 3);
      tower(24, 20, 14, 17);
      put('#ffd95e', 30, 1, 5, 2);
      tower(4, 30, 10, 12);
      tower(50, 28, 10, 12);
      round(put, 31, 47, 5, 6, '#6b4a4a');
      put('#6b4a4a', 27, 47, 9, 9);
      put('#8a6a5a', 29, 45, 1, 11);
      put('#8a6a5a', 33, 45, 1, 11);
    },
    a,
    b,
    L,
  );
  /* the gate stays free, with steps down from it */
  for (let j = 0; j < 6; j++) box(x, j % 2 ? STONE[1] : STONE[0], a - 5 - j, b + j, 10 + j * 2, 1);
  box(x, L, a - 11, b + 6, 22, 1);
  heap(x, a, b, [[-30, 1, 11], [-19, 5, 9], [-38, 6, 9], [18, 5, 9], [30, 2, 12], [41, 6, 9]]); // prettier-ignore
};
const mill = (x, a, b) => {
  heap(x, a, b, [[-11, -4, 8], [11, -5, 9]]); // prettier-ignore
  shadow(x, a + 7, b, 15, 3.4, SHADE);
  stand(
    x,
    [18, 26],
    put => {
      for (let j = 6; j < 26; j++) {
        const w = 5 + (j - 6) * 0.18;
        for (let i = Math.round(9 - w); i <= 8 + w; i++) put(i < 7 ? '#fffaf0' : i > 11 ? '#cdb8d2' : '#efe2ea', i, j);
      }
      for (let j = 0; j < 7; j++)
        for (let i = 8 - j; i <= 9 + j; i++) if (i > 1 && i < 16) put(i < 8 ? '#8fb0f0' : '#5f80cc', i, j);
      put('#7a4a5a', 7, 20, 4, 6);
    },
    a,
    b,
    L,
  );
  for (let k = 0; k < 4; k++)
    for (let n = 1; n < 16; n++) {
      const t = 0.5 + (k * Math.PI) / 2,
        [i, j] = [a - 1 + Math.cos(t) * n, b - 19 + Math.sin(t) * n];
      box(x, L, i, j);
      if (n > 4)
        for (let q = 1; q < 5; q++) box(x, q === 4 || n === 15 ? L : '#fff4e6', i - Math.sin(t) * q, j + Math.cos(t) * q);
    }
  heap(x, a, b, [[-9, 2, 7], [9, 2, 8], [0, 5, 6]]); // prettier-ignore
};
/* earth with grass on it, trees and a fall that never lands */
const floating = (x, a, b, w = 46) => {
  shadow(x, a + 6, b + 52, w * 0.8, 6, SHADE);
  const r = dice(4);
  stand(
    x,
    [w * 2, 44],
    put => {
      for (let j = 0; j < 44; j++) {
        const half = j < 6 ? w - (6 - j) * 1.6 : (w - 2) * (1 - (j - 6) / 38) ** 0.8 + (j % 4 < 2 ? 1 : -1);
        for (let i = Math.round(-half); i <= half; i++)
          put(
            j < 5
              ? i < 0
                ? '#a8d86a'
                : '#86c05a'
              : j < 8
                ? '#5b9348'
                : r() > 0.9
                  ? '#caa0a0'
                  : i < -half * 0.2
                    ? '#b98a7a'
                    : i < half * 0.5
                      ? '#96686a'
                      : '#74505f',
            w + i,
            j,
          );
      }
    },
    a,
    b + 40,
    L,
  );
  for (let j = 0; j < 64; j++)
    for (let i = 0; i < 7; i++)
      if (j < 34 || 1 - (j - 34) / 30 > grain(a + i, j))
        box(x, (i + (j >> 2)) % 3 ? '#a8def4' : '#ffffff', a + w * 0.45 + i, b + j);
};
const balloon = (x, a, b, c) =>
  stand(
    x,
    [25, 38],
    put => {
      round(
        put,
        12,
        12,
        12,
        12.4,
        (u, v, i) =>
          c[Math.floor((Math.asin(Math.max(-1, Math.min(1, u / Math.sqrt(1.001 - v * v)))) / Math.PI + 0.5) * 4.99) % 2],
      );
      for (let j = 0; j < 5; j++) put(c[0], 6 + j, 21 + j, 13 - j * 2);
      put(L, 9, 26, 1, 6);
      put(L, 15, 26, 1, 6);
      put('#c98a52', 8, 32, 9, 6);
      put('#8a5a3a', 8, 34, 9);
      put('#8a5a3a', 8, 37, 9);
    },
    a,
    b,
    L,
  );
const airship = (x, a, b) =>
  stand(
    x,
    [66, 40],
    put => {
      for (const [i, j, w, h] of [
        [54, 4, 11, 6],
        [54, 18, 11, 6],
      ])
        put('#dc5240', i, j, w, h);
      round(put, 30, 14, 30, 13.5, (u, v) =>
        Math.abs(v + 0.06) < 0.14 ? '#dc5240' : v < -0.45 ? '#fff8e4' : v < 0.35 ? '#f6dfb4' : '#cda884',
      );
      for (const i of [18, 40]) put(L, i, 27, 1, 5);
      put('#c98a52', 14, 31, 32, 3);
      for (let j = 0; j < 6; j++) put(j > 3 ? '#7a4a3a' : '#a4683a', 15 + j, 34 + j, 30 - j * 2);
      for (let i = 20; i < 40; i += 6) put('#ffe98a', i, 35, 3, 2);
    },
    a,
    b,
    L,
  );
const rainbow = (x, a, b, R) => {
  const C = ['#ff7a7a', '#ffb45e', '#ffe57a', '#8fe08a', '#7ac4ff', '#b48cf0'];
  for (let j = -R; j <= 0; j++)
    for (let i = -R; i <= R; i++) {
      const d = R - Math.hypot(i, j * 1.25);
      if (d >= 0 && d < 18) box(x, C[Math.floor(d / 3)] + (j > -14 ? '88' : 'dd'), a + i, b + j);
    }
};
const MOON = (x, a, b) => {
  round(
    (k, i, j) => k && box(x, k, i, j),
    a,
    b,
    19,
    19,
    (u, v) => {
      const cut = Math.hypot(u - 0.5, v + 0.25);
      return cut < 0.78 ? null : u * u + v * v > 0.86 ? '#ffe9a0' : u < -0.6 ? '#fff6cc' : '#ffdf80';
    },
  );
  box(x, '#b98a4a', a - 11, b + 1, 3, 1); // asleep
  box(x, '#b98a4a', a - 7, b + 7, 3, 1);
};
const BIRD = ['k...k', '.k.k.', '..k..'],
  STAR = ['...w...', '...w...', '..wyw..', 'wwyyyww', '..wyw..', '...w...', '...w...'];
/* what the clouds are heaped up of */
const PUFFS = [
  [96, 190, 44], [140, 150, 50], [70, 226, 34], [150, 216, 54], [200, 186, 48], [116, 262, 34], [190, 250, 38], [236, 226, 34],
  [300, 120, 34], [336, 98, 38], [376, 116, 36], [340, 134, 34],
  [330, 256, 38], [376, 238, 46], [424, 252, 40], [380, 276, 34],
  [470, 150, 40], [516, 128, 46], [560, 156, 40], [500, 176, 42], [544, 190, 40], [470, 232, 32], [500, 250, 44], [552, 244, 42], [588, 214, 30], [520, 282, 30],
]; // prettier-ignore

export const sky = {
  ink: '#8a72ae',
  seeds: [12, 50, 18],
  ground: ['#fffdfa', '#fbeef2', '#ecd8ec', '#d2bfe4'],
  beach: '#ffffff',
  shore: '#a288c4',
  sea: ['#ffd9b0', '#fbb6a6', '#dd96b8', '#a981c6', '#7f74c0'],
  foam: '#ffe6cc',
  wave: '#ffe3c8',
  old: '#c08a62',
  north: '#fbeac0',
  trail: '#d8322f',
  spots: [
    [0.19, 0.42],
    [0.26, 0.72],
    [0.53, 0.32],
    [0.6, 0.72],
    [0.83, 0.66],
  ],
  seats: [[150, 182], [156, 288], [336, 154], [474, 150], [470, 262], [580, 246]], // prettier-ignore
  treasure: aloft,
  way: [[0.175, 0.47], [0.14, 0.58], [0.2, 0.74], [0.3, 0.76], [0.4, 0.66], [0.46, 0.46], [0.54, 0.33], [0.585, 0.42], [0.56, 0.6], [0.6, 0.77], [0.7, 0.8], [0.79, 0.77], 4], // prettier-ignore
  is: (a, b) => PUFFS.some(([p, q, r]) => Math.hypot(a - p, (b - q) * 1.15) < r * (b > q + r * 0.5 ? 0.92 : 1)),
  under({ x, M }) {
    /* underneath they are in their own shade */
    for (let a = 0; a < W; a++)
      for (let y = 1; y < H - 1; y++)
        if (M[y * W + a] && !M[(y + 1) * W + a])
          for (let j = 0; j < 20 && M[(y - j) * W + a]; j++)
            if ((1 - j / 20) * 1.1 > grain(a, y - j)) box(x, j < 5 ? '#b79fd4' : '#cdb9e2', a, y - j);
    /* every heap has light on it from the left, and lies on the one behind it */
    for (const [p, q, r] of [...PUFFS].sort((a, b) => a[1] - b[1]))
      for (let t = Math.PI * 1.02; t < Math.PI * 1.9; t += 0.5 / r) {
        const [a, b] = [Math.round(p + Math.cos(t) * r * 0.9), Math.round(q + (Math.sin(t) * r * 0.9) / 1.15)];
        if (!M[b * W + a] || !M[(b - 7) * W + a]) continue;
        box(x, '#c4aedb', a, b);
        for (let n = 1; n < 7; n++) if (1 - n / 7 > grain(a, b - n)) box(x, '#dccbe9', a, b - n);
        box(x, '#ffffff', a, b + 1, 1, 2);
      }
    rainbow(x, 258, 196, 92);
    /* the way over it would hide it, so its feet stand in the clouds */
    for (const [a, b] of [
      [176, 192],
      [341, 224],
    ])
      for (const [i, j, r] of [
        [-10, 4, 9],
        [2, 0, 11],
        [12, 5, 8],
      ])
        round(
          (k, u, v) => box(x, k, u, v),
          a + i,
          b + j,
          r,
          r * 0.8,
          (u, v) => (v < -0.2 ? '#ffffff' : '#fbeef2'),
        );
  },
  lay({ x, put, at, q }) {
    const [a0, b0] = at(0),
      [a1, b1] = at(1),
      [a3, b3] = at(3),
      [a4, b4] = at(4);
    put(b0 - 6, () => castle(x, a0 - 8, b0 - 2));
    put(b1 + 6, () => mill(x, a1 - 46, b1 + 6));
    put(b1 - 10, () => mill(x, a1 + 24, b1 - 6));
    put(b3 - 4, () => floating(x, a3 + 34, b3 - 26, 32));
    put(b3 - 3, () => tree(x, a3 + 18, b3 - 24));
    put(b3 - 2, () => tree(x, a3 + 30, b3 - 25));
    put(b4 + 7, () => S(x, CROSS, { r: '#e8402f', R: '#ff9d88' }, a4, b4 + 7));
    for (const [a, b] of [
      [0.72, 0.4],
      [0.87, 0.55],
      [0.76, 0.78],
      [0.33, 0.62],
      [0.13, 0.7],
    ]) {
      const [i, j] = q(a, b);
      put(j, () => dots(x, STAR, { w: '#fff0b0', y: '#ffc93f' }, i, j - 7));
    }
  },
  loose({ x }) {
    const r = dice(77);
    for (let i = 0; i < 46; i++) box(x, i % 3 ? '#fff3d8' : '#ffffff', 14 + r() * (W - 28), 10 + r() * 90, 1, 1);
    MOON(x, 44, 52);
    balloon(x, 54, 150, ['#ffc93f', '#e2495b']);
    balloon(x, 436, 208, ['#7ac4ff', '#fff4e6']);
    balloon(x, 296, 318, ['#8fe08a', '#fff4e6']);
    airship(x, 456, 70);
    for (const [a, b] of [
      [90, 120],
      [102, 114],
      [112, 122],
      [420, 160],
      [600, 120],
      [608, 126],
      [250, 300],
    ])
      dots(x, BIRD, { k: L }, a, b);
  },
};
