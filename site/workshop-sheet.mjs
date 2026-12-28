/* A mascot while somebody works on it: its text (`raw`, the mascot.json) and its drawings, as one sheet that can be changed
   picture by picture. Whatever came in, inside it is a plain sheet: one drawn pixel is one pixel, a row for each animation.
   Every change goes through change(), so all of them can be undone. */
import { pixels, sizeOf, tagsOf, unzip, written, zip } from '../dist/pixel-mascots.mjs';

const KEEP = 80, // how many changes can be undone
  PER = ['times', 'head', 'neck', 'hand']; // lists with an entry for each picture
export const MOST = 128; // pixels a picture may have on a side

/* ---- a picture is { w, h, data }, four bytes a pixel ---- */
export const blank = (w, h) => ({ w, h, data: new Uint8ClampedArray(w * h * 4) });
export const copy = p => ({ ...p, data: p.data.slice() });
export const isEmpty = p => !p.data.some((v, i) => i % 4 === 3 && v);
export function cut(from, x, y, w, h) {
  const out = blank(w, h);
  for (let j = Math.max(0, -y); j < h && y + j < from.h; j++) {
    const a = Math.max(0, x),
      n = Math.min(from.w, x + w) - a;
    if (n > 0) out.data.set(from.data.subarray(((y + j) * from.w + a) * 4, ((y + j) * from.w + a + n) * 4), (j * w + a - x) * 4);
  }
  return out;
}
/* lays it there as it is, see-through places too */
export function lay(to, p, x, y) {
  for (let j = Math.max(0, -y); j < p.h && y + j < to.h; j++) {
    const a = Math.max(0, -x),
      n = Math.min(p.w, to.w - x) - a;
    if (n > 0) to.data.set(p.data.subarray((j * p.w + a) * 4, (j * p.w + a + n) * 4), ((y + j) * to.w + x + a) * 4);
  }
  return to;
}
/* where something is drawn: [left, top, right, bottom], both ends included */
export function bounds({ w, h, data }) {
  let [l, t, r, b] = [w, h, -1, -1];
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (data[(y * w + x) * 4 + 3]) {
        l = Math.min(l, x);
        r = Math.max(r, x);
        t = Math.min(t, y);
        b = Math.max(b, y);
      }
  return r < 0 ? null : [l, t, r, b];
}
/* k by k pixels as one. What is mostly clear becomes clear */
export function smaller(p, k) {
  if (k === 1) return p;
  const out = blank(Math.ceil(p.w / k), Math.ceil(p.h / k));
  for (let y = 0; y < out.h; y++)
    for (let x = 0; x < out.w; x++) {
      const s = [0, 0, 0, 0];
      for (let j = y * k; j < Math.min(p.h, (y + 1) * k); j++)
        for (let i = x * k; i < Math.min(p.w, (x + 1) * k); i++) {
          const n = (j * p.w + i) * 4,
            a = p.data[n + 3];
          for (let c = 0; c < 3; c++) s[c] += p.data[n + c] * a;
          s[3] += a;
        }
      if (s[3] >= 110 * k * k) out.data.set([s[0] / s[3], s[1] / s[3], s[2] / s[3], 255], (y * out.w + x) * 4);
    }
  return out;
}

