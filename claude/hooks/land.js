/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
/* The still pictures of the panel: the landscape on the stage (the one of plugin/src/stage.js), words in pixel letters, coins */
import { LETTERS } from './letters.js';

const DOT = 3, // one drawn pixel of the landscape
  LOW = 9; // how high the ground is, in those
export const GROUND = LOW * DOT;
const LAND = {
  winter: { far: '#a5d0e4', near: '#7fb8a4', tree: '#3f7f63', cap: '#ffffff', top: '#ffffff', low: '#dcebf5', dots: '#c5dcec' },
  spring: { far: '#a9d6cf', near: '#86c48a', tree: '#4d9a5c', cap: '#f6b9cf', top: '#a4d67a', low: '#8cc466', dots: '#fdf0f5' },
  summer: { far: '#9fd0c9', near: '#6fb36f', tree: '#3c8a4c', cap: '#5aa85c', top: '#93cb62', low: '#7bb851', dots: '#ffe27a' },
  autumn: { far: '#d9c3a8', near: '#c99a5e', tree: '#b4602f', cap: '#e08a3a', top: '#d8b36a', low: '#c79c54', dots: '#b4602f' },
};
const NIGHT = {
  winter: { far: '#2e2856', near: '#251f47', tree: '#173336', cap: '#e4e8ff', top: '#c9d0f2', low: '#aab3df', dots: '#e4e8ff' },
  spring: { far: '#2e2856', near: '#24303f', tree: '#1d4038', cap: '#8d6a94', top: '#3f6a4c', low: '#345a42', dots: '#b9a3cc' },
  summer: { far: '#2e2856', near: '#213245', tree: '#173a34', cap: '#255244', top: '#386447', low: '#2e553d', dots: '#d9cf7a' },
  autumn: { far: '#35284f', near: '#3b2a3f', tree: '#58301f', cap: '#8a5230', top: '#6b5237', low: '#5a442f', dots: '#a5683a' },
};
const seasonOf = d =>
  ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'][
    d.getMonth()
  ];
const svg = (w, h, W, H, body, more = '') =>
  `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${W} ${H}' shape-rendering='crispEdges'${more}>${body}</svg>`;

/* width and height in px. By day or by night, as it is outside: a mod isn't told whether Claude is light or dark */
export function landscape(width, height, date, { bare } = {}) {
  const w = Math.ceil(width / DOT),
    hi = Math.ceil(height / DOT),
    dark = date.getHours() < 7 || date.getHours() >= 18,
    c = (dark ? NIGHT : LAND)[seasonOf(date)],
    base = hi - LOW,
    paths = [];
  const box = (colour, a, b, wide, tall) => {
    const d = `M${Math.round(a)} ${Math.round(b)}h${wide}v${tall}h-${wide}z`,
      last = paths[paths.length - 1];
    if (last?.[0] === colour) last[1] += d;
    else paths.push([colour, d]);
  };
  const sky = dark ? ['#1d1a3a', '#251f49', '#2f2858', '#3b3263'] : ['#8ec5ec', '#a3d0ef', '#b9dcf3', '#cfe8f7'];
  sky.forEach((s, i) => box(s, 0, (base * i) / sky.length, w, hi));
  if (dark) {
    /* strewn about, but the same every time */
    const some = n => (Math.imul(n + 1, 2654435761) >>> 0) / 2 ** 32;
    for (const far of [true, false])
      for (let i = 0; i < w / 5; i++)
        if (!!(i % 5) === far)
          box(far ? '#8d86c9' : '#ffffff', Math.floor(some(i * 7) * w), Math.floor(some(i * 13 + 5) * base * 0.62), 1, 1);
    const mx = Math.round(w * 0.7),
      my = Math.min(19, Math.round(base * 0.34));
    for (let j = -5; j <= 5; j++)
      for (let i = -5; i <= 5; i++)
        if (i * i + j * j < 30 && (i - 3) ** 2 + (j + 2) ** 2 > 20) box('#ffe9b0', mx + i, my + j, 1, 1);
  } else
    for (const [a, b] of [
      [0.39, 12],
      [0.1, 27],
      [0.8, 24],
    ]) {
      box('#ffffff', w * a, b, 16, 4);
      box('#ffffff', w * a + 4, b - 3, 8, 3);
    }
  const hill = (colour, up, high, long, off) => {
    let d = `M0 ${hi}`,
      was = null;
    for (let i = 0; i < w; i++) {
      const y = Math.round(base - up - high * (0.5 + 0.5 * Math.sin((i + off) / long)) - 2 * Math.sin((i + off) / 5));
      if (y !== was) d += `${i ? `H${i}` : ''}V${y}`;
      was = y;
    }
    d += `H${w}`;
    paths.push([colour, `${d}V${hi}z`]);
  };
  hill(c.far, 9, 8, 17, 4);
  hill(c.near, 2, 7, 11, 60);
  /* words written lower down would lie over the trees */
  const trees = bare
    ? []
    : [
        [14, 8],
        [24, 11],
        [w - 16, 9],
      ];
  for (const [a, b] of trees) for (let i = 0; i < 9; i++) box(c.tree, a - (i >> 1), base - b + i, 1 + 2 * (i >> 1), 1);
  for (const [a, b] of trees) {
    box(c.cap, a - 1, base - b + 2, 3, 1);
    box(c.cap, a - 3, base - b + 6, 7, 1);
  }
  box(c.top, 0, base, w, LOW);
  box(c.low, 0, base + 5, w, LOW);
  for (let i = 0; i < w / 5; i++)
    box(c.dots, (i * 29) % w, base + 2 + (i % (LOW - 3)), c.dots === LAND.winter.dots || c.dots === NIGHT.winter.dots ? 2 : 1, 1);
  return svg(
    width,
    height,
    w,
    hi,
    paths.map(([f, d]) => `<path fill='${f}' d='${d}'/>`).join(''),
    " preserveAspectRatio='xMidYMid slice'",
  );
}

