/* What friends do for each other, what those who have fallen out do, and how somebody says sorry. The rules of who is what to
   whom are in ties.js. TIES are scenes in the same shape as in plays.js, with a little more:
     only / not   'friends' or 'rivals': who has to be, or can't be, in it. It doesn't count when you ask for the scene
     first(q, p)  with whom rather than with anybody else
     needs        how many of them it takes, when that is more than two
   What only two certain mascots do is in pairs.js. */
import { clamp, onShow, one } from './rules.js';
import { FRIENDS, RIVALS, bondOf, friendsOf, pair } from './ties.js';
import { ease, hill, lerp, now } from './util.js';
import { WHOLE, bite, come, crumbs, face, held, hop, jet, pic, sketch, teller, toss, until } from './plays.js';
import { lend, wayOf } from './hands.js';
import { aside } from './pranks.js';

export const rnd = (a, b) => a + Math.random() * (b - a),
  has = (p, state) => !!p.pack.states[state],
  INK = '#241c30',
  /* how high above its feet somebody else stands on it */
  back = p => (p.pack.body.h - (p.pack.body.over || 0)) * p.cell * 0.86,
  /* not amused, each in its own way */
  minds = p =>
    ['sulk', 'stuck-shrug', 'grumpy'].find(id => p.pack.anims[id]) || p.pick(has(p, 'snubbed') ? 'snubbed' : 'waiting'),
  sulk = (p, long = 2600) => {
    const id = minds(p);
    return p.play(id, { rate: clamp((p.pack.total(id) / p.pack.fps(id) / long) * 1000, 0.8, 2) });
  },
  brief = (p, state, long = 1800) => {
    const id = p.brief(state);
    return p.play(id, { rate: clamp((p.pack.total(id) / p.pack.fps(id) / long) * 1000, 0.8, 1.8) });
  };

/* friends who have been sent home, as their packs, the closest first */
export const absent = p =>
  p.world
    ? friendsOf(p.world.save, p.id)
        .filter(id => !p.world.pets.some(q => q.id === id))
        .flatMap(id => p.world.packs.find(k => k.id === id) || [])
    : [];
/* the closest friend who stands around here with nothing to do */
export const friendNear = (p, ok = () => true) => {
  const w = p.world,
    near = w.pets.filter(q => q !== p && !q.gone && !q.held && !q.air && !q.roof && q.key === p.key && ok(q)),
    bond = q => bondOf(w.save, pair(p.id, q.id));
  return near.filter(q => bond(q) >= FRIENDS).sort((a, b) => bond(b) - bond(a))[0];
};
/* somebody close by it doesn't talk to */
export const foeNear = p => {
  const w = p.world;
  return w.pets.find(
    q =>
      q !== p &&
      !q.gone &&
      q.key === p.key &&
      Math.abs(q.x - p.x) < (q.half + p.half) * 1.5 + 40 * w.unit &&
      bondOf(w.save, pair(p.id, q.id)) <= RIVALS,
  );
};

/* ---- where they stand, and what they carry ---- */
/* The two of them next to each other, about half way, gap drawn pixels between them and room beside them. The others make way.
   Gives the side q is on, seen from p */
