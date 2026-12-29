/* Which of the last seconds is the one to keep. A picture somebody took a little late should still show the goose in the air and
   not the goose tidying up. */
import { isKept } from '../../player/kept.js';

/* The best picture of an easter egg, where the measure further down doesn't find it: the animation and
   the number of the picture in it, and how far from it is still fine. Found by looking through every easter egg. No animation: it isn't there itself, but hangs on a
   wire or sits in something. Only a number: so much of it is over by then */
const BEST = {
  gus: {
    wall: ['dizzy', 20],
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
    snowballs: ['egg-snowed', 5],
    plane: ['look', 7, 5],
    wire: [],
    chomp: 0.6,
    giant: ['egg-freeze', 24],
    gold: ['idle-front', 20],
    ghost: ['idle-calm', 27],
    yarn: ['egg-run', 48, 9],
    shark: ['fright', 8],
    dodge: ['egg-dodge', 40],
    firefly: ['egg-firefly', 15],
  },
  bruno: {
    wall: ['hearts', 20],
    yuzus: ['yuzus', 121],
    trojan: ['trojan', 108],
    flock: ['sneeze', 20],
    flood: ['float', 41],
    flake: ['flake', 48],
    sub: ['sub', 25],
    blocks: ['blocks', 83],
    noodle: ['noodle', 81],
    space: ['ride', 63],
    fanfare: ['fanfare', 106],
    snowcap: ['snowcap', 74],
  },
  cobble: {
    saber: ['saber', 37],
    chase: ['run', 58],
    party: ['fireworks', 22],
    pebbles: ['tapcall', 40],
    space: ['stars', 4],
    wish: ['stars', 54],
    boulder: ['boulder', 41, 15],
  },
  moby: {
    wall: ['dizzy', 28],
    lonely: ['sink', 63, 5],
    sky: ['fly', 20, 18],
    birds: ['birds', 66],
    balloon: ['balloon', 76],
    petunia: ['petunia', 26],
    angry: ['smash', 43],
    snowwhale: ['snowwhale', 62],
    blocks: ['blocks', 106],
    pop: ['stare', 22],
    frozen: ['frozen', 47],
    rainbow: ['rainbow', 28],
    orchestra: ['orchestra', 51],
    space: ['balloon', 71],
    caught: ['caught', 21],
  },
  brick: {
    rival: ['dance', 15],
    wall: ['knock', 14],
    kiln: ['kiln', 63],
    igloo: ['igloo', 122],
    snowcube: ['snowcube', 117, 6],
    oz: ['oz', 124],
    army: ['scared', 8],
    tungsten: ['tungsten', 166],
    qblock: ['qblock', 61],
    portal: ['portal', 60],
    thinker: ['thinker', 136],
    rave: ['rave', 65],
    anvil: ['anvil', 60],
    pyramid: ['proud', 8],
  },
  nimbo: {
    wall: ['dizzy', 20],
    thumbs: ['thumbs', 91, 9],
    hamster: ['hamster', 41],
    snake: ['scared', 62],
    clip: ['clip', 34],
    dialup: ['dialup', 150],
    corner: ['fly', 45],
    shapes: ['shapes', 94],
    goblins: ['goblins', 164],
    angel: ['angel', 120],
    rival: ['dance', 15],
    hal: ['hal', 113],
  },
  nook: {
    wall: ['dizzy', 20],
    sudo: ['sudo', 112],
    football: ['football', 69],
    balcony: ['balcony', 151],
    rubber: ['rubber', 172],
    droste: ['droste', 70],
    advent: ['advent', 170],
    vim: ['vim', 111],
    tumble: ['tumble', 175],
    tap: ['tap', 174],
    rmrf: ['rmrf', 98],
    puppet: ['puppet', 92],
    train: ['train', 186],
    bigbad: ['bigbad', 44],
  },
};
/* the same for the shape in an empty pocket */
export const bestOf = (id, egg) => (Array.isArray(BEST[id]?.[egg]) ? BEST[id][egg] : undefined);
const isBest = (m, c) => {
  const b = bestOf(m.on?.by, m.on?.id);
  return b && (b[0] ? c?.anim === b[0] && Math.abs(c.f - b[1]) < (b[2] || 3) : !c?.anim);
};

