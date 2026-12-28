/* The dragon who thinks he is a dog. He belongs to nobody and only comes by for a scene, see court-dragon.js.
   He looks to the left, y counts down, and his feet are on FLOOR. draw(P) gives a picture of him:
     sit      1 sits, 0 stands on all four, in between he is on the way
     gait     'walk', 'trot' or 'gallop', with step (how far through one round of it he is, 0 to 1) and amp (0 to 1, how
              big his steps are); leave it out and he stands still
     bow      0 to 1: elbows on the ground and tail in the air, he wants to play
     low      0 to 1: he ducks on bent legs, before a jump and after it
     brake    0 to 1: sits back on his hind legs with the front ones out, and slides
     fly      legs off the ground
     yaw      he is on his way round, see `round3`
     wag      -1 to 1, where the tail is
     wing     0 folded, 1 up; below 0 on the way down
     hx, hy   where the head has gone, nod how far the snout points up, in radians
     tongue   '' in, 'out' hangs down, 'side' flies behind, 'lick' far out
     eyes     'look' with lx and ly, 'happy', 'wide', 'shut'
     hold     what he has in his mouth: 'lance' or 'log' */
import { clamp } from './rules.js';
import { crisp, ease, hill, lerp, mouthOf, now } from './util.js';
import { paint } from './animator.js';

export const W = 248,
  H = 118,
  FLOOR = 106,
  MIDDLE = 124; // where he stands, from the left of his picture
const LEFT = 48,
  TOP = FLOOR - 82; // the numbers below are from an older, smaller sheet

const INK = '#1a1424',
  WHITE = '#ffffff',
  SKIN = ['#5a3f9e', '#8563d6', '#b79cf5'],
  BELLY = ['#d9a0b8', '#ffd0dc', '#fff0f3'],
  FIN = ['#1f8f96', '#38c4c0', '#8cebdf'],
  FAR = ['#176a72', '#1f8f96', '#38c4c0'],
  NOSE = ['#2a1f45', '#3d2f63', '#7f6cb5'],
  HORN = ['#bf9a6b', '#f0dcae', '#fffbe8'],
  TONGUE = ['#c9446a', '#ff7f9c', '#ffb3c1'],
  TOOTH = ['#c9c6da', WHITE, WHITE],
  MOUTH = ['#5e1a30', '#7e2439', '#7e2439'],
  EYE = ['#cfd0e6', WHITE, WHITE];
const POLE = ['#cbbfa8', '#f7efe0', WHITE],
  STEEL = ['#8d96b5', '#cfd6e8', WHITE],
  GOLD = ['#a8661a', '#f2b632', '#ffe48a'],
  RED = '#d62f3f';

/* ---- a small set of brushes. A shape is a list of rows, so nothing looks at more than it covers ---- */
const smooth = (p, closed, n) => {
  const out = [],
    L = p.length,
    at = i => (closed ? p[(i + L) % L] : p[clamp(i, 0, L - 1)]);
  for (let i = 0; i < (closed ? L : L - 1); i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let s = 0; s < n; s++) {
      const t = s / n;
      out.push(
        b.map(
          (_, k) =>
            0.5 *
            (2 * b[k] +
              (c[k] - a[k]) * t +
              (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t +
              (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3),
        ),
      );
    }
  }
  if (!closed) out.push(p[L - 1]);
  return out;
};
class Sheet {
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.px = Array(w * h).fill(null);
    this.to = p => p;
  }
  shape() {
    return { on: new Uint8Array(this.w * this.h), x0: this.w, y0: this.h, x1: -1, y1: -1 };
  }
  mark(m, x, y) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    m.on[y * this.w + x] = 1;
    if (x < m.x0) m.x0 = x;
    if (x > m.x1) m.x1 = x;
    if (y < m.y0) m.y0 = y;
    if (y > m.y1) m.y1 = y;
  }
  poly(points, m = this.shape()) {
    const p = points.map(this.to),
      ys = p.map(q => q[1]);
    for (let y = Math.max(0, Math.floor(Math.min(...ys))); y < Math.min(this.h, Math.max(...ys) + 1); y++) {
      const c = y + 0.5,
        cuts = [];
      for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
        const [a, b] = p[i],
          [e, g] = p[j];
        if (b > c !== g > c) cuts.push(a + ((c - b) / (g - b)) * (e - a));
      }
      cuts.sort((a, b) => a - b);
      for (let i = 0; i + 1 < cuts.length; i += 2)
        for (let x = Math.ceil(cuts[i] - 0.5); x < cuts[i + 1] - 0.5; x++) this.mark(m, x, y);
    }
    return m;
  }
  blob(p, m) {
    return this.poly(smooth(p, true, 10), m);
  }
  oval(x, y, a, b = a, turn = 0, m) {
    const c = Math.cos(turn),
      s = Math.sin(turn);
    return this.poly(
      Array.from({ length: 32 }, (_, i) => {
        const q = (i / 16) * Math.PI,
          u = a * Math.cos(q),
          v = b * Math.sin(q);
        return [x + u * c - v * s, y + u * s + v * c];
      }),
      m,
    );
  }
  /* a line as thick as the third number of each point says */
  tube(p, m = this.shape()) {
    for (const q of smooth(p, false, 12)) {
      const [x, y] = this.to(q),
        r = q[2];
      for (let v = Math.floor(y - r); v <= y + r; v++)
        for (let u = Math.floor(x - r); u <= x + r; u++) if ((u + 0.5 - x) ** 2 + (v + 0.5 - y) ** 2 <= r * r) this.mark(m, u, v);
    }
    return m;
  }
  /* one part of him: flat, with light along the top left, shade along the bottom right and a dark line round it */
  part(m, [low, mid, high], { deep = 1, flat = false } = {}) {
    const { w, h, px } = this,
      at = (x, y) => x >= 0 && y >= 0 && x < w && y < h && m.on[y * w + x];
    for (let y = Math.max(0, m.y0 - 1); y <= Math.min(h - 1, m.y1 + 1); y++)
      for (let x = Math.max(0, m.x0 - 1); x <= Math.min(w - 1, m.x1 + 1); x++) {
        const i = y * w + x;
        if (!m.on[i]) {
          if (at(x + 1, y) || at(x - 1, y) || at(x, y + 1) || at(x, y - 1)) px[i] = INK;
          continue;
        }
        let shade = false;
        for (let k = 1; k <= deep; k++) shade ||= !at(x + k, y + k) || !at(x, y + k);
        px[i] = flat ? mid : shade ? low : !at(x - 1, y - 1) && (!at(x, y - 1) || !at(x - 1, y)) ? high : mid;
      }
    return m;
  }
  dot(x, y, c) {
    x = Math.round(x);
    y = Math.round(y);
    if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.px[y * this.w + x] = c;
  }
  box(x, y, w, h, c) {
    const [a, b] = this.to([x, y]);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.dot(Math.round(a) + i, Math.round(b) + j, c);
  }
  /* only: just on top of these colours */
  line(p, c, only) {
    for (let k = 0; k + 1 < p.length; k++) {
      const [a, b] = this.to(p[k]),
        [e, g] = this.to(p[k + 1]),
        n = Math.max(1, Math.ceil(Math.max(Math.abs(a - e), Math.abs(b - g))));
      for (let i = 0; i <= n; i++) {
        const x = Math.round(a + ((e - a) * i) / n),
          y = Math.round(b + ((g - b) * i) / n);
        if (!only || only.includes(this.px[y * this.w + x])) this.dot(x, y, c);
      }
    }
  }
  curve(p, c, only) {
    this.line(smooth(p, false, 8), c, only);
  }
  /* these colours become that one, inside a shape: a shadow, or two parts that are one */
  swap(m, from, to) {
    for (let y = m.y0; y <= m.y1; y++)
      for (let x = m.x0; x <= m.x1; x++) {
        const i = y * this.w + x;
        if (m.on[i] && from.includes(this.px[i])) this.px[i] = to;
      }
  }
  join(x, y, r) {
    this.swap(this.oval(x, y, r), [INK], SKIN[1]);
  }
  /* heel: how far it is up while the toes still point down, in radians, turning round the ankle */
  foot(x, y, w, h, heel = 0) {
    const c = Math.cos(heel),
      z = Math.sin(heel),
      at = ([a, b]) => [x + 2 + (a - x - 2) * c - (b - y + 3) * -z, y - 3 - (a - x - 2) * z + (b - y + 3) * c];
    this.part(this.blob([[x - w, y], [x - w + 0.5, y - h * 0.7], [x - w * 0.2, y - h], [x + w * 0.7, y - h * 0.8], [x + w, y]].map(at)), SKIN); // prettier-ignore
    for (let i = 0; i < 3; i++) this.box(...at([x - w + 1 + i * Math.round(w * 0.62), y - 2]), 1, 2, WHITE);
  }
  spike(x, y, a, w, h) {
    const c = Math.cos(a),
      s = Math.sin(a);
    this.part(this.poly([[-1, w / 2], [h, 0], [-1, -w / 2]].map(([u, v]) => [x + u * c - v * s, y + u * s + v * c])), FIN); // prettier-ignore
  }
}

