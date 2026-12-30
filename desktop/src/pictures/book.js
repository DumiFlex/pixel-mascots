/* The book your moments are kept in: the cover, a page for every day, and pockets for the cards of each mascot. Drawn on the same
   grid as the pictures. A page is a list of what lies on it, from the bottom to the top. */
import { paint, still } from '../../../player/index.js';
import { ICONS, INKS } from './icons.js';
import { month, weekday } from '../dates.js';
import { show } from './show.js';
import { DARK, Print, box, dice, dim, dots, grain, letter, line, make, measure, mix } from './grid.js';

export const INK = '#4a3a30',
  SOFT = '#94806a';
const PAPER = '#fdf4df',
  SHADE = '#eddfc1',
  RULE = '#e3d3b2',
  LEATHER = ['#5b2c22', '#7d4030', '#96523d', '#b06b50'],
  GOLD = ['#8a5a1c', '#d59a34', '#f5cf6b', '#fff0b3'];
export const BOOK = { w: 736, h: 452, x: 10, y: 48, wide: 690, tall: 384 };
const { x: BX, y: BY, wide: BW, tall: BH } = BOOK,
  PX = BX + 16,
  PY = BY + 10,
  PW = 329, // a page
  PH = BH - 22,
  MID = PX + PW;
export const PAGE = { x: PX, y: PY, w: PW, h: PH };
export const LEFT = PX + 18,
  RIGHT = MID + 20;

/* a mascot in its own picture, and the box around it. wear: what it has on. Standing there it has no smoke, which would count as part
   of it: a stamp cut off at 48 pixels would show Nook's smoke and no face */
export function drawn(pack, id, f, wear = pack.wear[0].id, colour = pack.colours[0]?.id) {
  if (!pack.anims[id]) id = [pack.states.idle].flat(2).find(x => pack.anims[x]);
  const [c, g] = make(pack.W, pack.H),
    stands = [pack.states.idle].flat(2).includes(id);
  paint(
    c,
    pack.W,
    pack.H,
    stands
      ? still(pack, wear, colour, { id, f, dir: -1, solo: 1 })
      : pack.draw(id, f, { dir: -1, ...pack.dress?.(wear, colour), solo: 1 }),
  );
  const { data } = g.getImageData(0, 0, pack.W, pack.H);
  let [a, b, r, d] = [pack.W, pack.H, 0, 0];
  for (let y = 0, i = 3; y < pack.H; y++)
    for (let x = 0; x < pack.W; x++, i += 4)
      if (data[i] > 90) {
        a = Math.min(a, x);
        r = Math.max(r, x + 1);
        b = Math.min(b, y);
        d = y + 1;
      }
  return [c, data, [a, b, r, d]];
}
/* cut to size, or only the top of it */
export function pose(pack, id, f, wear, part, colour) {
  const [c, , box] = drawn(pack, id, f, wear, colour);
  let [a, b, r, d] = box;
  if (part) {
    a += Math.round(part[0] * (r - a));
    r = a + Math.min(part[1], r - a);
    b += part[3] || 0;
    d = Math.min(d, b + part[2]);
  }
  const [o, x] = make(r - a, d - b);
  x.drawImage(c, -a, -b);
  return o;
}
/* the top of a mascot, for a place of w by h: from the tip of its hat down, without what floats beside it (smoke, notes, a hat in
   the air). Who is wider than the place shows its face, which is on the left */
export function head(pack, w, h, wear, colour) {
  const all = pose(pack, 'idle', 0, wear, undefined, colour),
    { width: W, height: H } = all,
    { data } = all.getContext('2d').getImageData(0, 0, W, H),
    of = new Int32Array(W * H);
  let best = [0];
  for (let i = 0, n = 0; i < W * H; i++) {
    if (of[i] || data[i * 4 + 3] <= 90) continue;
    const l = [i];
    of[i] = ++n;
    for (const q of l)
      for (const [a, b] of [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ]) {
        const x = (q % W) + a,
          y = Math.floor(q / W) + b,
          k = y * W + x;
        if (x < 0 || y < 0 || x >= W || y >= H || of[k] || data[k * 4 + 3] <= 90) continue;
        of[k] = n;
        l.push(k);
      }
    if (l.length > best.length) best = l;
  }
  const xs = best.map(q => q % W),
    ys = best.map(q => Math.floor(q / W)),
    [a, b] = [xs, ys].map(l => l.reduce((m, v) => Math.min(m, v))),
    [e, f] = [xs, ys].map(l => l.reduce((m, v) => Math.max(m, v)) + 1),
    [c, x] = make(Math.min(w, e - a), Math.min(h, f - b));
  x.drawImage(all, -a, -b);
  return c;
}
/* whether its outline says nothing: a picture that fills its whole box, such as somebody in front of a screen */
export const blank = c => {
  const { data } = c.getContext('2d').getImageData(0, 0, c.width, c.height);
  let n = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] > 90) n++;
  return n > c.width * c.height * 0.8;
};
const flat = (from, colour) => {
  const [c, x] = make(from.width, from.height);
  x.drawImage(from, 0, 0);
  x.globalCompositeOperation = 'source-in';
  box(x, colour, 0, 0, c.width, c.height);
  return c;
};
/* a box without its four corners */
export const soft = (x, colour, a, b, w, h, k = 1) => {
  for (let i = 0; i < k; i++) {
    box(x, colour, a + k - i, b + i, w - 2 * (k - i), 1);
    box(x, colour, a + k - i, b + h - 1 - i, w - 2 * (k - i), 1);
  }
  box(x, colour, a, b + k, w, h - 2 * k);
};
/* the shadow of something that lies on the paper */
export const under = (x, a, b, w, h, d = 3) => {
  for (let i = 1; i <= d; i++) box(x, `rgba(94,62,30,${0.2 - i * 0.045})`, a + i, b + i, w, h);
};

function leather(x, a, b, w, h) {
  soft(x, DARK, a, b, w, h, 3);
  soft(x, LEATHER[1], a + 2, b + 2, w - 4, h - 4, 2);
  const r = dice(5);
  for (let i = 0; i < (w * h) / 26; i++) {
    const p = a + 3 + r() * (w - 8),
      q = b + 3 + r() * (h - 6);
    box(x, r() > 0.5 ? mix(LEATHER[1], LEATHER[2], 0.45) : mix(LEATHER[1], LEATHER[0], 0.35), p, q, r() > 0.6 ? 2 : 1, 1);
  }
  box(x, LEATHER[3], a + 4, b + 2, w - 8, 1);
  box(x, LEATHER[2], a + 3, b + 3, w - 6, 1);
  box(x, LEATHER[2], a + 2, b + 4, 1, h - 8);
  box(x, LEATHER[0], a + 3, b + h - 4, w - 6, 2);
  box(x, LEATHER[0], a + w - 4, b + 4, 2, h - 8);
}
/* gold on a corner of the cover. i, j: which way it points */
function corner(x, a, b, i, j, n = 26) {
  for (let q = 0; q < n; q++)
    for (let p = 0; p < n - q; p++) {
      if (p + q < 3) continue;
      const edge = p + q > n - 4 || p < 2 || q < 2,
        v = (p + q * 2) / (n * 1.5);
      box(
        x,
        p + q > n - 3
          ? DARK
          : edge
            ? GOLD[2]
            : p === q + 3 || p === q + 4
              ? GOLD[3]
              : v < 0.32
                ? mix(GOLD[1], GOLD[2], 0.5)
                : GOLD[1],
        a + i * p,
        b + j * q,
      );
    }
  for (const [p, q] of [
    [7, 7],
    [15, 4],
    [4, 15],
  ]) {
    box(x, GOLD[0], a + i * p - 1, b + j * q - 1, 3, 3);
    box(x, GOLD[3], a + i * p, b + j * q);
  }
}
const stitches = (x, a, b, w, h) => {
  for (let i = a; i < a + w - 4; i += 7)
    for (const y of [b, b + h]) (box(x, '#e8b98a', i, y, 4, 1), box(x, LEATHER[0], i, y + 1, 4, 1));
  for (let j = b + 3; j < b + h - 4; j += 7)
    for (const y of [a, a + w]) (box(x, '#e8b98a', y, j, 1, 4), box(x, LEATHER[0], y + 1, j, 1, 4));
};