/* the easter eggs that say themselves what their picture is, see shot() in player/scene.js */
export const SAYS = {};
/* has the best of this easter egg been there? With most of them nobody knows, and any moment will do */
export const seenBest = (list, on) =>
  !(bestOf(on.by, on.id) || SAYS[on.by]?.includes(on.id)) ||
  list.some(
    m =>
      m.on?.run === on.run &&
      (m.on.key ||
        isBest(
          m,
          m.crew.find(c => c.id === on.by),
        )),
  );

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
/* around what a scene says has to be in its picture, when it says so */
const keyBox = m =>
  m.on?.key &&
  [
    ...m.crew.filter(c => m.on.key.includes(c.id)).map(c => boxAround(m, c)),
    ...m.parts.filter(p => p.key === m.on.run && p.fade !== 0).map(spot),
  ].reduce(around, null);
/* what belongs in the picture, and the box around all of it */
export function frame(m, only) {
  let who = cast(m, only),
    box = null;
  const key = keyBox(m),
    must = key ? who.filter(c => m.on.key.includes(c.id)) : [],
    first = key ? null : who.find(c => c.id === m.on?.by) || who[0],
    mid = key ? (key[0] + key[2]) / 2 : first?.x;
  /* whoever is too far away stays out of it, so nobody is cut in half at the side */
  if (first || key) {
    const l = who
      .filter(c => !must.includes(c))
      .map(c => ({ c, b: boxAround(m, c) }))
      .sort((p, q) => Math.abs(p.c.x - mid) - Math.abs(q.c.x - mid));
    who = [...must];
    box = key;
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
    if (p.key && p.key === m.on?.run) {
      all.push(p);
      continue;
    }
    if (!s || s[0] > near[2] || s[2] < near[0] || s[1] > near[3] || s[3] < near[1]) continue;
    all.push(p);
    const more = around(box, s);
    if (p.px && more[2] - more[0] < WIDE && more[3] - more[1] < HIGH) box = more;
  }
  return { parts: all, box, who };
}
/* How much of each of them is behind somebody else, and how much of its face: { id: [share, share of the face] }.
   by: how far each of them is moved to the side. Things don't count, for most of them are in somebody's hands */