/* ---- words ---- */
const known = ch => LETTERS[ch] || LETTERS['?'];
const plain = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export const wideOf = text => [...plain(text)].reduce((n, ch) => n + known(ch)[0], 0);
/* k: how large a drawn pixel is. A dark edge keeps them readable on snow and on sky */
const written = (text, x, y, k, fill, shade = true) => {
  let at = 0,
    d = '';
  for (const ch of plain(text)) {
    const [wide, shape] = known(ch);
    if (shape) d += `<path transform='translate(${at} 0)' d='${shape}'/>`;
    at += wide;
  }
  const put = (dx, dy, f) => `<g fill='${f}' transform='translate(${x + dx} ${y + dy}) scale(${k})'>${d}</g>`;
  return (shade ? put(k, k, '#14122b') : '') + put(0, 0, fill);
};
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
const coin = Object.keys(INK)
  .map(
    i =>
      `<path fill='${INK[i]}' d='${COIN.map((row, y) => [...row].map((c, x) => (c === i ? `M${x} ${y}h1v1h-1z` : '')).join('')).join('')}'/>`,
  )
  .join('');
export const coinPicture = { source: svg(16, 16, 9, 9, coin), width: 16, height: 16 };

/* who is on the stage, and how far along */
export function plate(name, level, part) {
  const w = Math.max(132, Math.ceil(wideOf(name) * 3) + 6),
    h = 78;
  return {
    source: svg(
      w,
      h,
      w,
      h,
      written(name, 0, 30, 3, '#ffffff') +
        `<path fill='#14122b' fill-opacity='.55' d='M0 40h122v9h-122z'/><path fill='#ffb84d' d='M2 42h${Math.max(2, Math.round(118 * part))}v5h-${Math.max(2, Math.round(118 * part))}z'/>` +
        written(`Level ${level}`, 0, 72, 2, '#ffffff'),
    ),
    width: w,
    height: h,
  };
}
export function purse(n) {
  const text = String(n),
    w = 40 + Math.ceil(wideOf(text) * 2),
    h = 32;
  return {
    source: svg(
      w,
      h,
      w,
      h,
      `<rect width='${w}' height='${h}' rx='6' fill='#14122b' fill-opacity='.55'/><g transform='translate(9 7) scale(2)'>${coin}</g>${written(text, 33, 26, 2, '#ffffff')}`,
    ),
    width: w,
    height: h,
  };
}
/* the book of moments, with how many in it are new */
export function bookKey(n) {
  const text = n > 9 ? '9+' : String(n),
    wide = Math.ceil(wideOf(text) * 2) + 8;
  return {
    source: svg(
      52,
      40,
      52,
      40,
      `<rect x='8' y='8' width='44' height='32' rx='6' fill='#14122b' fill-opacity='.55'/><path transform='translate(17 14) scale(2)' fill='#ffffff' fill-rule='evenodd' d='M0 0h5v1h1v9H5V9H0zM13 0H8v1H7v9h1V9h5zM1 2h3v1H1zM1 4h3v1H1zM1 6h3v1H1zM9 2h3v1H9zM9 4h3v1H9zM9 6h3v1H9z'/>${n > 0 ? `<rect width='${wide}' height='20' rx='3' fill='#e2574c'/>${written(text, 5, 17, 2, '#ffffff', false)}` : ''}`,
    ),
    width: 52,
    height: 40,
  };
}
/* A button over the stage with a small sign on it. sign: { w, h, d } */
export const KEYS = {
  sun: {
    w: 13,
    h: 13,
    d: 'M6 0h1v1h-1zM1 1h1v1h-1zM6 1h1v1h-1zM11 1h1v1h-1zM2 2h1v1h-1zM10 2h1v1h-1zM5 3h3v1h-3zM4 4h5v1h-5zM3 5h7v1h-7zM0 6h2v1h-2zM3 6h7v1h-7zM11 6h2v1h-2zM3 7h7v1h-7zM4 8h5v1h-5zM5 9h3v1h-3zM2 10h1v1h-1zM10 10h1v1h-1zM1 11h1v1h-1zM6 11h1v1h-1zM11 11h1v1h-1zM6 12h1v1h-1z',
  },
  moon: { w: 12, h: 13, d: 'M4 0h4v1H7v1H6v2H5v3h1v2h1v1h2v1h2v-1h1v1h-1v1h-1v1H4v-1H2v-1H1V9H0V4h1V2h1V1h2z' },
};
export const signKey = ({ w, h, d }, on) => ({
  source: svg(
    40,
    32,
    40,
    32,
    `<rect width='40' height='32' rx='6' fill='${on ? '#6ea0ff' : '#14122b'}' fill-opacity='${on ? 1 : 0.55}'/><path transform='translate(${20 - (w > 9 ? w * 0.65 : w)} ${16 - (w > 9 ? h * 0.65 : h)}) scale(${w > 9 ? 1.3 : 2})' fill='#ffffff' fill-rule='evenodd' d='${d}'/>`,
  ),
  width: 40,
  height: 32,
});
/* the same on a page: grey, because a mod isn't told whether Claude is light or dark */
export const sign = ({ w, h, d }, k = 2) => ({
  source: svg(w * k, h * k, w, h, `<path fill='#888888' fill-rule='evenodd' d='${d}'/>`),
  width: w * k,
  height: h * k,
});
export const title = (text, k = 3) => {
  const w = Math.ceil(wideOf(text) * k) + k,
    h = 13 * k;
  return { source: svg(w, h, w, h, written(text, 0, 10 * k, k, '#ffffff')), width: w, height: h };
};
/* the same on paper: dark, and without a shade */
export const ink = (text, k = 2) => {
  const w = Math.ceil(wideOf(text) * k),
    h = 13 * k;
  return { source: svg(w, h, w, h, written(text, 0, 10 * k, k, '#33202c', false)), width: w, height: h };
};
export const line = (width, height, colour) => ({
  source: svg(width, height, width, height, `<path fill='${colour}' d='M0 0h${width}v${height}h-${width}z'/>`),
  width,
  height,
});
export const bar = (width, part) => ({
  source: svg(
    width,
    6,
    width,
    6,
    `<path fill='#88888855' d='M0 0h${width}v6h-${width}z'/><path fill='#6ea0ff' d='M0 0h${Math.round(width * part)}v6h-${Math.round(width * part)}z'/>`,
  ),
  width,
  height: 6,
});