/* what lies on it, what lies over that, and the places that can be pressed */
function layers(p) {
  p.lies = [];
  p.spots = [];
  p.over = make(p.w, p.h)[0];
  p.top = p.over.getContext('2d');
}
/* lit: the part of it that lights up when it is pointed at, [left, top, right, bottom] in from its edges. Not over an outline, and
   not beside what is drawn there. fold: the side the corner of a page is folded on */
export const spot = (p, does, x, y, w, h, label, more) => p.spots.push({ does, x, y, w, h, label, ...more });

/* ---- the open book, with nothing on it yet ---- */
/* the tabs at its side: the colour, the icon, and how far left that begins */
export const GREEN = '#5c9a63';
const TABS = {
  days: ['#d9534a', ['.w...w.', 'wwwwwww', 'w.....w', 'w.w.w.w', 'w.....w', 'w.w.w.w', 'wwwwwww'], 0],
  cards: ['#4f83cc', ['..wwwww', '..w...w', 'wwwww.w', 'w...w.w', 'w...w.w', 'w...www', 'wwwww..'], 0],
  stories: [GREEN, ['.wwwwww..', 'w.w....w.', '.ww....w.', '..w.w..w.', '..w..w.ww', '..w.....w', '..wwwwww.'], 1],
  thanks: ['#c98a2b', ['.ww.ww.', 'wwwwwww', 'wwwwwww', 'wwwwwww', '.wwwww.', '..www..', '...w...'], 0],
};
/* half: only one page is seen at a time, and each of them gets its own fold then (one.js) */
/* A page takes a while where there is no browser. So these stop now and then, and whoever draws there gives the others a turn
   (album.js); `whole` goes on until it is done */
export const whole = steps => {
  let q;
  do q = steps.next();
  while (!q.done);
  return q.value;
};
export function* open(tab, t, half, news) {
  const p = new Print(BOOK.w, BOOK.h),
    { x } = p;
  layers(p);
  p.news = news;
  /* its shadow on whatever is behind it */
  for (let i = 5; i > 0; i--) soft(x, 'rgba(24,16,40,.07)', BX - 2, BY + i + 3, BW + 4, BH + 1, 3);
  (news?.tabs || ['days', 'cards']).forEach((k, i) => {
    const on = k === tab,
      y = BY + 26 + i * 50,
      w = on ? 34 : 27,
      [c, icon, at] = TABS[k];
    soft(x, DARK, BX + BW - 6, y, w + 6, 40, 2);
    soft(x, c, BX + BW - 6, y + 1, w + 5, 38, 2);
    box(x, mix(c, '#ffffff', 0.4), BX + BW, y + 1, w - 3, 1);
    box(x, mix(c, '#000000', 0.25), BX + BW, y + 38, w - 3, 1);
    for (let q = 0; q < 5; q++) box(x, `rgba(20,10,20,${0.3 - q * 0.05})`, BX + BW + q, y + 1, 1, 38);
    dots(x, icon, { w: '#ffffff' }, BX + BW + (on ? 12 : 9) - at, y + 8);
    spot(p, { tab: k }, BX + BW, y, w, 40, told(t, t(`book_${k}`), news?.[k]), { on, lit: [0, 1, 1, 1] });
    p.small(t(`book_${k}`), BX + BW + (on ? 16 : 13), y + 28, {
      colour: '#ffffff',
      align: 'center',
      size: 7.6,
      most: on ? 34 : 30,
    });
    mark(p, BX + BW + w - 7, y + 3, news?.[k]);
  });
  yield;
  leather(x, BX, BY, BW, BH);
  yield;
  for (const [a, b, i, j] of [
    [BX + 2, BY + 2, 1, 1],
    [BX + BW - 3, BY + 2, -1, 1],
    [BX + 2, BY + BH - 3, 1, -1],
    [BX + BW - 3, BY + BH - 3, -1, -1],
  ])
    corner(x, a, b, i, j, 22);
  /* the pages lie on each other */
  for (let i = 4; i >= 0; i--) {
    box(x, i % 2 ? '#c9b48a' : '#f3e6c6', PX - i * 2, PY + i, PW * 2 + i * 4, PH);
    box(x, '#a58c62', PX - i * 2, PY + i + PH - 1, PW * 2 + i * 4, 1);
  }
  box(x, PAPER, PX, PY, PW * 2, PH);
  const r = dice(11);
  for (let i = 0; i < 900; i++)
    box(x, r() > 0.5 ? '#f8ebcf' : '#fffaeb', PX + r() * (PW * 2 - 2), PY + r() * (PH - 1), r() > 0.7 ? 2 : 1, 1);
  /* it bends down towards the middle, and is a little darker at the edges */
  yield;
  for (let y = 0; y < PH; y++) {
    if (y % 100 === 99) yield;
    for (let i = 0; i < 30; i++) {
      const v = (1 - i / 30) ** 2;
      for (const a of half ? [] : [MID - 1 - i, MID + i])
        if (v > grain(a, y) * 1.15) box(x, i < 2 ? '#cbb185' : i < 6 ? '#e2cfa8' : '#f3e6c8', a, PY + y);
      if (i < 10)
        for (const a of [PX + i, PX + PW * 2 - 1 - i]) if ((1 - i / 10) * 0.55 > grain(a, y)) box(x, '#f3e5c5', a, PY + y);
    }
  }
  if (half) return p;
  for (let y = 0; y < PH; y += 1) box(x, '#a98a5c', MID, PY + y);
  for (let i = 0; i < 4; i++) {
    const y = PY + 40 + i * 92;
    box(x, '#fff8e6', MID - 1, y, 3, 14);
    box(x, '#c5aa7c', MID + 2, y, 1, 14);
  }
  return p;
}
export function ribbon(p, colour = '#c8414b', a = MID - 14) {
  p.ribbon = colour;
  const { top: x } = p,
    end = BY + BH + 14;
  for (let y = PY - 1; y < end; y++) {
    const s = 0,
      cut = Math.max(0, y - end + 5);
    for (let i = 0; i < 9; i++) {
      if (Math.abs(i - 4) < cut) continue;
      box(x, i < 1 || i > 7 ? mix(colour, '#000000', 0.32) : i < 3 ? mix(colour, '#ffffff', 0.24) : colour, a + i + s, y);
    }
    if (y < PY + PH) box(p.x, 'rgba(94,62,30,.16)', a + 9 + s, y, 2, 1);
  }
}

