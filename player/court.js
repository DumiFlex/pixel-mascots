/* A day at court: what they do together once they wear their royal costumes. The king walks in along the carpet, everybody bows
   to him, the goose becomes a knight, and then there is dinner. Whoever isn't there is left out of the story, and whoever is
   there without a costume bows and eats like everybody else.
   The same shape as the scenes in pranks.js. */
import { clamp } from './rules.js';
import { ease, hill, lerp, now } from './util.js';
import { paint } from './animator.js';
import { everyone, face, hop, put, stand, teller } from './plays.js';

export const GOLD = ['#a8661a', '#f2b632', '#ffe48a'];
const INK = '#2a1a22',
  RED = ['#8f1d33', '#c8283f', '#ec5b62'],
  VIOLET = ['#3d2470', '#5e3aa3', '#8560cf'],
  CLOTH = ['#bcae9c', '#fbf4e4', '#ffffff'];

export const royal = p => !p.suits || p.suits(['court']),
  is = id => p => p.pack.id === id && royal(p);

/* ---- drawing ---- */
/* a picture made of shapes, one after the other, each with its own dark line round it like the mascots have */
const drawing = (w, h, fn) => {
  const px = Array(w * h).fill(null),
    inside = (x, y) => x >= 0 && y >= 0 && x < w && y < h;
  /* covers(x, y) says where it is, colour(x, y) what it looks like there */
  const shape = (covers, colour, ink = INK) => {
    const on = [];
    for (let y = -1; y <= h; y++) for (let x = -1; x <= w; x++) if (covers(x, y)) on.push([x, y]);
    if (ink)
      for (const [x, y] of on)
        for (const [i, j] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ])
          if (inside(x + i, y + j) && !covers(x + i, y + j)) px[(y + j) * w + x + i] = ink;
    for (const [x, y] of on)
      if (inside(x, y)) px[y * w + x] = typeof colour === 'string' ? colour : colour(x, y) || px[y * w + x];
  };
  const box = (x, y, bw, bh, colour, ink) =>
      shape((i, j) => i >= x && j >= y && i < x + bw && j < y + bh, lit(colour, x, y, bw, bh), ink),
    /* a box with its corners off */
    soft = (x, y, bw, bh, colour, ink) =>
      shape(
        (i, j) =>
          i >= x && j >= y && i < x + bw && j < y + bh && !((i === x || i === x + bw - 1) && (j === y || j === y + bh - 1)),
        lit(colour, x, y, bw, bh),
        ink,
      ),
    ball = (x, y, rx, ry, colour, ink) =>
      shape(
        (i, j) => ((i - x) / rx) ** 2 + ((j - y) / ry) ** 2 <= 1,
        (i, j) =>
          typeof colour === 'string'
            ? colour
            : colour[(i - x) / rx + (j - y) / ry > 0.75 ? 0 : (i - x) / rx + (j - y) / ry < -0.8 ? 2 : 1],
        ink,
      ),
    dot = (x, y, colour, bw = 1, bh = 1) => {
      for (let j = y; j < y + bh; j++) for (let i = x; i < x + bw; i++) if (inside(i, j)) px[j * w + i] = colour;
    };
  fn({ shape, box, soft, ball, dot });
  return { w, h, px };
};
/* light along the top and the left, shade along the bottom and the right */
const lit = (c, x, y, w, h) =>
  typeof c === 'string' || typeof c === 'function'
    ? c
    : (i, j) => (j === y + h - 1 || i === x + w - 1 ? c[0] : j === y || i === x ? c[2] : c[1]);

