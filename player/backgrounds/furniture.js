/* What the rooms are furnished with. */
import { B, HIGH, INK, Picture, T, WIDE, hash, mix, mod, tones } from './brushes.js';

export const WALL = 80,
  SIDE = (WIDE - 134) / 2;
export let W = WIDE;
/* from one end of the picture to the other: 0 to W */
export const wide = (p, f) => {
  const at = p.ox;
  p.ox = 0;
  W = p.w;
  f();
  p.ox = at;
};

/* ---- what several of them have ---- */
/* tile: after how many rows the wall begins anew, for as much of it as there is above */
export function walls(p, { wall, skirt, floor, stone, tile = 1 }) {
  const { oy } = p;
  for (let k = Math.ceil(-T / tile); k >= 0; k--) {
    p.oy = oy - k * tile;
    p.rect(0, 0, W, WALL, wall[0]);
    wall[1](p, k);
  }
  p.oy = oy;
  const [a, b, c] = tones(floor);
  p.rect(0, WALL, W, B - WALL, b);
  /* boards that run towards you, wider in front; stone: slabs instead */
  for (let y = WALL; y < B; y++) {
    const near = (y - WALL) / (HIGH - WALL),
      open = 1 + near * 0.55;
    if (stone && [3, 9, 17].includes(y - WALL)) p.rect(0, y, W, 1, a);
    for (let i = -Math.ceil(W / 24); i <= W / 24; i++) {
      const x = W / 2 + (i + (stone && near > 0.4 ? 0.5 : 0)) * (stone ? 19 : 12) * open;
      p.put(x, y, a);
      p.put(x + 1, y, c);
    }
  }
  for (let i = 0; i < W / 5.7; i++)
    p.rect(hash(i + 3) * W, WALL + 3 + hash(i + 50) * 20, 2 + hash(i + 9) * 5, 1, i % 2 ? mix(b, a, 0.45) : mix(b, c, 0.5));
  p.rect(0, WALL - 5, W, 5, tones(skirt)[1]);
  p.rect(0, WALL - 5, W, 1, tones(skirt)[2]);
  p.rect(0, WALL - 1, W, 1, tones(skirt)[0]);
  p.rect(0, WALL, W, 1, INK);
}
/* corners and the ceiling are darker, and so is the floor right at the front */
export const dim = (p, strong = 0.5) =>
  wide(p, () => p.shade((x, y) => strong * Math.max(1 - x / 26, 1 - (W - 1 - x) / 26, y < T + 16 ? 1 - (y - T) / 16 : 0) ** 1.4));