const FACE = 9; // px around its mouth
const pixelsOf = p => {
  const { W, H } = p.pack,
    px = drawnPart(p);
  if (!isKept(px)) return px;
  let q = pixels.get(px);
  if (!q) {
    pixels.set(px, (q = new Uint32Array(W * H)));
    px.fill(q);
  }
  return q;
};
const pixels = new WeakMap();
export function hidden(parts, by = {}) {
  const top = new Map(), // who is seen in a pixel, and whether it is face
    all = {};
  for (const p of parts) {
    if (!p.pet || !p.pack) continue;
    const { W, H, mouth, feet, body } = p.pack,
      px = pixelsOf(p),
      [a, b, c, d, e, f] = p.m,
      [l, t, r, u] = p.clip || [0, 0, W, H],
      [ahead, up] = mouth || [body.w * 0.4, body.h * 0.5],
      way = p.shown[2]?.dir === 1 ? 1 : -1,
      [mx, my] = [feet.x + way * ahead, feet.y - up - 4],
      n = (all[p.pet] ||= [0, 0, 0, 0]);
    for (let y = Math.max(0, t | 0); y < Math.min(H, u); y++)
      for (let x = Math.max(0, l | 0); x < Math.min(W, r); x++) {
        if (!px[y * W + x]) continue;
        const at = Math.round(a * x + c * y + e + (by[p.pet] || 0)) * 8192 + Math.round(b * x + d * y + f),
          face = Math.abs(x - mx) <= FACE && Math.abs(y - my) <= FACE,
          was = top.get(at);
        if (was && was[0] !== p.pet) {
          all[was[0]][1]++;
          if (was[1]) all[was[0]][3]++;
        }
        n[0]++;
        if (face) n[2]++;
        top.set(at, [p.pet, face]);
      }
  }
  return Object.fromEntries(Object.entries(all).map(([id, [n, k, f, g]]) => [id, [k / (n || 1), g / (f || 1)]]));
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
    many = group || m.on?.with?.length > 0,
    /* 1 for somebody who does something, less for one who only stands there, nothing for one who sleeps */
    does = c => (ASLEEP.test(c.anim) && m.on.id !== 'lullaby' ? 0 : DULL.test(c.anim) ? 0.35 : 1),
    /* whoever it is about counts as much as all of them, so it isn't the moment they wave at each other before it begins */
    lead = x.who.find(c => c.id === m.on?.by),
    busy = group ? (x.who.reduce((n, c) => n + does(c), 0) / x.who.length + (lead ? does(lead) : 0)) / 2 : 1,
    good = x.who.length ? x.who.filter(p => p.good).length / x.who.length : 1,
    fits = m.on?.key ? 1 : Math.min(1, (many ? WIDE : SMALL) / (c - a), HIGH / (d - b));
  return (
    (0.1 + good) *
    (0.3 + busy) *
    (0.3 + x.who.length / (cast(m, only).length || 1)) *
    Math.sqrt(sum) *
    (0.4 + 0.6 * Math.min(1, sum / all)) *
    fits ** 2 *
    (group ? 1.1 - Math.min(1, Math.max(0, ...Object.values(hidden(x.parts)).map(([a, b]) => Math.max(a, b)))) : 1) *
    (group && m.on.id === 'tower' ? ((d - b) / 40) ** 3 : 1) * // the higher the better
    (group && m.on.id === 'carol' && !m.said ? 0.2 : 1) * // while they sing, not how they cheer afterwards
    (isBest(m, x.who[0]) ? 99 : 1) *
    (m.on?.key ? 999 : 1) *
    (m.on?.best ? 99 * m.on.key.length : 1)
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
    const what = m => m?.crew.find(c => c.id === on.by)?.anim,
      before = what(list[from - 1]),
      after = list.findIndex((m, i) => i > from && i <= to && what(m) !== before);
    if (before && before === what(list[from]) && before !== on.id && after > 0) from = after;
  } else from = list.findIndex(m => last.t - m.t < 1500);
  let at = to,
    best = -1;
  const share = BEST[on?.by]?.[on?.id],
    then = share > 0 ? list[from].t + share * (list[to].t - list[from].t) : NaN;
  for (let i = from; i <= to; i++) {
    const v = (Math.abs(list[i].t - then) < 400 ? 99 : 1) * worth(nearer(list[i]), only ?? on?.by);
    if (v > best || (!on && v === best)) [at, best] = [i, v]; // nothing going on: as it was when you pressed
  }
  return { at, from, to, on };
}

/* Nobody hides somebody else in a picture: where one stands in front of another, in all pictures of it they stand further apart, as
   much as is needed for that. What lies about or flies between them goes along with whoever is near */
