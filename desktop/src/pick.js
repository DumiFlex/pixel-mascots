/* Which of the last seconds is the one to keep. A picture somebody took a little late should still show the goose in the air and
   not the goose tidying up. */
import { isKept } from '../../player/kept.js';

/* The best picture of an easter egg, where the measure further down doesn't find it: the animation and
   the number of the picture in it. Found by looking through every easter egg. No animation: it isn't there itself, but hangs on a
   wire or sits in something */
const BEST = {
  gus: {
    scream: ['scream', 81],
    reeds: ['reeds', 46],
    golden: ['golden', 54],
    snowgoose: ['snowgoose', 61],
    thief: ['mine', 16],
    crate: ['crate', 85],
    migrate: ['flap', 11],
    choir: ['flap', 8],
    flake: ['flake', 38],
  },
  rollo: {
    disco: ['groove', 24],
    lick: ['egg-lick', 17],
    snowballs: ['egg-snowed', 9],
    plane: ['look', 15],
    giant: ['egg-freeze', 27],
    wire: [],
  },
  bruno: {
    yuzus: ['yuzus', 121],
    trojan: ['trojan', 108],
    flock: ['sneeze', 20],
    flood: ['float', 41],
    flake: ['flake', 48],
    sub: ['sub', 25],
  },
  cobble: { saber: ['saber', 37], chase: ['run', 58], boulder: ['boulder', 41] },
  moby: {
    lonely: ['sink', 49],
    birds: ['birds', 66],
    balloon: ['balloon', 76],
    petunia: ['petunia', 49],
    angry: ['smash', 43],
    snowwhale: ['snowwhale', 62],
  },
  brick: {
    kiln: ['kiln', 130],
    igloo: ['igloo', 122],
    oz: ['oz', 124],
    army: ['scared', 15],
    tungsten: ['tungsten', 166],
    qblock: ['qblock', 61],
    portal: ['portal', 60],
    thinker: ['thinker', 136],
  },
  nimbo: {
    thumbs: ['thumbs', 89],
    hamster: ['hamster', 41],
    snake: ['scared', 38],
    clip: ['clip', 34],
    dialup: ['dialup', 150],
    corner: ['fly', 45],
    shapes: ['shapes', 94],
    goblins: ['goblins', 164],
  },
  nook: {
    sudo: ['sudo', 112],
    football: ['football', 69],
    balcony: ['balcony', 151],
    rubber: ['rubber', 110],
    droste: ['droste', 70],
    advent: ['advent', 170],
    vim: ['vim', 111],
    tumble: ['tumble', 175],
  },
};
/* the same for the shape in an empty pocket */
export const bestOf = (id, egg) => BEST[id]?.[egg];
const isBest = (m, c) => {
  const b = BEST[m.on?.by]?.[m.on?.id];
  return b && (b[0] ? c?.anim === b[0] && Math.abs(c.f - b[1]) < 3 : !c?.anim);
};

/* the box around what is drawn, in pixels of the picture: [left, top, right, bottom], or null when there is nothing */
const boxes = new WeakMap();
export function boxOf(px, w, h) {
  if (boxes.has(px)) return boxes.get(px);
  let q = px;
  if (isKept(px)) px.fill((q = new Uint32Array(w * h)));
  let [a, b, c, d] = [w, h, -1, -1];
  for (let y = 0, i = 0; y < h; y++)
    for (let x = 0; x < w; x++, i++)
      if (q[i]) {
        if (x < a) a = x;
        if (x > c) c = x;
        if (y < b) b = y;
        d = y;
      }
  const box = c < 0 ? null : [a, b, c + 1, d + 1];
  boxes.set(px, box);
  return box;
}
const drawnPart = p => (p.pack ? (p.px ||= p.pack.draw(...p.shown)) : p.px);
/* the same box on the desktop, in pixels of the drawing */
export function spot(p) {
  const w = p.pack?.W ?? p.w ?? p.wide,
    h = p.pack?.H ?? p.h ?? p.tall;
  let box = p.pack || p.px ? boxOf(drawnPart(p), w, h) : [0, 0, w, h];
  if (!box) return null;
  if (p.clip)
    box = [Math.max(box[0], p.clip[0]), Math.max(box[1], p.clip[1]), Math.min(box[2], p.clip[2]), Math.min(box[3], p.clip[3])];
  if (box[2] <= box[0] || box[3] <= box[1]) return null;
  const [a, b, c, d, e, f] = p.m,
    xs = [],
    ys = [];
  for (const x of [box[0], box[2]])
    for (const y of [box[1], box[3]]) {
      xs.push(a * x + c * y + e);
      ys.push(b * x + d * y + f);
    }
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}
export const around = (a, b) =>
  a && b ? [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])] : a || b;

