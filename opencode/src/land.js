/* The still pictures of the panel's stage: the background (player/backgrounds), words in pixel letters, a coin.
   Each gives { w, h, px } in drawn pixels. */
import { cut } from '../../player/backgrounds/index.js';
import { seasonOf } from '../../player/rules.js';
import { LETTERS } from './letters.js';
import { ink } from './page.js';

const sheet = (w, h) => {
  const px = new Uint32Array(w * h);
  return {
    box(colour, x, y, wide, tall) {
      [x, y] = [Math.round(x), Math.round(y)];
      const v = ink(colour);
      for (let j = Math.max(0, y); j < Math.min(h, y + tall); j++)
        px.fill(v, j * w + Math.max(0, x), j * w + Math.max(0, Math.min(w, x + wide)));
    },
    get done() {
      return { w, h, px };
    },
  };
};
/* What is behind them, both what stands still and what moves in DeepSeek Harness: here all of it stands still */
export function landscape(scene, w, h, dark, date) {
  const { data } = cut(scene, w, h, { dark, season: seasonOf(date) });
  return { w, h, px: new Uint32Array(data.buffer) };
}

/* ---- words ---- */
const plain = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, ''),
  known = ch => LETTERS[ch] || LETTERS['?'];
const HIGH = 10,
  UNDER = 3;
/* a letter's shape is made of straight lines: a dot is in it when an odd number of them lies to its left */
const cells = new Map();
const cellsOf = ch => {
  if (cells.has(ch)) return cells.get(ch);
  const [wide, path] = known(ch),
    lines = [],
    out = [];
  let [x, y, x0, y0] = [0, 0, 0, 0];
  for (const [, k, args] of path.matchAll(/([MHVz])([^MHVz]*)/g)) {
    const v = args.trim().split(/[ ,]+/).map(Number);
    if (k === 'M') [x, y, x0, y0] = [v[0], v[1], v[0], v[1]];
    else if (k === 'H') x = v[0];
    else {
      const to = k === 'V' ? v[0] : y0;
      if (to !== y) lines.push([x, Math.min(y, to), Math.max(y, to)]);
      y = to;
      if (k === 'z') x = x0;
    }
  }
  for (let j = -HIGH - 2; j < UNDER; j++)
    for (let i = -1; i <= wide; i++) if (lines.filter(([a, b, c]) => a <= i && b <= j && c > j).length % 2) out.push([i, j]);
  cells.set(ch, { wide, out });
  return cells.get(ch);
};
/* edge: a dark one keeps them readable on snow and on sky */
export function written(text, colour, edge) {
  const l = [...plain(text)].map(cellsOf),
    w = l.reduce((n, c) => n + c.wide, 1),
    s = sheet(w, HIGH + UNDER + 3);
  for (const [d, c] of edge
    ? [
        [1, edge],
        [0, colour],
      ]
    : [[0, colour]]) {
    let at = 0;
    for (const { wide, out } of l) {
      for (const [x, y] of out) s.box(c, at + x + d, y + HIGH + 2 + d, 1, 1);
      at += wide;
    }
  }
  return s.done;
}
const COIN = [
    '..kkkkk..',
    '.khhhyyk.',
    'khyyyyydk',
    'khydydydk',
    'khyyyyydk',
    'kyydddydk',
    'kyyyyyydk',
    '.kyyyddk.',
    '..kkkkk..',
  ],
  INK = { k: '#6d3f17', h: '#fff1a8', y: '#ffd34d', d: '#d99526' };
export const coin = () => {
  const s = sheet(9, 9);
  COIN.forEach((row, y) => [...row].forEach((c, x) => INK[c] && s.box(INK[c], x, y, 1, 1)));
  return s.done;
};
