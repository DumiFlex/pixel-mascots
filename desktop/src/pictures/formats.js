/* What a moment can be made into: a postcard, an instant photo, or a collecting card that follows what was caught. Each gives
   a Print (grid.js), and where the mascots go in its window.
     facts   what is written on it: { name, who, kind, date, day, clock, wears, where, seen, nr, line }
     cut     { box, ground }: where they are on their own sheet (cut.js), and the row they stand on there */
import { DARK, Print, box, dots, grain, line, make, mix } from './grid.js';
import { backdrop } from './backdrop.js';
import { SHEET } from './cut.js';

/* Behind them the background, with its ground under their feet. When they are high up, the picture goes up with them.
   paint: what else lies behind them   at(ms): the same picture, that much later */
function behind(w, h, feet, cut, look, top = 6, paint = () => {}) {
  const { box: b, ground } = cut;
  let dy = feet - ground;
  if (b[1] + dy < top) dy = Math.min(top - b[1], h - 4 - b[3]);
  dy = Math.round(dy);
  const at = ms => {
    const c = backdrop({ w, h, feet: ground + dy, ms, ...look });
    paint(c.getContext('2d'));
    return c;
  };
  return { under: at(0), at, dx: Math.round(w / 2 - SHEET.w / 2), dy };
}
const paper = (w, h) => {
  const p = new Print(w, h);
  box(p.x, '#fffdf7', 0, 0, w, h);
  box(p.x, '#e9e3d6', 0, h - 1, w, 1);
  box(p.x, '#e9e3d6', w - 1, 0, 1, h);
  for (const [a, b] of [
    [0, 0],
    [w - 1, 0],
    [0, h - 1],
    [w - 1, h - 1],
  ])
    p.x.clearRect(a, b, 1, 1);
  return p;
};
const wideOf = cut => cut.box[2] - cut.box[0],
  highOf = cut => cut.box[3] - cut.box[1];

export function photo({ facts, cut, look }) {
  const w = wideOf(cut) > 94 ? (wideOf(cut) > 168 ? 254 : 172) : 98,
    h = 100,
    p = paper(w + 18, 140),
    { under, ...at } = behind(w, h, 88, cut, look),
    [over, x] = make(w, h);
  /* light on the glass */
  for (let j = 0; j < h; j++) {
    const a = w * 0.72 - j,
      from = Math.max(0, a);
    if (a + 22 > 0) box(x, '#ffffff26', from, j, Math.round(a + 22 - from));
  }
  /* the picture lies a little deeper than the paper */
  box(p.x, '#c9c2b4', 8, 8, w + 2, 1);
  box(p.x, '#c9c2b4', 8, 8, 1, h + 2);
  p.window(9, 9, under, over);
  const n = p.title(facts.name, p.w / 2, 125, { align: 'center', colour: '#3b3448', most: w, lines: 1 });
  p.small(facts.date, p.w / 2, n > 1 ? 137 : 135, { align: 'center', colour: '#9a92a6', size: n > 1 ? 6.4 : 7.4 });
  return { print: p, ...at };
}

