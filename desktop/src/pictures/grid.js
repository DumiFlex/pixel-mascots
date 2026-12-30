/* Everything in a picture lies on one grid: a pixel of a mascot is a pixel of the picture. Only small words are drawn on top
   of it later, at the size the picture is saved in, because letters that small can't be read on the grid */
export const TITLE = 'Pixel Mascots', // Jersey 10, the font of the panel
  SMALL = 'Pixel Mascots Small', // Nunito
  DARK = '#2b2433';
const SMALLS = `'${SMALL}', system-ui, sans-serif`,
  /* Jersey has no letters of these languages. A title in them is in the other font, about as tall */
  FOREIGN = /[^\u0000-\u024f\u1e00-\u206f\u20ac]/,
  TALL = 14;
const JERSEY = 1400 / 75; // px: the size at which one of its dots is one pixel

const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
export const mix = (a, b, t) =>
  '#' +
  hex(a)
    .map((v, i) =>
      Math.round(v + (hex(b)[i] - v) * t)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');
/* 0 to 1: from there on this pixel takes the next colour. Two colours lie among each other like in an old game */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const grain = (x, y) => (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
/* the same numbers for the same seed, so a picture looks the same every time */
export const dice = s => () => {
  s = (Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9) | 0;
  return ((s ^ (s >>> 13)) >>> 0) / 4294967296;
};
export function make(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.imageSmoothingEnabled = false;
  return [c, x];
}
export const box = (x, colour, a, b, w = 1, h = 1) => {
  x.fillStyle = colour;
  x.fillRect(Math.round(a), Math.round(b), w, h);
};
/* How dark it is behind them, in the middle of something with a spotlight. It is the same dark as on the screen (player/style.css) */
export const dim = (x, cut, w, h) => {
  if (!cut?.dark) return;
  x.globalAlpha = cut.dark;
  box(x, '#07060f', 0, 0, w, h);
  x.globalAlpha = 1;
};
export const line = (x, colour, a, b, w, h) => {
  box(x, colour, a, b, w, 1);
  box(x, colour, a, b + h - 1, w, 1);
  box(x, colour, a, b, 1, h);
  box(x, colour, a + w - 1, b, 1, h);
};
/* rows of letters as a small picture, '.' is nothing */
export const dots = (x, rows, colours, a, b) =>
  rows.forEach((r, j) => [...r].forEach((k, i) => k !== '.' && box(x, colours[k], a + i, b + j)));

/* the pixels of a word in the title font */
const inks = new Map();
function ink(text) {
  if (inks.has(text)) return inks.get(text);
  const z = 8, // looked at eight times as large, and then one dot is taken from the middle of each square
    font = FOREIGN.test(text) ? `700 ${TALL * z}px ${SMALLS}` : `${JERSEY * z}px '${TITLE}'`, // it has no Cyrillic, Japanese or Chinese
    [, ask] = make(1, 1);
  ask.font = font;
  const w = Math.ceil(ask.measureText(text).width / z) + 4,
    h = 28,
    base = 20,
    [, big] = make(w * z, h * z);
  big.font = font;
  big.fillText(text, z, base * z);
  const { data } = big.getImageData(0, 0, w * z, h * z),
    [c, x] = make(w, h);
  let left = w,
    right = -1;
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++)
      if (data[((j * z + z / 2) * w * z + i * z + z / 2) * 4 + 3] > 127) {
        x.fillRect(i, j, 1, 1);
        left = Math.min(left, i);
        right = Math.max(right, i);
      }
  const got = { c, left, w: Math.max(0, right - left + 1), base };
  if (inks.size > 200) inks.clear();
  inks.set(text, got);
  return got;
}
/* how wide small words are */
export function measure(text, size) {
  const [, x] = make(1, 1);
  x.font = `700 ${size}px ${SMALLS}`;
  return x.measureText(text).width;
}
export const wide = text => (FOREIGN.test(text) ? measure(text, TALL) : ink(text).w);
const ALIGN = { left: 0, center: 0.5, right: 1 };
/* a title. y is the line it stands on; edge: a colour all around it */
export function title(x, text, a, y, { colour = DARK, align = 'left', edge } = {}) {
  const k = ink(text),
    at = Math.round(a - k.w * ALIGN[align]) - k.left,
    [c, o] = make(k.c.width, k.c.height);
  const put = (col, dx, dy) => {
    o.globalCompositeOperation = 'copy';
    o.drawImage(k.c, 0, 0);
    o.globalCompositeOperation = 'source-in';
    o.fillStyle = col;
    o.fillRect(0, 0, c.width, c.height);
    x.drawImage(c, at + dx, Math.round(y) - k.base + dy);
  };
  if (edge) for (let i = -1; i <= 1; i++) for (let j = -1; j <= 2; j++) put(edge, i, j);
  put(colour, 0, 0);
}

/* n lines, about as long as each other */
function split(text, n, long) {
  const w = text.split(' ');
  if (n < 2 || w.length < 2) return [text];
  let best = null;
  for (let i = 1; i < w.length; i++) {
    const l = [w.slice(0, i).join(' '), w.slice(i).join(' ')],
      most = Math.max(...l.map(long));
    if (!best || most < best.most) best = { l, most };
  }
  return best.l;
}
/* A picture that is being put together: the paper, the small words on it, and the window the mascots are seen through */
export class Print {
  constructor(w, h) {
    [this.c, this.x] = make(w, h);
    this.w = w;
    this.h = h;
    this.words = [];
  }
  small(text, x, y, { colour = DARK, align = 'left', size = 7.4, most, edge } = {}) {
    if (text) this.words.push({ text, x, y: y - 0.2, colour, align, size, most, edge });
  }
  /* In the title font while it fits, on two lines if need be, and in the other one when it is too long for that. Says how
     many lines it took */
  title(text, x, y, { most = Infinity, lines = 2, align = 'left', step = 16, ...o } = {}) {
    const l = [1, 2].slice(0, lines).map(n => split(text, n, wide));
    const fits = l.find(q => q.every(t => wide(t) <= most));
    if (fits && FOREIGN.test(text)) {
      fits.forEach((t, i) => this.small(t, x, y + i * step, { ...o, align, size: TALL }));
      return fits.length;
    }
    if (fits) {
      fits.forEach((t, i) => title(this.x, t, x, y + i * step, { ...o, align }));
      return fits.length;
    }
    const small = split(text, 2, t => t.length);
    small.forEach((t, i) => this.small(t, x, y - 6 + i * 10, { ...o, align, size: 9.4, most }));
    return 2;
  }
  /* the window: what is behind the mascots, and what lies over them. x, y: where on the paper */
  window(x, y, under, over) {
    this.hole = { x, y, w: under.width, h: under.height, under, over };
  }
}
/* small words on a picture that is k times the size */
export function letter(x, words, k) {
  x.textBaseline = 'alphabetic';
  for (const w of words) {
    x.textAlign = w.align;
    let { size } = w;
    x.font = `700 ${size * k}px ${SMALLS}`;
    const is = x.measureText(w.text).width / k;
    if (w.most && is > w.most) x.font = `700 ${(size *= w.most / is) * k}px ${SMALLS}`;
    if (w.edge) {
      x.strokeStyle = w.edge;
      x.lineWidth = 2 * k;
      x.lineJoin = 'round';
      x.strokeText(w.text, w.x * k, w.y * k);
    }
    x.fillStyle = w.colour;
    x.fillText(w.text, w.x * k, w.y * k);
  }
}
/* All of it at k times the size. cut: the mascots themselves, dx, dy: where they go in the window. to: draw on this
   again */
export function develop(print, k, cut, dx, dy, to) {
  const { hole } = print,
    [c, x] = to || make(print.w * k, print.h * k);
  x.imageSmoothingEnabled = false;
  x.drawImage(print.c, 0, 0, print.w * k, print.h * k);
  if (hole) {
    const see = make(hole.w, hole.h),
      f = k / (print.far || 1); // the window of a small card may look from further away
    see[1].drawImage(hole.under, 0, 0);
    dim(see[1], cut, hole.w, hole.h);
    if (cut) see[1].drawImage(cut, dx, dy);
    if (hole.over) see[1].drawImage(hole.over, 0, 0);
    x.imageSmoothingEnabled = f % 1 > 0;
    x.drawImage(see[0], hole.x * k, hole.y * k, hole.w * f, hole.h * f);
  }
  letter(x, print.words, k);
  return [c, x];
}