export const pairUp = async (s, g, gap = 10, { room = 0, move } = {}) => {
  const p = s.pet,
    q = g.pet,
    u = s.u,
    { x0, x1 } = s.ground,
    d = q.x < p.x ? -1 : 1,
    wide = Math.min(2 * p.half + 2 * q.half + gap * u, x1 - x0),
    more = clamp((x1 - x0 - wide) / 2, 0, room * u),
    mid = clamp((p.x + q.x) / 2, x0 + wide / 2 + more, x1 - wide / 2 - more),
    a = mid - d * (wide / 2 - p.half),
    b = mid + d * (wide / 2 - q.half);
  aside(s, mid - wide / 2 - more, mid + wide / 2 + more);
  const there = g.do(async x => {
    await come(x, s, b, move);
    face(x, a);
    x.loop(x.idle());
  });
  await s.walk(a, move);
  p.dir = d;
  p.loop(p.idle());
  await s._(there);
  return d;
};
const mirror = l => pic(l.w, l.h, (x, y) => l.px[y * l.w + l.w - 1 - x]);
let load = 0;
/* p has this in its beak, its mouth or its hand from now on. d: the side it will put it down on */
export const carries = (s, p, picture, d) => {
  const { pack } = p,
    turned = pack.turn === 'flip' && d * pack.faces < 0,
    id = p.pick('give');
  /* one whose drawing only ever holds things on the right, or has no hands: it is carried in front of it */
  if (!pack.hands || !has(p, 'give') || !has(p, 'take') || (pack.turn === 'dir' && d < 0)) {
    const it = held(s, picture, p, 0.42),
      far = p.half + (picture.w / 2 + 3) * s.u;
    return {
      picture,
      far: () => far,
      down: async () => {
        const from = [p.x + p.dir * p.reach * 0.75, p.y - p.high * 0.3],
          x = p.x + d * far;
        await toss(s, it, from, [x, s.ground.y], 340, 10);
        it.away();
        return s.prop(picture, x, s.ground.y, '', { of: p });
      },
      gone: () => it.away(),
    };
  }
  const name = lend(pack, `load ${load++ % 12}`, turned ? mirror(picture) : picture),
    way = wayOf(pack, id, pack.total(id) - 1, name, d),
    off = () => d * Math.abs(way ? way[0] : p.half / p.cell + 6) * p.cell;
  p.item = name;
  return {
    picture,
    name,
    far: () => Math.abs(off()),
    down: async () => {
      p.dir = d;
      await p.play(id, { item: name, had: true });
      p.item = null;
      const it = s.prop(picture, p.x + off(), s.ground.y, '', { of: p });
      p.loop(p.idle());
      return it;
    },
    gone: () => {
      p.item = null;
      p.loop(p.idle());
    },
  };
};
/* goes off by the side d, and comes back with something */
export const fetches = async (s, p, picture, d) => {
  const [a, b] = p.range();
  await p.walk(d < 0 ? a : b, 'run');
  await p.duck();
  await p.wait(450);
  p.dir = -d;
  const it = carries(s, p, picture, -d);
  await p.rise();
  return it;
};
/* takes up what lies in front of it, and has it from then on */
export const takes = async (s, p, prop, picture) => {
  const at = prop.where(),
    d = Math.sign(at - p.x) || 1;
  p.dir = d;
  const it = carries(s, p, picture, d);
  if (it.name) {
    const id = p.pick('take'),
      way = wayOf(p.pack, id, p.pack.intro(id), it.name, d);
    if (way) await p.walk(at - d * Math.abs(way[0]) * p.cell, 'calm');
    p.dir = d;
    p.wait(60).then(() => prop.away(0));
    await p.play(id, { item: it.name });
    p.loop(p.pack.moves.carry.id, { item: it.name, rate: 0.01, had: true, steady: true });
  } else prop.away(0);
  return it;
};
/* and takes it home */
export const takesAway = async (s, p, it, d) => {
  const [a, b] = p.range();
  await p.walk(d < 0 ? a : b, 'carry');
  await p.duck();
  it.gone();
  await p.wait(500);
  p.dir = -d;
  await p.rise();
};
/* something of its own that can be broken in two */
const snackOf = p => {
  const all = p.pack.foods.filter(f => onShow('foods', f, p.own)),
    l = all.filter(f => !WHOLE.includes(f.id));
  return p.pack.thing(one(l.length ? l : all).id);
};
const half = (t, right) => {
  const w = Math.ceil(t.w / 2);
  return pic(w, t.h, (x, y) => t.px[y * t.w + x + (right ? t.w - w : 0)]);
};
/* one picture on top of the other, both on the same ground */
const over = (low, high, lift = 0) => {
  const w = Math.max(low.w, high.w),
    h = Math.max(low.h, high.h + lift),
    at = (l, x, y) => {
      const i = x - ((w - l.w) >> 1);
      return i >= 0 && i < l.w && y >= 0 && y < l.h ? l.px[y * l.w + i] : null;
    };
  return pic(w, h, (x, y) => at(high, x, y - (h - high.h - lift)) || at(low, x, y - (h - low.h)));
};
const PLATE = sketch(
  { k: INK, a: '#ffffff', b: '#c3c9dc' },
  'kkkkkkkkkkkkkkkkkkkk',
  'kaaaaaaaaaaaaaaaaaak',
  '.kkbbbbbbbbbbbbbbkk.',
  '...kkkkkkkkkkkkkk...',
);
/* what a bite takes out of a picture, on its right side */
const bitten = t => {
  const r = Math.max(3, t.h * 0.34);
  return pic(t.w, t.h, (x, y) => {
    const c = t.px[y * t.w + x],
      n = Math.min(Math.hypot(x - t.w, y - t.h * 0.2), Math.hypot(x - t.w - 1, y - t.h * 0.72)) - r;
    return !c || n < 0 ? null : n < 1 ? INK : c;
  });
};
/* wrapped up, with a bow on top */
const RIBBON = '#8a5fe0';
const tied = t => {
  const bow = sketch({ k: INK, r: RIBBON, l: '#b79bff' }, '.kkk.kkk.', 'klrrkrrlk', 'krrrkrrrk', '.kkkrkkk.'),
    m = t.w >> 1;
  return over(
    pic(t.w, t.h, (x, y) => {
      const c = t.px[y * t.w + x];
      return c && Math.abs(x - m) < 1.5 ? RIBBON : c;
    }),
    bow,
    t.h - 1,
  );
};
const BOW = sketch(
  { k: INK, r: RIBBON, l: '#b79bff' },
  '.kkk.kkk.',
  'klrrkrrlk',
  'krrrkrrrk',
  '.kkkrkkk.',
  '..krkrk..',
  '..kk.kk..',
);
/* he has written that himself */
const WORD = ['###.###.##..#.#', '#...#.#.#.#.#.#', '###.#.#.##...#.', '..#.#.#.#.#..#.', '###.###.#.#..#.'];
const LETTER = pic(21, 17, (x, y) =>
  !x || !y || x === 20 || y === 16
    ? INK
    : WORD[y - 4]?.[x - 3] === '#'
      ? '#c0392f'
      : y === 12 && x > 2 && x < 9
        ? '#b9b2c4'
        : '#fffaf0',
);
export const hearts = (s, p, n = 5) => {
  for (let i = 0; i < n; i++)
    s.bit(p.x + rnd(-0.6, 0.6) * p.half, p.y - p.high * 0.9, {
      text: '♥',
      color: one(['#ff7f9f', '#ff5f6d', '#ffb0c4']),
      size: rnd(7, 11) * s.u,
      delay: i * 220,
      ms: 1300,
      to: [
        [rnd(-6, 6) * s.u, -14 * s.u, 1],
        [rnd(-12, 12) * s.u, -30 * s.u, 0],
      ],
    });
};
const dust = (s, x, y, n = 6, colors = ['#ffffff', '#dfe3f2']) => {
  for (let i = 0; i < n; i++)
    s.bit(x + rnd(-5, 5) * s.u, y - rnd(0, 5) * s.u, {
      color: one(colors),
      size: rnd(1, 2.2) * s.u,
      ms: rnd(400, 800),
      to: [[rnd(-14, 14) * s.u, rnd(-10, -2) * s.u, 0]],
    });
};

