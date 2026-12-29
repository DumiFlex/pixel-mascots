/* The islands of the stories, one for each: what is land, what the way goes past, and what stands there */
import { deep } from './deep.js';
import { ice } from './ice.js';
import { sand } from './sand.js';
import { sky } from './sky.js';
import {
  CROSS,
  HUT,
  HUTI,
  LIGHT,
  LIGHTI,
  PALM,
  PALMI,
  S,
  SHIP,
  SHIPI,
  SNAKE,
  SNAKEI,
  mount,
  pond,
  tree,
  volcano,
} from './land.js';

const W = 640,
  H = 344;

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
  way: [0, [0.17, 0.5], 1, [0.36, 0.66], 2, [0.6, 0.33], 3, [0.86, 0.55], 4],
  is(a, b, n1) {
    const X = a / W,
      Y = b / H,
      q = (cx, cy, rx, ry) => 1 - Math.hypot((X - cx) / rx, (Y - cy) / ry),
      z = 26;
    return (
      Math.max(
        q(0.33, 0.49, 0.235, 0.36),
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
  lay({ x, put, at, q }) {
    {
      const [a, b] = at(0);
      put(b, () => volcano(x, a, b, 44));
      for (const [i, j, s] of [
        [-34, 12, 20],
        [30, 16, 18],
        [48, 8, 14],
      ])
        put(b + j, () => mount(x, a + i, b + j, s, 0));
    }
    {
      const [a, b] = at(1);
      put(b, () => pond(x, a, b, 26, 10, 1));
      for (const [i, j, s] of [
        [-42, -8, 26],
        [-26, -16, 20],
        [40, -12, 18],
      ])
        put(b + j, () => mount(x, a + i, b + j, s));
    }
    {
      const [a, b] = at(2);
      put(b, () => pond(x, a, b, 30, 12));
      put(b - 16, () => S(x, HUT, HUTI, a + 34, b - 14));
      for (const [i, j] of [
        [-40, -8],
        [-48, 2],
        [-36, 14],
        [44, 12],
        [54, 4],
      ])
        put(b + j, () => tree(x, Math.round(a + i), Math.round(b + j)));
    }
    {
      const [a, b] = at(3);
      put(b - 8, () => S(x, LIGHT, LIGHTI, a + 14, b - 6));
      put(b + 8, () => S(x, HUT, HUTI, a - 24, b + 6));
      for (const [i, j] of [
        [40, 8],
        [-46, 14],
        [52, 18],
      ])
        put(b + j, () => S(x, PALM, PALMI, a + i, b + j));
    }
    {
      const [a, b] = at(4);
      put(b + 7, () => S(x, CROSS, { r: '#e04a3a', R: '#ff8d78' }, a, b + 7));
      for (const [i, j] of [
        [-34, -16],
        [-44, -6],
        [-52, 4],
        [-36, 6],
        [-22, -24],
        [28, -20],
        [38, -10],
        [34, 4],
        [-46, 16],
        [22, 18],
      ])
        put(b + j, () => tree(x, Math.round(a + i), Math.round(b + j), 1));
    }
    for (const [a, b, kind, s] of [
      [0.33, 0.24, 2, 15],
      [0.37, 0.27, 2, 20],
      [0.41, 0.24, 2, 14],
      [0.34, 0.5, 0],
      [0.32, 0.54, 0],
      [0.355, 0.55, 0],
      [0.44, 0.74, 1],
      [0.46, 0.77, 1],
      [0.425, 0.78, 1],
      [0.6, 0.62, 2, 18],
      [0.635, 0.65, 2, 24],
      [0.57, 0.66, 2, 13],
      [0.66, 0.27, 0],
      [0.64, 0.3, 0],
      [0.13, 0.6, 1],
      [0.15, 0.64, 1],
      [0.58, 0.47, 0],
      [0.6, 0.5, 0],
      [0.88, 0.7, 3],
      [0.38, 0.4, 0],
    ]) {
      const [A, B] = q(a, b);
      put(B, () => (kind === 2 ? mount(x, A, B, s) : kind === 3 ? S(x, PALM, PALMI, A, B) : tree(x, A, B, kind)));
    }
  },
  loose({ x }) {
    S(x, SHIP, SHIPI, 0.06 * W, 0.6 * H);
    S(x, SNAKE, SNAKEI, 0.42 * W, 0.955 * H);
  },
};

export const ISLANDS = { map: torn, ice, sand, deep, sky };
