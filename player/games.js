/* Small games with you, right where they stand: rock, paper, scissors, catch the snack, and getting back what somebody has
   of yours. Each is a scene with a small sign that keeps the score. The pointer is all it takes: nothing is typed, and none
   takes longer than a minute. Whoever is interrupted, or picked up, stops playing, and so does a click somewhere else. */
import { el, ease, hill, lerp, now } from './util.js';
import { clamp, dayOf, one } from './rules.js';
import { lend, mouth } from './hands.js';
import { Scene } from './scene.js';
import { aside } from './pranks.js';

const INK = '#1d1420',
  art = (rows, inks) => ({
    w: rows[0].length,
    h: rows.length,
    px: [...rows.join('')].map(c => (c === '#' ? INK : inks[c] || null)),
  });
export const SIGNS = [
  art(
    [
      '...........',
      '....####...',
      '..##ggg##..',
      '.#gGGggg##.',
      '#gGgggggd#.',
      '#ggggggdd##',
      '#gggggggdd#',
      '#dggggdddd#',
      '.##ddddd##.',
      '...#####...',
      '...........',
    ],
    { g: '#8a90a0', G: '#b9bfcc', d: '#646a7a' },
  ),
  art(
    [
      '...........',
      '.#######...',
      '.#wwwww##..',
      '.#wlllw#w#.',
      '.#wwwww###.',
      '.#wlllllw#.',
      '.#wwwwwww#.',
      '.#wlllllw#.',
      '.#wwwwwww#.',
      '.#########.',
      '...........',
    ],
    { w: '#fffdf7', l: '#aab6cc' },
  ),
  art(
    [
      '.##.....##.',
      '#ss#...#ss#',
      '#sss#.#sss#',
      '.#sss#sss#.',
      '..#sssss#..',
      '...#sSs#...',
      '..###S###..',
      '.#rr###rr#.',
      '#r##r#r##r#',
      '#r##r#r##r#',
      '.#rr#.#rr#.',
    ],
    { s: '#c9d2e0', S: '#8b9bb0', r: '#e0453c' },
  ),
];
export const KEY = art(['.####........', '#yyyy########', '#y##yyyyyyyy#', '#y##yy###y#y#', '#yyyy#..#y#y#', '.####...####.'], {
  y: '#ffc93f',
});
const CHILLI = art(
  [
    '.........##..',
    '........#e#..',
    '......###e#..',
    '....##rrre#..',
    '..##rRrrrr#..',
    '.#rrrrrrrd#..',
    '#rrrrrrrd#...',
    '.##rrddd#....',
    '...####......',
  ],
  { r: '#f0503c', R: '#ff9a80', d: '#b9342a', e: '#3f9a3a' },
);
/* for whoever has a chilli for breakfast */
const SOCK = art(
  [
    '..######...',
    '..#rrrr#...',
    '..#wwww#...',
    '..#rrrr#...',
    '..#wwww#...',
    '..#wwww##..',
    '.#wwwwwwr#.',
    '#wwwwwwrr#.',
    '#wwwwwrr#..',
    '.#######...',
  ],
  { w: '#e9e2d2', r: '#6f8fd8' },
);
/* what is on the buttons that start them */
export const DIE = art(
  [
    '.########.',
    '#wwwwwwww#',
    '#wrrwwrrw#',
    '#wrrwwrrw#',
    '#wwwrrwww#',
    '#wwwrrwww#',
    '#wrrwwrrw#',
    '#wrrwwrrw#',
    '#wwwwwwww#',
    '.########.',
  ],
  { w: '#fffdf7', r: '#e0453c' },
);

/* The bubble a sign is shown in, over a head: n dots while you count, or one of SIGNS */
const BUBBLE = [19, 21];
export function bubble(what) {
  const [w, h] = BUBBLE,
    px = Array(w * h).fill(null),
    set = (x, y, c) => (px[y * w + x] = c);
  for (let y = 0; y < 18; y++)
    for (let x = 0; x < w; x++) {
      const edge = x === 0 || x === w - 1 || y === 0 || y === 17,
        corner = (x === 0 || x === w - 1) && (y === 0 || y === 17);
      if (!corner) set(x, y, edge ? INK : '#fffdf7');
    }
  [
    [8, '#fffdf7', 10],
    [9, '#fffdf7', 9],
  ].forEach(([, c]) => [8, 9, 10].forEach(x => set(x, 17, c)));
  for (const [x, y, c] of [
    [7, 18, INK],
    [8, 18, '#fffdf7'],
    [9, 18, '#fffdf7'],
    [10, 18, '#fffdf7'],
    [11, 18, INK],
    [8, 19, INK],
    [9, 19, '#fffdf7'],
    [10, 19, INK],
    [9, 20, INK],
  ])
    set(x, y, c);
  if (typeof what === 'number')
    for (let i = 0; i < what; i++) for (const [x, y] of [[0, 0], [1, 0], [0, 1], [1, 1]]) set(4 + i * 5 + x, 8 + y, INK); // prettier-ignore
  else what.px.forEach((c, i) => c && set(4 + (i % what.w), 3 + Math.floor(i / what.w), c));
  return { w, h, px };
}