const mix = (a, b, t) => a.map((p, i) => p.map((v, k) => v + (b[i][k] - v) * t));
/* root at the shoulder, elbow, wrist, three fingers, and where the skin meets the back again */
const FOLDED = [[76, 51], [83, 43], [91, 36], [111, 41], [111, 51], [103, 59], [88, 61]], // prettier-ignore
  RAISED = [[76, 51], [82, 38], [92, 25], [115, 13], [120, 28], [112, 43], [89, 58]], // prettier-ignore
  LOWERED = [[76, 51], [87, 48], [98, 50], [120, 62], [112, 69], [102, 70], [90, 60]]; // prettier-ignore
const wing = (s, q, c, arm) => {
  const [root, elbow, wrist, ...rest] = q,
    end = rest.pop(),
    out = [root, elbow, wrist];
  rest.forEach((t, i) => {
    const n = rest[i + 1] || end,
      m = [0, 1].map(k => ((t[k] + n[k]) / 2) * 0.7 + wrist[k] * 0.3);
    for (let j = 0; j < 7; j++) {
      const v = j / 7;
      out.push([0, 1].map(k => (1 - v) ** 2 * t[k] + 2 * v * (1 - v) * m[k] + v * v * n[k]));
    }
  });
  s.part(s.poly([...out, end]), c);
  for (const t of rest.slice(1)) s.line([wrist, [0, 1].map(k => t[k] + (wrist[k] - t[k]) * 0.08)], c[0], c);
  s.part(s.tube([[...root, arm ? 3.4 : 2], [...elbow, arm ? 2.5 : 2], [...wrist, arm ? 1.9 : 1.6]]), arm || c); // prettier-ignore
  if (arm) s.part(s.tube([[...wrist, 1.2], [(wrist[0] + rest[0][0]) / 2, (wrist[1] + rest[0][1]) / 2 - 0.3, 1], [rest[0][0] - 2, rest[0][1], 0.7]]), arm); // prettier-ignore
};
/* Gus's lance, as long as in his beak. (x, y) is its grip, a how far the tip points up, in radians, and it points to the left */
export const lanceOn = (s, x, y, a = 0) => {
  const c = Math.cos(a),
    z = Math.sin(a),
    at = (i, side = 0) => [x - (i - 4) * c - side * z, y - (i - 4) * z + side * c];
  s.part(s.poly([at(0, -1.5), at(20, -1.5), at(20, 1.5), at(0, 1.5)]), POLE);
  for (let i = 0; i < 20; i += 8) s.swap(s.poly([at(i, -1.5), at(i + 4, -1.5), at(i + 4, 1.5), at(i, 1.5)]), POLE, RED);
  s.part(s.poly([at(20, 2.9), at(26.5), at(20, -2.9)]), STEEL);
  s.part(s.oval(...at(7), 2.6), GOLD);
};
/* a whole tree trunk, which is what he thinks a stick is. (x, y) is its middle */
const BARK = ['#5a3a22', '#8a5a34', '#b98350'],
  LEAF = ['#2f7a3c', '#55b04a', '#a6e07a'];
export const LOG = 104;
/* where its grip is, by his head: he has it by the point, the way he took it from the knight, so it lies right for him */
export const HELD = [10, 38];
const logOn = (s, x, y) => {
  const h = LOG / 2 - 3;
  s.part(s.tube([[x + 18, y - 3, 2.6], [x + 22, y - 11, 2], [x + 28, y - 15, 1.4]]), BARK); // prettier-ignore
  s.part(s.blob([[x + 26, y - 15], [x + 28, y - 22], [x + 35, y - 23], [x + 33, y - 16]]), LEAF); // prettier-ignore
  s.part(s.blob([[x + 28, y - 13], [x + 35, y - 15], [x + 40, y - 10], [x + 33, y - 9]]), LEAF); // prettier-ignore
  s.part(s.poly([[x - h, y - 6], [x + h - 2, y - 5], [x + h, y], [x + h - 2, y + 5], [x - h, y + 6]]), BARK, { deep: 2 }); // prettier-ignore
  for (const [i, j, n] of [[-38, -2, 11], [-20, 2, 14], [-6, -3, 9], [8, 1, 16], [30, -2, 12], [-34, 3, 7]]) s.line([[x + i, y + j], [x + i + n, y + j]], BARK[0], BARK); // prettier-ignore
  s.part(s.oval(x - h, y, 3.6, 6.2), ['#c99a5c', '#ecc88e', '#fff0cc']);
  s.part(s.oval(x - h, y, 1.4, 2.6), ['#a8743c', '#c99a5c', '#c99a5c']);
};
let timber = null;
export const log = () => {
  if (!timber) {
    const s = new Sheet(LOG, 34);
    logOn(s, LOG / 2, 26);
    timber = { w: s.w, h: s.h, px: s.px };
  }
  return timber;
};
export const LANCE = 34;
const lances = new Map();
/* the lance by itself, its grip in the middle of the picture */
export const lance = a => {
  const k = Math.round(a * 12);
  if (!lances.has(k)) {
    const s = new Sheet(LANCE * 2, LANCE * 2);
    lanceOn(s, LANCE - 9 * Math.cos(k / 12), LANCE - 9 * Math.sin(k / 12), k / 12);
    lances.set(k, { w: s.w, h: s.h, px: s.px });
  }
  return lances.get(k);
};

/* ---- how a dog goes. In a round every foot is once on the ground, where it moves back as fast as he moves on, and once in
   the air on its way forward. first: when it comes down, on: how long it stays there. A walk has four beats, hind leg then
   front leg on one side and then on the other; a trot has two, always two legs that are across; and a gallop pushes off with
   the hind legs, flies stretched out, lands on the front ones and flies once more with all four under him ---- */
export const GAITS = {
  walk: { on: 0.64, reach: 12, high: 5, first: { hind: [0, 0.5], front: [0.25, 0.75] } },
  trot: { on: 0.46, reach: 12, high: 7, first: { hind: [0, 0.5], front: [0.5, 0] } },
  gallop: { on: 0.29, reach: 13, high: 9, first: { hind: [0, 0.1], front: [0.44, 0.56] } },
};
/* how far one round takes him, in drawn pixels: as far as a foot on the ground moves back, and the rest in the air */
export const roundOf = gait => (2 * GAITS[gait].reach) / GAITS[gait].on;
const part = x => clamp(x, 0, 1);
const frac = x => x - Math.floor(x);
const wave = (x, at) => Math.cos((x - at) * 2 * Math.PI);
/* where a foot is, from where it stands: [on, up, how far its heel is up] */
export const footOf = ({ gait, step = 0, amp = 1 }, front, far) => {
  if (!gait) return [0, 0, 0];
  const { on, reach, high, first } = GAITS[gait],
    p = frac(step - first[front ? 'front' : 'hind'][far ? 1 : 0]),
    mid = gait === 'gallop' ? (front ? -4 : -3) : 0;
  if (p < on) return [amp * (mid - reach + (2 * reach * p) / on), 0, p > on * 0.8 ? 0.35 * amp : 0];
  const q = (p - on) / (1 - on);
  return [
    /* it trails behind for a moment, and is there a little early */
    amp * (mid + reach - 2 * reach * ease(q) + (gait === 'gallop' ? 7 * hill(part(q * 2)) : 2 * hill(part(q * 2)))),
    amp * high * hill(q ** 0.8),
    amp * (q < 0.7 ? 0.9 * hill(part(q / 0.7)) + 0.35 * (1 - q) : -0.25 * hill((q - 0.7) / 0.3)),
  ];
};
/* what his body does with it: how far chest and hip go up, how long he gets, how round his back is, and his head */
const bodyOf = ({ gait, step = 0, amp = 1 }) => {
  if (gait === 'gallop') return { chest: amp * (1.5 + 4.5 * wave(step, 0.34)), hip: amp * (1.5 + 4.5 * wave(step, 0.86)), long: amp * 5 * wave(step, 0.4), arch: amp * 3.5 * Math.max(0, wave(step, 0.93)), head: amp * 2.4 * wave(step, 0.4) }; // prettier-ignore
  if (gait === 'trot') return { chest: amp * (1 + 1.4 * wave(step * 2, 0.96)), hip: amp * (1 + 1.4 * wave(step * 2, 0.96)), long: 0, arch: 0, head: amp * (1 + wave(step * 2, 0.9)) }; // prettier-ignore
  if (gait) return { chest: 0.8 * amp * wave(step * 2, 0.1), hip: 0.8 * amp * wave(step * 2, 0.6), long: 0, arch: 0, head: 1.2 * amp * wave(step * 2, 0.25) }; // prettier-ignore
  return { chest: 0, hip: 0, long: 0, arch: 0, head: 0 };
};
/* the middle of his head, the point it turns round */
const neckOf = P => {
  const { sit = 1, bow = 0, low = 0, brake = 0, hx = 0, hy = 0, lift = 0 } = P,
    t = 1 - sit,
    go = bodyOf(P);
  return [
    62 - 14 * t - 4 * bow + 5 * brake + hx - go.long * 0.5,
    36 - 2 * t + 20 * bow + 5 * low + 2 * brake + hy - lift - go.head,
  ];
};

