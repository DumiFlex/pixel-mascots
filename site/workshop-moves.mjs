/* Animations made from one drawing, for whoever has only that: a beginning to draw over. The drawing itself is only moved. */
import { MOVES, mover } from '../dist/pixel-mascots.mjs';
import { blank, bounds, copy } from './workshop-sheet.mjs?v=132';

const TAU = Math.PI * 2,
  round = Math.round;
/* The player moves lists of colours; here a number for each pixel does */
const list = p => Array.from({ length: p.w * p.h }, (_, i) => (p.data[i * 4 + 3] ? i + 1 : null)),
  back = (p, l) => {
    const out = blank(p.w, p.h);
    l.forEach((n, i) => n && out.data.set(p.data.subarray((n - 1) * 4, n * 4), i * 4));
    return out;
  };
/* its top comes down by n pixels, and nothing gets thinner lines: the rows that go are the ones that look most like the next */
export function lower(p, n) {
  const b = bounds(p);
  let out = p;
  if (!b) return p;
  const high = b[3] - b[1] + 1,
    same = (q, y) => {
      let d = 0;
      for (let i = y * q.w * 4; i < (y + 1) * q.w * 4; i++) d += q.data[i] !== q.data[i + q.w * 4];
      return d;
    };
  for (let k = 0; k < n; k++) {
    let [row, best] = [b[1] + 1, Infinity];
    for (let y = round(b[1] + k + high * 0.3); y < b[1] + high * 0.85; y++) {
      const d = same(out, y);
      if (d < best) [best, row] = [d, y];
    }
    const next = blank(p.w, p.h);
    next.data.set(out.data.subarray((row + 1) * p.w * 4), (row + 1) * p.w * 4);
    next.data.set(out.data.subarray(0, row * p.w * 4), p.w * 4);
    out = next;
  }
  return out;
}
/* two legs out of one drawing: what is below the knee goes up on one side and then on the other */
function stepped(p, side, up, high) {
  const [l, , r, b] = bounds(p),
    out = copy(p),
    mid = (l + r + 1) / 2;
  for (let y = b - high; y <= b; y++)
    for (let x = l; x <= r; x++) {
      if (x < mid !== side < 0) continue;
      const to = (y * p.w + x) * 4,
        from = y + up <= b ? ((y + up) * p.w + x) * 4 : -1;
      if (from < 0) out.data.fill(0, to, to + 4);
      else out.data.set(p.data.subarray(from, from + 4), to);
    }
  return out;
}
const moving = (p, faces) => {
  const b = bounds(p),
    go = mover({
      W: p.w,
      H: p.h,
      fx: (b[0] + b[2] + 1) / 2,
      fy: b[3] + 1,
      faces,
      bw: b[2] - b[0] + 1,
      bh: b[3] - b[1] + 1,
    }),
    l = list(p),
    room = b[1];
  return m => back(p, go(l, { ...m, up: Math.min(room, round(m.up || 0)) }));
};
const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i / n, i));

/* ways to walk. p: the standing drawing */
export const WALKS = {
  step: { name: 'Little steps', about: 'For one with legs or feet' },
  waddle: { name: 'Waddle', about: 'Rocks from side to side' },
  hop: { name: 'Hop', about: 'For one without legs' },
  glide: { name: 'Glide', about: 'For a ghost or a snail' },
};
export function walk(p, way = 'step', faces = 1, strong = 1) {
  const b = bounds(p),
    high = b[3] - b[1] + 1,
    m = moving(p, faces),
    lift = Math.max(1, round(high * 0.05 * strong));
  if (way === 'step') {
    const leg = Math.max(2, round(high * 0.16)),
      up = body => m({ up: body });
    return [
      stepped(p, -1, lift, leg),
      stepped(up(1), -1, lift, leg),
      p,
      stepped(p, 1, lift, leg),
      stepped(up(1), 1, lift, leg),
      p,
    ].map((x, i) => (i % 3 === 2 && strong > 1 ? lower(x, 1) : x));
  }
  if (way === 'waddle')
    return times(6, t => m({ turn: 0.09 * strong * Math.sin(t * TAU), up: Math.abs(Math.sin(t * TAU)) * lift }));
  if (way === 'hop')
    return times(6, (t, i) => (i === 0 ? lower(p, lift) : m({ up: Math.sin(t * Math.PI) * high * 0.14 * strong, turn: -0.03 * strong })));
  return times(4, t => m({ up: round(1 + Math.sin(t * TAU)), turn: -0.05 * strong }));
}
/* one of the player's own movements, as pictures */
const by = (move, n, more = x => x) => (p, faces) => {
  const m = moving(p, faces),
    tall = bounds(p),
    /* the player has more space than one picture: high jumps get lower */
    small = (tall[3] - tall[1]) / 44;
  return times(n, t => {
    const v = MOVES[move](t);
    return more(m({ ...v, up: (v.up || 0) * small }), t);
  });
};
/* first versions of what can be drawn. name: [fields, (picture, faces) → pictures] */
export const FIRST = {
  idle: [{ times: [800, 260, 700, 260] }, p => [p, p, lower(p, 1), lower(p, 1)]],
  walk: [{ fps: 9 }, (p, f) => walk(p, 'step', f)],
  run: [{ fps: 14 }, (p, f) => walk(p, 'step', f, 1.8)],
  work: [{ fps: 6 }, by('lean', 6)],
  happy: [{ fps: 12 }, by('hop', 8)],
  sad: [{ fps: 3 }, p => [lower(p, 2), lower(p, 2), lower(p, 3), lower(p, 3)]],
  sleep: [{ fps: 2 }, p => [lower(p, 4), lower(p, 4), lower(p, 5), lower(p, 5)]],
  wave: [{ fps: 10 }, by('nod', 8)],
  eat: [{ fps: 10 }, p => [p, lower(p, 1), lower(p, 2), lower(p, 1)]],
  fall: [{ fps: 10 }, (p, f) => [moving(p, f)({ turn: 0.12, up: 2 }), moving(p, f)({ turn: -0.12, up: 2 })]],
  read: [{ fps: 3 }, by('lean', 4)],
  jump: [{ fps: 10 }, by('squash', 6)],
};
export const first = (name, p, faces = 1) => {
  const [fields, fn] = FIRST[name] || FIRST.idle;
  return { ...fields, pictures: fn(p, faces) };
};
