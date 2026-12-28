/* Brushes for the backgrounds: one whole pixel at a time, in the manner of the mascots.
   Everything is placed as if the picture were WIDE pixels across. When it is wider, L is below 0 and R beyond WIDE, and
   what goes from edge to edge runs from L to R. In the same way a taller one begins at T, above 0, and ends at B. */
export const WIDE = 194,
  HIGH = 104,
  FEET = 97; // where a mascot stands
export let L = 0,
  R = WIDE,
  T = 0,
  B = HIGH;
const INK = '#17131c',
  rgb = new Map(),
  parse = c => {
    let v = rgb.get(c);
    if (!v) rgb.set(c, (v = [1, 3, 5, 7].map(i => (i < c.length ? parseInt(c.slice(i, i + 2), 16) : 255))));
    return v;
  };
export { INK };
export function sheet(more = 0, up = 0, down = 0) {
  L = -more;
  R = WIDE + more;
  T = -up;
  B = HIGH + down;
  const p = new Picture(WIDE + more * 2, B - T);
  p.ox = more;
  p.oy = up;
  return p;
}
export const hash = n => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};
export const mix = (a, b, t) => {
  const p = parse(a),
    q = parse(b);
  return (
    '#' +
    [0, 1, 2]
      .map(i =>
        Math.round(p[i] + (q[i] - p[i]) * t)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
};
/* a colour as four steps: in the dark, itself, in the light, where it shines */
export const tones = c => [mix(c, '#1a1030', 0.42), c, mix(c, '#fff0cf', 0.28), mix(c, '#fff6e0', 0.58)];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
/* v in even steps. Only close to the next one do they mix, in a pattern */
const step = (v, x, y, n) => Math.floor(v * n + 0.5 + (BAYER[(y % 4) * 4 + (x % 4)] / 16 - 0.5) * 0.45) / n;

export class Picture {
  constructor(w, h) {
    this.w = w = Math.ceil(w);
    this.h = h = Math.ceil(h);
    this.ox = this.oy = 0;
    this.only = null; // where drawing is allowed at all, see within
    this.data = new Uint8ClampedArray(w * h * 4);
    this.box = [w, h, -1, -1]; // what has been drawn on
  }
  /* colours are #rrggbb, or #rrggbbaa to let through what is behind */
  put(x, y, c) {
    x = Math.round(x) + this.ox;
    y = Math.round(y) + this.oy;
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    if (this.only && !this.only((y * this.w + x) * 4)) return;
    const e = this.box;
    if (x < e[0]) e[0] = x;
    if (y < e[1]) e[1] = y;
    if (x > e[2]) e[2] = x;
    if (y > e[3]) e[3] = y;
    const [r, g, b, a] = parse(c),
      i = (y * this.w + x) * 4,
      d = this.data;
    if (a === 255 || !d[i + 3]) d.set([r, g, b, a], i);
    else {
      const t = a / 255;
      d[i] += (r - d[i]) * t;
      d[i + 1] += (g - d[i + 1]) * t;
      d[i + 2] += (b - d[i + 2]) * t;
      d[i + 3] = Math.max(d[i + 3], a);
    }
  }
  rect(x, y, w, h, c) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.put(Math.round(x) + i, Math.round(y) + j, c);
  }
  ell(cx, cy, rx, ry, c) {
    for (let y = Math.ceil(cy - ry); y <= cy + ry; y++)
      for (let x = Math.ceil(cx - rx); x <= cx + rx; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) this.put(x, y, c);
  }
  line(pts, c) {
    for (let i = 1; i < pts.length; i++) {
      const [x, y] = pts[i - 1],
        [u, v] = pts[i],
        n = Math.max(Math.abs(u - x), Math.abs(v - y), 1);
      for (let k = 0; k <= n; k++) this.put(x + ((u - x) * k) / n, y + ((v - y) * k) / n, c);
    }
  }
  poly(pts, c) {
    const ys = pts.map(p => p[1]);
    for (let y = Math.min(...ys); y <= Math.max(...ys); y++) {
      const cut = [];
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const [a, b] = pts[i],
          [d, e] = pts[j];
        if (b > y !== e > y) cut.push(a + ((y - b) * (d - a)) / (e - b));
      }
      cut.sort((p, q) => p - q);
      for (let i = 0; i + 1 < cut.length; i += 2) for (let x = Math.ceil(cut[i]); x <= cut[i + 1]; x++) this.put(x, y, c);
    }
    this.line([...pts, pts[0]], c);
  }
  /* rows of letters, a colour for each */
  art(x, y, rows, pal) {
    rows.forEach((r, j) => [...r].forEach((k, i) => pal[k] && this.put(x + i, y + j, pal[k])));
  }
  /* what fn draws gets a line of ink round it, like the mascots have */
  part(fn, ink = INK) {
    const t = new Picture(this.w, this.h),
      { w, h, ox, oy } = this;
    t.ox = ox;
    t.oy = oy;
    fn(t);
    this.ox = this.oy = 0;
    const on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && t.data[(y * w + x) * 4 + 3];
    const [x0, y0, x1, y1] = t.box;
    for (let y = Math.max(0, y0 - 1); y <= Math.min(h - 1, y1 + 1); y++)
      for (let x = Math.max(0, x0 - 1); x <= Math.min(w - 1, x1 + 1); x++) {
        const i = (y * w + x) * 4;
        if (t.data[i + 3]) this.data.set(t.data.subarray(i, i + 4), i);
        else if (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1)) this.put(x, y, ink);
      }
    this.ox = ox;
    this.oy = oy;
  }
  /* a solid block, light from the upper left */
  block(x, y, w, h, c, ink) {
    const [a, b, d, e] = tones(c);
    this.part(t => {
      t.rect(x, y, w, h, b);
      t.rect(x, y, w, 1, e);
      t.rect(x, y + 1, 1, h - 1, d);
      t.rect(x + w - 1, y + 1, 1, h - 1, a);
      t.rect(x, y + h - 1, w, 1, a);
    }, ink);
  }
  /* the same in wood, with its grain; planks: how high each one is */
  wood(x, y, w, h, c, planks = 0) {
    this.block(x, y, w, h, c);
    const [a, , d] = tones(c);
    for (let j = 1; j < h - 1; j++) {
      if (planks && j % planks === 0) this.rect(x, y + j, w, 1, a);
      else if (hash(x * 3 + y + j * 7) > 0.45) {
        const at = hash(x + j * 13 + y) * w,
          long = 2 + hash(x + j * 5) * w * 0.35;
        for (let i = 0; i < long; i++)
          if (at + i > 1 && at + i < w - 2) this.put(x + at + i, y + j, j % 2 ? mix(c, a, 0.4) : mix(c, d, 0.5));
      }
    }
  }
  /* light falls off in even steps, with a pattern between them, so it stays pixel art */
  glow(cx, cy, rx, ry, c, strong = 0.5, steps = 5) {
    cx += this.ox;
    cy += this.oy;
    const [r, g, b] = parse(c),
      d = this.data;
    for (let y = Math.max(0, Math.ceil(cy - ry)); y <= Math.min(this.h - 1, cy + ry); y++)
      for (let x = Math.max(0, Math.ceil(cx - rx)); x <= Math.min(this.w - 1, cx + rx); x++) {
        const far = Math.hypot((x - cx) / rx, (y - cy) / ry),
          i = (y * this.w + x) * 4;
        if (far >= 1 || !d[i + 3]) continue;
        /* outlines stay dark, or they would turn to fog */
        const t = step(1 - far, x, y, steps) * strong * Math.min(1, Math.max(0, (d[i] + d[i + 1] + d[i + 2] - 84) / 90));
        d[i] += (255 - (255 - d[i]) * (1 - r / 255) - d[i]) * t;
        d[i + 1] += (255 - (255 - d[i + 1]) * (1 - g / 255) - d[i + 1]) * t;
        d[i + 2] += (255 - (255 - d[i + 2]) * (1 - b / 255) - d[i + 2]) * t;
      }
  }
  /* darker towards an edge, in the same steps. at: how dark (0 to 1) it is at a point */
  shade(at, c = '#160c22') {
    const [r, g, b] = parse(c),
      d = this.data;
    for (let y = 0; y < this.h; y++)
      for (let x = 0; x < this.w; x++) {
        const i = (y * this.w + x) * 4,
          t = step(at(x, y - this.oy), x, y, 8);
        if (t <= 0 || !d[i + 3]) continue;
        d[i] += (r - d[i]) * t;
        d[i + 1] += (g - d[i + 1]) * t;
        d[i + 2] += (b - d[i + 2]) * t;
      }
  }
  /* another picture on this one */
  paste(p, x, y) {
    for (let j = 0; j < p.h; j++)
      for (let i = 0; i < p.w; i++) {
        const k = (j * p.w + i) * 4;
        if (p.data[k + 3] && x + i >= 0 && x + i < this.w && y + j >= 0 && y + j < this.h)
          this.data.set(p.data.subarray(k, k + 4), ((y + j) * this.w + x + i) * 4);
      }
  }
  onto(canvas) {
    canvas.width = this.w;
    canvas.height = this.h;
    canvas.getContext('2d').putImageData(new ImageData(this.data, this.w, this.h), 0, 0);
    return canvas;
  }
}

