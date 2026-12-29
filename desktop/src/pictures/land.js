/* What stands on the maps of the stories: mountains, trees, houses, ships, and what the land under them is made of */
import { box, dice, dots, grain, make, mix, title } from './grid.js';

export const INK = '#4b2f22'; // the ink of the maps
const L = INK;
/* soft hills between 0 and 1, the same ones every time */
export const noise = seed => {
  const v = (x, y) => {
      let n = Math.imul(x * 374761393 + y * 668265263 + seed * 69069, 1274126177);
      n ^= n >>> 13;
      n = Math.imul(n, 1103515245);
      return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
    },
    s = t => t * t * (3 - 2 * t);
  return (x, y) => {
    const X = Math.floor(x),
      Y = Math.floor(y),
      a = s(x - X),
      b = s(y - Y);
    return (v(X, Y) * (1 - a) + v(X + 1, Y) * a) * (1 - b) + (v(X, Y + 1) * (1 - a) + v(X + 1, Y + 1) * a) * b;
  };
};
export const steps = (list, v, x, y) => {
  const t = Math.max(0, Math.min(0.9999, v)) * (list.length - 1),
    i = Math.floor(t);
  return list[t - i > grain(x, y) ? i + 1 : i];
};
/* standing on b */
export const S = (x, rows, ink, a, b) =>
  dots(x, rows, { k: L, ...ink }, Math.round(a - rows[0].length / 2), Math.round(b - rows.length));

