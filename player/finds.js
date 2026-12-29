/* What a find of the snail post looks like by itself, before anybody has it on: a hat or a scarf is cut out of the drawing of who
   wears it, a costume lies there folded, a colour comes in a pot. */
import { fitted } from './guests.js';
import { RARITY, rarityOf } from './rules.js';

const LINE = '#2b1b33';
/* everything that touches or nearly does, as lists of places in the picture, the largest first */
const NEAR = [-2, -1, 0, 1, 2];
function islands(px, W) {
  const near = NEAR.flatMap(y => NEAR.map(x => y * W + x)),
    seen = new Set(),
    out = [];
  px.forEach((c, i) => {
    if (!c || seen.has(i)) return;
    const l = [],
      next = [i];
    seen.add(i);
    while (next.length) {
      const j = next.pop();
      l.push(j);
      for (const d of near)
        if (px[j + d] && !seen.has(j + d)) {
          seen.add(j + d);
          next.push(j + d);
        }
    }
    out.push(l);
  });
  return out.sort((a, b) => b.length - a.length);
}
/* what is drawn anew when it has this on */
function change(pack, wear, colour) {
  const id = pack.states.idle[0],
    draw = w => pack.draw(id, 0, { ...pack.dress(w, colour), shadow: false, steady: true, nobird: 1, dir: pack.faces }),
    bare = draw(pack.wear[0].id);
  return draw(wear).map((c, i) => (c && c !== bare[i] ? c : null));
}
/* a hat, a scarf or something to hold: { w, h, px, at }, at being where its bottom middle is when it is worn, from its feet */
function worn(pack, wear) {
  const { W, feet } = pack,
    px = change(pack, wear, pack.colours[0]?.id || ''),
    l = islands(px, W),
    small = l[0].length < 40, // several loose parts, such as notes that fly round a head
    held = pack.slots?.hand?.includes(wear),
    top = x => Math.floor(Math.min(...x) / W),
    /* the one that sits on top is it: a friend of his may have put on a small one of his own */
    main = small ? l[0] : l.filter(x => x.length > 30).sort((x, y) => top(x) - top(y))[0],
    keep = new Set(
      small || held ? l.filter(x => x === main || x.length > (held ? 1 : Math.max(6, main.length * 0.25))).flat() : main,
    );
  let x0 = W,
    x1 = 0,
    y0 = pack.H,
    y1 = 0;
  for (const i of keep) {
    const x = i % W,
      y = Math.floor(i / W);
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);
  }
  /* where a hand was in front of a stick, it goes on as it is above */
  if (held)
    for (let y = y0 + 1; y <= y1; y++)
      if (!px.slice(y * W + x0, y * W + x1 + 1).some((_, i) => keep.has(y * W + x0 + i)))
        for (let i = (y - 1) * W + x0; i <= (y - 1) * W + x1; i++)
          if (keep.has(i)) {
            px[i + W] = px[i];
            keep.add(i + W);
          }
  const w = x1 - x0 + 1,
    h = y1 - y0 + 1;
  return {
    w,
    h,
    px: Array.from({ length: w * h }, (_, i) => {
      const q = (y0 + Math.floor(i / w)) * W + x0 + (i % w);
      return keep.has(q) ? px[q] : null;
    }),
    at: [(x0 + x1 + 1) / 2 - feet.x - 0.5, feet.y - y1],
  };
}
const drawing = (rows, ink) => ({ w: rows[0].length, h: rows.length, px: rows.flatMap(r => [...r].map(c => ink[c] || null)) });
const light = c => parseInt(c.slice(1, 3), 16) + parseInt(c.slice(3, 5), 16) + parseInt(c.slice(5, 7), 16);
/* a costume, folded, in the colours it has most of, with a ribbon in the colour of how rare it is */
function costume(pack, wear, ribbon) {
  const n = new Map();
  for (const c of change(pack, wear, pack.colours[0]?.id || '')) if (c && light(c) > 150) n.set(c, (n.get(c) || 0) + 1);
  const [a = '#dfe3f2', b = a, c = b] = [...n].sort((p, q) => q[1] - p[1]).map(x => x[0]);
  return drawing(
    [
      '.......RR.RR.......',
      '.......R.R.R.......',
      '.kkkkkkkRRRkkkkkkk.',
      'kaaaaaaaRRRaaaaaaak',
      'kaaaaaaaRRRaaaaaaak',
      'kkkkkkkkRRRkkkkkkkk',
      'kbbbbbbbRRRbbbbbbbk',
      'kbbbbbbbRRRbbbbbbbk',
      'kkkkkkkkRRRkkkkkkkk',
      'kcccccccRRRccccccck',
      '.kkkkkkkRRRkkkkkkk.',
    ],
    { k: LINE, a, b, c, R: ribbon },
  );
}
const pot = swatch =>
  drawing(
    [
      '....hhhhh....',
      '..hh.....hh..',
      '.hkkkkkkkkkh.',
      '.kccwwccccck.',
      'kkkkkkkkkkkkk',
      'kccmcccccmcsk',
      'kccmcccccmssk',
      'kcmmmcccmmssk',
      'kcmmmcmcmmssk',
      'kmmmmmmcmmssk',
      'kmmmmmmmmmssk',
      '.kkkkkkkkkkk.',
    ],
    { k: LINE, h: '#5b6480', c: swatch, w: '#ffffff', m: '#c9d3e6', s: '#8a93ab' },
  );
