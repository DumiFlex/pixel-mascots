/* What the panel is built out of (opencode/src/terminal-panel.js) is what OpenCode has for it: boxes in rows and columns, words,
   and a box that scrolls. Pi has none of that, so this is the little the panel needs of them, under the names they have there;
   pi/build.mjs puts this file in the place of '@opentui/core'. Here they end up as lines of text (screen.js). */
import { crop } from './pictures.js';

export class RGBA {
  constructor(l) {
    this.l = l;
  }
  static fromInts(...l) {
    return new RGBA(l.length < 4 ? [...l, 255] : l);
  }
  toInts() {
    return this.l;
  }
}
const word = c => {
  const [r, g, b, a] = c.toInts();
  return ((a << 24) | (b << 16) | (g << 8) | r) >>> 0;
};

/* w by h cells: a character, its colour, the one under it (0: whatever is there) and whether it is bold */
export function createGrid(w, h) {
  const n = w * h,
    chars = Array(n).fill(' '),
    over = new Uint32Array(n),
    under = new Uint32Array(n),
    bold = new Uint8Array(n);
  let [x0, y0, x1, y1] = [0, 0, w, h];
  const grid = {
    w,
    h,
    images: [],
    chars,
    over,
    under,
    bold,
    /* nothing is painted outside of that while fn runs */
    within(q, fn) {
      const was = [x0, y0, x1, y1];
      [x0, y0, x1, y1] = [Math.max(x0, q.x), Math.max(y0, q.y), Math.min(x1, q.x + q.width), Math.min(y1, q.y + q.height)];
      fn();
      [x0, y0, x1, y1] = was;
    },
    put(x, y, char, a, b, thick = 0) {
      if (x < x0 || y < y0 || x >= x1 || y >= y1) return;
      const i = y * w + x;
      /* a full block is the colour behind nothing: many fonts leave a thin line between two of them */
      if (char === '█') [char, a, b] = [' ', 0, a];
      chars[i] = char;
      over[i] = a;
      if (b) under[i] = b;
      bold[i] = thick;
    },
    /* a picture (pictures.js), or what of it is inside */
    drawImage(q) {
      const part = crop(q, x0, y0, x1, y1);
      if (part) grid.images.push(part);
    },
    fill(q, colour) {
      for (let y = q.y; y < q.y + q.height; y++) for (let x = q.x; x < q.x + q.width; x++) grid.put(x, y, ' ', 0, colour);
    },
    setCellWithAlphaBlending(x, y, char, a, b) {
      grid.put(x, y, char, word(a), word(b));
    },
    drawText(text, x, y, a, b, thick) {
      [...text].forEach((c, i) => grid.put(x + i, y, c, word(a), b ? word(b) : 0, thick));
    },
  };
  return grid;
}

const wrap = (text, w) => {
  const out = [];
  for (const line of text.split('\n')) {
    let now = '';
    for (let part of line.split(/(?<= )/)) {
      if (now && (now + part).trimEnd().length > w) {
        out.push(now.trimEnd());
        now = '';
      }
      for (; part.trimEnd().length > w; part = part.slice(w)) out.push(part.slice(0, w));
      now += part;
    }
    out.push(now.trimEnd());
  }
  return out;
};

let changed = () => {};
/* who is told when one of them wants to be drawn again */
export const onChange = fn => {
  changed = fn;
};

export class BoxRenderable {
  constructor(_, o = {}) {
    Object.assign(this, { x: 0, y: 0, width: 0, height: 0, visible: true, parent: null, isDestroyed: false });
    const { width, height, ...more } = o;
    Object.assign(this, more);
    this.want = { w: width, h: height };
    this.list = [];
  }
  get backgroundColor() {
    return this.ground;
  }
  set backgroundColor(c) {
    this.ground = c;
    changed();
  }
  add(b) {
    b.parent = this;
    this.list.push(b);
  }
  getChildren() {
    return [...this.list];
  }
  destroyRecursively() {
    this.isDestroyed = true;
    for (const c of this.getChildren()) c.destroyRecursively();
    if (this.parent) this.parent.list = this.parent.list.filter(c => c !== this);
    this.parent = null;
  }
  requestRender() {
    changed();
  }