const SMALL = 114, // what fits on a card of the usual size
  NEAR = 60, // so far from who it is about something still belongs to it, in pixels of the drawing
  WIDE = 254,
  CLOSE = 0.4, // so much closer they may move for a selfie
  HIGH = 150; // what fits on the largest card

/* who a moment is about */
export const cast = (m, only) => {
  const l = m.on ? [m.on.by, ...(m.on.with || [])] : [only];
  return m.crew.filter(c => l.includes(c.id));
};
const boxAround = (m, c) =>
  m.parts.reduce((b, p) => (p.pet === c.id ? around(b, spot(p)) : b), null) || [c.x - c.half, c.y - c.high, c.x + c.half, c.y];
/* what belongs in the picture, and the box around all of it */
export function frame(m, only) {
  let who = cast(m, only),
    box = null;
  const first = who.find(c => c.id === m.on?.by) || who[0];
  /* whoever is too far away stays out of it, so nobody is cut in half at the side */
  if (first) {
    const l = who.map(c => ({ c, b: boxAround(m, c) })).sort((p, q) => Math.abs(p.c.x - first.x) - Math.abs(q.c.x - first.x));
    who = [];
    for (const { c, b } of l) {
      const all = around(box, b);
      if (c !== first && (all[2] - all[0] > WIDE || all[3] - all[1] > HIGH)) continue;
      box = all;
      who.push(c);
    }
  }
  const names = new Set(who.map(c => c.id));
  if (!box) {
    /* it isn't there itself, but on a sleigh or in a rocket */
    if (m.on)
      for (const p of m.parts) {
        const s = p.px && spot(p);
        if (
          s &&
          s[2] - s[0] < WIDE &&
          s[3] - s[1] < HIGH &&
          (!box || (s[2] - s[0]) * (s[3] - s[1]) > (box[2] - box[0]) * (box[3] - box[1]))
        )
          box = s;
      }
    if (!box) return null;
  }
  /* on an ordinary day only what they have on them, not what lies about */
  const far = m.on ? NEAR : 3,
    near = [box[0] - far, box[1] - NEAR * 1.5, box[2] + far, box[3] + 12],
    all = [];
  for (const p of m.parts) {
    if (p.pet) {
      if (names.has(p.pet)) all.push(p);
      continue;
    }
    const s = spot(p);
    if (!s || s[0] > near[2] || s[2] < near[0] || s[1] > near[3] || s[3] < near[1]) continue;
    all.push(p);
    const more = around(box, s);
    if (p.px && more[2] - more[0] < WIDE && more[3] - more[1] < HIGH) box = more;
  }
  return { parts: all, box, who };
}
/* what they do while they wait for the others or come over */
const DULL = /^(idle|walk|run|sway|look|roof|stare|sneak)/,
  ASLEEP = /^(sleep|oneleg|nap|hang-sleep)/; // the end of many an evening, and only of a lullaby the best part