/* the throne: a tall back with a crown on it, and a thick cushion for somebody who is wide */
const SEAT = 11; // how high the cushion is
const throne = drawing(66, 66, ({ shape, box, soft, ball, dot }) => {
  const arch = (x, y, k) => x >= 12 + k && x <= 53 - k && y >= 18 + k + Math.abs(x - 32.5) ** 2 / 46 && y < 58;
  shape(
    (x, y) => arch(x, y, 0),
    (x, y) => (x + y < 44 ? GOLD[2] : x > 50 ? GOLD[0] : GOLD[1]),
  );
  shape(
    (x, y) => arch(x, y, 4),
    (x, y) => (!arch(x, y - 2, 4) || !arch(x + 1, y, 5) ? VIOLET[0] : VIOLET[1]),
  );
  for (let y = 27; y < 52; y += 6)
    for (let x = 20 + ((y / 3) % 2 ? 0 : 4); x < 48; x += 8) (dot(x, y, VIOLET[2], 2, 1), dot(x, y + 1, VIOLET[0], 2, 1));
  for (const x of [9, 51]) {
    box(x, 24, 5, 35, GOLD);
    box(x - 1, 32, 7, 2, GOLD, null);
    box(x - 1, 46, 7, 2, GOLD, null);
    ball(x + 2, 20, 3.4, 3.4, RED);
    dot(x + 1, 18, '#ffb3b8');
  }
  /* a crest on top, low enough for somebody with a crown of his own */
  ball(32.5, 17, 4.4, 3.4, GOLD);
  dot(31, 16, RED[1], 3, 2);
  dot(31, 16, '#ffb3b8');
  /* two steps, and the cushion */
  box(5, 61, 56, 5, GOLD);
  for (let x = 9; x < 58; x += 6) dot(x, 63, GOLD[0], 2, 1);
  soft(6, 55, 54, 6, RED);
  dot(9, 56, RED[2], 46, 1);
  for (const x of [5, 58]) (soft(x, 56, 3, 4, GOLD), dot(x, 60, GOLD[1], 1, 3), dot(x + 2, 60, GOLD[1], 1, 3));
});
/* a pole with a long pennant, for either end of the carpet */
const pennant = (c, f = 0) =>
  drawing(21, 58, ({ shape, box, ball, dot }) => {
    box(9, 6, 2, 52, ['#5a3a22', '#8a5a34', '#b98350']);
    const wide = y => (y > 34 ? 7 - (y - 34) : 7),
      sway = y => Math.round(Math.sin(f / 5 + y / 9) * Math.min(1, (y - 12) / 16));
    shape(
      (x, y) => y >= 12 && y <= 40 && Math.abs(x - 9.5 - sway(y)) <= wide(y) + 0.6,
      (x, y) => {
        const i = x - 9.5 - sway(y);
        return Math.abs(i) > wide(y) - 1.5 ? GOLD[1] : i < -3 ? c[2] : i > 4 ? c[0] : c[1];
      },
    );
    const m = sway(22);
    for (const [y, l] of ['#.#.#', '#####', '#####'].entries())
      [...l].forEach((q, i) => q === '#' && dot(7 + i + m, 20 + y * 2, GOLD[y ? 1 : 2], 1, 2));
    box(1, 9, 18, 2, GOLD);
    ball(9.5, 3.5, 2.6, 2.6, GOLD);
  });
/* the end of the carpet that is still rolled up, seen from the side: the smaller it is, the less is left. turn: 0 to 1 */
const roll = (r, turn) => {
  const w = Math.ceil(r) * 2 + 3,
    m = (w - 1) / 2;
  return drawing(w, w, ({ shape }) =>
    shape(
      (x, y) => Math.hypot(x - m, y - m) <= r,
      (x, y) => {
        const d = Math.hypot(x - m, y - m),
          a = Math.atan2(y - m, x - m) / Math.PI / 2;
        return (d / 2.6 - a + turn + 9) % 1 < 0.36 ? GOLD[1] : x - m + y - m < -r * 0.4 ? RED[2] : RED[1];
      },
    ),
  );
};
const CARPET = 3;
const carpet = w => ({
  w,
  h: CARPET,
  px: Array.from({ length: w * CARPET }, (_, i) => [i % 8 < 4 ? RED[2] : RED[1], RED[1], GOLD[1]][Math.floor(i / w)]),
});