/* ---- on his way round. Side on he is the drawing below; from every other side he is put together from balls and tubes that have
   a place in depth, so he stays as thick as he is. yaw: 0 looks to the left, half of PI looks at you, PI looks to the right.
   His head has its own, it goes first, and `feet` are where each foot is on its way round: [yaw, up] ---- */
const LEGS = [
  [true, 1],
  [false, -1],
  [true, -1],
  [false, 1],
];
function round3(P) {
  const { yaw, face = yaw, feet = [], wag = 0, nod = 0, eyes = 'look', hold, tongue = '', out = 1, ly = 0 } = P,
    s = new Sheet(W, H),
    AXIS = MIDDLE - LEFT,
    [nx, ny] = neckOf({ ...P, sit: 0 }),
    list = [],
    /* a point of him [forward, down, to the side] on the picture, and how near it is */
    at = ([x, y, z], a = yaw) => {
      const near = z * Math.cos(a) - (x - AXIS) * Math.sin(a);
      return [AXIS + (x - AXIS) * Math.cos(a) + z * Math.sin(a), y + near * 0.07 * Math.sin(a), near];
    },
    /* the same for his head, which turns on his neck */
    [hx, hy, hz] = at([nx, ny, 0]),
    of = ([x, y, z]) => {
      const u = (x - 62) * Math.cos(nod) - (y - 36) * Math.sin(nod),
        v = (x - 62) * Math.sin(nod) + (y - 36) * Math.cos(nod);
      return [hx + u * Math.cos(face) + z * Math.sin(face), hy + v, hz + z * Math.cos(face) - u * Math.sin(face)];
    },
    flat = l => l.map(([x, y]) => [x, y]),
    tube = l => l.map(([p, r]) => [p[0], p[1], r]),
    add = (near, paint) => list.push([near, paint]);
  s.to = ([x, y]) => [x + LEFT, y + TOP];
  const chest = [69, 57, 0],
    hip = [100, 57, 0];

  /* the tail, with its spikes and its arrow */
  const tail = [[103, 57, 0, 6.4], [116, 54, 2 * wag, 5], [128, 49, 8 * wag, 3.9], [137, 42, 13 * wag, 2.9]].map(([x, y, z, r]) => [at([x, y, z]), r]); // prettier-ignore
  add(tail[2][0][2], () => {
    const along = smooth(tube(tail), false, 10),
      [e, q] = [tail[3][0], tail[2][0]],
      wide = Math.max(0.55, Math.abs(Math.cos(yaw))),
      lean = Math.max(-0.7, Math.min(0.7, (e[0] - q[0]) * 0.08));
    for (const k of [8, 14, 20, 26]) s.spike(along[k][0], along[k][1] - along[k][2], -Math.PI / 2 + lean, 5 * wide, 6);
    s.part(s.poly([[-2, 3], [-6, 1], [-4, -5], [0, -12], [5, -5], [6, 1], [2, 3]].map(([u, v]) => [e[0] + u * wide - v * lean, e[1] - 1 + v + u * lean])), FIN); // prettier-ignore
    s.part(s.tube(tube(tail)), SKIN, { deep: 2 });
  });

  /* the legs: each foot has its own way round, and the leg goes from his body to where it is */
  LEGS.forEach(([front, side], i) => {
    const [a, up] = feet[i] || [yaw, 0],
      top = at([front ? 65 : 99, 58, side * 8]),
      foot = at([front ? 65 : 99, 79, side * 8.5], a),
      bend = at([front ? 60 : 105, 0, side * 9]),
      ankle = [foot[0], foot[1] - 6 * up],
      knee = [(top[0] + ankle[0]) / 2 + (bend[0] - top[0]) * 0.55, (top[1] + ankle[1]) / 2 - 2 * up],
      far = top[2] < -3;
    add(top[2] - 2, () => {
      const m = s.tube([[top[0], top[1], front ? 6 : 6.8], [...knee, 4.9], [...ankle, 4.1]]); // prettier-ignore
      s.part(m, SKIN, { deep: far ? 2 : 1 });
      if (far) s.swap(m, [SKIN[1], SKIN[2]], SKIN[0]);
      const w = 6.2 + 0.8 * Math.abs(Math.cos(a)),
        x = ankle[0] - 2 * Math.cos(a),
        y = ankle[1] + 3;
      s.part(s.blob([[x - w, y], [x - w + 0.7, y - 4], [x, y - 5.2], [x + w - 0.7, y - 4], [x + w, y]]), SKIN); // prettier-ignore
      /* toes only where they are to be seen */
      for (const j of [-1, 0, 1]) s.box(x + j * 3.6 - Math.cos(a) * 1.6 - 0.5, y - 2, 1, 2, WHITE);
      if (!far) s.join(ankle[0], ankle[1] - 2, 2.2);
    });
  });

  /* wings: they stand off to both sides */
  for (const side of [1, -1]) {
    /* the far one looks out behind the near one, as in the drawing from the side */
    const behind = 6 * Math.max(0, -side * Math.cos(yaw)),
      pts = FOLDED.map(([x, y], i) => at([x + 2, y - 7 - behind * (i ? 1 : 0.5), side * (5 + (x - 76) * 0.62)])).map(([x, y, z]) => [x + behind * Math.sign(Math.cos(yaw)), y, z]), // prettier-ignore
      near = pts[0][2] > -3.5;
    add(side * Math.cos(yaw) * 20 - 14 * Math.sin(yaw), () => wing(s, flat(pts), near ? FIN : FAR, near ? SKIN : [SKIN[0], SKIN[0], SKIN[1]])); // prettier-ignore
  }

  /* body and neck are one */
  add(0, () => {
    const neck = [[70, 58, 12], [60, 47, 10], [nx, ny + 6, 8.4], [nx, ny - 6, 9]].map(([x, y, r]) => [at([x, y, 0]), r]), // prettier-ignore
      body = [
        [...chest, 12.4],
        [84, 58, 0, 11.4],
        [...hip, 10.5],
      ].map(([x, y, z, r]) => [at([x, y, z]), r]),
      /* the soft side is in front and below */
      soft = s.shape(),
      back = body[2][0][2] > 0 ? body : [...body].reverse(),
      trunk = s.tube(tube(neck), s.tube(tube(back)));
    for (const [x, y, a] of [
      [nx + 9, ny + 2, -0.35],
      [68, 43, -0.5],
      [75, 45, -1.3],
      [91, 46, -1.5],
    ]) {
      // prettier-ignore
      const [u, v] = at([x, y, 0]);
      s.spike(u, v, -Math.PI / 2 + (a + Math.PI / 2) * Math.cos(yaw), 7 * Math.max(0.6, Math.abs(Math.cos(yaw))), 8);
    }
    s.part(trunk, SKIN, { deep: 2 });
    s.tube(tube([[nx - 5, ny + 4, 6], [57, 52, 7], [62, 64, 8.5], [70, 68, 7.5]].map(([x, y, r]) => [at([x, y, 0]), r])), soft); // prettier-ignore
    s.tube(tube([[70, 69, 7.5], [98, 69, 5]].map(([x, y, r]) => [at([x, y, 0]), r])), soft); // prettier-ignore
    for (let y = soft.y0; y <= soft.y1; y++)
      for (let x = soft.x0; x <= soft.x1; x++) {
        const i = y * W + x;
        if (!soft.on[i] || !trunk.on[i]) continue;
        s.px[i] = y % 5 === 3 ? BELLY[0] : BELLY[1];
      }
    const shade = s.oval(hx, hy + 6, 11, 5);
    s.swap(shade, [SKIN[1], SKIN[2]], SKIN[0]);
    s.swap(shade, [BELLY[1], BELLY[2]], BELLY[0]);
  });
  list.sort((a, b) => a[0] - b[0]).forEach(([, paint]) => paint());

  /* ---- his head, always in front of the rest ---- */
  const c = Math.cos(face),
    parts = [],
    put = (near, paint) => parts.push([near, paint]);
  for (const side of [1, -1]) {
    const x = 61 + side * 5 * c,
      horn = [[x, 13, 6, 3.2], [x + 3, 5, 8, 2.6], [x + 10, -1, 10, 1.9], [x + 17, -1, 10, 1.1]].map(([u, v, z, r]) => [of([u, v, side * z]), r]), // prettier-ignore
      e = P.ear || 0,
      ear = [[67, 16], [76, 14 - e], [86, 18 - 4 * e], [82, 24 - 2 * e], [87, 31 - 5 * e], [80, 33 - 3 * e], [80 + 2 * e, 41 - 6 * e], [72, 35], [66, 25]].map(([u, v]) => of([u, v, side * (8 + (u - 66) * 0.85)])); // prettier-ignore
    put(-30 + side * c, () => s.part(s.tube(tube(horn)), HORN));
    put(side * c > 0.25 ? 40 : -20 + side * c, () => {
      const col = side * c > -0.25 ? FIN : FAR;
      s.part(s.blob(flat(ear)), col);
      for (const k of [2, 4, 6]) s.line([flat([ear[8]])[0], flat([ear[k]])[0]].map((q, i, l) => (i ? [q[0] + (l[0][0] - q[0]) * 0.15, q[1] + (l[0][1] - q[1]) * 0.15] : q)), col[0], col); // prettier-ignore
    });
  }
  const m = s.shape();
  put(0, () => {
    /* the lower jaw, what is dark between, and the upper one with his skull */
    s.part(s.tube(tube([[62, 37, 0, 5.6], [46, 39, 0, 4.8], [31, 38.5, 0, 4.4]].map(([x, y, z, r]) => [of([x, y, z]), r]).sort((a, b) => a[0][2] - b[0][2]))), BELLY); // prettier-ignore
    s.part(s.tube(tube([[56, 35, 0, 3.6], [44, 36, 0, 3.4], [32, 36, 0, 3.2]].map(([x, y, z, r]) => [of([x, y, z]), r]))), MOUTH, { flat: true }); // prettier-ignore
    s.tube(tube([[62, 27, 0, 10], [54, 23, 0, 10.5], [44, 27, 0, 8.4], [32, 29.4, 0, 6.6], [22, 28.6, 0, 6]].map(([x, y, z, r]) => [of([x, y, z]), r])), m); // prettier-ignore
    s.part(m, SKIN, { deep: 2 });
  });
  parts.push([10, () => {
    for (const side of [1, -1]) {
      if (side * c < -0.45) continue;
      const [x, y] = of([57, 31, side * 8.5]);
      s.box(x - 2, y, Math.round(5 - 2 * (1 - Math.abs(c))), 2, '#ff9dbb');
    }
  }]); // prettier-ignore
  /* eyes stand on top. Side on they stand one behind the other, the way he is drawn there */
  const eye = [1, -1].map(side => [of([49 + side * 6 * c, 14.5 - side * c, side * 7.4]), 6.7 + 0.3 * side * c]).sort((a, b) => a[0][2] - b[0][2]); // prettier-ignore
  put(20, () => {
    for (const [[x, y], r] of eye) {
      if (eyes === 'happy' || eyes === 'shut') {
        s.part(s.oval(x, y + 1.5, r, r * 0.95), SKIN);
        const k = eyes === 'happy' ? 1 : -0.6;
        for (const o of [0, 1]) s.curve([[x - 4, y + 2 * k + o], [x - 1.6, y - 2 * k + o], [x + 1.6, y - 2 * k + o], [x + 4, y + 2 * k + o]], INK); // prettier-ignore
        continue;
      }
      s.part(s.oval(x, y, r, r * 1.05), EYE);
      const [u, v] = s.to([x - 3 * c - 1.5, y + ly * (r - 3) - 1.5]),
        n = eyes === 'wide' ? 2 : 3;
      for (let j = 0; j < n; j++) for (let q = 0; q < n; q++) s.dot(Math.round(u) + q, Math.round(v) + j, INK);
      if (n > 2) s.dot(Math.round(u), Math.round(v), WHITE);
    }
  });
  put(30, () => {
    const [x, y] = of([20, 25, 0]);
    /* from the front his snout is a ball of its own before his eyes */
    if (Math.abs(c) < 0.8) {
      const [a, b] = of([27, 29, 0]);
      s.part(s.oval(a, b, 8.2, 7), SKIN, { deep: 2 });
    }
    s.part(s.oval(x, y, 7, 5.3), NOSE);
    s.box(x - 3, y - 3, 3, 1, '#efe6ff');
    if (Math.abs(c) < 0.8) for (const j of [-3, 2]) s.box(x + j - 2 * c, y + 1, 2, 1, '#15102a');
    if (hold === 'log') {
      const [a, b] = [of([34 - LOG / 2 + 3, 40, 0]), of([34 + LOG / 2 - 3, 40, 0])];
      s.part(s.poly([[a[0], a[1] - 6], [b[0], b[1] - 6], [b[0], b[1] + 6], [a[0], a[1] + 6]]), BARK, { deep: 2 }); // prettier-ignore
      for (const [k, v, n] of [[-38, -2, 11], [-20, 2, 14], [-6, -3, 9], [8, 1, 16], [30, -2, 12], [-34, 3, 7]]) s.line([of([34 + k, 40 + v, 0]), of([34 + k + n, 40 + v, 0])], BARK[0], BARK); // prettier-ignore
      const twig = l => l.map(([x, y, r]) => [...of([34 + x, 40 + y, 0]).slice(0, 2), r]),
        broad = Math.max(0.6, Math.abs(c));
      s.part(s.tube(twig([[18, -3, 2.6], [22, -11, 2], [28, -15, 1.4]])), BARK); // prettier-ignore
      for (const [x, y] of twig([[31, -19, 0], [34, -12, 0]])) s.part(s.oval(x, y, 4.6 * broad, 3.6, -0.3 * c), LEAF); // prettier-ignore
      // the sawn end is the one at his nose, as on the trunk on the ground
      s.part(s.oval(a[0], a[1], 3.4 + 2.6 * Math.abs(Math.sin(face)), 6.2), ['#c99a5c', '#ecc88e', '#fff0cc']);
      s.part(s.oval(a[0], a[1], 1.4 + 1.2 * Math.abs(Math.sin(face)), 2.6), ['#a8743c', '#c99a5c', '#c99a5c']);
    } else if (hold) {
      const p = k => of([k, 38, 0]).slice(0, 2);
      s.part(
        s.tube([
          [...p(30), 1.5],
          [...p(6), 1.5],
        ]),
        POLE,
      );
      for (const k of [6, 14, 22])
        s.swap(
          s.tube([
            [...p(k), 1.5],
            [...p(k + 3), 1.5],
          ]),
          POLE,
          RED,
        );
      s.part(s.oval(...p(13), 2.6), GOLD);
    } else if (tongue) {
      const q = [[36, 38, 0], [31, 44, 0], [29, 52, 0], [29, 58, 0]].slice(0, 1 + Math.ceil(3 * out)).map((k, i) => [...of(k).slice(0, 2), 3.4 + 0.25 * i]); // prettier-ignore
      if (q.length > 1) s.part(s.tube(q), TONGUE);
    }
    for (const side of [1, -1])
      for (const [k, n] of [
        [26, 3.4],
        [32, 4.2],
        [46, 4.2],
        [52, 3.4],
      ]) {
        // prettier-ignore
        if (hold && k > 40) continue;
        const [a, b, near] = of([k, 35, side * 4.6]);
        if (near - hz + (k - 40) * Math.sin(face) * 0.9 < 2) continue;
        s.part(s.poly([[a - 1.5, b], [a + 1.5, b], [a, b + n]]), TOOTH, { flat: true }); // prettier-ignore
      }
  });
  parts.sort((a, b) => a[0] - b[0]).forEach(([, paint]) => paint());
  return { w: W, h: H, px: s.px };
}

