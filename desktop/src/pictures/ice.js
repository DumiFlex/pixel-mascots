/* The island of ice: glaciers, igloos, a hole to fish in, a ship that is stuck, and somebody frozen since long ago */
import { box, dots } from './grid.js';
import { thawed } from './treasure.js';
import { CROSS, S, SHIP, SHIPI, afloat, drift, hill, mount, round, shadow, stand } from './land.js';

const W = 640,
  H = 344,
  L = '#33415e',
  SNOW = ['#ffffff', '#e3eef8', '#b7cfe4', '#8fb0cf'],
  ROCK = ['#c3d7e8', '#8fadc9', '#6485a8'];

/* everything stands in snow, and its shadow is blue */
const SHADE = '#2f558a3c',
  WHITE = ['#ffffff', '#f3f8fc'],
  COLD = { ink: L, shade: SHADE, grass: null, stone: ['#ffffff', '#8fb0cf'] },
  SEA = { foam: '#eaf8fc', deep: '#2a5f90' };
const inSnow = (x, a, b, w, tall = 3) => drift(x, a, b, w, WHITE, { tall });
const fir = (x, a, b) => {
  shadow(x, a + 5, b, 8, 2.4, SHADE);
  for (let j = 0; j < 15; j++) {
    const w = Math.round(j < 5 ? j * 0.8 + 0.5 : j < 10 ? (j - 3) * 0.85 : (j - 6) * 0.9);
    for (let i = -w; i <= w; i++) {
      const cap = (j < 4 || (j > 4 && j < 7) || (j > 9 && j < 12)) && i < w * 0.6;
      box(x, Math.abs(i) === w || j === 14 ? L : cap ? SNOW[i > 0 ? 1 : 0] : i < 0 ? '#5b9a8c' : '#3b7474', a + i, b - 17 + j);
    }
  }
  box(x, L, a - 1, b - 2, 3, 2);
  inSnow(x, a, b, 5, 2);
};
const igloo = (x, a, b) => {
  shadow(x, a + 9, b, 22, 4, SHADE);
  stand(
    x,
    [34, 17],
    put => {
      for (let j = 0; j < 17; j++)
        for (let i = 0; i < 26; i++) {
          const u = (i - 12.5) / 13,
            v = (16.5 - j) / 16.5;
          if (u * u + v * v > 1) continue;
          const row = Math.floor((16 - j) / 4),
            joint = (16 - j) % 4 === 3 || (i + (row % 2) * 4) % 8 === 0;
          put(joint ? SNOW[2] : u < -0.3 ? SNOW[0] : u > 0.5 ? '#cbdeee' : SNOW[1], i, j);
        }
      for (let j = 6; j < 17; j++)
        for (let i = 19; i < 34; i++) {
          const u = (i - 26) / 7.5,
            v = (16.5 - j) / 10.5,
            d = u * u + v * v;
          if (d < 1) put(d < 0.4 ? '#26324d' : (i + j) % 5 ? SNOW[1] : SNOW[2], i, j);
        }
    },
    a,
    b,
    L,
  );
  /* snow against the wall, and trodden down before the door */
  drift(x, a - 5, b, 13, WHITE, { tall: 4 });
  shadow(x, a + 11, b + 1, 6, 2, '#8fb0cf');
};
const PENGUIN = ['..kkk..', '.kddwk.', '.kdkwoo', '.kdwwk.', 'kddwwwk', 'kddwwwk', 'kddwwwk', '.kdwwk.', '.koook.'];
const penguin = (x, a, b, flip) => {
  shadow(x, a + 6, b, 5, 1.6, SHADE);
  dots(
    x,
    flip ? PENGUIN.map(r => [...r].reverse().join('')) : PENGUIN,
    { k: L, d: '#3d4a68', w: '#ffffff', o: '#ffa53c' },
    a,
    b - 9,
  );
};
const BEAR = [
  '..........................',
  '.................kk.kk....',
  '....kkkkkkkkkk..kwwkwwk...',
  '..kkwwwwwwwwwwkkwwwwwwk...',
  '.kwwwwwwwwwwwwwwwwwkwwkkk.',
  'kwwwwwwwwwwwwwwwwwwwwwwwkk',
  'kwwwwwwwwwwwwwwwwwwwwwwsk.',
  'kwwwwwwwwwwwwwwwwwsskkkk..',
  'kwwwwwwwwwwwwwwwwsk.......',
  'kwwwwssssssswwwwwsk.......',
  'kwwwskkkkkkkkwwwwk........',
  'kwwsk.......kwwwsk........',
  'kwwwk.......kwwwwk........',
  '.kkk.........kkkk.........',
];
const bear = (x, a, b) => {
  shadow(x, a + 4, b, 14, 2.6, SHADE);
  S(x, BEAR, { k: L, w: '#fffdf6', s: '#cddbe8' }, a, b);
  for (let i = 0; i < 7; i++) dots(x, ['oo'], { o: '#a8c4dc' }, a - 20 - i * 6, b - 1 + (i % 2) * 2 + Math.round(i * 0.7));
};
/* a mammoth in a block of ice */
const MAMMOTH = [
  '......hhhhh.........',
  '....hhhhhhhhhhh.....',
  '...hhhhhhhhhhhhhh...',
  '..hhhhhhhhhhhhhhhh..',
  '..hhehhhhhhhhhhhhh..',
  '..hhhhhhhhhhhhhhhhh.',
  '..hhhtthhhhhhhhhhh.h',
  '..hh.ttt.hhhhhhhhh.h',
  '..hh...tthhhhhhhhh..',
  '..hh..tt.hhhhhhhhh..',
  '..hhh....hhh...hhh..',
  '...hh....hhh...hhh..',
  '.........hhh...hhh..',
];
const frozen = (x, a, b) => {
  shadow(x, a + 16, b, 27, 5, SHADE);
  stand(
    x,
    [34, 29],
    put => {
      for (let j = 0; j < 29; j++)
        for (let i = 0; i < 34; i++) {
          const top = j < 5 - (i % 11 === 3 ? 1 : 0),
            side = i > 28 - (j < 5 ? j - 5 : 0);
          if ((top && i + j < 5) || (top && i < 0) || (side && i > 33 - (j < 3 ? 3 - j : 0))) continue;
          put(top ? '#f2fbff' : side ? '#7fb4d8' : (i * 2 + j) % 17 < 2 ? '#d9f1fb' : '#a9d6ec', i, j);
        }
      MAMMOTH.forEach((r, j) =>
        [...r].forEach(
          (k, i) => k !== '.' && put({ h: (i + j) % 4 ? '#8a6a72' : '#775863', t: '#fff4dc', e: '#33263a' }[k], 5 + i, 11 + j),
        ),
      );
      for (const [i, j, n] of [
        [3, 8, 6],
        [24, 14, 8],
      ])
        for (let q = 0; q < n; q++) put('#f2fbff', i + (n - q) / 2, j + q);
    },
    a,
    b,
    L,
  );
  /* it came up through the snow */
  drift(x, a, b, 22, WHITE, { tall: 7, low: 4 });
  for (const [i, j, p] of [
    [-24, 2, -1],
    [22, 4, 1],
    [-6, 6, -1],
  ])
    for (let n = 0; n < 11; n++)
      box(x, n % 4 === 3 ? '#a4d4ea' : '#6f9cc4', a + i + p * n, b + j + (((n * 3) % 5) >> 1) + (n >> 2));
};
/* the lake, with the hole somebody fishes in */
function lake(x, a, b, w = 40, h = 14) {
  for (let j = -h; j <= h; j++)
    for (let i = -w; i <= w; i++) {
      const q = Math.atan2((j * w) / h, i),
        d = Math.hypot(i / w, j / h) / (1 + 0.08 * Math.sin(q * 3 + 1) + 0.05 * Math.sin(q * 7));
      if (d < 1)
        box(
          x,
          d > 0.93 ? '#5d86ac' : d > 0.8 && j < 0 ? '#7cb0d4' : (i * 2 + j * 3 + 300) % 41 < 4 ? '#f2fbff' : '#a4d4ea',
          a + i,
          b + j,
        );
    }
  round(
    (k, i, j) => box(x, k, i, j),
    a - 14,
    b + 4,
    7,
    3,
    (u, v) => (u * u + v * v > 0.6 ? '#f2fbff' : '#28486e'),
  );
  for (let i = 0; i < 13; i++) box(x, L, a - 14 + i, b - 6 - Math.round(i * 0.35)); // the rod
  box(x, '#e8f6ff', a - 14, b - 5, 1, 8);
  for (const [i, j, p, q] of [
    [12, -4, 2, 1],
    [18, 2, -2, 1],
  ])
    for (let n = 0; n < 7; n++) box(x, '#5d86ac', a + i + (p * n) / 1.6, b + j + q * (n >> 1));
}
/* a sheet of ice in the sea */
const floe = (x, a, b, w, h = 5) => {
  for (let j = 0; j < h + 3; j++)
    for (let i = -w; i <= w; i++) {
      const e = w - Math.abs(i) - (j < 2 ? (2 - j) * 3 : 0) - (j > h ? 2 : 0) + ((i * 7 + 90) % 5 === 0 ? 1 : 0);
      if (e >= 0)
        box(x, j >= h ? '#6fa6cc' : e < 1 ? '#c5dff0' : (i + j * 3 + 90) % 19 < 3 ? '#dcecf7' : '#ffffff', a + i, b + j);
    }
};
const berg = (x, a, b, h) => {
  stand(
    x,
    [h * 2, h],
    put => {
      for (let j = 0; j < h; j++) {
        const l = h - j * 0.8 - (j % 5 < 2 ? 1 : 0),
          r = h + j * 0.62 + (j % 7 < 3 ? 2 : 0);
        for (let i = Math.round(l); i <= r; i++)
          put(i < h + (j % 6 < 3 ? 1 : -2) ? (i < l + 3 ? '#ffffff' : '#e6f4fc') : '#9ccbe6', i, j);
      }
    },
    a,
    b,
    '#4d7ba3',
  );
  afloat(x, a, b - 1, h - 2, SEA);
};
const NARWHAL = [
  'k.........................',
  'kwk.......................',
  '.kwk......................',
  '..kwk...kkkkkkk...........',
  '...kwkkkggggggGkk....kk.kk',
  '....kkgggggggggGGkk.kGkkGk',
  '...kggkggggggggggGGkkGGGk.',
  '...kggggggggggggggGGGGkk..',
  '....kwwwwggggggggGGGkk....',
];
const SLEDGE = [
  '...........kk.......',
  '.kkkkkkkk.kddk......',
  '.krrRkyyk.kddk......',
  '.krrRkyykkkkkkk.....',
  '.kkkkkkkkkkkkkkkk.k.',
  '..k...k...k...k..kk.',
  'kkkkkkkkkkkkkkkkkk..',
];

