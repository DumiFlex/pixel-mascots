/* The desert: dunes, an oasis, pyramids and somebody's stone cat in front of them, a gorge, and a river with a crocodile */
import { box, grain } from './grid.js';
import { coffin } from './treasure.js';
import { CROSS, PALM, PALMI, S, pond, round, stand } from './land.js';

const W = 640,
  H = 344,
  L = '#5a2f22',
  STONE = ['#ffe6a6', '#eec06a', '#c98a45', '#a86a35'];

const pyramid = (x, a, b, h) =>
  stand(
    x,
    [h * 2, h],
    put => {
      for (let j = 0; j < h; j++) {
        const row = j >> 2,
          w = row * 4 + 2;
        for (let i = -w; i <= w; i++) {
          if (Math.abs(i) >= h) continue;
          const lit = i < w * 0.25,
            joint = j % 4 === 3 || (i + (row % 2) * 4 + 400) % 9 === 0;
          put(
            j < 5 ? (lit ? '#fff3b0' : '#ffc93f') : lit ? (joint ? STONE[1] : STONE[0]) : joint ? STONE[3] : STONE[2],
            h + i,
            j,
          );
        }
      }
    },
    a,
    b,
    L,
  );
/* the big stone one, with ears */
const CAT = [
  '..k..k..................',
  '.kwkkwk.................',
  '.kbwbwbk................',
  'kbkwwkwbk...............',
  'kbwwwwwbk...............',
  'kbwkkwwbk....kkkkkkkk...',
  'kbbwwwbbkkkkkwwwwwwwwkk.',
  '.kbwwwbwwwwwwwwwwwwwwwsk',
  '.kwwwwwwwwwwwwwwwwwwwssk',
  '.kwwwwwwwwwwwwwwwwwwsssk',
  'kwwwwwwkkkkkwwwwwwwwsssk',
  'kwwwwwwwwwwwkwwwwwwssssk',
  'kkkkkkkkkkkkkkkkkkkkkkkk',
];
const CAMEL = [
  '................kkk..',
  '....kk...kk....kcckk.',
  '...kcck.kcck...kckcck',
  '..kcccckcccck..kccckk',
  '.kcccccccccccckkcck..',
  'kcccccrrrrccccccck...',
  'kkccccryyrccccccck...',
  'k.kcccrrrrcccckkk....',
  '..kccccccccccck......',
  '..kckckkkkkckck......',
  '..kckck...kckck......',
  '..kckck...kckck......',
  '..kckck...kckck......',
  '..kkkkk...kkkkk......',
];
const CAMELI = { k: L, c: '#b8743a', r: '#d8432f', y: '#ffd95e' };
const TENT = [
  '........k........',
  '.......kwk.......',
  '......kwrwk......',
  '.....kwwrrwk.....',
  '....kwwrrrrwk....',
  '...kwwwrrwwrwk...',
  '..kwwwrrkkwwrwk..',
  '.kwwwrrkddkwwrwk.',
  'kwwwwrrkddkwwrrwk',
  'kwwwrrkddddkwwrwk',
  'kkkkkkkkkkkkkkkkk',
];
const CROC = [
  '.....kk....................',
  '..kkkgGkkkkkkkkkkkk........',
  'kkggggggGgGgGgGgGgGkkk.....',
  'kggggggggggggggggggggGkkkk.',
  'kwkwkwkkgggggggggggggggggGk',
  '.k.k.k..kkkkkkkkkkkkkkkkkk.',
];
const DHOW = [
  '..........kk.......',
  '.........kwk.......',
  '........kwwk.......',
  '.......kwwwk.......',
  '......kwwwwk.......',
  '.....kwwwwsk.......',
  '....kwwwwwsk.......',
  '...kwwwwwssk.......',
  '..kwwwwwwssk.......',
  '..kkkkkkkkkk.....kk',
  '..........k....kkbk',
  'kkkkkkkkkkkkkkkkbbk',
  'kbbbbbbbbbbbbbbbbk.',
  '.kBBBBBBBBBBBBBBk..',
  '..kkkkkkkkkkkkkk...',
];
const obelisk = (x, a, b, h = 28) =>
  stand(
    x,
    [9, h],
    put => {
      for (let j = 0; j < h; j++) {
        const w = j < 4 ? j : j > h - 4 ? 9 : 6 + (j > h / 2 ? 1 : 0),
          l = Math.round((9 - w) / 2);
        for (let i = 0; i < w; i++) put(j < 4 ? '#ffc93f' : i < w / 2 ? STONE[0] : STONE[2], l + i, j);
      }
      for (let j = 7; j < h - 6; j += 4) put('#8a5530', 3, j, 2, j % 8 === 7 ? 2 : 1);
    },
    a,
    b,
    L,
  );