  /* ---- how large ---- */
  get across() {
    return (this.paddingLeft || 0) + (this.paddingRight || 0);
  }
  get down() {
    return (this.paddingTop || 0) + (this.paddingBottom || 0);
  }
  get shown() {
    return this.list.filter(c => c.visible !== false);
  }
  get isRow() {
    return this.flexDirection === 'row';
  }
  /* how wide it would like to be, with so much room */
  wish(room) {
    if (typeof this.want.w === 'number') return this.want.w;
    if (this.want.w) return room;
    const l = this.shown.map(c => c.wish(room - this.across)),
      gap = this.columnGap || 0,
      w = this.isRow ? l.reduce((a, b) => a + b + gap, -gap) : Math.max(0, ...l);
    return Math.min(room, Math.max(0, w) + this.across);
  }
  /* lays out what is in it, w wide, and says how high it gets. h: how high it has to be. dx, dy: where each stands in it */
  arrange(w, h = this.want.h) {
    this.width = w;
    const high = this.isRow ? this.asRow(w - this.across, h) : this.asColumn(w - this.across, h);
    return (this.height = typeof h === 'number' ? h : high + this.down);
  }
  asColumn(room, h) {
    const l = this.shown,
      gap = this.rowGap || 0,
      grows = l.filter(c => c.flexGrow && typeof h === 'number');
    let used = gap * Math.max(0, l.length - 1);
    for (const c of l) {
      const w = typeof c.want.w === 'number' || this.alignItems === 'center' ? c.wish(room) : room;
      c.dx = (this.paddingLeft || 0) + (this.alignItems === 'center' ? Math.max(0, (room - w) >> 1) : 0);
      used += (c.marginTop || 0) + (c.marginBottom || 0);
      if (!grows.includes(c)) used += c.arrange(w);
    }
    let left = typeof h === 'number' ? Math.max(0, h - this.down - used) : 0;
    grows.forEach((c, i) => {
      const part = Math.floor(left / (grows.length - i));
      left -= part;
      c.arrange(room, part);
    });
    let y = (this.paddingTop || 0) + (this.justifyContent === 'center' && !grows.length ? left >> 1 : 0);
    for (const c of l) {
      c.dy = y += c.marginTop || 0;
      y += c.height + (c.marginBottom || 0) + gap;
    }
    return used;
  }
  asRow(room, h) {
    const gap = this.columnGap || 0,
      lines = [[]];
    let x = 0;
    for (const c of this.shown) {
      c.base = c.flexBasis === 0 ? 0 : c.wish(room);
      if (this.flexWrap === 'wrap' && x && x + gap + c.base > room) {
        lines.push([]);
        x = 0;
      }
      x += (x ? gap : 0) + c.base;
      lines.at(-1).push(c);
    }
    let y = this.paddingTop || 0;
    const one = lines.length < 2 && typeof h === 'number' ? h - this.down : 0;
    for (const line of lines) {
      let free = room - line.reduce((a, c) => a + c.base + gap, -gap);
      const some = line.filter(c => (free > 0 ? c.flexGrow : c.flexShrink)),
        all = some.reduce((a, c) => a + (free > 0 ? c.flexGrow : c.base), 0);
      some.forEach((c, i) => {
        const part =
          i === some.length - 1 ? free : Math.round((free * (c.flexGrow && free > 0 ? c.flexGrow : c.base)) / (all || 1));
        c.more = Math.max(-c.base, part);
      });
      if (some.length > 1) {
        /* what rounding left over goes to the last one */
        const off = free - some.reduce((a, c) => a + c.more, 0);
        some.at(-1).more += off;
      }
      for (const c of line) {
        c.arrange(c.base + (c.more || 0));
        c.more = 0;
      }
      free = room - line.reduce((a, c) => a + c.width + gap, -gap);
      const high = Math.max(one, 0, ...line.map(c => c.height + (c.marginTop || 0) + (c.marginBottom || 0))),
        between = this.justifyContent === 'space-between' && line.length > 1 ? Math.max(0, free) / (line.length - 1) : 0;
      let left = (this.paddingLeft || 0) + (this.justifyContent === 'center' ? Math.max(0, free >> 1) : 0);
      for (const c of line) {
        c.dx = Math.round(left);
        c.dy = y + (c.marginTop || 0) + (this.alignItems === 'center' ? (high - c.height) >> 1 : 0);
        left += c.width + gap + between;
      }
      y += high + (this.rowGap || 0);
    }
    return Math.max(0, y - (this.rowGap || 0) - (this.paddingTop || 0));
  }
  settle(x, y) {
    this.x = x;
    this.y = y;
    for (const c of this.shown) c.settle(x + c.dx, y + c.dy);
  }

