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

/* ---- how it stands there ----
   Nothing ends in a straight line on the ground: its foot bulges towards you and runs out into what is under it, it throws a
   shadow to the right, since the light comes from the left, and what grows there stands in front of it. */
export function shadow(x, a, b, rx, ry, c = '#3b2a1c40') {
  for (let j = Math.ceil(-ry); j <= ry; j++) {
    const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j / ry) ** 2)));
    if (w) box(x, c, Math.round(a - w), Math.round(b + j), w * 2, 1);
  }
}
const TUFT = ['g..g', '.gg.'],
  GRASS = ['#8aa552', '#6f9145'],
  PEBBLE = ['.ll.', 'lsss'];
/* grass and stones along a foot that is w wide to both sides and comes forward by bulge in the middle */
export function footing(x, a, b, w, bulge, seed, { grass = GRASS, stone = ['#f2e2b8', '#a98a5c'], n = w / 5 } = {}) {
  const r = dice(seed);
  for (let i = 0; i < n; i++) {
    const u = r() * 2 - 1,
      y = b + bulge * (1 - u * u) + r() * 3;
    if (r() < 0.6 && grass) dots(x, TUFT, { g: grass[i % grass.length] }, Math.round(a + u * w), Math.round(y - 1));
    else dots(x, PEBBLE, { l: stone[0], s: stone[1] }, Math.round(a + u * w), Math.round(y - 1));
  }
}
/* what lies on the ground has blown up against it: snow, sand or silt over its lowest rows, w wide to both sides.
   c: where the light is on it, the rest of it */
export function drift(x, a, b, w, c, { tall = 4, seed = a, low = 3 } = {}) {
  const n = noise(seed);
  for (let i = -w - 2; i <= w + 2; i++) {
    const u = Math.min(1, Math.abs(i) / (w + 2)),
      t = Math.round(tall * (0.25 + 0.75 * n(i / 4, 3)) * (1 - u ** 6)),
      X = Math.round(a + i);
    for (let j = -t; j <= low; j++)
      if (j <= 0 || (1 - j / (low + 1)) * (1 - u ** 4) > grain(X, b + j)) box(x, j === -t ? c[0] : c[1], X, b + j);
  }
}
/* back and forth between -1 and 1 */
const zig = (t, n) => Math.abs(((((t / n) % 1) + 1) % 1) * 4 - 2) - 1;