/* ---- rock, paper, scissors: 0, 1 and 2, and each is beaten by the next one ---- */
export const beats = a => (a + 1) % 3;
/* 1: a wins against b, -1: b does, 0: the same */
export const won = (a, b) => (a === b ? 0 : a === beats(b) ? 1 : -1);
const most = l => [0, 1, 2].map(k => l.filter(x => x === k).length).reduce((a, n, k, all) => (n > all[a] ? k : a), 0);
/* What each of them does, `hand` in the `games` of a pack. You can find it out, and then you win. mine, yours: what was shown so far, also in
   the games before this one */
export const HABITS = {
  turns: mine => (mine.length ? (mine.at(-1) + 1) % 3 : 0), // one after the other
  copies: (mine, yours) => yours.at(-1) ?? 1, // what you had just now
  stays: (mine, yours) => (!mine.length ? 1 : won(mine.at(-1), yours.at(-1)) < 0 ? beats(mine.at(-1)) : mine.at(-1)), // until that loses
  late: (mine, yours) => (yours.length ? beats(yours.at(-1)) : 2), // what would have won the last time
  rock: (mine, yours, rnd) => (rnd() < 0.67 ? 0 : rnd() < 0.5 ? 1 : 2),
  counts: (mine, yours) => (yours.length ? beats(most(yours)) : 1), // what beats what you have most of the time
  changes: (mine, yours, rnd) => (mine.length ? (mine.at(-1) + (rnd() < 0.5 ? 1 : 2)) % 3 : 2), // never the same twice
};
/* a mascot somebody made has one of them too, always the same one */
const habitOf = pack => {
  const l = Object.keys(HABITS);
  return HABITS[pack.games?.hand] || HABITS[l[[...pack.id].reduce((n, c) => n + c.charCodeAt(0), 0) % l.length]];
};

/* ---- the sign and the buttons ---- */
const BUTTON = 48, // px
  GAP = 8;
/* A small dark sign at at(): { x, y }, the middle of its lower edge. set(text) changes what is on it; the × ends the game */
function board(s, g, at) {
  const e = el('div', 'pxm-extra pxm-score', s.world.layer),
    text = el('span', '', e),
    stop = el('button', '', e);
  e.setAttribute('role', 'status');
  stop.textContent = '×';
  stop.ariaLabel = s.world.t('game_stop');
  stop.onclick = () => g.stop();
  s.parts.add(e);
  let was = '';
  const put = () => {
    const { x, y } = at(),
      v = s.screen,
      wide = e.offsetWidth,
      left = clamp(x - wide / 2, v.x0 + 6, Math.max(v.x0 + 6, v.x1 - wide - 6));
    e.style.transform = `translate(${Math.round(left)}px,${Math.round(Math.max(v.y0 + 6, y - e.offsetHeight))}px)`;
    return e.isConnected;
  };
  s.tick(put);
  return {
    el: e,
    /* it has said it: gone before the mascot has the last word */
    off() {
      const last = e.animate?.({ opacity: [1, 0] }, 250);
      if (last) last.onfinish = () => e.remove();
      else e.remove();
    },
    set(line) {
      if (line === was) return;
      text.textContent = was = line;
      put();
    },
  };
}
const pic = ({ w, h, px }, k) => {
  const c = el('canvas', ''),
    g = c.getContext('2d');
  Object.assign(c, { width: w, height: h });
  c.style.width = `${w * k}px`;
  px.forEach((v, i) => {
    if (!v) return;
    g.fillStyle = v;
    g.fillRect(i % w, Math.floor(i / w), 1, 1);
  });
  return c;
};
/* one of its drawings, over in about so many seconds: a long one takes longer, or it would look like a film on fast forward */
const brief = (p, id, secs) => p.play(id, { rate: Math.min(1.6, Math.max(1, p.pack.total(id) / p.pack.fps(id) / secs)) });
const hop = (s, p, high = 5) => {
  if (s.still) return;
  p.root.animate?.(
    [0, high, 0].map((k, i) => ({ translate: `0 ${-k * s.u}px`, easing: i ? 'ease-in' : 'ease-out' })),
    { duration: 240 },
  );
};