/* ---- dinner ---- */
/* every dish is there whole, half eaten and nearly gone, on a plate that stays. x is its middle, y the top of the table */
const plate = ({ soft }, x, y) => soft(x - 6, y - 2, 13, 2, ['#8d93a8', '#dfe5f0', '#ffffff']);
const DISHES = [
  /* a pie */
  (d, x, y, n) => {
    plate(d, x, y);
    const w = [11, 8, 4][n];
    d.soft(x - 5, y - 6, w, 4, ['#a86a30', '#e0a050', '#f8cf86']);
    d.soft(x - 5, y - 9, w - 1, 3, ['#c98a3c', '#f0b860', '#ffe0a0']);
    for (let i = x - 3; i < x - 6 + w; i += 3) d.dot(i, y - 8, '#a86a30', 1, 1);
    if (n) d.dot(x - 6 + w, y - 6, '#9c2f4a', 1, 3);
  },
  /* grapes */
  (d, x, y, n) => {
    plate(d, x, y);
    const l = [[0, -4], [-4, -4], [4, -4], [-2, -7], [2, -7], [0, -10]].slice(0, [6, 4, 2][n]); // prettier-ignore
    for (const [i, j] of l)
      (d.ball(x + i, y + j, 2.3, 2.3, ['#4d2a72', '#7d4bb0', '#b98ae0']), d.dot(x + i - 1, y + j - 1, '#e0c8f8'));
    if (!n) (d.dot(x, y - 14, '#6a4a2a', 1, 2), d.dot(x + 1, y - 14, '#58a848', 3, 2));
  },
  /* a whole pumpkin */
  (d, x, y, n) => {
    plate(d, x, y);
    d.ball(x, y - 6, 7, 4.8, ['#c25a18', '#f08a2c', '#ffbe6a']);
    for (const i of [-3, 0, 3]) d.dot(x + i, y - 9, '#c25a18', 1, 6);
    if (n) d.shape((i, j) => i > x + (n > 1 ? -3 : 1) && i < x + 8 && j > y - 12 && j < y - 2 && Math.hypot((i - x) / 7, (j - y + 6) / 4.8) <= 1, '#ffd98a'); // prettier-ignore
    if (n) for (const [i, j] of [[3, -7], [5, -5], [2, -4]]) d.dot(x + i, y + j, '#c98a3c'); // prettier-ignore
    if (n < 2) (d.dot(x - 1, y - 13, '#5a7a30', 2, 3), d.dot(x + 1, y - 13, '#5a7a30', 2, 1));
  },
  /* cheese */
  (d, x, y, n) => {
    plate(d, x, y);
    const w = [12, 8, 4][n];
    d.shape((i, j) => i >= x - 5 && i < x - 5 + w && j < y - 2 && j >= y - 3 - (i - x + 7) * 0.6, lit(['#d9961e', '#ffd04a', '#fff0a8'], x - 5, y - 11, w, 9)); // prettier-ignore
    for (const [i, j, s] of [[-2, -4, 2], [2, -6, 2], [4, -4, 1]]) if (i < w - 7) d.dot(x + i, y + j, '#d9961e', s, s); // prettier-ignore
  },
  /* a loaf */
  (d, x, y, n) => {
    plate(d, x, y);
    const w = [13, 9, 5][n];
    d.shape((i, j) => i >= x - 6 && i < x - 6 + w && Math.hypot((i - x) / 7, (j - y + 3) / 5.4) <= 1 && j < y - 2, (i, j) => (j < y - 6 ? '#f2c078' : '#c9843c')); // prettier-ignore
    for (const i of [-3, 0, 3]) if (i < w - 7) (d.dot(x + i, y - 7, '#fff0c8', 1, 2), d.dot(x + i + 1, y - 6, '#fff0c8'));
    if (n) d.dot(x - 6 + w - 1, y - 6, '#fff0c8', 1, 4);
  },
];
const candle = (d, x, y, f) => {
  d.soft(x - 3, y - 2, 7, 2, GOLD);
  d.box(x - 1, y - 10, 3, 8, CLOTH);
  d.box(x, y - 14 + (f % 2), 1, 4 - (f % 2), '#ffb03a', '#f0702a');
  d.dot(x, y - 12, '#fff6c0', 1, 2);
};
const TOP = 15, // how high the table is
  OVER = 17, // and what stands on it
  SIT = 12; // and the bench behind it, or nobody could see over the plates