/* a stamp with a face on it, and the mark of the day across it */
function stamp(x, a, b, face, day, ink) {
  const s = 52,
    [c, o] = make(s, s),
    red = '#d8574f';
  box(o, '#fffdf7', 0, 0, s, s);
  for (let i = 2; i < s; i += 4) {
    o.clearRect(i, 0, 2, 1);
    o.clearRect(i, s - 1, 2, 1);
    o.clearRect(0, i, 1, 2);
    o.clearRect(s - 1, i, 1, 2);
  }
  const [q, y] = make(s - 8, s - 8);
  for (let j = 0; j < s - 8; j++)
    for (let i = 0; i < s - 8; i++) box(y, grain(i, j) < (j / (s - 8)) * 0.8 ? mix(red, '#ffffff', 0.22) : red, i, j);
  if (face) y.drawImage(face, Math.round((s - 8 - face.width) / 2), Math.max(3, s - 9 - face.height));
  o.drawImage(q, 4, 4);
  x.drawImage(c, a, b);
  const at = new Set();
  for (const r of [17, 12])
    for (let k = 0; k < 720; k++)
      at.add(
        `${Math.round(a - 19 + r * Math.cos((k / 360) * Math.PI))},${Math.round(b + 26 + r * Math.sin((k / 360) * Math.PI))}`,
      );
  for (let k = 0; k < 4; k++)
    for (let i = 0; i < 46; i++) at.add(`${a + i},${Math.round(b + 17 + k * 6 + 1.6 * Math.sin(i / 3.6))}`);
  x.globalAlpha = 0.8;
  for (const k of at) box(x, ink, ...k.split(',').map(Number));
  x.globalAlpha = 1;
  return { x: a - 19, y: b + 29, day };
}
export function postcard({ facts, cut, look, face }) {
  /* a small one where nobody needs more room, so they aren't lost in it */
  const large = wideOf(cut) > 176 || highOf(cut) > 96,
    [w, h] = large ? [300, 170] : [226, 128],
    who = Math.max(52, Math.min(106, facts.who.length * 4.6)), // about as wide as the names are
    p = paper(w + 16, h + 42),
    { under, ...at } = behind(w, h, h - 16, cut, look, 12),
    [over, x] = make(w, h);
  line(x, '#00000014', 0, 0, w, h);
  const ink = dim(under, w - 90, 10, 60, 44) ? '#d9d4ff' : '#2b2357',
    mark = stamp(x, w - 59, 6, face, facts.day, ink);
  p.window(8, 8, under, over);
  p.small(mark.day, mark.x + 8, mark.y + 8, { align: 'center', colour: ink, size: 6.6 });
  p.title(facts.name, 14, h + 30, { colour: '#3b3448', most: w - 18 - who, lines: 1 });
  p.small(facts.who, w + 2, h + 21, { align: 'right', colour: '#7d758b', size: 8, most: 106 });
  p.small(facts.date, w + 2, h + 31, { align: 'right', colour: '#b0a9ba' });
  return { print: p, ...at };
}
/* whether it is dark there */
function dim(c, x, y, w, h) {
  const { data } = c.getContext('2d').getImageData(x, y, w, h);
  let n = 0;
  for (let i = 0; i < data.length; i += 4) n += data[i] + 2 * data[i + 1] + data[i + 2];
  return n / (w * h) < 460;
}

/* ---- the collecting card ---- */
export const KINDS = {
  everyday: {
    gems: 1,
    a: '#d9b98a',
    b: '#c09a68',
    c: '#f0d9b0',
    d: '#8d6a42',
    plate: '#fff4dc',
    ink: '#4b3626',
    soft: '#8a6a47',
    gem: '#a5784a',
  },
  season: {
    gems: 2,
    a: '#b9c6d8',
    b: '#93a4bd',
    c: '#eef4fb',
    d: '#5e6f8b',
    plate: '#f4f8fd',
    ink: '#2b3550',
    soft: '#5f6f8a',
    gem: '#5f8fd0',
  },
  together: {
    gems: 3,
    a: '#f3c74b',
    b: '#d99a2b',
    c: '#fff0a8',
    d: '#9a6218',
    plate: '#fff7d8',
    ink: '#4a2f10',
    soft: '#8f6720',
    gem: '#e2574c',
  },
  egg: {
    gems: 4,
    a: '#c9a2ff',
    b: '#7f6be0',
    c: '#ffffff',
    d: '#3b2f7d',
    plate: '#1c1846',
    ink: '#ffffff',
    soft: '#cfc6ff',
    gem: '#ffd45e',
  },
};
export const RAINBOW = ['#ff9fb2', '#ffc78f', '#fff0a0', '#a9ecb4', '#9fdcff', '#c3b2ff', '#f5b0f0'];
/* the colour of the edge: metal with stripes of light, or a rainbow */
export const shine = (kind, a, y, long = 100) => {
  const m = KINDS[kind],
    v = ((a + y * 0.9 + 4 * long) % long) / long;
  if (kind !== 'egg') return v < 0.12 || (v > 0.62 && v < 0.68) ? m.c : v < 0.5 ? m.a : m.b;
  const k = Math.floor(v * 7);
  return mix(RAINBOW[k % 7], RAINBOW[(k + 1) % 7], Math.floor((v * 7 - k) * 3) / 3);
};
const GEM = ['..k..', '.kwk.', 'kwcsk', '.ksk.', '..k..'],
  ICONS = {
    when: ['.kkk.', 'kwkwk', 'kwkkk', 'kwwwk', '.kkk.'],
    wears: ['.kkk.', 'kycck', 'kkykk', 'kcyck', 'kkkkk'],
    where: ['.kkk.', 'krrrk', 'krwrk', '.krk.', '..k..'],
    seen: ['kk.kk', 'krkrk', 'krrrk', '.krk.', '..k..'],
  },
  INK = { k: DARK, w: '#ffffff', y: '#ffd45e', c: '#c98647', r: '#e2495b' };

