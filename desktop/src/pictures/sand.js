/* The desert: dunes, an oasis, pyramids and somebody's stone cat in front of them, a gorge, and a river with a crocodile */
import { box, grain } from './grid.js';
import { coffin } from './treasure.js';
import { CROSS, PALM, PALMI, S, afloat, bridge, built, drift, footing, hill, noise, pond, round, shadow, stand } from './land.js';

const W = 640,
  H = 344,
  L = '#5a2f22',
  STONE = ['#ffe6a6', '#eec06a', '#c98a45', '#a86a35'];

const SHADE = '#7a3a1c48',
  DUST = ['#ffeab4', '#f6cc80'],
  SAND = { grass: null, stone: ['#ffeab4', '#a8653a'] },
  SEA = { foam: '#f6fbe8', deep: '#2f7f92' };
const pyramid = (x, a, b, h) => {
  /* its shadow has a point as well */
  for (let j = 0; j < h * 0.42; j++) box(x, SHADE, a + 4 + j, b + 2 - j, h * 1.55 - j * 1.9, 1);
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
  /* half a row is under the sand already, and a few stones came down */
  drift(x, a, b, h - 1, DUST, { tall: 6, low: 4 });
  footing(x, a, b, h, 2, a, SAND);
};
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
const obelisk = (x, a, b, h = 28) => {
  shadow(x, a + 13, b, 16, 2.4, SHADE);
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
  drift(x, a, b, 9, DUST, { tall: 4 });
};
/* red rock with a flat top */
const mesa = (x, a, b, w, h) => {
  const bulge = 5,
    n = noise(a),
    W = (w >> 1) + 6;
  shadow(x, a + 14, b + 2, W + 13, bulge + 2, SHADE);
  for (let i = -W; i <= W; i++) {
    const u = i / W,
      /* the wall is in columns, each a bit further out or in than the next */
      col = n((i + 50) / 3.4, 2),
      low = Math.round(b + bulge * (1 - u * u));
    for (let y = b - h; y < low; y++) {
      const j = y - (b - h),
        t = j / (h + bulge),
        out = (w >> 1) - 1 + Math.round(col * 2 + (t > 0.55 ? ((t - 0.55) / 0.45) ** 1.6 * 7 : 0));
      if (Math.abs(i) > out) continue;
      const end = low - y;
      if (end < 3 && end / 4 < grain(a + i, y)) continue;
      const v = u * 1.1 + (col - 0.5) * 1.1,
        band = Math.floor((j + Math.sin((i + a) / 6) * 1.4) / 4) % 3,
        c =
          v < -0.25
            ? ['#f0a066', '#de8450', '#e6925a']
            : v < 0.4
              ? ['#d97a48', '#c1623c', '#cc6e42']
              : ['#a04c36', '#863c2e', '#93442f'];
      box(x, (Math.abs(i) >= out || !j) && end > 3 ? L : j < 4 ? (v < 0.4 ? '#ffd79c' : '#e6a060') : c[band], a + i, y);
    }
  }
  footing(x, a, b, W, bulge, a, { grass: null, stone: ['#f0a066', '#863c2e'], n: 9 });
};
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
  crumbs: [700, 200],
  cliff: { rock: ['#f3bd78', '#d08f50', '#a5663a', '#6b3a26'], tall: 5 },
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
  way: [[0.21, 0.36], [0.14, 0.45], [0.13, 0.62], [0.2, 0.76], [0.3, 0.76], [0.4, 0.74], [0.52, 0.72], [0.53, 0.55], [0.56, 0.43], [0.7, 0.41], [0.78, 0.5], 4], // prettier-ignore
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
    /* green around the water hole */
    for (let j = -24; j <= 24; j++)
      for (let i = -56; i <= 56; i++) {
        const d = Math.hypot(i / 54, j / 23),
          [a, b] = [282 + i, 222 + j];
        if (M[b * W + a] && (1 - d) * 2.2 > grain(a, b)) box(x, d < 0.72 ? '#8fb257' : '#b3c26c', a, b);
      }
    /* where the camels came along */
    for (let i = 0; i < 26; i++) box(x, '#b9743c', 336 + i * 5, 188 - Math.round(6 * Math.sin(i / 5)) - (i % 2) * 2, 2, 1);
    /* green along the river */
    for (let y = 20; y < H - 14; y++)
      for (let a = 190; a < 250; a++) {
        const i = y * W + a,
          near = d => !M[i - d] || !M[i + d];
        if (M[i] && (near(4) || (near(9) && grain(a, y) > 0.5))) box(x, near(3) ? '#6f9d4c' : '#9dbb62', a, y);
      }
  },
  lay({ x, put, at, q }) {
    const palm = (i, j) => built(x, PALM, PALMI, i, j, 5, { shade: SHADE }),
      camel = (i, j) => {
        shadow(x, i + 4, j, 10, 2, SHADE);
        S(x, CAMEL, CAMELI, i, j);
      };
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
    for (const [i, j, r, d] of [
      [-30, -4, '#d8432f', '#6b2c2a'],
      [-12, 8, '#3f86b5', '#23405a'],
    ])
      put(b1 + j, () => {
        shadow(x, a1 + i + 7, b1 + j, 12, 2.6, SHADE);
        S(x, TENT, { k: L, w: '#fff3da', r, d }, a1 + i, b1 + j);
        drift(x, a1 + i - 5, b1 + j, 4, DUST, { tall: 2, low: 2 });
        drift(x, a1 + i + 7, b1 + j, 3, DUST, { tall: 2, low: 2 });
      });
    put(b1 + 14, () => camel(a1 + 20, b1 + 14));
    put(b2, () => pond(x, a2, b2, 30, 11));
    for (const [i, j] of [
      [-36, -2],
      [-28, 12],
      [32, -6],
      [40, 6],
      [22, 16],
      [-18, -10],
    ])
      put(b2 + j, () => palm(a2 + i, b2 + j));
    for (const [i, j, h] of [
      [-34, -14, 30],
      [8, -10, 46],
      [52, -4, 34],
    ])
      put(b3 + j, () => pyramid(x, a3 + i, b3 + j, h));
    put(b3 + 14, () => {
      shadow(x, a3 - 16, b3 + 14, 16, 3, SHADE);
      S(x, CAT, { k: L, w: STONE[1], s: STONE[2], b: '#3f86b5' }, a3 - 24, b3 + 14);
      drift(x, a3 - 22, b3 + 14, 13, DUST, { tall: 4 });
    });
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
          ? built(x, CACTUS, { k: L, g: '#8fbf5a', G: '#5b8f43' }, i, j, 3, { shade: SHADE, grass: null })
          : what
            ? (S(x, BONES, { k: L, w: '#fff8e4' }, i, j), drift(x, i, j, 13, DUST, { tall: 3 }))
            : palm(i, j),
      );
    }
    put(268, () => bridge(x, 246, 262));
    for (const [i, j, w] of [
      [530, 184, 14],
      [360, 262, 18],
      [96, 128, 16],
    ])
      put(j, () => hill(x, i, j, w, ['#fff0c0', '#f8cf82', '#d99a50'], '#b9743c'));
    for (const [i, j, f] of [
      [262, 196, 0],
      [286, 190, 0],
      [310, 186, 0],
    ])
      put(j + f, () => camel(i + 14, j));
  },
  loose({ x }) {
    S(x, DHOW, { k: L, w: '#fff3da', s: '#d8c199', b: '#c98a52', B: '#8a5530' }, 34, 100);
    afloat(x, 34, 99, 9, SEA);
    S(x, CROC, { k: L, g: '#8fae5a', G: '#64853f', w: '#ffffff' }, 262, 332);
    afloat(x, 263, 330, 12, SEA);
    S(x, DHOW, { k: L, w: '#ffd9a0', s: '#e0a860', b: '#c98a52', B: '#8a5530' }, 606, 300);
    afloat(x, 606, 299, 9, SEA);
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
