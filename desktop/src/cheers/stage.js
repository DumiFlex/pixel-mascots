/* A picture as wide as the stream window, in the mascots' own large pixels. Every celebration is drawn on it anew for each
   moment, so it is the same however fast the computer is, and it can be looked at without a browser */
import { clamp } from '../../../player/rules.js';
import { FEET, HIGH, SPEED, WIDE, backdrop, moving } from '../../../player/backgrounds/index.js';
import { ease, lerp } from '../../../player/util.js';

export { clamp, ease, lerp };
/* how far t is on the way from a to b, 0 to 1 */
export const upTo = (a, b, t) => clamp((t - a) / (b - a), 0, 1);
export const out = t => 1 - (1 - t) ** 3;
export const bounce = t => {
  const n = 7.5625,
    [a, b] = t < 4 / 11 ? [0, 0] : t < 8 / 11 ? [6 / 11, 0.75] : t < 10 / 11 ? [9 / 11, 0.9375] : [21 / 22, 0.984375];
  return n * (t - a) ** 2 + b;
};
/* always the same number for the same i, 0 to 1 */
export const luck = i => {
  const x = Math.sin(i * 127.1 + 3.7) * 43758.5453;
  return x - Math.floor(x);
};

/* a colour as a number, the way a canvas keeps it: the last two letters are how much of it there is */
const inks = new Map();
export const ink = c => {
  if (typeof c === 'number') return c;
  let v = inks.get(c);
  if (v === undefined) {
    const h = c.length < 6 ? [...c.slice(1)].map(x => x + x).join('') : c.slice(1),
      at = i => parseInt(h.slice(i, i + 2) || 'ff', 16);
    inks.set(c, (v = ((at(6) << 24) | (at(4) << 16) | (at(2) << 8) | at(0)) >>> 0));
  }
  return v;
};
const part = (a, b, s, k) => ((a >>> s) & 255) * (1 - k) + ((b >>> s) & 255) * k;
export const mix = (a, b, k) => {
  a = ink(a);
  b = ink(b);
  return ((part(a, b, 24, k) << 24) | (part(a, b, 16, k) << 16) | (part(a, b, 8, k) << 8) | part(a, b, 0, k)) >>> 0;
};

export const PAPER = [
  ['#ff7fa6', '#c92e68'],
  ['#ffd257', '#d08a1e'],
  ['#6ee0d0', '#2f9c94'],
  ['#a98cff', '#6c46c9'],
  ['#8be87a', '#3f9c4a'],
  ['#ffffff', '#c9c0da'],
];
const STARS = [['#'], ['.#.', '###', '.#.'], ['..#..', '..#..', '##*##', '..#..', '..#..'], ['...#...', '...#...', '..#*#..', '##***##', '..#*#..', '...#...', '...#...']]; // prettier-ignore
const HEART = [
    '..ee.ee..',
    '.ehhefhe.',
    'ehwffffde',
    'ehffffdde',
    'effffffde',
    '.efffdde.',
    '..effde..',
    '...ede...',
    '....e....',
  ],
  LITTLE = ['.e.e.', 'ehefe', 'effde', '.ede.', '..e..'],
  LOVE = [
    { e: '#4a0a2a', h: '#ffb3cb', w: '#ffffff', f: '#ff5f8f', d: '#d6336c' },
    { e: '#4a1030', h: '#ffd9e0', w: '#ffffff', f: '#ff8fa8', d: '#e8527c' },
  ];