export function card({ facts, cut, look, words }) {
  const m = KINDS[facts.kind],
    egg = facts.kind === 'egg',
    wide = wideOf(cut) > (egg ? 120 : 110),
    tall = !egg && highOf(cut) > 62,
    H = 196,
    p = new Print(wide ? 280 : 140, H),
    { x, w: W } = p,
    iw = W - 16,
    ih = H - 16;
  for (let b = 0; b < H; b++) {
    const k = [3, 1, 1][Math.min(b, H - 1 - b)] || 0;
    box(x, DARK, k, b, W - 2 * k, 1);
  }
  for (let y = 2; y < H - 2; y++)
    for (let a = 2; a < W - 2; a++) {
      const side = Math.min(a, W - 1 - a) - 2,
        end = Math.min(y, H - 1 - y) - 2;
      if ((side >= 5 && end >= 5) || side + end < 2) continue;
      box(x, shine(facts.kind, a, y), a, y);
    }
  const light = mix(m.c, '#ffffff', 0.3);
  box(x, light, 5, 2, W - 10, 1);
  box(x, m.d, 5, H - 3, W - 10, 1);
  box(x, light, 2, 5, 1, H - 10);
  box(x, m.d, W - 3, 5, 1, H - 10);
  line(x, DARK, 7, 7, iw + 2, ih + 2);

  let at,
    ky,
    first,
    to = x; // what is written lies on the paper, or on the picture where that fills the card
  if (egg) {
    const low = highOf(cut) > 78;
    ky = low ? 148 : 136;
    first = low ? 163 : 152;
    const feet = ky - 11;
    const cy = feet - (low ? 70 : 30),
      [rays, y] = make(iw, feet);
    for (let j = 0; j < feet; j++)
      for (let i = 0; i < iw; i++) {
        const d = Math.hypot(i - iw / 2, j - cy);
        if (d >= 92) continue;
        const ray = Math.sin(Math.atan2(j - cy, i - iw / 2) * 10 + 0.6) > 0.1,
          v = Math.floor((1 - d / 92) * 5 + (ray ? 1 : 0)) / 6;
        y.globalAlpha = v * (ray ? 0.5 : 0.32);
        box(y, '#ffdf94', i, j);
      }
    at = behind(iw, ih, feet, cut, look, 24, q => q.drawImage(rays, 0, 0));
    const [over, o] = make(iw, ih);
    to = o;
    o.translate(-8, -8);
    for (const [a, b] of [
      [20, 50],
      [112, 44],
      [30, 98],
      [122, 82],
      [104, 58],
      [16, 72],
    ]) {
      const q = (a / 140) * W;
      box(o, '#ffffff', q, b - 2, 1, 5);
      box(o, '#ffffff', q - 2, b, 5, 1);
    }
    for (let j = ky + 12; j < 188; j++)
      for (let i = 8; i < 8 + iw; i++) box(o, grain(i, j) < 0.85 || j > ky + 16 ? m.plate : m.d, i, j);
    p.window(8, 8, at.under, over);
  } else {
    box(x, m.plate, 8, 8, iw, ih);
    for (let j = 8; j < 8 + ih; j++)
      for (let i = 8; i < 8 + iw; i++) if ((i + j) % 6 === 0 && (i - j + 600) % 6 === 0) box(x, mix(m.plate, m.a, 0.35), i, j);
    const w = W - 26,
      h = tall ? 112 : 82;
    ky = tall ? 144 : 114;
    first = tall ? 160 : 130;
    at = behind(w, h, Math.round(h * (tall ? 0.94 : 0.88)), cut, look);
    const [over, o] = make(w, h);
    if (facts.kind !== 'everyday')
      for (let j = 0; j < h; j++) {
        const a = Math.round(w * 0.72 - j * 0.6),
          gold = facts.kind === 'together';
        for (let q = 0; q < (gold ? 26 : 14); q++) box(o, `${gold ? RAINBOW[Math.floor(q / 4) % 7] : '#ffffff'}29`, a + q, j);
        box(o, '#ffffff29', a + 32, j, 2);
      }
    line(x, DARK, 12, 29, w + 2, h + 2);
    line(x, m.c, 11, 28, w + 4, h + 4);
    p.window(13, 30, at.under, over);
  }
  const { x: page } = p;
  p.x = to; // a title on the picture lies on it, not under it
  p.title(facts.name, 14, egg ? 25 : 24, {
    colour: m.ink,
    edge: egg ? m.plate : undefined,
    most: W - 28,
    lines: egg ? 2 : 1,
  });
  p.x = page;
  const side = egg ? 12 : 16;
  box(to, DARK, side, ky, W - 2 * side, 12);
  box(to, egg ? m.plate : m.d, side + 1, ky + 1, W - 2 * side - 2, 10);
  if (!egg) box(to, mix(m.d, m.a, 0.5), side + 1, ky + 1, W - 2 * side - 2, 1);
  p.small(facts.who, W / 2, ky + 9, { align: 'center', colour: egg ? m.gem : '#ffffff', most: W - 2 * side - 8 });

  const rows = [
    ['when', `${facts.day}, ${facts.clock}`],
    ...(egg
      ? first < 160
        ? [['seen', facts.seen]]
        : []
      : tall
        ? []
        : [
            ['wears', facts.wears],
            ['where', facts.where],
          ]),
  ].filter(r => r[1]);
  rows.forEach(([k, v], i) => {
    const y = first + i * 11;
    dots(to, ICONS[k], INK, 15, y);
    p.small(words[k], 23, y + 6, { colour: m.soft });
    p.small(v, W - 15, y + 6, { align: 'right', colour: m.ink, most: W - 74 });
    if (!egg && i < rows.length - 1) for (let q = 15; q < W - 15; q += 2) box(to, mix(m.plate, m.a, 0.7), q, y + 8);
  });
  if (!egg && !tall && facts.line) {
    box(to, m.a, 14, H - 32, W - 28, 1);
    p.small(facts.line, W / 2, H - 23, { align: 'center', colour: m.soft, most: W - 30 });
  }
  for (let i = 0; i < m.gems; i++) dots(to, GEM, { ...INK, c: m.gem, s: mix(m.gem, '#000000', 0.25) }, 14 + i * 7, H - 17);
  p.small(words[facts.kind], 18 + m.gems * 7, H - 12, { colour: egg ? m.gem : m.d });
  p.small(facts.nr, W - 14, H - 12, { align: 'right', colour: m.soft });
  return { print: p, ...at };
}
/* a small one for the pockets of the book */
export function little({ facts, cut, look }) {
  const m = KINDS[facts.kind],
    W = wideOf(cut) > 112 ? 186 : 88, // a wide one takes two pockets
    p = new Print(W, 132),
    s = [1, 1.5, 2, 3].find(q => wideOf(cut) <= (W - 10) * q && highOf(cut) <= 74 * q) || 3;
  box(p.x, DARK, 1, 0, W - 2, 132);
  box(p.x, DARK, 0, 1, W, 130);
  for (let y = 1; y < 131; y++)
    for (let a = 1; a < W - 1; a++) if (a < 5 || a > W - 6 || y < 5 || y > 126) box(p.x, shine(facts.kind, a, y, 60), a, y);
  box(p.x, DARK, 5, 5, W - 10, 122);
  box(p.x, m.plate, 6, 6, W - 12, 120);
  box(p.x, DARK, 6, 92, W - 12, 1);
  /* who doesn't fit is looked at from further away: the whole window shows more, and then it is made smaller */
  const at = behind((W - 12) * s, 86 * s, Math.round(76 * s), cut, look);
  p.window(6, 6, at.under);
  p.far = s;
  p.small(facts.name, W / 2, 107, { align: 'center', colour: m.ink, size: 8.6, most: W - 18 });
  p.small(facts.date, W / 2, 119, { align: 'center', colour: m.soft, size: 7 });
  return { print: p, ...at };
}
export const FORMATS = { postcard, photo, card };