export const th = (x, y) => (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
/* sky: even bands, mixed only where they meet. In a higher picture they are wider */
export function sky(p, cols, to, from = T * 0.7) {
  const n = cols.length;
  for (let y = T; y < to; y++) {
    const v = ((y - from) / (to - from)) * n - 0.5;
    for (let x = L; x < R; x++) p.put(x, y, cols[Math.max(0, Math.min(n - 1, Math.floor(v + 0.5 + (th(x, y) - 0.5) * 0.5)))]);
  }
}
/* smooth noise in one direction, for hills and rock */
export const bump = (x, seed, long) => {
  const i = Math.floor(x / long),
    f = x / long - i,
    s = f * f * (3 - 2 * f);
  return hash(i + seed * 57.3) * (1 - s) + hash(i + 1 + seed * 57.3) * s;
};
export const rough = (x, seed, long) =>
  bump(x, seed, long) * 0.6 + bump(x, seed + 3, long / 2.3) * 0.28 + bump(x, seed + 7, long / 5) * 0.12;
/* smooth noise in both directions, for land and clouds seen from far away */
export const field = (x, y, seed, long) => {
  const i = Math.floor(y / long),
    f = y / long - i,
    s = f * f * (3 - 2 * f);
  return bump(x, seed + i * 7.7, long) * (1 - s) + bump(x, seed + (i + 1) * 7.7, long) * s;
};
export const disc = (p, x, y, r, c) => p.ell(x, y, r + 0.3, r + 0.3, c);
export function stars(p, n, top, cols, seed = 1) {
  n = across(n);
  /* as many again for each piece of sky above */
  for (let i = 0; i < n * (1 - T / top); i++) {
    const x = along(hash(i * 3 + seed)),
      y = i < n ? hash(i * 7 + seed + 2) * top : T + hash(i * 7 + seed + 2) * (3 - T),
      k = hash(i * 5 + seed + 4);
    p.put(x, y, cols[k > 0.75 ? 0 : k > 0.35 ? 1 : 2]);
    if (k > 0.95)
      for (const [a, b] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ])
        p.put(x + a, y + b, cols[1]);
  }
}
/* a heap of round puffs: each has its light above and its shadow below, and the whole heap gets darker further down.
   cols: shine, light, middle, shade; low: where it is cut off flat; lx: how much the light comes from the side */