const table = (w, dishes, candles, f) =>
  drawing(w, TOP + OVER, d => {
    for (const x of [6, w - 10]) d.box(x, OVER + 10, 4, 5, ['#5a3a22', '#8a5a34', '#b98350']);
    d.shape(
      (x, y) => x >= 1 && x < w - 1 && y >= OVER && y <= OVER + 8 + (Math.abs((x % 10) - 4.5) < 3.4 ? 2 : 0),
      (x, y) =>
        y === OVER ? CLOTH[2] : y > OVER + 6 && y < OVER + 9 ? GOLD[1] : x % 10 === 9 && y > OVER + 2 ? CLOTH[0] : CLOTH[1],
    );
    for (const x of candles) candle(d, x, OVER, f + (x % 2));
    for (const { x, kind, left } of dishes) left > 2 ? plate(d, x, OVER) : DISHES[kind](d, x, OVER, left);
  });

const bench = w =>
  drawing(w, SIT, ({ box, soft, dot }) => {
    for (const x of [8, Math.round(w / 2) - 2, w - 12]) box(x, 4, 4, SIT - 4, ['#5a3a22', '#8a5a34', '#b98350']);
    soft(1, 1, w - 2, 4, RED);
    for (let x = 6; x < w - 4; x += 8) dot(x, 3, GOLD[1], 2, 1);
  });

/* ---- the king's bird, who fetches the sword ---- */
const BOX = 84,
  MID = BOX / 2, // where its beak is
  BLADE = 25;
/* it holds the sword across its beak. a: how far the tip points up, in degrees; none without the sword */
const carrier = (pack, dress, f, a, open) => {
  const from = pack.draw('bird', f, { ...dress, nobird: false, fly: 1, shadow: false, open });
  let left = 1e9,
    y = 0;
  from.forEach((c, i) => {
    if (c && i % pack.W < left) [left, y] = [i % pack.W, Math.floor(i / pack.W)];
  });
  return drawing(BOX, BOX, ({ shape, dot }) => {
    from.forEach((c, i) => c && dot((i % pack.W) - left + MID, Math.floor(i / pack.W) - y + MID, c));
    if (a === undefined) return;
    const c = Math.cos((a * Math.PI) / 180),
      s = Math.sin((a * Math.PI) / 180),
      /* along the sword, from the grip to the tip, and across it */
      at = (i, j) => [-(i - MID + 1) * c - (j - MID) * s, (i - MID + 1) * s - (j - MID) * c],
      part = (ok, colour) =>
        shape(
          (i, j) => ok(...at(i, j)),
          (i, j) => colour(...at(i, j)),
        );
    part((u, v) => u > 4 && u <= BLADE && Math.abs(v) <= Math.min(1.5, (BLADE - u) * 0.6 + 0.3), (u, v) => (v > 0.3 ? '#ffffff' : v < -0.7 ? '#93a0bd' : '#d5deec')); // prettier-ignore
    part((u, v) => u >= -3.4 && u < 3 && Math.abs(v) < 1.2, () => RED[1]); // prettier-ignore
    part((u, v) => u >= 2.6 && u < 4.8 && Math.abs(v) < 5, (u, v) => (v > 1 ? GOLD[2] : GOLD[1])); // prettier-ignore
    part((u, v) => Math.hypot(u + 5, v) < 2, () => GOLD[1]); // prettier-ignore
  });
};
/* where its beak has to be for the tip of the sword to be there, coming from the side d and from above at an angle */
export const tipTo = (d, u, x, y, a) => [
  x + d * Math.cos((a * Math.PI) / 180) * (BLADE - 2) * u,
  y - Math.sin((-a * Math.PI) / 180) * (BLADE - 2) * u,
];
export class Page {
  constructor(s, king) {
    Object.assign(this, { s, king, dir: king.dir, x: king.x, y: king.y - king.high * 0.75, a: undefined, bob: 0 });
    const first = carrier(king.pack, king.player.dress, 0);
    this.prop = s.prop(first, this.x, this.y, '', { of: king });
    this.prop.el.style.transformOrigin = '50% 50%';
    this.lone(true);
    s.risks.push(() => this.lone(false));
    let last = '';
    s.tick(() => {
      if (this.gone) return false;
      const f = Math.floor((now() / 1000) * 24) % 12,
        a = this.a === undefined ? undefined : Math.round(this.a / 3) * 3,
        key = `${f} ${a} ${this.open}`,
        e = this.prop.el;
      if (key !== last) paint(e, BOX, BOX, carrier(king.pack, king.player.dress, (last = key) && f, a, this.open).px);
      const u = s.u,
        y = this.y + this.bob * 1.5 * u * Math.sin(now() / 170);
      e.style.transform = `translate(${Math.round(this.x - (BOX * u) / 2)}px,${Math.round(y - (BOX * u) / 2)}px) scaleX(${-this.dir})`;
      return true;
    });
  }
  /* it is the one that sits on him, so as long as it is up here he has none */
  lone(on) {
    const { player } = this.king;
    player.dress = { ...player.dress, nobird: on };
    player.redraw = true;
  }
  /* its beak to there */
  fly(x, y, ms, { high = 0, a = this.a } = {}) {
    const x0 = this.x,
      y0 = this.y,
      a0 = this.a ?? a;
    return this.s.carry(ms, t => {
      const k = ease(t);
      this.x = lerp(x0, x, k);
      this.y = lerp(y0, y, k) - high * this.s.u * hill(k);
      if (a !== undefined) this.a = lerp(a0, a, k);
    });
  }
  /* in front of him, or behind his back */
  layer(behind) {
    this.prop.el.style.zIndex = this.king.tier ?? 2;
    this.king.root[behind ? 'before' : 'after'](this.prop.el);
  }
  home() {
    this.gone = true;
    this.lone(false);
    this.prop.away(0);
  }
}