/* red rock with a flat top */
const mesa = (x, a, b, w, h) =>
  stand(
    x,
    [w + 10, h],
    put => {
      for (let j = 0; j < h; j++) {
        const out = Math.round((j / h) ** 2 * 5) + (j % 6 < 2 ? 0 : 1);
        for (let i = 5 - out; i < w + 5 + out; i++) {
          const band = Math.floor((j + Math.sin(i / 6) * 1.4) / 4);
          put(
            j < 2 ? '#ffc98a' : i > w * 0.66 + 5 ? ['#9c4a34', '#87402f'][band % 2] : ['#e08a52', '#c96a40', '#d97a48'][band % 3],
            i,
            j,
          );
        }
      }
    },
    a,
    b,
    L,
  );
const CACTUS = [
  '...kk...',
  '..kggk..',
  '..kgGk.k',
  'k.kgGkkgk'.slice(0, 8),
  'kgkgGkgk',
  'kggggggk',
  '.kkgGkk.',
  '..kgGk..',
  '..kgGk..',
  '..kkkk..',
];
/* half of it is under the sand */
const BONES = [
  '....kkkk..............',
  '..kkwwwwk..k..k..k....',
  '.kwwwwkwwkkwkkwkkwk...',
  '.kwkkwwwwwwwwwwwwwwkk.',
  '.kwwwwwwkkwkkwkkwkkwwk',
  '..kwkwkk..k..k..k..kk.',
];

