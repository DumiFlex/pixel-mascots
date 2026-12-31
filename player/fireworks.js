/* Fireworks, drawn dot by dot like everybody else: a picture for every moment of one, from t = 0 when it bursts to 1 when the
   last spark is out. What goes up before that is a rocket. The big clock of New Year's Eve is here too. */
import { pic, sketch } from './plays.js';

/* bright, as it is, dark, nearly out */
export const HUES = {
  gold: ['#fff6c4', '#ffd45e', '#e0912c', '#7a4a1c'],
  rose: ['#ffe0ea', '#ff7f9c', '#d43f6a', '#6e2342'],
  mint: ['#e2fff2', '#6fe8b8', '#2fae8a', '#1b5a52'],
  sky: ['#e4f6ff', '#6cc4ec', '#3a86d8', '#22427e'],
  plum: ['#f3e6ff', '#c39bff', '#8a5fe0', '#44307c'],
  lime: ['#f6ffd8', '#a8e85e', '#5fae3a', '#2f5a28'],
};
const DIGITS = [
  '.###.#...##..###.#.###..##...#.###.',
  '..#...##....#....#....#....#...###.',
  '.###.#...#....#...#...#...#...#####',
  '.###.#...#....#..##.....##...#.###.',
  '...#...##..#.#.#..#.#####...#....#.',
  '######....####.....#....##...#.###.',
  '.###.#....#....####.#...##...#.###.',
  '#####....#...#...#...#....#....#...',
  '.###.#...##...#.###.#...##...#.###.',
  '.###.#...##...#.####....#....#.###.',
];
/* every dot of a number, five by seven for each digit and one between two of them */
export const dots = text =>
  [...String(text)].flatMap((c, n) =>
    [...DIGITS[c]].flatMap((x, i) => (x === '#' ? [[n * 6 + (i % 5), Math.floor(i / 5)]] : [])),
  );

/* ---- in the sky ---- */
/* the same number for the same spark every time */
const chance = n => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};
/* where the sparks of each kind fly to, 1 is its edge: [x, y, hue, how long it lasts] */
const SHAPES = {
  /* a ball, with a small one of another colour in it */
  peony: () => [...ball(30, 1, 0), ...ball(22, 0.72, 0), ...ball(12, 0.4, 1)],
  ring: () => [...ball(30, 1, 0), ...ball(16, 0.42, 1)],
  /* long threads that hang down */
  willow: () => ball(26, 1, 0).map(([x, y], i) => [x * (i % 2 ? 1 : 0.62), y * (i % 2 ? 0.8 : 0.55) - 0.2, 0]),
  heart: () =>
    around(36, a => [
      Math.sin(a) ** 3 * 0.95,
      -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 17,
    ]),
  star: () =>
    around(40, a => {
      const k = ((a / (2 * Math.PI)) * 10) % 2,
        n = Math.floor((a / (2 * Math.PI)) * 5),
        at = i => {
          const r = i % 2 ? 0.42 : 1,
            b = (i * Math.PI) / 5 - Math.PI / 2;
          return [Math.cos(b) * r, Math.sin(b) * r];
        },
        i = n * 2 + Math.floor(k),
        [p, q] = [at(i), at(i + 1)],
        e = k % 1;
      return [p[0] + (q[0] - p[0]) * e, p[1] + (q[1] - p[1]) * e];
    }),
};
const around = (n, fn, hue = 0) => Array.from({ length: n }, (_, i) => [...fn((i / n) * 2 * Math.PI), hue]);
const ball = (n, r, hue) => around(n, a => [Math.cos(a + r) * r, Math.sin(a + r) * r], hue);
export const KINDS = Object.keys(SHAPES);

