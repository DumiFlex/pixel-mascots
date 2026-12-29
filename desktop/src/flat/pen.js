/* A canvas for places that have none: Claude's drawings, OpenCode and the terminals. It can do what the book of moments and the
   player ask for and no more: rectangles, pictures, words in two fonts (letters.js), one box to stay inside of, and see-through.
   A picture is { width, height, px }, a number for each pixel as in ImageData. The pages of those places (page.js) have it */

export const ONE = [1, 0, 0, 1, 0, 0];
export const times = (p, q) => [
  p[0] * q[0] + p[2] * q[1],
  p[1] * q[0] + p[3] * q[1],
  p[0] * q[2] + p[2] * q[3],
  p[1] * q[2] + p[3] * q[3],
  p[0] * q[4] + p[2] * q[5] + p[4],
  p[1] * q[4] + p[3] * q[5] + p[5],
];
const back = ([a, b, c, d, e, f]) => {
  const n = a * d - b * c;
  return n ? [d / n, -b / n, -c / n, a / n, (c * f - d * e) / n, (b * e - a * f) / n] : null;
};

/* ---- colours ---- */
const inks = new Map();
/* #rgb to #rrggbbaa and rgb(), rgba() as the number a pixel is kept as */
export const ink = c => {
  let v = inks.get(c);
  if (v !== undefined) return v;
  let l;
  if (c[0] === '#') {
    const h = c.length < 6 ? '#' + [...c.slice(1)].map(x => x + x).join('') : c;
    l = [1, 3, 5, 7].map(i => parseInt(h.slice(i, i + 2) || 'ff', 16));
  } else {
    const n = (c.match(/[\d.]+%?/g) || []).map((x, i) => (x.endsWith('%') ? parseFloat(x) * (i < 3 ? 2.55 : 0.01) : +x));
    l = n.length < 3 ? [0, 0, 0, c === 'transparent' ? 0 : 255] : [...n.slice(0, 3), (n[3] ?? 1) * 255];
  }
  const [r, g, b, a] = l.map(x => Math.max(0, Math.min(255, Math.round(x))));
  v = ((a << 24) | (b << 16) | (g << 8) | r) >>> 0;
  if (inks.size > 4000) inks.clear();
  inks.set(c, v);
  return v;
};
/* a over b */
export const over = (a, b) => {
  const k = (a >>> 24) / 255;
  if (k === 1 || !b) return a;
  if (!k) return b;
  const kb = ((b >>> 24) / 255) * (1 - k),
    o = k + kb,
    ch = s => Math.round((((a >>> s) & 255) * k + ((b >>> s) & 255) * kb) / o) << s;
  return ((Math.round(o * 255) << 24) | ch(16) | ch(8) | ch(0)) >>> 0;
};
const faint = (v, k) => (k >= 1 ? v : ((Math.round((v >>> 24) * k) << 24) | (v & 0xffffff)) >>> 0);