/* ---- the day ---- */
const court = {
  /* it needs a king, and two more of the court at least */
  lead: p => is('bruno')(p) && (!p.world || p.world.pets.filter(royal).length > 2),
  several: true,
  whole: true,
  mood: 3,
  play: async (s, l) => {
    const king = s.pet,
      u = s.u,
      tell = teller(s, l),
      all = everyone(s, l),
      who = id => all.find(is(id)),
      [guard, crier, minstrel, jester, knight] = ['brick', 'nook', 'nimbo', 'rollo', 'gus'].map(who),
      known = [king, guard, crier, minstrel, jester, knight],
      guests = all.filter(q => !known.includes(q)),
      say = (q, id, o) => tell(q, x => x.play(id, o)),
      still = q => q.loop(q.pick('quiet')),
      bow = q => tell(q, async x => (await x.act('homage'), still(x)));
    s.star = king;

    /* where everybody stands: the guard at the gate, the guests, whoever entertains them, the knight, and the throne at the end.
       The throne is where there is more room behind him, so that he has a way to go */
    const { x0, x1 } = s.ground,
      line = [guard, crier, ...guests, minstrel, jester, knight].filter(Boolean),
      parts = [[king, king.half * 2], ...line.map(q => [q, q.half * 2.35 + 3 * u]), ['throne', 74 * u]],
      wide = parts.reduce((n, p) => n + p[1], 0),
      k = Math.min(1, (x1 - x0 - 20 * u) / wide),
      d = king.x > (x0 + x1) / 2 ? -1 : 1, // which way he walks
      spots = new Map();
    let at = (x0 + x1) / 2 - (d * wide * k) / 2;
    for (const [q, w] of parts) {
      spots.set(q, at + (d * w * k) / 2);
      at += d * w * k;
    }
    const gate = spots.get(king) - d * king.half * k,
      seat = spots.get('throne'),
      stop = seat - d * 24 * u; // where the carpet ends
    const ready = s.all(
      all.map(q =>
        tell(q, async x => {
          await (x.key === s.pet.key ? x.walk(spots.get(x), 'run') : x.jump(s.ground, spots.get(x)));
          x.dir = x === king ? d : -d;
          still(x);
        }),
      ),
    );
    await ready;

    /* it is announced, and meanwhile everything comes up */
    const news = crier && say(crier, 'decree', { rate: 1.35 });
    const poles = [gate - d * 2 * u, seat + d * 38 * u].map((x, i) => {
      const p = stand(s, pennant([RED, VIOLET][i]), clamp(x, x0 + 10 * u, x1 - 10 * u), 'pxm-back');
      let was = 0;
      s.every(130, () => paint(p.el, 21, 58, pennant([RED, VIOLET][i], ++was * 1.3 + i * 4).px));
      return p;
    });
    const chair = stand(s, throne, seat, 'pxm-back');
    s.sound('drumroll', { loud: 0.5 });
    await s.wait(crier ? 900 : 200);
    await put(s, poles);
    await put(s, [chair]);
    /* the carpet is rolled out to it */
    const far = Math.abs(stop - gate) / u,
      rug = s.prop(carpet(Math.round(far)), (gate + stop) / 2, s.ground.y, 'pxm-back'),
      BIG = 7,
      left = t => Math.sqrt(lerp(BIG ** 2, 5, t)),
      bale = stand(s, roll(BIG, 0), gate, 'pxm-back');
    const show = t => (rug.el.style.clipPath = d > 0 ? `inset(0 ${(1 - t) * 100}% 0 0)` : `inset(0 0 0 ${(1 - t) * 100}%)`);
    const unroll = (ms, back) =>
      s.carry(ms, t => {
        const q = back ? 1 - ease(t) : ease(t),
          r = left(q),
          p = roll(r, ((-d * q * far) / (2 * Math.PI * 5)) % 1);
        paint(bale.el, p.w, p.h, p.px);
        bale.el.style.width = p.w * u + 'px';
        bale.x = lerp(gate, stop, q);
        bale.el.style.transform = `translate(${Math.round(bale.x - (p.w * u) / 2)}px,${Math.round(s.ground.y - p.h * u)}px)`;
        show(q);
      });
    show(0);
    await put(s, [bale]);
    s.sound('rolling', { loud: 0.6 });
    await unroll(1500);
    await s._(news);
    if (crier) tell(crier, still);

    /* he comes in, and they bow as he goes past */
    const tune = s.music('royal', { loud: 0.6 }),
      bowed = new Set();
    s.tick(() => {
      if (bowed.size === line.length) return false;
      for (const q of line)
        if (!bowed.has(q) && (q.x - king.x) * d < king.half + q.half + 26 * u) {
          bowed.add(q);
          bow(q);
        }
      return true;
    });
    await s.walk(seat - d * 44 * u);
    king.dir = d;
    /* up onto the cushion, which gives a little */
    await s._(hop(king, seat, s.ground.y - SEAT * u, 16 * u, 520));
    s.sound('thump', { loud: 0.5 });
    await s.carry(260, t => (king.y = s.ground.y - (SEAT - 3 * hill(t)) * u));
    king.dir = -d;
    s.set(king.pick('quiet'));
    tune.stop();
    await s._(king.act('homage'));
    s.set(king.pick('quiet'));

    if (knight) await knighting(s, { king, knight, tell, still, d, seat, line });
    await feast(s, { king, guard, crier, guests, minstrel, jester, knight, line, tell, say, still, d });

    /* everybody cheers for him, and then it is all put away again, the way it came */
    s.sound('tada');
    for (const q of all) s.world.count(q, 'court');
    const xs = all.map(q => q.x);
    for (let i = 0; i < 4; i++)
      setTimeout(
        () =>
          s.open &&
          s.burst(
            lerp(Math.min(...xs), Math.max(...xs), (i + 0.5) / 4),
            s.ground.y - 70 * u,
            [GOLD[1], GOLD[2], RED[1], VIOLET[2]],
            14,
            34 * u,
            2 * u,
          ),
        i * 260,
      );
    await s.all(line.map(q => tell(q, async x => (await x.act('done'), still(x)), 7000)));
    await s.jump(s.ground, seat - d * 52 * u);
    s.sound('rolling', { loud: 0.5 });
    await unroll(1000, true);
    rug.away(0);
    await put(s, [bale], false);
    await put(s, [chair, ...poles], false);
  },
};

