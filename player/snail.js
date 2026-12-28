/* The post snail and the bundle it brings, as pictures: { w, h, px } for paint(), standing on their bottom middle. What they do
   with each other is in snailpost.js. */
import { clamp } from './rules.js';
import { lerp } from './util.js';

const TAU = Math.PI * 2;

/* fn(r, shape) draws: r(x, y, w, h, colour) a rectangle, shape(inside, ink, line) whatever inside(x, y) says, with a line round it
   on its own edge */
function make(w, h, fn) {
  const px = Array(w * h).fill(null),
    r = (x, y, a, b, c) => {
      x = Math.round(x);
      y = Math.round(y);
      for (let j = Math.max(0, y); j < Math.min(h, y + b); j++)
        for (let i = Math.max(0, x); i < Math.min(w, x + a); i++) px[j * w + i] = c;
    },
    shape = (inside, ink, line) => {
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++)
          if (inside(x, y))
            px[y * w + x] =
              line && (!inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1)) ? line : ink(x, y);
    };
  fn(r, shape);
  return { w, h, px };
}

/* ---- the snail ---- */
export const SNAIL = { w: 66, h: 60, x: 27 }; // x: where it stands, the middle of its shell
const { w: W, h: H, x: X } = SNAIL,
  B = H - 1,
  LINE = '#2a2140',
  SHELL = ['#ffb09a', '#f56a5a', '#d8443f', '#a82d38', '#7a2032'],
  SKIN = ['#ffe3b8', '#fbc286', '#dc9660', '#ad6c48'],
  CHEEK = '#ff8c86',
  /* its uniform */
  U = {
    a: '#7d99f2',
    b: '#4562c8',
    c: '#30459c',
    d: '#22306f',
    g: '#ffd34d',
    h: '#d99526',
    k: '#1d1c40',
    w: '#fff6dc',
    o: '#b9802e',
  },
  CAP = [
    '....KKKKKKK.....',
    '..KKaaabbbbKK...',
    '.KaaabbbohhoobK.',
    'KaabbbbbhohohbcK',
    'KabbbbbbhhohhbcK',
    '.KbbbbbbbbbbccK.',
    '..KggggggggwK...',
    '..KddddddddddKK.',
    '..KKKKKKdavvvvsK',
    '.........KKKKKK.',
  ],
  CAP_INK = { K: U.k, a: U.a, b: U.b, c: U.c, d: U.d, g: U.g, h: U.w, w: U.w, o: U.o, v: '#2c2f55', s: '#8ea2dc' },
  /* the shell is one tube that winds up: SPIN times wider with every turn, R at its mouth */
  R = 15.6,
  SPIN = 1.95,
  MOUTH = 0.62,
  edge = a => R * SPIN ** -(((((MOUTH - a) % TAU) + TAU) % TAU) / TAU);

/* s     how far it has stretched while it crawls, 0 to 1
   q     how far it has gone into its shell, 0 to 1
   f     a clock for its eyes and the ripples of its foot
   load  what is on its back: 'bundle', 'cloth' (what is left of one, folded) or ''
   sway  -1 to 1: which way that leans just now. sag: how many pixels its shell is pressed down
   cap   how far the cap has slid down while it is in there. peek: it lifts it a little and looks out
   eyes  'open', 'shut', 'wide' or 'glad'. look: where to, -1 to 1 */