/* ---- what holds things on a page ---- */
const TAPES = {
  stripes: (i, j) => ((i + j) % 8 < 4 ? '#f2a6b0' : '#fbd9dc'),
  dots: (i, j) => ((i % 7 === 3 && j % 6 === 2) || (i % 7 === 0 && j % 6 === 5) ? '#ffffff' : '#8fc6b4'),
  check: (i, j) => ['#f7dc8b', '#eebf5e', '#f2cd74'][(Math.floor(i / 3) % 2) + (Math.floor(j / 3) % 2)],
  snow: (i, j) => ((i % 9 === 4 && j > 2 && j < 8) || (j === 5 && i % 9 > 1 && i % 9 < 7) ? '#ffffff' : '#7fa7dd'),
};
export function tape(p, a, b, w = 40, kind = 'stripes') {
  const h = 11,
    { top: x } = p;
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      if ((i === 0 || i === w - 1) && j % 2) continue;
      x.globalAlpha = 0.9;
      box(
        x,
        j === 0
          ? mix(TAPES[kind](i, j), '#ffffff', 0.4)
          : j === h - 1
            ? mix(TAPES[kind](i, j), '#6b4a3a', 0.25)
            : TAPES[kind](i, j),
        a + i,
        b + j,
      );
    }
  x.globalAlpha = 1;
}
export function corners(p, a, b, w, h, colour = '#3b3448') {
  const n = 13;
  for (const [u, v, i, j] of [
    [a - 2, b - 2, 1, 1],
    [a + w + 1, b - 2, -1, 1],
    [a - 2, b + h + 1, 1, -1],
    [a + w + 1, b + h + 1, -1, -1],
  ])
    for (let q = 0; q < n; q++)
      for (let k = 0; k < n - q; k++) box(p.top, k + q > n - 3 ? mix(colour, '#ffffff', 0.35) : colour, u + i * k, v + j * q);
}
export function clip(p, a, b) {
  const l = [
      '..kkkkk..',
      '.kssssdk.',
      'ksdkkksdk',
      'ksk...ksk',
      'kskkk.ksk',
      'ksksk.ksk',
      'ksksk.ksk',
      'ksksk.ksk',
      'ksksk.ksk',
      'ksksk.ksk',
      'ksksk.ksk',
      'ksksk.ksk',
    ],
    end = ['ksksk.ksk', 'kskskkksk', '.k.ksssk.', '....kkk..'];
  dots(p.top, [...l, ...end], { k: '#54607c', s: '#dfe7f5', d: '#a9b6d0' }, a, b);
}

/* lay: { print, dx, dy } from formats.js, cut: the mascots */
function put(p, laid, cut, x, y) {
  under(p.x, x + 1, y + 1, laid.print.w - 2, laid.print.h - 2);
  p.lies.push({ laid, cut, x, y });
}
const FLAKE = [
  '....w....',
  '.w..w..w.',
  '..w.w.w..',
  '...www...',
  'wwwwwwwww',
  '...www...',
  '..w.w.w..',
  '.w..w..w.',
  '....w....',
];
/* a twig of a fir with something on it, over the corner of the page */
function twig(p, a, b) {
  const { top: x } = p,
    r = dice(3);
  for (let i = 0; i < 74; i++) {
    const X = a - i,
      Y = b + Math.round(i * 0.3 + 3 * Math.sin(i / 16));
    for (const s of [-1, 1]) {
      const n = 5 + Math.floor(r() * 5) - Math.floor(i / 20);
      if (i % 2)
        for (let k = 1; k < n; k++)
          box(x, k > n - 3 ? '#58a37c' : k % 3 ? '#2f7a5c' : '#24614c', X - Math.round(k * 0.8), Y + s * k);
    }
    box(x, '#7a4f36', X, Y, 1, 2);
  }
  for (const [i, j, c] of [
    [16, 12, '#e2574c'],
    [40, 17, '#f0b93f'],
    [60, 22, '#5f8fd0'],
  ]) {
    box(x, '#8a6a47', a - i + 3, b + j - 3, 1, 3);
    soft(x, DARK, a - i - 1, b + j - 1, 9, 9, 2);
    soft(x, c, a - i, b + j, 7, 7, 2);
    box(x, mix(c, '#ffffff', 0.65), a - i + 1, b + j + 2, 2, 2);
    box(x, mix(c, '#000000', 0.25), a - i + 2, b + j + 6, 4, 1);
  }
}
/* somebody walked over the page: which feet, and from where to where */
const FEET = {
  gus: ['...o...', 'o..o..o', 'o..o..o', 'ooooooo', '.ooooo.', '..ooo..', '...o...'],
  bruno: ['..o.o..', 'o.o.o.o', 'o.....o', '..ooo..', '.ooooo.', '.ooooo.', '..o.o..'],
  rollo: ['.oo.oo.', '.oo.oo.', '..o.o..', '..ooo..', '...oo..', '...o...', '.......'],
};
function steps(p, id, a, b, n, colour = '#e4d2ab') {
  for (let i = 0; i < n; i++) {
    const l = (FEET[id] || FEET.bruno).map(r => r);
    /* walking to the right: the foot is turned */
    const turned = l[0].split('').map((_, q) =>
      l
        .map(r => r[q])
        .reverse()
        .join(''),
    );
    dots(p.x, turned, { o: colour }, a + i * 12, b + (i % 2 ? 6 : 0) - Math.round(4 * Math.sin(i / 3)));
  }
}

/* the same for who listens to the page */
const told = (t, word, n) => (n ? `${word}. ${t(n > 1 ? 'book_new_n' : 'book_new_1', { n })}` : word);
/* it leads to something new: n of them. a, b: the corner it hangs over */
export function mark(p, a, b, n) {
  if (!n) return;
  soft(p.top, DARK, a - 8, b - 6, 15, 14, 3);
  soft(p.top, '#e2574c', a - 7, b - 5, 13, 12, 2);
  p.high = [
    ...(p.high || []),
    { text: n > 9 ? '9+' : String(n), x: a - 0.5, y: b + 4, colour: '#ffffff', align: 'center', size: 8.4, most: 12 },
  ];
}
/* a small red label over what is new */
export function label(p, text, a, b, w) {
  soft(p.top, DARK, a, b, w, 13, 2);
  soft(p.top, '#e2574c', a + 1, b + 1, w - 2, 11, 2);
  p.high = [...(p.high || []), { text, x: a + w / 2, y: b + 9.2, colour: '#ffffff', align: 'center', size: 7.4, most: w - 6 }];
}

/* ---- a day ---- */
const SCATTER = {
  winter: [FLAKE, { w: '#a9c4ea' }],
  spring: [['.pp.pp.', 'ppppppp', '.ppypp.', 'ppyyypp', '.ppypp.', 'ppppppp', '.pp.pp.'], { p: '#f6b9cf', y: '#f3c74b' }],
  summer: [['...y...', '.y...y.', '..yyy..', 'y.yyy.y', '..yyy..', '.y...y.', '...y...'], { y: '#f3b93f' }],
  autumn: [['...o...', '.o.o.o.', '.ooooo.', 'ooorooo', '.ooroo.', '...r...', '...r...'], { o: '#e08a45', r: '#b3532b' }],
};
/* day: { at, under, page, season, feet, sits, lines, note, moments: [{ id, name, wide, laid, cut, card: { laid, cut } }] }
   first: no page of this day lies before this one, so what happened and what you wrote is here */
