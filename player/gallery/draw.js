/* The gallery, drawn with the brushes of the backgrounds: frames with a mascot in each, name plates, and the rooms they hang in.
   What is written on the plates isn't in the drawings: a page puts it there as words, and the book in its own small font. */
import { Picture, mix, tones } from '../backgrounds/brushes.js';
import { SCENES, cut } from '../backgrounds/index.js';
import { LOOKS, frame, sign } from './frames.js';
import { kingLook, kingOf, lookOf, mascotOf, placeOf } from './list.js';

/* a picture that is as large as this has room for everybody in everything they can put on (a test looks) */
export const WIDE = 80,
  TALL = 78;
const LOW = 4; // the ground in it, below their feet
const long = c => (c.length < 6 ? `#${[...c.slice(1)].map(k => k + k).join('')}` : c);

/* a mascot with its feet at x, y. centred: x is the middle of everything it has on, not of its feet */
function stand(p, pack, x, y, { pose = 'idle', wear, colour, dir = -1, centred } = {}) {
  if (!pack.anims[pose]) pose = [pack.states.idle].flat(2).find(q => pack.anims[q]);
  const px = pack.draw(pose, 0, { dir, ...pack.dress(wear || pack.wear[0].id, colour || pack.colours[0]?.id) });
  let from = x - pack.feet.x;
  if (centred) {
    let [a, b] = [pack.W, 0];
    px.forEach((c, i) => {
      if (!c) return;
      a = Math.min(a, i % pack.W);
      b = Math.max(b, i % pack.W);
    });
    from = Math.round(x - (a + b) / 2);
  }
  px.forEach((c, i) => c && p.put(from + (i % pack.W), y - pack.feet.y + Math.floor(i / pack.W), long(c)));
}
/* cast: [pack, x in the picture, how much further down, look] */
function picture(p, x, y, w, h, scene, floor, cast) {
  const t = cut(scene, w, h, { feet: h - floor });
  for (const [pack, at, down, look] of cast) stand(t, pack, Math.round(at), h - floor + down + 1, look);
  p.paste(t, x, y);
  for (let j = 0; j < 10; j++) p.rect(x, y + j, 1, 1, '#ffffff30');
}
/* nobody in it yet */
const ASKS = ['.kkkkk.', 'kk...kk', '.....kk', '....kk.', '...kk..', '...kk..', '.......', '...kk..', '...kk..'];
function empty(p, x, y, w, h, k = 1) {
  p.rect(x, y, w, h, '#e9dcc0');
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if ((i * 7 + j * 3) % 11 === 0) p.put(x + i, y + j, '#dccba8');
  const a = x + Math.round((w - 7 * k) / 2),
    b = y + Math.round((h - 9 * k) / 2);
  ASKS.forEach((r, j) => [...r].forEach((c, i) => c === 'k' && p.rect(a + i * k, b + j * k, k, k, '#a58c62')));
}
/* The large one: whoever the very first donor chose is king, and two others are at his court. d: that donor, or nobody yet.
   Without packs only the room in it is there */
export function painting(p, x, y, w, h, d, packs, b = 9) {
  frame(p, x, y, w, h, 'gold', b);
  if (!d) return empty(p, x, y, w, h, 4);
  const floor = Math.round(h * 0.14),
    king = packs && kingOf(d, packs),
    court = packs ? ['gus', 'rollo', 'bruno'].map(id => packs.find(q => q.id === id)).filter(q => q && q !== king) : [],
    look = { pose: 'proud', wear: 'court' },
    at = [king, court[0], court[1]].map(
      (q, i) => q && [q, w / 2 + [0, -0.33, 0.33][i] * w, [0, 3, 4][i], i ? look : { ...look, ...kingLook(d, q) }],
    );
  picture(p, x, y, w, h, 'throne', floor, at.filter(Boolean));
}
export function framed(p, x, y, w, h, d, packs) {
  frame(p, x, y, w, h, d?.frame || 'plain');
  if (!d) return empty(p, x, y, w, h, 2);
  const pack = packs && mascotOf(d, packs);
  picture(p, x, y, w, h, placeOf(d, SCENES), LOW, pack ? [[pack, (w - 1) / 2, 0, { ...lookOf(d, pack), centred: true }]] : []);
}
/* the tag of a picture, in what its frame is made of */
export function tag(p, x, y, w, h, d) {
  plate(p, x, y, w, h, LOOKS[d?.frame || 'plain'].tag);
  sign(p, x + w - 1, y + 1, d?.sign);
}
/* brass with a bevel, and screws when it is large enough */
export function plate(p, x, y, w, h, colour = '#cfa24a') {
  const [a, , d, e] = tones(colour);
  p.part(t => {
    t.rect(x + 2, y, w - 4, h, colour);
    t.rect(x, y + 2, w, h - 4, colour);
    t.rect(x + 1, y + 1, w - 2, h - 2, colour);
    t.rect(x + 2, y, w - 4, 1, e);
    t.rect(x, y + 2, 1, h - 4, d);
    t.rect(x + 2, y + h - 1, w - 4, 1, a);
    t.rect(x + w - 1, y + 2, 1, h - 4, a);
    for (let j = 3; j < h - 3; j++)
      for (let i = 3; i < w - 3; i++) {
        const k = (i + j * 0.8) % 70;
        if (k < 7 || (k > 10 && k < 12)) t.put(x + i, y + j, mix(colour, '#fff6d0', 0.35));
      }
  });
  if (h < 25) return;
  for (const [i, j, n, m] of [
    [4, 4, w - 8, 1],
    [4, h - 5, w - 8, 1],
    [4, 4, 1, h - 8],
    [w - 5, 4, 1, h - 8],
  ])
    p.rect(x + i, y + j, n, m, a);
  for (const i of [7, w - 9])
    for (const j of [7, h - 9]) {
      p.rect(x + i, y + j, 3, 3, a);
      p.put(x + i, y + j, e);
    }
}