export function puff(p, blobs, cols, low, lx = 0.35) {
  const own = new Map(),
    top = new Map();
  let deep = 6;
  blobs.forEach(([x, y, r]) => {
    deep = Math.max(deep, r * 2.1);
    for (let j = -Math.ceil(r); j <= r; j++)
      for (let i = -Math.ceil(r); i <= r; i++) {
        if (i * i + j * j > r * r + r * 0.5 || y + j >= low) continue;
        const X = Math.round(x + i),
          Y = Math.round(y + j);
        own.set(X + ',' + Y, [i / r, j / r]);
        if (!(top.get(X) <= Y)) top.set(X, Y);
      }
  });
  for (const [k, [i, j]] of own) {
    const [x, y] = k.split(',').map(Number),
      v = i * lx - j * 0.62 + 0.42 - ((y - top.get(x)) / deep) * 0.9 + (th(x, y) - 0.5) * 0.14;
    p.put(x, y, v > 0.82 ? cols[0] : v > 0.26 ? cols[1] : v > -0.34 ? cols[2] : cols[3]);
  }
}
/* a cloud that has piled up: broad below, with smaller and smaller heaps on it. w and h: how big it is; base: its flat foot */
export function cumulus(p, x, base, w, h, cols, seed = 1) {
  const l = [],
    rows = Math.max(2, Math.round(h / 7));
  for (let k = 0; k < rows; k++) {
    const u = k / rows,
      half = (w / 2) * (1 - u) ** 0.75,
      r = Math.max(2.6, (h / rows) * (1.25 - u * 0.35)),
      n = Math.max(1, Math.round((half * 2) / (r * 1.25)));
    for (let i = 0; i < n; i++)
      l.push([
        x +
          (n < 2 ? 0 : ((i / (n - 1)) * 2 - 1) * (half - r * 0.7)) +
          (hash(i * 5 + k * 11 + seed) - 0.5) * r +
          (hash(seed + 3) - 0.5) * u * w * 0.3,
        base - u * h - r * 0.3 - hash(i + k * 7 + seed) * r * 0.5,
        r * (0.75 + hash(i * 3 + k + seed * 2) * 0.5),
      ]);
  }
  puff(p, l.reverse(), cols, base);
}
/* more clouds, for as much sky as there is above */
export function high(p, cols) {
  for (let j = -8, k = 0; j > T + 4; j -= 24, k++)
    for (let i = -1; i < (R - L) / 100; i++) {
      if (hash(k * 11 + i * 5 + 3) > 0.62) continue;
      const x = L + 40 + i * 100 + hash(k * 7 + i) * 70,
        y = Math.max(T + 10, j - hash(k * 3 + i * 9) * 14),
        r = 3.2 + hash(k * 5 + i * 3 + 2) * 2.6;
      puff(
        p,
        [
          [x, y, r],
          [x + r * 1.5, y - r * 0.6, r * 1.3],
          [x + r * 3.2, y - r * 0.1, r * 1.05],
          [x + r * 4.4, y + r * 0.4, r * 0.7],
          [x - r * 1.2, y + r * 0.5, r * 0.6],
        ],
        cols,
        y + r * 0.9,
      );
    }
}
/* the leaves of a tree: heaps of them, the lower ones in front, each with its light above and its own shadow below. x and y are
   the middle, r half the width; flat: how high it is against that */