export function* dayPages(day, t) {
  const p = yield* open('days', t, day.half, day.news),
    { x } = p,
    d = new Date(day.at);
  yield;
  /* the leaf of a calendar */
  under(x, LEFT, PY + 13, 38, 42);
  soft(x, DARK, LEFT - 1, PY + 12, 40, 44, 2);
  soft(x, '#fffdf7', LEFT, PY + 13, 38, 42, 1);
  soft(x, '#d9534a', LEFT, PY + 13, 38, 14, 1);
  box(x, '#b53d37', LEFT, PY + 26, 38, 1);
  for (const a of [9, 27]) (box(x, DARK, LEFT + a, PY + 10, 3, 6), box(x, '#dfe7f5', LEFT + a + 1, PY + 10, 1, 5));
  p.small(month(day.at), LEFT + 19, PY + 24, {
    colour: '#ffffff',
    align: 'center',
    size: 7.4,
  });
  p.title(String(d.getDate()), LEFT + 19, PY + 48, { align: 'center', colour: INK });
  p.title(weekday(day.at), LEFT + 48, PY + 34, { colour: INK });
  p.small(day.under, LEFT + 48, PY + 49, { colour: SOFT, size: 9 });
  const stick = (m, as, a, b) => {
    put(p, as.laid, as.cut, a, b);
    spot(p, { take: m.id }, a, b, as.laid.print.w, as.laid.print.h, m.name);
    if (m.waits) label(p, t('book_waits'), a + as.laid.print.w - 34, b - 5, 40);
    else if (m.fresh) label(p, t('book_new'), a + as.laid.print.w - 24, b - 7, 30);
  };
  const [big, ...rest] = day.moments;
  if (big) {
    const { w } = big.laid.print,
      a = LEFT + Math.round((284 - w) / 2);
    stick(big, big, a, PY + 68);
    tape(p, a + Math.round(w / 2) - 25, PY + 62, 50, day.season === 'winter' ? 'snow' : 'check');
  } else p.small(t('book_none'), LEFT + 142, PY + 140, { colour: SOFT, size: 9, align: 'center' });
  const y = PY + 232;
  day.lines.slice(0, 6).forEach(([icon, text], i) => {
    dots(x, ICONS[icon], INKS, LEFT + 2, y + i * 17 - 7);
    p.small(text, LEFT + 15, y + i * 17, { colour: INK, size: 9, most: 268 });
  });
  for (let i = 0; day.first && i < 6; i++) for (let a = 0; a < 284; a += 3) box(x, RULE, LEFT + 2 + a, y + 4 + i * 17, 2, 1);
  steps(p, day.feet, LEFT + 112, y + 5 * 17 + 13, 11);
  yield;
  /* the other page. A wide one lies across it, else the second one is a card and lies beside the others */
  const wide = rest[0]?.wide,
    [one, two, three] = wide ? [rest[0], null, rest[1]] : rest;
  if (one) {
    const a = wide ? RIGHT + Math.round((292 - one.laid.print.w) / 2) : RIGHT + 4;
    stick(one, one, a, PY + (wide ? 30 : 20));
    corners(p, a, PY + (wide ? 30 : 20), one.laid.print.w, one.laid.print.h);
  }
  if (two) {
    stick(two, two.card, RIGHT + 148, PY + 52);
    clip(p, RIGHT + 166, PY + 44);
  }
  if (three) {
    stick(three, three, RIGHT + 14, PY + 190);
    tape(p, RIGHT + 14 + 38, PY + 185, 40, 'stripes');
  }
  yield;
  /* what you wrote takes the room that is left */
  const top = PY + (two ? 80 + two.card.laid.print.h : wide || one ? 214 : 60),
    from = three || two ? RIGHT + 146 : RIGHT + 4,
    n = Math.floor((PY + PH - 24 - top) / 17) + 1,
    long = RIGHT + 288 - from;
  for (let i = 0; day.first && i < n; i++) for (let a = 0; a < long; a += 3) box(x, RULE, from + a, top + 4 + i * 17, 2, 1);
  if (day.first) p.note = { x: from, y: top - 12, w: long, h: n * 17, step: 17, size: 9 };
  if (day.season === 'winter') twig(p, PX + PW * 2 - 1, PY + 2);
  for (const [a, b] of [
    [262, 24],
    [240, 38],
    [276, 44],
  ])
    dots(x, ...SCATTER[day.season], LEFT + a, PY + b);
  numbers(p, day.page);
  turn(p, day.turns, t, day.news);
  ribbon(p);
  /* whoever was in it most sits on the book */
  if (day.sits) p.top.drawImage(day.sits, LEFT + 190, BY + 3 - day.sits.height);
  return p;
}
export const numbers = (p, n) => {
  p.small(String(n), PX + 18, PY + PH - 5, { colour: SOFT, size: 8 });
  p.small(String(n + 1), PX + PW * 2 - 18, PY + PH - 5, { colour: SOFT, size: 8, align: 'right' });
};
/* the corners you turn the pages with. [back, on]: whether there is one before and after it */
export function turn(p, [back, on] = [], t, news) {
  if (back) fold(p, -1, PX, t, news?.back);
  if (on) fold(p, 1, PX + PW * 2 - 1, t, news?.on);
}
/* one of them. a: the edge of the page it is at */
export function fold(p, side, a, t, news) {
  const b = PY + PH - 1,
    n = 17;
  for (let q = 0; q < n; q++)
    for (let i = 0; i < n - q; i++) {
      /* folded up: the back of the page, and under it the next one */
      const c = i + q > n - 3 ? '#c5aa7c' : i + q > n - 6 ? '#fffaf0' : i + q > n - 12 ? '#f1e3c4' : '#e6d5b0';
      box(p.top, c, a - side * i, b - q);
    }
  spot(p, { turn: side }, side < 0 ? a : a - 38, b - 38, 39, 39, told(t, t(`book_${side < 0 ? 'back' : 'on'}`), news), {
    fold: side,
  });
  mark(p, side < 0 ? a + 22 : a - 14, b - 14, news);
}

/* ---- the newspaper of a month ---- */
/* front: { laid, cut } and inside: { print, stories: [{ id, name, picture }] }, see paper.js */
export function* paperPages({ month, front, inside, name, page, turns, half, news, fresh }, t) {
  const p = yield* open('days', t, half, news),
    [a, b, y] = [LEFT - 6, RIGHT - 6, PY + 12],
    { print } = front.laid;
  put(p, front.laid, front.cut, a, y);
  put(p, { print: inside.print }, null, b, y);
  spot(p, { paper: month }, a, y, print.w, print.h, name);
  if (fresh) label(p, t('book_new'), a + print.w - 44, y - 9, 30);
  inside.stories.forEach((s, i) => {
    const r = inside.print.room[i];
    p.lies.push({ picture: s.picture, x: b + r.x, y: y + r.y, w: r.w, h: r.h });
    spot(p, { take: s.id }, b + r.x, y + r.y, r.w, r.h, s.name);
  });
  numbers(p, page);
  turn(p, turns, t, news);
  ribbon(p);
  return p;
}

/* ---- the cards ---- */
function pocket(p, a, b, w = 88) {
  const { x } = p;
  box(x, SHADE, a - 4, b - 4, w + 8, 140);
  line(x, '#d5c29a', a - 4, b - 4, w + 8, 140);
  box(x, '#fff9ea', a - 3, b + 135, w + 6, 1);
  for (let i = a - 1; i < a + w; i += 5) box(x, '#c3ab7d', i, b + 134, 3, 1);
  for (let j = b; j < b + 130; j += 5) for (const q of [a - 3, a + w + 2]) box(x, '#c3ab7d', q, j, 1, 3);
}
/* the clear front of a pocket, with the light on it */
function front(p, a, b, w = 88) {
  const { top: x } = p;
  for (let j = 14; j < 133; j++) {
    for (const [at, n, v] of [
      [w * 0.9, 9, '24'],
      [w * 0.9 + 14, 3, '1c'],
    ]) {
      const q = Math.round(at - (j - 14) * 0.55),
        f = Math.max(0, q),
        e = Math.min(w, q + n);
      if (e > f) box(x, `#ffffff${v}`, a + f, b + j, e - f, 1);
    }
  }
  /* cut out at the top, for a finger */
  for (let i = 0; i < w; i++) {
    const m = Math.abs(i - w / 2 + 0.5),
      y = m < 15 ? 14 + Math.round(Math.sqrt(225 - m * m) * 0.5) : 14;
    box(x, '#ffffff66', a + i, b + y, 1, 1);
  }
}
/* the tab of a mascot, as far as it looks out from behind the book */
export const TAB = { w: 46, h: 42 };
/* Where the tabs are: { a, w, seen }, from where on, how wide, and how much of it is seen. When there isn't room for all of them
   beside each other, each lies on the one before it, so everybody's face shows. Whoever it is about is seen as a whole.
   half: they stand above one page */