/* ---- letters ---- */
/* they are large and only the book needs them, so it brings them along (book.js). Before that a word is empty room */
const NONE = { em: 1, letters: { '?': [0.6, ''] } };
export const fonts = { pixel: NONE, small: NONE };
const outlines = new Map();
/* the lines round a letter, in EM units: [[x0, y0, x1, y1]] */
function outline(font, ch) {
  const key = font.em + ch;
  let l = outlines.get(key);
  if (l) return l;
  l = [];
  let at = [0, 0],
    from = at;
  const to = p => {
    if (p[1] !== at[1]) l.push([...at, ...p]);
    at = p;
  };
  for (const [, how, rest] of (font.letters[ch]?.[1] || '').matchAll(/([mlq])([^mlq]*)/g)) {
    const n = (rest.match(/-?\d+/g) || []).map(Number),
      a = [at[0] + n[0], at[1] + n[1]];
    if (how === 'm') {
      to(from); // the one before is closed
      at = from = a;
    } else if (how === 'l') to(a);
    else {
      const b = [a[0] + n[2], a[1] + n[3]],
        s = at,
        steps = 6;
      for (let i = 1; i <= steps; i++) {
        const t = i / steps,
          u = 1 - t;
        to([0, 1].map(j => u * u * s[j] + 2 * u * t * a[j] + t * t * b[j]));
      }
      at = b;
    }
  }
  to(from);
  outlines.set(key, l);
  return l;
}
/* How much of each pixel a letter covers, 0 to 255. Every line puts down what is to the right of it, and then it is added up */
const stamps = new Map();
function stamp(font, ch, size, fx, fy, fat) {
  const key = [font.em, ch, size.toFixed(2), fx, fy, fat].join();
  let s = stamps.get(key);
  if (s) return s;
  const k = size / font.em,
    l = outline(font, ch).map(([a, b, c, d]) => [a * k + fx, b * k + fy, c * k + fx, d * k + fy]);
  if (!l.length) s = { x: 0, y: 0, w: 0, h: 0, a: [] };
  else {
    const r = Math.ceil(fat),
      x = Math.floor(Math.min(...l.flatMap(q => [q[0], q[2]]))) - r,
      y = Math.floor(Math.min(...l.flatMap(q => [q[1], q[3]]))) - r,
      w = Math.ceil(Math.max(...l.flatMap(q => [q[0], q[2]]))) + r + 2 - x,
      h = Math.ceil(Math.max(...l.flatMap(q => [q[1], q[3]]))) + r + 1 - y,
      sum = new Float32Array(w * h + 1);
    for (let [x0, y0, x1, y1] of l) {
      const way = y0 < y1 ? 1 : -1;
      if (way < 0) [x0, y0, x1, y1] = [x1, y1, x0, y0];
      const slope = (x1 - x0) / (y1 - y0);
      for (let j = Math.floor(y0); j < y1; j++) {
        const top = Math.max(y0, j),
          low = Math.min(y1, j + 1),
          high = (low - top) * way;
        if (!high) continue;
        const p = x0 + (top - y0) * slope,
          q = x0 + (low - y0) * slope,
          [a, b] = p < q ? [p, q] : [q, p],
          row = (j - y) * w - x,
          first = Math.floor(a),
          last = Math.ceil(b);
        if (last <= first + 1) {
          const mid = (a + b) / 2 - first;
          sum[row + first] += high * (1 - mid);
          sum[row + first + 1] += high * mid;
        } else {
          const s = 1 / (b - a),
            left = a - first,
            end = b - last + 1,
            one = 0.5 * s * (1 - left) ** 2,
            most = 0.5 * s * end ** 2;
          sum[row + first] += high * one;
          if (last === first + 2) sum[row + first + 1] += high * (1 - one - most);
          else {
            const two = s * (1.5 - left);
            sum[row + first + 1] += high * (two - one);
            for (let i = first + 2; i < last - 1; i++) sum[row + i] += high * s;
            sum[row + last - 1] += high * (1 - two - (last - first - 3) * s - most);
          }
          sum[row + last] += high * most;
        }
      }
    }
    let a = new Uint8Array(w * h);
    for (let j = 0; j < h; j++) {
      let n = 0;
      for (let i = 0; i < w; i++) {
        n += sum[j * w + i];
        a[j * w + i] = Math.min(255, Math.round(Math.abs(n) * 255));
      }
    }
    if (fat) {
      const b = new Uint8Array(w * h);
      for (let j = 0; j < h; j++)
        for (let i = 0; i < w; i++) {
          const v = a[j * w + i];
          if (!v) continue;
          for (let q = Math.max(0, j - r); q <= Math.min(h - 1, j + r); q++)
            for (let p = Math.max(0, i - r); p <= Math.min(w - 1, i + r); p++) {
              const far = fat + 0.5 - Math.hypot(p - i, q - j),
                o = v * Math.max(0, Math.min(1, far));
              if (o > b[q * w + p]) b[q * w + p] = o;
            }
        }
      a = b;
    }
    s = { x, y, w, h, a };
  }
  if (stamps.size > 6000) stamps.clear();
  stamps.set(key, s);
  return s;
}
const known = (font, ch) => (font.letters[ch] ? ch : '?');