/* How much there is to see: everything taken out, up in the air, close together and nobody hidden. 0 for one nobody should get */
export function worth(m, only) {
  const x = frame(m, only);
  if (!x) return 0;
  const [a, b, c, d] = x.box,
    all = (c - a) * (d - b);
  /* counted in squares, so somebody who stands behind somebody else counts for nothing */
  const seen = new Set();
  for (const p of x.parts) {
    const s = (p.pack || p.px) && spot(p);
    if (s && s[2] - s[0] < WIDE && s[3] - s[1] < HIGH)
      for (let u = s[0] >> 2; u < s[2] / 4; u++) for (let v = s[1] >> 2; v < s[3] / 4; v++) seen.add(u * 4096 + v);
  }
  const sum = seen.size * 16,
    group = m.on?.kind === 'group',
    dull = c => DULL.test(c.anim) || (ASLEEP.test(c.anim) && m.on.id !== 'lullaby'),
    busy = group ? x.who.filter(c => !dull(c)).length / x.who.length : 1,
    good = x.who.length ? x.who.filter(p => p.good).length / x.who.length : 1,
    fits = Math.min(1, (group ? WIDE : SMALL) / (c - a), HIGH / (d - b));
  return (
    (0.1 + good) *
    (0.3 + busy) *
    (0.3 + x.who.length / (cast(m, only).length || 1)) *
    Math.sqrt(sum) *
    (0.4 + 0.6 * Math.min(1, sum / all)) *
    fits ** 2 *
    (group && m.on.id === 'tower' ? ((d - b) / 40) ** 3 : 1) * // the higher the better
    (isBest(m, x.who[0]) ? 99 : 1)
  );
}
const RANK = { egg: 2, group: 1 };
/* the place in the list to begin with, and from where to where it is about the same thing */
export function pick(list, only) {
  if (!list.length) return null;
  const last = list.at(-1),
    on = list.reduce((best, m) => (m.on && (!best || RANK[m.on.kind] >= RANK[best.kind]) ? m.on : best), null);
  let from = 0,
    to = list.length - 1;
  if (on) {
    from = list.findIndex(m => m.on?.run === on.run);
    to = list.findLastIndex(m => m.on?.run === on.run);
    /* it still finishes what it did before */
    const what = m => m.crew.find(c => c.id === on.by)?.anim,
      before = what(list[from]),
      after = list.findIndex((m, i) => i > from && i <= to && what(m) !== before);
    if (before !== on.id && after > 0) from = after;
  } else from = list.findIndex(m => last.t - m.t < 1500);
  let at = to,
    best = -1;
  for (let i = from; i <= to; i++) {
    const v = worth(list[i], only ?? on?.by);
    if (v > best || (!on && v === best)) [at, best] = [i, v]; // nothing going on: as it was when you pressed
  }
  return { at, from, to, on };
}

/* For a selfie everybody moves up, as you do: where they stand too far apart for one picture, in all pictures of it they stand closer.
   Whoever is somewhere in front of somebody else already stays in front */
export function moveUp(list, i) {
  const m = list[i],
    who = m.on?.id === 'selfie' ? cast(m) : [];
  if (who.length < 2) return list;
  const xs = who.map(c => c.x),
    mid = (Math.max(...xs) + Math.min(...xs)) / 2,
    /* how far each reaches to both sides, with whatever is in its hands */
    l = who.map(c => {
      const [a, , b] = boxAround(m, c);
      return { ...c, a, b };
    }),
    goes = (c, f) => Math.round((mid - c.x) * (1 - f)),
    wide = f => Math.max(...l.map(c => c.b + goes(c, f))) - Math.min(...l.map(c => c.a + goes(c, f)));
  let f = 1;
  while (f > CLOSE && wide(f) > WIDE) f -= 0.05;
  if (f === 1) return list;
  const by = new Map(l.map(c => [c.id, goes(c, f)]));
  return list.map(x => ({
    ...x,
    crew: x.crew.map(c => ({ ...c, x: c.x + (by.get(c.id) || 0) })),
    parts: x.parts.map(p => (by.get(p.pet) ? { ...p, m: [...p.m.slice(0, 4), p.m[4] + by.get(p.pet), p.m[5]] } : p)),
  }));
}