export function draw(P) {
  if (P.yaw !== undefined) return round3(P);
  const {
      sit = 1,
      bow = 0,
      low = 0,
      brake = 0,
      fly = 0,
      wag = 0,
      wing: up = 0,
      nod = 0,
      tongue = '',
      eyes = 'look',
      lx = 0,
      ly = 0,
      hold,
      gait,
      lift = 0,
    } = P,
    s = new Sheet(W, H),
    t = 1 - sit,
    go = bodyOf(P),
    base = ([x, y]) => [x + LEFT, y + TOP],
    high = p => [p[0], p[1] - lift, ...p.slice(2)],
    [nx, ny] = neckOf(P);
  s.to = base;
  const lerp = (a, b) => a + (b - a) * t,
    /* the two ends of his body: chest and hip */
    chest = [lerp(74, 69) - 2 * bow + 3 * brake - go.long * 0.6, lerp(63, 57) + 13 * bow + 5 * low + brake - lift - go.chest],
    hip = [lerp(87, 100) - 3 * brake + go.long * 0.6, lerp(71, 57) - 4 * bow + 5 * low + 8 * brake - lift - go.hip];

  /* ---- behind him: the far wing, the tail ---- */
  const at = [chest[0] - 74, chest[1] - 63],
    spread = (up >= 0 ? mix(FOLDED, RAISED, up) : mix(FOLDED, LOWERED, -up)).map(([x, y]) => [
      x + at[0] + 7 * t,
      y + at[1] - 1 * t,
    ]);
  wing(
    s,
    spread.map(([x, y], i) => [x + (i ? 6 : 3), y - (i ? 6 : 3)]),
    FAR,
    [SKIN[0], SKIN[0], SKIN[1]],
  );
  const sway = 9 * wag,
    root = [hip[0] + 3, hip[1] + lerp(5, 0)],
    tail = [
      [...root, 6.4],
      [root[0] + lerp(14, 13), root[1] + lerp(1, -3) - 5 * bow, 5],
      [root[0] + lerp(26, 25) + sway * 0.3, root[1] + lerp(-3, -8) - 9 * bow - Math.abs(sway) * 0.1, 3.9],
      [root[0] + lerp(30, 34) + sway, root[1] + lerp(-13, -15) - 12 * bow + Math.abs(sway) * 0.35, 2.9],
    ],
    along = smooth(tail, false, 10);
  for (const k of [8, 14, 20, 26]) {
    const q = along[k],
      n = along[k + 1],
      a = Math.atan2(n[1] - q[1], n[0] - q[0]) - Math.PI / 2;
    s.spike(q[0] + Math.cos(a) * q[2], q[1] + Math.sin(a) * q[2], a, 5, 6);
  }
  const [ex, ey] = tail[3],
    [px, py] = tail[2],
    turn = Math.atan2(ey - py, ex - px) + Math.PI / 2 - 0.25,
    c = 1.15 * Math.cos(turn),
    z = 1.15 * Math.sin(turn);
  s.part(s.poly([[-2, 3], [-6, 1], [-4, -5], [0, -12], [5, -5], [6, 1], [2, 3]].map(([u, v]) => [ex + u * c - v * z, ey - 1 + u * z + v * c])), FIN); // prettier-ignore
  s.part(s.tube(tail), SKIN, { deep: 2 });

  /* ---- legs. Two bones each that don't get longer: the front ones bend forward, the hind ones back ---- */
  const leg = (front, far) => {
    const [dx, dy, heel] = fly ? [front ? -3 * fly : 6 * fly, (front ? 7 : 5) * fly + (far ? 2 : 0), 0.7 * fly] : footOf(P, front, far),
      /* sitting down he puts his hind feet further forward, one after the other */
      steps = front || gait ? 0 : 5 * hill(part(far ? t * 1.6 : t * 1.6 - 0.6)),
      [bx, by] = front ? [chest[0] - (far ? 1 : 6), chest[1] + 1] : hip,
      fx = (front ? lerp(far ? 71 : 61, far ? 72 : 62) - 17 * bow - 9 * brake : lerp(far ? 90 : 83, far ? 104 : 96) - 9 * brake) + dx,
      fy = 79 - dy - steps - (fly ? lift : 0),
      bone = front ? lerp(8.5, 10.8) : 12.6,
      d = Math.hypot(fx - bx, fy - by) || 1,
      out = Math.sqrt(Math.max(front ? 2 : 9, bone * bone - (d * d) / 4)) * (front ? 1 : 0.9),
      /* lying on his elbows they are on the ground, behind the paws */
      elbow = front ? part(bow * 1.6 - 0.4) : 0,
      kx = (bx + fx) / 2 + ((front ? -1 : 1) * (fy - by) * out) / d,
      ky = (by + fy) / 2 + ((front ? 1 : -1) * (fx - bx) * out) / d,
      knee = [kx + (bx - 1 - kx) * elbow, ky + (78 - ky) * elbow],
      thick = far ? [5, 4.4, 3.9] : front ? [6, 4.8, 4.1] : [7, 5, 4.2],
      m = s.tube([[bx, by + (far ? 2 : 0), thick[0]], [...knee, thick[1]], [fx, fy, thick[2]]]); // prettier-ignore
    s.part(m, SKIN, { deep: far ? 2 : 1 });
    if (far) s.swap(m, [SKIN[1], SKIN[2]], SKIN[0]);
    s.foot(fx - 2, fy + 3, far ? 6.4 : 7, 5.2, heel);
    if (!far) s.join(fx, fy - 2, 2.2);
    return [bx, by];
  };
  /* the spikes down his back */
  for (const [x, y, a] of [
    [nx + 9, ny + 2, -0.35],
    [(nx + chest[0]) / 2 + 9, (ny + chest[1]) / 2 - 2, -0.5],
    [chest[0] + 6, chest[1] - lerp(11, 11), lerp(-0.8, -1.3)],
    [(chest[0] + hip[0]) / 2 + 6, (chest[1] + hip[1]) / 2 - lerp(8, 10) - go.arch, lerp(-0.6, -1.5)],
  ])
    s.spike(x, y, a, 7, 8);
  leg(true, true);
  if (sit < 0.6) leg(false, true);

  /* ---- neck and body are one ---- */
  const trunk = s.tube([
    [chest[0] + 1, chest[1] + 1, lerp(12.5, 12)],
    [chest[0] * 0.55 + nx * 0.45, chest[1] * 0.6 + ny * 0.4, 10],
    [nx, ny + 6, 8.4],
    [nx, ny - 6, 9],
  ]);
  if (sit > 0.6) s.blob([[61, 60], [74, 51], [88, 59], [96, 75], [91, 82], [66, 82], [59, 72]].map(high), trunk); // prettier-ignore
  else s.tube([[...chest, 12.4], [(chest[0] + hip[0]) / 2, (chest[1] + hip[1]) / 2 + 1 - go.arch, 11], [...hip, 10.5]], trunk); // prettier-ignore
  s.part(trunk, SKIN, { deep: 2 });
  /* the soft side of it */
  const soft = s.shape(),
    front =
      sit > 0.6
        ? [[nx - 10, ny], [nx - 4, ny + 4], [(nx + chest[0]) / 2 - 6, (ny + chest[1]) / 2 + 1], ...[[66, 61], [67, 72], [64, 82], [54, 80], [49, 62]].map(high)] // prettier-ignore
        : [[nx - 10, ny], [nx - 3, ny + 5], [chest[0] - 4, chest[1] - 2], [chest[0] + 8, chest[1] + 7], [hip[0] - 2, hip[1] + 6], [hip[0] - 4, hip[1] + 14], [chest[0], chest[1] + 16], [chest[0] - 16, chest[1] + 4]]; // prettier-ignore
  s.blob(front, soft);
  for (let y = soft.y0; y <= soft.y1; y++)
    for (let x = soft.x0; x <= soft.x1; x++) {
      const i = y * W + x;
      if (!soft.on[i] || !trunk.on[i]) continue;
      s.px[i] = y % 5 === 3 ? BELLY[0] : trunk.on[i - 1] ? BELLY[1] : BELLY[2];
    }
  s.swap(s.oval(nx - 2, ny + 6, 12, 4.6), [SKIN[1], SKIN[2]], SKIN[0]);
  s.swap(s.oval(nx - 2, ny + 6, 12, 4.6), [BELLY[1], BELLY[2]], BELLY[0]);
  if (sit > 0.6) {
    s.part(s.oval(87, 72 - lift, 9.6, 9.8, 0.2), SKIN, { deep: 2 });
    s.join(85, 63 - lift, 2.6);
    s.join(91, 64 - lift, 2.4);
    s.foot(81, 82, 8.8, 6);
    s.join(86, 78, 2.6);
  } else {
    const [bx, by] = leg(false, false);
    s.join(bx, by, 7);
  }
  {
    const [bx, by] = leg(true, false);
    s.join(bx + 2, by - 4, 5);
    s.join(bx + 3, by, 3.6);
  }
  for (const [x, y] of [[4, -5], [10, 5], [5, 1]]) for (const [i, j] of [[0, 0], [1, 1], [2, 0]]) s.box(chest[0] + x + i, chest[1] + y + j, 1, 1, SKIN[0]); // prettier-ignore
  wing(s, spread, FIN, SKIN);
  s.join(spread[0][0] - 1, spread[0][1] + 2, 3.4);

  /* ---- his head, round the top of the neck ---- */
  const cn = Math.cos(nod),
    sn = Math.sin(nod);
  s.to = ([x, y]) => {
    const u = x - 62,
      v = y - 36;
    const [x0, y0] = base([nx, ny]);
    return [x0 + u * cn - v * sn, y0 + u * sn + v * cn];
  };
  s.part(s.tube([[56, 12, 3], [57, 4, 2.4], [63, -2, 1.8], [69, -3, 1]]), HORN); // prettier-ignore
  s.part(s.tube([[66, 14, 3.4], [71, 6, 2.8], [79, 1, 2], [86, 2, 1.1]]), HORN); // prettier-ignore
  for (const p of [[[68, 8], [73, 11]], [[74, 3], [77, 7]]]) s.line(p, HORN[0], HORN); // prettier-ignore
  /* his lower jaw turns round where it hangs, and what is in it goes along */
  const jaw = 0.4 * (P.jaw || 0),
    [cj, sj] = [Math.cos(jaw), Math.sin(jaw)],
    hang = ([x, y, ...r]) => [64 + (x - 64) * cj + (y - 33) * sj, 33 - (x - 64) * sj + (y - 33) * cj, ...r];
  s.part(s.blob([...[[66, 31], [46, 32], [29, 33], [24, 37], [28, 42], [42, 44], [58, 43]].map(hang), [69, 36]]), BELLY); // prettier-ignore
  s.part(s.poly([[28, 31], [60, 31], ...[[58, 37], [45, 40], [31, 39]].map(hang)]), MOUTH, { flat: true }); // prettier-ignore
  if (jaw > 0.15 && !tongue && !hold) s.part(s.blob([[34, 38], [42, 36.5], [54, 36], [54, 39], [44, 40.5], [35, 40]].map(hang)), TONGUE); // prettier-ignore
  const licks = {
    out: [[38, 37, 3.4], [35, 44, 3.8], [35 + 3 * (P.flap || 0), 53, 4.2], [36 + 5 * (P.flap || 0), 59, 4.2]],
    side: [[38, 37, 3.4], [46, 43, 3.8], [55, 46 + 3 * (P.flap || 0), 4.1], [64, 47 + 7 * (P.flap || 0), 4]],
    lick: [[38, 37, 3.4], [26, 41, 4], [13, 40 - 8 * (P.flap || 0), 4.4], [4, 36 - 22 * (P.flap || 0), 4.6]],
  }[tongue]; // prettier-ignore
  if (licks) {
    /* it comes out of his mouth from the root on, and goes back in the same way */
    const all = smooth(
        licks.map((q, i) => (i < 2 ? hang(q) : [q[0], q[1] + 16 * sj, q[2]])),
        false,
        8,
      ),
      far = (all.length - 1) * (P.out ?? 1),
      some = all.slice(0, Math.floor(far) + 1);
    if (some.length < all.length) some.push(all[some.length - 1].map((v, k) => v + (all[some.length][k] - v) * (far % 1)));
    s.part(s.tube(some), TONGUE);
    s.curve(some.filter((_, i) => i % 6 === 0).map(([x, y], i) => (i ? [x, y] : [x - 1, y + 2])), TONGUE[0], TONGUE); // prettier-ignore
  }
  const skull = s.blob([[70, 19], [72, 30], [64, 37], [48, 35], [32, 36], [18, 34], [14, 28], [20, 23], [33, 23], [42, 17], [53, 12], [64, 13]]); // prettier-ignore
  s.part(s.oval(62, 28, 9.6, 8.6, 0, skull), SKIN, { deep: 2 });
  s.curve([[33, 24], [25, 24], [21, 25]], SKIN[2], SKIN); // prettier-ignore
  s.curve([[52, 35], [58, 34], [62, 31]], INK); // prettier-ignore
  s.part(s.blob([[13, 27], [15, 21], [21, 19], [27, 22], [27, 27], [20, 30]]), NOSE); // prettier-ignore
  s.box(18, 22, 3, 1, '#efe6ff');
  s.box(17, 26, 2, 1, '#15102a');
  const teeth = (l, y) => l.forEach(([x, n]) => s.part(s.poly([[x, y], [x + 3, y], [x + 1.5, y + n]]), TOOTH, { flat: true })); // prettier-ignore
  if (hold) {
    if (hold === 'log') logOn(s, 34, 40);
    else lanceOn(s, HELD[0], HELD[1], Math.PI);
    teeth([[25, 3.4], [31, 3.4]], 34.6); // prettier-ignore
  } else teeth([[25, 3.4], [30, 4.4], [44, 4.4], [50, 3.4]], 34.6); // prettier-ignore
  s.box(56, 30, 5, 2, '#ff9dbb');
  const e = P.ear || 0;
  s.part(s.blob([[67, 16], [76, 14 - e], [86, 18 - 4 * e], [82, 24 - 2 * e], [87, 31 - 5 * e], [80, 33 - 3 * e], [80 + 2 * e, 41 - 6 * e], [72, 35], [66, 25]]), FIN); // prettier-ignore
  for (const p of [[[70, 21], [83, 19 - 4 * e]], [[71, 24], [84, 30 - 5 * e]], [[71, 27], [78 + 2 * e, 38 - 6 * e]]]) s.line(p, FIN[0], FIN); // prettier-ignore
  const pair = [[43, 15.5, 6.4], [55, 13.5, 7]]; // prettier-ignore
  if (eyes === 'happy' || eyes === 'shut') {
    for (const [x, y, r] of pair) s.part(s.oval(x, y + 1.5, r, r * 0.95), SKIN);
    s.swap(s.poly([[34, 18], [66, 16], [66, 25], [34, 25]]), [INK], SKIN[1]); // prettier-ignore
    const k = eyes === 'happy' ? 1 : -0.6;
    for (const [x, y] of [[43, 16], [55.5, 14.5]]) for (const o of [0, 1]) s.curve([[x - 4, y + 2 * k + o], [x - 1.6, y - 2 * k + o], [x + 1.6, y - 2 * k + o], [x + 4, y + 2 * k + o]], INK); // prettier-ignore
  } else
    pair.forEach(([x, y, r], i) => {
      s.part(s.oval(x, y, r, r * 1.05), EYE);
      const n = eyes === 'wide' ? 2 : 3,
        /* left to himself he looks two ways at once */
        [a, b] = P.lx === undefined ? [[-2.4, -1.4], [2.2, 2.2]][i] : [lx * (r - 3), ly * (r - 3)], // prettier-ignore
        [u, v] = s.to([x, y]);
      for (let j = 0; j < n; j++)
        for (let q = 0; q < n; q++) s.dot(Math.round(u + a - n / 2) + q, Math.round(v + b - n / 2) + j, INK);
      if (n > 2) s.dot(u + a - n / 2, v + b - n / 2, WHITE);
    });
  return { w: W, h: H, px: s.px };
}