const FRESH = {
  m: ONE,
  box: null,
  globalAlpha: 1,
  globalCompositeOperation: 'source-over',
  fillStyle: '#000000',
  strokeStyle: '#000000',
  lineWidth: 1,
  font: '10px',
  textAlign: 'left',
  textBaseline: 'alphabetic',
  imageSmoothingEnabled: true,
};
export class Pen {
  constructor(canvas) {
    this.canvas = canvas;
    this.fresh();
  }
  /* a canvas that gets another size forgets all of it */
  fresh() {
    Object.assign(this, FRESH, { stack: [] });
  }
  save() {
    this.stack.push(Object.fromEntries(Object.keys(FRESH).map(k => [k, this[k]])));
  }
  restore() {
    if (this.stack.length) Object.assign(this, this.stack.pop());
  }
  translate(x, y) {
    this.m = times(this.m, [1, 0, 0, 1, x, y]);
  }
  scale(x, y) {
    this.m = times(this.m, [x, 0, 0, y, 0, 0]);
  }
  setTransform(...m) {
    this.m = m;
  }
  beginPath() {
    this.path = null;
  }
  rect(...r) {
    this.path = r;
  }
  /* only an upright box, and the smaller one of two */
  clip() {
    const b = this.room(...this.path),
      o = this.box;
    this.box = o ? [Math.max(b[0], o[0]), Math.max(b[1], o[1]), Math.min(b[2], o[2]), Math.min(b[3], o[3])] : b;
  }
  /* where a box is on the canvas, in whole pixels: [left, top, right, bottom] */
  room(x, y, w, h) {
    const { m } = this;
    if (!m[1] && !m[2] && m[0] > 0 && m[3] > 0)
      return [
        Math.round(m[0] * x + m[4] - 1e-6),
        Math.round(m[3] * y + m[5] - 1e-6),
        Math.round(m[0] * (x + w) + m[4] - 1e-6),
        Math.round(m[3] * (y + h) + m[5] - 1e-6),
      ];
    const xs = [m[0] * x + m[2] * y, m[0] * (x + w) + m[2] * y, m[0] * x + m[2] * (y + h), m[0] * (x + w) + m[2] * (y + h)],
      ys = [m[1] * x + m[3] * y, m[1] * (x + w) + m[3] * y, m[1] * x + m[3] * (y + h), m[1] * (x + w) + m[3] * (y + h)];
    return [Math.min(...xs) + m[4], Math.min(...ys) + m[5], Math.max(...xs) + m[4], Math.max(...ys) + m[5]].map(v =>
      Math.round(v - 1e-6),
    );
  }
  /* the part of that which there is */
  seen([a, b, c, d]) {
    const { canvas: q, box } = this,
      s = [Math.max(0, a), Math.max(0, b), Math.min(q.width, c), Math.min(q.height, d)];
    return box ? [Math.max(s[0], box[0]), Math.max(s[1], box[1]), Math.min(s[2], box[2]), Math.min(s[3], box[3])] : s;
  }
  /* what comes out where there is `to` already */
  mixer() {
    const op = this.globalCompositeOperation;
    if (op === 'copy') return v => v;
    if (op === 'source-in') return (v, to) => faint(v, (to >>> 24) / 255);
    return over;
  }
  /* Most of a page is one of these three, and where nobody makes them quick a call for each pixel takes seconds. The same colour
     everywhere, see-through */
  tint(room, v) {
    const { width: w, px } = this.canvas,
      [a, b, r, d] = this.seen(room);
    let was = 0,
      now = v;
    if (v >>> 24)
      for (let y = b; y < d; y++)
        for (let i = y * w + a, end = y * w + r; i < end; i++) {
          if (px[i] !== was) now = over(v, (was = px[i]));
          px[i] = now;
        }
    this.canvas.turn++;
  }
  /* a picture whose pixels stay whole. cols: which of its columns each one is, line(y): where its row begins */
  lay(room, from, cols, line) {
    const { width: w, px } = this.canvas,
      [a, b, r, d] = this.seen(room),
      left = room[0],
      many = r - a;
    let was = -1,
      whole = false; // the row above has nothing of what was there before, so when it comes again it can be copied
    if (many > 0)
      for (let y = b; y < d; y++) {
        const row = line(y),
          at = y * w + a;
        if (row === was && whole) {
          px.copyWithin(at, at - w, at - w + many);
          continue;
        }
        was = row;
        whole = true;
        for (let i = 0, c = a - left; i < many; i++, c++) {
          const v = from[row + cols[c]];
          if (v >= 0xff000000) px[at + i] = v;
          else {
            whole = false;
            if (v > 0xffffff) px[at + i] = over(v, px[at + i]);
          }
        }
      }
    this.canvas.turn++;
  }
  /* what(x, y): the colour of a pixel of the canvas */
  put(room, what) {
    const { canvas: c } = this,
      [a, b, r, d] = this.seen(room),
      mix = this.mixer(),
      op = this.globalCompositeOperation;
    if (op !== 'source-over') {
      /* these two leave nothing of what was there, also where nothing new comes */
      const [p, q, s, t] = this.seen([0, 0, c.width, c.height]);
      for (let y = q; y < t; y++) for (let x = p; x < s; x++) if (x < a || y < b || x >= r || y >= d) c.px[y * c.width + x] = 0;
    }
    for (let y = b; y < d; y++)
      for (let x = a, i = y * c.width + a; x < r; x++, i++) {
        const v = what(x, y);
        if (v >>> 24 || op !== 'source-over') c.px[i] = mix(v, c.px[i]);
      }
    c.turn++;
  }
  /* whether a pixel of the canvas lies in a box that is turned, and where in it */
  turned(x, y, w, h, what) {
    const m = back(this.m);
    if (!m) return;
    const [a, b, c, d] = this.room(x, y, w, h);
    this.put([a - 1, b - 1, c + 1, d + 1], (p, q) => {
      const u = m[0] * (p + 0.5) + m[2] * (q + 0.5) + m[4] - x,
        v = m[1] * (p + 0.5) + m[3] * (q + 0.5) + m[5] - y;
      return u >= 0 && v >= 0 && u < w && v < h ? what(u, v) : 0;
    });
  }
  fillRect(x, y, w, h) {
    const v = faint(ink(this.fillStyle), this.globalAlpha);
    if (this.m[1] || this.m[2]) return this.turned(x, y, w, h, () => v);
    const room = this.room(x, y, w, h);
    if (this.globalCompositeOperation === 'source-over') {
      if (v < 0xff000000) return this.tint(room, v);
      const { canvas: c } = this,
        [a, b, r, d] = this.seen(room);
      if (r > a) for (let j = b; j < d; j++) c.px.fill(v, j * c.width + a, j * c.width + r);
      c.turn++;
      return undefined;
    }
    return this.put(room, () => v);
  }
  clearRect(x, y, w, h) {
    const { canvas: c } = this,
      [a, b, r, d] = this.seen(this.room(x, y, w, h));
    if (r > a) for (let j = b; j < d; j++) c.px.fill(0, j * c.width + a, j * c.width + r);
    c.turn++;
  }
  drawImage(from, ...l) {
    const { width: W, px } = from,
      H = from.height,
      [sx, sy, sw, sh, x, y, w, h] = l.length > 4 ? l : [0, 0, W, H, l[0], l[1], l[2] ?? W, l[3] ?? H],
      { m, globalAlpha: k } = this;
    if (!(w > 0) || !(h > 0) || !(sw > 0) || !(sh > 0) || !px) return undefined;
    const at = (u, v) => px[Math.min(H - 1, Math.floor(v)) * W + Math.min(W - 1, Math.floor(u))];
    if (m[1] || m[2]) return this.turned(x, y, w, h, (u, v) => faint(at(sx + (u / w) * sw, sy + (v / h) * sh), k));
    const room = this.room(x, y, w, h),
      [a, b, c, d] = room,
      kx = (sw / (c - a)) * Math.sign(m[0]),
      ky = (sh / (d - b)) * Math.sign(m[3]),
      x0 = m[0] < 0 ? sx + sw : sx,
      y0 = m[3] < 0 ? sy + sh : sy;
    if (this.imageSmoothingEnabled && (Math.abs(kx) % 1 || Math.abs(ky) % 1 || Math.abs(kx) > 1))
      return this.put(room, (p, q) =>
        faint(
          soft(px, W, [x0 + (p - a) * kx, x0 + (p + 1 - a) * kx], [y0 + (q - b) * ky, y0 + (q + 1 - b) * ky], [sx, sy, sw, sh]),
          k,
        ),
      );
    const cols = Int32Array.from({ length: Math.max(0, c - a) }, (_, i) => Math.min(W - 1, Math.floor(x0 + (i + 0.5) * kx))),
      begins = q => Math.min(H - 1, Math.floor(y0 + (q - b + 0.5) * ky)) * W;
    if (k === 1 && this.globalCompositeOperation === 'source-over') return this.lay(room, px, cols, begins);
    let row = -1,
      line = 0;
    return this.put(room, (p, q) => {
      if (q !== row) {
        row = q;
        line = begins(q);
      }
      const v = px[line + cols[p - a]];
      return k === 1 ? v : faint(v, k);
    });
  }
  /* ---- pixels ---- */
  createImageData(w, h) {
    return { width: w, height: h, data: new Uint8ClampedArray(w * h * 4) };
  }
  getImageData(x, y, w, h) {
    const { canvas: c } = this,
      out = new Uint32Array(w * h);
    for (let j = 0; j < h; j++)
      if (y + j >= 0 && y + j < c.height) {
        const from = (y + j) * c.width + x;
        out.set(c.px.subarray(from, Math.min(from + w, (y + j + 1) * c.width)), j * w);
      }
    return { width: w, height: h, data: new Uint8ClampedArray(out.buffer) };
  }
  putImageData(img, x = 0, y = 0) {
    const { canvas: c } = this,
      { width: w, height: h, data } = img,
      q = new Uint32Array(data.buffer, data.byteOffset, w * h);
    if (!x && !y && w === c.width && h === c.height) c.px = q.slice();
    else
      for (let j = Math.max(0, -y); j < Math.min(h, c.height - y); j++)
        for (let i = Math.max(0, -x); i < Math.min(w, c.width - x); i++) c.px[(y + j) * c.width + x + i] = q[j * w + i];
    c.turn++;
  }
  /* ---- words ---- */
  get type() {
    const size = +/([\d.]+)px/.exec(this.font)?.[1] || 10,
      font = /'Pixel Mascots'/.test(this.font) ? fonts.pixel : fonts.small;
    return { size, font };
  }
  measureText(text) {
    const { size, font } = this.type;
    return { width: ([...String(text)].reduce((n, c) => n + font.letters[known(font, c)][0], 0) * size) / font.em };
  }
  letter({ w, h, a: covers }, x, y, v) {
    const { width: W, px } = this.canvas,
      [a, b, r, d] = this.seen([x, y, x + w, y + h]);
    for (let q = b; q < d; q++)
      for (let p = a, i = (q - y) * w + a - x, to = q * W + a; p < r; p++, i++, to++)
        if (covers[i]) px[to] = over(faint(v, covers[i] / 255), px[to]);
    this.canvas.turn++;
  }
  words(text, x, y, colour, fat = 0) {
    const { font, size } = this.type,
      { m } = this,
      k = Math.hypot(m[0], m[1]),
      s = size * k,
      wide = this.measureText(text).width,
      left = x - { left: 0, start: 0, center: wide / 2, right: wide, end: wide }[this.textAlign],
      base = y + ({ top: 0.8, middle: 0.33 }[this.textBaseline] || 0) * size,
      v = faint(ink(colour), this.globalAlpha);
    let along = left;
    for (const one of String(text)) {
      const c = known(font, one),
        px = m[0] * along + m[2] * base + m[4],
        py = m[1] * along + m[3] * base + m[5],
        /* a quarter of a pixel is near enough, and then a letter is there already when it comes again */
        [qx, qy] = [px, py].map(n => Math.round(n * 4) / 4),
        [ix, iy] = [Math.floor(qx), Math.floor(qy)],
        g = stamp(font, c, s, qx - ix, qy - iy, fat * k),
        [a, b] = [ix + g.x, iy + g.y];
      if (g.w && this.globalCompositeOperation === 'source-over') this.letter(g, a, b, v);
      else if (g.w) this.put([a, b, a + g.w, b + g.h], (p, q) => faint(v, g.a[(q - b) * g.w + p - a] / 255));
      along += (font.letters[c][0] * size) / font.em;
    }
  }
  fillText(text, x, y) {
    this.words(text, x, y, this.fillStyle);
  }
  strokeText(text, x, y) {
    this.words(text, x, y, this.strokeStyle, this.lineWidth / 2);
  }
}
/* What a pixel of the canvas covers of a picture that is made smaller, or what lies round it in one that is made larger. box: what
   of the picture is drawn */
