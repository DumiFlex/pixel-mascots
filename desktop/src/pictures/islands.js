/* The islands of the stories, one for each: what is land, what the way goes past, and what stands there */
import { deep } from './deep.js';
import { box, dots } from './grid.js';
import { ice } from './ice.js';
import {
  CROSS,
  HUT,
  HUTI,
  INK,
  LIGHT,
  LIGHTI,
  PALM,
  PALMI,
  S,
  SHIP,
  SHIPI,
  SNAKE,
  SNAKEI,
  afloat,
  PLANK,
  bridge,
  built,
  hill,
  mount,
  pond,
  shadow,
  tree,
  volcano,
} from './land.js';
import { sand } from './sand.js';
import { sky } from './sky.js';

const W = 640,
  H = 344;

/* between the points of a line, softly */
const along = (l, fn) => {
  for (let i = 0; i < l.length - 1; i++)
    for (let t = 0; t < 1; t += 0.02) {
      const p = [l[i - 1] || l[i], l[i], l[i + 1], l[i + 2] || l[i + 1]],
        [a, b] = [0, 1].map(
          k =>
            0.5 *
            (2 * p[1][k] +
              (p[2][k] - p[0][k]) * t +
              (2 * p[0][k] - 5 * p[1][k] + 4 * p[2][k] - p[3][k]) * t * t +
              (3 * p[1][k] - p[0][k] - 3 * p[2][k] + p[3][k]) * t ** 3),
        );
      fn(Math.round(a), Math.round(b), (i + t) / (l.length - 1));
    }
};
/* wider the nearer it is to the sea */
const river = (x, l) => {
  const w = t => Math.round(4 + t * 5);
  along(l, (a, b, t) => box(x, '#6e5236', a - (w(t) >> 1) - 1, b, w(t) + 2, 2));
  along(l, (a, b, t) => box(x, '#79b9dc', a - (w(t) >> 1), b, w(t), 2));
  along(l, (a, b, t) => box(x, '#4f88b0', a - (w(t) >> 1), b, 1, 2));
  along(l, (a, b, t) => (b + a) % 11 < 3 && box(x, '#e4f8fb', a - (w(t) >> 2), b, 2, 1));
};
/* and over the cliff it goes */
const fall = (x, a, b, w) => {
  for (let j = 0; j < 10; j++)
    for (let i = 0; i < w; i++)
      box(x, (i * 3 + (j >> 1)) % 5 < 2 ? '#ffffff' : i % 3 ? '#9fd2ec' : '#79b9dc', a - (w >> 1) + i, b + j);
  for (let i = -w; i <= w; i++) if ((i + 20) % 5 < 4) box(x, '#ffffff', a + i, b + 10 + ((i + 20) % 3 ? 0 : 1), 1, 2);
};
/* a field, seen from the side, with its rows */
const field = (x, a, b, w, h, [c, d]) => {
  for (let j = 0; j < h; j++) {
    const l = a - (w >> 1) + Math.round((h - j) * 0.6);
    box(x, '#7a5a38', l - 1, b + j, w + 2, 1);
    if (j && j < h - 1) for (let i = 0; i < w; i++) box(x, (i + Math.round(j * 0.6)) % 5 < 3 ? c : d, l + i, b + j);
  }
};
/* planks out into the bay, on posts, and a boat that is tied to them */
const jetty = (x, a, b) => {
  for (let j = 0; j < 24; j++) {
    if (j % 6 === 0) (box(x, INK, a - 1, b - j, 2, 5), box(x, INK, a + 8, b - j, 2, 5));
    box(x, INK, a, b - j, 9, 1);
    box(x, j % 3 ? PLANK[0] : PLANK[1], a + 1, b - j, 7, 1);
  }
  box(x, INK, a, b - 24, 9);
  const rows = ['.....k......', '....kwk.....', '....kwwk....', '....kwwwk...', '....kwwwsk..', '....kkkkkkk.', '.....k......', 'kkkkkkkkkkkk', 'krrrrrrrrrrk', '.kRRRRRRRRk.', '..kkkkkkkk..']; // prettier-ignore
  dots(x, rows, { k: INK, w: '#fff3da', s: '#d8c199', r: '#dc5240', R: '#a83a30' }, a - 17, b - 26);
  afloat(x, a - 11, b - 16, 6);
};