export class Stage {
  /* letters(text) gives [{ wide, w, top, rows: ['#..#'] }], see letters.js */
  constructor(w, h, letters) {
    Object.assign(this, { w, h, letters, px: new Uint32Array(w * h) });
  }
  clear() {
    this.px.fill(0);
  }
  /* ---- a place behind them ---- */
  /* one of the backgrounds, as large as the picture, with what moves in it. It is only put together again when something in it
     has moved. show(x, y): whether it is seen there, everywhere without it */
  place(scene, t, show) {
    const { w, h } = this,
      f = Math.floor(t * SPEED);
    if (this.kept?.scene !== scene) this.kept = { scene, px: new Uint32Array(w * h) };
    if (this.kept.f !== f) {
      const feet = Math.max(FEET, this.ground),
        look = {
          width: Math.max(w, WIDE),
          up: feet - FEET,
          down: Math.max(0, h - feet - (HIGH - FEET)),
          dark: true,
          ...this.look,
        },
        a = backdrop(scene, look),
        b = moving(scene, f, look),
        left = (a.w - w) >> 1,
        top = feet - this.ground,
        of = p => new Uint32Array(p.data.buffer, p.data.byteOffset, p.data.length >> 2),
        [below, over] = [of(a), of(b)];
      for (let y = 0; y < h; y++) {
        const at = (y + top) * a.w + left;
        this.kept.px.set(below.subarray(at, at + w), y * w);
        for (let x = 0; x < w; x++) {
          const c = over[at + x];
          if (c >>> 24) this.kept.px[y * w + x] = c >>> 24 > 250 ? c : mix(below[at + x], c | 0xff000000, (c >>> 24) / 255);
        }
      }
      this.kept.f = f;
    }
    const { px } = this.kept;
    if (!show) return void this.px.set(px);
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) if (show(x, y)) this.px[i] = px[i];
  }
  /* the row they stand on */
  get ground() {
    return this.h - (HIGH - FEET);
  }
  /* ---- shapes ---- */
  /* a small light that twinkles: q from 0 to 1 is all of its life */
  star(x, y, q, c = '#ffffff', most = 3) {
    if (q <= 0 || q >= 1) return;
    const r = STARS[Math.min(most, Math.round(Math.sin(q * Math.PI) * most))],
      n = r.length >> 1;
    r.forEach((l, j) =>
      [...l].forEach(
        (z, i) => z !== '.' && this.dot(Math.round(x) + i - n, Math.round(y) + j - n, ink(z === '*' ? '#ffffff' : c)),
      ),
    );
  }
  /* a round thing with light from the left above: colours from the lightest to the darkest, and its edge */
  ball(x, y, r, ramp, edge, wide = 1) {
    x = Math.round(x);
    y = Math.round(y);
    const rx = r * wide;
    for (let j = -Math.ceil(r); j <= r; j++)
      for (let i = -Math.ceil(rx); i <= rx; i++) {
        const d = Math.hypot(i / (rx + 0.4), j / (r + 0.4));
        if (d > 1) continue;
        if (
          edge &&
          Math.max(
            Math.hypot((Math.abs(i) + 1) / (rx + 0.4), j / (r + 0.4)),
            Math.hypot(i / (rx + 0.4), (Math.abs(j) + 1) / (r + 0.4)),
          ) > 1
        ) {
          this.dot(x + i, y + j, ink(edge));
          continue;
        }
        const v = Math.hypot(i / rx + 0.42, j / r + 0.48) / 1.55;
        this.dot(x + i, y + j, ink(ramp[clamp(Math.floor(v * ramp.length + (((i + j) & 1) - 0.5) * 0.45), 0, ramp.length - 1)]));
      }
  }
  dot(x, y, c, a = 1) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = y * this.w + x,
      over = (c >>> 24) * a;
    if (over >= 254.5) return void (this.px[i] = c);
    const under = this.px[i],
      had = under >>> 24,
      all = over + had * (1 - over / 255);
    if (all < 1) return;
    const k = over / all;
    this.px[i] =
      ((Math.round(all) << 24) | (part(under, c, 16, k) << 16) | (part(under, c, 8, k) << 8) | part(under, c, 0, k)) >>> 0;
  }
  rect(x, y, w, h, c, a = 1) {
    c = ink(c);
    const x0 = Math.max(0, Math.round(x)),
      y0 = Math.max(0, Math.round(y)),
      x1 = Math.min(this.w, Math.round(x) + Math.round(w)),
      y1 = Math.min(this.h, Math.round(y) + Math.round(h));
    if (x1 <= x0) return;
    const solid = a >= 1 && c >>> 24 === 255;
    for (let j = y0; j < y1; j++)
      if (solid) this.px.fill(c, j * this.w + x0, j * this.w + x1);
      else for (let i = x0; i < x1; i++) this.dot(i, j, c, a);
  }
  fill(c, a = 1) {
    this.rect(0, 0, this.w, this.h, c, a);
  }
  /* round, or an egg when wide isn't 1 */
  disc(x, y, r, c, a = 1, wide = 1) {
    x = Math.round(x);
    y = Math.round(y);
    for (let j = -Math.floor(r); j <= r; j++) {
      const half = Math.round(Math.sqrt(r * r + r * 0.6 - j * j) * wide);
      if (half >= 0) this.rect(x - half, y + j, half * 2 + 1, 1, c, a);
    }
  }
  line(x0, y0, x1, y1, thick, c) {
    const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0)));
    for (let i = 0; i <= n; i++) this.rect(lerp(x0, x1, i / n) - thick / 2, lerp(y0, y1, i / n) - thick / 2, thick, thick, c);
  }
  heart(x, y, kind = 0, big = 1) {
    const l = big ? HEART : LITTLE,
      n = l.length >> 1;
    l.forEach((r, j) =>
      [...r].forEach((q, i) => q !== '.' && this.dot(Math.round(x) + i - n, Math.round(y) + j - n, ink(LOVE[kind][q]))),
    );
  }
  /* paper bits shot up from x, y; t: how long ago */
  confetti(t, x, y, n, seed = 0, force = 1) {
    if (t < 0 || t > 5) return;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI * (0.1 + 0.8 * luck(i + seed)),
        v = (90 + 190 * luck(i + seed + 50)) * force * (1 - Math.exp(-t * 1.8));
      this.rect(
        x + (Math.cos(a) * v) / 1.2,
        y + (Math.sin(a) * v) / 1.1 + 46 * t * t,
        Math.abs(Math.sin(t * 8 + i)) * 2 + 1,
        2 + (i % 2),
        PAPER[(i + seed) % PAPER.length][Math.sin(t * 8 + i) > 0 ? 0 : 1],
      );
    }
  }
  /* ---- drawings of the packs ---- */
  put(px, w, h, x, y, s = 1, flip = false) {
    x = Math.round(x);
    y = Math.round(y);
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        const c = px[j * w + (flip ? w - 1 - i : i)];
        if (!c) continue;
        if (s === 1) this.dot(x + i, y + j, ink(c));
        else this.rect(x + i * s, y + j * s, s, s, c);
      }
  }
  /* a mascot with its feet at x, y. who: { pack, dress }. what: one of its animations, or one of the states every pack has.
     dir 1 looks to the right. turn: in radians, about its middle. hold: stops with the last picture */
  pet({ pack, dress }, what, t, x, y, { s = 1, dir = -1, turn = 0, rate = 1, hold = false } = {}) {
    const id = pack.anims[what] ? what : (pack.states[what] || pack.states.idle)[0],
      n = pack.total(id),
      at = Math.max(0, Math.floor(t * pack.fps(id) * rate)),
      flat = pack.turn === 'flip',
      flip = flat && dir * pack.faces < 0, // letters in the drawing turn round with it
      px = pack.draw(id, hold ? Math.min(n - 1, at) : at % n, flat ? { ...dress, flip } : { ...dress, dir }),
      { W, H, feet, body } = pack;
    if (!turn) return this.put(px, W, H, x - (flip ? W - feet.x : feet.x) * s, y - feet.y * s, s, flip);
    const cy = feet.y - body.h / 2,
      r = Math.ceil(Math.hypot(W, H) * 0.6 * s),
      co = Math.cos(turn),
      si = Math.sin(turn);
    x = Math.round(x);
    y = Math.round(y);
    for (let j = -r; j <= r; j++)
      for (let i = -r; i <= r; i++) {
        const u = (i * co + j * si) / s,
          a = Math.round(feet.x + (flip ? -u : u)),
          b = Math.round(cy + (j * co - i * si) / s);
        if (a < 0 || b < 0 || a >= W || b >= H) continue;
        const c = px[b * W + a];
        if (c) this.dot(x + i, y + j, ink(c));
      }
  }
  /* one of a pack's little ones */
  kid(pack, look, state, t, x, y, { dir = -1, s = 1 } = {}) {
    const l = pack.little,
      p = l.draw(look, state, Math.floor(t * l.fps), { dir, like: {} });
    this.put(p.px, p.w, p.h, x - (p.flip ? p.w - l.feet.x : l.feet.x) * s, y - l.feet.y * s, s, !!p.flip);
  }
  /* ---- letters ---- */
  wide(text, k = 1) {
    return this.letters(text).reduce((n, g) => n + g.wide, 0) * k;
  }
  /* as large as it can be: no wider than `most` and no higher than `high` */
  fits(text, most, high, top = 12) {
    return clamp(Math.min(Math.floor(most / Math.max(1, this.wide(text))), Math.floor(high / 10)), 1, top);
  }
  /* where each letter is: [{ g, x, wide }], x being its left edge */
  spread(text, x, k) {
    const l = this.letters(text);
    let at = Math.round(x - (l.reduce((n, g) => n + g.wide, 0) * k) / 2);
    return l.map(g => {
      const r = { g, x: at, wide: g.wide * k };
      at += g.wide * k;
      return r;
    });
  }
  /* one letter; y is the top of a capital one. c: a colour, or (row) => a colour */
  glyph(g, x, y, k, c, edge, thick = 0) {
    const cells = fn =>
      g.rows.forEach((r, j) => {
        for (let i = 0; i < r.length; i++) if (r[i] === '#') fn(x + i * k, y + (j + g.top) * k, j + g.top);
      });
    if (edge && thick) cells((a, b) => this.rect(a - thick, b - thick, k + 2 * thick, k + 2 * thick, edge));
    cells((a, b, j) => this.rect(a, b, k, k, typeof c === 'function' ? c(j) : c));
  }
  /* a line of letters about x. at(i) moves one of them: [x, y], or nothing to leave it out */
  text(text, x, y, { k = 1, c = '#ffffff', edge, thick = k > 2 ? 3 : k, at } = {}) {
    const l = this.spread(text, x, k)
      .map((r, i) => ({ ...r, by: at ? at(i, r) : [0, 0] }))
      .filter(r => r.by);
    y = Math.round(y);
    if (edge) for (const { g, x: a, by } of l) this.glyph(g, a + Math.round(by[0]), y + Math.round(by[1]), k, edge, edge, thick);
    for (const { g, x: a, by } of l) this.glyph(g, a + Math.round(by[0]), y + Math.round(by[1]), k, c);
  }
}