export function crown(p, x, y, r, c, seed = 1, flat = 0.72) {
  const [a, b, d, e] = tones(c),
    deep = mix(a, INK, 0.25),
    rows = r < 7 ? 2 : r < 15 ? 3 : 4,
    heaps = [];
  for (let k = 0; k < rows; k++) {
    const v = rows < 2 ? 0 : k / (rows - 1),
      n = Math.max(1, Math.round(rows * (0.6 + Math.sin((0.2 + v * 0.55) * Math.PI) * 0.75))),
      half = r * (0.2 + Math.sin((0.1 + v * 0.52) * Math.PI) * 0.54);
    for (let i = 0; i < n; i++) {
      const u = n < 2 ? 0 : (i / (n - 1)) * 2 - 1;
      heaps.push([
        x + u * half + (hash(k * 7 + i + seed) - 0.5) * r * 0.16,
        y + (v * 1.25 - 0.66) * r * flat + Math.abs(u) * r * 0.12 + (hash(k * 3 + i * 5 + seed) - 0.5) * r * 0.12,
        (r / (rows + 0.35)) * (0.95 + hash(i * 3 + k + seed) * 0.35) * (r < 7 ? 1.35 : 1.12),
      ]);
    }
  }
  const own = new Map();
  heaps.sort((m, n) => m[1] - n[1]);
  for (const [hx, hy, hr] of heaps)
    for (let j = -Math.ceil(hr); j <= hr; j++)
      for (let i = -Math.ceil(hr); i <= hr; i++) {
        const X = Math.round(hx + i),
          Y = Math.round(hy + j),
          far = Math.hypot(i, j) / hr + (hash(X * 3.7 + Y * 9.1) - 0.5) * 0.2; // leaves stick out here and there
        if (far <= 1) own.set(X * 4096 + Y, [i / hr, j / hr]);
      }
  for (const [k, [i, j]] of own) {
    const Y = ((k % 4096) + 4096) % 4096 > 2048 ? (((k % 4096) + 4096) % 4096) - 4096 : ((k % 4096) + 4096) % 4096,
      X = Math.round((k - Y) / 4096),
      whole = ((X - x) / r) * 0.3 - ((Y - y) / (r * flat + 1)) * 0.5,
      v = i * 0.4 - j * 0.62 + whole + (hash(X * 1.3 + Y * 5.7) - 0.5) * 0.34;
    p.put(X, Y, v > 0.86 ? mix(d, e, 0.55) : v > 0.34 ? d : v > -0.22 ? b : v > -0.72 ? a : deep);
  }
}
/* a whole tree: a trunk that grows wider at its foot, two boughs, and its leaves on top. h: from the ground to the top */
export function tree(p, x, y, h, r, c, { bark = '#6e4a3a', seed = 1, flat = 0.72, ink } = {}) {
  const [a, b, d] = tones(bark),
    w = Math.max(1.4, r * 0.13),
    m = y - h + r * flat;
  p.part(t => {
    for (let j = 0; j < h - r * flat * 0.9; j++) {
      const half = w * (0.8 + Math.max(0, 1 - j / (r * 0.4)) ** 2 * 0.9),
        q = x + Math.sin(j / 9 + seed) * w * 0.4;
      for (let i = -half; i <= half; i++) t.put(q + i, y - 1 - j, i > half * 0.4 ? d : i < -half * 0.3 ? a : b);
    }
    for (const s of [-1, 1])
      for (let k = 0; k < r * 0.62; k++) t.rect(x + s * k * 0.9, m + r * flat * 0.72 - k * 0.7, 2, 1, s < 0 ? a : b);
  }, ink);
  p.part(t => crown(t, x, m, r, c, seed, flat), ink);
}
/* which stone of a wall or a pavement a point lies in: [how far to its edge, a number of its own, where in it: x, y]. w and h: how
   big they are, about; every second column is half a stone lower */