  /* ---- how it looks ---- */
  paint(grid) {
    if (this.ground?.toInts()[3]) grid.fill(this, word(this.ground));
    this.inner?.(grid);
    for (const c of this.shown) c.paint(grid);
    this.renderAfter?.(grid);
  }
  /* everything at that place, from the innermost to this one */
  under(x, y) {
    if (x < this.x || y < this.y || x >= this.x + this.width || y >= this.y + this.height) return [];
    for (const c of this.shown) {
      const l = c.under(x, y);
      if (l.length) return [...l, this];
    }
    return [this];
  }
}

export class TextRenderable extends BoxRenderable {
  constructor(r, o) {
    super(r, o);
    this.content = String(this.content);
  }
  wish(room) {
    if (typeof this.want.w === 'number') return this.want.w;
    const w = Math.max(...this.content.split('\n').map(l => l.length));
    return this.wrapMode === 'none' ? w : Math.min(room, w);
  }
  arrange(w, h) {
    this.width = w;
    this.lines = this.wrapMode === 'none' ? this.content.split('\n') : wrap(this.content, Math.max(1, w));
    return (this.height = typeof h === 'number' ? h : this.lines.length);
  }
  inner(grid) {
    grid.within(this, () => this.lines.forEach((l, i) => grid.drawText(l, this.x, this.y + i, this.fg, null, this.attributes)));
  }
}

export class ScrollBoxRenderable extends BoxRenderable {
  constructor(r, { contentOptions, ...o }) {
    super(r, o);
    this.content = new BoxRenderable(r, contentOptions);
    super.add(this.content);
    this.top = 0;
  }
  add(b) {
    this.content.add(b);
  }
  get most() {
    return Math.max(0, this.content.height - this.height);
  }
  get scrollTop() {
    return this.top;
  }
  set scrollTop(v) {
    this.top = Math.max(0, Math.round(v));
    changed();
  }
  arrange(w, h) {
    this.width = w;
    this.content.arrange(w - 1);
    this.height = h ?? this.content.height;
    this.top = Math.min(this.top, this.most);
    return this.height;
  }
  settle(x, y) {
    this.x = x;
    this.y = y;
    this.content.settle(x, y - this.top);
  }
  paint(grid) {
    grid.within(this, () => this.content.paint(grid));
    if (!this.most) return;
    const long = Math.max(1, Math.round((this.height * this.height) / this.content.height)),
      at = Math.round(((this.height - long) * this.top) / this.most);
    for (let i = 0; i < this.height; i++)
      grid.put(
        this.x + this.width - 1,
        this.y + i,
        i >= at && i < at + long ? '┃' : '│',
        this.bar?.[+(i >= at && i < at + long)] || 0xff808080,
        0,
      );
  }
}