/* ---- the rooms on the website ---- */
export const HIGH = 366,
  FLOOR = HIGH - 58, // where the wall ends
  STAND = FLOOR + 34; // where visitors walk
const BIG = { w: 208, h: 124, y: 46, b: 9 },
  SMALL = { w: WIDE, h: TALL, x: 100, y: 124, top: 31 }, // x, y: from one to the next
  EDGE = 8, // how far a frame goes over its picture, with everything on it
  BESIDE = 127, // from the middle to the first picture beside the large one
  BRASS = { w: 132, h: 38 },
  PLATE = { w: 72, h: 15 };
const PAPERS = [
  ['#2f5560', '#2a4c58', '#3b6671'],
  ['#6a3a4c', '#603446', '#7d485c'],
  ['#4a5a38', '#435232', '#5a6c46'],
  ['#474a72', '#404368', '#575a86'],
];
const box = (x, y) => ({ x: Math.round(x), y, w: SMALL.w, h: SMALL.h, plate: { x: Math.round(x + (SMALL.w - PLATE.w) / 2), y: y + SMALL.h + 11, ...PLATE } }); // prettier-ignore
/* Which rooms there are when one is w wide, and where in them n pictures hang, one after the other as you read. The first is the large
   one in the middle of the first room. Everybody after it hangs beside it as long as there is room, and then next door */
