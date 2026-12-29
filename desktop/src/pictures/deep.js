/* The bottom of the sea: corals, kelp, a city that sank, a wreck, chimneys that smoke, and somebody with eight arms */
import { box, dice, dots, grain } from './grid.js';
import { clam } from './treasure.js';
import { CROSS, S, drift, footing, hill, noise, round, shadow, stand } from './land.js';

const W = 640,
  H = 344,
  L = '#1c2b4a';
const SHADE = '#1c4a5e4c',
  SILT = ['#fff0c4', '#dfd3a0'],
  STONES = { grass: null, stone: ['#fff0c4', '#7f9484'] };
/* a branch, and at its end two thinner ones */
const branch = (put, x, y, way, len, thick, c, r) => {
  if (len < 2) return;
  let [a, b] = [x, y];
  for (let i = 0; i < len; i++) {
    a += Math.sin(way);
    b -= Math.cos(way);
    for (let q = 0; q < thick; q++) put(q || thick < 2 ? c[1] : c[0], Math.round(a) + q, Math.round(b));
  }
  for (const s of [-1, 1]) branch(put, a, b, way + s * (0.35 + r() * 0.35), len * 0.68, Math.max(1, thick - 1), c, r);
};
const coral = (x, a, b, c, h = 24, seed = a) => {
  shadow(x, a + 7, b, h * 0.62, 2.8, SHADE);
  stand(x, [h * 2, h + 4], put => branch(put, h, h + 4, 0, h * 0.36, 3, c, dice(seed)), a, b - 2, L);
  /* it grows on a stone */
  stand(
    x,
    [15, 6],
    put => round(put, 7, 6, 7, 6, (u, v) => (v > 0 ? null : u < -0.2 ? '#a9b8a4' : u < 0.45 ? '#7f9484' : '#5a7070')),
    a,
    b,
    L,
  );
  drift(x, a, b, 9, SILT, { tall: 2 });
};
const PINK = ['#ffb3c4', '#ec5f86'],
  ORANGE = ['#ffd08a', '#ff8a3c'],
  VIOLET = ['#dcb8ff', '#9a62d8'];