export const ice = {
  ink: L,
  seeds: [14, 31, 8],
  ground: ['#ffffff', '#eef5fb', '#d9e7f3', '#bdd3e6'],
  beach: '#ffffff',
  crumbs: [900, 160],
  cliff: { rock: ['#eef8fe', '#b9dcef', '#84b6d9', '#3f6f98'], tall: 7 },
  shore: '#3f6f98',
  sea: ['#b9e2ee', '#7fbfd8', '#559dc4', '#3f80ad', '#356c99'],
  foam: '#eaf8fc',
  wave: '#8cc6de',
  old: '#c2a57a',
  trail: '#d8432f',
  spots: [
    [0.14, 0.4],
    [0.27, 0.71],
    [0.46, 0.33],
    [0.68, 0.6],
    [0.79, 0.66],
  ],
  seats: [[208, 112], [100, 262], [300, 186], [560, 130], [446, 282], [552, 240]], // prettier-ignore
  treasure: thawed,
  way: [[0.16, 0.45], [0.16, 0.6], [0.24, 0.72], [0.33, 0.74], [0.41, 0.58], [0.43, 0.5], [0.53, 0.5], [0.57, 0.62], [0.65, 0.66], [0.72, 0.5], 4], // prettier-ignore
  is(a, b, n) {
    const X = a / W,
      Y = b / H,
      q = (cx, cy, rx, ry) => 1 - Math.hypot((X - cx) / rx, (Y - cy) / ry);
    return (
      Math.max(
        q(0.24, 0.52, 0.2, 0.4),
        q(0.47, 0.42, 0.24, 0.27),
        q(0.7, 0.55, 0.19, 0.36),
        q(0.84, 0.42, 0.1, 0.24),
        q(0.44, 0.72, 0.12, 0.1),
      ) +
        (n(a / 24, b / 24) - 0.5) * 0.5 +
        (n(a / 8, b / 8) - 0.5) * 0.16 -
        Math.max(0, q(0.545, 0.86, 0.08, 0.2)) * 1.4 -
        Math.max(0, q(0.925, 0.19, 0.085, 0.2)) * 2 >
      0
    );
  },
  under({ x }) {
    /* cracks in the ice, deep and blue */
    for (const [a, b, n, d] of [
      [432, 226, 24, 1],
      [404, 118, 26, -1],
    ])
      for (let i = 0; i < n; i++) {
        const y = b + d * Math.round(i * 0.35 + 2 * Math.abs(((i / 7) % 2) - 1)),
          h = 1 + Math.round(3 * Math.sin((i / n) * Math.PI));
        box(x, '#ffffff', a + i, y - 1);
        for (let j = 0; j < h; j++) box(x, j < 1 ? '#33638f' : j < 3 ? '#4f8dbd' : '#8fc3e2', a + i, y + j);
      }
    /* what the wind has drawn in the snow */
    for (const [a, b, w] of [
      [150, 120, 20],
      [130, 205, 16],
      [260, 185, 24],
      [330, 175, 18],
      [420, 140, 20],
      [470, 250, 18],
      [180, 262, 18],
      [540, 190, 12],
    ])
      for (let i = 0; i < w; i++) box(x, i % 7 < 5 ? '#a8c4dc' : '#ffffff', a + i, b + Math.round(2 * Math.sin(i / 5)));
  },
  lay({ x, put, at, q }) {
    const [a0, b0] = at(0),
      [a1, b1] = at(1),
      [a2, b2] = at(2),
      [a3, b3] = at(3),
      [a4, b4] = at(4);
    for (const [i, j, h] of [
      [2, -14, 44],
      [30, -8, 34],
      [-22, -4, 26],
      [52, -2, 22],
    ])
      put(b0 + j, () => mount(x, a0 + i + 14, b0 + j, h, 1, ROCK, COLD));
    put(b1, () => igloo(x, a1 - 34, b1 - 12));
    put(b1 + 14, () => igloo(x, a1 + 38, b1 + 16));
    put(b1 + 22, () => S(x, SLEDGE, { k: L, r: '#dc5240', R: '#a83a30', y: '#ffd95e', d: '#a8653a' }, a1 - 24, b1 + 24));
    for (const [a, b, w] of [
      [236, 158, 20],
      [262, 164, 14],
      [402, 196, 18],
      [540, 130, 18],
      [128, 190, 15],
      [470, 300, 20],
    ])
      put(b, () => hill(x, a, b, w, ['#ffffff', '#e6f0f8', '#b9d0e5'], '#9dbbd6'));
    put(b2, () => lake(x, a2, b2 - 6));
    put(b2 + 4, () => penguin(x, a2 + 24, b2 + 4, 1));
    put(b2 + 14, () => (penguin(x, a2 + 44, b2 + 16), penguin(x, a2 + 54, b2 + 13), penguin(x, a2 + 63, b2 + 18, 1)));
    put(b2 + 34, () => bear(x, a2 + 28, b2 + 40));
    put(b3 - 6, () => frozen(x, a3 - 34, b3 + 2));
    put(b4 + 7, () => S(x, CROSS, { r: '#e04a3a', R: '#ff8d78' }, a4, b4 + 7));
    for (const [a, b, h] of [
      [0.655, 0.32, 24],
      [0.7, 0.34, 32],
      [0.745, 0.32, 20],
    ]) {
      const [i, j] = q(a, b);
      put(j, () => mount(x, i, j, h, 1, ROCK, COLD));
    }
    for (const [a, b] of [
      [0.33, 0.4],
      [0.31, 0.45],
      [0.345, 0.47],
      [0.35, 0.27],
      [0.38, 0.245],
      [0.12, 0.62],
      [0.14, 0.67],
      [0.2, 0.84],
      [0.42, 0.74],
      [0.45, 0.72],
      [0.59, 0.72],
      [0.61, 0.77],
      [0.88, 0.5],
      [0.9, 0.44],
      [0.79, 0.33],
      [0.54, 0.24],
    ]) {
      const [i, j] = q(a, b);
      put(j, () => fir(x, i, j));
    }
  },
  loose({ x }) {
    for (const f of [
      [38, 120, 15],
      [70, 70, 10, 4],
      [44, 290, 14],
      [330, 312, 13],
      [366, 322, 9, 3],
      [400, 40, 12],
      [470, 48, 8, 3],
      [596, 250, 14],
      [340, 30, 9, 3],
      [560, 300, 16],
    ])
      floe(x, ...f);
    penguin(x, 34, 121);
    penguin(x, 555, 301, 1);
    berg(x, 40, 72, 26);
    berg(x, 596, 214, 24);
    floe(x, 352, 268, 32, 6);
    S(x, SHIP, SHIPI, 352, 272);
    drift(x, 352, 271, 18, WHITE, { tall: 6 });
    S(x, NARWHAL, { g: '#8fa9c9', G: '#637fa6', w: '#f4f1e2' }, 46, 332);
    afloat(x, 48, 330, 11, SEA);
  },
};