const CLEAR = [
  [0.06, 0.02], // so much of somebody, and of a face, may be behind the others
  [0.15, 0.05],
  [0.3, 0.12],
  [1, 0.12], // and where all of them hardly fit, at least every face is seen
];
const over = (parts, by, [some, face]) => Object.entries(hidden(parts, by)).filter(([, [a, b]]) => a > some || b > face);
const BLOCK = '*';
export function apart(list, i) {
  const m = list[i],
    x = m.on?.kind === 'group' && frame(m);
  if (!x || x.who.length < 2) return list;
  /* where the scene says who has to be in it, they stand as they have to: somebody on somebody's back, all of them in a tub */
  const as = id => (m.on.key?.includes(id) ? BLOCK : id),
    names = new Set(x.who.map(c => c.id)),
    parts = x.parts.filter(p => p.pet && p.pack && names.has(p.pet)).map(p => (as(p.pet) === p.pet ? p : { ...p, pet: BLOCK }));
  if (!over(parts, {}, CLEAR[0]).length) return list;
  const l = [...new Set(x.who.map(c => as(c.id)))]
    .map(id => {
      const c = x.who.find(c => as(c.id) === id),
        [a, , b] = parts.filter(p => p.pet === id).reduce((q, p) => around(q, spot(p)), null) || [c.x, 0, c.x];
      return { id, x: id === BLOCK ? (a + b) / 2 : c.x, a, b };
    })
    .sort((p, q) => p.x - q.x);
  let by = null,
    most = null; // when there is no room for that: whoever then stands too far out isn't in it, which is better than behind another
  for (const much of CLEAR) {
    /* from the left to the right, each only as far as it has to go */
    const goes = { [l[0].id]: 0 };
    for (let k = 1; k < l.length; k++) {
      const { id } = l[k],
        there = parts.filter(p => p.pet in goes || p.pet === id);
      goes[id] = goes[l[k - 1].id];
      while (goes[id] < WIDE && over(there, goes, much).length) goes[id] += 2;
    }
    const wide = Math.max(...l.map(c => c.b + goes[c.id])) - Math.min(...l.map(c => c.a + goes[c.id]));
    if (wide <= WIDE) {
      by = goes;
      break;
    }
    most = goes;
  }
  if (!by && m.on.key?.length > 1) return list;
  by ||= most;
  const mid = Math.round((Math.min(...Object.values(by)) + Math.max(...Object.values(by))) / 2);
  for (const id in by) by[id] -= mid;
  if (BLOCK in by) for (const id of m.on.key) by[id] = by[BLOCK];
  return list.map(q => {
    const at = q.crew.filter(c => c.id in by).sort((c, d) => c.x - d.x);
    const near = v => {
      const k = at.findIndex(c => c.x >= v);
      if (!at.length) return 0;
      if (k < 1) return by[at.at(k).id];
      const [c, d] = [at[k - 1], at[k]];
      return Math.round(by[c.id] + ((by[d.id] - by[c.id]) * (v - c.x)) / (d.x - c.x));
    };
    return {
      ...q,
      crew: q.crew.map(c => ({ ...c, x: c.x + (by[c.id] || 0) })),
      parts: q.parts.map(p => {
        const s = !p.pet && spot(p),
          go = p.pet ? by[p.pet] || 0 : s && s[2] - s[0] < WIDE ? near((s[0] + s[2]) / 2) : 0;
        return go ? { ...p, m: [...p.m.slice(0, 4), p.m[4] + go, p.m[5]] } : p;
      }),
    };
  });
}

/* The one who kicks may be a long way from the goal. Everybody who takes part and everything that has to be in the picture comes as
   close together as it takes for all of it to be in it, and when they are too many, whoever is furthest away stays out: only the empty ground between gets shorter. Gives how far each place moves, or null when it fits */
const AIR = 4,
  NARROW = WIDE - 10; // so that nothing is cut off at the edge