export function seatsOf(ids, who, half) {
  const w = half ? TAB.w - 2 : TAB.w,
    first = half ? PX : PX + 8,
    room = half ? 338 : PW * 2 - 16,
    n = ids.length,
    each = Math.floor((room - w) / Math.max(1, n - 1));
  if (each >= w) return ids.map((_, i) => ({ a: first + i * Math.min(w + 4, each), w, seen: w }));
  const me = ids.indexOf(who),
    step = Math.floor((room - 2 * w) / Math.max(1, n - 2));
  return ids.map((_, i) => ({ a: first + i * step + (i > me ? w - step : 0), w, seen: i === me || i === n - 1 ? w : step }));
}
/* one of them. up: it stands out from the others */
function tabOf(x, m, a, y, w, up, light) {
  const b = y - (up ? 4 : 0),
    h = BY + 18 - b;
  soft(x, DARK, a, b, w, h, 3);
  soft(x, mix(m.colour, '#ffffff', light ? 0.5 : 0.18), a + 1, b + 1, w - 2, h, 3);
  box(x, mix(m.colour, '#ffffff', 0.75), a + 4, b + 1, w - 8, 1);
  x.drawImage(m.head, a + Math.round((w - m.head.width) / 2), b + 3 + TAB.h - m.head.height);
}
/* a tab that lies under another one, as it is while you point at it. k times the size */
const risen = (m, w, n) => k => {
  const [c, x] = make(w, TAB.h + 6),
    p = { top: x };
  tabOf(x, m, 0, 4, w, true, true);
  mark(p, w - 9, 6, n);
  const [o, g] = make(c.width * k, c.height * k);
  g.drawImage(c, 0, 0, o.width, o.height);
  write(g, k, p.high);
  return o;
};
/* slots, kept: the six pockets of each page: { id, name, laid, cut, fresh }, { shape, hint, nr } or nothing */
export function* cardPages({ who, crew, slots, kept, page, turns, half, news }, t) {
  const p = yield* open('cards', t, half, news);
  const { x } = p;
  /* one tab for each of them, with its head */
  const y = BY - TAB.h - 2,
    seats = seatsOf(
      crew.map(m => m.id),
      who.id,
      half,
    ),
    tabs = make(BOOK.w, BOOK.h);
  crew.forEach((m, i) => {
    const { a, w, seen } = seats[i],
      on = m.id === who.id,
      n = !on && news?.of(m.id);
    tabOf(tabs[1], m, a, y, w, on, on);
    spot(p, { who: m.id }, a, y - 4, seen, TAB.h + 6, told(t, m.name, n), {
      on,
      ...(seen < w ? { rise: risen(m, w, n) } : { lit: [1, 5, 1, 0] }),
    });
  });
  yield;
  /* behind the book */
  const book = make(BOOK.w, BOOK.h);
  book[1].drawImage(p.c, 0, 0);
  x.clearRect(0, 0, BOOK.w, BOOK.h);
  x.drawImage(tabs[0], 0, 0);
  x.drawImage(book[0], 0, 0);

  yield;
  /* who they are of */
  soft(x, DARK, LEFT - 1, PY + 6, 50, 49, 4);
  soft(x, GOLD[1], LEFT, PY + 7, 48, 47, 4);
  soft(x, mix(who.colour, '#ffffff', 0.62), LEFT + 2, PY + 9, 44, 43, 3);
  x.drawImage(who.head, LEFT + 2 + Math.round((44 - who.head.width) / 2), PY + 52 - who.head.height);
  p.title(who.name, LEFT + 58, PY + 29, { colour: INK });
  p.small(who.count, LEFT + 284, PY + 28, { colour: SOFT, size: 9, align: 'right' });
  const all = who.all,
    w = 226;
  soft(x, DARK, LEFT + 58, PY + 38, w, 11, 2);
  soft(x, '#fff9ea', LEFT + 59, PY + 39, w - 2, 9, 1);
  for (let i = 0; i < all; i++) {
    const a = LEFT + 60 + Math.round((i * (w - 4)) / all),
      b = LEFT + 60 + Math.round(((i + 1) * (w - 4)) / all) - 1,
      c = ['#ff9fb2', '#ffc78f', '#f7dc74', '#a9ecb4', '#9fdcff', '#c3b2ff'][i % 6];
    box(x, i < who.got ? c : '#eadcbb', a, PY + 40, b - a, 7);
    if (i < who.got) (box(x, '#ffffffaa', a, PY + 40, b - a, 2), box(x, '#00000022', a, PY + 46, b - a, 1));
  }
  const place = (side, i) => [(side ? RIGHT + 4 : LEFT) + (i % 3) * 98, PY + 63 + Math.floor(i / 3) * 144];
  const fill = function* (side, l) {
    let i = 0;
    for (const s of l) {
      yield;
      const [a, b] = place(side, i),
        w = s?.laid ? s.laid.print.w : 88;
      pocket(p, a, b, w);
      if (s?.laid) {
        put(p, s.laid, s.cut, a, b);
        spot(p, { take: s.id }, a, b, w, 132, s.name);
        front(p, a, b, w);
        if (s.fresh) {
          label(p, t('book_new'), a + w - 24, b - 7, 30);
        }
      } else if (s?.shape) {
        soft(x, '#dfcda5', a + 4, b + 4, 80, 124, 2);
        for (let j = 0; j < 124; j++)
          for (let q = 0; q < 80; q++) if ((q + j) % 8 === 0 && (q - j + 800) % 8 === 0) box(x, '#d3bf93', a + 4 + q, b + 4 + j);
        const c = flat(s.shape, '#bda678');
        const [win, v] = make(78, 84);
        v.drawImage(c, Math.round(39 - c.width / 2), 82 - c.height);
        x.drawImage(win, a + 5, b + 6);
        p.small(s.hint, a + 44, b + 108, { colour: '#8f7849', align: 'center', size: 7.6, most: 74 });
        p.small(s.nr, a + 44, b + 120, { colour: '#a8925f', align: 'center', size: 7 });
        front(p, a, b, w);
      } else front(p, a, b, w);
      i += w > 100 ? 2 : 1;
    }
  };
  yield* fill(0, slots);
  p.title(t('book_rest'), RIGHT + 4, PY + 29, { colour: INK });
  p.small(who.rest, RIGHT + 4, PY + 45, { colour: SOFT, size: 9 });
  yield* fill(1, kept);
  numbers(p, page);
  turn(p, turns, t, news);
  crew.forEach((m, i) => mark(p, seats[i].a + seats[i].seen - 5, y + 2, m.id !== who.id && news?.of(m.id)));
  ribbon(p, '#4f83cc');
  return p;
}