/* One of them. wide: how many dots across. Gives { w, h, at(t) }, at() the dots of the picture */
export function firework(kind, wide, hues, seed = 1) {
  const w = wide | 1,
    drip = kind === 'willow',
    h = Math.round(w * (drip ? 1.35 : 1.12)),
    mid = w >> 1,
    R = mid - 3,
    l = SHAPES[kind]().map(([x, y, hue], i) => ({ x, y, hue: HUES[hues[hue % hues.length]], k: chance(seed * 71 + i) })),
    tail = drip ? 9 : 6;
  return { w, h, at: t => draw(w, h, l, t, { mid, R, drip, tail }) };
}
function draw(w, h, l, t, { mid, R, drip, tail }) {
  const px = Array(w * h).fill(null),
    put = (x, y, c) => {
      if (x >= 0 && x < w && y >= 0 && y < h) px[y * w + x] = c;
    };
  for (const { x, y, hue, k } of l) {
    const end = 0.74 + 0.26 * k; // not all of them go out at once
    if (t >= end) continue;
    for (let i = tail; i >= 0; i--) {
      const q = t - i * (drip ? 0.035 : 0.022);
      if (q < 0) continue;
      const far = 1 - (1 - Math.min(1, q * 1.15)) ** 3.2,
        fall = (drip ? 0.62 : 0.2) * q * q,
        a = Math.round(mid + x * R * far),
        b = Math.round(mid + (y * far + fall) * R),
        old = Math.max(0, (t - 0.5) / 0.5),
        tone = Math.min(3, Math.floor((t < 0.16 ? 0 : 1) + old * 1.6 + (i / (tail + 1)) * 2));
      /* towards the end they glitter */
      if (t > 0.62 && chance(k * 991 + Math.floor(t * 26) * 7 + i) < (t - 0.62) * 1.7) continue;
      put(a, b, hue[tone]);
      if (i < 2 && t < 0.86) for (const [m, n] of [[1, 0], [0, 1], [1, 1]]) put(a + m, b + n, hue[Math.min(3, tone + (m && n ? 1 : 0))]); // prettier-ignore
    }
  }
  /* the flash in the middle */
  const f = 5 - t * 60;
  for (let y = -5; y <= 5 && f > 0; y++)
    for (let x = -5; x <= 5; x++)
      if (Math.abs(x) + Math.abs(y) < f || (!(x * y) && Math.abs(x + y) < f * 1.4)) put(mid + x, mid + y, '#ffffff');
  return px;
}
/* The year in the sky: the sparks fly to their place, stay there and glitter, and rain down */
export function yearInSky(year, each = 5) {
  const l = dots(year).map(([x, y], i) => ({
      x: x * each + 4,
      y: y * each + 4,
      k: chance(i + 5),
      k2: chance(i * 3 + 1),
      n: Math.floor(x / 6),
    })),
    w = 23 * each + 8 - each + 1,
    h = 7 * each + 34,
    mx = w / 2,
    my = 4 + 3 * each,
    hues = ['gold', 'rose', 'mint', 'sky'],
    big = each > 8 ? 2 : 1; // large ones far apart, or a big year would be thin
  return {
    w,
    h,
    mid: my,
    at(t) {
      const px = Array(w * h).fill(null),
        put = (x, y, c) => {
          if (x >= 0 && x < w && y >= 0 && y < h) px[y * w + x] = c;
        };
      for (const { x, y, k, k2, n } of l) {
        const hue = HUES[hues[n % 4]],
          fly = Math.min(1, t / 0.16),
          far = 1 - (1 - fly) ** 3,
          out = Math.max(0, (t - 0.74 - k * 0.1) / 0.16);
        if (out >= 1) continue;
        const a = Math.round(mx + (x - mx) * far),
          b = Math.round(my + (y - my) * far + out * out * 26),
          lit = Math.sin(t * 60 + k2 * 40) > 0.55,
          c = out ? hue[1 + Math.floor(out * 2.9)] : hue[0];
        if (out > 0.3 && k2 < out - 0.2) continue;
        /* a plus: a point of light, not a tile */
        put(a, b, c);
        if (out) continue;
        const rim = fly < 1 || lit ? hue[0] : hue[1];
        for (let q = -big; q <= big; q++)
          for (let p = -big; p <= big; p++) {
            const far = Math.hypot(p, q);
            if (far && far < big + 0.45) put(a + p, b + q, far > big - 0.1 && (big > 1 || (p && q)) ? hue[2] : rim);
          }
        if (lit) for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) put(a + p * (big + 1), b + q * (big + 1), hue[2]); // prettier-ignore
      }
      return px;
    },
  };
}

/* ---- on the ground ---- */
const INK = '#241c30';
/* a rocket on its stick, in one of the colours */
export const rocket = hue => {
  const [h, c, d] = HUES[hue];
  return sketch(
    { k: INK, h, c, d, w: '#ffffff', s: '#c08a4e', t: '#8a562f' },
    '....k....',
    '...khk...',
    '..khcdk..',
    '..khcdk..',
    '.khcccdk.',
    '.kkkkkkk.',
    '.kwwwwck.',
    '.khcccdk.',
    '.khcccdk.',
    '.kwwwwck.',
    '.khcccdk.',
    '.kkkkkkk.',
    '....st...',
    '....st...',
    '....st...',
    '....st...',
    '....st...',
    '....st...',
    '....st...',
    '....st...',
  );
};
/* the box they stand in */
export const crate = pic(34, 13, (x, y) => {
  if (!y || y === 12 || !x || x === 33) return INK;
  if (y === 1) return '#e0ac6c';
  if (y === 6) return '#6e4226';
  if (x < 4 || x > 29) return y < 6 ? '#b27a42' : '#8a562f';
  /* a star on it */
  const a = Math.abs(x - 16.5),
    b = Math.abs(y - 6);
  if (a < 5 && a + b * 1.6 < 5.4) return '#ffd45e';
  return y < 6 ? '#c08a4e' : '#a06a3a';
});