/* a round one with furrows */
const brain = (x, a, b, w = 13, c = ['#ffe08a', '#e5a63c', '#b9742f']) => {
  shadow(x, a + 6, b, w + 3, 3, SHADE);
  stand(
    x,
    [w * 2 + 1, w + 1],
    put =>
      round(put, w, w, w, w, (u, v, i, j) =>
        v > 0 ? null : (i + Math.round(2 * Math.sin(j / 1.5))) % 4 === 0 ? c[2] : u < -0.1 ? c[0] : c[1],
      ),
    a,
    b,
    L,
  );
  drift(x, a, b, w, SILT, { tall: 3 });
};
const kelp = (x, a, b, h, k = 0) => {
  shadow(x, a + 6, b, 8, 2, SHADE);
  stand(
    x,
    [13, h],
    put => {
      for (let j = 0; j < h; j++) {
        const i = 6 + Math.round(2.2 * Math.sin(j / 5 + k));
        put('#3f8a52', i, j, 2);
        if (j % 6 === 0) put('#7cc46a', i + 2, j, 3, 2);
        if (j % 6 === 3) put('#5cab5a', i - 3, j, 3, 2);
      }
    },
    a,
    b,
    L,
  );
  drift(x, a, b, 6, SILT, { tall: 3 });
};
/* a black smoker */
const chimney = (x, a, b, h) => {
  for (let n = 15; n >= 0; n--) {
    const y = b - h - 2 - n * 2.2,
      R = 2 + n * 0.32;
    round(
      (k, i, j) => box(x, k, i, j),
      a + 3 * Math.sin(n / 2.6),
      y,
      R,
      R,
      (u, v) => (u * u + v * v > 0.78 ? '#434d74' : u + v < -0.3 ? '#8f9ab5' : '#626d95'),
    );
  }
  const n = noise(a),
    bulge = 5,
    W = 3 + h * 0.42;
  shadow(x, a + 7, b + 2, W + 9, bulge + 2, SHADE);
  for (let j = 0; j < h + bulge; j++) {
    const w = Math.round(3 + Math.min(j, h) * 0.3 + (j / h) ** 3 * h * 0.12 + n(j / 2.5, 1) * 2.4 - 1);
    for (let i = -w; i <= w; i++) {
      const u = i / W,
        end = h + bulge * (1 - u * u) - 1 - j;
      if (end < 0 || (end < 3 && (end + 1) / 4 < grain(a + i, b + j))) continue;
      /* pipes beside each other, with a crack of fire between them now and then */
      const v = u * 1.4 + 0.5 * Math.sin(i * 1.5 + n(j / 8, 3) * 5),
        hot = n(i / 1.6, j / 5) > 0.83 && end > 4;
      box(
        x,
        Math.abs(i) === w && end > 3
          ? L
          : j < 2
            ? '#ffb84a'
            : hot
              ? '#ff7a35'
              : v < -0.5
                ? '#a08fa8'
                : v < 0.25
                  ? '#75658a'
                  : v < 0.8
                    ? '#574a70'
                    : '#3f3556',
        a + i,
        b - h + j,
      );
    }
  }
  footing(x, a, b, W, bulge, a, { grass: null, stone: ['#a08fa8', '#3f3556'], n: 7 });
};
const MARBLE = ['#f4f6ea', '#cfdcd8', '#8fb0b8'];
const column = (put, i, top, low) => {
  put(MARBLE[1], i - 1, top, 7, 2);
  for (let j = top + 2; j < low - 2; j++)
    for (let q = 0; q < 5; q++) put(MARBLE[q === 1 ? 0 : q === 4 ? 2 : q === 2 ? 2 : 1], i + q, j);
  put(MARBLE[1], i - 1, low - 2, 7, 2);
};
const temple = (x, a, b) => {
  shadow(x, a + 16, b, 38, 5, SHADE);
  stand(
    x,
    [58, 40],
    put => {
      put('#24436a', 6, 16, 45, 20);
      for (let n = 0; n < 5; n++) column(put, 5 + n * 10, n === 4 ? 24 : 15, 36);
      put(MARBLE[1], 1, 11, 41, 4);
      put(MARBLE[2], 1, 14, 41);
      for (let j = 0; j < 11; j++)
        for (let i = 21 - j * 2; i <= 21 + j * 2; i++)
          if (i < 35 || j > 7) put(j > 3 && Math.hypot(i - 21, j - 7) < 2.6 ? '#3b8fb0' : i < 21 ? MARBLE[0] : MARBLE[1], i, j);
      put(MARBLE[0], 0, 36, 58, 2);
      put(MARBLE[2], 0, 38, 58, 2);
      for (const [i, j] of [
        [12, 11],
        [13, 12],
        [13, 13],
        [30, 36],
        [31, 37],
      ])
        put('#5cab5a', i, j, 1, 3);
    },
    a,
    b,
    L,
  );
  /* one column fell over long ago */
  stand(
    x,
    [22, 6],
    put => {
      for (let i = 0; i < 22; i++)
        if (i % 8 !== 7) for (let j = 0; j < 5; j++) put(MARBLE[j < 1 ? 0 : j < 3 ? 1 : 2], i, j + (i > 15 ? 1 : 0));
    },
    a + 30,
    b + 7,
    L,
  );
  drift(x, a + 30, b + 7, 12, SILT, { tall: 3 });
  drift(x, a - 2, b, 30, SILT, { tall: 7, low: 4 });
  footing(x, a, b + 1, 30, 3, 8, STONES);
};
const statue = (x, a, b) => {
  shadow(x, a + 9, b, 13, 3, SHADE);
  stand(
    x,
    [16, 26],
    put => {
      round(put, 7, 5, 4.4, 5, u => (u < 0 ? MARBLE[0] : MARBLE[1]));
      put(MARBLE[2], 5, 5);
      put(MARBLE[2], 8, 5);
      put(MARBLE[1], 5, 10, 5, 2);
      for (let j = 12; j < 20; j++) put(MARBLE[j % 3 ? 0 : 1], 2, j, 11);
      put(MARBLE[2], 11, 12, 2, 8);
      put(MARBLE[1], 0, 20, 16, 6);
      put(MARBLE[2], 0, 24, 16, 2);
      put('#5cab5a', 3, 0, 5, 2);
    },
    a,
    b,
    L,
  );
  drift(x, a, b, 10, SILT, { tall: 6 });
};
const WRECK = [
  '......................kk........',
  '.........k............kwk.......',
  '........kwk..........kwk........',
  '........kwk.k........kwk....kk..',
  '......kkkwkkwk......kwk....kbbk.',
  '.....kssskwkk.......kwk...kbbbk.',
  '......ksk.kwk......kwk...kbbbk..',
  '.......k...kwk....kkwkkkkbbbBk..',
  'kkkk.......kwkkkkkbbbbbbbbbBBk..',
  'kbbbkkkkkkkkbbbbbbbbbbbkkbbBk...',
  'kbbbbbbbbbkkbbbkkbbbbbkddkBBk...',
  '.kbbkkbbbkddkbkddkbbbbbkkBBk....',
  '.kBBBBBBBkddkBBkkBBBBBBBBBBk....',
  '..kBkddkBBkkBBBBBBBBkdddkBk.....',
  '..kBBkkBBBBBBBBBBBBkddkBBBk.....',
  '...kkkkkkkkkkkkkkkkkkkkkkk......',
];
const OCTO = ['#ff9a7a', '#e8604f', '#b33f48'];
export const octopus = (x, a, b) => {
  shadow(x, a + 5, b, 25, 4, SHADE);
  stand(
    x,
    [44, 37],
    put => {
      for (let n = 0; n < 6; n++) {
        const d = n < 3 ? -1 : 1,
          k = n < 3 ? 2 - n : n - 3;
        for (let t = 0; t < 1; t += 0.03) {
          const i = 21 + d * (4 + k * 5 * t + 3 * k * t + 4 * t),
            j = 18 + 12 * Math.sin(t * 2.3) - (t > 0.75 ? (t - 0.75) * 18 * (k ? 1 : 0.3) : 0);
          put(OCTO[t < 0.25 ? 1 : k === 1 ? 0 : 1], i, j, 3, 3);
          if (t > 0.3 && k !== 1) put('#ffd2c0', i + 1, j + 2);
        }
      }
      round(put, 21, 10, 11, 10.5, (u, v) => (u < -0.35 && v < -0.2 ? '#ffc0a6' : u < 0.45 ? OCTO[0] : OCTO[1]));
      put(OCTO[0], 13, 14, 17, 5);
      for (const i of [15, 24]) {
        put('#ffffff', i, 11, 4, 4);
        put('#2a1a30', i + 1, 12, 2, 3);
      }
      put(OCTO[2], 20, 17, 3);
    },
    a,
    b,
    L,
  );
  drift(x, a, b, 24, SILT, { tall: 4 });
};
const JELLY = (x, a, b, c = ['#ffe1f4', '#f0a6dc', '#c06ab8']) => {
  round(
    (k, i, j) => k && box(x, k, i, j),
    a,
    b,
    7,
    7,
    (u, v) => (v > 0.1 ? null : u * u + v * v > 0.78 ? c[0] : u < 0 ? c[1] : c[2]),
  );
  for (let n = -2; n < 3; n++)
    for (let j = 1; j < 11 - Math.abs(n) * 2; j++) box(x, c[n % 2 ? 2 : 1], a + n * 2.6 + Math.sin(j / 2 + n), b + j);
};
const bubbles = (x, a, b, n, seed) => {
  const r = dice(seed);
  for (let i = 0; i < n; i++) {
    const [q, y, s] = [a + r() * 10 - 5, b - i * 7 - r() * 4, r() > 0.55 ? 2 : 1.3];
    round(
      (k, i2, j) => k && box(x, k, i2, j),
      q,
      y,
      s,
      s,
      (u, v) => (u * u + v * v > 0.4 ? '#d6f4fb' : null),
    );
  }
};
const FISH = ['..kkk..k', '.kaaakkk', 'kwabaaak', '.kaaakkk', '..kkk..k'];
const fish = (x, a, b, c, d, flip) =>
  S(x, flip ? FISH.map(r => [...r].reverse().join('')) : FISH, { k: L, a: c, b: d, w: '#ffffff' }, a, b);