/* What there is a drawing of by itself (guests.js) needs no cutting out: only a line round it, and where on him it sits, which is
   where most of it is found again */
function apart(pack, thing) {
  const pic = fitted(thing.id, pack.id);
  if (!pic) return null;
  const { W, H, feet } = pack,
    px = change(pack, thing.id, pack.colours[0]?.id || ''),
    dots = pic.px.flatMap((c, i) => (c ? [[i % pic.w, Math.floor(i / pic.w), c]] : []));
  let best = [-1, 0, 0];
  for (let y = 0; y <= H - pic.h; y++)
    for (let x = 0; x <= W - pic.w; x++) {
      let n = 0;
      for (const [a, b, c] of dots) if (px[(y + b) * W + x + a] === c) n++;
      if (n > best[0]) best = [n, x, y];
    }
  const w = pic.w + 2,
    h = pic.h + 2,
    out = Array(w * h).fill(null);
  for (const [x, y] of dots) for (const d of [1, w, w + 2, 2 * w + 1]) out[y * w + x + d] = LINE;
  for (const [x, y, c] of dots) out[(y + 1) * w + x + 1] = c;
  return { w, h, px: out, at: [best[1] + pic.w / 2 - feet.x - 0.5, feet.y - best[2] - pic.h] };
}
const known = new Map();
/* how: 'worn' (with at), 'costume', 'colours' or 'foods' */
/* an emoji is a card with a face on it, whoever it is of */
const face = back =>
  drawing(
    [
      '.kkkkkkkkkkkkk.',
      'kwwwwwwwwwwwwwk',
      'kwwwwkkkkkwwwwk',
      'kwwwkyyyyykwwwk',
      'kwwkyyyyyyykwwk',
      'kwkyykyyykyykwk',
      'kwkyykyyykyykwk',
      'kwkyyyyyyyyykwk',
      'kwkyykyyykyykwk',
      'kwwkyykkkyykwwk',
      'kwwwkyyyyykwwwk',
      'kwwwwkkkkkwwwwk',
      'kRRRRRRRRRRRRRk',
      '.kkkkkkkkkkkkk.',
    ],
    { k: LINE, w: '#fffdf7', y: '#ffc93f', R: back },
  );
export function findOf(pack, kind, thing) {
  const key = `${pack.id} ${kind} ${thing.id}`;
  if (!known.has(key))
    known.set(
      key,
      kind === 'foods'
        ? { ...pack.thing(thing.id), how: kind }
        : kind === 'emojis'
          ? { ...face(RARITY[rarityOf(thing)].colour), how: kind }
          : kind === 'colours'
            ? { ...pot(thing.swatch), how: kind }
            : pack.slots?.full?.includes(thing.id)
              ? { ...costume(pack, thing.id, RARITY[rarityOf(thing)].colour), how: 'costume' }
              : { ...(apart(pack, thing) || worn(pack, thing.id)), how: 'worn' },
    );
  return known.get(key);
}