/* ---- on the stage of a scene ---- */
const round = (v, n) => Math.round(v * n) / n;

/* Something that flies, falls and lies about: the lance, turning round its grip. a is how far its tip points up */
/* What of it you see: all there is on the screens they are on, however short the thing is that they stand on. dir: which way
   the picture looks, it is drawn to the left */
const within = (s, x, w, dir) => {
  const { x0, x1 } = (s.sight ||= s.world.view((s.ground.x0 + s.ground.x1) / 2, s.ground.y - 1)),
    l = Math.max(0, x0 - x),
    r = Math.max(0, x + w - x1);
  return `inset(0 ${dir < 0 ? r : l}px 0 ${dir < 0 ? l : r}px)`;
};

export class Lance {
  constructor(s, of) {
    Object.assign(this, { s, x: 0, y: 0, a: 0, dir: 1, prop: s.prop(lance(0), 0, 0, '', { of }) });
    this.hide();
  }
  hide() {
    this.prop.el.style.visibility = 'hidden';
  }
  show(x = this.x, y = this.y, a = this.a) {
    Object.assign(this, { x, y, a });
    const e = this.prop.el,
      { u } = this.s,
      p = lance(a),
      half = (p.w * u) / 2,
      /* the grip is where it is held, the picture has its middle in the middle */
      m = x + this.dir * Math.cos(a) * 9 * u;
    paint(e, p.w, p.h, p.px);
    e.style.visibility = '';
    e.style.transformOrigin = '50% 50%';
    e.style.transform = `translate(${crisp(m - half)}px,${crisp(y - Math.sin(a) * 9 * u - half)}px) scaleX(${-this.dir})`;
    e.style.clipPath = within(this.s, m - half, half * 2, this.dir);
  }
  fly(x, y, ms, { high = 30, a = this.a } = {}) {
    const [x0, y0, a0] = [this.x, this.y, this.a];
    return this.s.carry(ms, t => this.show(lerp(x0, x, t), lerp(y0, y, t) - high * this.s.u * hill(t), lerp(a0, a, t)));
  }
}