export const snail = ({ s = 0, q = 0, f = 0, load = '', sway = 0, sag = 0, cap = 0, peek = 0, eyes = 'open', look = 0 } = {}) =>
  make(W, H, (r, shape) => {
    const out = 1 - q,
      long = Math.round(s * 4),
      cy = B - 13 + Math.round(clamp((q - 0.35) / 0.65, 0, 1) * 4) + sag,
      mx = X + Math.cos(MOUTH) * R * 0.76,
      my = cy + Math.sin(MOUTH) * R * 0.7,
      /* its head, and the ends of its foot */
      at = clamp(out * 1.1, 0, 1),
      hx = lerp(mx - 1, X + 22 + long, at),
      hy = lerp(my + 1, B - 17 - (s > 0.5 ? 0 : 1), at),
      hr = 5.6,
      tail = lerp(X - 4, X - 19 - long, clamp(out * 1.15, 0, 1)),
      toe = lerp(mx, X + 20 + long, at),
      neck = Array.from({ length: 9 }, (_, i) => {
        const t = i / 8;
        return [lerp(mx - 2, hx, t ** 0.75), lerp(B - 4, hy, t * t), lerp(5, hr, t)];
      }),
      head = q < 0.45;
    if (q < 0.98) {
      const foot = (x, y) => y >= B - 5 + Math.max(0, (tail + 9 - x) * 0.55) && x >= tail && x <= toe - (y < B - 3 ? 1 : 0),
        /* The hem of its coat: round at the back, where a bit of its tail looks out, along the foot, and up again in front */
        end = tail + 6 + 2 * at,
        hem = x => {
          const back = clamp((end + 8 - x) / 8, 0, 1),
            front = clamp((x - toe + 4) / 5, 0, 1);
          return B - 2 - Math.round(3.4 * (1 - Math.sqrt(1 - back * back)) + 2 * front * front);
        };
      shape(
        (x, y) => y <= B && (foot(x, y) || (head && neck.some(([a, c, d]) => Math.hypot(x - a, y - c) <= d))),
        (x, y) => {
          const far = Math.hypot(x - hx, y - hy);
          if (head && far <= hr) {
            const l = (x - hx) * 0.5 + (y - hy);
            return l < -3 ? SKIN[0] : l < 2.6 ? SKIN[1] : SKIN[2];
          }
          if (y >= B - 1) return (x + Math.round(f * 0.6)) % 6 < 2 ? SKIN[2] : SKIN[3];
          if (x >= end && y <= hem(x)) {
            if (head && far < hr + 1.5) return x > hx - 1 ? '#ffffff' : '#d9e2ff';
            if (y === hem(x) || (x < end + 8 && y > hem(x - 1))) return U.g;
            return x > hx - 1 || x < X - 8 ? U.a : x < hx - 6 ? U.c : U.b;
          }
          return y === B - 4 ? SKIN[0] : y > B - 3 ? SKIN[2] : SKIN[1];
        },
        LINE,
      );
    }
    if (head) {
      /* buttons, eyes on their stalks, and the face */
      const bx = Math.round(hx - 1),
        by = Math.round(hy + hr);
      for (const d of [3, 6])
        if (by + d < B - 4) {
          r(bx - (d > 3), by + d, 2, 2, U.g);
          r(bx + 1 - (d > 3), by + d + 1, 1, 1, U.h);
        }
      const up = clamp(out * 1.5 - 0.45, 0, 1),
        l = Math.round((eyes === 'wide' ? 14 : 12) * up),
        w = Math.round(Math.sin(f * 0.35) * 0.8 * up);
      for (const [side, high] of [
        [-1, l],
        [1, l - 1],
      ]) {
        const from = hx + side * 4,
          ex = Math.round(hx + side * (5 + 3 * up) + w),
          ey = Math.round(hy - hr - high + 1);
        for (const [wide, ink] of [
          [3, LINE],
          [1, 0],
        ])
          for (let i = 0; i <= high + 1; i++) {
            const x = Math.round(lerp(from, ex, i / (high + 1))),
              y = Math.round(hy - hr + 1 - i);
            r(x - (wide >> 1), y, wide, 1, ink || SKIN[i < 2 || side > 0 ? 1 : 0]);
          }
        eye(ex, ey);
      }
      const fx = Math.round(hx),
        fy = Math.round(hy);
      if (eyes === 'wide') {
        r(fx + 1, fy + 1, 3, 3, LINE);
        r(fx + 2, fy + 2, 1, 1, '#a8323c');
      } else {
        r(fx + 1, fy + 1, 1, 1, LINE);
        r(fx + 2, fy + 2, 2, 1, LINE);
        r(fx + 4, fy + 1, 1, 1, LINE);
      }
      r(fx - 2, fy, 2, 2, CHEEK);
    }
    function eye(x, y) {
      const big = eyes === 'wide' ? 4.3 : 3.3,
        lids = eyes === 'shut' || eyes === 'glad';
      shape(
        (a, c) => Math.hypot(a - x, c - y) <= big,
        (a, c) => (lids ? SKIN[a + c < x + y ? 0 : 1] : a + c > x + y + 2 ? '#dfe3f2' : '#ffffff'),
        LINE,
      );
      if (eyes === 'shut') r(x - 2, y + 1, 5, 1, LINE);
      else if (eyes === 'glad') {
        r(x - 2, y + 1, 1, 1, LINE);
        r(x - 1, y, 3, 1, LINE);
        r(x + 2, y + 1, 1, 1, LINE);
      } else {
        const a = x + Math.round(look);
        r(a, y - 1, 2, eyes === 'wide' ? 2 : 3, '#241733');
        if (eyes !== 'wide') r(a, y - 1, 1, 1, '#ffffff');
      }
    }
    /* the shell */
    shape(
      (x, y) => y <= B && Math.hypot(x - X, y - cy) <= edge(Math.atan2(y - cy, x - X)),
      (x, y) => {
        const dx = x - X,
          dy = y - cy,
          d = Math.hypot(dx, dy) || 0.01,
          a = Math.atan2(dy, dx),
          t = Math.log(edge(a) / d) / Math.log(SPIN),
          k = Math.floor(t), // which turn, from the outside
          u = t - k; // 0 at the outer edge of it, 1 at the inner
        if (d < 2) return SHELL[2];
        if (k < 2 && d - edge(a) / SPIN ** (k + 1) < 1) return SHELL[4];
        if (k >= 2) return SHELL[a > 0 ? 2 : 1];
        const l = ((-dx * 0.55 - dy * 0.85) / R) * 1.15 + (u > 0.18 && u < 0.55 ? 0.34 : u < 0.16 ? -0.28 : -0.05);
        return SHELL[l > 0.88 ? 0 : l > 0.18 ? 1 : l > -0.42 ? 2 : 3];
      },
      LINE,
    );
    const ax = Math.round(mx),
      ay = Math.round(Math.min(my, B - 6)),
      top = Math.round(cy - edge(-Math.PI / 2));
    saddle(r, top, Math.round(cy - 1.5), Math.round(cy - 8), cy);
    if (!head) {
      /* it is in there: the mouth of the shell, and what looks out of it */
      shape(
        (x, y) => y <= B && Math.hypot(x - ax, y - ay) <= 7.3,
        (x, y) => (Math.hypot(x - ax, y - ay) <= 5.3 ? '#241531' : SHELL[x + y < ax + ay - 3 ? 0 : x + y < ax + ay + 4 ? 1 : 2]),
        LINE,
      );
      if (q <= 0.85) {
        /* halfway, with its eyes tight shut */
        const x0 = ax + 2,
          y0 = ay - 1;
        shape(
          (x, y) => Math.hypot(x - x0, y - y0) <= 4.6,
          (x, y) => SKIN[x + y < x0 + y0 - 2 ? 0 : x + y > x0 + y0 + 4 ? 2 : 1],
          LINE,
        );
        for (const d of [-1, 2]) r(x0 + d, y0 - 1, 2, 1, LINE);
        r(x0 - 3, y0 + 1, 2, 1, CHEEK);
        r(x0 - 3, y0 + 4, 7, 1, U.a);
        r(x0 - 2, y0 + 5, 5, 1, U.b);
        r(x0 + 1, y0 + 4, 1, 2, U.g);
        r(x0 + 1, y0 + 2, 1, 1, LINE);
      } else {
        r(ax - 3, ay + 4, 6, 1, U.b);
        r(ax - 2, ay + 5, 4, 1, U.c);
        r(ax - 1, ay + 4, 2, 1, U.g);
        const y = ay - (peek > 0.6 ? 1 : 0);
        for (const x of [ax - 4, ax + 1])
          if (eyes === 'shut') r(x, y + 1, 3, 1, SKIN[1]);
          else {
            r(x, y - 1, 3, 4, '#ffffff');
            r(x, y - 1, 1, 1, '#241531');
            r(x + 2, y + 2, 1, 1, '#241531');
            r(x + 1 + (look > 0 ? 1 : 0), y, 1, 2, '#241733');
          }
      }
    }
    const [cx, cap0] = head ? [Math.round(hx), Math.round(hy - hr + 1)] : [ax, ay - 6 - (peek > 0.6 ? 1 : 0) + cap];
    CAP.forEach((line, j) => [...line].forEach((c, i) => c !== '.' && r(cx - 7 + i, cap0 - 7 + j, 1, 1, CAP_INK[c])));
    if (load === 'bundle') tied(r, shape, X - 1 + Math.round(sway), top + 2, { sway });
    else if (load === 'cloth') folded(r, X - 1 + Math.round(sway), top + 1);
  });