/* ---- closed ---- */
export function cover({ crew, name, count, since }, t) {
  const W = 372,
    H = 452,
    p = new Print(W, H),
    { x } = p,
    a = 14,
    b = 22,
    w = 332,
    h = 404;
  layers(p);
  for (let i = 5; i > 0; i--) soft(x, 'rgba(24,16,40,.07)', a - 2, b + i + 3, w + 6, h + 1, 3);
  /* the pages can be seen at the side */
  soft(x, DARK, a + 6, b + 4, w, h - 5, 3);
  for (let i = 0; i < 5; i++) box(x, i % 2 ? '#c9b48a' : '#f3e6c6', a + w + i, b + 7, 1, h - 11);
  leather(x, a, b, w, h);
  /* the back of it */
  for (let i = 0; i < 24; i++)
    box(x, `rgba(30,10,10,${[0.35, 0.2, 0.1, 0.05][Math.min(3, Math.abs(i - 21))] ?? 0})`, a + 2 + i, b + 4, 1, h - 8);
  for (const y of [40, 120, 270, 350]) {
    box(x, GOLD[0], a + 2, b + y + 5, 20, 1);
    box(x, GOLD[1], a + 2, b + y, 20, 5);
    box(x, GOLD[3], a + 2, b + y + 1, 20, 1);
  }
  stitches(x, a + 34, b + 12, w - 48, h - 25);
  corner(x, a + w - 3, b + 2, -1, 1, 40);
  corner(x, a + w - 3, b + h - 3, -1, -1, 40);
  /* a window in the middle with all of them in it */
  const wx = a + 54,
    wy = b + 108,
    ww = 244,
    wh = 190;
  soft(x, LEATHER[0], wx - 7, wy - 7, ww + 14, wh + 14, 5);
  soft(x, GOLD[0], wx - 5, wy - 5, ww + 10, wh + 10, 4);
  soft(x, GOLD[2], wx - 4, wy - 4, ww + 8, wh + 8, 3);
  soft(x, GOLD[1], wx - 3, wy - 3, ww + 6, wh + 6, 3);
  line(x, DARK, wx - 1, wy - 1, ww + 2, wh + 2);
  const view = crew.view(ww, wh);
  x.drawImage(view, wx, wy);
  for (let j = 0; j < wh; j++) {
    const q = Math.round(ww * 0.8 - j * 0.7);
    for (const [d, n] of [
      [0, 20],
      [28, 5],
    ]) {
      const f = Math.max(0, q + d),
        e = Math.min(ww, q + d + n);
      if (e > f) box(x, '#ffffff1c', wx + f, wy + j, e - f, 1);
    }
  }
  spot(p, { tab: 'days' }, a, b, w, h, t('book_open'), { lit: [w, 0, 0, 0] }); // the pointer says enough
  /* pressed into the leather in gold */
  const mid = wx + ww / 2;
  soft(x, LEATHER[0], mid - 87, b + 31, 174, 52, 5);
  soft(x, GOLD[0], mid - 85, b + 33, 170, 48, 4);
  soft(x, GOLD[2], mid - 84, b + 34, 168, 46, 3);
  soft(x, GOLD[1], mid - 82, b + 36, 164, 42, 3);
  soft(x, PAPER, mid - 81, b + 37, 162, 40, 3);
  line(x, SHADE, mid - 78, b + 40, 156, 34);
  p.title(name, mid, b + 63, { colour: LEATHER[0], align: 'center' });
  const rule = y => {
    for (let i = 0; i < 70; i++) for (const s of [-1, 1]) box(x, i % 9 === 8 ? GOLD[3] : GOLD[1], mid + s * (12 + i), y);
    dots(
      x,
      ['...g...', '..gwg..', '.gwggg.', 'gwggggg', '.ggggg.', '..ggg..', '...g...'],
      { g: GOLD[1], w: GOLD[3] },
      mid - 3,
      y - 3,
    );
  };
  rule(b + 326);
  p.small(count, mid, b + 350, { colour: GOLD[2], align: 'center', size: 9.6 });
  p.small(since, mid, b + 364, { colour: '#d8a583', align: 'center', size: 8.4 });
  for (let y = b + h - 4; y < H - 4; y++)
    for (let i = 0; i < 9; i++)
      if (Math.abs(i - 4) >= y - H + 9) box(x, i < 1 || i > 7 ? '#8d2c35' : i < 3 ? '#dc6d73' : '#c8414b', a + 60 + i, y);
  return p;
}

/* The window for one picture: the picture on the left, or on top, and room for w x tall beside or below it. foot: room under both.
   c: where that begins   down: how far down */
function windowFor({ laid, cut, w, tall, below, foot = 0 }) {
  const { w: cw, h: ch } = laid.print,
    down = below ? ch + 14 : 0,
    high = below ? down + tall : Math.max(ch, tall),
    W = below ? 36 + w : 40 + cw + 20 + w,
    H = 40 + high + foot,
    p = new Print(W, H),
    { x } = p,
    left = below ? Math.round((W - cw) / 2) : 16, // of the picture
    top = below ? 18 : 16 + Math.round((high - ch) / 2);
  layers(p);
  for (let i = 4; i > 0; i--) soft(x, 'rgba(24,16,40,.07)', 2 - i / 2, i + 3, W - 6, H - 8, 4);
  soft(x, DARK, 3, 2, W - 6, H - 7, 4);
  soft(x, LEATHER[1], 4, 3, W - 8, H - 9, 4);
  soft(x, LEATHER[3], 5, 3, W - 10, 1, 0);
  soft(x, PAPER, 8, 7, W - 16, H - 17, 3);
  p.lies.push({ laid, cut, x: left, y: top });
  under(x, left + 1, top + 1, cw - 2, ch - 2);
  return { p, x, W, high, down, left, top, c: below ? 18 : cw + 40 };
}
/* whoever is in the picture can be clicked on: people: [id, name, [left, top, right, bottom] on the sheet] */
function touch(p, { laid, left, top }, people, does) {
  const { hole } = laid.print;
  return people.map(([id, name, b]) => {
    const a = Math.max(0, b[0] + laid.dx),
      u = Math.max(0, b[1] + laid.dy),
      w = Math.min(hole.w, b[2] + laid.dx) - a,
      h = Math.min(hole.h, b[3] + laid.dy) - u,
      at = [left + hole.x + a, top + hole.y + u, w, h];
    if (w > 4 && h > 4) spot(p, does(id), ...at, name, { lit: [0, 0, 0, 0] });
    return [id, at];
  });
}
const cross = (p, W, down, close) => {
  dots(p.x, ['kk...kk', '.kk.kk.', '..kkk..', '..kkk..', '.kk.kk.', 'kk...kk'], { k: SOFT }, W - 26, down + 18);
  spot(p, close, W - 31, down + 12, 18, 18, 'close');
};
/* two to four words to choose one of, on w pixels */
function oneOf(p, l, on, does, c, y, w) {
  const wide = (w - 4) / l.length;
  soft(p.x, SHADE, c - 1, y, w - 2, 20, 2);
  l.forEach(([v, word], k) => {
    const f = Math.round(c + k * wide),
      m = Math.floor(wide);
    if (v === on) {
      soft(p.x, DARK, f, y + 1, m, 18, 2);
      soft(p.x, '#fffdf7', f + 1, y + 2, m - 2, 16, 2);
    }
    p.small(word, f + m / 2, y + 13, { colour: v === on ? INK : SOFT, align: 'center', size: 9, most: m - 6 });
    spot(p, does(v), f, y + 1, m, 18, word, { on: v === on, lit: [1, 1, 1, 1] });
  });
}
function buttons(p, keys, c, y, w) {
  const room = w - 2 - 6 * (keys.length - 1);
  let k = c - 1;
  for (const [word, does, size, main] of keys) {
    const m = Math.round(room * size);
    soft(p.x, DARK, k, y, m, 24, 3);
    soft(p.x, main ? '#d99a2b' : SHADE, k + 1, y + 1, m - 2, 22, 2);
    soft(p.x, main ? '#f3c74b' : '#fffdf7', k + 1, y + 1, m - 2, 19, 2);
    p.small(word, k + m / 2, y + 14, { colour: INK, align: 'center', size: 9.6, most: m - 8 });
    spot(p, does, k, y, m, 24, word, { lit: [1, 1, 1, 2] });
    k += m + 6;
  }
}
/* somebody from head to foot */
export const doll = (pack, wear, colour) => pose(pack, 'idle', 0, wear, undefined, colour);
/* Only the face, on white paper. It is where the mouth is, whatever they have on their head, so a tall hat is cut and never
   the face */