/* ---- the handshake ---- */
/* Each move is for both of them at once. b(fn) tells both, d is the side q is on, mid is between them */
const MOVES = {
  five: async (s, b, { mid, top }) => {
    s.wait(230).then(() => s.burst(mid, top, ['#ffd45e', '#ffffff', '#ff9ec4'], 9, 34 * s.u, 2 * s.u));
    await b(x => x.jump(x.ground, x.x, { high: 26 * s.u }));
  },
  bump: async (s, b, { mid, low }) => {
    await b(async x => {
      const from = x.x,
        d = Math.sign(mid - x.x),
        near = mid - d * x.half * 0.92;
      x.dir = d;
      x.loop(x.pick('quiet'));
      await x.over(260, t => (x.x = lerp(from, near, t * t)));
      if (d > 0) {
        s.sound('thump', { x: mid });
        s.burst(mid, low, ['#ffffff', '#ffd45e'], 7, 26 * s.u, 2 * s.u);
      }
      await x.over(240, t => (x.x = lerp(near, from, ease(t))));
    });
  },
  spin: async (s, b) => {
    s.sound('whoosh');
    await b(async x => {
      x.loop(x.idle());
      for (let i = 0; i < 6; i++) {
        x.dir = -x.dir;
        await x.wait(110);
      }
    });
  },
  bow: (s, b) => b(x => brief(x, has(x, 'homage') ? 'homage' : 'meet', 1700)),
  hops: async (s, b) => {
    await b(async (x, first) => {
      if (!first) await x.wait(260);
      for (let i = 0; i < 2; i++) {
        x.loop(x.pick('leap'));
        s.sound('hop', { x: x.x, loud: 0.6 });
        const y = x.y;
        await x.over(300, t => (x.y = y - 14 * s.u * hill(t)));
        x.y = y;
        x.loop(x.idle());
        await x.wait(230);
      }
    });
  },
  wiggle: (s, b) => b(x => brief(x, 'tickle', 1300)),
};
/* The three moves of these two, in their order. Nobody else has the same, and it never changes */
export const shakeOf = (a, b) => {
  const l = Object.keys(MOVES),
    out = [];
  let n = [...pair(a, b)].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);
  while (out.length < 3) {
    out.push(...l.splice(n % l.length, 1));
    n = Math.floor(n / 7) + 11;
  }
  return out;
};
const shake = async (s, g, d) => {
  const p = s.pet,
    q = g.pet,
    at = {
      mid: (p.x + d * p.half + q.x - d * q.half) / 2,
      top: p.y - Math.min(p.high, q.high) - 12 * s.u,
      low: p.y - Math.min(p.high, q.high) * 0.5,
    },
    both = fn => s.all([s._(fn(p, true)), g.do(x => fn(x, false))]);
  for (const id of shakeOf(p.pack.id, q.pack.id)) {
    await MOVES[id](s, both, at);
    both(async x => {
      face(x, at.mid);
      x.loop(x.idle());
    });
    await s.wait(160);
  }
};

/* ---- a line of chalk on the floor, seen from the side it leans back ---- */
const LINE = pic(17, 11, (x, y) => (Math.abs(16 - x - y * 1.5) < 1.6 && y % 4 !== 3 ? (x % 3 ? '#ffffff' : '#dfe3f2') : null));
const CHALK = sketch({ k: '#8a8fa8', w: '#ffffff' }, 'kkkk', 'kwwk', 'kwwk', 'kwwk', 'kwwk', 'kkkk');
/* k: how much of it there is, from the front to the back. gone: how much of that is rubbed out, from the front too */
const chalkLine = (s, x) => {
  const line = s.prop(LINE, x, s.ground.y, 'pxm-back'),
    h = LINE.h * s.u;
  return {
    x,
    show: (k, gone = 0) => (line.el.style.clipPath = `inset(${h * (1 - k)}px 0 ${h * gone}px 0)`),
    away: () => line.away(0),
  };
};
/* somebody's feet go over it */
const smudge = async (s, p, line, from, to) => {
  const x = p.x,
    d = p.dir;
  p.loop(p.pack.moves.walk.id, { rate: 1.6 });
  for (let i = 0; i < 4; i++) {
    const a = from + ((to - from) * (i + 1)) / 4;
    s.sound('scrape', { x: line.x, loud: 0.35 });
    await p.over(230, t => (p.x = x + d * (i % 2 ? 3 : -3) * s.u * Math.sin(Math.PI * t)));
    line.show(1, a);
    dust(s, line.x, s.ground.y);
  }
  p.x = x;
  p.loop(p.idle());
};

