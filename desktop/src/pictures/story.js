/* The story in the book. The torn map is the page: it lies across both of them and grows with every piece, and whoever found one
   stands on it as a sticker. */
import { BOX, HOARD, OPEN } from '../../../player/story-art.js';
import { GREEN, INK, PAGE, SOFT, drawn, label, open, ribbon, soft, spot, turn, under } from './book.js';
import { DARK, box, dots, make } from './grid.js';
import { ISLANDS } from './islands.js';
import { H, W, mapOf } from './map.js';

const AT = [PAGE.x + 9, PAGE.y + 9], // where the map lies
  MID = PAGE.x + PAGE.w,
  PENCIL = '#b9a78a',
  SPACELESS = /[\u3000-\u9fff]/, // Japanese and Chinese have no gap between two lines
  RED = '#c3392c',
  /* where everybody stands on the map: on the piece he found, and the chest beside the X */
  SPOTS = [
    [212, 150],
    [226, 300],
    [372, 226],
    [572, 146],
    [452, 226],
    [520, 288],
  ];
const seatsOf = id => ISLANDS[id].seats || SPOTS;
/* on which page of both that is */
export const sidesOf = id => seatsOf(id).map(([a]) => (AT[0] + a < MID ? 0 : 1));
/* how they stand there. Everybody else just stands */
const POSES = {
  cobble: ['wave', 20],
  bruno: ['dig', 88],
  gus: ['stare', 18],
  moby: ['stare', 20],
  rollo: ['search-glass', 31, true],
};

/* drawn into the gaps with a pencil by whoever couldn't wait */
const DOODLES = {
  bread: [
    '...kkkkkkkkk....',
    '..k.........kk..',
    '.k..k..k..k...k.',
    'k..k..k..k.....k',
    'k.k..k..k......k',
    'k..............k',
    '.k............k.',
    '..kkkkkkkkkkkk..',
  ],
  ask: [
    '..kkkkk..',
    '.kk...kk.',
    'kk.....kk',
    'kk.....kk',
    '.......kk',
    '......kk.',
    '.....kk..',
    '....kk...',
    '....kk...',
    '....kk...',
    '.........',
    '....kk...',
    '....kk...',
  ],
  fish: ['....kkkk....k', '..kk....kk.kk', '.k.k......k.k', 'k..........kk', '.k......k.k.k', '..kk....kk.kk', '....kkkk....k'],
  fly: ['.kk...kk.', 'k..k.k..k', 'k...k...k', '.kkkkkkk.', '...k.k...', '..k.k.k..', '...kkk...'],
};
const pencil = (x, what, a, y) => dots(x, DOODLES[what], { k: PENCIL }, AT[0] + a, AT[1] + y);
/* where the rest of the map belongs */
function outline(x) {
  const [a, b] = AT.map(v => v + 4),
    [w, h] = [W - 8, H - 8];
  for (let i = 0; i < w; i++) if (i % 6 < 3) for (const y of [b, b + h - 1]) box(x, PENCIL, a + i, y);
  for (let j = 0; j < h; j++) if (j % 6 < 3) for (const q of [a, a + w - 1]) box(x, PENCIL, q, b + j);
}
/* it is glued in across the middle, and the pages still bend there */
function bend(x) {
  for (let i = 0; i < 16; i++)
    for (const a of [MID - 1 - i, MID + i]) box(x, `rgba(96,62,28,${0.3 * (1 - i / 16) ** 2})`, a, PAGE.y, 1, PAGE.h);
  box(x, 'rgba(80,50,24,.5)', MID, PAGE.y, 1, PAGE.h);
}

/* Cut out like a sticker, with a white edge and a shadow. c: what is on it, a, y: where its feet are, fa, fy: where they are in c
   Gives the box around it */