/* ---- what stands on it ---- */
export function mount(x, a, b, h, snow = 1, c = ['#e3c791', '#c39a63', '#9a7148']) {
  const r = dice(a * 7 + b);
  let ridge = 0;
  for (let j = 0; j < h; j++) {
    const w = Math.round(j * 0.92 + 1);
    if (j % 3 === 0) ridge = Math.round((r() - 0.5) * 3);
    for (let i = -w; i <= w; i++) {
      const e = Math.abs(i) >= w || j === 0,
        lit = i < ridge + (j % 5 < 2 ? 1 : 0),
        top = snow && j < h * 0.34 + ((i * 7 + 20) % 3) * 1.4;
      box(
        x,
        e
          ? L
          : top
            ? lit
              ? '#fffaf0'
              : '#cfd9e2'
            : lit
              ? i < -w * 0.55
                ? mix(c[0], '#fff6d8', 0.4)
                : c[0]
              : i > w * 0.5
                ? c[2]
                : c[1],
        a + i,
        b - h + j,
      );
    }
  }
}
export function volcano(x, a, b, h = 34) {
  for (let i = 0; i < 5; i++) {
    const R = [4, 5, 7, 6, 4][i],
      X = a + [0, 4, 9, 16, 22][i],
      Y = b - h - [5, 10, 15, 20, 22][i];
    for (let q = -R; q <= R; q++)
      for (let j = -R; j <= R; j++) {
        const d = Math.hypot(q, j);
        if (d < R + 0.3) box(x, d > R - 0.8 ? '#8b7a78' : q + j < -R * 0.5 ? '#f1e7dd' : '#cbbab2', X + q, Y + j);
      }
  }
  for (let j = 0; j < h; j++) {
    const w = Math.round(6 + j * 0.8 + (j * j) / 120);
    for (let i = -w; i <= w; i++)
      box(
        x,
        Math.abs(i) >= w ? L : i < -w * 0.5 ? '#8f7f8a' : i < 0 ? '#75667a' : i < w * 0.5 ? '#5e5068' : '#4a3d55',
        a + i,
        b - h + j,
      );
  }
  for (let i = -6; i <= 6; i++)
    for (let j = -2; j < 2; j++)
      if (Math.abs(i) < 7 - Math.abs(j))
        box(x, j === -2 || Math.abs(i) > 5 ? L : j < 0 ? '#ffd76a' : '#ff9a3c', a + i, b - h + j);
  [
    [-1, 24],
    [3, 17],
    [-4, 13],
  ].forEach(([d, n], q) => {
    for (let j = 0; j < n; j++) {
      const X = a + d * (1 + j / 14) + Math.round(1.6 * Math.sin(j / 3 + q));
      box(x, j > n - 3 ? '#d9452f' : '#ff7a35', X, b - h + 1 + j, 2, 1);
      if (j < n - 5) box(x, '#ffcf5a', X, b - h + 1 + j);
    }
  });
}
/* k: a fir */
export function tree(x, a, b, k = 0) {
  if (k === 1) {
    for (let j = 0; j < 14; j++) {
      const w = j < 5 ? j * 0.8 + 0.5 : j < 10 ? (j - 3) * 0.85 : (j - 6) * 0.9,
        W = Math.round(w);
      for (let i = -W; i <= W; i++)
        box(x, Math.abs(i) === W || j === 13 ? '#27402f' : i < 0 ? '#5f9a62' : '#3f7a50', a + i, b - 17 + j);
    }
    box(x, L, a - 1, b - 3, 3, 3);
    return;
  }
  box(x, L, a - 1, b - 5, 3, 5);
  box(x, '#9a6a42', a, b - 5, 1, 4);
  for (let j = -6; j <= 6; j++)
    for (let i = -6; i <= 6; i++) {
      const d = Math.hypot(i, j * 1.08) + 0.5 * Math.sin(Math.atan2(j, i) * 5);
      if (d < 6) box(x, d > 4.9 ? '#2c4a2f' : i + j < -4 ? '#b5d27a' : i + j < 2 ? '#7fb05a' : '#558745', a + i, b - 10 + j);
    }
}
export const PALM = [
  '...kkk..kkk....',
  '..kggGkkGggk...',
  '.kgGkkgGkkGgk..',
  'kgGkkgGgGk.kGk.',
  'kGk.kGkkGgk.kk.',
  '.k.kGk.kkGGk...',
  '....k..kwk.k...',
  '......kwWk.....',
  '......kwk......',
  '.....kwWk......',
  '.....kwk.......',
  '.....kwWk......',
  '....kkwwkk.....',
];
export const PALMI = { g: '#9ccc62', G: '#5b9348', w: '#c99a5e', W: '#94673c' };
export const LIGHT = [
  '.....k.....',
  '....krk....',
  '...krrrk...',
  '..kkkkkkk..',
  '..kYyyyok..',
  '..kYyyyok..',
  '.kkkkkkkkk.',
  '...kwwsk...',
  '...kwwsk...',
  '...krrRk...',
  '..kRrrrRk..',
  '..kwwwwsk..',
  '..kwwwwsk..',
  '..krrrrRk..',
  '..krrrrRk..',
  '.kwwwwwssk.',
  '.kwwwwwssk.',
  '.krrrrrRRk.',
  '.krrrkkRRk.',
  'kwwwkddkssk',
  'kwwwkddkssk',
  'kkkkkkkkkkk',
];
export const LIGHTI = {
  r: '#dc5240',
  R: '#a83a30',
  w: '#fff6e4',
  s: '#d5c6b0',
  y: '#ffd95e',
  Y: '#fff3ae',
  o: '#f0a63a',
  d: '#7a4a2c',
};
export const HUT = [
  '......kkkkk..k..',
  '....kkrrrrrkkmk.',
  '..kkrrrrrrrrkmk.',
  '.krrrrRrrrRrrrk.',
  'krrRrrrrRrrrrrRk',
  'kkkkkkkkkkkkkkkk',
  '.kwwwwwwwwwwssk.',
  '.kwkkkwwkkkwssk.',
  '.kwkbkwwkdkwssk.',
  '.kwkkkwwkdkwssk.',
  '.kwwwwwwkdkwssk.',
  '.kkkkkkkkkkkkkk.',
];
export const HUTI = { r: '#cf6146', R: '#a5452f', w: '#f6e3bd', s: '#d2b98c', b: '#8fd0e0', d: '#8a5530', m: '#b0a79c' };
export const SHIP = [
  '............k..............',
  '...........krrk............',
  '............krrrk..........',
  '............k.kk...........',
  '......kkkkkkkkkkkkkk.......',
  '.....kwwwwwwwwwwwwsk.......',
  '.....kwwwwwkkwwwwssk..k....',
  '......kwwwkwwkwwwsk..kwk...',
  '......kwwwkkkkwwwsk..kwwk..',
  '.....kwwwwkwwkwwwssk.kwwsk.',
  '.....kwwwwwwwwwwwssk.kwwwsk',
  '.....kkkkkkkkkkkkkkkkkkkkkk',
  '............kk........k....',
  'kkk.........kk.......kk....',
  'kbbkkkkkkkkkkkkkkkkkkkbkkkk',
  'kbbbbbbbbbbbbbbbbbbbbbbbbk.',
  '.kByBByBByBByBByBByBBbbbk..',
  '.kBBBBBBBBBBBBBBBBBBBBbk...',
  '..kDDDDDDDDDDDDDDDDDDDk....',
  '...kkkkkkkkkkkkkkkkkkk.....',
];
export const SHIPI = { r: '#dc5240', w: '#fff3da', s: '#d8c199', b: '#c98a52', B: '#a4683a', D: '#7a4a2c', y: '#ffd95e' };
export const SNAKE = [
  '....kkkkk.............................',
  '..kkgggggk............................',
  '.kggwkgggGk........kkkkk..............',
  'kgggkkgggGk......kkgggggkk......kkkk..',
  'kgggggggGGk.....kggGGGGGggk....kggGGk.',
  '.kkkkkgggGk....kggGkkkkkGggk..kgGkkgk.',
  '.....kgggGk....kgGk.....kgGk..kgGk.kk.',
  '.....kgggGk...kggGk.....kggGkkggGk....',
  '.....kgggGk...kggGk.....kggGGggGk.....',
];
export const SNAKEI = { g: '#7fc08a', G: '#4b8d6c', w: '#ffffff' };
export const CROSS = [
  '.kkkk......kkkk.',
  'kRrrrk....krrrRk',
  'krrrrrk..krrrrrk',
  '.krrrrrkkrrrrrk.',
  '..krrrrrrrrrrk..',
  '...krrrrrrrrk...',
  '....krrrrrrk....',
  '...krrrrrrrrk...',
  '..krrrrkkrrrrk..',
  '.krrrrk..krrrrk.',
  'krrrrk....krrrrk',
  'krrRk......kRrrk',
  '.kkk........kkk.',
];
/* hot: with steam instead of reeds */
export function pond(x, a, b, w = 26, h = 11, hot) {
  for (let j = -h - 1; j <= h + 1; j++)
    for (let i = -w - 1; i <= w + 1; i++) {
      const q = Math.atan2((j * w) / h, i),
        R = 1 + 0.08 * Math.sin(q * 3 + 1) + 0.05 * Math.sin(q * 7),
        d = Math.hypot(i / w, j / h) / R;
      if (d < 1)
        box(
          x,
          d > 0.9
            ? j < 0
              ? L
              : '#6e5236'
            : d > 0.78 && j < 0
              ? hot
                ? '#5a98a4'
                : '#4f88b0'
              : (j + 40) % 5 === 0 && (i + j * 3 + 90) % 13 < 5
                ? '#e4f8fb'
                : hot
                  ? '#8ed2cd'
                  : '#79b9dc',
          a + i,
          b + j,
        );
    }
  if (hot)
    for (const [i, k] of [
      [-10, 0],
      [0, 2],
      [11, 1],
    ])
      for (let j = 0; j < 14; j++)
        box(x, j > 10 ? '#fdf4dfaa' : '#ffffff', a + i + Math.round(2 * Math.sin(j / 2.4 + k)), b - 6 - j, 2, 1);
  else
    for (const i of [-w + 2, -w + 5, w - 4]) {
      box(x, '#4f7a3c', a + i, b - 10, 1, 9);
      box(x, '#8a5530', a + i - 0, b - 12, 1, 4);
      box(x, '#4f7a3c', a + i + 2, b - 6, 1, 6);
    }
}
export function compass(x, a, b, R = 25, north = L) {
  for (let j = -R; j <= R; j++)
    for (let i = -R; i <= R; i++) {
      const d = Math.hypot(i, j);
      if (d < R - 5.5 && d > R - 7) box(x, L, a + i, b + j);
      else if (d <= R - 7) box(x, d > R - 10 ? '#f7e8c0' : '#ecd3a0', a + i, b + j);
    }
  for (const [n, c, e] of [
    [R * 0.62, '#c08c55', '#8a5c36'],
    [R, '#d9563f', '#8f2f28'],
  ])
    for (let k = 0; k < 4; k++)
      for (let t = 0; t < n; t++) {
        const w = (n - t) * 0.24;
        for (let q = -Math.ceil(w); q <= Math.ceil(w); q++) {
          if (Math.abs(q) > w + 0.4) continue;
          const c2 = Math.abs(q) > w - 0.7 ? L : q < 0 === k % 2 > 0 ? c : e,
            D =
              n < R
                ? [
                    [1, 1],
                    [1, -1],
                    [-1, 1],
                    [-1, -1],
                  ][k]
                : [
                    [0, -1],
                    [1, 0],
                    [0, 1],
                    [-1, 0],
                  ][k];
          if (n < R) box(x, c2, a + D[0] * (t * 0.8) + q * 0.7, b + D[1] * (t * 0.8) - q * 0.7 * D[0] * D[1], 1, 1);
          else box(x, c2, a + D[0] * t + (D[0] ? 0 : q), b + D[1] * t + (D[1] ? 0 : q));
        }
      }
  box(x, L, a - 2, b - 2, 5, 5);
  box(x, '#ffd95e', a - 1, b - 1, 3, 3);
  title(x, 'N', a + 1, b - R - 3, { colour: north, align: 'center' });
}