const ANGLER = [
  '.....kkk...........',
  '....k...k..........',
  '...yy....kkkkk.....',
  '..yyyy.kkdddddkk.k.',
  '...yy.kdddddddddkdk',
  '.....kddwwdddddddDk',
  '....kdddwkdddddDDDk',
  '....kkwkwkwkddDDkDk',
  '....k.......kDDk.k.',
  '....kwkwkwkwDDk....',
  '.....kkddddDkk.....',
  '.......kkkkk.......',
];
const ANCHOR = [
  '....kkk....',
  '...kaaak...',
  '...kakak...',
  '.kkkaakkkk.',
  '.kaaaaaaak.',
  '.kkkkakkkk.',
  '....kak....',
  'k...kak...k',
  'kk..kak..kk',
  'kak.kak.kak',
  'kaakkakkaak',
  '.kaaaaaaak.',
  '..kkaaakk..',
  '....kkk....',
];

export const deep = {
  ink: '#6b5a4a',
  seeds: [61, 24, 40],
  ground: ['#f3e3b0', '#dfd6a6', '#b7cba4', '#8fbba0'],
  beach: '#fff3c8',
  crumbs: [1400, 260],
  cliff: { rock: ['#d3c79a', '#9aa88e', '#66888c', '#2b5a78'], tall: 8, foam: '#1b4473' },
  shore: '#3a7f96',
  sea: ['#6cc3cc', '#3f9ab8', '#2c759f', '#225a8a', '#1b4473'],
  foam: '#a2e2e0',
  wave: '#4b9cbc',
  old: '#8a7a52',
  north: '#fbeac0',
  trail: '#d8322f',
  spots: [
    [0.13, 0.68],
    [0.29, 0.27],
    [0.5, 0.66],
    [0.67, 0.32],
    [0.82, 0.68],
  ],
  seats: [[208, 160], [196, 270], [296, 178], [566, 138], [448, 262], [574, 262]], // prettier-ignore
  treasure: clam,
  way: [[0.17, 0.72], [0.235, 0.52], [0.265, 0.38], [0.33, 0.35], [0.4, 0.4], 2, [0.62, 0.62], 3, [0.82, 0.36], 4],
  is(a, b, n) {
    const X = a / W,
      Y = b / H,
      q = (cx, cy, rx, ry) => 1 - Math.hypot((X - cx) / rx, (Y - cy) / ry);
    return (
      Math.max(
        q(0.17, 0.62, 0.15, 0.33),
        q(0.28, 0.32, 0.17, 0.26),
        q(0.48, 0.62, 0.17, 0.27),
        q(0.65, 0.36, 0.17, 0.27),
        q(0.82, 0.55, 0.13, 0.33),
        q(0.4, 0.45, 0.1, 0.16),
        q(0.74, 0.5, 0.1, 0.18),
      ) +
        (n(a / 20, b / 20) - 0.5) * 0.5 +
        (n(a / 7, b / 7) - 0.5) * 0.16 >
      0
    );
  },
  under({ x, M }) {
    /* light from above */
    for (const [a, w] of [
      [60, 26],
      [190, 40],
      [330, 24],
      [430, 46],
      [560, 22],
    ])
      for (let y = 0; y < 190; y++)
        for (let i = 0; i < w; i++)
          if (0.42 - y / 460 > grain(a + i, y)) box(x, 'rgba(226,255,246,.34)', a + i - Math.round(y * 0.35), y);
    const r = dice(5);
    /* shells, stars and stones */
    for (let k = 0; k < 150; k++) {
      const [a, b] = [Math.floor(8 + r() * (W - 20)), Math.floor(8 + r() * (H - 20))];
      if (!M[b * W + a] || !M[(b + 7) * W + a + 5] || !M[(b - 6) * W + a - 4]) continue;
      const w = r();
      if (w < 0.4) dots(x, ['.ll.', 'lsss'], { l: '#fff0c4', s: '#8a9a86' }, a, b);
      else if (w < 0.62) dots(x, ['..o..', 'ooooo', '.ooo.', '.o.o.'], { o: '#f0825e' }, a, b);
      else if (w < 0.8) dots(x, ['.p.p.', 'ppppp', '.ppp.'], { p: '#fbe6ee' }, a, b);
      else dots(x, ['g..g', '.gg.'], { g: '#4f9468' }, a, b);
    }
    /* ripples in the sand */
    for (let k = 0; k < 90; k++) {
      const [a, b] = [Math.floor(r() * W), Math.floor(r() * H)];
      for (let i = 0; i < 12; i++) {
        const y = b + Math.round(1.4 * Math.sin(i / 2.4));
        if (M[y * W + a + i] && M[(y + 6) * W + a + i + 6] && M[(y - 6) * W + a + i - 6])
          box(x, i % 6 < 3 ? '#fff6d2' : '#a9a878', a + i, y);
      }
    }
  },
  lay({ x, put, at, q }) {
    const [a0, b0] = at(0),
      [a1, b1] = at(1),
      [a2, b2] = at(2),
      [a3, b3] = at(3),
      [a4, b4] = at(4);
    for (const [i, j, h] of [
      [-30, -6, 34],
      [-10, -14, 44],
      [10, -8, 28],
    ])
      put(b0 + j, () => chimney(x, a0 + i, b0 + j, h));
    put(b1 - 4, () => temple(x, a1 - 26, b1 + 2));
    put(b1 + 14, () => statue(x, a1 + 28, b1 + 12));
    for (const [i, j, c, h] of [
      [-44, 4, PINK, 26],
      [-26, 16, ORANGE, 20],
      [38, -14, VIOLET, 26],
      [52, 6, PINK, 22],
    ])
      put(b2 + j, () => coral(x, a2 + i, b2 + j, c, h));
    put(b2 - 10, () => brain(x, a2 - 16, b2 - 8, 11));
    put(b2 + 22, () => brain(x, a2 + 22, b2 + 24, 9, ['#c8f0b8', '#7cc07a', '#4b8d6c']));
    put(b3, () => {
      shadow(x, a3 + 14, b3 + 1, 24, 5, SHADE);
      S(x, WRECK, { k: L, b: '#b9804e', B: '#7f5234', d: '#22304e', w: '#e0c69a', s: '#fff3da' }, a3 + 4, b3 + 1);
      drift(x, a3 + 2, b3 + 1, 17, SILT, { tall: 4, low: 4 });
      footing(x, a3, b3 + 1, 20, 3, 6, STONES);
    });
    for (const [i, j, w] of [
      [214, 176, 18],
      [330, 142, 20],
      [452, 170, 18],
      [96, 268, 16],
      [540, 206, 15],
      [300, 262, 15],
    ])
      put(j, () => hill(x, i, j, w, ['#fff0c4', '#dcd2a2', '#a5b692'], '#7f9484'));
    put(b4 + 7, () => S(x, CROSS, { r: '#e8402f', R: '#ff9d88' }, a4, b4 + 7));
    put(b3 + 26, () => {
      shadow(x, a3 + 48, b3 + 26, 9, 2.4, SHADE);
      S(x, ANCHOR, { k: L, a: '#9fb2c8' }, a3 + 44, b3 + 28);
      drift(x, a3 + 44, b3 + 27, 9, SILT, { tall: 3 });
    });
    for (const [a, b, h, k] of [
      [0.36, 0.42, 40, 1],
      [0.38, 0.45, 32, 3],
      [0.345, 0.46, 28, 5],
      [0.79, 0.44, 36, 0],
      [0.81, 0.47, 26, 2],
      [0.9, 0.56, 38, 4],
      [0.92, 0.6, 28, 1],
      [0.75, 0.62, 30, 3],
      [0.09, 0.5, 30, 2],
      [0.24, 0.72, 34, 0],
      [0.26, 0.76, 24, 4],
      [0.57, 0.42, 28, 2],
    ]) {
      const [i, j] = q(a, b);
      put(j, () => kelp(x, i, j, h, k));
    }
    for (const [a, b, c, h] of [
      [0.2, 0.5, ORANGE, 18],
      [0.19, 0.83, PINK, 20],
      [0.74, 0.48, ORANGE, 18],
      [0.43, 0.42, VIOLET, 16],
    ]) {
      const [i, j] = q(a, b);
      put(j, () => coral(x, i, j, c, h));
    }
  },
  loose({ x }) {
    octopus(x, 398, 86);
    S(x, ANGLER, { k: '#101b34', d: '#5a5f8c', D: '#3c4270', w: '#f4f6ff', y: '#ffe98a' }, 238, 330);
    JELLY(x, 52, 40);
    JELLY(x, 82, 62, ['#e2f6ff', '#9fd4f4', '#6a9ad8']);
    JELLY(x, 540, 300);
    for (const f of [
      [330, 60, '#ffc93f', '#ff8a3c'],
      [346, 68, '#ffc93f', '#ff8a3c'],
      [326, 74, '#ffc93f', '#ff8a3c'],
      [500, 40, '#7fd0f0', '#3f86b5', 1],
      [518, 48, '#7fd0f0', '#3f86b5', 1],
      [260, 268, '#ff9fb4', '#e2495b'],
      [40, 300, '#ffc93f', '#ff8a3c', 1],
      [420, 322, '#ff9fb4', '#e2495b', 1],
    ])
      fish(x, ...f);
    bubbles(x, 212, 300, 6, 3);
    bubbles(x, 452, 60, 6, 9);
    bubbles(x, 26, 200, 7, 4);
  },
};