function sticker(x, c, a, y, fa, fy) {
  const [w, h] = [c.width + 6, c.height + 6],
    { data } = c.getContext('2d').getImageData(0, 0, c.width, c.height),
    is = (i, j) => i >= 3 && j >= 3 && i < w - 3 && j < h - 3 && data[((j - 3) * c.width + i - 3) * 4 + 3] > 200,
    [edge, e] = make(w, h),
    [x0, y0] = [a - fa - 3, y - fy - 3];
  let [l, t, r, b] = [w, h, 0, 0];
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      if (!is(i, j)) continue;
      for (let q = -2; q <= 2; q++)
        box(e, '#fffdf7', i + q, j - 3 + Math.max(1, Math.abs(q)), 1, 7 - 2 * Math.max(1, Math.abs(q)));
      [l, t, r, b] = [Math.min(l, i - 2), Math.min(t, j - 2), Math.max(r, i + 3), Math.max(b, j + 3)];
    }
  const [dark, d] = make(w, h);
  d.drawImage(edge, 0, 0);
  d.globalCompositeOperation = 'source-in';
  box(d, 'rgba(60,36,16,.38)', 0, 0, w, h);
  x.drawImage(dark, x0 + 2, y0 + 2);
  x.drawImage(edge, x0, y0);
  /* no half shadows on it */
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (is(i, j)) x.drawImage(c, i - 3, j - 3, 1, 1, x0 + i, y0 + j, 1, 1);
  return [x0 + l, y0 + t, r - l, b - t];
}
/* somebody as a picture, and where the feet are in it. The glass goes the other way: from the X back over the map */
function standing(pack, wear, colour) {
  const [anim, f, flip] = POSES[pack.id] || ['idle', 0],
    [c] = drawn(pack, anim, f, wear, colour);
  if (!flip) return [c, pack.feet.x, pack.feet.y];
  const [o, x] = make(c.width, c.height);
  x.scale(-1, 1);
  x.drawImage(c, -c.width, 0);
  return [o, c.width - pack.feet.x, pack.feet.y];
}
function chest() {
  const [c, x] = make(BOX.w + 8, 50),
    put = (q, y) => q.px.forEach((k, i) => k && box(x, k, ((c.width - q.w) >> 1) + (i % q.w), y - q.h + Math.floor(i / q.w)));
  put(OPEN, 50 - BOX.h + 1);
  put(HOARD, 50 - BOX.h + 2);
  put(BOX, 50);
  return [c, c.width >> 1, 50];
}
/* which part it was, and when */
function tag(p, n, day, a, y, now) {
  const { x } = p,
    w = 47;
  under(x, a, y, w, 14, 2);
  soft(x, DARK, a, y, w, 14, 1);
  soft(x, now ? '#ffe28a' : '#fff9ea', a + 1, y + 1, w - 2, 12, 1);
  soft(x, RED, a + 2, y + 2, 11, 10, 2);
  p.small(String(n), a + 7.5, y + 10, { colour: '#ffffff', align: 'center', size: 8 });
  p.small(day, a + 30, y + 10, { colour: INK, align: 'center', size: 8.2 });
}
const paper = (x, a, y, w, h) => {
  under(x, a, y, w, h);
  soft(x, '#8a6238', a, y, w, h, 1);
  soft(x, '#fffaf0', a + 1, y + 1, w - 2, h - 2, 1);
};

/* parts: what has been told, in order, the end as well: { day, pack, wear, colour, take, name, fresh }, take: its picture in the
   book   words: { map, title, lines, count, scribble }   turns: is there a map before it, and one after it */
export function* storyPages({ parts, pieces, words, half, news, id = 'map', turns = [] }, t) {
  const p = yield* open('stories', t, half, news),
    { x } = p,
    [a, y] = AT,
    n = parts.length,
    whole = n >= pieces;
  if (!whole) {
    outline(x);
    if (n < 4) pencil(x, 'ask', 516, 40);
  }
  x.drawImage(mapOf(n, words.map, id), a, y);
  if (!half) bend(x);
  parts.forEach(({ day, pack, wear, colour, take, name, fresh }, i) => {
    const [u, v] = seatsOf(id)[i],
      [l, top, w, h] = sticker(
        x,
        ...((c, fa, fy) => [c, a + u, y + v, fa, fy])(
          ...(pack ? standing(pack, wear, colour) : ISLANDS[id].treasure?.() || chest()),
        ),
      );
    tag(p, i + 1, day, a + u - 24, y + v + 5, i === n - 1);
    if (take) spot(p, { take }, Math.min(l, a + u - 24), top, Math.max(w, 47), h + 22, name);
    if (fresh) label(p, t('book_new'), l + w - 22, top - 5, 30);
  });
  if (whole) {
    /* the map takes all the room, so there is only a strip for it at the bottom */
    const w = 236,
      q = a + W - (turns[1] ? 44 : 14) - w; // the corner is there to turn the page
    paper(x, q, y + 314, w, 18);
    p.small(words.lines.join(SPACELESS.test(words.lines[0]) ? '' : ' '), q + w / 2, y + 326, {
      colour: INK,
      size: 9.2,
      align: 'center',
      most: w - 12,
    });
  } else {
    const [q, r] = [a + 440, y + (n < 4 ? 116 : 236)];
    paper(x, q, r, 186, 88);
    p.title(words.title, q + 12, r + 21, { colour: INK, most: 164, lines: 1 });
    words.lines.forEach((l, i) => p.small(l, q + 12, r + 37 + i * 13, { colour: INK, size: 9.6, most: 164 }));
    p.small(words.count, q + 12, r + 79, { colour: SOFT, size: 8.4 });
    if (n < 4) {
      pencil(x, 'bread', 474, 262);
      pencil(x, 'fly', 590, 250);
      pencil(x, 'fish', 556, 300);
      p.small(words.scribble, a + 483, y + 286, { colour: SOFT, size: 8.4, align: 'center' });
    }
  }
  /* the map lies over the ribbon, only where one page is shown it hangs beside it */
  if (half) ribbon(p, GREEN);
  turn(p, turns, t, news);
  p.first = sidesOf(id)[n - 1]; // where the latest is
  return p;
}