/* ---- PNG. Written by hand, since a canvas changes colours that are partly clear ---- */
let table;
const crc = b => {
  table ||= Uint32Array.from({ length: 256 }, (_, n) => {
    for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
    return n;
  });
  let c = ~0;
  for (let i = 0; i < b.length; i++) c = table[(c ^ b[i]) & 255] ^ (c >>> 8);
  return ~c >>> 0;
};
export async function png({ w, h, data }) {
  const raw = new Uint8Array((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) raw.set(data.subarray(y * w * 4, (y + 1) * w * 4), y * (w * 4 + 1) + 1);
  const packed = new Uint8Array(
      await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer(),
    ),
    head = new Uint8Array(13),
    v = new DataView(head.buffer);
  v.setUint32(0, w);
  v.setUint32(4, h);
  head.set([8, 6], 8);
  const parts = [Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10)];
  for (const [name, body] of [
    ['IHDR', head],
    ['IDAT', packed],
    ['IEND', new Uint8Array()],
  ]) {
    const p = new Uint8Array(body.length + 12),
      d = new DataView(p.buffer);
    d.setUint32(0, body.length);
    p.set(new TextEncoder().encode(name), 4);
    p.set(body, 8);
    d.setUint32(body.length + 8, crc(p.subarray(4, body.length + 8)));
    parts.push(p);
  }
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

const clone = v => JSON.parse(JSON.stringify(v));
const text = b => new TextDecoder().decode(b);
const short = s => JSON.stringify(s.replace(/\.\w+$/, '')).slice(1, -1);

export class Work {
  constructor(raw, pictures) {
    this.raw = raw;
    this.pictures = pictures; // name → { w, h, data }, the sheet among them. Never changed in place, only replaced
    this.past = [];
    this.future = [];
  }
  /* bytes: a .mascot that open() found good */
  static async from(bytes, decode = pixels) {
    const files = await unzip(bytes),
      get = n => files.find(f => f.name.toLowerCase() === n?.toLowerCase()),
      raw = JSON.parse(text(get('mascot.json').bytes)),
      pictures = new Map();
    for (const f of files) {
      const s = /\.(png|webp)$/i.test(f.name) && sizeOf(f.bytes);
      if (!s) continue;
      const { width, height, data } = await decode(f.bytes, s.type);
      pictures.set(f.name, { w: width, h: height, data: new Uint8ClampedArray(data) });
    }
    const w = new Work(raw, pictures);
    /* names may be written differently in the text */
    for (const o of [raw.sheet, ...Object.values(raw.pictures || {})]) if (o?.file) o.file = get(o.file)?.name || o.file;
    for (const o of raw.outfits || []) if (o.sheet) o.sheet = get(o.sheet)?.name || o.sheet;
    w.plain(raw.sheet.aseprite && tagsOf(JSON.parse(text(get(raw.sheet.aseprite).bytes))));
    return w;
  }
  /* a new one. drawn: { name: { pictures: [...], and its fields } } */
  static make(raw, cell, drawn) {
    const w = new Work(
      { format: 1, ...raw, sheet: { file: 'sheet.png', cell }, animations: {} },
      new Map([['sheet.png', blank(cell[0], cell[1])]]),
    );
    for (const [name, a] of Object.entries(drawn)) w.add(name, a.pictures, a);
    return w;
  }

  /* ---- what is there ---- */
  get file() {
    return this.raw.sheet.file;
  }
  get cell() {
    return this.raw.sheet.cell;
  }
  get sheet() {
    return this.pictures.get(this.file);
  }
  /* all pictures laid out like the sheet: itself, and costumes */
  get sheets() {
    return [...new Set([this.file, ...(this.raw.outfits || []).map(o => o.sheet)])].filter(n => this.pictures.has(n));
  }
  get names() {
    return Object.keys(this.raw.animations);
  }
  at(col, row, file = this.file) {
    const [w, h] = this.cell;
    return cut(this.pictures.get(file), col * w, row * h, w, h);
  }
  /* the columns of an animation in the order they play */
  columns(name) {
    const a = this.raw.animations[name];
    if (Array.isArray(a.frames)) return a.frames;
    const from = a.from || 0;
    let last = Math.floor(this.sheet.w / this.cell[0]);
    while (last > from && isEmpty(this.at(last - 1, a.row))) last--;
    const n = Math.min(a.frames || Infinity, last - from);
    return Array.from({ length: Math.max(0, n) }, (_, i) => from + i);
  }
  count(name) {
    return this.columns(name).length;
  }
  picture(name, i, file) {
    return this.at(this.columns(name)[i], this.raw.animations[name].row, file);
  }
  all(name, file) {
    return this.columns(name).map(c => this.at(c, this.raw.animations[name].row, file));
  }

  /* ---- changing it ---- */
  /* fn changes `raw` and calls the methods below. `same`: a word, changes with the same one close together are undone as one */
  change(fn, same = '') {
    const was = { raw: JSON.stringify(this.raw), pictures: new Map(this.pictures) },
      now = Date.now();
    fn(this.raw);
    if (!(same && same === this.last && now - this.when < 1500)) {
      this.past.push(was);
      if (this.past.length > KEEP) this.past.shift();
    }
    this.last = same;
    this.when = now;
    this.future = [];
  }
  back(from = this.past, to = this.future) {
    const was = from.pop();
    if (!was) return false;
    to.push({ raw: JSON.stringify(this.raw), pictures: this.pictures });
    this.raw = JSON.parse(was.raw);
    this.pictures = was.pictures;
    this.last = '';
    return true;
  }
  again() {
    return this.back(this.future, this.past);
  }
  /* paints on a copy of a sheet */
  paint(file, fn, w = 0, h = 0) {
    const old = this.pictures.get(file),
      p = blank(Math.max(w, old.w), Math.max(h, old.h));
    lay(p, old, 0, 0);
    fn?.(p);
    this.pictures.set(file, p);
  }
  /* what a row has in every sheet, as lists of pictures */
  take(name) {
    return Object.fromEntries(this.sheets.map(f => [f, this.all(name, f)]));
  }
  /* writes an animation anew: a row of its own, its pictures from the left. by: { file: [pictures] } */
  write(name, by) {
    const a = this.raw.animations[name],
      [w, h] = this.cell,
      n = by[this.file].length,
      alone = a.row !== undefined && !this.names.some(x => x !== name && this.raw.animations[x].row === a.row),
      row = alone ? a.row : Math.max(-1, ...this.names.map(x => this.raw.animations[x].row ?? -1)) + 1,
      wide = Math.max(this.sheet.w, n * w);
    for (const f of this.sheets)
      this.paint(
        f,
        p => {
          lay(p, blank(p.w, h), 0, row * h);
          by[f].forEach((x, i) => lay(p, x, i * w, row * h));
        },
        wide,
        (row + 1) * h,
      );
    a.row = row;
    delete a.from;
    /* written down, or a clear picture at the end would be lost */
    a.frames = n;
  }
  put(name, i, p, file = this.file) {
    const [w, h] = this.cell,
      col = this.columns(name)[i],
      row = this.raw.animations[name].row;
    this.paint(file, s => lay(s, p, col * w, row * h));
  }
  add(name, pictures, { pictures: _, ...fields } = {}) {
    this.raw.animations[name] = { ...fields };
    this.write(name, Object.fromEntries(this.sheets.map(f => [f, pictures])));
  }
  drop(name) {
    delete this.raw.animations[name];
    this.tidy();
  }
  /* changes which pictures an animation has, and everything that is counted along with them */
  order(name, list, give) {
    const a = this.raw.animations[name],
      by = this.take(name),
      n = by[this.file].length;
    for (const k of PER) if (Array.isArray(a[k])) a[k] = list.map(i => a[k][Math.min(i ?? n - 1, a[k].length - 1)]);
    if (a.sounds) {
      const s = {};
      list.forEach((i, to) => i !== null && a.sounds[i] !== undefined && !Object.values(s).includes(i) && (s[to] = a.sounds[i]));
      if (Object.keys(s).length) a.sounds = s;
      else delete a.sounds;
    }
    for (const k of ['intro', 'outro'])
      if (a[k]) {
        a[k] = Math.max(0, Math.min(a[k], list.length - 1 - (k === 'outro' ? a.intro || 0 : 0)));
        if (!a[k]) delete a[k];
      }
    this.write(name, Object.fromEntries(Object.entries(by).map(([f, l]) => [f, list.map(i => (i === null ? give : l[i]))])));
  }
  insert(name, i, p) {
    const l = this.all(name).map((_, k) => k);
    l.splice(i, 0, null);
    this.order(name, l, p);
  }
  remove(name, i) {
    this.order(
      name,
      this.all(name)
        .map((_, k) => k)
        .filter(k => k !== i),
    );
  }
  move(name, i, to) {
    const l = this.all(name).map((_, k) => k);
    l.splice(to, 0, ...l.splice(i, 1));
    this.order(name, l);
  }
  /* every picture gets another size: so much more on the left, top, right and bottom. Less is a minus */
  room(l, t, r, b) {
    const [w, h] = this.cell,
      [W, H] = [w + l + r, h + t + b],
      by = p => [p[0] + l, p[1] + t],
      raw = this.raw,
      cols = Math.floor(this.sheet.w / w),
      rows = Math.floor(this.sheet.h / h);
    for (const f of this.sheets) {
      const p = blank(cols * W, rows * H);
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) lay(p, cut(this.at(x, y, f), -l, -t, W, H), x * W, y * H);
      this.pictures.set(f, p);
    }
    raw.sheet.cell = [W, H];
    if (raw.feet) raw.feet = by(raw.feet);
    for (const k of Object.keys(raw.points || {})) raw.points[k] = by(raw.points[k]);
    if (raw.looks?.eyes) raw.looks.eyes = raw.looks.eyes.map(e => [...by(e), e[2], e[3]]);
    for (const a of Object.values(raw.animations)) for (const k of PER.slice(1)) if (Array.isArray(a[k])) a[k] = a[k].map(by);
  }
  /* one colour everywhere into another */
  recolour(from, to) {
    for (const [f, p] of this.pictures) {
      if (f !== this.file && !this.sheets.includes(f)) continue;
      const q = copy(p);
      for (let i = 0; i < q.data.length; i += 4)
        if (q.data[i + 3] && hex(q.data, i) === from) q.data.set([1, 3, 5].map(k => parseInt(to.slice(k, k + 2), 16)), i);
      this.pictures.set(f, q);
    }
    for (const c of this.raw.colours || [])
      if (c.swap?.[from]) {
        c.swap[to] = c.swap[from];
        delete c.swap[from];
      }
  }
  /* takes out rows nobody uses anymore */
  tidy() {
    const used = [...new Set(this.names.map(n => this.raw.animations[n].row))].sort((a, b) => a - b),
      [w, h] = this.cell,
      cols = Math.max(
        1,
        ...this.names.map(n => {
          const c = this.columns(n);
          return Math.max(0, ...c) + 1;
        }),
      );
    for (const f of this.sheets) {
      const old = this.pictures.get(f),
        p = blank(cols * w, Math.max(1, used.length) * h);
      used.forEach((r, i) => lay(p, cut(old, 0, r * h, p.w, h), 0, i * h));
      this.pictures.set(f, p);
    }
    for (const n of this.names) this.raw.animations[n].row = used.indexOf(this.raw.animations[n].row);
  }
  /* a small picture under a name, for things, food and clothes */
  small(name, p) {
    const file = `${name}.png`;
    this.pictures.set(file, p);
    (this.raw.pictures ||= {})[name] = { file };
  }
  /* a picture as it is drawn, or null for one that everybody has */
  getSmall(name) {
    const p = this.raw.pictures?.[name];
    if (!p) return null;
    const from = this.pictures.get(p.file || this.file);
    return from && (p.at ? cut(from, ...p.at) : from);
  }
  /* the most used colours, the first ones first */
  colours(most = 40) {
    const n = new Map(),
      d = this.sheet.data;
    for (let i = 0; i < d.length; i += 4)
      if (d[i + 3] > 200) {
        const c = hex(d, i);
        n.set(c, (n.get(c) || 0) + 1);
      }
    return [...n]
      .sort((a, b) => b[1] - a[1])
      .slice(0, most)
      .map(x => x[0]);
  }

  /* ---- in and out ---- */
  /* from tags, or from a large drawing, to a plain sheet */
  plain(tags) {
    const raw = this.raw,
      k = raw.sheet.shrink || 1;
    /* parts of the sheet that are small pictures get a file each, so rows can move */
    for (const [n, p] of Object.entries(raw.pictures || {}))
      if (!p.file) {
        const from = p.at ? cut(this.sheet, ...p.at) : this.sheet;
        this.small(n, smaller(from, k));
      }
    if (!tags && k === 1) return;
    const [w, h] = tags && typeof tags === 'object' && !raw.sheet.cell ? tags.size : raw.sheet.cell,
      cell = [Math.ceil(w / k), Math.ceil(h / k)],
      names = tags ? [...new Set([...Object.keys(tags.anims), ...this.names])] : this.names,
      by = v => v.map(x => Math.round(x / k)),
      was = Object.fromEntries(this.sheets.map(f => [f, this.pictures.get(f)])),
      drawn = names.flatMap(n => {
        const a = raw.animations[n] || {},
          t = tags && a.row === undefined && tags.anims[n];
        if (!t && a.row === undefined) return [];
        const list = t ? t.map(x => x.at) : null;
        if (list && !a.times && !a.fps) a.times = t.map(x => Math.max(20, Math.round(x.ms)));
        const give = f =>
          list
            ? list.map(r => {
                const p = blank(w, h);
                return lay(p, cut(was[f], r.x, r.y, r.w, r.h), r.dx || 0, r.dy || 0);
              })
            : this.columns(n).map(c => cut(was[f], c * w, a.row * h, w, h));
        return [[n, a, Object.fromEntries(Object.keys(was).map(f => [f, give(f).map(p => smaller(p, k))]))]];
      });
    raw.sheet = { file: `${short(raw.sheet.file)}.png`, cell };
    const old = Object.keys(was)[0];
    for (const f of Object.keys(was)) this.pictures.delete(f);
    const rename = f => (f === old ? raw.sheet.file : `${short(f)}.png`);
    for (const o of raw.outfits || []) if (o.sheet) o.sheet = rename(o.sheet);
    for (const f of Object.keys(was)) this.pictures.set(rename(f), blank(...cell));
    raw.animations = {};
    for (const [n, a, l] of drawn) {
      delete a.row;
      delete a.from;
      delete a.frames;
      for (const x of PER.slice(1)) if (Array.isArray(a[x])) a[x] = a[x].map(by);
      raw.animations[n] = a;
      this.write(n, Object.fromEntries(Object.entries(l).map(([f, p]) => [rename(f), p])));
    }
    if (k === 1) return;
    if (raw.feet) raw.feet = by(raw.feet);
    if (raw.body) raw.body = by(raw.body);
    for (const p of Object.keys(raw.points || {})) raw.points[p] = by(raw.points[p]);
    if (raw.looks?.eyes) raw.looks.eyes = raw.looks.eyes.map(([x, y, ew, eh]) => [...by([x, y]), ...by([ew, eh]).map(v => v || 1)]);
    for (const o of raw.outfits || []) if (o.pin && !raw.pictures?.[o.picture]?.file) o.pin = by(o.pin);
  }
  get words() {
    return written(this.raw, '', 110) + '\n';
  }
  /* only the pictures something in the text asks for */
  async files() {
    const raw = this.raw,
      need = new Set([this.file, ...this.sheets, ...Object.values(raw.pictures || {}).map(p => p.file || this.file)]);
    this.packed ||= new WeakMap(); // a picture that didn't change isn't packed again
    const out = [{ name: 'mascot.json', bytes: new TextEncoder().encode(this.words) }];
    for (const [name, p] of this.pictures) {
      if (!need.has(name)) continue;
      if (!this.packed.has(p)) this.packed.set(p, await png(p));
      out.push({ name, bytes: this.packed.get(p) });
    }
    /* what is written here is always PNG */
    if (out.some(f => /\.webp$/i.test(f.name))) {
      const name = n => n?.replace(/\.webp$/i, '.png'),
        r = clone(raw);
      r.sheet.file = name(r.sheet.file);
      for (const p of Object.values(r.pictures || {})) if (p.file) p.file = name(p.file);
      for (const o of r.outfits || []) if (o.sheet) o.sheet = name(o.sheet);
      for (const f of out) f.name = name(f.name);
      out[0].bytes = new TextEncoder().encode(written(r, '', 110) + '\n');
    }
    return out;
  }
  async bytes() {
    return zip(await this.files());
  }
}
export const hex = (d, i) => '#' + [d[i], d[i + 1], d[i + 2]].map(v => v.toString(16).padStart(2, '0')).join('');