/* the cloth on its shell, with a letter on it */
function saddle(r, from, low, y, cy) {
  for (let x = X - 8; x <= X + 6; x++) {
    let top = from - 1;
    while (top < low && Math.hypot(x - X, top - cy) > edge(Math.atan2(top - cy, x - X))) top++;
    for (let v = top; v <= low; v++)
      r(
        x,
        v,
        1,
        1,
        x === X - 8 || x === X + 6 || v === low || v === top
          ? LINE
          : v === low - 1 || x === X - 7 || x === X + 5
            ? U.g
            : x < X - 3
              ? U.a
              : x > X + 2
                ? U.c
                : U.b,
      );
  }
  r(X - 5, y, 9, 5, U.d);
  r(X - 4, y, 7, 4, U.w);
  for (const [a, b, n] of [
    [-4, 0, 1],
    [2, 0, 1],
    [-3, 1, 1],
    [1, 1, 1],
    [-2, 2, 3],
  ])
    r(X + a, y + b, n, 1, U.o);
}

/* ---- the bundle ---- */
const C = { k: '#143a44', a: '#8fe9da', b: '#46bfb4', c: '#2b8f92', d: '#1f6a74', w: '#fff6dc' };
const dots = (u, v) => (u + 21 + (Math.floor((v + 8) / 4) % 2) * 3) % 6 === 1 && (v + 8) % 4 === 1;
/* Tied up, 21 wide, its lowest line at y. flat: pressed down by so many pixels (or stretched, below 0), sway: which way it
   leans, ears: how many pixels they hang */