export const beam = (p, c) => {
  wide(p, () => p.wood(-2, T - 2, W + 4, 7, c));
};
/* a thing on the floor throws a shadow on it */
export const under = (p, x, y, w) => {
  p.rect(x, y, w, 1, '#17131c80');
  p.rect(x + 1, y + 1, w - 2, 1, '#17131c50');
};
export function frame(p, x, y, w, h, c, view) {
  p.block(x, y, w, h, c);
  const t = new Picture(w - 4, h - 4);
  view(t);
  p.part(q => q.rect(x + 2, y + 2, w - 4, h - 4, '#000000'), tones(c)[0]);
  for (let j = 0; j < t.h; j++)
    for (let i = 0; i < t.w; i++)
      p.data.set(t.data.subarray((j * t.w + i) * 4, (j * t.w + i) * 4 + 4), ((y + 2 + j + p.oy) * p.w + x + 2 + i + p.ox) * 4);
}
export function pane(p, x, y, w, h, c, view) {
  frame(p, x, y, w, h, c, view);
  const [, b, d] = tones(c),
    mx = x + (w >> 1),
    my = y + Math.round(h * 0.45);
  p.rect(mx - 1, y + 2, 2, h - 4, b);
  p.rect(x + 2, my, w - 4, 2, b);
  p.rect(mx - 1, y + 2, 1, h - 4, d);
  p.rect(x + 2, my, w - 4, 1, d);
  p.block(x - 2, y + h, w + 4, 3, c);
}
export const lamp = (p, x, y, c, light = '#ffd98a') => {
  p.rect(x, T + 5, 1, y - T - 5, INK);
  p.part(t => {
    const [a, b, d] = tones(c);
    for (let j = 0; j < 7; j++) {
      const half = 2 + j;
      t.rect(x - half, y + j, half * 2 + 1, 1, b);
      t.rect(x - half, y + j, 2, 1, d);
      t.rect(x + half - 1, y + j, 2, 1, a);
    }
  });
  p.rect(x - 4, y + 8, 9, 1, '#fff6d8');
  p.rect(x - 2, y + 9, 5, 1, '#fff6d8');
  p.glow(x, y + 12, 46, 52, light, 0.42);
};
export const plant = (p, x, y, pot, leaf, tall = 16, seed = 1) => {
  under(p, x - 7, y, 14);
  const [a, b, c, d] = tones(leaf);
  for (let i = 0; i < 7; i++) {
    const lean = (i - 3) * 3.4 + (hash(i + seed) - 0.5) * 2,
      high = tall * (0.75 + hash(i + seed * 7) * 0.35) - Math.abs(i - 3) * 1.6;
    p.part(t => {
      for (let j = 0; j <= high; j++) {
        const u = j / high,
          fat = Math.sin(Math.min(1, u * 1.1) * Math.PI) * 2.6;
        for (let q = -fat; q <= fat; q++) t.put(x + lean * u * u * 1.5 + q, y - 9 - j, q < -1 ? c : q > 1 ? a : b);
        t.put(x + lean * u * u * 1.5, y - 9 - j, i % 2 ? c : d);
      }
    });
  }
  p.part(t => {
    const [e, f, g] = tones(pot);
    for (let j = 0; j < 9; j++) {
      const half = 6 - (j > 2 ? Math.floor((j - 1) / 3) : 0);
      t.rect(x - half, y - 9 + j, half * 2, 1, j === 3 ? e : f);
      t.rect(x - half, y - 9 + j, 2, 1, g);
      t.rect(x + half - 2, y - 9 + j, 2, 1, e);
    }
  });
};
export const BOOKS = ['#b8402f', '#d79a35', '#3d6fa3', '#4f8a56', '#7b4f92', '#c96a3a', '#d8c9a0', '#2f7f86'];
export const books = (p, x, y, w, seed) => {
  for (let i = 0; i < w;) {
    const c = BOOKS[Math.floor(hash(seed + i) * BOOKS.length)],
      wide = 2 + Math.round(hash(seed + i + 4) * 1.4),
      high = 7 + Math.round(hash(seed + i + 9) * 3);
    if (i + wide > w) break;
    if (hash(seed + i + 77) > 0.1) {
      const [a, b, d, e] = tones(c);
      p.rect(x + i, y - high, wide, high, b);
      p.rect(x + i, y - high, 1, high, d);
      p.rect(x + i + wide - 1, y - high, 1, high, a);
      p.rect(x + i, y - high + 2, wide, 1, e);
    }
    i += wide;
  }
};
/* shelves with an open front. rows: what stands on each, drawn by a function that gets x, y of the board and its width */
export const shelves = (p, x, y, w, h, c, rows) => {
  under(p, x - 1, y + h + 1, w + 2);
  p.wood(x, y, w, h, c);
  const [a] = tones(c),
    step = (h - 3) / rows.length;
  rows.forEach((fill, i) => {
    const top = Math.round(y + 3 + i * step),
      low = Math.round(y + 3 + (i + 1) * step) - 3;
    p.rect(x + 3, top, w - 6, low - top, mix(a, INK, 0.45));
    p.rect(x + 3, top, w - 6, 2, INK);
    fill(x + 3, low, w - 6);
  });
};
export const board = (p, x, y, w, c) => {
  p.rect(x + 3, y + 3, 1, 4, INK);
  p.rect(x + w - 4, y + 3, 1, 4, INK);
  p.wood(x, y, w, 3, c);
};
export const rug = (p, cx, w, c, trim) => {
  const [a, b, d] = tones(c);
  for (let y = 0; y < 13; y++) {
    const half = w / 2 + y * 0.8,
      edge = y < 1 || y > 11;
    p.rect(cx - half, 88 + y, half * 2, 1, edge ? a : b);
    if (!edge) {
      p.rect(cx - half + 2, 88 + y, 2, 1, trim);
      p.rect(cx + half - 4, 88 + y, 2, 1, trim);
      if (y === 2 || y === 10) p.rect(cx - half + 2, 88 + y, half * 2 - 4, 1, trim);
      else
        for (let i = 0; i < half * 2 - 14; i += 8)
          p.rect(cx - half + 8 + i + (y % 2) * 1, 88 + y, y === 6 ? 4 : 2, 1, y === 6 ? trim : d);
    }
    if (y % 2) {
      p.put(cx - half - 1, 88 + y, trim);
      p.put(cx + half, 88 + y, trim);
    }
  }
};
export const view = (t, l) => l.forEach((c, i) => t.rect(0, Math.floor((i * t.h) / l.length), t.w, t.h, c));