/* The goose kneels, and the bird fetches the sword from behind the king's back and lays it on one shoulder and then the other */
const knighting = async (s, { king, knight, tell, still, d, seat, line }) => {
  const u = s.u,
    spot = seat - d * 64 * u,
    was = knight.x;
  await tell(knight, async x => {
    await x.walk(spot);
    x.dir = d;
    await x.act('homage', { rate: 1.6 });
    x.loop('kneel');
  });
  for (const q of line) if (q !== knight) tell(q, x => (face(x, spot), still(x)));
  const bird = new Page(s, king);
  bird.dir = -d;
  const back = [king.x + d * 14 * u, king.y - 14 * u],
    /* the tip of the sword on his shoulder */
    over = (x, y, a) => tipTo(d, u, x, y, a),
    near = [spot + d * 3 * u, s.ground.y - 19 * u],
    rump = [spot - d * 9 * u, s.ground.y - 20 * u];
  s.sound('flap', { loud: 0.5 });
  await bird.fly(king.x + d * 16 * u, king.y - 58 * u, 420);
  bird.layer(true);
  await bird.fly(...back, 420);
  bird.a = 84;
  s.sound('saber', { loud: 0.35 });
  await s.wait(160);
  await bird.fly(king.x + d * 12 * u, king.y - 62 * u, 620, { a: 84 });
  bird.layer(false);
  s.sound('drumroll', { loud: 0.5 });
  await bird.fly(...over(near[0], near[1] - 12 * u, -36), 760, { a: -36, high: 8 });
  const tap = async ([x, y]) => {
    await bird.fly(...over(x, y, -36), 200, { a: -36 });
    s.sound('clink', { loud: 0.7, x });
    for (const [i, j] of [
      [-1, -0.4],
      [-0.3, -1],
      [0.8, -0.6],
    ])
      s.bit(x, y - 2 * u, { color: '#fff0a0', size: 2 * u, ms: 420, to: [[i * 13 * u, j * 13 * u, 0]] });
    await s.wait(420);
    await bird.fly(...over(x, y - 14 * u, -30), 240, { a: -30 });
  };
  s.shot([king, knight]);
  await tap(near);
  /* over his head to the other side */
  await bird.fly(...over(rump[0], rump[1] - 14 * u, -30), 460, { a: -30, high: 14 });
  await tap(rump);
  s.endShot();
  bird.fly(king.x - d * 4 * u, king.y - 62 * u, 700, { a: 50, high: 8 });
  s.sound('fanfare', { loud: 0.7 });
  const proud = tell(knight, async x => (await x.play('knighted'), still(x)));
  await s.wait(700);
  for (const q of line) if (q !== knight) tell(q, async x => (await x.act('party', { rate: 1.2 }), still(x)), 2600);
  /* it is put away again, and the bird sits down where it sat */
  await bird.fly(king.x + d * 12 * u, king.y - 62 * u, 320, { a: 84 });
  bird.layer(true);
  await bird.fly(...back, 480, { a: 84 });
  bird.a = undefined;
  await bird.fly(king.x + d * 16 * u, king.y - 56 * u, 380);
  bird.layer(false);
  await bird.fly(king.x + d * 9 * u, king.y - 34 * u, 380);
  bird.home();
  await s._(proud);
  await tell(knight, async x => (await x.walk(was), (x.dir = -d), still(x)));
};