/* how his mouth goes with what comes out of it: [from, for how long, how far], in seconds */
const MOUTHS = {
  yip: [[0, 0.22, 1]],
  woof: [[0, 0.14, 1], [0.2, 0.14, 1]],
  huh: [[0, 0.26, 0.5]],
  whine: [[0, 0.42, 0.35]],
}; // prettier-ignore
const BREATHS = [0, 0.17, 0.34], // three quick ones, and then a rest
  SNIFFS = [0, 0.16];

export class Dragon {
  joy = 0; // how much he wags
  pants = false;
  eyes = 'look';
  eye = null; // what he looks at: { x, y }. Nothing, and each eye goes its own way
  hold = '';
  tongue = '';
  going = null; // how he moves his legs: { gait, step, amp }, see `footOf`
  turning = null; // on his way round: { yaw, face, feet }, see `round3`
  slip = 0; // how far his tongue is out, and which one it is
  lolls = '';
  constructor(s, x, dir, of) {
    const first = draw((this.P = { sit: 0, bow: 0, low: 0, brake: 0, fly: 0, hx: 0, hy: 0, nod: 0, wing: 0, ear: 0, jaw: 0 }));
    Object.assign(this, {
      s,
      x,
      dir,
      y: s.ground.y,
      prop: s.prop(first, x, s.ground.y, '', { of }),
      kept: new Map(),
      mind: Math.random() * 9,
    });
    this.show();
    s.tick(() => !this.gone && (this.show(), true));
  }
  /* where a point of his head is, from the middle of his feet, when he has this pose and looks to the left */
  from(P, x, y) {
    const [nx, ny] = neckOf(P),
      [c, z] = [Math.cos(P.nod || 0), Math.sin(P.nod || 0)],
      [u, v] = [x - 62, y - 36];
    return [LEFT + nx + u * c - v * z - MIDDLE, TOP + ny + u * z + v * c - FLOOR];
  }
  /* a point of his head as it is drawn, on the page */
  head(x, y, P = { ...this.P, ...this.going }) {
    const { u } = this.s,
      [a, b] = this.from(P, x, y);
    return [this.x - this.dir * a * u, this.y + b * u];
  }
  /* where he has to stand so that, in this pose, that point of his head is right there */
  stand(P, x, y, at, dir) {
    return at + dir * this.from({ ...this.P, ...P }, x, y)[0] * this.s.u;
  }
  get mouth() {
    return this.head(29, 38);
  }
  /* for whoever wants to give him a bubble */
  get top() {
    const it = this;
    return {
      get x() {
        return it.head(46, 0)[0];
      },
      get y() {
        return it.head(46, 2)[1];
      },
    };
  }
  /* he says something, and his mouth goes with it */
  says(name) {
    this.voice = { at: now(), beats: MOUTHS[name] };
    this.s.sound(name, { x: this.x });
  }
  show() {
    const t = now() / 1000 + this.mind,
      { P, s } = this,
      { u } = s,
      says = mouthOf(this.voice, now()),
      /* nose on the ground: it goes up a little with every sniff */
      nose = this.sniffing ? this.breathes('sniff', SNIFFS, 0.1, 620, 0.7) : 0,
      /* he pants as long as you see his tongue hang out, not a breath longer. Head and tongue go with each breath */
      puff = this.lolls === 'out' && this.pants && this.slip === 1 ? this.breathes('pant', BREATHS, 0.14, 900, 0.45) : 0,
      q = {
        sit: round(P.sit, 5),
        bow: round(P.bow, 5),
        nod: round(P.nod, 20),
        wing: round(P.wing + (this.flaps ? this.flaps * Math.sin(t * 15) : 0), 6),
        ear: round(P.ear, 4),
        low: round(P.low, 4),
        brake: round(P.brake, 4),
        fly: round(P.fly, 3),
        hx: Math.round(P.hx),
        hy: Math.round(P.hy + (this.pants ? 1 - puff : Math.sin(t * 2.2) > 0.3) - 2 * says - 2 * nose),
        jaw: round(Math.max(P.jaw, says, puff * 0.35), 5),
        wag: round(this.joy * Math.sin(t * (9 + 6 * this.joy)), 4),
        lift: 0,
        eyes: this.eyes === 'look' && t % 3.7 < 0.13 ? 'shut' : this.eyes,
        hold: this.hold,
        tongue: this.hold ? '' : this.tongue || (this.pants ? 'out' : ''),
      };
    if (this.going) {
      const { gait, step, amp } = this.going;
      Object.assign(q, { gait, step: round(frac(step), gait === 'gallop' ? 14 : 16) % 1, amp: round(amp, 4) });
      if (gait === 'gallop') {
        q.ear = round(Math.max(q.ear, 0.4 + 0.5 * hill(frac(step))), 4);
        if (!this.hold && amp > 0.5) q.tongue = 'side';
      }
    }
    /* the tongue takes its time, out and in. Another one waits until this one is back */
    const wants = q.tongue,
      past = Math.min(60, now() - (this.shown ?? now()));
    this.shown = now();
    if (this.slip <= 0) this.lolls = wants;
    this.slip = part(this.slip + (wants && wants === this.lolls ? past / 260 : -past / 180));
    q.tongue = this.hold ? '' : this.slip > 0 ? this.lolls : '';
    if (q.tongue) q.out = round(ease(this.slip), 10);
    if (q.tongue)
      q.flap = q.tongue === 'lick' ? round(this.lap ?? 0, 6) : q.tongue === 'side' ? round(Math.sin(t * 17), 2) : puff;
    if (this.eye) {
      const [hx, hy] = this.head(49, 15),
        a = Math.atan2(this.eye.y - hy, (this.eye.x - hx) * -this.dir);
      q.lx = round(Math.cos(a), 3);
      q.ly = round(Math.sin(a), 3);
    }
    if (this.turning) {
      const { yaw, face, feet } = this.turning,
        to = a => (round(a, 26) || 0) * Math.PI;
      Object.assign(q, { yaw: to(yaw), face: to(face), feet: feet.map(([a, up]) => [to(a), round(up, 3)]) });
    }
    const key = JSON.stringify(q),
      e = this.prop.el;
    if (key !== this.last) {
      let p = this.kept.get((this.last = key));
      if (!p) this.kept.set(key, (p = draw(q)));
      paint(e, W, H, p.px);
    }
    const a = this.x - this.dir * (this.dir > 0 ? W - MIDDLE : MIDDLE) * u * this.dir;
    e.style.transformOrigin = '50% 50%';
    e.style.transform = `translate(${crisp(a)}px,${crisp(this.y - FLOOR * u)}px) scaleX(${-this.dir})`;
    e.style.clipPath = within(s, a, W * u, this.dir);
  }
  /* One breath after another, each with its own sound at the very moment it moves him: 1 while there is one, 0 between them.
     when: in one round of so many ms, in seconds */
  breathes(name, when, long, every, loud) {
    const t = now();
    if (!this.breath || this.breath.name !== name || t - this.breath.at >= every) this.breath = { name, at: t, n: 0 };
    const { breath } = this,
      k = (t - breath.at) / 1000;
    if (k >= when[breath.n]) {
      breath.n++;
      /* the sound for a sniff has both of them */
      if (name !== 'sniff' || breath.n === 1) this.s.sound(name, { x: this.x, loud, pitch: breath.n % 2 ? 1 : 0.8 });
    }
    return when.some(a => k >= a && k < a + long) ? 1 : 0;
  }
  /* what changes glides there */
  to(o, ms = 260) {
    const from = { ...this.P };
    return this.s.carry(ms, t => {
      for (const k in o) this.P[k] = lerp(from[k], o[k], ease(t));
    });
  }
  /* He goes there on his own four feet: every step takes him as far as the foot on the ground moves back under him. His first
     step and his last one are small. rounds: how many of all four feet in a second. He goes backwards when it is behind him and
     `back` says so, or he turns round first */
  async go(
    x,
    { gait = 'walk', rounds = { walk: 1.5, trot: 2.1, gallop: 2.7 }[gait], back = false, heavy = false, stop = true } = {},
  ) {
    const { s } = this,
      { u } = s,
      x0 = this.x,
      dir = x < x0 ? -1 : 1,
      far = Math.abs(x - x0) / u / roundOf(gait);
    if (far < 0.02) return;
    if (!back && dir !== this.dir) await this.turn(dir);
    const on = dir === this.dir ? 1 : -1,
      grow = 0.5, // of a round, until his steps are as big as they get
      ends = stop ? 2 : 1,
      big = Math.min(1, far / ((grow * ends) / 2)),
      all = far / big + (grow * ends) / 2,
      /* how big his steps are, and how far he has come */
      amp = r => big * Math.min(1, r / grow, stop ? (all - r) / grow : 1),
      come = r =>
        big * (r < grow ? (r * r) / 2 / grow : !stop || r < all - grow ? r - grow / 2 : all - grow - (all - r) ** 2 / 2 / grow),
      /* a gallop that ends in a slide ends on the front feet */
      first = gait === 'gallop' ? 0.52 - all : 0.1;
    /* what you hear is a foot that comes down */
    const { front, hind } = GAITS[gait].first,
      falls = [...new Set([...hind, ...front])],
      down = r => falls.map(f => Math.floor(first + on * r - f));
    let beat = Math.floor(first + 0.5),
      trod = down(0);
    await s.carry((all / rounds) * 1000, t => {
      const r = t * all;
      this.x = x0 + dir * come(r) * roundOf(gait) * u;
      this.going = { gait, step: first + on * r, amp: Math.max(0, amp(r)) };
      const is = down(r);
      if (gait === 'gallop') {
        /* the hind legs come first, and the sound has all four of them */
        if (is[0] > trod[0]) s.sound('paws', { loud: heavy ? 1 : 0.6, pitch: heavy ? 0.85 : 1, x: this.x });
        /* only one leap: there is nothing but his front feet to hear */
        if (first >= 0 && is[2] > trod[2]) this.tread(0.6);
        if (Math.floor(first + r + 0.5) > beat) {
          beat++;
          this.dust(2);
        }
      } else if (is.some((n, i) => n !== trod[i])) this.tread(this.sniffing ? 0.22 : 0.4);
      trod = is;
    });
    this.x = x;
    if (stop) this.going = null;
  }
  /* one foot comes down. Nobody hears that when he is out of sight */
  tread(loud) {
    const { ground } = this.s;
    if (this.x > ground.x0 && this.x < ground.x1) this.s.sound('step', { loud, pitch: 0.8, x: this.x });
  }
  /* Round to the other side, past whoever watches: his head goes first, his body follows, and his feet step after it, always two
     that are across from each other */
  async turn(dir = -this.dir, ms = 620) {
    if (dir === this.dir) return;
    const STEPS = 3;
    let trod = 0;
    await this.s.carry(ms, t => {
      const n = Math.floor((t * 1.1 - 0.05) * STEPS * 2);
      if (n > trod && n <= STEPS * 2) this.tread(0.3);
      trod = Math.max(trod, n);
      const face = ease(part(t * 1.4)),
        yaw = ease(part(t * 1.12 - 0.12));
      this.turning = {
        yaw,
        face: Math.min(face, yaw + 0.38),
        feet: LEGS.map((_, i) => {
          const k = part(t * 1.1 - 0.05) * STEPS - (i < 2 ? 0 : 0.5),
            n = clamp(Math.floor(k), 0, STEPS - 1),
            q = part((k - n) * 2);
          return [(n + ease(q)) / STEPS, k > 0 ? hill(q) : 0];
        }),
      };
    });
    Object.assign(this, { dir, turning: null });
  }
  /* up on all fours, with nothing left of what he was doing */
  async up(ms = 240) {
    const { P } = this;
    if (P.sit || P.bow || P.hx || P.hy || P.nod || P.wing || P.low || P.brake || P.jaw)
      await this.to({ sit: 0, bow: 0, low: 0, brake: 0, hx: 0, hy: 0, nod: 0, wing: 0, jaw: 0 }, P.sit ? ms * 1.3 : ms);
  }
  /* he gallops there, and when he was fast he leans back and slides the last bit */
  async run(x, { rounds = 2.7, slide = 0, heavy = false, eye = null } = {}) {
    const { s } = this,
      { u } = s,
      dir = x < this.x ? -1 : 1;
    await this.up(180);
    this.eye = eye;
    await this.go(x - dir * slide * u, { gait: 'gallop', rounds, heavy, stop: !slide });
    if (!slide) return;
    s.sound('scrape', { loud: 0.5, x, pitch: clamp(31 / slide, 1, 1.5) }); // as long as the slide
    const from = this.x,
      last = this.going;
    let n = 0;
    await s.carry(slide * 13, t => {
      this.x = lerp(from, x, 1 - (1 - t) ** 2);
      this.P.brake = part(t * 5);
      this.going = t < 0.2 ? { ...last, amp: 1 - t * 5 } : null;
      if (t > n / 5) (n++, this.dust(2));
    });
    this.going = null;
    await this.to({ brake: 0 }, 200);
  }
  /* On his wings, which are far too small for him: he works like mad, and with every beat he goes up a bit and sinks again.
     out: he leaps off the end of what they stand on, or else he comes in and lands. high: how far above the ground he is out there */
  async flies(x, { out = false, high = 34, loud = 0.6 } = {}) {
    const { s, P } = this,
      { u } = s,
      ground = this.s.ground.y,
      from = this.x,
      far = Math.abs(x - from) / u,
      ms = clamp(far * 4.6, 420, 2600),
      beats = Math.max(1, Math.round(ms / 230)),
      /* the way up takes him just as long wherever he goes */
      rise = Math.min(1, 520 / ms);
    let n = -1;
    if (out) s.sound('hop', { x: from });
    this.going = null;
    this.flaps = 0;
    await s.carry(ms, t => {
      const up = out ? t : 1 - t,
        k = t * beats;
      if (Math.floor(k) > n && n < beats - 1) {
        n++;
        s.sound('flap', { x: this.x, loud, pitch: 0.75 });
      }
      this.x = lerp(from, x, t);
      this.y = ground - u * (high * ease(part(up / rise)) + 5 * Math.sin(k * Math.PI * 2 - 1) * part(up / rise));
      P.wing = 0.5 + 0.5 * Math.cos(k * Math.PI * 2);
      P.fly = part((up * ms) / 160);
      P.nod = (out ? 0.12 : -0.12) * part(up / rise);
    });
    Object.assign(P, { wing: 0, fly: 0, nod: 0 });
    this.x = x;
    if (out) return;
    this.y = ground;
    s.sound('thump', { x, loud: 0.8 });
    this.dust(2);
  }
  /* off the ground with all four: he ducks, he is up, and he comes down on bent legs */
  async jump(high = 12, ms = 340) {
    const { s, P } = this,
      y = this.y;
    await this.to({ low: 1 }, 110);
    s.sound('hop', { x: this.x });
    await s.carry(ms, t => {
      this.y = y - high * s.u * hill(t);
      P.fly = part(Math.min(t, 1 - t) * 6);
      P.low = 1 - P.fly;
    });
    this.y = y;
    P.fly = 0;
    s.sound('thump', { x: this.x, loud: 0.5 });
    this.dust(2);
    P.low = 1;
    await this.to({ low: 0 }, 130);
  }
  dust(n) {
    const { s } = this,
      { u } = s;
    for (let i = 0; i < n; i++) {
      const x = this.x + this.dir * (i * 26 - 20) * u;
      if (x > s.ground.x0 && x < s.ground.x1)
        s.bit(x, this.y - 2 * u, { color: ['#b8b0c4', '#8f8a9a'][i % 2], size: (3 - (i % 2)) * u, ms: 460, to: [[-this.dir * (6 + 4 * i) * u, -(4 + 3 * i) * u, 0.7], [-this.dir * (11 + 5 * i) * u, -(5 + 3 * i) * u, 0]] }); // prettier-ignore
    }
  }
  async sit(ms = 420) {
    const was = this.P.sit;
    await this.to({ sit: 1, bow: 0, hx: 0, hy: 0, nod: 0 }, ms);
    if (!was) this.s.sound('thump', { x: this.x, loud: 0.3 });
  }
  leave() {
    this.gone = true;
    this.kept.clear();
    this.prop.away(0);
  }
}
