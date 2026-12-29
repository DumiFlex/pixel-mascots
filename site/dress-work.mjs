/* What is on the bench of dress.html: a piece of clothing with a drawing for every mascot. Whoever has none of his own gets one
   that is made from the closest there is, with whole columns and rows left out or doubled, so all pixels stay the same size.

   A picture is { w, h, data }, as everywhere in the workshop, and always as large as FRAME says: the spot that sits on the
   mascot is at the same place in all of them. */
import { HEADS, SIZES } from '../dist/parts/player.mjs';
import { blank, bounds, cut, hex, lay } from './workshop-sheet.mjs?v=136';

/* the room there is, and the spot in it: on top of the head, or at the throat */
export const FRAME = { head: { w: 44, h: 44, pin: [22, 30] }, neck: { w: 44, h: 42, pin: [22, 8] } };
/* how far a hat goes down over the top of the head */
export const DEEP = { gus: 1, dunk: 2, rollo: 0, bruno: 1, moby: 3, nook: 2, lump: 1, cobble: 3, nimbo: 5, brick: 3, mop: 5, noodle: 3 };
const LETTERS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+=',
  headOf = id => HEADS[id] || 20,
  deepOf = id => DEEP[id] ?? 2;

/* ---- another size ---- */
const at = (p, x, y) => {
  const i = (y * p.w + x) * 4;
  return p.data[i + 3] ? (p.data[i] << 16) | (p.data[i + 1] << 8) | p.data[i + 2] : -1;
};
/* how much two pixels differ: a hole beside colour is worse than any two colours */
const far = (a, b) => {
  if (a === b) return 0;
  if (a < 0 || b < 0) return 4;
  return Math.min(3, 0.6 + [16, 8, 0].reduce((n, s) => n + Math.abs(((a >> s) & 255) - ((b >> s) & 255)), 0) / 110);
};
/* Which of the lines are there afterwards, in order. The change is spread over all of it, and each part of it gives up, or
   doubles, the line that is most like its neighbour: there nobody sees it */
function pick(lines, to) {
  const n = lines.length,
    k = Math.abs(to - n),
    differ = (a, b) => (b ? a.reduce((s, v, i) => s + far(v, b[i]), 0) : 99),
    cost = lines.map((l, i) => Math.min(differ(l, lines[i - 1]), differ(l, lines[i + 1]))),
    times = Array(n).fill(1);
  for (let j = 0; j < k; j++) {
    const a = (j * n) / k,
      b = Math.max(((j + 1) * n) / k, a + 1);
    let best = -1,
      least = Infinity;
    for (let i = to < n ? Math.ceil(a) : Math.floor(a); i < Math.min(b, n); i++) {
      if (!times[i]) continue;
      const v =
        cost[i] + (Math.abs(i - (a + b - 1) / 2) / (b - a)) * 1.5 + (to < n ? (times[i - 1] === 0 ? 3 : 0) : (times[i] - 1) * 6);
      if (v < least) [least, best] = [v, i];
    }
    if (best < 0) best = times.findLastIndex(Boolean);
    times[best] += to < n ? -1 : 1;
  }
  return times.flatMap((t, i) => Array(t).fill(i));
}
/* p at w by h, and where the spot is in it */
export function sized(p, [px, py], w, h) {
  const xs = pick(
      Array.from({ length: p.w }, (_, x) => Array.from({ length: p.h }, (_, y) => at(p, x, y))),
      w,
    ),
    ys = pick(
      Array.from({ length: p.h }, (_, y) => xs.map(x => at(p, x, y))),
      h,
    ),
    out = blank(w, h);
  ys.forEach((y, j) =>
    xs.forEach((x, i) => out.data.set(p.data.subarray((y * p.w + x) * 4, (y * p.w + x) * 4 + 4), (j * w + i) * 4)),
  );
  const spot = (l, v) => l.filter(i => i < v).length;
  return { pic: out, pin: [spot(xs, px), spot(ys, py)] };
}

/* ---- the drawings ---- */
export const empty = on => blank(FRAME[on].w, FRAME[on].h);
/* whose drawing is the closest: with the same width, the first that was drawn */
export const closest = (part, who) =>
  Object.keys(part.own).sort((a, b) => Math.abs(headOf(a) - headOf(who)) - Math.abs(headOf(b) - headOf(who)))[0];