/* ---- what stands on it ---- */
/* c: in the light, between, in the shade */
export function mount(x, a, b, h, snow = 1, c = ['#e9cf9c', '#c39a63', '#8f6844'], ground = {}) {
  const r = dice(a * 7 + b),
    n = noise(a * 3 + b),
    bulge = Math.max(2, Math.round(h * 0.17)),
    turn = r() * 9,
    wide = j => [j * 0.92 + 0.6 + n(j / 4, 1) * 2.4 - 1, j * 1.02 + 0.6 + n(j / 4, 9) * 2.4 - 1],
    [wl, wr] = wide(h);
  shadow(x, a + h * 0.34, b + 1, wr + h * 0.22, bulge + 1, ground.shade);
  for (let j = 0; j < h + bulge; j++) {
    const [l, q] = wide(Math.min(j, h)).map(Math.round),
      ridge = Math.round(j * 0.1 + zig(j + turn, 11) * Math.min(2.6, j * 0.3));
    for (let i = -l; i <= q; i++) {
      const u = i < 0 ? i / wl : i / wr,
        end = h + bulge * (1 - u * u) - 1 - j; // how far it is from here to the end of its foot
      if (end < 0 || (end < 3 && (end + 1) / 4 < grain(a + i, b + j))) continue;
      const lit = i < ridge,
        /* ribs that run down from the ridge to both sides */
        rib = (((j - Math.abs(i - ridge) * 0.62 + turn) % 9) + 9) % 9,
        cap = snow && j < h * 0.4 + zig(i + turn, 6) * h * 0.09,
        edge = (i === -l || i === q || !j) && end > 3;
      const col = edge
        ? ground.ink || L
        : cap
          ? lit
            ? '#fffdf6'
            : rib < 3
              ? '#a9bccd'
              : '#c9d8e4'
          : lit
            ? i === 1 - l || rib > 7
              ? mix(c[0], '#fff6d8', 0.55)
              : rib < 1.6
                ? c[1]
                : c[0]
            : rib < 2.4
              ? c[1]
              : c[2];
      box(x, col, a + i, b - h + j);
    }
  }
  footing(x, a, b - 1, (wl + wr) / 2, bulge, a + b, ground);
}
export function volcano(x, a, b, h = 34) {
  const bulge = 7,
    n = noise(5),
    wide = j => 7 + j * 0.5 + (j * j) / 88,
    W = wide(h),
    STONE = ['#a897a6', '#8a7889', '#6b5a72', '#51425f', '#3d3050'];
  shadow(x, a + 14, b + 3, W + 12, bulge + 3);
  /* the ground is burnt around it */
  for (let j = -4; j < bulge + 9; j++)
    for (let i = -W - 12; i <= W + 12; i++) {
      const d = Math.hypot(i / (W + 11), (j - 1) / (bulge + 7));
      if (d < 1 && (1 - d) * 1.5 > grain(Math.round(a + i), b + j)) box(x, '#8d7a68', Math.round(a + i), b + j);
    }
  /* smoke, heaped up from the back to the front */
  for (const [i, j, R] of [[31, -27, 5], [25, -26, 6], [17, -23, 7], [9, -18, 7], [3, -12, 6], [0, -6, 4]]) // prettier-ignore
    for (let q = -R - 1; q <= R + 1; q++)
      for (let k = -R - 1; k <= R + 1; k++) {
        const d = Math.hypot(q, k);
        if (d <= R + 0.4)
          box(x, d > R - 0.6 ? '#7d6c70' : q + k * 1.4 < -R * 0.55 ? '#fdf6ec' : q + k * 1.4 < R * 0.55 ? '#dccfc8' : '#b5a5a4', a + i + q, b - h + j + k);
      } // prettier-ignore
  for (let j = 0; j < h + bulge; j++) {
    const w = Math.round(wide(Math.min(j, h)) + n(j / 3, 2) * 1.6);
    for (let i = -w; i <= w; i++) {
      const u = i / w,
        end = h + bulge * (1 - u * u) - 1 - j;
      if (end < 0 || (end < 3 && (end + 1) / 4 < grain(a + i, b + j))) continue;
      const gully = Math.sin(u * 13 + n(j / 9, u * 4) * 3),
        v = 1.9 + u * 2 + (gully > 0.55 ? 0.9 : gully < -0.6 ? -0.9 : 0) + (n((a + i) / 5, j / 7) - 0.5) * 0.8;
      box(x, (Math.abs(i) === w || !j) && end > 3 ? L : STONE[Math.max(0, Math.min(4, Math.round(v)))], a + i, b - h + j);
    }
  }
  /* the hole on top, with the far rim behind the fire */
  for (let j = -3; j <= 3; j++)
    for (let i = -8; i <= 8; i++) {
      const d = Math.hypot(i / 8.3, j / 3.2);
      if (d <= 1) box(x, d > 0.8 ? (j < 0 ? '#3d3050' : '#a897a6') : j < -1 ? '#c8402c' : j < 1 ? '#ff9a3c' : '#ffd76a', a + i, b - h + j);
    } // prettier-ignore
  /* it runs down where the stone is hollow, and gets cold at the end */
  for (const [u, len, fat] of [
    [-0.2, 30, 3],
    [0.12, h + 5, 4],
    [0.42, 20, 2],
  ])
    // prettier-ignore
    for (let j = 2; j < len; j++) {
      const X = Math.round(a + u * wide(j) + 1.6 * Math.sin(j / 4 + u * 9)),
        k = j / len,
        w = Math.max(1, Math.round(fat * (k > 0.86 && fat > 3 ? 1.9 : 1 - k * 0.35)));
      box(x, '#7a2a30', X - 1, b - h + j, w + 2, 1);
      box(x, k > 0.88 ? '#d9452f' : '#ff7a35', X, b - h + j, w, 1);
      if (k < 0.8 && w > 1) box(x, k < 0.35 ? '#ffe28a' : '#ffb347', X + (j % 7 < 4 ? 0 : 1), b - h + j);
    }
  footing(x, a, b, W, bulge, 3, { grass: null, stone: ['#a897a6', '#4a3d55'], n: 14 });
}
/* k: a fir. s: how much larger than the others */
export function tree(x, a, b, k = 0, s = (a * 7 + b * 3) % 3) {
  if (k === 1) {
    const h = 15 + s * 2;
    shadow(x, a + 4, b, 6 + s, 2);
    box(x, L, a - 1, b - 4, 3, 4);
    box(x, '#8a5a36', a, b - 4, 1, 4);
    for (let j = 0; j < h; j++) {
      const t = j / h,
        step = t < 0.36 ? t * 9 : t < 0.68 ? (t - 0.2) * 11 : (t - 0.38) * 11,
        w = Math.round(step + s * t * 0.6);
      for (let i = -w; i <= w; i++)
        if (j < h - 1 || (i + 9) % 3)
          box(
            x,
            Math.abs(i) === w || j === h - 1 ? '#1f3a2c' : i < -w * 0.35 ? '#7fb56e' : i < w * 0.3 ? '#4f8f58' : '#34694a',
            a + i,
            b - h - 2 + j,
          );
    }
    dots(x, TUFT, { g: '#5c8440' }, a - 5, b - 1);
    return;
  }
  const R = 6 + s * 0.7,
    y = b - 9 - s;
  shadow(x, a + 4, b, 7 + s, 2.4);
  box(x, L, a - 1, b - 5, 3, 5);
  box(x, '#9a6a42', a, b - 5, 1, 5);
  box(x, L, a - 2, b - 1, 5, 1);
  for (let j = -9; j <= 9; j++)
    for (let i = -9; i <= 9; i++) {
      const q = Math.atan2(j, i),
        d = Math.hypot(i, j * 1.1) + 0.7 * Math.cos(q * 5 + s),
        /* leaves in heaps, each with its own light */
        v = i + j * 1.3 + 2.2 * Math.sin(i * 1.1 + s) * Math.cos(j * 0.9);
      if (d < R)
        box(x, d > R - 1.1 ? '#2c4a2f' : v < -4 ? '#c3dc84' : v < 1 ? '#8fbd62' : v < 5 ? '#649a4c' : '#467a40', a + i, y + j);
    }
  dots(x, TUFT, { g: '#6f9145' }, a + 3, b - 1);
}
/* a soft hill, with nothing on it but grass */
export function hill(x, a, b, w, c = ['#d9dc96', '#b9c878', '#8fa858'], edge = '#6d7d42') {
  const h = Math.round(w * 0.5);
  for (let j = 0; j < h + 3; j++)
    for (let i = -w; i <= w; i++) {
      const u = i / w,
        top = h * (1 - u * u) ** 0.8,
        y = j - (h - top),
        end = h + 3 * (1 - u * u) - 1 - j;
      if (y < 0 || end < 0 || (end < 3 && (end + 1) / 4 < grain(a + i, b + j))) continue;
      const v = u * 1.2 + (y / h) * 0.5;
      box(x, y < 1 ? edge : v < -0.35 + grain(a + i, b + j) * 0.3 ? c[0] : v < 0.45 + grain(a + i, b + j) * 0.3 ? c[1] : c[2], a + i, b - h + j);
    } // prettier-ignore
}
/* a house or a lighthouse from rows: with its shadow, and grass at the wall */
export function built(x, rows, ink, a, b, w = rows[0].length / 2, { shade, grass = GRASS } = {}) {
  shadow(x, a + w * 0.7, b - 0.5, w + 1, 3, shade);
  S(x, rows, ink, a, b);
  if (!grass) return;
  dots(x, TUFT, { g: grass[1] }, Math.round(a - w - 1), b - 1);
  dots(x, TUFT, { g: grass[0] }, Math.round(a + w * 0.4), b);
}
/* the water closes around whatever swims in it: w wide, with its middle on a and the water at b */
export function afloat(x, a, b, w, { foam = '#ffffff', deep = '#3f7f94' } = {}) {
  for (let j = 0; j < 5; j++)
    for (let i = -w; i <= w; i++) {
      const u = Math.abs(i) / w,
        end = 5 * (1 - u * u);
      if (j < end && (1 - j / 5) * 0.75 > grain(Math.round(a + i), b + j)) box(x, deep, Math.round(a + i), b + j);
    }
  for (let i = -w - 3; i <= w + 3; i++)
    if ((i + 40) % 7 < 5) box(x, foam, Math.round(a + i), b + (Math.abs(i) > w ? 1 : (i + 40) % 14 < 7 ? 0 : -1));
  for (let i = -w + 4; i <= w - 6; i++) if ((i + 40) % 9 < 4) box(x, foam + '99', Math.round(a + i), b + 3);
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

export const PLANK = ['#d9a566', '#b17c45', '#6b452b'];
export const bridge = (x, a, b) => {
  shadow(x, a + 1, b + 2, 11, 2, '#2c4a6a66');
  for (let i = -11; i <= 11; i++) {
    const y = b - 5 - Math.round(3 * Math.cos((i / 11) * 1.5));
    box(x, L, a + i, y - 1, 1, 9);
    box(x, i % 3 ? PLANK[0] : PLANK[1], a + i, y, 1, 6);
    box(x, PLANK[2], a + i, y + 6);
    if (Math.abs(i) % 5 === 0) box(x, L, a + i, y - 4, 1, 4);
    if (Math.abs(i) < 11) box(x, PLANK[1], a + i, y - 4);
  }
};