/* ---- the games. They say whether you won, or null when it came to nothing ---- */
const WINS = 2, // rounds
  WAITS = 25000; // ms without an answer
async function rps(s, g) {
  const { pet: p, world: w, u } = s,
    t = w.t,
    wide = 3 * BUTTON + 2 * GAP,
    v = s.screen,
    room = p.half + 14 * u + wide,
    side = p.pack.turn !== 'dir' && p.x + room > v.x1 - 6 ? -1 : p.x + room > v.x1 - 6 ? -1 : 1,
    mid = () => clamp(p.x + side * (p.half + 14 * u + wide / 2), v.x0 + wide / 2 + 6, v.x1 - wide / 2 - 6),
    foot = () => p.y - Math.max(6, (p.high - BUTTON) / 2),
    far = room + 12 * u, // whoever stands there has a nose too
    around = side > 0 ? [p.x - p.half, p.x + far] : [p.x - far, p.x + p.half];
  g.kept = aside(s, ...around);
  p.dir = side;
  p.loop(p.pick('quiet'));
  p.looks = () => ({ x: mid(), y: p.y - p.high / 2 });
  const row = el('div', 'pxm-extra pxm-hand', w.layer);
  row.setAttribute('role', 'group');
  row.ariaLabel = t('game_rps');
  s.parts.add(row);
  let pick = null;
  const buttons = SIGNS.map((x, i) => {
    const b = el('button', '', row);
    b.append(pic(x, 3));
    b.ariaLabel = b.title = t(`game_sign${i}`);
    b.onclick = () => pick?.(i);
    return b;
  });
  s.tick(() => {
    row.style.transform = `translate(${Math.round(mid() - wide / 2)}px,${Math.round(foot() - BUTTON)}px)`;
    return row.isConnected;
  });
  const score = [0, 0],
    sign = board(s, g, () => ({ x: mid(), y: foot() - BUTTON - 10 })),
    tell = () => sign.set(t('game_score', { you: score[0], them: score[1], name: p.name })),
    k = 2 * u,
    shown = s.prop(bubble(0), 0, 0),
    { mine, yours } = (p.fists ||= { mine: [], yours: [] }),
    show = x => {
      shown.show(bubble(x).px);
      shown.el.style.opacity = 1;
    };
  const top = () => Math.max(v.y0 + 4, p.y - p.high - 4 * u - BUBBLE[1] * k);
  shown.el.style.width = `${BUBBLE[0] * k}px`;
  shown.el.style.opacity = 0;
  s.tick(() => {
    const y = top();
    shown.el.style.transform = `translate(${Math.round(p.x - (BUBBLE[0] * k) / 2)}px,${Math.round(y)}px)`;
    return true;
  });
  tell();
  s.say('Rock, paper or scissors?', 6000);
  s.voice(p);
  let cheated = false,
    same = 0; // so often in a row
  while (Math.max(...score) < WINS) {
    let late = 0;
    row.classList.add('pxm-on');
    const you = await s._(
      new Promise(ok => {
        pick = ok;
        late = setTimeout(() => ok(null), WAITS);
      }),
    );
    clearTimeout(late);
    pick = null;
    row.classList.remove('pxm-on');
    if (you === null) return null;
    p.hush();
    buttons.forEach((b, i) => b.classList.toggle('pxm-mine', i === you));
    await s.wait(200); // its words are gone before the sign comes
    /* whoever goes round and round with it for too long gets something else */
    let them = same > 1 ? Math.floor(Math.random() * 3) : habitOf(p.pack)(mine, yours, Math.random);
    for (const n of [1, 2, 3]) {
      show(n);
      hop(s, p);
      s.sound('tick', { loud: 0.8, pitch: 1 + n * 0.06 });
      await s.wait(330);
    }
    show(SIGNS[them]);
    s.sound('pop');
    await s.wait(750);
    /* somebody can't leave it at that, but only once, and never in the round that decides it */
    if (p.pack.games?.cheats && !cheated && won(you, them) > 0 && score[0] < WINS - 1) {
      cheated = true;
      await s.wait(350);
      p.dir = -side;
      s.sound('huh', { loud: 0.4 });
      await s.wait(500);
      them = beats(you);
      show(SIGNS[them]);
      s.sound('flap', { loud: 0.7 });
      await s.wait(250);
      p.dir = side;
      s.react('gotcha');
      s.says({ x: p.x, y: top() }, 'It was that all along.', 1700);
      s.voice(p);
      await s.wait(1700);
    }
    mine.push(them);
    yours.push(you);
    for (const l of [mine, yours]) l.splice(0, l.length - 12);
    const r = won(you, them);
    same = r ? 0 : same + 1;
    if (r) score[r > 0 ? 0 : 1]++;
    tell();
    buttons[you].dataset.is = r > 0 ? 'won' : r < 0 ? 'lost' : 'same';
    s.sound(r > 0 ? 'coin' : r < 0 ? 'lose' : 'twang', { loud: 0.5 });
    if (r < 0) hop(s, p, 9);
    await s.wait(1000);
    shown.el.style.opacity = 0;
    buttons.forEach(b => {
      b.classList.remove('pxm-mine');
      delete b.dataset.is;
    });
  }
  row.classList.add('pxm-over');
  return score[0] > score[1];
}

