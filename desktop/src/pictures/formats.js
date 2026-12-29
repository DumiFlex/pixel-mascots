/* What a moment can be made into: a postcard, an instant photo, or a collecting card that follows what was caught. Each gives
   a Print (grid.js), and where the mascots go in its window.
     facts   what is written on it: { name, who, kind, date, day, clock, wears, where, nr }
     cut     { box, ground }: where they are on their own sheet (cut.js), and the row they stand on there */
import { DARK, Print, box, dots, grain, line, make, mix, wide } from './grid.js';
import { backdrop } from './backdrop.js';
import { SHEET } from './cut.js';
import { BLUE, CREAM, RED, around, stripes } from './airmail.js';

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
const paper = (w, h, colour = '#fffdf7', low = '#e9e3d6') => {
  const p = new Print(w, h);
  box(p.x, colour, 0, 0, w, h);
  box(p.x, low, 0, h - 1, w, 1);
  box(p.x, low, w - 1, 0, 1, h);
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

/* a stamp, as large as whoever is on it */
function stamp(x, a, b, face) {
  const w = face.width + 14,
    h = face.height + 13,
    red = '#e8857a',
    [c, o] = make(w, h),
    [edge, e] = make(w, h);
  box(o, '#ffffff', 0, 0, w, h);
  for (let i = 2; i < w - 1; i += 4) for (const j of [0, h - 1]) o.clearRect(i, j, 2, 1);
  for (let j = 2; j < h - 1; j += 4) for (const i of [0, w - 1]) o.clearRect(i, j, 1, 2);
  for (let j = 3; j < h - 3; j++)
    for (let i = 3; i < w - 3; i++) box(o, grain(i, j) < (j / h) * 0.8 ? mix(red, '#ffffff', 0.25) : red, i, j);
  line(o, mix(red, '#000000', 0.25), 3, 3, w - 6, h - 6);
  o.drawImage(face, 7, h - 6 - face.height);
  /* its shape in brown all around it, a bit more of it below */
  e.drawImage(c, 0, 0);
  e.globalCompositeOperation = 'source-in';
  box(e, '#b79f74', 0, 0, w, h);
  for (const [i, j] of [
    [1, 0],
    [-1, 0],
    [0, -1],
    [1, 1],
    [0, 2],
    [1, 2],
  ])
    x.drawImage(edge, a + i, b + j);
  x.drawImage(c, a, b);
}
/* the mark of the day. It ends at `most`, so it never lies on who is on the stamp */
function mark(p, cx, cy, day, most) {
  const ink = '#4a4a8c',
    at = new Set();
  for (const r of [17, 12])
    for (let k = 0; k < 720; k++)
      at.add(`${Math.round(cx + r * Math.cos((k / 360) * Math.PI))},${Math.round(cy + r * Math.sin((k / 360) * Math.PI))}`);
  p.x.globalAlpha = 0.75;
  for (const [a, b] of [...at].map(k => k.split(',').map(Number))) if (a < most) box(p.x, ink, a, b);
  p.x.globalAlpha = 1;
  p.small(day, cx, cy + 2.6, { align: 'center', colour: ink, size: 6.6 });
}
/* Nothing lies on the picture: the stamp, the mark and the words have a strip of their own below it */
export function postcard({ facts, cut, look, face }) {
  /* a small one where nobody needs more room, so they aren't lost in it */
  const large = wideOf(cut) > 200 || highOf(cut) > 104,
    [w, h] = large ? [300, 170] : [226, 128],
    p = paper(w + 16, h + 82, '#fbf1dc', '#dccfb4'),
    { under, ...at } = behind(w, h, h - 16, cut, look),
    [over, x] = make(w, h);
  line(x, '#00000014', 0, 0, w, h);
  p.window(8, 8, under, over);
  const left = p.w - 9 - (face ? face.width + 14 : 0),
    cx = left - 12,
    most = cx - 36;
  if (face) stamp(p.x, left, h + 11 + Math.round((53 - face.height) / 2), face);
  mark(p, cx, h + 44, facts.day, left + 6);
  p.title(facts.name, 14, h + 32, { colour: '#3b3448', most });
  p.small(facts.who, 14, h + 64, { colour: '#6d6478', size: 8, most });
  p.small(`${facts.date}, ${facts.where}`, 14, h + 74, { colour: '#978b86', most });
  return { print: p, ...at };
}

/* The same with an edge that says who comes with it, see airmail.js. visit: what it says */
export function airmail({ visit, ...o }) {
  const card = postcard(o),
    { print: q } = card,
    a = around(q.w, q.h),
    p = new Print(a.w, a.h),
    ink = c => `rgb(${c.join()})`;
  box(p.x, ink(BLUE), 0, 0, a.w, a.h);
  box(p.x, ink(CREAM), 6, 6, a.w - 12, a.h - 12);
  stripes(visit, a.cells).forEach((s, i) => box(p.x, ink([RED, CREAM, BLUE][s]), ...a.cells[i]));
  p.x.drawImage(q.c, a.x, a.y);
  p.hole = { ...q.hole, x: q.hole.x + a.x, y: q.hole.y + a.y };
  p.words = q.words.map(w => ({ ...w, x: w.x + a.x, y: w.y + a.y }));
  return { ...card, print: p };
}

/* ---- the collecting card ---- */
/* All of them have the same things in the same places. How rare one is shows in its colours, its edge and its stars.
   stars   a, b, c, d: the metal of the edge, from it and lighter and darker   head, low: the band with the name
   plate, ink, soft: the paper, and what is written on it */
export const KINDS = {
  everyday: {
    stars: 1,
    a: '#d9b98a',
    b: '#c09a68',
    c: '#f0d9b0',
    d: '#8d6a42',
    head: '#9a6f45',
    low: '#7d5733',
    plate: '#fff6e2',
    ink: '#4b3626',
    soft: '#8a6a47',
  },
  season: {
    stars: 2,
    a: '#b9c6d8',
    b: '#93a4bd',
    c: '#eef4fb',
    d: '#5e6f8b',
    head: '#5b7fae',
    low: '#44628c',
    plate: '#f4f8fd',
    ink: '#2b3550',
    soft: '#5f6f8a',
  },
  together: {
    stars: 3,
    a: '#f3c74b',
    b: '#d99a2b',
    c: '#fff0a8',
    d: '#9a6218',
    head: '#c9801c',
    low: '#a05f10',
    plate: '#fff7d8',
    ink: '#4a2f10',
    soft: '#8f6720',
  },
  egg: {
    stars: 4,
    a: '#c9a2ff',
    b: '#7f6be0',
    c: '#ffffff',
    d: '#4b3b96',
    head: '#6a4fc4',
    low: '#4b3699',
    plate: '#f7f1ff',
    ink: '#33265f',
    soft: '#77679f',
  },
};
const STARS = Math.max(...Object.values(KINDS).map(k => k.stars));
export const RAINBOW = ['#ff9fb2', '#ffc78f', '#fff0a0', '#a9ecb4', '#9fdcff', '#c3b2ff', '#f5b0f0'];
/* the colour of the edge: metal with stripes of light, or a rainbow */
export const shine = (kind, a, y, long = 100) => {
  const m = KINDS[kind],
    v = ((a + y * 0.9 + 4 * long) % long) / long;
  if (kind !== 'egg') return v < 0.12 || (v > 0.62 && v < 0.68) ? m.c : v < 0.5 ? m.a : m.b;
  const k = Math.floor(v * 7);
  return mix(RAINBOW[k % 7], RAINBOW[(k + 1) % 7], Math.floor((v * 7 - k) * 3) / 3);
};
const STAR = ['...k...', '..kyk..', 'kkkykkk', 'kyyyyyk', '.kyyyk.', '.kykyk.', 'kkk.kkk'];

/* the light on a card that isn't an ordinary one: white, or a rainbow */
function gloss(x, w, h, kind) {
  if (kind === 'everyday') return;
  for (let j = 0; j < h; j++) {
    const a = Math.round(w * 0.72 - j * 0.6);
    if (kind === 'season') box(x, '#ffffff29', a, j, 14);
    else for (let q = 0; q < 26; q++) box(x, `${RAINBOW[Math.floor(q / 4) % 7]}26`, a + q, j);
    box(x, '#ffffff29', a + 32, j, 2);
  }
  if (kind !== 'egg') return;
  for (const [a, b] of [
    [0.1, 0.2],
    [0.88, 0.14],
    [0.8, 0.62],
    [0.14, 0.66],
    [0.62, 0.1],
  ]) {
    const [q, r] = [Math.round(a * w), Math.round(b * h)];
    box(x, '#ffffff', q, r - 2, 1, 5);
    box(x, '#ffffff', q - 2, r, 5, 1);
  }
}
/* rays behind an easter egg, from row cy */
function rays(w, h, cy) {
  const [c, x] = make(w, h);
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const d = Math.hypot(i - w / 2, j - cy);
      if (d >= 92) continue;
      const ray = Math.sin(Math.atan2(j - cy, i - w / 2) * 10 + 0.6) > 0.1,
        v = Math.floor((1 - d / 92) * 5 + (ray ? 1 : 0)) / 6;
      x.globalAlpha = v * (ray ? 0.5 : 0.3);
      box(x, '#ffdf94', i, j);
    }
  return c;
}
export function card({ facts, cut, look, words }) {
  const { kind } = facts,
    m = KINDS[kind],
    tall = Math.max(0, highOf(cut) - 92), // the card grows with them, and all else stays where it is
    W = wideOf(cut) > 114 ? 280 : 140,
    H = 214 + tall,
    p = new Print(W, H),
    { x } = p,
    w = W - 16,
    h = 108 + tall;
  for (let b = 0; b < H; b++) {
    const k = [3, 1, 1][Math.min(b, H - 1 - b)] || 0;
    box(x, DARK, k, b, W - 2 * k, 1);
  }
  for (let y = 2; y < H - 2; y++)
    for (let a = 2; a < W - 2; a++) {
      const side = Math.min(a, W - 1 - a) - 2,
        end = Math.min(y, H - 1 - y) - 2;
      if ((side >= 5 && end >= 5) || side + end < 2) continue;
      box(x, shine(kind, a, y), a, y);
    }
  const light = mix(m.c, '#ffffff', 0.3);
  box(x, light, 5, 2, W - 10, 1);
  box(x, m.d, 5, H - 3, W - 10, 1);
  box(x, light, 2, 5, 1, H - 10);
  box(x, m.d, W - 3, 5, 1, H - 10);
  line(x, DARK, 7, 7, w + 2, H - 14);
  box(x, m.plate, 8, 8, w, H - 16);

  /* its name */
  box(x, m.head, 8, 8, w, 19);
  box(x, mix(m.head, '#ffffff', 0.3), 8, 8, w, 1);
  box(x, m.low, 8, 27, w, 2);
  box(x, DARK, 8, 29, w, 1);
  /* one line, however long it is */
  const on = { colour: '#ffffff', align: 'center', most: w - 8 };
  if (wide(facts.name) > w - 8) p.small(facts.name, W / 2, 22, { ...on, size: 11.5 });
  else p.title(facts.name, W / 2, 24, on);

  /* the picture */
  const feet = h - 14,
    behindIt = kind === 'egg' && rays(w, h, feet - Math.min(70, 8 + highOf(cut) / 2)),
    { under, ...at } = behind(w, h, feet, cut, look, 6, y => behindIt && y.drawImage(behindIt, 0, 0)),
    [over, o] = make(w, h);
  gloss(o, w, h, kind);
  p.window(8, 30, under, over);

  /* who, when, where, and what they wear */
  let y = 30 + h;
  box(x, DARK, 8, y, w, 1);
  box(x, mix(m.plate, m.a, 0.55), 8, y + 1, w, 12);
  p.small(facts.who, W / 2, y + 9.6, { align: 'center', colour: m.ink, size: 8, most: w - 10 });
  y += 24;
  [
    ['when', `${facts.day}, ${facts.clock}`],
    ['where', facts.where],
    ['wears', facts.wears],
  ].forEach(([k, v], i) => {
    if (i) for (let q = 15; q < W - 15; q += 2) box(x, mix(m.plate, m.a, 0.6), q, y - 8);
    p.small(words[k], 15, y, { colour: m.soft });
    p.small(v, W - 15, y, { align: 'right', colour: m.ink, most: W - 62 });
    y += 11;
  });

  /* how rare */
  const none = mix(m.plate, m.a, 0.45);
  for (let i = 0; i < STARS; i++)
    dots(x, STAR, i < m.stars ? { k: DARK, y: '#ffcf3f' } : { k: none, y: none }, 14 + i * 9, H - 20);
  p.small(words[kind], 53, H - 13, { colour: m.ink });
  p.small(facts.nr, W - 14, H - 13, { align: 'right', colour: m.soft });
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
export const FORMATS = { postcard, airmail, photo, card };