/* a round window with the night in it */
export const night = (p, cx, cy) => {
  p.part(t => t.ell(cx, cy, 13, 13, '#8a6a4c'));
  p.ell(cx, cy, 11, 11, INK);
  for (let y = -10; y <= 10; y++)
    for (let x = -10; x <= 10; x++)
      if (x * x + y * y <= 102) p.put(cx + x, cy + y, y < -3 ? '#1d2350' : y < 4 ? '#2d3270' : '#4a4690');
  p.ell(cx + 4, cy - 4, 4, 4, '#fff0c4');
  p.ell(cx + 2, cy - 5, 3.4, 3.4, '#1d2350');
  for (const [x, y] of [
    [-7, -5],
    [-4, 4],
    [7, 4],
    [-1, -8],
    [-7, 2],
  ])
    p.put(cx + x, cy + y, '#fff6d8');
  p.rect(cx - 1, cy - 11, 1, 22, '#8a6a4c');
  p.rect(cx - 11, cy, 22, 1, '#8a6a4c');
};
export const rack = (p, x, seed) => {
  p.block(x, 26, 16, 56, '#3a4058');
  for (let r = 0; r < 8; r++) {
    const y = 29 + r * 6.4;
    p.rect(x + 2, y, 12, 5, '#1c2032');
    p.rect(x + 2, y, 12, 1, '#59617e');
    for (let i = 0; i < 3; i++) p.rect(x + 3 + i * 2, y + 2, 1, 2, '#3c445f');
    for (let i = 0; i < 2; i++) {
      const c = ['#5df08a', '#5df08a', '#5bc8ff', '#ffc04d', '#ff6a7a'][Math.floor(hash(seed + r * 3 + i) * 5)];
      p.rect(x + 10 + i * 2, y + 2, 1, 1, c);
    }
  }
  p.glow(x + 11, 54, 18, 34, '#5de0c0', 0.22);
};
export const lantern = (p, x, y) => {
  p.rect(x, T + 5, 1, y - T, INK);
  p.part(t => {
    t.ell(x, y + 9, 8, 9, '#e8583c');
    t.ell(x - 2, y + 7, 5, 6, '#ff8a5c');
    for (let j = 0; j < 5; j++) t.rect(x - 8, y + 2 + j * 3.6, 17, 1, '#b83a2c');
    t.rect(x - 3, y - 1, 7, 2, '#33242a');
    t.rect(x - 3, y + 18, 7, 2, '#33242a');
  });
  p.glow(x, y + 10, 32, 32, '#ff9a5a', 0.55);
};
export const barrel = (p, x, y, w, h, c) => {
  under(p, x - w / 2, y, w);
  p.part(t => {
    const [a, b, d] = tones(c);
    for (let j = 0; j < h; j++) {
      const half = w / 2 - 2 + Math.sin(((j + 0.5) / h) * Math.PI) * 2,
        ring = j === 3 || j === h - 4;
      for (let i = -half; i < half; i++)
        t.put(
          x + i,
          y - h + j,
          ring
            ? i < -half * 0.4
              ? '#b8bcc8'
              : '#7a7e90'
            : mod(Math.round(i), 5) === 0
              ? a
              : i < -half * 0.4
                ? d
                : i > half * 0.6
                  ? a
                  : b,
        );
    }
    t.ell(x - 0.5, y - h, w / 2 - 2.5, 1.6, tones(c)[2]);
  });
};
/* a porthole */
export const hole = (p, cx, cy, r) => {
  p.part(t => (t.ell(cx, cy, r, r, '#b88a3c'), t.ell(cx - 0.6, cy - 0.6, r - 1, r - 1, '#e0b65c')));
  p.ell(cx, cy, r - 3, r - 3, INK);
  for (let y = -r; y <= r; y++)
    for (let x = -r; x <= r; x++)
      if (x * x + y * y < (r - 4) ** 2) p.put(cx + x, cy + y, y < -r / 3 ? '#4fb0d0' : y < r / 4 ? '#3892bc' : '#2873a0');
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    p.put(cx + Math.cos(a) * (r - 1.5), cy + Math.sin(a) * (r - 1.5), '#6b4a18');
  }
  p.line(
    [
      [cx - r / 2, cy - r / 3],
      [cx - r / 5, cy - r / 1.7],
    ],
    '#d8f6ff',
  );
  p.rect(cx + r / 3, cy - 3, 1, 1, '#d8f6ff');
  p.rect(cx + r / 3 - 1, cy + 2, 1, 1, '#d8f6ff');
  p.glow(cx, cy, r * 2.6, r * 2.6, '#6fd8ff', 0.3);
};