export function face(pack, wear, colour, w, h) {
  const [all, , [left, top]] = drawn(pack, 'idle', 0, wear, colour),
    [ahead, up] = pack.mouth || [pack.body.w * 0.4, pack.body.h * 0.5],
    [o, x] = make(w, h);
  box(x, '#fffdf7', 0, 0, w, h);
  x.drawImage(
    all,
    -Math.max(left - 3, Math.round(pack.feet.x - ahead - w * 0.42)),
    -Math.min(pack.feet.y + 1 - h, Math.max(top - 2, Math.round(pack.feet.y - up - h * 0.62))),
  );
  return o;
}
export const FACE = 32; // how high such a picture is
/* room beside the picture: more of it for seven or eight, so no face gets cut */
const beside = n => (n > 6 ? 270 : 222);
/* from one of them to the next, when all n lie in one row */
export const besides = n => Math.min(45, Math.floor((beside(n) + 2) / n));
const SHELVES = 186; // how high all of them are together
/* three of them where nobody is taller than that, else two */
export const shelves = dolls => (dolls.every(d => d.height <= 51) ? 3 : 2);

/* What somebody in a picture wears. people: as in touch()   who: one of them   kinds: [kind, word], kind: the one that is open
   items: [id, name, doll, is it on], at most three times `rows`   pages: [which, how many]   hint: what to do */
export function wardrobe({
  laid,
  cut,
  name,
  under: wears,
  people,
  who,
  kinds,
  kind,
  items,
  rows,
  pages,
  hint,
  keys,
  close,
  below,
}) {
  const { w: cw } = laid.print,
    w = below ? Math.max(270, cw) : 222,
    q = windowFor({ laid, cut, w, tall: 322, below }),
    { p, x, W, c, down } = q,
    each = (w + 2) / 3,
    wide = Math.floor(each) - 4,
    tall = SHELVES / rows - 4;
  p.title(name, c, down + 33, { colour: INK, most: w - 26, lines: 1 });
  p.small(wears, c, down + 48, { colour: SOFT, size: 9, most: w - 4 });
  cross(p, W, down, close);
  const at = touch(p, { laid, ...q }, people, id => ({ dress: id })).find(([id]) => id === who)?.[1];
  /* an arrow over the one it is about */
  if (at && people.length > 1)
    dots(
      p.top,
      ['kkkkkkkkk', 'kyyyyyyyk', '.kyyyyyk.', '..kyyyk..', '...kyk...', '....k....'],
      { k: DARK, y: GOLD[2] },
      Math.round(at[0] + at[2] / 2) - 4,
      Math.max(q.top + laid.print.hole.y + 1, at[1] - 8),
    );
  let y = down + 60;
  if (kinds.length > 1) oneOf(p, kinds, kind, k => ({ kind: k }), c, y, w);
  y += 28;
  items.forEach(([id, word, picture, on], i) => {
    const a = Math.round(c - 1 + (i % 3) * each),
      b = y + Math.floor(i / 3) * (tall + 4),
      { width: W, height: H } = picture,
      s = [1, 1.5, 2].find(n => W <= (wide - 2) * n && H <= (tall - 6) * n) || 3; // who is larger is looked at from further away
    soft(x, DARK, a, b, wide, tall, 2);
    soft(x, on ? '#fdeeb8' : '#fffdf7', a + 1, b + 1, wide - 2, tall - 2, 1);
    box(x, on ? '#f3d98c' : SHADE, a + 2, b + tall - 9, wide - 4, 7);
    p.lies.push({ picture, x: a + Math.round((wide - W / s) / 2), y: b + tall - 5 - Math.round(H / s), w: W / s, h: H / s });
    if (on)
      [GOLD[2], GOLD[1]].forEach((colour, n) => line(p.top, colour, a - n - 1, b - n - 1, wide + 2 + 2 * n, tall + 2 + 2 * n));
    spot(p, { piece: id }, a, b, wide, tall, word, { on, lit: [1, 1, 1, 1] });
  });
  y += SHELVES;
  const [page, many] = pages,
    side = (by, f, l) => {
      const can = by < 0 ? page > 0 : page < many - 1;
      dots(x, l, { k: can ? INK : '#d9cbae' }, f, y + 4);
      if (can) spot(p, { turn: by }, f - 7, y - 2, 19, 18, String(page + by + 1), { lit: [0, 0, 0, 0] });
    };
  if (hint) p.small(hint, c, y + 10, { colour: SOFT, size: 8.4, most: w - 66 });
  if (many > 1) {
    side(-1, c + w - 56, ['..kk', '.kk.', 'kk..', '.kk.', '..kk']);
    p.small(`${page + 1} / ${many}`, c + w - 30, y + 10, { colour: INK, size: 9, align: 'center' });
    side(1, c + w - 9, ['kk..', '.kk.', '..kk', '.kk.', 'kk..']);
  }
  buttons(p, keys, c, y + 20, w);
  return p;
}

/* One of them by itself, and beside it what can be done with it: taken out of the book, or about to go in.
   rows: [what it is about, [[value, word] …], which one is on, what a press does]; with a small picture as [value, word, picture]
   they lie side by side, five or six in a row, or all in one when it says true at the end   keys: [word, what it does, how large]
   strip: { cuts, laid, at }: the last seconds, to choose the moment from
   lines: how many are kept free for what it says   below: what can be done comes below it, for a narrow screen */