/* Something of a map drawn without its outline, and that put round it. draw(put, x): put(colour, x, y, w, h) on a sheet of w by h;
   it stands on b with its middle on a */
export function stand(x, [w, h], draw, a, b, ink = INK) {
  const [c, y] = make(w + 2, h + 2);
  y.translate(1, 1);
  draw((k, ...at) => k && box(y, k, ...at), y);
  const { data } = y.getImageData(0, 0, w + 2, h + 2),
    is = (i, j) => i >= 0 && j >= 0 && i < w + 2 && j < h + 2 && data[(j * (w + 2) + i) * 4 + 3] > 200,
    [l, t] = [Math.round(a - w / 2) - 1, Math.round(b) - h - 1];
  if (ink)
    for (let j = 0; j < h + 2; j++)
      for (let i = 0; i < w + 2; i++)
        if (!is(i, j) && (is(i + 1, j) || is(i - 1, j) || is(i, j + 1) || is(i, j - 1))) box(x, ink, l + i, t + j);
  x.drawImage(c, l, t);
}
/* every spot of a round thing: fn(u, v, i, j) with u and v from -1 to 1 */
export const round = (put, a, b, rx, ry, fn) => {
  for (let j = Math.floor(b - ry); j <= b + ry; j++)
    for (let i = Math.floor(a - rx); i <= a + rx; i++) {
      const u = (i - a) / rx,
        v = (j - b) / ry;
      if (u * u + v * v <= 1) put(typeof fn === 'function' ? fn(u, v, i, j) : fn, i, j);
    }
};