/* what they say. In one place, so that it is in every language */
const JOKES = {
  story: [
    ['Once upon a time', 'there was a whale.'],
    ['He was very', 'hungry.'],
    ['So he ate', 'the story.'],
  ],
  end: 'The end.',
  leaks: ['Tell him he leaks.', 'Tell him he is a wall.'],
  tell: ['Tell him I am not here.', 'Tell him I can see him.'],
  peace: 'He says you look nice today.',
  mine: ['My side.', 'MY side.'],
  line: ['What line?', 'I see no line.'],
  back: ['There you are!', 'You are late.', 'I counted the minutes.'],
};

/* ---- Gus says sorry ---- */
/* Nobody forgives somebody for a letter, or for half of what was theirs. Which try it is comes from ties.js; without a feud,
   because you asked for the scene, they go round */
let show = 0;
const TRY = [
  /* it is short */
  async (s, g, d) => {
    const p = s.pet,
      q = g.pet;
    const it = await s._(fetches(s, p, LETTER, -d));
    await s.walk(q.x - d * (q.half + 14 * s.u + LETTER.w * 0.5 * s.u + it.far()), 'carry');
    const paper = await s._(it.down());
    await s.walk(p.x - d * 16 * s.u, 'calm');
    p.dir = d;
    p.loop(p.pick('quiet'));
    s.sound('page', { x: q.x });
    await s._(
      g.do(async x => {
        face(x, p.x);
        await brief(x, 'thinking', 2200);
        s.says(x, 'It is one letter short.', 2400);
        x.loop(x.idle());
        await x.wait(1500);
      }, 12000),
    );
    s.best?.([p, q], paper);
    p.loop(p.pick('thinking'));
    await s._(
      g.do(async x => {
        x.dir = d;
        await sulk(x);
        x.dir = d;
        x.loop(x.idle());
      }),
    );
    const again = await s._(takes(s, p, paper, LETTER));
    p.dir = -d;
    await s._(takesAway(s, p, again, -d));
  },
  /* most of it */
  async (s, g, d) => {
    const p = s.pet,
      q = g.pet,
      left = bitten(snackOf(q));
    const it = await s._(fetches(s, p, left, -d));
    await s.walk(q.x - d * (q.half + 10 * s.u + left.w * 0.5 * s.u + it.far()), 'carry');
    const lies = await s._(it.down());
    await s._(
      g.do(async x => {
        face(x, p.x);
        await brief(x, 'thinking', 1600);
        s.says(x, '...', 1900);
        x.loop(x.idle());
        await x.wait(1700);
        s.says(x, 'There is a bite in it.', 2200);
        await x.wait(1300);
      }, 12000),
    );
    s.best?.([p, q], lies);
    /* he looks at it as if he had never seen it */
    p.loop(p.pick('thinking'));
    await s.wait(1100);
    s.says(p, 'It came like that.', 2000);
    await s.wait(1500);
    g.do(async x => {
      x.dir = d;
      await sulk(x);
      x.dir = d;
      x.loop(x.idle());
    });
    await s.wait(900);
    /* and since nobody wants it */
    await s._(bite(s, p, { picture: left, x: lies.where(), prop: lies }));
    s.react('blame');
    await s.wait(700);
  },
  /* his own, the good one, and all of it */
  async (s, g, d) => {
    const p = s.pet,
      q = g.pet,
      u = s.u,
      bread = p.pack.thing((p.pack.foods.find(f => !WHOLE.includes(f.id)) || p.pack.foods[0]).id),
      gift = tied(bread);
    const it = await s._(fetches(s, p, gift, -d));
    await s.walk(q.x - d * (q.apart('gift') + (bread.w / 4 + 3) * u + it.far()), 'carry');
    const lies = await s._(it.down());
    if (p.pack.anims.kneel) p.loop('kneel');
    else p.loop(p.pick('quiet'));
    await s._(
      g.do(async x => {
        x.dir = d;
        x.loop(x.idle());
        await x.wait(1400);
        face(x, p.x); // well
        await brief(x, 'thinking', 2200);
        x.loop(x.idle());
        await x.wait(500);
        s.says(x, 'Fine.', 1500);
        await x.wait(900);
      }, 14000),
    );
    s.best?.([p, q], lies);
    /* the ribbon goes, and one half is for each of them */
    const mid = lies.where(),
      w = Math.ceil(bread.w / 2),
      off = (w / 2 + 3) * u,
      y = s.ground.y;
    lies.away(0);
    s.sound('unknot', { x: mid });
    const bow = s.prop(BOW, mid, y - bread.h * u),
      halves = [0, 1].map(k => {
        const picture = half(bread, k);
        return { picture, k, x: mid + (k ? off : -off), prop: s.prop(picture, mid + ((k ? 1 : -1) * w * u) / 2, y) };
      });
    s.sound('crack', { x: mid, loud: 0.5 });
    await s.carry(360, t => {
      for (const h of halves) h.prop.at(mid + (h.k ? 1 : -1) * (w / 2 + 3 * t) * u, y - 6 * u * hill(t));
      bow.at(mid, y - bread.h * u * (1 - t * t) - 10 * u * hill(t));
    });
    const his = halves[d > 0 ? 0 : 1],
      theirs = halves[d > 0 ? 1 : 0];
    p.loop(p.idle());
    await s.all([s._(bite(s, p, his)), g.do(x => bite(s, x, theirs))]);
    s.best?.([p, q]);
    hearts(s, q);
    s.react('laugh');
    g.do(x => brief(x, 'tap', 2400));
    await s._(brief(p, 'done', 2600));
    /* the ribbon is his again */
    const again = await s._(takes(s, p, bow, BOW));
    await s._(takesAway(s, p, again, p.nearer));
  },
];