function tied(r, shape, x, y, { sway = 0, flat = 0, ears = 0, light = '' } = {}) {
  const h = 6 - flat / 2,
    wide = 9.6 + flat * 0.7,
    mid = y - h,
    top = Math.round(y - 2 * h);
  shape(
    (a, b) => {
      const u = a - x - Math.round((sway * (y - b)) / 14),
        v = b - mid;
      return (
        v <= h &&
        v >= -h &&
        Math.abs(u) <= (v < 0 ? Math.sqrt(1 - (v * v) / (h * h * 1.11)) * wide : v < h - 1 ? wide + 0.2 : wide - 0.8)
      );
    },
    (a, b) => {
      const u = a - x,
        v = Math.round(b - mid);
      if (dots(u, v)) return C.w;
      return v > h - 2 || u > wide - 3.6 ? C.c : u < -3 && v < 0 && v > -h + 1 && u > -8 ? C.a : C.b;
    },
    C.k,
  );
  const kx = x + Math.round(sway);
  for (const [a, n] of [
    [-4, 2],
    [-2, 4],
    [2, 4],
    [4, 2],
  ])
    r(kx + a, top + 1, 1, n, light || C.d);
  r(kx - 5, top, 11, 1, ROPE[1]);
  r(kx - 5, top + 1, 11, 1, light || ROPE[2]);
  for (const s of [-1, 1]) {
    const q = (a, b, n, m, c) => r(s < 0 ? kx - a - n + 1 : kx + a, top + b + (sway * s > 0 ? 1 : 0) + ears * (a > 4), n, m, c);
    q(2, -5, 4, 6, C.k);
    q(5, -7, 5, 7, C.k);
    q(3, -4, 3, 3, C.b);
    q(6, -6, 3, 5, s < 0 ? C.a : C.b);
    q(6, -2, 3, 1, C.c);
    q(3, -2, 2, 1, C.d);
  }
  r(kx - 2, top - 4, 5, 5, C.k);
  r(kx - 1, top - 3, 3, 3, light || C.b);
  r(kx - 1, top - 3, 2, 1, light ? '#ffffff' : C.a);
}
function folded(r, x, y) {
  r(x - 8, y - 6, 17, 7, C.k);
  r(x - 7, y - 5, 15, 5, C.b);
  r(x - 7, y - 5, 15, 1, C.a);
  r(x - 7, y - 3, 15, 1, C.d);
  r(x - 7, y - 1, 15, 1, C.c);
  for (const a of [-5, 4]) r(x + a, y - 4, 1, 1, C.w);
  r(x - 1, y - 6, 2, 7, ROPE[1]);
  r(x - 2, y - 8, 4, 2, ROPE[1]);
  r(x - 1, y - 8, 2, 1, ROPE[0]);
}
const ROPE = ['#ffe08a', '#f2b84a', '#8a4a1c'];

/* The bundle on the ground, BUNDLE.x being its middle. It may be:
     tied up   { sway, flat, ears } as above. light: the colour that comes out of its knot
     open      from 0, only just, to 1, flat on the ground. inside: what lies behind what is in it, else what lies in front
     string    -1 or 1: the side on which the end of its string lies, STRING_END away from its middle
     folds     1 to 3: on its way to being the little packet the snail takes home */