/* something small round the neck, such as a medal, is as large on everybody */
export const isSmall = (part, on) => {
  const from = Object.keys(part.own)[0],
    b = from && bounds(part.own[from]);
  return on === 'neck' && !!b && b[2] - b[0] + 1 <= 9;
};
export function suggested(part, on, who) {
  const from = closest(part, who),
    p = from && part.own[from],
    b = p && bounds(p);
  if (!b) return empty(on);
  const { pin, w: W, h: H } = FRAME[on],
    [l, t, r, d] = b,
    [w, h] = [r - l + 1, d - t + 1],
    same = part.same ?? isSmall(part, on),
    k = same ? 1 : headOf(who) / headOf(from),
    [mw, mh] = SIZES[on],
    q = sized(cut(p, l, t, w, h), [pin[0] - l, pin[1] - t], Math.max(1, Math.min(mw, Math.round(w * k))), Math.max(1, Math.min(mh, Math.round(h * k ** 0.85)))); // prettier-ignore
  /* a hat goes as deep as it does on the others, more or less for the shape of the head */
  const y = on === 'head' ? pin[1] + (d + 1 - pin[1]) + deepOf(who) - deepOf(from) - q.pic.h : pin[1] - q.pin[1];
  const x = same ? l : pin[0] - q.pin[0];
  return lay(empty(on), q.pic, Math.max(0, Math.min(W - q.pic.w, x)), Math.max(0, Math.min(H - q.pic.h, y)));
}
export const picture = (part, on, who) => part.own[who] || suggested(part, on, who);
export const drawn = part => !!part && Object.values(part.own).some(p => bounds(p));

/* ---- the file ---- */
/* it: { id, name, by, about, head, neck, tones, left }, with head and neck { own: { who: picture }, same } and left the ones it
   isn't for. who: everybody there is. Gives what goes into clothes.json */
export function written(it, who) {
  const all = who.filter(x => !it.left.includes(x)),
    out = { format: 1, id: it.id, name: it.name };
  for (const k of ['by', 'about']) if (it[k]) out[k] = it[k];
  if (it.left.length) out.for = all;
  for (const on of ['head', 'neck']) {
    if (!drawn(it[on])) continue;
    const key = new Map(),
      fits = {};
    for (const x of all) {
      const p = picture(it[on], on, x),
        b = bounds(p);
      if (!b) continue;
      const [l, t, r, d] = b,
        rows = [];
      for (let y = t; y <= d; y++) {
        let row = '';
        for (let i = l; i <= r; i++) {
          const o = (y * p.w + i) * 4,
            c = p.data[o + 3] ? hex(p.data, o) : '';
          if (c && !key.has(c)) key.set(c, LETTERS[key.size] || '?');
          row += c ? key.get(c) : '.';
        }
        rows.push(row);
      }
      fits[x] = { pin: [FRAME[on].pin[0] - l, FRAME[on].pin[1] - t], rows };
    }
    out[on] = { colours: Object.fromEntries([...key].map(([c, k]) => [k, c])), fits };
  }
  if (it.tones) out.tones = it.tones;
  return out;
}
/* and back. Everything in a file counts as drawn by hand */
export function read(clothes, who) {
  const it = { id: clothes.id, name: clothes.name, by: clothes.by || '', about: clothes.about || '', head: null, neck: null, tones: clothes.tones || null, left: clothes.for ? who.filter(x => !clothes.for.includes(x)) : [] }; // prettier-ignore
  for (const on of ['head', 'neck']) {
    if (!clothes[on]) continue;
    const { colours, fits } = clothes[on],
      own = {};
    for (const [x, { rows, pin }] of Object.entries(fits)) {
      const p = empty(on);
      rows.forEach((row, j) =>
        [...row].forEach((k, i) => {
          const [a, b] = [FRAME[on].pin[0] - pin[0] + i, FRAME[on].pin[1] - pin[1] + j];
          if (colours[k] && a >= 0 && b >= 0 && a < p.w && b < p.h)
            p.data.set([1, 3, 5].map(n => parseInt(colours[k].slice(n, n + 2), 16)).concat(255), (b * p.w + a) * 4);
        }),
      );
      own[x] = p;
    }
    it[on] = { own };
  }
  return it;
}
/* what doesn't go into a file: { on, who, text } */
export function troubles(it, who) {
  const out = [];
  for (const on of ['head', 'neck']) {
    if (!it[on]) continue;
    const [w, h] = SIZES[on],
      inks = new Set();
    for (const x of who.filter(y => !it.left.includes(y))) {
      const p = picture(it[on], on, x),
        b = bounds(p);
      if (b && (b[2] - b[0] >= w || b[3] - b[1] >= h)) out.push({ on, who: x, text: `is ${b[2] - b[0] + 1} by ${b[3] - b[1] + 1} pixels, ${w} by ${h} is the most` }); // prettier-ignore
      for (let i = 0; i < p.data.length; i += 4) if (p.data[i + 3]) inks.add(hex(p.data, i));
    }
    if (inks.size > LETTERS.length) out.push({ on, who: '', text: `has ${inks.size} colours, ${LETTERS.length} is the most` });
  }
  return out;
}