export const sand = {
  ink: L,
  seeds: [42, 5, 77],
  ground: ['#ffe2a0', '#f8cf82', '#efb966', '#e2a052'],
  beach: '#fff0c2',
  shore: '#a87a4a',
  sea: ['#d8f0d8', '#9fdccb', '#68c2be', '#4aa7b2', '#3f93a6'],
  foam: '#f6fbe8',
  wave: '#a8e0d8',
  old: '#b9743c',
  trail: '#b3202c',
  spots: [
    [0.21, 0.3],
    [0.17, 0.66],
    [0.44, 0.64],
    [0.6, 0.35],
    [0.79, 0.7],
  ],
  seats: [[168, 146], [66, 262], [322, 288], [566, 132], [412, 246], [566, 262]], // prettier-ignore
  treasure: coffin,
  way: [0, [0.13, 0.48], 1, [0.3, 0.82], 2, [0.5, 0.42], 3, [0.76, 0.42], 4],
  is(a, b, n) {
    const X = a / W,
      Y = b / H,
      q = (cx, cy, rx, ry) => 1 - Math.hypot((X - cx) / rx, (Y - cy) / ry),
      river = Math.abs(X - 0.335 - 0.035 * Math.sin(Y * 9) - (Y - 0.5) * 0.1) < 0.011 + Math.max(0, 0.3 - Y) * 0.06;
    return (
      !river &&
      Math.max(q(0.3, 0.5, 0.29, 0.45), q(0.62, 0.48, 0.34, 0.42), q(0.8, 0.62, 0.17, 0.32)) +
        (n(a / 30, b / 30) - 0.5) * 0.34 +
        (n(a / 9, b / 9) - 0.5) * 0.1 >
        0
    );
  },
  under({ x, M }) {
    /* the dunes: a sharp edge, light on one side of it and shade under it */
    const dune = (a, b, w, h) => {
      for (let i = 0; i < w; i++) {
        const t = i / w,
          y = b - Math.round(Math.sin(t * Math.PI) ** 1.5 * h);
        for (let j = 0; j < h * 0.9 * Math.sin(t * Math.PI); j++) {
          const X = a + i + Math.round(j * 0.5);
          if (M[(y + j) * W + X] && (1 - j / h) * 1.1 > grain(X, y + j)) box(x, '#cf8a42', X, y + j);
        }
        if (M[y * W + a + i]) box(x, '#fff3c4', a + i, y - 1);
      }
    };
    for (const d of [
      [100, 150, 60, 9],
      [72, 190, 44, 7],
      [120, 276, 60, 8],
      [238, 130, 62, 10],
      [262, 170, 48, 7],
      [330, 110, 40, 7],
      [330, 276, 60, 9],
      [420, 250, 50, 8],
      [440, 190, 64, 10],
      [510, 200, 50, 8],
      [540, 160, 36, 6],
      [400, 300, 50, 7],
    ])
      dune(...d);
    /* green along the river */
    for (let y = 20; y < H - 14; y++)
      for (let a = 190; a < 250; a++) {
        const i = y * W + a,
          near = d => !M[i - d] || !M[i + d];
        if (M[i] && (near(4) || (near(9) && grain(a, y) > 0.5))) box(x, near(3) ? '#6f9d4c' : '#9dbb62', a, y);
      }
  },
  lay({ x, put, at, q }) {
    const [a0, b0] = at(0),
      [a1, b1] = at(1),
      [a2, b2] = at(2),
      [a3, b3] = at(3),
      [a4, b4] = at(4);
    for (const [i, j, w, h] of [
      [-32, -6, 24, 24],
      [-4, -12, 30, 34],
      [28, -4, 20, 18],
    ])
      put(b0 + j, () => mesa(x, a0 + i, b0 + j, w, h));
    put(b1, () => S(x, TENT, { k: L, w: '#fff3da', r: '#d8432f', d: '#6b2c2a' }, a1 - 30, b1 - 4));
    put(b1 + 6, () => S(x, TENT, { k: L, w: '#fff3da', r: '#3f86b5', d: '#23405a' }, a1 - 12, b1 + 8));
    put(b1 + 12, () => S(x, CAMEL, CAMELI, a1 + 20, b1 + 14));
    put(b2, () => pond(x, a2, b2, 30, 11));
    for (const [i, j] of [
      [-36, -2],
      [-28, 12],
      [32, -6],
      [40, 6],
      [22, 16],
      [-18, -10],
    ])
      put(b2 + j, () => S(x, PALM, PALMI, a2 + i, b2 + j));
    for (const [i, j, h] of [
      [-34, -14, 30],
      [8, -10, 46],
      [52, -4, 34],
    ])
      put(b3 + j, () => pyramid(x, a3 + i, b3 + j, h));
    put(b3 + 12, () => S(x, CAT, { k: L, w: STONE[1], s: STONE[2], b: '#3f86b5' }, a3 - 24, b3 + 14));
    put(b4 + 7, () => S(x, CROSS, { r: '#d8232f', R: '#ff7d6a' }, a4, b4 + 7));
    put(b4 - 6, () => obelisk(x, a4 - 18, b4 - 6));
    put(b4 - 7, () => obelisk(x, a4 + 18, b4 - 6));
    for (const [a, b, what] of [
      [0.3, 0.2, 0],
      [0.27, 0.52, 0],
      [0.3, 0.86, 1],
      [0.53, 0.75, 1],
      [0.86, 0.6, 1],
      [0.68, 0.62, 1],
      [0.5, 0.24, 1],
      [0.63, 0.78, 2],
      [0.37, 0.4, 0],
      [0.38, 0.45, 0],
    ]) {
      const [i, j] = q(a, b);
      put(j, () =>
        what === 1
          ? S(x, CACTUS, { k: L, g: '#8fbf5a', G: '#5b8f43' }, i, j)
          : what
            ? S(x, BONES, { k: L, w: '#fff8e4' }, i, j)
            : S(x, PALM, PALMI, i, j),
      );
    }
    for (const [i, j, f] of [
      [262, 196, 0],
      [286, 190, 0],
      [310, 186, 0],
    ])
      put(j + f, () => S(x, CAMEL, CAMELI, i + 14, j));
  },
  loose({ x }) {
    S(x, DHOW, { k: L, w: '#fff3da', s: '#d8c199', b: '#c98a52', B: '#8a5530' }, 34, 100);
    S(x, CROC, { k: L, g: '#8fae5a', G: '#64853f', w: '#ffffff' }, 262, 332);
    S(x, DHOW, { k: L, w: '#ffd9a0', s: '#e0a860', b: '#c98a52', B: '#8a5530' }, 606, 300);
    round(
      (k, i, j) => box(x, k, i, j),
      40,
      40,
      11,
      11,
      (u, v) => (u * u + v * v > 0.8 ? '#f0a63a' : '#ffd95e'),
    );
    for (let k = 0; k < 12; k++)
      for (let n = 14; n < 19; n++)
        box(x, '#f0a63a', 40 + Math.cos((k * Math.PI) / 6) * n, 40 + Math.sin((k * Math.PI) / 6) * n, 1, 1);
  },
};