export const STRING_END = 25;
/* how the string comes down from the knot: how far out, how high, how long */
const TAIL = [
  [5, 11, 4],
  [8, 10, 2],
  [10, 9, 1],
  [11, 7, 1],
  [11, 8, 1],
  [12, 5, 1],
  [12, 6, 1],
  [12, 4, 1],
  [13, 3, 1],
  [13, 2, 2],
  [14, 1, 3],
  [16, 0, 8],
];
export const BUNDLE = { w: 73, h: 40, x: 36 };
export const bundle = ({ open = -1, inside = false, folds = 0, string = 0, ...o } = {}) =>
  make(BUNDLE.w, BUNDLE.h, (r, shape) => {
    const { h: H, x: X } = BUNDLE,
      y0 = H - 1;
    if (folds) {
      if (folds > 2) return folded(r, X, y0);
      const wide = folds > 1 ? 11 : 16,
        high = folds > 1 ? 6 : 4;
      r(X - wide, y0 - high, 2 * wide + 1, high + 1, C.k);
      r(X - wide + 1, y0 - high + 1, 2 * wide - 1, high - 1, C.b);
      r(X - wide + 1, y0 - high + 1, 2 * wide - 1, 1, C.a);
      r(X - wide + 1, y0 - 1, 2 * wide - 1, 1, C.c);
      if (folds > 1) r(X - wide + 1, y0 - 3, 2 * wide - 1, 1, C.d);
      for (let a = -wide + 3; a < wide - 1; a += 6) r(X + a, y0 - high + 2, 1, 1, C.w);
      return;
    }
    if (open < 0) {
      tied(r, shape, X, y0, o);
      if (string) {
        const at = (a, b, n, c) => r(string < 0 ? X - a - n + 1 : X + a, y0 - b, n, 1, c);
        for (const [a, b, n] of TAIL) {
          at(a, b, n, ROPE[2]);
          at(a, b + 1, n, ROPE[1]);
        }
        PULL.px.forEach((c, i) => c && r(X + string * STRING_END - 3 + (i % PULL.w), y0 - 3 + Math.floor(i / PULL.w), 1, 1, c));
      }
      return;
    }
    const rim = Math.round(lerp(13, 3, open)), // how high its edge is
      half = lerp(9, 24, open),
      low = lerp(8.6, 23, open ** 1.6), // how far it touches the ground
      deep = lerp(1.6, 2.6, open),
      bow = x => deep * Math.min(0.85, Math.sqrt(Math.max(0, 1 - ((x - X) / half) ** 2)));
    if (inside) {
      shape(
        (x, y) => Math.abs(x - X) <= half && y >= y0 - rim - bow(x) - 0.4 && y <= y0 - rim + 4 && y <= y0,
        (x, y) => (dots(x - X, y - y0) ? C.b : C.d),
        C.k,
      );
      return;
    }
    shape(
      (x, y) => {
        const v = (y0 - y) / rim;
        return y <= y0 && y >= y0 - rim + bow(x) && Math.abs(x - X) <= lerp(low, half, clamp(v, 0, 1) ** 1.5);
      },
      (x, y) =>
        dots(x - X, y - y0) ? C.w : y > y0 - 2 || x > X + half * 0.6 ? C.c : x < X - half * 0.45 && y < y0 - 2 ? C.a : C.b,
      C.k,
    );
    /* its corners: one on each side hangs over the edge, and one in front */
    const drop = Math.min(rim, 8);
    for (const s of [-1, 1])
      shape(
        (x, y) => {
          const u = (x - X) * s - half + 2,
            v = y - (y0 - rim);
          return u >= -2 && v >= -1 && y <= y0 && u <= 6 && v <= drop && u + Math.abs(v - drop * 0.45) * (0.9 + open) <= 5.5;
        },
        (x, y) => (y > y0 - rim + drop * 0.6 ? C.c : s < 0 ? C.a : C.b),
        C.k,
      );
    if (rim > 4)
      shape(
        (x, y) => {
          const v = y - (y0 - rim + deep - 1);
          return v >= 0 && v <= rim * 0.62 && Math.abs(x - X) <= (rim * 0.62 - v) * 1.1 + 0.4;
        },
        (x, y) => (dots(x - X, y - y0) ? C.w : x < X ? C.a : C.b),
        C.d,
      );
  });
/* the string that ties it, by itself on the ground */
export const STRING = make(19, 4, r => {
  for (const [x, y, n] of [
    [0, 2, 8],
    [6, 1, 5],
    [9, 0, 4],
    [11, 1, 3],
    [8, 2, 10],
  ]) {
    r(x, y, n, 2, ROPE[2]);
    r(x, y, n, 1, ROPE[1]);
  }
});
/* the end of it that somebody can pull */
export const PULL = make(6, 4, r => {
  r(0, 0, 6, 4, ROPE[2]);
  r(1, 1, 4, 2, ROPE[1]);
  r(1, 1, 3, 1, ROPE[0]);
});