function closer(m) {
  if (!m.on) return null;
  const key = keyBox(m),
    has = c => (m.on.key || [m.on.by]).includes(c.id),
    who = cast(m).filter(c => m.parts.some(p => p.pet === c.id)),
    blocks = boxes =>
      boxes
        .toSorted((a, b) => a[0] - b[0])
        .reduce((all, [a, , b]) => {
          const last = all.at(-1);
          if (last && a <= last[1] + AIR) last[1] = Math.max(last[1], b);
          else all.push([a, b]);
          return all;
        }, []),
    fits = boxes => {
      const all = blocks(boxes);
      return all.reduce((n, [a, b]) => n + b - a + AIR, -AIR) <= NARROW;
    };
  let boxes = [
    ...who.filter(has).map(c => boxAround(m, c)),
    ...(key ? m.parts.filter(p => p.key === m.on.run && p.fade !== 0).map(spot) : []),
  ].filter(Boolean);
  if (!boxes.length) return null;
  const mid = (Math.min(...boxes.map(b => b[0])) + Math.max(...boxes.map(b => b[2]))) / 2;
  for (const c of who.filter(c => !has(c)).sort((p, q) => Math.abs(p.x - mid) - Math.abs(q.x - mid))) {
    const more = [...boxes, boxAround(m, c)];
    if (fits(more)) boxes = more;
  }
  const l = blocks(boxes),
    wide = l.at(-1)[1] - l[0][0];
  if (wide <= NARROW) return null;
  const gaps = l.slice(1).map(([a], i) => a - l[i][1] - AIR),
    free = gaps.reduce((a, b) => a + b, 0),
    k = free && Math.min(1, (wide - NARROW + 2) / free);
  if (!k) return null;
  const goes = [0];
  for (const g of gaps) goes.push(goes.at(-1) - g * k);
  /* in between it goes over from one to the other, so whatever flies across still gets there */
  return x => {
    const i = l.findLastIndex(([a]) => x >= a);
    if (i < 0) return 0;
    if (x <= l[i][1] || i === l.length - 1) return Math.round(goes[i]);
    return Math.round(goes[i] + ((goes[i + 1] - goes[i]) * (x - l[i][1])) / (l[i + 1][0] - l[i][1]));
  };
}
/* a line whose two ends don't go equally far */
const bent = (p, to) => {
  const [a, b, c, d, e, f] = p.m,
    h = p.tall / 2,
    x0 = e + c * h,
    y0 = f + d * h,
    x1 = x0 + a * p.wide,
    p0 = x0 + to(x0),
    dx = x1 + to(x1) - p0,
    dy = b * p.wide,
    wide = Math.hypot(dx, dy),
    [cos, sin] = [dx / wide, dy / wide];
  return { ...p, wide, m: [cos, sin, -sin, cos, p0 + sin * h, y0 - cos * h] };
};
const moved = (m, to) => {
  const by = new Map(m.crew.map(c => [c.id, to(c.x)]));
  return {
    ...m,
    crew: m.crew.map(c => ({ ...c, x: c.x + by.get(c.id) })),
    parts: m.parts.map(p => {
      if (p.key && p.wide > 8 && p.m[1]) return bent(p, to); // a tongue, from one to the other
      /* ice, or anything else flat on the ground, gets as long as the way between them */
      if (!p.pet && !p.px && !p.key && p.wide > 30 && p.tall < 12 && !p.m[1]) {
        const x0 = p.m[4] + to(p.m[4]),
          x1 = p.m[4] + p.wide + to(p.m[4] + p.wide);
        return x1 > x0 ? { ...p, wide: x1 - x0, m: [...p.m.slice(0, 4), x0, p.m[5]] } : p;
      }
      const s = !p.pet && spot(p),
        /* what somebody holds goes along with him */
        has = s && m.crew.find(c => Math.abs((s[0] + s[2]) / 2 - c.x) < c.half),
        go = p.pet ? by.get(p.pet) || 0 : s ? (has && !p.key ? by.get(has.id) : to((s[0] + s[2]) / 2)) : 0;
      return go ? { ...p, m: [...p.m.slice(0, 4), p.m[4] + go, p.m[5]] } : p;
    }),
  };
};
const nearer = m => {
  const to = closer(m);
  return to ? moved(m, to) : m;
};

/* For a selfie everybody moves up, as you do: where they stand too far apart for one picture, in all pictures of it they stand closer.
   Whoever is somewhere in front of somebody else already stays in front */
export function moveUp(list, i) {
  if (list[i].on && list[i].on.id !== 'selfie') {
    const to = closer(list[i]);
    return to ? list.map(m => moved(m, to)) : list;
  }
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