export function plan(w, n) {
  const bw = Math.min(BIG.w, w - 26),
    big = { x: Math.round((w - bw) / 2), y: BIG.y, w: bw, h: BIG.h, large: true, plate: { x: Math.round((w - BRASS.w) / 2), y: BIG.y + BIG.h + 15, ...BRASS } }, // prettier-ignore
    side = Math.max(0, Math.floor((w / 2 - BESIDE - EDGE - 1 + SMALL.x - SMALL.w) / SMALL.x)),
    left = Math.max(0, n - 1),
    cols = Math.min(side, Math.ceil(left / 4)),
    first = [big];
  for (let i = 0; i < Math.min(left, cols * 4); i++) {
    const row = Math.floor(i / (cols * 2)),
      c = i % (cols * 2),
      x = c < cols ? w / 2 - BESIDE - SMALL.w - (cols - 1 - c) * SMALL.x : w / 2 + BESIDE + (c - cols) * SMALL.x;
    first.push(box(x, SMALL.top + row * SMALL.y));
  }
  const rooms = [first],
    across = Math.max(1, Math.min(9, Math.floor((w - 2 * EDGE - 2 + SMALL.x - SMALL.w) / SMALL.x)));
  for (let k = n - first.length; k > 0; k -= across * 2) {
    const here = Math.min(k, across * 2),
      rows = Math.ceil(here / across);
    rooms.push(
      Array.from({ length: here }, (_, i) => {
        const row = Math.floor(i / across),
          many = Math.min(across, here - row * across);
        return box(
          (w - (many * SMALL.x - SMALL.x + SMALL.w)) / 2 + (i % across) * SMALL.x,
          (rows > 1 ? SMALL.top : SMALL.top + 54) + row * SMALL.y,
        );
      }),
    );
  }
  return rooms;
}
function walls(w, nr) {
  const p = new Picture(w, HIGH),
    [one, two, crown] = PAPERS[nr % PAPERS.length],
    dado = FLOOR - 40,
    mid = Math.round(w / 2);
  /* everything goes out from the middle, so a wider window only shows more of it */
  const from = step => (mid % step) - step;
  for (let x = 0; x < w; x++) p.rect(x, 0, 1, dado, Math.floor((x - mid) / 20) & 1 ? one : two);
  for (let r = 0; r * 26 < dado; r++)
    for (let x = from(40); x < w; x += 40)
      p.art(x + (r % 2 ? 26 : 6), 14 + r * 26, ['...o...', 'o..o..o', 'oo.o.oo', '.ooooo.', '..ooo..', '.o.o.o.'], { o: crown });
  p.block(-2, 0, w + 4, 9, '#efe0c0');
  p.rect(0, 5, w, 1, '#bfa677');
  for (let x = from(8); x < w; x += 8) p.rect(x, 10, 5, 2, '#d8c296');
  /* panels below, and boards on the floor that run towards you */
  p.wood(-2, dado, w + 4, 40, '#6e4430');
  p.block(-2, dado, w + 4, 4, '#8a5a3c');
  for (let x = from(54) + 5; x < w; x += 54) {
    p.rect(x, dado + 9, 44, 24, '#5a3626');
    p.rect(x + 1, dado + 10, 43, 23, '#7d5038');
    p.rect(x + 3, dado + 12, 39, 19, '#6e4430');
    p.rect(x + 3, dado + 12, 39, 1, '#5a3626');
  }
  p.block(-2, FLOOR - 4, w + 4, 5, '#52301f');
  for (let y = FLOOR; y < HIGH; y++)
    for (let x = 0; x < w; x++) {
      const board = Math.floor((x - mid) / (1 + (y - FLOOR) * 0.012) / 34) & 1;
      p.put(x, y, board ^ (y - FLOOR > 22 ? 1 : 0) ? '#a8713f' : '#9a6538');
    }
  for (let j = 0; j < 30; j++) {
    const c = j < 2 || j > 27 ? '#d9a33c' : j < 4 || j > 25 ? '#7a1f30' : '#a82f42',
      a = Math.round(Math.min(26, w * 0.05) - j * 0.6);
    p.rect(a, FLOOR + 18 + j, w - 2 * a, 1, c);
  }
  return p;
}
function lamp(p, x, y, w) {
  p.glow(x, y + 34, w, 62, '#ffd98a', 0.6);
  p.part(t => {
    t.rect(x - 14, y, 28, 4, '#d9a33c');
    t.rect(x - 14, y, 28, 1, '#fff0b3');
    t.rect(x - 1, y - 5, 3, 5, '#a8741e');
  });
  p.rect(x - 12, y + 5, 24, 1, '#fff6d0');
}
function rope(p, from, to, y) {
  for (const x of [from, to]) {
    p.part(t => {
      t.rect(x - 1, y - 24, 3, 24, '#d9a33c');
      t.rect(x - 5, y - 2, 11, 3, '#a8741e');
      t.ell(x, y - 26, 3, 3, '#f5cf6b');
    });
    p.rect(x - 1, y - 23, 1, 20, '#fff0b3');
  }
  p.part(t => {
    for (let x = from + 3; x < to - 1; x++) {
      const k = (x - from) / (to - from);
      t.rect(x, y - 21 + Math.sin(k * Math.PI) * 9, 1, 3, x % 4 ? '#b52e42' : '#8a1f33');
    }
  });
}
/* somewhere to sit and look */
function bench(p, x, y) {
  for (const a of [x + 5, x + 55]) p.block(a, y - 9, 5, 10, '#6e4430');
  p.block(x, y - 15, 66, 8, '#b5473f');
  for (const a of [16, 33, 50]) p.put(x + a, y - 12, '#7a1f30');
}
/* One room as a picture. nr: which one, spots: from plan(), donors: who hangs there (one less when the last frame is still free) */
export function room(w, nr, spots, donors, packs) {
  const p = walls(w, nr),
    mid = Math.round(w / 2);
  if (!nr) lamp(p, mid, BIG.y - 27, 170);
  spots.forEach((s, i) => {
    const q = s.plate;
    if (s.large) painting(p, s.x, s.y, s.w, s.h, donors[i], packs, BIG.b);
    else framed(p, s.x, s.y, s.w, s.h, donors[i], packs);
    if (s.large) {
      plate(p, q.x, q.y, q.w, q.h, '#d9a33c');
      sign(p, q.x + q.w - 1, q.y + 1, donors[i]?.sign);
    } else tag(p, q.x, q.y, q.w, q.h, donors[i]);
  });
  if (nr) bench(p, mid - 33, FLOOR + 20);
  else rope(p, mid - 108, mid + 108, FLOOR + 16);
  return p;
}