/* ---- for any two of them ---- */
export const TIES = {
  /* Three times, each on another day, and the first two are not good enough */
  sorry: {
    lead: p => !!p.pack.sorry,
    first: (q, p) => p.world.together.owes(p, q) > 0,
    mood: 0,
    longest: 90000,
    play: async (s, q) => {
      const p = s.pet,
        t = s.world.together,
        [g] = s.invite(true, q);
      if (!g) return;
      const due = t.owes(p, q),
        d = await pairUp(s, g, 60, { room: 6 }),
        n = due || (s.shared ? s.pickOne('try', [1, 2, 3]) : (show++ % TRY.length) + 1);
      g.do(async x => {
        await x.wait(500);
        x.dir = d; // not a look
        x.loop(x.idle());
      });
      await s.wait(700);
      if (n < 3 && has(p, 'thinking')) await s._(brief(p, 'thinking', 1500));
      await TRY[n - 1](s, g, d);
      if (due) t.sorry(p, q);
    },
  },
  /* a line of chalk, and everybody else walks right over it */
  line: {
    lead: () => true,
    only: 'rivals',
    mood: 0,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        [g] = s.invite(true, q);
      if (!g) return;
      const d = await pairUp(s, g, 74, { room: 4 }),
        mid = (p.x + d * p.half + q.x - d * q.half) / 2,
        from = p.x;
      const chalk = await s._(fetches(s, p, CHALK, -d));
      await s.walk(mid - d * (chalk.far() + 2 * u), 'carry');
      p.dir = d;
      const line = chalkLine(s, mid);
      line.show(0);
      g.do(x => (face(x, p.x), x.loop(x.pick('quiet'))));
      p.loop(p.pack.moves.carry.id, { item: chalk.name, rate: 0.01, had: true, steady: true });
      const x = p.x;
      for (let i = 0; i < 6; i++) {
        s.sound('scratch', { x: mid, loud: 0.4 });
        await s.carry(210, t => {
          p.x = x + d * (i % 2 ? -2 : 2) * u * Math.sin(Math.PI * t);
          line.show((i + t) / 6);
        });
        dust(s, mid, s.ground.y - (i / 6) * LINE.h * u, 2);
      }
      p.x = x;
      /* that was all of the chalk */
      s.sound('crack', { x: mid, loud: 0.5 });
      dust(s, p.x + d * p.half, s.ground.y - p.high * 0.3, 10);
      chalk.gone();
      await s._(p.stride(from, p.pack.moves.walk));
      p.dir = d;
      p.loop(p.idle());
      s.says(p, JOKES.mine[0], 1600);
      await s.wait(1300);
      s.says(q, JOKES.mine[1], 1700);
      s.best?.([p, q]);
      await s.wait(1700);
      const off = g.do(async x => {
        x.dir = d;
        await sulk(x);
        x.dir = d;
        x.loop(x.pick('quiet'));
      });
      p.dir = -d;
      await s._(sulk(p));
      p.dir = -d;
      p.loop(p.pick('quiet'));
      await s._(off);
      /* somebody has to get through here */
      const m = s.guests.find(x => x !== g && x.here && !x.pet.roof && x.pet.key === p.key);
      const walks = async x => {
        s.kept = null;
        const side = Math.sign(mid - x.x) || 1;
        await x.walk(mid, 'calm');
        x.dir = side;
        await smudge(s, x, line, 0, 1);
        line.away();
        s.says(x, 'Is this yours?', 1700);
        await x.wait(1500);
        return side;
      };
      if (m) {
        const passes = m.do(async x => {
          await walks(x);
          await x.walk(x.room());
        }, 16000);
        await until(p, () => Math.abs(m.pet.x - mid) < 8 * u || !m.here, 6000);
        await s.wait(900);
        p.dir = d;
        p.loop(p.pick('scared'));
        g.do(x => (face(x, mid), x.loop(x.pick('scared'))));
        await s._(passes);
      } else {
        /* nobody there: then it has to be him */
        p.dir = d;
        await s.walk(mid, 'calm');
        await s._(smudge(s, p, line, 0, 1));
        line.away();
        await s._(brief(p, 'thinking', 1500));
        await s.walk(from, 'run');
      }
      g.do(async x => {
        x.dir = d;
        await sulk(x);
      });
      p.dir = -d;
      await s._(sulk(p));
    },
  },
  /* not a word to each other, so somebody has to pass it on */
  tellhim: {
    lead: () => true,
    only: 'rivals',
    needs: 3,
    mood: 0,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        t = s.world.together,
        third = s.pickOne(
          'who passes it on',
          t.others(p, true).filter(x => x !== q),
        ),
        [g] = s.invite(true, q),
        [h] = third ? s.invite(true, third) : [];
      if (!g || !h) return;
      const m = h.pet,
        gap = p.half + q.half + 2 * m.half + 2 * 12 * u,
        { x0, x1 } = s.ground,
        d = q.x < p.x ? -1 : 1,
        wide = Math.min(gap + p.half + q.half, x1 - x0),
        mid = clamp((p.x + q.x) / 2, x0 + wide / 2, x1 - wide / 2),
        a = mid - d * (wide / 2 - p.half),
        b = mid + d * (wide / 2 - q.half),
        c = (a + d * p.half + b - d * q.half) / 2;
      aside(s, mid - wide / 2, mid + wide / 2);
      const all = [
        g.do(async x => (await come(x, s, b), face(x, c), x.loop(x.idle()))),
        h.do(async x => (await come(x, s, c), face(x, a), x.loop(x.idle()))),
      ];
      await s.walk(a);
      p.dir = d;
      p.loop(p.idle());
      await s.all(all);
      const born = pair(p.pack.id, q.pack.id) === 'brick|nimbo',
        lines = born ? JOKES.leaks : JOKES.tell,
        say = [p.pack.id === 'nimbo' ? 1 : 0, p.pack.id === 'nimbo' ? 0 : 1];
      const looks = to => h.do(async x => (face(x, to), x.loop(x.idle())));
      s.says(p, lines[say[0]], 2400);
      await s.wait(1500);
      looks(b);
      await s.wait(1300);
      s.says(q, lines[say[1]], 2400);
      await s.wait(1500);
      looks(a);
      await s.wait(1300);
      /* he has had enough of this, and says something else */
      s.says(m, JOKES.peace, 2600);
      await s.wait(1500);
      looks(b);
      s.says(m, JOKES.peace, 2400);
      s.best?.([p, m, q]);
      p.loop(p.pick('scared'));
      g.do(x => x.loop(x.pick('scared')));
      await s.wait(2300);
      const off = g.do(async x => {
        x.dir = d;
        await sulk(x);
      });
      p.dir = -d;
      await s._(sulk(p));
      await s._(off);
      h.do(x => brief(x, 'tickle', 1500));
      await s.wait(1400);
    },
  },
  /* when he thinks nobody is looking */
  rub: {
    lead: () => true,
    only: 'rivals',
    first: (q, p) => p.world.together.tired(p, q),
    mood: 0,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        t = s.world.together,
        [g] = s.invite(true, q);
      if (!g) return;
      const over = !!t.feud(p, q),
        d = await pairUp(s, g, 40, { room: 30 });
      /* it has been there all the time, and he was standing on it */
      const mid = q.x,
        line = chalkLine(s, mid);
      await s._(
        g.do(async x => {
          x.dir = d;
          await x.walk(clamp(mid + d * (x.half + 30 * u), ...x.range()), 'calm');
          x.dir = d;
          x.loop(x.idle());
        }),
      );
      await s.wait(500);
      for (const k of [-d, d]) {
        p.dir = k; // is anybody looking?
        p.loop(p.pick('quiet'));
        await s.wait(750);
      }
      const creep = p.pack.moves.sneak ? { ...p.pack.moves.sneak, rate: 2 } : p.pack.moves.walk,
        sneaky = s.music('tiptoe', { loop: true, loud: 0.5 });
      await s._(p.stride(mid - d * 3 * u, creep));
      p.dir = d;
      await s._(smudge(s, p, line, 0, 0.55));
      sneaky.stop(true);
      await s._(g.do(async x => (face(x, p.x), x.loop(x.idle()), await x.wait(500))));
      p.loop(p.pick('scared'));
      await s.wait(900);
      s.says(p, JOKES.line[0], 1700);
      await s._(p.stride(mid - d * (p.half + 9 * u), p.pack.moves.walk));
      p.dir = d;
      p.loop(p.idle());
      await s.wait(700);
      /* he comes over, and does the rest of it himself */
      await s._(
        g.do(async x => {
          await x.walk(mid + d * 3 * u, 'calm');
          x.dir = -d;
          await smudge(s, x, line, 0.55, 1);
          line.away();
          await x.walk(mid + d * (x.half + 9 * u), 'calm');
          face(x, p.x);
          x.loop(x.idle());
        }, 14000),
      );
      s.says(q, JOKES.line[1], 1800);
      await s.wait(1500);
      if (over) t.settle(p, q);
      s.best?.([p, q]);
      hearts(s, p, 3);
      hearts(s, q, 3);
      g.do(x => brief(x, 'tap', 2400));
      await s._(brief(p, 'tap', 2400));
    },
  },
  /* three moves that nobody else knows */
  shake: {
    lead: () => true,
    only: 'friends',
    mood: 1,
    play: async (s, q) => {
      const p = s.pet,
        [g] = s.invite(true, q);
      if (!g) return;
      const d = await pairUp(s, g, 16);
      await s.wait(350);
      s.wait(500).then(() => s.best?.([p, q]));
      await shake(s, g, d);
      g.do(x => brief(x, 'done', 2000));
      await s._(brief(p, 'done', 2000));
      /* somebody has watched closely, and tries it */
      const m = s.guests.find(x => x !== g && x.here && s.crowd.has(x.pet) && !x.pet.roof);
      if (!m) return;
      await s._(
        m.do(async x => {
          for (let i = 0; i < 9; i++) {
            x.dir = -x.dir;
            await x.wait(90);
          }
          await brief(x, has(x, 'woozy') ? 'woozy' : 'failed', 1900);
        }),
      );
      face(p, m.pet.x);
      g.do(x => (face(x, m.pet.x), brief(x, 'tickle', 1500)));
      await s._(brief(p, 'tickle', 1500));
    },
  },
  /* One begins the sentence, the other one ends it */
  finish: {
    lead: () => true,
    only: 'friends',
    mood: 1,
    play: async (s, q) => {
      const p = s.pet,
        [g] = s.invite(true, q);
      if (!g) return;
      const d = await pairUp(s, g, 56);
      s.react('notice');
      await s.wait(400);
      for (const [a, b] of JOKES.story) {
        s.says(p, a, 2700);
        p.loop(p.pick(has(p, 'tale') ? 'tale' : 'quiet'));
        await s.wait(1200);
        s.says(q, b, 1900);
        if (b === JOKES.story[0][1]) s.best?.([p, q]);
        await s.wait(1900);
      }
      p.dir = -d; // to those who are listening
      g.do(x => ((x.dir = d), x.loop(x.idle())));
      p.loop(p.idle());
      s.says(p, JOKES.end, 1700);
      s.says(q, JOKES.end, 1700);
      await s.wait(900);
      s.react('laugh');
      g.do(x => brief(x, 'done', 2200));
      await s._(brief(p, 'done', 2200));
    },
  },
  /* You sent his friend home, and he keeps half of it for him. q would like it very much */
  keep: {
    lead: () => true,
    mood: 0,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        [g] = s.invite(true, q);
      if (!g) return;
      const d = await pairUp(s, g, 66, { room: 4 }),
        food = snackOf(p),
        [mine, his] = d > 0 ? [half(food, false), half(food, true)] : [half(food, true), half(food, false)],
        all = over(PLATE, food, 2),
        kept = over(PLATE, his, 2);
      g.do(x => (face(x, p.x), x.loop(x.pick('quiet'))));
      const it = await s._(fetches(s, p, all, -d));
      await s.walk(p.x + d * Math.max(0, (q.x - p.x) * d - q.half - 26 * u - it.far()), 'carry');
      const plate = await s._(it.down()),
        at = plate.where();
      await s.wait(300);
      /* his half comes off it, towards him */
      plate.away(0);
      const rest = s.prop(kept, at, s.ground.y, '', { of: p }),
        own = s.prop(mine, at - d * 4 * u, s.ground.y - 2 * u, '', { of: p }),
        to = at - d * (PLATE.w / 2 + mine.w / 2 + 2) * u;
      s.sound('crack', { x: at, loud: 0.5 });
      await s.walk(to - d * p.apart('gift'), 'calm');
      p.dir = d;
      await s.carry(320, t => own.at(lerp(at - d * 4 * u, to, t), s.ground.y - 2 * u * (1 - t) - 9 * u * hill(t)));
      await s._(bite(s, p, { picture: mine, x: to, prop: own }));
      p.dir = d;
      p.loop(p.pick('quiet'));
      /* somebody has seen that there is one left */
      await s._(
        g.do(async x => {
          await x.walk(at + d * (x.half + (PLATE.w / 2 + 2) * u), 'sneak');
          face(x, at);
          await brief(x, has(x, 'hungry') ? 'hungry' : 'thinking', 1800);
          x.loop(x.pick('quiet'));
        }),
      );
      s.says(p, 'That half is not for you.', 2200);
      s.best?.([p, q], rest);
      await s.wait(1700);
      await s._(
        g.do(async x => {
          x.dir = d;
          await x.walk(x.x + d * 34 * u);
          face(x, at);
          await sulk(x, 2000);
        }),
      );
      /* he waits beside it. Nobody comes, so it goes back where it is cool */
      p.loop(p.pick('asleep'));
      await s.wait(3200);
      await s._(brief(p, 'waking', 1500));
      const f = absent(p)[0];
      if (f) s.world.together.kept.set(p.id, { id: f.id, picture: his });
      const again = await s._(takes(s, p, rest, kept));
      await s._(takesAway(s, p, again, -d));
    },
  },
  /* his friend is back, and he is the first one there */
  door: {
    lead: () => true,
    only: 'friends',
    mood: 0,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        kept = s.world.together.kept.get(p.id),
        [g] = s.invite(true, q);
      if (!g) return;
      const run = p.pack.moves.run || p.pack.moves.walk,
        d = q.x < p.x ? -1 : 1;
      s.says(p, s.pickOne('hello', JOKES.back), 1900);
      g.do(x => (face(x, p.x), x.loop(x.pick('party'))));
      await s._(p.stride(clamp(q.x - d * (q.half + p.half) * 1.05, ...p.range()), { ...run, rate: (run.rate || 1) * 1.7 }));
      s.sound('thump', { x: p.x, loud: 0.4 });
      face(p, q.x);
      s.best?.([p, q]);
      g.do(x => x.jump(x.ground, x.x, { high: 18 * u }));
      await s._(p.jump(p.ground, p.x, { high: 24 * u }));
      face(p, q.x);
      g.do(x => (face(x, p.x), brief(x, 'tap', 2400)));
      await s._(brief(p, 'tap', 2400));
      if (kept?.id !== q.id) return shake(s, g, Math.sign(q.x - p.x) || d);
      /* and there is still something on the plate */
      s.world.together.kept.delete(p.id);
      const side = q.x < p.x ? -1 : 1,
        it = await s._(fetches(s, p, over(PLATE, kept.picture, 2), -side));
      s.says(p, 'I kept you half.', 2200);
      await s.walk(q.x - side * (q.apart('gift') + it.far()), 'carry');
      const plate = await s._(it.down()),
        at = plate.where();
      plate.away(0);
      const bare = s.prop(PLATE, at, s.ground.y, '', { of: p }),
        prop = s.prop(kept.picture, at, s.ground.y - 2 * u, '', { of: q });
      await s._(g.do(x => (face(x, at), bite(s, x, { picture: kept.picture, x: at, prop })), 12000));
      hearts(s, q);
      const again = await s._(takes(s, p, bare, PLATE));
      await s._(takesAway(s, p, again, -side));
    },
  },
  /* This time he doesn't get past */
  standup: {
    lead: p => !!p.pack.sorry,
    needs: 3,
    /* somebody whose friend is here */
    first: (q, p) => p.world.together.others(p).some(x => x !== q && p.world.together.tie(q.id, x.id) === 'friends'),
    mood: 0,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        t = s.world.together,
        l = t.others(p, true).filter(x => x !== q),
        friend = l.sort((a, b) => t.mood(b, q) - t.mood(a, q))[0],
        [g] = s.invite(true, q),
        [h] = friend ? s.invite(true, friend) : [];
      if (!g || !h) return;
      const f = h.pet,
        [a, b] = p.range(),
        d = q.x - a < b - q.x ? 1 : -1, // he runs to the side with more room
        food = snackOf(q),
        start = clamp(q.x, a + q.half + (d < 0 ? 150 * u : 40 * u), Math.max(a, b - q.half - (d > 0 ? 150 * u : 40 * u)));
      aside(s, Math.min(start - d * 60 * u, start + d * 190 * u), Math.max(start - d * 60 * u, start + d * 190 * u));
      let down = null,
        robbed = false,
        got = null;
      const lunch = g.do(async x => {
        await come(x, s, start);
        const it = await fetches(s, x, food, -d);
        await x.walk(start - d * it.far(), 'carry');
        down = await it.down();
        await x.wait(500);
        await until(x, () => robbed, 9000);
        await brief(x, 'scared', 1500);
        x.loop(x.pick('scared'));
      }, 30000);
      h.do(async x => {
        await come(
          x,
          s,
          clamp(start + d * 170 * u, x.range()[0] + 2 * p.half + 14 * u, x.range()[1] - 2 * p.half - 14 * u),
          'walk',
        );
        x.dir = d;
        x.loop(x.idle());
      }, 12000);
      await s.walk(clamp(start + d * 74 * u, a, b));
      p.dir = -d;
      p.loop(p.pick('quiet'));
      await until(p, () => down || !g.here, 16000);
      if (!down) return;
      await s.wait(300);
      const loud = s.music('chase', { loop: true, loud: 0.6 });
      const loot = await s._(takes(s, p, down, food));
      robbed = true;
      const wall = h.do(async x => {
        face(x, p.x);
        x.loop(x.idle());
      });
      const stop = f.x - d * (f.half + p.half + 20 * u);
      loot.gone();
      p.dir = d;
      const run = carries(s, p, food, d);
      await s._(p.stride(stop, { ...p.pack.moves.carry, rate: 2 }));
      await s._(wall);
      loud.stop();
      s.sound('thump', { x: f.x });
      s.quake?.(0.3);
      p.loop(p.pack.moves.carry.id, { item: run.name, rate: 0.01, had: true, steady: true });
      h.do(async x => {
        s.says(x, 'Give it back.', 2000);
        await (has(x, 'stomp') ? brief(x, 'stomp', 2000) : sulk(x, 2000));
        x.loop(x.idle());
      });
      s.best?.([p, f]);
      await s.wait(2100);
      got = await s._(run.down());
      p.loop(p.pick('scared'));
      await s.wait(700);
      s.react('gotcha');
      /* past them, with nothing */
      const out = got.where();
      s.kept = null;
      await s._(p.jump(p.ground, clamp(f.x + d * (f.half + p.half + 14 * u), a, b), { high: f.high + 12 * u }));
      p.dir = d;
      p.loop(p.idle());
      await s._(lunch);
      await s._(
        g.do(async x => {
          await x.walk(out - d * x.apart('gift'), 'run');
          x.dir = d;
          await bite(s, x, { picture: food, x: out, prop: got });
          face(x, f.x);
          await brief(x, 'tap', 1800);
        }, 16000),
      );
      hearts(s, f, 4);
      h.do(x => (face(x, q.x), brief(x, 'tap', 2000)));
      t.bond(f, q, 1, { kind: 'help' });
      t.bond(p, q, -1, { kind: 'rob' });
      await s._(sulk(p));
    },
  },
};