/* ---- the clock ---- */
export const CLOCK = { w: 66, h: 96, dial: [33, 33] };
/* left: seconds until midnight. text: what stands on the board. lit: which of its lamps are on, null for none */
export function clock(left, text, lit = null) {
  const { w, h } = CLOCK,
    [cx, cy] = CLOCK.dial,
    px = Array(w * h).fill(null),
    put = (x, y, c) => {
      x = Math.round(x);
      y = Math.round(y);
      if (x >= 0 && x < w && y >= 0 && y < h) px[y * w + x] = c;
    },
    rect = (x, y, a, b, c) => {
      for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) put(x + i, y + j, c);
    };
  /* the post and the foot */
  rect(26, 54, 14, 10, INK);
  rect(27, 54, 12, 10, '#3a3f86');
  rect(27, 54, 3, 10, '#5a62b8');
  rect(36, 54, 3, 10, '#2a2c62');
  rect(20, 86, 26, 4, INK);
  rect(21, 86, 24, 4, '#3a3f86');
  rect(21, 86, 5, 4, '#5a62b8');
  rect(12, 89, 42, 7, INK);
  rect(13, 90, 40, 5, '#d99a2c');
  rect(13, 90, 40, 1, '#ffe9a0');
  rect(13, 94, 40, 1, '#8a5a1c');
  /* the board */
  rect(4, 62, 58, 25, INK);
  rect(5, 63, 56, 23, '#e8b040');
  rect(5, 63, 56, 1, '#fff0b0');
  rect(5, 85, 56, 1, '#9a6420');
  rect(7, 65, 52, 19, INK);
  rect(8, 66, 50, 17, '#1c1838');
  const s = String(text),
    from = 33 - Math.round((s.length * 12 - 2) / 2),
    on = lit === null ? ['#ffd45e', '#e0912c'] : lit % 2 ? ['#ffffff', '#ffd45e'] : ['#ffd45e', '#ff7f9c'];
  for (const [x, y] of dots(s)) {
    rect(from + x * 2, 68 + y * 2, 2, 2, on[0]);
    put(from + x * 2 + 1, 68 + y * 2 + 1, on[1]);
  }
  /* the dial */
  for (let y = -28; y <= 28; y++)
    for (let x = -28; x <= 28; x++) {
      const r = Math.hypot(x, y),
        side = (x + y) / Math.max(1, r); // light from the top left
      if (r > 27.4) continue;
      put(
        cx + x,
        cy + y,
        r > 26.3
          ? INK
          : r > 21.6
            ? side < -0.7
              ? '#ffe9a0'
              : side < 0.5
                ? '#e8b040'
                : '#a86c22'
            : r > 20.6
              ? INK
              : r > 19.4 && side < 0
                ? '#d9cdb4'
                : '#fff8e6',
      );
    }
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6,
      big = i % 3 === 0;
    for (let r = big ? 14.6 : 16.6; r <= 18; r++) {
      put(cx + Math.sin(a) * r, cy - Math.cos(a) * r, big ? '#3a3f86' : '#9a93b8');
      if (big) put(cx + Math.sin(a) * r + (i % 6 ? 0 : 1), cy - Math.cos(a) * r + (i % 6 ? 1 : 0), '#3a3f86');
    }
    /* a lamp for every hour */
    const [m, n] = [Math.round(cx + Math.sin(a) * 24), Math.round(cy - Math.cos(a) * 24)],
      c = lit === null ? '#fff3c4' : [HUES.rose, HUES.mint, HUES.sky, HUES.plum][(i + lit) % 4][(i + lit) % 2];
    rect(m - 1, n - 1, 3, 3, '#8a5a1c');
    rect(m - 1, n - 1, 2, 2, c);
  }
  /* a knob on top */
  rect(cx - 4, 2, 9, 5, INK);
  rect(cx - 3, 3, 7, 4, '#e8b040');
  rect(cx - 3, 3, 3, 2, '#ffe9a0');
  rect(cx - 2, 0, 5, 3, INK);
  rect(cx - 1, 1, 3, 2, '#ff7f9c');
  const hand = (turn, long, c, thick) => {
    const a = turn * 2 * Math.PI;
    for (let r = -2; r <= long; r += 0.5) {
      const x = cx + Math.sin(a) * r,
        y = cy - Math.cos(a) * r;
      put(x, y, c);
      if (thick) put(x + 1, y, c);
    }
  };
  const t = -Math.max(0, left);
  hand(t / 43200, 10, INK, true);
  hand(t / 3600, 16, '#3a3f86', true);
  hand(Math.floor(t) / 60, 17, '#e8465a');
  rect(cx - 1, cy - 1, 3, 3, INK);
  put(cx, cy, '#ffd45e');
  return { w, h, px };
}
/* only the board of it, on its foot */
export const board = ({ w, px }) => ({ w, h: CLOCK.h - 62, px: px.slice(w * 62) });