const torn = {
  seeds: [3, 9, 21],
  ground: ['#ecd6a0', '#e2cf92', '#cfcb86', '#b9c47c'],
  beach: '#f8e9bd',
  shore: '#8a7250',
  sea: ['#e7efd4', '#c4dfd0', '#9fcfcb', '#8cc2c6', '#7fb5bf'],
  foam: '#f4f7e4',
  wave: '#5f9fae',
  /* what the way goes past */
  spots: [
    [0.2, 0.33],
    [0.25, 0.72],
    [0.49, 0.47],
    [0.77, 0.33],
    [0.76, 0.74],
  ], // a volcano, a hot spring, a pond, a harbour, and the X
  way: [[0.225, 0.42], [0.175, 0.5], [0.15, 0.62], [0.17, 0.72], [0.25, 0.757], [0.36, 0.655], [0.45, 0.56], [0.55, 0.5], [0.61, 0.37], [0.76, 0.395], [0.85, 0.5], [0.81, 0.66], 4], // prettier-ignore
  is(a, b, n1) {
    const X = a / W,
      Y = b / H,
      q = (cx, cy, rx, ry) => 1 - Math.hypot((X - cx) / rx, (Y - cy) / ry),
      z = 26;
    return (
      Math.max(
        q(0.33, 0.49, 0.235, 0.36),
        q(0.15, 0.31, 0.05, 0.1),
        q(0.61, 0.53, 0.28, 0.29),
        q(0.73, 0.42, 0.16, 0.27),
        q(0.75, 0.68, 0.15, 0.17),
        q(0.84, 0.52, 0.09, 0.16),
        q(0.47, 0.33, 0.18, 0.2),
      ) +
        (n1(a / z, b / z) - 0.5) * 0.42 +
        (n1((a / z) * 3, (b / z) * 3) - 0.5) * 0.13 -
        Math.max(0, q(0.62, 0.12, 0.1, 0.2)) * 0.9 >
        0 || q(0.93, 0.56, 0.035, 0.06) + (n1(a / 9, b / 9) - 0.5) * 0.6 > 0
    );
  },
  crumbs: [900, 260],
  cliff: { rock: ['#dcb47c', '#bd8d5a', '#94683f', '#5d402b'] },
  under({ x, M, D, r }) {
    /* grass everywhere, a flower now and then */
    for (let i = 0; i < 420; i++) {
      const a = Math.floor(r() * W),
        b = Math.floor(r() * H),
        k = r();
      if (!M[b * W + a] || D[b * W + a] < 6) continue;
      if (k < 0.72) dots(x, ['g..g', '.gg.'], { g: k < 0.35 ? '#a9b56a' : '#94a859' }, a, b);
      else if (k < 0.86) dots(x, ['.ll', 'lss'], { l: '#f7ebc4', s: '#b79a68' }, a, b);
      else dots(x, ['.f.', 'fyf', '.f.'], { f: k < 0.93 ? '#fff6e4' : '#ef9a86', y: '#ffc93f' }, a, b);
    }
    river(x, [[306, 168], [300, 188], [286, 204], [292, 224], [283, 242], [280, 257]]); // prettier-ignore
    fall(x, 280, 258, 8);
    /* what the people of the village grow */
    field(x, 414, 146, 30, 15, ['#e6c765', '#c9a040']);
    field(x, 448, 152, 26, 13, ['#a7c56a', '#79a04a']);
    field(x, 352, 118, 24, 12, ['#d7a86a', '#a97a48']);
    /* dug up around the X */
    shadow(x, 486, 256, 21, 9, '#8a623a55');
    shadow(x, 485, 255, 17, 7, '#e9cf9c');
  },
  lay({ x, put, at, q, dry }) {
    const trees = (l, kind) => {
      for (const [a, b] of l) if (dry(a, b, 5)) put(b, () => tree(x, a, b, kind));
    };
    {
      const [a, b] = at(0);
      put(b, () => volcano(x, a + 8, b, 44));
      for (const [i, j, s] of [
        [-28, 22, 17],
        [62, 14, 20],
        [80, 21, 15],
      ])
        put(b + j, () => mount(x, a + i, b + j, s, 0));
    }
    {
      const [a, b] = at(1);
      put(b, () => pond(x, a, b, 26, 10, 1));
      for (const [i, j, s] of [
        [-36, -12, 22],
        [-24, -17, 30],
        [2, -15, 17],
        [58, -20, 22],
      ])
        put(b + j, () => mount(x, a + i, b + j, s));
      put(b + 13, () =>
        dots(x, ['.lll..', 'lssdd.', 'ssdddk'], { l: '#f7ebc4', s: '#c9b083', d: '#94744c', k: INK }, a + 22, b + 7),
      );
      put(b + 13, () => dots(x, ['.ll.', 'lssd', 'sddk'], { l: '#f7ebc4', s: '#c9b083', d: '#94744c', k: INK }, a - 27, b + 6));
    }
    {
      const [a, b] = at(2);
      put(b, () => pond(x, a, b, 30, 12));
      put(b - 22, () => built(x, HUT, HUTI, a + 6, b - 20));
      put(b - 13, () => built(x, HUT, { ...HUTI, r: '#7f9bd0', R: '#5674ab' }, a + 34, b - 13));
      trees([[258, 146], [246, 156], [268, 158], [256, 170], [238, 170], [272, 180], [290, 136], [388, 174], [400, 180], [394, 166]]); // prettier-ignore
      put(199, () => bridge(x, 288, 199));
    }
    {
      put(66, () => built(x, LIGHT, LIGHTI, 477, 66));
      for (const [i, j, c] of [
        [472, 116, {}],
        [494, 123, { r: '#7f9bd0', R: '#5674ab' }],
        [451, 122, { r: '#d9a441', R: '#ab7a2a' }],
        [474, 132, {}],
      ])
        put(j, () => built(x, HUT, { ...HUTI, ...c }, i, j));
      put(99, () => jetty(x, 412, 100));
      for (const [i, j] of [
        [540, 118],
        [553, 126],
        [524, 92],
      ])
        put(j, () => built(x, PALM, PALMI, i, j, 5));
    }
    {
      const [a, b] = at(4);
      put(b + 6, () => S(x, CROSS, { r: '#e04a3a', R: '#ff8d78' }, a, b + 7));
      trees([[452, 240], [441, 248], [432, 258], [447, 259], [461, 230], [470, 222], [437, 268], [452, 272], [426, 244], [482, 226], [546, 232], [519, 254], [508, 268], [531, 256], [536, 230]], 1); // prettier-ignore
    }
    for (const [a, b, s] of [
      [206, 88, 22],
      [226, 98, 32],
      [250, 90, 24],
      [268, 98, 15],
      [374, 210, 20],
      [396, 219, 32],
      [420, 212, 22],
    ])
      put(b, () => mount(x, a, b, s));
    for (const [a, b, w] of [
      [180, 192, 17],
      [204, 199, 13],
      [336, 78, 17],
      [314, 84, 12],
      [568, 188, 13],
      [440, 184, 12],
      [120, 160, 12],
    ])
      put(b, () => hill(x, a, b, w));
    trees([[196, 172], [208, 180], [222, 172], [186, 160], [232, 184], [300, 100], [288, 106], [276, 116], [520, 180], [508, 188], [498, 178], [350, 96], [150, 168], [138, 176]]); // prettier-ignore
    trees([[84, 206], [94, 216], [78, 218], [104, 206], [262, 246], [252, 254], [300, 250], [312, 256], [324, 248], [336, 258], [556, 252], [568, 246]], 1); // prettier-ignore
    for (const [a, b] of [
      [0.89, 0.61],
      [0.91, 0.64],
      [0.17, 0.79],
    ].map(l => q(...l)))
      if (dry(a, b)) put(b, () => built(x, PALM, PALMI, a, b, 5));
  },
  loose({ x }) {
    const [a, b] = [0.06 * W, 0.6 * H].map(Math.round);
    S(x, SHIP, SHIPI, a, b);
    afloat(x, a - 2, b - 1, 13);
    const [i, j] = [0.42 * W, 0.955 * H].map(Math.round);
    S(x, SNAKE, SNAKEI, i, j);
    for (const [m, w] of [
      [-10, 4],
      [0, 5],
      [8, 4],
      [15, 4],
    ])
      afloat(x, i + m, j - 1, w);
  },
};

export const ISLANDS = { map: torn, ice, sand, deep, sky };