/* There is a long table with everything on it, the minstrel plays, and the jester juggles whatever he likes */
const feast = async (s, { king, guard, crier, guests, minstrel, jester, knight, line, tell, say, still, d }) => {
  const u = s.u,
    eat = [crier, ...guests, ...(minstrel || jester ? [] : [knight])].filter(Boolean),
    diners = eat.length ? eat : line.filter(q => q !== guard).slice(0, 3),
    a = Math.min(...diners.map(q => q.x - q.half)) - 4 * u,
    b = Math.max(...diners.map(q => q.x + q.half)) + 4 * u,
    w = Math.round((b - a) / u),
    n = clamp(Math.floor(w / 19), 2, 9),
    gap = w / n,
    lit_ = [],
    dishes = [];
  for (let i = 0; i < n; i++) {
    const x = Math.round((i + 0.5) * gap);
    if (n > 4 && i % 4 === 2) lit_.push(x);
    else dishes.push({ x, kind: dishes.length % DISHES.length, left: 0 });
  }
  let flame = 0;
  const board = stand(s, table(w, dishes, lit_, 0), (a + b) / 2, 'pxm-front'),
    redo = () => paint(board.el, w, TOP + OVER, table(w, dishes, lit_, flame).px);
  s.every(170, () => (flame++, redo()));
  const seats = stand(s, bench(w - 6), (a + b) / 2, 'pxm-back');
  await put(s, [seats]);
  for (const [i, q] of diners.entries())
    tell(q, async x => {
      await x.wait(i * 160);
      x.dir = -d;
      await hop(x, x.x, s.ground.y - SIT * u, 14 * u, 420);
      s.sound('hop', { loud: 0.4, x: x.x });
      still(x);
    });
  await s.wait(700);
  await put(s, [board]);
  s.sound('bell', { loud: 0.5 });
  const tune = s.music('banquet', { loud: minstrel ? 0.35 : 0.5, loop: true });
  const acts = [
    minstrel && tell(minstrel, async x => ((x.dir = -d), await x.play('ballad', { rate: 1.1 }), still(x))),
    jester && tell(jester, async x => ((x.dir = -d), await x.play('egg-juggle', { rate: 1.05 }), still(x))),
  ];
  /* one bite of what is nearest */
  const bite = async x => {
      const it = dishes.filter(q => q.left < 3).sort((p, q) => Math.abs(a + p.x * u - x.x) - Math.abs(a + q.x * u - x.x))[0];
      if (!it) return false;
      const at = a + it.x * u;
      face(x, at);
      const has = x.act('dine');
      await x.wait(520);
      it.left++;
      redo();
      s.sound('tick', { loud: 0.3, x: at });
      for (let i = 0; i < 5; i++)
        s.bit(at + (i - 2) * 2 * u, s.ground.y - (TOP + 7) * u, {
          color: ['#f0b860', '#7d4bb0', '#f08a2c', '#ffd04a', '#e0a050'][it.kind],
          size: 2 * u,
          delay: i * 40,
          ms: 420,
          to: [[(i - 2) * 4 * u, -7 * u], [(i - 2) * 6 * u, 9 * u, 0]], // prettier-ignore
        });
      await has;
      still(x);
      return true;
    },
    dine = (q, i) =>
      tell(
        q,
        async x => {
          await x.wait(i * 330);
          for (let j = 0; j < 4 && (await bite(x)); j++) await x.wait(120 + ((i * 7 + j * 5) % 4) * 110);
          still(x);
        },
        14000,
      );
  if (!knight) s.shot([king, ...diners], board);
  const meal = diners.map(dine);
  /* the guard may not leave his post, but nobody looks */
  if (guard)
    tell(
      guard,
      async x => {
        const post = x.x;
        await x.wait(2600);
        await x.walk(a - d * 6 * u * (d > 0 ? 1 : -1), 'sneak');
        await bite(x);
        await x.walk(post, 'run');
        x.dir = -d;
        await x.play('stare');
        still(x);
      },
      9000,
    );
  await s.all([...meal, ...acts.filter(Boolean)]);
  tune.stop();
  if (!knight) s.endShot();
  s.set(king.pick('quiet'));
  await put(s, [board], false);
  await s.all(diners.map(q => tell(q, async x => (await x.jump(s.ground, x.x), (x.dir = -d), still(x)))));
  await put(s, [seats], false);
};

export const COURT = { court };