function soft(px, W, [xa, xb], [ya, yb], [sx, sy, sw, sh]) {
  if (xa > xb) [xa, xb] = [xb, xa];
  if (ya > yb) [ya, yb] = [yb, ya];
  if (xb - xa < 1) [xa, xb] = [(xa + xb) / 2 - 0.5, (xa + xb) / 2 + 0.5];
  if (yb - ya < 1) [ya, yb] = [(ya + yb) / 2 - 0.5, (ya + yb) / 2 + 0.5];
  let r = 0,
    g = 0,
    b = 0,
    a = 0,
    n = 0;
  for (let y = Math.floor(ya); y < yb; y++) {
    const ky = Math.min(y + 1, yb) - Math.max(y, ya),
      row = Math.max(sy, Math.min(sy + sh - 1, y)) * W;
    for (let x = Math.floor(xa); x < xb; x++) {
      const k = ky * (Math.min(x + 1, xb) - Math.max(x, xa)),
        v = px[row + Math.max(sx, Math.min(sx + sw - 1, x))],
        o = k * (v >>> 24);
      n += k;
      a += o;
      r += o * (v & 255);
      g += o * ((v >>> 8) & 255);
      b += o * ((v >>> 16) & 255);
    }
  }
  if (!a) return 0;
  return ((Math.round(a / n) << 24) | (Math.round(b / a) << 16) | (Math.round(g / a) << 8) | Math.round(r / a)) >>> 0;
}