export function alone({
  laid,
  cut,
  name,
  under: when,
  rows,
  keys,
  more,
  says,
  lines = 0,
  strip,
  close,
  renames,
  below,
  people = [],
}) {
  const { w: cw } = laid.print,
    w = below ? Math.max(270, cw) : beside(people.length),
    ROW = w < 270 ? 5 : 6, // small pictures
    tall = ([, l, , , faces]) => (faces ? FACE + 18 : l[0][2] ? 13 + 28 * Math.ceil(l.length / ROW) : 40),
    taken = rows.reduce((n, r) => n + tall(r), 0),
    asks = 115 + taken + 12 * lines,
    win = windowFor({ laid, cut, w, tall: asks, below, foot: strip ? 68 : 0 }),
    { p, x, W, high, down, c } = win,
    a = 16;
  touch(p, { laid, ...win }, people, id => ({ dress: id }));
  const n = p.title(name, c, down + 33, { colour: INK, most: w - (renames ? 42 : 26) });
  /* a pencil: the name can be another one */
  if (renames) {
    dots(
      x,
      ['.....kk', '....kyk', '...kyk.', '..kyk..', '.kyk...', 'kwk....', 'kk.....'],
      { k: SOFT, y: '#f3c74b', w: '#fffdf7' },
      W - 46,
      down + 18,
    );
    p.name = { x: c - 3, y: down + 16, w: w - 24, h: 22 };
  }
  const y = down + 33 + (n - 1) * 14;
  p.small(when, c, y + 15, { colour: SOFT, size: 9, most: w });
  cross(p, W, down, close);
  let q = y + 28;
  for (const row of rows) {
    const [what, l, on, does, faces] = row,
      // all of them stay in one row, however many they are
      step = faces ? besides(l.length) : 45,
      wide = step - 3,
      high = faces ? FACE : 23;
    p.small(what, c, q + 6, { colour: SOFT, size: 8.4 });
    if (l[0][2]) {
      p.small(l.find(([v]) => v === on)?.[1] || '', c + w - 3, q + 6, { colour: INK, size: 8.4, align: 'right' });
      l.forEach(([v, word, picture], k) => {
        const f = c - 1 + (faces ? k : k % ROW) * step,
          g = q + 11 + (faces ? 0 : Math.floor(k / ROW) * 28),
          is = v === on;
        soft(x, DARK, f, g, wide, high + 2, 1);
        p.lies.push({ picture, x: f + 1, y: g + 1, w: wide - 2, h: high });
        if (is)
          [GOLD[2], GOLD[1], DARK].forEach((colour, n) =>
            line(p.top, colour, f - n + 1, g - n + 1, wide - 2 + 2 * n, high + 2 * n),
          );
        spot(p, does(v), f, g, wide, high + 2, word, { on: is, lit: [1, 1, 1, 1] });
      });
      q += tall(row);
      continue;
    }
    oneOf(p, l, on, does, c, q + 11, w);
    q += tall(row);
  }
  buttons(p, keys, c, q + 6, w);
  let r = q + 46;
  if (says) says.forEach((l, i) => p.small(l, c, r + i * 12, { colour: SOFT, size: 8.6, most: w }));
  if (more) {
    r += lines * 12 + 10;
    /* a bin beside the words, so it is found at once */
    const RED = '#b3483f',
      wide = Math.ceil(measure(more[0], 9)) + 32;
    soft(x, RED, c, r - 14, wide, 21, 3);
    soft(x, '#fff6ee', c + 1, r - 13, wide - 2, 19, 2);
    dots(
      x,
      ['...kkk...', 'kkkkkkkkk', '.........', '.kkkkkkk.', '.k.k.k.k.', '.k.k.k.k.', '.k.k.k.k.', '.kkkkkkk.'],
      { k: RED },
      c + 8,
      r - 8,
    );
    p.small(more[0], c + 22, r, { colour: RED, size: 9 });
    spot(p, more[1], c, r - 14, wide, 21, more[0], { lit: [1, 1, 1, 1] });
  }
  if (strip) {
    const top = 26 + high + 6,
      many = strip.cuts.length,
      each = (W - 32) / many;
    const small = (q, i) => {
      const f = Math.round(a + i * each),
        m = Math.floor(each) - 3;
      box(x, DARK, f, top, m, 38);
      const [see, v] = make((m - 2) * 2, 72);
      v.drawImage(strip.back, Math.round((see.width - strip.back.width) / 2), 0);
      dim(v, q, see.width, 72);
      if (q) v.drawImage(q, Math.round(see.width / 2 - 132), strip.down);
      p.lies.push({ picture: see, x: f + 1, y: top + 1, w: m - 2, h: 36 });
    };
    strip.cuts.forEach(small);
    small(strip.now, strip.at); // the one you chose, over the others
    const f = Math.round(a + strip.at * each),
      m = Math.floor(each) - 3;
    for (let i = 1; i < 4; i++) line(p.top, i === 3 ? DARK : GOLD[i === 1 ? 2 : 1], f - i, top - i, m + 2 * i, 38 + 2 * i);
    line(p.top, DARK, f, top, m, 38);
    p.strip = { x: a, y: top - 3, w: W - 32, h: 44, many };
    p.small(strip.words[0], a, top + 52, { colour: SOFT, size: 8.4 });
    p.small(strip.words[1], W / 2, top + 52, { colour: SOFT, size: 8.4, align: 'center' });
    p.small(strip.words[2], W - 19, top + 52, { colour: SOFT, size: 8.4, align: 'right' });
  }
  return p;
}

/* what somebody asks with who took a picture: what it says, the picture, and the answers. keys: [word, what it is, how wide, main] */
export function asks({ laid, cut, word, keys }) {
  const { w: cw, h: ch } = laid.print,
    W = Math.max(176, cw + 24),
    H = ch + 66,
    p = new Print(W, H),
    { x } = p,
    a = Math.round((W - cw) / 2);
  layers(p);
  soft(x, DARK, 0, 0, W, H, 3);
  soft(x, PAPER, 1, 1, W - 2, H - 2, 2);
  box(x, SHADE, 3, H - 3, W - 6, 1);
  p.title(word, W / 2, 20, { colour: INK, align: 'center', most: W - 16, lines: 1 });
  under(x, a + 1, 28, cw - 2, ch - 1);
  p.lies.push({ laid, cut, x: a, y: 27 });
  const room = Math.min(W - 16, 184) - 8;
  let k = Math.round((W - room - 8) / 2);
  for (const [text, does, size, main] of keys) {
    const m = Math.round(room * size),
      y = H - 31;
    soft(x, DARK, k, y, m, 23, 3);
    soft(x, main ? '#d99a2b' : SHADE, k + 1, y + 1, m - 2, 21, 2);
    soft(x, main ? '#f3c74b' : '#fffdf7', k + 1, y + 1, m - 2, 18, 2);
    p.small(text, k + m / 2, y + 14, { colour: INK, align: 'center', size: 9.6, most: m - 6 });
    spot(p, does, k, y, m, 23, text, { lit: [1, 1, 1, 2] });
    k += m + 4;
  }
  return p;
}

/* a small photo, for one that goes into the book by itself. picture: what is on it, SLIP large or a few times that */
export const SLIP = { w: 76, h: 52 };
export function slip(picture, name) {
  const { w, h } = SLIP,
    p = new Print(w + 12, h + 24),
    { x } = p;
  layers(p);
  soft(x, DARK, 0, 0, p.w, p.h);
  box(x, '#fffdf7', 1, 1, p.w - 2, p.h - 2);
  box(x, '#e9e3d6', 1, p.h - 2, p.w - 2, 1);
  box(x, '#c9c2b4', 5, 5, w + 1, h + 1);
  p.lies.push({ picture, x: 6, y: 6, w, h });
  p.small(name, p.w / 2, h + 17, { align: 'center', colour: '#3b3448', size: 8.4, most: p.w - 8 });
  return p;
}

/* all of it at k times the size */
export function* printBook(p, k) {
  const [c, x] = make(p.w * k, p.h * k);
  x.drawImage(p.c, 0, 0, p.w * k, p.h * k);
  yield;
  for (const { laid, cut, picture, x: a, y: b, w, h } of p.lies) {
    x.imageSmoothingEnabled = !!picture && k % 2 > 0; // the small ones look from further away
    if (picture) x.drawImage(picture, a * k, b * k, w * k, h * k);
    else x.drawImage(show(laid, cut, k)[0], a * k, b * k);
    yield;
  }
  x.imageSmoothingEnabled = false;
  x.drawImage(p.over, 0, 0, p.w * k, p.h * k);
  yield;
  for (const l of [p.words, p.high || []]) write(x, k, l);
  return c;
}
/* words over a picture that is k times the size of p */
export const write = (x, k, words) => words?.length && letter(x, words, k);