export function cell(x, y, w, h, seed = 0, loose = 0.5) {
  let best = [9e9, 0, 0, 0],
    next = 9e9;
  const c0 = Math.floor(x / w),
    r0 = Math.floor(y / h);
  for (let c = c0 - 1; c < c0 + 3; c++)
    for (let r = r0 - 1; r < r0 + 3; r++) {
      const id = c * 7.3 + r * 13.1 + seed,
        dx = x - (c + (hash(id) - 0.5) * loose) * w,
        dy = y - (r + mod(c, 2) / 2 + (hash(id + 0.7) - 0.5) * loose) * h,
        d = Math.hypot(dx, (dy * w) / h);
      if (d < best[0]) [next, best] = [best[0], [d, id, dx, dy]];
      else if (d < next) next = d;
    }
  return [next - best[0], hash(best[1] + 3.3), best[2], best[3]];
}
/* a face of rock: stones of many sizes, light on top and to the left of each, dark where they meet */
export function rock(p, x, y, c, seed = 1, w = 15, h = 10) {
  const [edge, own, dx, dy] = cell(x + (rough(y, seed, 9) - 0.5) * 5, y + (rough(x, seed + 2, 11) - 0.5) * 5, w, h, seed, 0.8),
    [a, b, d] = tones(c),
    v = -dy / h - (dx / w) * 0.5 + (own - 0.5) * 0.5;
  p.put(
    x,
    y,
    edge < 1.3 ? mix(a, INK, 0.45) : edge < 3.2 && v > 0.2 ? d : v > 0.34 ? mix(b, d, 0.5) : v > -0.3 ? b : mix(a, b, 0.45),
  );
}
export const shadow = (p, x, y, w) => {
  p.rect(x - w / 2, y, w, 1, '#17131c70');
  p.rect(x - w / 2 + 2, y + 1, w - 4, 1, '#17131c40');
};
/* a boulder */
export function stone(p, x, y, w, h, c) {
  const [a, b, d, e] = tones(c);
  p.part(t => {
    for (let j = 0; j < h; j++) {
      const u = 1 - j / h,
        half = (w / 2) * Math.min(1, Math.sqrt(1 - u * u * 0.92) + 0.06);
      for (let i = -half; i <= half; i++) {
        const v = (i / half) * 0.6 - u * 0.9 + (hash(i * 3.1 + j * 7 + x) - 0.5) * 0.22;
        t.put(x + i, y - h + j, v < -0.72 ? e : v < -0.3 ? d : v < 0.32 ? b : a);
      }
    }
  });
}

/* n of something in WIDE pixels are that many in a wider picture; and where one of them is, v from 0 to 1 */
export const across = n => Math.round((n * (R - L)) / WIDE);
export const along = v => L + v * (R - L);
export const full = (p, y, h, c) => p.rect(L, y, R - L, h, c);

/* the remainder, also left of 0 */
export const mod = (x, n) => ((x % n) + n) % n;

/* what fn draws on p shows only where the picture below has colours that the rule takes: light on water stays off the boat */
export function within(p, below, rule, fn) {
  const d = below.data;
  p.only = i => rule(d[i], d[i + 1], d[i + 2]);
  fn();
  p.only = null;
}