const LASTS = 20, // seconds
  GOAL = 12,
  FIELD = 620; // drawn pixels, where there is room
async function snacks(s, g) {
  const { pet: p, world: w, u } = s,
    P = p.pack,
    to = w.together.stage(p, FIELD * u);
  if (to.key !== p.key) await s.jump(to, clamp(p.x, ...p.range(to)));
  const v = s.screen,
    [l, r] = p.range(),
    [lo, hi] = [Math.max(l, v.x0 + p.half), Math.min(r, v.x1 - p.half)],
    wide = Math.min(hi - lo, FIELD * u),
    a = clamp(p.x - wide / 2, lo, hi - wide),
    b = a + wide,
    floor = p.y;
  g.kept = aside(s, a - p.half, b + p.half);
  s.eyes = () => p.x;
  const run = P.moves.run || P.moves.walk,
    pace = 190 * u, // px a second, whoever it is
    rate = clamp(pace / (run.speed * p.cell * P.fps(run.id)), 0.8, 3),
    dine = P.games?.eats || P.states.dine?.[0],
    [bx, by, at] = P.games?.bite || [...(P.mouth || [P.body.w * 0.4, P.body.h * 0.5]), 7],
    likes = P.foods.some(f => f.id === 'chilli'),
    bad = likes ? SOCK : w.packs.flatMap(q => (q.foods.some(f => f.id === 'chilli') ? [q.thing('chilli')] : []))[0] || CHILLI,
    foods = P.foods.filter(f => !f.reward).map(f => P.thing(f.id)),
    lip = () => ({ x: p.x + p.dir * bx * p.cell, y: p.y - by * p.cell }),
    drops = new Set(),
    sign = board(s, g, () => ({ x: (a + b) / 2, y: floor - p.high - 70 * u })),
    tell = left => sign.set(t('game_caught', { n: got, of: GOAL, time: `0:${String(Math.ceil(left)).padStart(2, '0')}` })),
    t = w.t;
  let got = 0,
    last = 0, // when the clock was looked at
    begun = 0,
    next = 0,
    where = p.x,
    busy = 0, // until then it has its mouth full
    hot = 0,
    n = 0;
  tell(LASTS);
  p.loop(p.pick('quiet'));
  s.say('You point, I run!', 1900);
  s.voice(p);
  await s.wait(2000);
  p.hush();
  s.sound('whistle', { loud: 0.5 });
  p.looks = () => {
    const d = [...drops].filter(d => !d.done).sort((x, y) => y.y - x.y)[0];
    return d ? { x: d.x, y: d.y } : { x: p.x + p.dir * 60 * u, y: v.y0 };
  };
  const drop = (clock, t) => {
    const nasty = n > 2 && Math.random() < 0.2,
      thing = nasty ? bad : one(foods),
      gap = lerp(1.05, 0.68, clock / LASTS),
      reach = pace * gap * 0.95,
      x = clamp(where + (Math.random() * 2 - 1) * reach, a, b);
    where = clamp(x, a, b);
    n++;
    next = t + gap * 1000;
    const h = thing.h * u,
      q = s.prop(thing, x, v.y0, 'pxm-falls');
    drops.add({ q, thing, nasty, x, y: v.y0 - h / 2, h, v: (floor - v.y0 + h) / lerp(2.9, 2.1, clock / LASTS), at: 0 });
  };
  const eaten = (d, t) => {
    s.sound(d.nasty ? 'slurp' : 'gulp', { loud: 0.8 });
    const inks = d.thing.px.filter(c => c && c !== INK && !/^#[0-3]/.test(c)),
      m = lip();
    for (let i = 0; i < 6; i++)
      s.bit(m.x, m.y, {
        color: one(inks) || '#fff',
        size: 2 * u,
        to: [
          [(Math.random() - 0.5) * 26 * u, -8 * u * Math.random()],
          [(Math.random() - 0.5) * 40 * u, 40 * u],
        ],
        ms: 520,
      });
    if (d.nasty) {
      got = Math.max(0, got - 1);
      hot = t + 1500;
      busy = hot;
      s.react('laugh');
    } else {
      got++;
      if (got === GOAL) s.sound('fanfare', { loud: 0.5 });
    }
  };
  await s._(
    new Promise(ok => {
      s.tick(t => {
        begun ||= t;
        const dt = Math.min(0.05, last ? (t - last) / 1000 : 0),
          clock = (t - begun) / 1000;
        last = t;
        if (p.air || p.held) return true;
        if (clock < LASTS - 2.4 && t >= next) drop(clock, t);
        /* ---- it runs to where you point ---- */
        const goal = clamp(w.look?.x ?? p.x, a, b),
          off = goal - p.x;
        if (t >= busy) {
          if (Math.abs(off) > 5 * u || (p.player.id === run.id && Math.abs(off) > u)) {
            const d = Math.sign(off);
            if (p.player.id !== run.id || p.dir !== d) {
              p.dir = d;
              p.loop(run.id, { rate });
            }
            p.x += d * Math.min(Math.abs(off), pace * dt);
          } else if (p.player.id === run.id || hot || p.player.id === dine) p.loop(p.pick('quiet'));
          hot = 0;
        } else if (hot && Math.random() < dt * 26) {
          const [x, y] = mouth(p);
          s.bit(x, y, {
            color: one(['#ff5a3c', '#ffb340', '#ffe08a']),
            size: 3 * u,
            to: [[p.dir * (14 + 26 * Math.random()) * u, -(4 + 14 * Math.random()) * u, 0]],
            ms: 480,
          });
        }
        /* ---- and they come down ---- */
        for (const d of drops) {
          if (d.eat) {
            const k = clamp((t - d.eat) / d.ms, 0, 1),
              m = lip();
            d.q.at(lerp(d.x, m.x, Math.sqrt(k)), lerp(d.y, m.y, k * k) + d.h / 2); // round the front of its face
            if (k < 1) continue;
            /* half of it, and the other half */
            d.q.el.style.clipPath = `inset(0 0 50% 0)`;
            if (!d.bit) {
              d.bit = t;
              eaten(d, t);
              if (d.nasty) p.loop(p.pick('scared'), { rate: 2 });
            } else if (t - d.bit > 90) {
              d.q.away(0);
              drops.delete(d);
            }
            continue;
          }
          if (d.done) {
            /* it bounces once, and slips down behind the edge */
            const k = (t - d.done) / 1000;
            if (k < 0.34) d.q.at(d.x + d.way * k * 40 * u, floor - hill(k / 0.34) * 9 * u);
            else if (k < 0.8) d.q.at(d.x + d.way * 0.34 * 40 * u, floor, d.h * ease((k - 0.34) / 0.46));
            else {
              d.q.away(0);
              drops.delete(d);
            }
            continue;
          }
          d.y += d.v * dt;
          d.q.at(d.x, d.y + d.h / 2);
          const soon = (floor - by * p.cell - d.y) / d.v;
          if (t >= busy && soon < 0.24 && soon > -0.08 && Math.abs(d.x - p.x) < p.half * 0.95) {
            const turned = d.x - p.x;
            if (Math.abs(turned) > p.half * 0.4) p.dir = Math.sign(turned);
            d.eat = t;
            d.ms = Math.max(90, soon * 1000);
            busy = t + d.ms + 190;
            if (dine) p.player.play(dine, { dir: p.dir, at: Math.max(0, at - 3), rate: 3 / P.fps(dine) / (d.ms / 1000) });
          } else if (d.y + d.h / 2 >= floor) {
            d.done = t;
            d.way = Math.random() < 0.5 ? -1 : 1;
            s.sound('step', { x: d.x, loud: 0.5 });
          }
        }
        tell(Math.max(0, LASTS - clock));
        if (clock < LASTS || drops.size) return true;
        ok();
        return false;
      });
    }),
  );
  s.sound('whistle', { loud: 0.5 });
  w.most(p, 'caught', got);
  return got >= GOAL;
}

const FAR = 240, // drawn pixels it keeps between you and the key
  LOUD = 560, // px a second: whoever is that quick is heard
  TRIES = 3,
  LONG = 50000; // ms, and then it has had enough
async function sneak(s, g) {
  const { pet: p, world: w, u } = s,
    P = p.pack,
    t = w.t,
    to = w.together.stage(p, 560 * u);
  if (to.key !== p.key) await s.jump(to, clamp(p.x, ...p.range(to)));
  const item = lend(P, 'your key', KEY),
    v = s.screen,
    sign = board(s, g, () => ({ x: p.x, y: p.y - p.high - 46 - 4 * u })),
    look = () => w.look || { x: p.x, y: p.y },
    till = now() + LONG,
    say = (text, ms) => s.says(p, text, ms),
    where = () => (look().x < p.x ? -1 : 1),
    /* your side of it, and it puts the key down there: so it has its back to both when it looks away */
    side = () => (P.turn === 'dir' ? 1 : where());
  let k = side(),
    key = null, // it lies there
    tries = TRIES,
    mine = false, // you have it
    free = false; // it looks away, so you can take it
  g.sign = sign;
  sign.set(t('game_has', { name: p.name }));
  g.kept = [];
  /* off with it, as far away from you as it gets */
  const flee = async () => {
    const [a, b] = p.range(),
      lo = Math.max(a, v.x0 + p.half),
      hi = Math.max(lo, Math.min(b, v.x1 - (P.turn === 'dir' ? p.laid(item) + 8 * u : p.half))),
      { x } = look(),
      spots = P.turn === 'dir' ? [x - FAR * u, hi] : [x - FAR * u, x + FAR * u].filter(q => q >= lo && q <= hi),
      far = [...spots].sort((m, n) => Math.abs(m - p.x) - Math.abs(n - p.x))[0] ?? (x - lo > hi - x ? lo : hi),
      at = clamp(far, lo, hi);
    p.item = item;
    p.loop(P.moves.carry.id, { item });
    await s.walk(at, 'carry');
    k = side();
    p.dir = k;
    p.item = null;
    await s._(p.player.play(p.pick('give'), { item, dir: k, rate: 2, had: true }));
    const x1 = p.x + k * p.laid(item);
    p.loop(p.pick('quiet'));
    key = { q: s.prop(KEY, x1, p.y, '', { of: p }), x: x1, y: p.y };
    s.sound('clink', { loud: 0.4 });
  };
  /* picks it up where it is; it has fallen out of your hand when you had it */
  const fetch = async () => {
    if (mine) {
      mine = false;
      const [a, b] = p.range(),
        far = p.apart(item, null),
        x0 = key.x,
        x1 = clamp(x0, Math.max(a, v.x0) + (P.turn === 'dir' ? far : 0), Math.min(b, v.x1)),
        y0 = Math.min(key.y, p.y);
      await s.carry(Math.max(160, Math.sqrt(Math.max(0, p.y - y0) / 1400) * 1000), q => {
        key.x = lerp(x0, x1, q);
        key.y = lerp(y0, p.y, q * q);
        key.q.at(key.x, key.y);
      });
      s.sound('clink', { loud: 0.6 });
    }
    const [a, b] = p.range(),
      far = p.apart(item, null);
    let d = P.turn === 'dir' ? 1 : Math.sign(key.x - p.x) || k;
    if (key.x - d * far < a - 4 || key.x - d * far > b + 4) d = -d;
    if (P.turn === 'dir') d = 1;
    await s.walk(key.x - d * far, 'run');
    p.dir = d;
    key.q.away(0);
    key = null;
    await s._(p.player.play(p.pick('take'), { item, dir: d, rate: 2 }));
  };
  const has = () => {
    mine = true;
    s.sound('keys', { loud: 0.8 });
    sign.set(t('game_got'));
    s.react('notice', { most: 1 });
  };
  /* the pointer, looked at all the time */
  const trail = [];
  let fast = false,
    guard = null; // where the pointer was when it began to look
  let seen = false;
  s.tick(() => {
    const q = look(),
      n = now();
    trail.push([n, q.x, q.y]);
    while (trail[0][0] < n - 140) trail.shift();
    const [t0, x0, y0] = trail[0];
    fast = n - t0 > 60 && Math.hypot(q.x - x0, q.y - y0) / ((n - t0) / 1000) > LOUD * Math.max(1, u / 1.5);
    if (guard && Math.hypot(q.x - guard.x, q.y - guard.y) > 5) seen = true;
    if (!key) return true;
    if (mine) {
      key.x = q.x + 14 + 4 * u;
      key.y = q.y + 18 + 4 * u;
      key.q.at(key.x, key.y);
      if (key.q.el.classList.contains('pxm-among')) key.q.el.classList.remove('pxm-among');
    } else if (free && Math.hypot(q.x - key.x, q.y - (key.y - 3 * u)) < 15 * u) has();
    return true;
  });
  const away = () => mine && Math.hypot(look().x - p.x, look().y - p.y) > FAR * 0.8 * u;
  p.item = item;
  p.loop(P.moves.carry.id, { item });
  say('Look what I have!', 1500);
  await s.wait(1500);
  await flee();
  while (now() < till) {
    /* ---- it looks away ---- */
    guard = null;
    free = true;
    const back = -where();
    p.dir = back;
    p.looks = () => ({ x: p.x + back * 300 * u, y: p.y - p.high });
    sign.set(mine ? t('game_got') : t('game_away', { name: p.name }));
    sign.el.classList.remove('pxm-watch');
    const long = 1000 + Math.random() * 1500;
    for (let n = 0; n < long && !(fast && n > 250); n += 40) {
      if (away()) return finish();
      await s._(new Promise(ok => setTimeout(ok, 40)));
    }
    /* ---- it has heard something ---- */
    say('?', 700);
    await s._(new Promise(ok => setTimeout(ok, 420)));
    if (away()) return finish();
    free = false;
    p.dir = where();
    p.looks = look;
    sign.set(t('game_looks', { name: p.name }));
    sign.el.classList.add('pxm-watch');
    seen = false;
    await s._(new Promise(ok => setTimeout(ok, 260)));
    guard = { ...look() };
    const stare = 900 + Math.random() * 1100;
    for (let n = 0; n < stare && !seen; n += 40) await s._(new Promise(ok => setTimeout(ok, 40)));
    if (!seen) continue;
    /* ---- and it saw you ---- */
    guard = null;
    tries--;
    sign.set(t(tries ? 'game_seen' : 'game_lost', { n: tries }));
    s.react('laugh');
    if (p.pack.states.shout) await s._(brief(p, p.pick('shout'), 1.5));
    else {
      s.voice(p, { as: P.sounds?.make?.angry ? 'angry' : undefined, loud: 0.9 });
      hop(s, p, 9);
      say('Saw you!', 1000);
      await s.wait(700);
    }
    p.looks = null;
    await fetch();
    if (!tries) break;
    await flee();
  }
  /* it keeps it: into its pocket with it */
  if (key) await fetch();
  p.dir = side();
  p.item = item;
  p.loop(P.moves.carry.id, { item });
  await s.wait(500);
  p.item = null;
  await s._(p.away());
  return false;

  /* you put it in your own pocket, down there */
  async function finish() {
    guard = null;
    free = false;
    sign.set(t('game_yours'));
    const { x, y, q } = key,
      down = w.bottom(x) + KEY.h * u;
    key = null;
    p.dir = where();
    p.looks = null;
    sign.el.classList.remove('pxm-watch');
    await s._(
      new Promise(ok => {
        const t0 = now();
        s.tick(t => {
          const at = y + 700 * ((t - t0) / 1000) ** 2;
          q.at(x, Math.min(at, down) - Math.max(0, at - (down - KEY.h * u)), Math.max(0, at - (down - KEY.h * u)));
          if (at < down) return true;
          q.away(0);
          ok();
          return false;
        });
      }),
    );
    s.sound('coin', { loud: 0.6 });
    return true;
  }
}

/* what there is, in the order it is shown. ok: can this one play it */
export const LIST = {
  rps: { play: rps, ok: () => true },
  catch: { play: snacks, ok: (p, w) => w.points },
  sneak: { play: sneak, ok: (p, w) => w.points && !!p.pack.hands && !!p.pack.states.take && !!p.pack.states.give },
};
/* for the buttons: the picture of each, w by h and its pixels. pack: whoever plays */
export const pictureOf = (id, pack) => (id === 'rps' ? SIGNS[2] : id === 'sneak' ? KEY : pack.thing(pack.foods[0].id));

const ASKS = 9000, // ms the question stays
  NEAR = 420; // px: only with the pointer about so near, or nobody is there to play with

export class Games {
  /* invites: may somebody ask you for one by itself, right now */
  constructor(world, invites = () => false) {
    this.world = world;
    this.invites = invites;
    this.now = null; // { id, pet, scene }
    this.ended = ''; // what ended the last one: won, lost, left, or why it was broken off
  }
  get on() {
    return this.now?.scene.open ? this.now : null;
  }
  has(p) {
    return this.on?.pet === p;
  }
  /* those this one can play */
  list(p) {
    return Object.keys(LIST).filter(id => LIST[id].ok(p, this.world));
  }
  /* False when it can't now */
  start(id, p) {
    const w = this.world,
      make = LIST[id];
    if (!make || !p || p.dead || p.held || w.still || w.mode() !== 'off' || !make.ok(p, w)) return false;
    this.stop('another game');
    p.hush();
    p.go(async () => {
      await p.down();
      p.cast = p;
      const s = (p.scene = new Scene(p)),
        g = (this.now = { id, pet: p, scene: s, stop: () => this.stop(), since: now(), typed: w.typed });
      this.ended = '';
      /* taken away by something else: what that is, it is busy with right after */
      s.risks.push(() => {
        if (!this.ended) queueMicrotask(() => (this.ended ||= `cut off by: ${p.busy || (p.dead ? 'it left' : 'an error')}`));
      });
      s.asked = true;
      s.name = id;
      p.root.classList.add('pxm-plays');
      s.risks.push(() => p.root.classList.remove('pxm-plays'));
      const good = await s._(make.play(s, g));
      p.looks = null;
      p.item = null;
      await s._(this.over(g, good));
      s.close();
      await p.settle();
    }, 'group');
    return true;
  }
  async over({ id, pet: p, scene: s, sign }, good) {
    const w = this.world;
    sign?.off();
    this.ended = good === null ? 'left' : good ? 'won' : 'lost';
    if (good === null) return void s.say('Another time, then.', 1800);
    w.count(p, 'played');
    if (good) {
      w.count(p, 'beaten');
      w.earn(p, 'game');
      s.sound('tada', { loud: 0.6 });
      const day = dayOf(new Date());
      if (w.save.purse.won !== day) {
        w.save.purse.won = day;
        w.news(p, w.t('game_prize', { what: w.snack(p) }), 'care');
      }
    } else s.sound('lose', { loud: 0.5 });
    /* it is a good loser, or not. What it has eaten is good news either way */
    const { glad, sad } = p.pack.games || {},
      happy = id === 'catch' || !good;
    if (id === 'catch') s.say(good ? 'That was tasty!' : 'A few got away.', 2200);
    else if (id === 'sneak') s.say(good ? 'Fine. Have it back.' : 'Mine now!', 2200);
    else s.say(good ? 'You win!' : 'I win!', 2200);
    s.react(good ? 'notice' : 'laugh');
    await brief(p, happy ? glad || p.pick('party') : sad || p.pick('tickle'), 2.6);
  }
  /* you have had enough of it, or something else to do */
  stop(why = 'its ×') {
    const g = this.on;
    if (!g) return;
    this.ended ||= why;
    this.now = null;
    const p = g.pet;
    p.go(async () => {
      await p.away();
      await p.back();
    });
  }
  /* a click somewhere else */
  press(e) {
    const g = this.on;
    if (!g || now() - g.since < 400) return;
    if (e.target.closest?.('.pxm-hand, .pxm-score') || g.pet.root.contains(e.target)) return;
    if (g.id === 'sneak' && this.world.layer.contains(e.target)) return;
    this.stop('a click elsewhere');
  }
  /* a few times a second */
  think() {
    const w = this.world,
      g = this.on;
    if (g) {
      const why =
        w.typed > g.typed
          ? 'typing'
          : w.mode() !== 'off'
            ? 'quiet hours'
            : w.still
              ? 'holding still'
              : w.state.waiting
                ? 'waiting'
                : '';
      if (why) this.stop(why);
      return;
    }
    if (!this.invites() || w.settings.surprises === 'never' || w.still || w.calm() || w.state.waiting || !w.pointer) return;
    if (!w.odds.due('game')) return;
    const near = w.pets.filter(
      p =>
        !p.busy &&
        !p.roof &&
        !p.bubble &&
        w.free(p) &&
        now() - w.touched < 4000 &&
        Math.hypot(w.look.x - p.x, w.look.y - p.y) < NEAR * Math.max(1, w.unit),
    );
    if (!near.length || w.pets.some(p => p.scene)) return;
    this.ask(one(near));
  }
  ask(p) {
    const w = this.world,
      id = one(this.list(p));
    w.odds.took('game');
    const answers = [
      [w.t('game_yes'), () => this.start(id, p)],
      [w.t('game_no'), () => {}],
    ];
    if (id === 'catch') p.say('I could eat. Help me catch something?', answers, ASKS);
    else if (id === 'sneak') p.say('I have your key. Come and get it!', answers, ASKS);
    else p.say('Rock, paper, scissors?', answers, ASKS);
    w.sounds.effect(p.pack.sounds?.make?.call ? 'call' : 'hm', { by: p, x: p.x, loud: 0.5 });
  }
}
