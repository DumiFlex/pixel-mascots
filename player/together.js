/* What they do with each other: scenes for everybody, running from something that rolls, and other people's things.
   Any number of mascots can take part; a pack only has states for it (scared, faint, revive, party, hero), nothing here
   knows who is who. */
import { clamp, dayOf, isChristmas, isWinter, one } from './rules.js';
import { BORN, FRIENDS, RIVALS, bestOf, bondOf, cooled, feudOf, happen, makeUp, newDay, pair, tried, tryAt } from './ties.js';
import { ease, el, hill, lerp, now, row } from './util.js';
import { middle, outside, showOf, wide, shows } from './order.js';
import { Scene } from './scene.js';
import { borrow, holds, lies, mouth } from './hands.js';
import { DOUBLES } from './doubles.js';
import { PRANKS, Ice, aside } from './pranks.js';
import { Onlooker, brave, temperOf } from './crowd.js';
import { WAKE } from './odds.js';
import { cheater, referee, sulks } from './referee.js';
import { PLAYS } from './plays.js';
import { PESKY } from './pesky.js';
import { MISCHIEF } from './mischief.js';
import { SEDAN } from './litter.js';
import { HOUSECALLS } from './neighbours.js';
import { COURT } from './court.js';
import { KINGS } from './kings.js';
import { DRAGON } from './court-dragon.js';
import { NESTS } from './squatter.js';
import { TIES, absent, friendNear } from './friends.js';
import { PAIRS } from './pairs.js';
import { GENTLE } from './gentleman.js';
import { BLIND } from './blind.js';
import { TWISTS } from './twists.js';
import { DROWSY } from './drowsy.js';
import { Room } from './room.js';

const COLOURS = ['#ff5f6d', '#ffd45e', '#5fd0c0', '#c39bff', '#7fd46a', '#6cc4ec'];
const rnd = (a, b) => a + Math.random() * (b - a);
/* a costume comes and goes in a cloud */
const poof = (s, p) => {
  if (!p.pack.costume) return;
  for (let i = 0; i < 12; i++)
    s.bit(p.x + rnd(-1, 1) * p.half, p.y - rnd(0.1, 1) * p.high, {
      color: one(['#ffffff', '#cfc8d4', '#a59fae']),
      size: rnd(4, 8) * s.u,
      to: [[rnd(-14, 14) * s.u, rnd(-16, -4) * s.u, 0]],
      ms: rnd(350, 650),
    });
};
/* what one of them is doing that nobody pulls it out of */
/* these are for everybody, and don't begin without somebody who is busy with something small */
const COURSE = 700; // drawn pixels, a race track on a usual screen
/* How fast each of them runs, for the same order at the finish on every screen, narrow or wide. l: { pace, fall, at }, in drawn
   pixels and seconds, at: its place in the cast. On friends' screens nobody comes in at nearly the same moment as somebody else,
   and whoever falls doesn't win: there would be a different winner here and there. late: seconds somebody who falls loses besides */
export function planRace(l, shared) {
  const out = l.map(x => ({ ...x, late: 0, time: COURSE / x.pace + x.fall }));
  if (!shared) return out;
  const order = [...out].sort((a, b) => a.time - b.time || a.at - b.at);
  if (order[0].fall && order[1]) order.splice(0, 2, order[1], order[0]);
  order.reduce((a, b) => {
    const time = Math.max(b.time, a.time * 1.06);
    if (b.fall) b.late = time - b.time;
    else b.pace = COURSE / time;
    b.time = time;
    return b;
  });
  return out;
}
const LINED_UP = 9000; // ms from hearing of a race with friends until everybody is at the line on every screen
const WHOLE = ['party', 'heroes', 'race'];
/* these are about what happened between two of them before, or need one who sleeps: not with friends */
const ALONE = ['wake', 'revenge', 'huff', 'rub', 'line', 'tellhim', 'keep', 'sorry', 'steal', 'court', 'kings', 'dragon'];
const BUSY = ['held', 'drop', 'thrown', 'secret', 'moment', 'group', 'danger', 'play'];

/* Somebody who takes part. It does what it is told, one thing after another, until it is let go. One you pick up or tap
   leaves, and nobody waits for it. */
export class Guest {
  constructor(pet, lead) {
    this.pet = pet;
    this.list = [];
    this.rest = null; // what it does while there is nothing to do
    pet.go(async () => {
      pet.cast = lead;
      while (!this.over) {
        const fn = this.list.shift();
        if (fn) {
          this.doing = true;
          await fn(pet);
          this.doing = false;
        } else {
          await pet.wait(60);
          await this.rest?.(pet);
        }
      }
      await this.onlooker?.over();
      await pet.back();
      await pet.settle();
    }, 'group');
    this.run = pet.run; // from here on, anything else it does means that it has left
  }
  get here() {
    return !this.pet.dead && this.run === this.pet.run;
  }
  /* resolves when it is done, has left, or takes too long */
  do(fn, most = 9000) {
    const t0 = now();
    let done = false;
    this.list.push(async p => {
      await fn(p);
      done = true;
    });
    return new Promise(ok => {
      const look = () => (done || !this.here || now() - t0 > most ? ok() : setTimeout(look, 50));
      look();
    });
  }
  /* The scene is over: it finishes what it is doing, but doesn't take long over it. cut: the scene was interrupted, and
     what it waits for will never come, so it stops at once */
  free(cut = false) {
    this.over = true;
    const stop = () => {
      const p = this.pet;
      if (!this.here || (!cut && !this.doing)) return;
      p.go(async () => {
        await p.back();
        await p.settle();
      });
    };
    if (cut) stop();
    else setTimeout(stop, 5000);
  }
}

/* ---- scenes for everybody. s is the stage of the one who starts it, l the others ---- */
export const GROUP = {
  party: async (s, l) => {
    const all = [s.pet, ...l.map(g => g.pet)];
    s.every(430, () => {
      const p = one(all);
      s.burst(p.x + rnd(-60, 60), p.y - p.high - rnd(10, 90), COLOURS, 14, 60, s.u * 2);
    });
    const kids = [-1, 1].map(k => {
      const at = k < 0 ? Math.min(...all.map(p => p.x - p.half)) : Math.max(...all.map(p => p.x + p.half));
      return s.little({ x: s.inside(at + k * 14 * s.u), watch: () => s.pet.x });
    });
    for (const k of kids) k.rise().then(() => k.alive && k.set('happy'));
    s.every(700, () => {
      const k = one(kids);
      if (k.alive && !k.moves.length) k.hop();
    });
    s.each(l, p => p.loop(p.pick('party')));
    s.set(s.pet.pick('party'));
    await s.wait(7500);
    for (const p of all) s.world.count(p, 'party');
  },
  heroes: async (s, l) => {
    const all = [s.pet, ...l.map(g => g.pet)].sort((a, b) => a.x - b.x),
      mid = s.pet.x;
    for (const p of all) p.dir = p.x > mid ? -1 : 1;
    s.shade(0.35);
    const each = all.map(async (p, i) => {
      await s.wait(i * 260);
      const g = l.find(q => q.pet === p);
      const show = async q => {
        poof(s, q);
        q.costume(q.pack.costume);
        /* a short drawing goes round until everybody has seen the costume */
        const long = Math.min(...q.pack.states.hero.map(id => q.pack.total(id) / q.pack.fps(id)));
        await q.act('hero', long < 1.6 ? { cycles: Math.ceil(2.6 / long) } : {});
        poof(s, q);
        q.costume();
      };
      await (g ? g.do(show, 12000) : s._(show(p)));
    });
    await s.all(each);
    s.shade(0);
    for (const p of all) s.world.count(p, 'heroes');
  },
  race: async (s, l) => {
    const p0 = s.pet,
      { x0, x1 } = s.ground,
      left = p0.x - x0 > x1 - p0.x,
      d = left ? -1 : 1,
      u = s.u,
      /* a lane each on a track that rises behind the ground: the tallest at the back, everybody a little further to the
         front than the one before */
      all = [p0, ...l.map(g => g.pet)].sort((a, b) => b.high - a.high),
      n = all.length,
      tall = s.ground.y - s.screen.y0,
      step = clamp(Math.min(tall * 0.26, tall - all[0].high * 1.3) / n, 0, 8 * u),
      runs = q => q.pack.moves.run || q.pack.moves.walk,
      /* its nose while it runs, that is what counts at both lines */
      nose = new Map(all.map(q => [q, ((q.dir = d), q.front(runs(q).id, 0))])),
      tail = Math.max(...all.map(q => q.half + nose.get(q))),
      from = (left ? x1 : x0) + d * tail,
      /* seen a little from the side: both lines lean by the same, so whoever runs further back shows behind the others */
      lean = i => d * (n - 1 - i) * step * 0.9,
      goal = (left ? x0 : x1) - d * Math.min((x1 - x0) * 0.3, 60 * u + step * n);
    const tell = (p, fn, most = 15000) => {
      const g = l.find(q => q.pet === p);
      return g ? g.do(fn, most) : s._(fn(p));
    };
    const deep = step * (n - 1) + 3 * u,
      track = s.box(x0, s.ground.y - deep, x1 - x0, deep, 'z-index:0;overflow:hidden').el.appendChild(el('div', 'pxm-track'));
    track.style.setProperty('--lane', step + 'px');
    for (const x of [from, goal]) {
      const e = track.appendChild(el('div', 'pxm-line'));
      e.style.transform = `skewX(${-d * 42}deg)`; // 0.9 to the side for 1 up
      e.style.left = x - x0 - 1.5 * u + 'px';
      e.style.width = 3 * u + 'px';
    }
    await s.all(
      all.map((p, i) =>
        tell(p, async q => {
          q.row = i + 1;
          q.over(700, t => (q.lane = -step * (n - 1 - i) * t));
          await q.walk(from + lean(i) - d * nose.get(q), 'run');
          q.dir = d;
          q.loop(q.idle());
        }),
      ),
    );
    /* Some of them have further to go to the line than others elsewhere. They wait there, so that it begins everywhere at once */
    if (s.shared?.at) await s.wait(clamp(s.shared.at + LINED_UP - now(), 0, LINED_UP));
    /* ice that lies about here isn't there on friends' screens */
    if (s.shared) for (const q of all) q.clumsy = false;
    let out = null; // with a red card
    /* it looks at them while they wait, and after whoever is in front when they run */
    const bird = referee(s, () => d * Math.max(...all.filter(q => q !== out).map(q => d * q.x)), all),
      cheat = cheater(all, s);
    if (bird) await bird.come(from + d * 34 * u, s.ground.y - all[0].high * 1.15 - 10 * u);
    for (const n of ['3', '2', '1']) {
      if (n === '1' && cheat) {
        /* somebody couldn't wait. Everybody has seen it */
        const start = q => from + lean(all.indexOf(q)) - d * nose.get(q);
        await tell(cheat, async q => {
          const m = runs(q);
          await q.stride(start(q) + d * 80 * u, { ...m, rate: (m.rate || 1) * 2 });
          if (bird) return q.loop(q.pick('quiet'));
          await q.wait(700);
          await q.act(q.has('shout') ? 'shout' : 'failed', { rate: 1.5 });
        });
        /* off to the side with a red card, back to the line with a yellow one */
        if (await bird?.foul(cheat, tell)) {
          out = cheat;
          tell(cheat, async q => {
            const was = q.lane;
            q.over(500, t => (q.lane = was * (1 - t)));
            await q.walk(clamp(from - d * q.half * 2, ...q.range()));
            q.dir = d;
            q.loop(sulks(q));
          });
        } else
          await tell(cheat, async q => {
            await q.stride(start(q), { ...q.pack.moves.walk, rate: 2 });
            q.dir = d;
            q.loop(q.idle());
          });
      }
      /* the referee counts them down. Without one it is a sign over the course */
      if (bird) s.says({ x: bird.x, y: bird.y - 12 * u }, n, 540);
      else
        s.bit((x0 + x1) / 2, s.ground.y - p0.high * 1.4, {
          text: n,
          color: '#ffd45e',
          size: 34,
          to: [
            [0, -8, 1],
            [0, -26, 0],
          ],
          ms: 700,
        });
      await s.wait(600);
    }
    let first = null,
      last = null,
      behind = 0;
    s.shotWhile(() => all.filter(q => q !== out && q.player.id === runs(q).id).length > all.length / 2);
    const falls =
      s.luck('slips') < 0.35
        ? s.pickOne(
            'who slips',
            all.filter(q => q !== out && q.has('slip')),
          )
        : null;
    const speed = q => runs(q).speed * q.pack.fps(runs(q).id) * (runs(q).rate || 1),
      field = all.filter(q => q !== out),
      plan = planRace(
        field.map(q => ({
          /* everybody has a chance, however short the legs: a little is what it is like, most of it is the day it has */
          pace: s.between(62, 82, 'pace', q) + clamp((speed(q) - 70) * 0.1, -5, 5),
          fall: q === falls ? q.pack.total('slip') / q.pack.fps('slip') / 1.7 : 0,
          at: s.shared ? s.shared.cast.indexOf(q.id) : 0,
        })),
        !!s.shared,
      ),
      /* With friends it is settled who wins, also where a busy computer gets behind with one of them. Whoever has left wins nothing */
      ahead = s.shared && field[plan.reduce((a, x, i) => (x.time < plan[a].time ? i : a), 0)],
      still = q => !!q && (q === p0 || !!l.find(g => g.pet === q)?.here);
    /* on a wide screen it is a long way */
    const most = 10000 + (Math.max(...plan.map(x => x.time)) * 1000 * Math.abs(goal - from)) / (COURSE * u);
    await s.all(
      all
        .filter(q => q !== out)
        .map(p =>
          tell(
            p,
            async q => {
              const m = runs(q),
                { pace: fast, late } = plan[field.indexOf(p)],
                pace = { ...m, through: true, rate: ((m.rate || 1) * fast) / speed(q) },
                end = goal + lean(all.indexOf(q)) - d * nose.get(q);
              if (q === falls) {
                const from = q.x,
                  began = now();
                await q.stride(lerp(from, end, rnd(0.35, 0.65)), pace);
                const ran = now() - began,
                  way = Math.abs(q.x - from),
                  fell = now();
                await q.act('slip', { rate: 1.7 });
                /* a fall costs as much of the race on a short course as on a long one, so the same one wins on every screen */
                const left = (Math.abs(end - q.x) * ran) / Math.max(1, way),
                  long = Math.abs(end - from) / (COURSE * u),
                  more = (now() - fell) * (long - 1) + late * long * 1000;
                pace.rate *= clamp(left / Math.max(1, left + more), 0.6, 2.2);
              }
              await q.stride(end, pace);
              const best = first || (still(ahead) ? ahead : q);
              if (!first && q === best) {
                s.burst(goal, q.y - q.high, COLOURS, 22, 80, s.u * 2);
                first = q;
              }
              /* who comes in later stops behind the others, not in them */
              if (last) behind += (last.half + q.half) * 0.85;
              last = q;
              const mine = clamp((left ? x0 : x1) - d * (best.half + behind), ...q.range());
              const was = q.lane;
              q.over(500, t => (q.lane = was * (1 - t))); // off the track
              await q.stride(mine, runs(q));
              q.dir = -d;
              q.loop(q === best ? q.pick('party') : q.idle());
            },
            most,
          ),
        ),
    );
    for (const q of all) q.clumsy = undefined;
    track.classList.add('pxm-gone');
    await s.all([s.wait(1300), bird?.leave()]);
    if (first) s.world.count(first, 'won');
  },
  snow: async (s, l) => {
    const all = [s.pet, ...l.map(g => g.pet)],
      tell = (p, fn) => {
        const g = l.find(q => q.pet === p);
        if (g) g.do(fn);
        else fn(p);
      };
    for (let i = 0; i < 9; i++) {
      const p = all[i % all.length],
        q = s.pickOne(
          'hit',
          all.filter(x => x !== p),
        ),
        d = Math.sign(q.x - p.x) || 1,
        a = [p.x + d * p.half * 0.7, p.y - p.high * 0.55],
        b = [q.x + rnd(-8, 8), q.y - q.pack.body.h * q.cell * rnd(0.4, 0.8)];
      tell(p, x => {
        x.dir = d;
        x.loop(x.pick('kick'));
      });
      await s.wait(260);
      s.bit(...a, {
        color: '#f3f6ff',
        size: 5 * s.u,
        ms: 460,
        to: Array.from({ length: 8 }, (_, k) => {
          const t = (k + 1) / 8;
          return [(b[0] - a[0]) * t, (b[1] - a[1]) * t - 60 * hill(t)];
        }),
      });
      await s.wait(460);
      s.burst(...b, ['#fff', '#dbe8f4'], 9, 36, 2 * s.u);
      s.shot([p, q]);
      s.wait(260).then(() => s.endShot());
      const x0 = q.x;
      tell(q, x => {
        x.dir = -d;
        x.loop(x.pick(i > 5 ? 'tickle' : 'scared'));
        x.over(160, t => {
          x.x = clamp(x0 + d * 5 * s.u * t, ...x.range());
        });
      });
      await s.wait(320);
    }
    s.each(l, p => p.loop(p.pick('tickle')));
    await s.play(s.pet.pick('tickle'));
  },
};

/* everything somebody has in mind with somebody else */
const SCENES = {
  ...DOUBLES,
  ...PRANKS,
  ...PLAYS,
  ...PESKY,
  ...MISCHIEF,
  ...HOUSECALLS,
  ...COURT,
  ...KINGS,
  ...DRAGON,
  ...NESTS,
  ...DROWSY,
  ...GENTLE,
  ...BLIND,
  ...SEDAN,
  ...TIES,
  ...PAIRS,
  /* at midnight on New Year's Eve, see newyear.js. Nobody can ask for it */
  newyear: {
    hidden: true,
    whole: true,
    several: true,
    mood: 1,
    longest: 130000,
    lead: p => !!p.world?.newyear?.near,
    play: (s, l) => s.world.newyear.show(s, l),
  },
};
/* who a scene of a custom mascot can be with; anything else is the id of a mascot */
const KIND = {
  anyone: () => true,
  everybody: () => true,
  'one-that-flies': p => !!p.pack.moves.fly,
  'one-that-hangs': p => !!p.pack.hang,
  'a-heavy-one': p => (p.pack.heavy || 0) > 0,
  'a-light-one': p => !p.pack.heavy,
};
/* the scenes that packs bring along, in the same shape as the ones in pranks.js: 'morel:trampoline' */
const brought = packs =>
  new Map(
    packs.flatMap(pack =>
      (pack.scenes || []).map(x => {
        const mine = p => p.pack.id === pack.id,
          fits = p => !mine(p) && (KIND[x.with]?.(p) ?? p.pack.id === x.with),
          theirs = x.starts === 'them',
          several = x.with === 'everybody';
        /* me is the one who brought the scene, whoever starts it */
        const may = (me, q) =>
          !me.world || ((!x.only || me.world.together.tie(me.id, q.id) === x.only) && (!x.if || pack.ok(x.if, me, q)));
        return [
          `${pack.id}:${x.id}`,
          {
            name: x.name,
            often: x.often,
            mood: x.mood ?? 0,
            several,
            lead: theirs ? fits : mine,
            with: (q, lead) => (theirs ? mine(q) && may(q, lead) : fits(q) && may(lead, q)),
            play: async (s, who) => {
              const them = several ? who : s.invite(true, who)[0];
              if (them) await (theirs ? x.play(s, them, s.pet) : x.play(s, undefined, them));
            },
          },
        ];
      }),
    ),
  );
/* what a scene does to how they get along, where it doesn't say so itself */
const MOODS = {
  party: 1,
  heroes: 1,
  snow: 1,
  campfire: 2,
  tower: 1,
  lullaby: 1,
  chase: -2,
  wake: -2,
  fish: -2,
  squatter: -1,
};
/* what they remember of it. Everything else that is nice is playing together, and what isn't is a trick */
const MEMORY = {
  ...Object.fromEntries(
    ['campfire', 'lullaby', 'bath', 'sit', 'yawn', 'morning', 'story', 'housecall', 'photo', 'nap'].map(id => [id, 'cosy']),
  ),
  ...Object.fromEntries(['band', 'listen', 'carol'].map(id => [id, 'music'])),
  ...Object.fromEntries(['ride', 'fountain', 'setfree', 'spell'].map(id => [id, 'help'])),
  share: 'share',
  ...Object.fromEntries(['sauna', 'siesta', 'cycle', 'contest'].map(id => [id, 'cosy'])),
  repairs: 'help',
  hotel: 'cosy',
  staff: 'cosy',
  bed: 'cosy',
  fish: 'rob',
  tongue: 'rob',
};
/* How often somebody has had enough when something like this is done to him. Whoever can say sorry for it gets into trouble
   more often: that is a story with an ending, and the others only wait until it is over */
const TEMPER = 0.1,
  TEMPER_SORRY = 0.35;
const LONGEST = 75000, // no scene goes on for longer, whatever happens in it
  NEAR = 380, // how far away somebody still notices, at normal size
  TRY = 0.4; // how often an easter egg takes another turn, where there is one for it
/* one of a list, the ones with more weight more often */
const pickBy = (l, weight, luck = Math.random()) => {
  let n = luck * l.reduce((sum, x) => sum + weight(x), 0);
  return l.find(x => (n -= weight(x)) < 0) ?? l[0];
};

export class Together {
  book = new Map(); // yellow cards, by mascot
  kept = new Map(); // what somebody keeps for a friend who isn't here, by mascot: { id, picture }
  constructor(world) {
    this.world = world;
    newDay(world.save, this.today);
    this.dangers = new Set();
    this.ice = new Ice(world);
    this.brought = brought(world.packs);
    this.score = new Map(); // who has been at the others lately, and how often
    this.spots = new WeakMap(); // where they were a moment ago
    this.shared = new Room(this);
  }
  /* a mascot moved in or out */
  know() {
    this.brought = brought(this.world.packs);
  }
  scene(id) {
    return SCENES[id] || this.brought.get(id);
  }
  /* what a scene is called, for those that a custom mascot brought */
  nameOf(id) {
    return this.brought.get(id)?.name;
  }
  /* who could join in. asked: you want it now, so whatever they do can wait */
  others(lead, asked = false) {
    const w = this.world,
      x = this.sharing(lead),
      l = x ? x.cast.map(id => w.pets.find(p => p.id === id)).filter(Boolean) : w.pets;
    return l.filter(
      p =>
        p !== lead &&
        this.inRoom(p) === this.inRoom(lead) &&
        !this.resting(p) &&
        !p.held &&
        !p.air &&
        !p.silent &&
        p.status === 'idle' &&
        w.standing(p).some(s => s.key === lead.key) &&
        (asked ? !['held', 'drop', 'thrown'].includes(p.busy) : !BUSY.includes(p.busy) && !p.asleep && p.key === lead.key),
    );
  }
  /* ---- with friends ---- */
  /* room: { ids, rests, host, seed, clock(), start(id, lead, cast) } while friends' mascots are here, ids in the same order on every
     screen. What they do between two scenes is in room.js. ids: those who are in it, one of them
     yours. rests: those of them who are let alone, since you or whoever they belong to is working or away.
     They play with each other, on every screen the same, so whoever begins something asks the room first */
  inRoom(p) {
    return !!this.room?.ids.includes(p.id);
  }
  resting(p) {
    return this.inRoom(p) && !!this.room.rests?.includes(p.id);
  }
  /* what this one is about to play, or plays, on every screen: { cast, luck } */
  sharing(p) {
    const x = p.shared;
    return x && (p.scene?.shared === x || now() < x.until) ? x : null;
  }
  /* Everybody has been told: cast begins this, the first of them leads. Somebody may be in the air or in your hand here, or up on
     a window, so they are called to the stage first. After six seconds it begins without whoever still isn't there, as long as
     anybody is. True when it has begun; a newer one takes its place */
  async perform(id, cast, luck) {
    const mine = (this.next = {}),
      at = now(); // everybody hears of it at nearly the same moment
    for (let i = 0; i < 50 && this.next === mine; i++) {
      const l = cast.map(id => this.world.pets.find(p => p.id === id)),
        [lead] = l;
      if (l.includes(undefined) || this.world.still || !(GROUP[id] || this.scene(id))) return false;
      const late = this.shared.now && now() - at > 6000,
        up = this.shared.now ? this.call(l) : 0;
      if (!lead.held && !lead.air && !lead.silent && up < (late ? 2 : 1)) {
        lead.shared = { cast, luck, at, until: now() + 15000 };
        const n = this.others(lead, true).length;
        if ((n === l.length - 1 || (late && n)) && this.ready(id, lead, true)) {
          this.begin(id, lead, true);
          return true;
        }
        lead.shared = null;
      }
      await new Promise(ok => setTimeout(ok, 200));
    }
    return false;
  }
  /* Whoever isn't on the stage comes there. What we wait for: 2 the first of them, 1 somebody else, 0 nobody */
  call(l) {
    const s = this.shared.stage(l[0]);
    if (!s) return 0;
    for (const p of l)
      if (p.key !== s.key && !p.held && !p.air && !p.silent && !((this.called.get(p) || 0) > now())) {
        this.called.set(p, now() + 4000);
        p.go(async () => {
          await this.shared.to(p, clamp(p.x, s.x0 + p.half, s.x1 - p.half), 'run');
          p.loop(p.idle());
        });
      }
    return l[0].key !== s.key ? 2 : +l.some(p => p.key !== s.key || p.air);
  }
  /* What could they all play now, for whoever's turn it is to think of something: [id, lead], or nothing. In a room more of it
     is for everybody than at home */
  propose() {
    const all = this.shared.pets().filter(p => !p.held && !p.air && !p.silent && p.status === 'idle'),
      leads = all.filter(p => p.id !== this.led).sort(() => Math.random() - 0.5);
    if (all.length < 2) return null;
    for (const lead of leads) {
      const l = [...this.wishes(lead), ...this.choices.map(id => [id, 2])].filter(
          ([id, k]) => k > 0 && !ALONE.includes(id) && !this.had.includes(id) && this.ready(id, lead, true),
        ),
        n = all.length,
        weigh = ([id, k]) =>
          WHOLE.includes(id) || this.scene(id)?.whole || this.scene(id)?.several ? 6 + n * 3 : Math.min(k, 9),
        got = l.length && pickBy(l, weigh);
      if (got) return [got[0], lead];
    }
    return null;
  }
  /* it has been played: not the same again for a while, nor always the same one who begins */
  remember(id, lead) {
    this.led = lead;
    this.had = [...this.had.filter(x => x !== id), id].slice(-8);
  }
  had = [];
  called = new WeakMap(); // who is on the way to the stage, and until when we wait before calling again
  /* the scenes that make sense right now */
  get choices() {
    const s = this.world.settings;
    return Object.keys(GROUP).filter(k => k !== 'snow' || (s.season && isWinter(new Date())));
  }
  /* every scene these mascots can play with each other, for buttons */
  scenes(ids = this.world.pets.map(p => p.id)) {
    return ids.length < 2
      ? []
      : [...this.choices, ...Object.keys(SCENES), ...this.brought.keys(), 'steal'].filter(
          id => GROUP[id] || (!SCENES[id]?.hidden && this.possible(id, ids)),
        );
  }
  /* what they are to each other: friends, rivals, or nothing yet */
  tie(a, b) {
    const n = bondOf(this.world.save, pair(a, b));
    return n >= FRIENDS ? 'friends' : n <= RIVALS ? 'rivals' : '';
  }
  /* ---- friends and rivals ---- */
  /* -12 to 12: 5 is a friend, -5 a rival */
  mood(p, q) {
    /* friends' mascots have no past here. Everywhere the same, since a scene may ask */
    if (this.inRoom(p) && this.inRoom(q)) return BORN[pair(p.pack.id, q.pack.id)] ?? 0;
    return bondOf(this.world.save, pair(p.id, q.id));
  }
  /* q comes from p's side of it: whoever had the idea, or is to blame, is p. kind: what they will remember, see ties.js */
  bond(p, q, n, { kind = n > 0 ? 'help' : 'trick', temper = false, small = false } = {}) {
    if (!n || p === q || p.friend || q.friend) return;
    const w = this.world,
      came = happen(w.save, pair(p.id, q.id), n, {
        kind: small ? '' : kind,
        who: p.id,
        today: this.today,
        here: w.pets.map(x => x.id),
        temper: temper && Math.random() < (p.pack.sorry ? TEMPER_SORRY : TEMPER),
        small,
        sorry: !!p.pack.sorry,
      });
    if (came === 'friends') for (const x of [p, q]) w.count(x, 'friend');
    w.store();
  }
  get today() {
    return dayOf(new Date());
  }
  /* they have fallen out: { by, day, tries, last }, or null */
  feud(p, q) {
    return feudOf(this.world.save, pair(p.id, q.id));
  }
  /* is it p who has to say sorry to q today? 1 to 3: which try */
  owes(p, q) {
    return p.pack.sorry ? tryAt(this.world.save, p.id, q.id, this.today) : 0;
  }
  /* and is that somebody here? */
  owing(p) {
    return this.others(p).some(q => this.owes(p, q));
  }
  /* one more try. true: that was good enough */
  sorry(p, q) {
    if (p.friend || q.friend) return false;
    const ok = tried(this.world.save, p.id, q.id, this.today);
    this.world.store();
    return ok;
  }
  /* have they had enough of not talking to each other? */
  tired(p, q) {
    const f = this.feud(p, q);
    return !!f && cooled(this.world.save, pair(p.id, q.id), this.today);
  }
  settle(p, q) {
    if (p.friend || q.friend) return;
    makeUp(this.world.save, pair(p.id, q.id), 'over', p.id, this.today);
    this.world.store();
  }
  best(p) {
    return bestOf(this.world.save, p.id);
  }
  /* what a scene did to those who were in it: how each of them gets along with the one who started it */
  after(id, lead, pets) {
    const n = this.scene(id)?.mood ?? MOODS[id] ?? 0;
    for (const q of pets) {
      this.bond(lead, q, n, { kind: MEMORY[id] || (n > 0 ? 'play' : 'trick'), temper: n < -1 });
      if (n < 0) this.tricked(lead);
    }
    for (const q of [lead, ...pets]) this.world.wishes?.saw(q, `scene:${id}`);
  }
  /* it has played a trick on somebody, and they won't forget */
  tricked(p) {
    this.score.set(p.id, (this.score.get(p.id) || 0) + 1);
    this.last = p.id;
  }
  /* who gets the cold water: whoever played the last trick, or the one who would have */
  culprit() {
    const l = this.world.pets,
      worst = p =>
        (this.score.get(p.id) ? 1000 + (p.id === this.last ? 1000 : 0) : 0) +
        (p.pack.pranks?.chase ? 100 : 0) +
        l.length -
        l.indexOf(p);
    return l.reduce((a, b) => (worst(b) > worst(a) ? b : a), l[0]);
  }
  /* they got their own back */
  even(q) {
    this.score.delete(q.id);
  }
  /* by itself, when it is time for one. False when there is nothing it can start. Whoever started the last one lets
     somebody else begin */
  any(lead) {
    if (newDay(this.world.save, this.today)) this.world.store();
    const { odds } = this.world,
      sorry = this.world.pets.find(
        p =>
          p.pack.sorry && (p === lead || (!p.busy && !p.asleep && !p.held && !p.air)) && this.ready('sorry', p) && this.owing(p),
      );
    /* what is still to be settled comes before everything else, whoever's turn it was */
    if (sorry) lead = sorry;
    const l = this.others(lead);
    if (!l.length || (odds.lead === lead.id && !sorry) || (this.inRoom(lead) && !this.room.host)) return false;
    const can = id => this.ready(id, lead),
      wish = this.wishes(lead).filter(([id, k]) => k > 0 && can(id));
    wish.push(['', 5], ...this.choices.filter(id => !WHOLE.includes(id) || can(id)).map(id => [id, 2]));
    const [id] = sorry
      ? ['sorry']
      : pickBy(
          odds.fresh('scene:', wish, x => x[0]),
          x => x[1],
        );
    if (id) this.play(id, lead);
    else this.world.meet();
    if (!this.world.pets.some(p => p.busy && (p === lead || (!id && l.includes(p))))) return false;
    odds.lead = lead.id;
    odds.took('scene', 'scene:' + id);
    return true;
  }
  /* what this one has in mind with the others, and how much */
  wishes(lead) {
    const l = this.others(lead),
      close = l.some(q => this.mood(lead, q) >= FRIENDS),
      sour = l.some(q => this.mood(lead, q) <= RIVALS),
      tired = l.some(q => this.tired(lead, q)),
      fed = l.some(q => q === this.culprit() && (this.score.get(q.id) || 0) >= 2);
    return [
      /* what it is like: the one who has something in mind mostly does that */
      ...Object.entries(lead.pack.pranks || {}).map(([id, k]) => [id, id === 'wake' ? 0 : k * 4]),
      ['revenge', fed ? 30 : 0],
      ['share', close ? 8 : 2],
      ['sit', close ? 6 : 0],
      ['huff', sour ? 4 : 0],
      ['rub', tired ? 60 : 0],
      ...['line', 'tellhim'].map(id => [id, sour ? 7 : 0]),
      ...['shake', 'finish'].map(id => [id, close ? 9 : 0]),
      ['keep', absent(lead).length ? 6 : 0],
      ['standup', lead.pack.sorry ? 3 : 0],
      ...Object.keys(PAIRS).map(id => [id, 16]),
      ...['hide', 'goal', 'copy', 'band', 'photo', 'yawn'].map(id => [id, 3]),
      ...['behind', 'shove'].map(id => [id, sour ? 6 : 2]),
      ['ice', 3],
      ['court', 8],
      ['kings', 12],
      ['dragon', 5],
      ['carol', isChristmas(new Date()) && this.world.settings.season ? 9 : 0],
      ...[...this.brought].map(([id, x]) => [id, x.lead(lead) ? x.often * 2 : 0]),
    ];
  }
  /* Somebody dozed off next to one who can't leave that alone. Not all the time: a nap has to be possible */
  rouse(lead) {
    if (!lead.pack.pranks?.wake || this.world.odds.t < (this.roused || 0) || !this.ready('wake', lead)) return false;
    this.roused = this.world.odds.t + WAKE.minutes * 60 * this.world.odds.busy;
    if (Math.random() < WAKE.chance) this.play('wake', lead);
    return lead.busy === 'group';
  }
  /* can this one happen now? With no lead: is there anybody who could start it? */
  ready(id, lead, asked = false) {
    if (id === 'steal') return this.world.family.length > 1;
    const make = this.scene(id);
    /* a scene for everybody doesn't begin while one of them is in the middle of something */
    if ((make?.whole || WHOLE.includes(id)) && !asked && this.world.pets.some(p => p.air || BUSY.includes(p.busy))) return false;
    if (!make) return !!GROUP[id] && !!lead && this.others(lead, asked).length > 0;
    const l = lead ? [lead] : this.world.pets;
    return l.some(p => !p.held && make.lead(p) && this.partners(id, p, asked).length > (make.few || 2) - 2);
  }
  /* do these mascots have what it takes for it? For a button, whatever they are doing now */
  possible(id, ids) {
    if (id === 'steal') return ids.length > 1;
    const make = this.scene(id);
    if (make.few) return this.world.pets.filter(p => ids.includes(p.id) && make.lead(p)).length >= make.few;
    const l = this.world.packs.filter(p => ids.includes(p.id)).map(pack => ({ pack }));
    return l.length >= (make.needs || 2) && l.some(p => make.lead(p) && l.some(q => q !== p && (!make.with || make.with(q, p))));
  }
  partners(id, lead, asked) {
    const make = this.scene(id),
      picked = make.pick?.(lead);
    if (picked) return picked.filter(p => !p.held && !p.air && p.status === 'idle');
    const l = (make.sleepers && !asked ? this.asleep(lead) : this.others(lead, asked)).filter(
      p =>
        (!make.with || make.with(p, lead)) &&
        (asked || !make.only || this.tie(lead.id, p.id) === make.only) &&
        (asked || !make.not || this.tie(lead.id, p.id) !== make.not),
    );
    if (l.length + 1 < (make.needs || 2) && this.others(lead, asked).length + 1 < make.needs) return [];
    const first = make.first && l.filter(p => make.first(p, lead));
    return first?.length ? first : l;
  }
  asleep(lead) {
    return this.world.pets.filter(p => p !== lead && p.asleep && !p.roof && !p.held && p.key === lead.key);
  }
  /* who: the one it is about, where a scene is for two */
  play(id, lead, asked = false, who = null) {
    if (lead && this.inRoom(lead)) {
      if ((!asked && !this.room.host) || this.resting(lead)) return;
      if (id !== 'steal' && this.ready(id, lead, asked)) this.room.start(id, lead, [lead, ...this.others(lead, asked)]);
      return;
    }
    this.begin(id, lead, asked, who);
  }
  /* here and now. In a room only `perform` may do that, also while they are in the middle of another one: or it would play on this
     screen alone */
  begin(id, lead, asked = false, who = null) {
    if (id === 'steal') return this.steal(lead, asked);
    if (this.scene(id)) return lead ? this.dare(id, lead, asked, who) : this.prank(id, null, asked, who);
    if (!GROUP[id] || this.world.still || !lead) return;
    lead.go(async () => {
      await lead.down();
      lead.cast = lead;
      const s = (lead.scene = new Scene(lead));
      s.asked = asked;
      s.name = id;
      const l = WHOLE.includes(id) ? await this.everybody(s) : s.invite(asked);
      if (!l.length) return;
      await s.gather(l);
      await s._(Promise.race([GROUP[id](s, l), s.wait(LONGEST)]));
      this.after(
        id,
        lead,
        l.map(g => g.pet),
      );
      lead.scene.close();
      await lead.settle();
    }, 'group');
  }
  /* for a button beside this one: it starts what it can, and somebody else what it can't */
  start(id, lead) {
    this.play(id, GROUP[id] || (this.scene(id) && this.ready(id, lead, true)) ? lead : null, true);
  }
  /* one of the scenes in pranks.js: somebody has something in mind with somebody else */
  prank(id, lead, asked = false, who = null) {
    lead ||= one(this.world.pets.filter(p => this.ready(id, p, asked)));
    if (lead && !this.inRoom(lead)) this.dare(id, lead, asked, who);
  }
  dare(id, lead, asked, who) {
    if (this.world.still || !this.ready(id, lead, asked)) return;
    lead.go(async () => {
      await lead.down();
      lead.cast = lead;
      await this.act(id, (lead.scene = new Scene(lead)), asked, who);
      lead.scene?.close();
      await lead.settle();
    }, 'group');
  }
  async act(id, s, asked, wanted) {
    const make = this.scene(id);
    s.asked = asked;
    s.name = id;
    if (make.whole) {
      asked = true;
      await this.land(s);
    }
    const l = this.partners(id, s.pet, asked);
    if (!l.length) return;
    /* friends for the nice ones, rivals for the others */
    const n = make.mood ?? MOODS[id] ?? 0,
      who = make.several
        ? s.invite(asked)
        : l.includes(wanted)
          ? wanted
          : pickBy(l, q => Math.max(1, 6 + Math.sign(n) * this.mood(s.pet, q)), s.luck('partner'));
    await s._(Promise.race([make.play(s, who), s.wait(make.longest ?? LONGEST)]));
    this.after(id, s.pet, make.several ? who.map(g => g.pet).filter(q => !make.with || make.with(q, s.pet)) : [who]);
  }
  /* Everybody is in it: whoever sleeps, stands somewhere else or is busy with something is called over, and who is in the
     air lands first, or is put down. Not for longer than three seconds */
  async land(s) {
    this.hush = s;
    const up = p => p !== s.pet && (p.air || ['held', 'drop', 'thrown'].includes(p.busy));
    for (let i = 0; i < 30 && this.world.pets.some(up); i++) await s.wait(100);
  }
  async everybody(s) {
    await this.land(s);
    return s.invite(true);
  }
  guests(lead, asked, only) {
    return this.others(lead, asked)
      .filter(p => !only || p === only)
      .map(p => new Guest(p, lead));
  }
  /* where they are, or the nearest edge with room for everybody when that is too short */
  stage(lead, wide) {
    const here = lead.ground,
      size = s => s.x1 - s.x0;
    if (size(here) >= wide * 0.9) return here;
    const l = this.world.reach(lead).filter(s => !s.hang && !s.high && size(s) > size(here));
    const near = l.filter(s => size(s) >= wide * 0.9).sort((a, b) => Math.abs(a.y - here.y) - Math.abs(b.y - here.y));
    return near[0] || l.sort((a, b) => size(b) - size(a))[0] || here;
  }
  /* side by side around the middle of where they are, in the order they stand in. free: room to keep at the lead's right.
     edge: room to keep beside all of them, on the left when it is negative. Those who fill most of the place take the middle of it when
     the scene is `central`, or the outermost would stand half outside while there is room on the other side */
  async gather(stage, guests, free = 0, edge = 0) {
    const lead = stage.pet,
      all = [lead, ...guests.map(g => g.pet)].sort((a, b) => a.x - b.x),
      wide = all.reduce((n, p) => n + p.half * 2.7, free + Math.abs(edge)),
      s = this.stage(lead, wide),
      full = stage.central && wide > (s.x1 - s.x0) * 0.55,
      rim = full ? 14 * this.world.unit : 0, // for the tails of the outermost
      k = Math.min(1, (s.x1 - s.x0 - rim * 2) / wide);
    let x = full ? (s.x0 + s.x1 - wide * k) / 2 : clamp(lead.x - (wide * k) / 2, s.x0, Math.max(s.x0, s.x1 - wide * k));
    if (edge < 0) x -= edge * k;
    const spots = new Map();
    for (const p of all) {
      spots.set(p, x + p.half * 1.35 * k);
      x += (p.half * 2.7 + (p === lead ? free : 0)) * k;
    }
    const mid = (s.x0 + s.x1) / 2,
      go = async p => {
        const to = spots.get(p);
        /* called over: it looks up first, and nobody sets off with the others */
        if (p !== lead) {
          p.looks = () => (stage.open ? { x: lead.x, y: lead.y - lead.high * 0.5 } : null);
          await p.wait(60 + Math.random() * (160 + 420 * temperOf(p).wakes));
          p.looks = null;
        }
        if (p.key !== s.key) await p.jump(s, to);
        else await p.walk(to, 'run');
        p.dir = p === lead ? (to > mid ? -1 : 1) : to > spots.get(lead) ? -1 : 1;
        p.loop(p.idle());
      };
    await stage.all([go(lead), ...guests.map(g => g.do(go))]);
  }

  /* ---- an easter egg has a crowd ---- */
  /* Whoever is near and has nothing to do turns round, watches, and has an opinion. `crowd` in the pack of the one on
     stage says what it is about: { ghost: 'scared', joke: 'laugh', disco: 'dance' } */
  onStage(p, stage) {
    const w = this.world;
    if (w.still) return;
    this.others(p)
      .filter(q => Math.abs(q.x - p.x) < NEAR * w.unit + p.half + q.half)
      .forEach(q => {
        const { wakes, nosy } = temperOf(q);
        setTimeout(
          () => {
            if (!stage.open) return;
            if (Math.abs(q.x - p.x) < this.beside(q, p) - 4 || Math.random() < 0.3 + nosy * 0.7) return this.watch(q, p, stage);
            /* the others look up for a moment, and that was it */
            if (q.busy) return;
            const till = now() + 1500 + Math.random() * 3000,
              looks = () => (stage.open && now() < till ? { x: p.x, y: p.y - p.high * 0.5 } : null);
            q.looks = looks;
          },
          300 + Math.random() * (700 + wakes * 1600),
        );
      });
  }
  /* somebody has come back: his closest friend is the first one there. False when he has none here */
  welcome(p) {
    const w = this.world,
      q = !w.still && w.settings.wander !== 'none' && friendNear(p, x => !x.busy && !x.asleep && x.status === 'idle');
    if (!q || p.busy || !this.ready('door', q)) return false;
    this.play('door', q, false, p);
    return true;
  }
  /* somebody is being shaken: whoever is near looks up, and is worried or finds it very funny */
  gape(p) {
    const w = this.world;
    if (w.still) return;
    for (const q of w.pets) {
      if (q === p || q.busy || q.asleep || q.held || q.air || q.silent || q.roof || q.status !== 'idle') continue;
      if (Math.abs(q.x - p.x) > NEAR * w.unit + p.half + q.half) continue;
      q.go(async () => {
        q.loop(q.pick('quiet'));
        q.looks = () => ({ x: p.x, y: p.y - p.high * 0.5 });
        await q.wait(200 + Math.random() * (300 + 700 * temperOf(q).wakes));
        q.dir = p.x < q.x ? -1 : 1;
        await q.wait(200 + Math.random() * 400);
        await q.act(this.mood(q, p) <= RIVALS || Math.random() < 0.4 ? 'tickle' : 'scared');
      }, 'watch');
    }
  }
  /* is a scene going on where it is? */
  show(q) {
    return shows(this.world.pets).find(s => s.pet.key === q.key && !s.pet.gone);
  }
  /* Where it goes to be out of the middle of a scene it has no part in. Nothing when it is in nobody's way */
  inMiddle(q) {
    const s = this.show(q);
    if (!s || s.passes || showOf(q)) return undefined;
    const pets = this.world.pets,
      [x0, x1] = q.range(),
      [a, b] = middle(s, pets),
      out = outside(q, [a, b], [x0, x1]);
    if (out === undefined) return undefined;
    /* beside whoever has gone there before it */
    const d = out < (a + b) / 2 ? -1 : 1,
      free = x =>
        pets.every(
          o =>
            o === q ||
            o.gone ||
            o.key !== q.key ||
            (showOf(o) && o !== s.apart) ||
            Math.abs(o.bound - x) > (o.half + q.half) * 0.9,
        );
    for (let x = out; x >= x0 && x <= x1; x += d * 8 * this.world.unit) if (free(x)) return x;
    return out;
  }
  /* How long q bears it to stand in the way before it goes to x, in ms. Whoever would have to walk past others to get there stays
     where it is for a while: most of the time it is over by then, or has moved on */
  patience(q, x) {
    const [a, b] = [q.x, x].sort((m, n) => m - n),
      past =
        b - a > q.half * 4 &&
        this.world.pets.some(o => o !== q && !o.gone && o.key === q.key && !showOf(o) && o.x > a && o.x < b);
    return past ? 5000 : this.passing(q) ? 2000 : 0;
  }
  /* is somebody of the scene it stands in the way of on the move just now, walking or being carried along? */
  passing(q) {
    const s = this.show(q),
      t = now();
    let any = false;
    for (const p of s ? this.world.pets.filter(p => showOf(p) === s) : []) {
      const was = this.spots.get(p);
      if (!was || t - was.t > 400) this.spots.set(p, { x: p.x, t, moves: true });
      else if (t - was.t > 90) this.spots.set(p, { x: p.x, t, moves: Math.abs(p.x - was.x) > 2 * this.world.unit });
      any ||= !!p.way || this.spots.get(p).moves;
    }
    return any;
  }
  /* how far from p it has to stand so as not to be in its drawing */
  beside(q, p) {
    return (p.pack.W / 2) * p.cell * 0.9 + q.half;
  }
  /* where q watches p from: next to the drawing and not in front of it, and not where somebody else watches already */
  seat(q, p) {
    const room = this.beside(q, p),
      [a, b] = q.range(),
      side = q.x < p.x ? -1 : 1,
      free = x =>
        this.world.pets.every(
          o =>
            o === q ||
            o === p ||
            o.gone ||
            o.key !== q.key ||
            Math.abs(o.bound - x) > (showOf(o) ? wide(o) + q.half : (o.half + q.half) * 0.85),
        );
    if (Math.abs(q.x - p.x) >= room - 4 && free(q.x)) return q.x;
    const l = [side, -side].flatMap(k => Array.from({ length: 12 }, (_, i) => p.x + k * (room + i * 24 * this.world.unit)));
    return l.filter(x => x >= a && x <= b).find(free) ?? q.x;
  }
  /* Something goes on where it is, and nobody has told it what to do meanwhile: it watches as long as it likes. False when it
     has seen enough, or for an easter egg, which has a crowd of its own (onStage) */
  attend(q) {
    const s = this.show(q);
    if (!s || s.pet.busy !== 'group' || s.missed?.has(q) || this.hush?.open || this.world.still || this.world.calm())
      return false;
    const o = new Onlooker(q, s);
    q.go(async () => {
      await o.notice(this.inMiddle(q) !== undefined);
      const till = now() + 1000 * (8 + 22 * o.temper.nosy) * (0.7 + Math.random() * 0.6);
      while (s.open && now() < till) {
        await q.wait(100);
        await o.live();
      }
      (s.missed ||= new Set()).add(q);
      await o.over();
      await q.back();
    }, 'watch');
    return true;
  }
  watch(q, p, stage) {
    if (!stage.open || !this.others(p).includes(q)) return;
    const like = p.pack.crowd?.[stage.secret?.id],
      mood = this.mood(q, p),
      o = new Onlooker(q, stage, { eyes: () => (p.gone ? q.x : p.x), like });
    q.go(async () => {
      const inside = Math.abs(q.x - p.x) < this.beside(q, p) - 4;
      await o.notice(inside);
      if (inside) {
        const to = this.seat(q, p);
        if (Math.abs(to - q.x) > 4) await o.walk(to);
      } else o.stand();
      const mine = q.reaction('secret', p, stage.secret?.id);
      if (mine) {
        q.looks = null;
        await q.respond(mine, p);
        o.look();
      }
      /* until it is over, or it has seen enough */
      const till = now() + 1000 * (6 + 16 * o.temper.nosy) * (0.7 + Math.random() * 0.6);
      let next = now() + 1500 + Math.random() * 1500;
      while (stage.open && now() < till) {
        await q.wait(100);
        await o.live();
        if (now() < next || like === 'dance') continue;
        next = now() + 3500 + Math.random() * 3000;
        if (!o.minds || !stage.open) continue;
        await q.act(like === 'laugh' ? 'tickle' : like === 'scared' ? 'scared' : 'meet');
        o.stand();
      }
      const all = !stage.open; // did it see how it ended?
      await o.over();
      if (!all) return q.back();
      if (!p.gone && Math.abs(p.x - q.x) > 8) q.dir = p.x < q.x ? -1 : 1;
      if (!p.gone && mood <= RIVALS) await q.act(q.pack.states.snubbed ? 'snubbed' : 'failed');
      else if (o.minds)
        await q.act(
          like === 'scared' ? one(['scared', 'waking']) : like === 'laugh' ? 'tickle' : one(['done', 'tickle', 'thanks']),
        );
      if (mood > RIVALS && Math.random() < 0.3) this.bond(q, p, 1, { small: true });
      /* and then it shows how it would have done it */
      const own = q.pack.copies?.[`${p.pack.id}:${stage.secret?.id}`];
      if (own && Math.random() < TRY) await q.play(own);
      await q.back();
    }, 'watch');
  }
  /* ---- somebody walks into it, from twists.js ----
     Every turn this easter egg could take right now: which twist, who does it, how likely */
  turns(p, egg, asked = false) {
    if (egg.on || egg.byHand || this.world.still || p.roof) return [];
    const drawn = egg.like || !egg.play || typeof egg.play === 'string',
      l = this.others(p, asked);
    /* a mascot somebody made can bring endings of its own */
    const own = egg.stolen
      ? l
          .filter(q => KIND[egg.stolen.by]?.(q) ?? q.pack.id === egg.stolen.by)
          .map(q => ({ id: 'own', egg, by: q, often: egg.stolen.often }))
      : [];
    return own.concat(
      Object.entries(TWISTS).flatMap(([id, t]) =>
        (t.for ? t.for.includes(`${p.pack.id}:${egg.id}`) : drawn)
          ? l.filter(q => !t.by || t.by(q)).map(q => ({ id, egg, by: q, often: t.for ? 1 : 0.1 }))
          : [],
      ),
    );
  }
  /* is somebody's easter egg on right now, close by? One show at a time, unless you ask for more */
  showing(p) {
    return this.world.pets.some(
      q =>
        q !== p && q.busy === 'secret' && q.key === p.key && Math.abs(q.x - p.x) < NEAR * 1.5 * this.world.unit + p.half + q.half,
    );
  }
  /* time for somebody to steal the show again? In one of these easter eggs, and not the same thief as last time */
  turn(p, eggs) {
    const { odds } = this.world;
    if (!odds.due('steal')) return null;
    const l = eggs.flatMap(egg => this.turns(p, egg)),
      others = l.filter(x => x.by.id !== this.thief),
      x = this.whose(p, others.length ? others : l);
    if (!x) return null;
    this.thief = x.by.id;
    odds.took('steal');
    return x;
  }
  /* you asked for this easter egg: does it take another turn this time? */
  chance(p, egg) {
    const l = this.turns(p, egg);
    return l.length && Math.random() <= TRY * Math.max(...l.map(x => x.often)) ? this.whose(p, l) : null;
  }
  whose(p, l) {
    return l.length && pickBy(l, x => x.often * (2 - Math.sign(this.mood(p, x.by))));
  }
  async twist(stage, { id, egg, by }) {
    const p = stage.pet,
      how = id === 'own' ? egg.stolen : TWISTS[id],
      [g] = stage.invite(true, by);
    if (!g) return false; // off again, just now
    p.cast = p;
    stage.thief = by;
    /* the others make room for the two of them, as far as there is any */
    const [a, b] = p.range(),
      others = this.world.pets.filter(q => q !== p && q !== by && !q.gone && q.on === p.key),
      wide = Math.min(p.half + by.half * 2 + 34 * this.world.unit, (b - a - others.reduce((n, q) => n + q.half * 2, 0)) / 2);
    if (wide > p.half) aside(stage, p.x - wide, p.x + wide);
    if (id === 'own') stage.enter(by);
    /* the two of them at it is what the picture is of */
    const own = [egg.like || egg.play || egg.id, egg.id];
    stage.shotWhile(
      () =>
        !by.gone && Math.abs(by.x - p.x) < (p.half + by.half) * 1.3 && (own.includes(p.player.id) || own.includes(by.player.id)),
      [p, by],
    );
    await stage._(Promise.race([how.play(stage, g, egg.like || egg.play || egg.id), stage.wait(LONGEST)]));
    this.world.count(by, 'stage');
    if (!how.nice) {
      this.bond(by, p, -1, { kind: 'stage', temper: true });
      this.tricked(by);
    }
    return true;
  }
  /* for a button: somebody starts an easter egg, and somebody else walks into it. Not the same one twice in a row */
  steal(star, asked = true) {
    const l = this.world.pets
      .filter(p => (!star || p === star) && !p.held)
      .flatMap(p =>
        p.pack.secrets
          .filter(egg => !p.muted(egg.id) && p.dressed(egg))
          .flatMap(egg => this.turns(p, egg, asked).map(x => ({ ...x, star: p }))),
      );
    if (!l.length) return;
    const kinds = [...new Set(l.map(x => x.id))],
      kind = one(kinds.filter(k => k !== this.stole)) || kinds[0],
      x = one(l.filter(y => y.id === kind));
    this.stole = kind;
    x.star.secret(x.egg.id, x);
  }

  /* ---- something that rolls ----
     x() says where its middle is, half how wide. Everybody in its way sees it coming, runs, and jumps over it at the last
     moment. Now and then somebody is too slow. */
  danger({ from, surface, x, half, luck = 0.35 }) {
    const h = { from, surface, at: x, half, luck, x: x(), v: 0, dir: 0, on: true, t: now(), seen: new Set() };
    this.dangers.add(h);
    return () => {
      h.on = false;
      this.dangers.delete(h);
    };
  }
  step(t) {
    const w = this.world;
    this.ice.step(t);
    for (const h of this.dangers) {
      const x = h.at(),
        dt = (t - h.t) / 1000;
      if (!Number.isFinite(x) || dt <= 0) continue;
      h.v = h.v * 0.7 + (0.3 * (x - h.x)) / dt;
      h.x = x;
      h.t = t;
      if (Math.abs(h.v) < 30) continue;
      h.dir = Math.sign(h.v);
      for (const l of w.littles)
        if (!l.lift && !l.leaving && !h.seen.has(l) && Math.abs(l.x - x) < h.half * 1.6 && !l.scene) {
          h.seen.add(l);
          l.hop(h.half * 2.2);
        }
      for (const q of w.things.set)
        if (q.surface === h.surface && !h.seen.has(q) && Math.abs(q.x - x) < h.half) {
          h.seen.add(q); // whatever lies in its way flies off
          w.things.kick(q, h.dir * rnd(120, 420), rnd(380, 620));
        }
      for (const p of w.pets) {
        const far = (p.x - x) * h.dir - h.half - p.half;
        if (p === h.from || h.seen.has(p) || p.key !== h.surface || p.roof || p.held || p.air || p.silent) continue;
        if (far < -h.half || ['held', 'drop', 'thrown', 'secret', 'group'].includes(p.busy)) continue;
        h.seen.add(p);
        p.go(async () => {
          await this.dodge(p, h);
          await p.back();
        }, 'danger');
      }
    }
  }
  async dodge(p, h) {
    const u = this.world.unit,
      P = p.pack,
      far = () => (p.x - h.x) * h.dir - h.half - p.half * 0.8,
      close = () => !h.on || far() < Math.max(6 * u, Math.abs(h.v) * 0.12);
    p.hush();
    /* it sees it before it knows what to make of it, and not everybody is frightened from far off */
    const soon = Math.max(0, far()) / Math.max(60, Math.abs(h.v));
    p.loop(p.pick('quiet'));
    p.looks = () => (h.on ? { x: h.x, y: p.y - h.half } : null);
    await p.wait(1000 * Math.min(soon * 0.3, rnd(0.1, 0.2 + temperOf(p).wakes)));
    p.dir = -h.dir;
    if (soon < 0.8 || !brave(p)) p.loop(p.pick('scared'));
    const nerve = rnd(50, 130) * u;
    await p.every(() => !h.on || far() < nerve);
    if (h.on) {
      const m = P.moves.flee || P.moves.run || P.moves.walk,
        end = () => p.range()[h.dir > 0 ? 1 : 0];
      if (Math.abs(end() - p.x) > 12) {
        p.dir = h.dir;
        p.loop(m.id, { rate: m.rate });
        await p.each(n => {
          const left = end() - p.x;
          p.x += Math.sign(left) * Math.min(Math.abs(left), m.speed * p.cell * Math.min(n, 4));
          return close() || Math.abs(end() - p.x) < 1;
        });
        if (!close()) {
          p.dir = -h.dir;
          p.loop(p.pick('scared'));
        }
      }
      await p.every(close);
    }
    if (!h.on) return;
    if (Math.random() < h.luck) {
      await this.bowl(p, h.dir);
      return;
    }
    await this.over(p, h);
    p.dir = h.dir;
    await p.act('meet');
  }
  /* up, and down again once it has passed */
  async over(p, h) {
    const u = this.world.unit,
      y = p.y,
      ms = clamp((((h.half + p.half) * 2) / Math.max(120, Math.abs(h.v))) * 1000 + 200, 520, 1300),
      high = h.half * 2 + 16 * u,
      key = p.key;
    p.air = true;
    p.on = '';
    p.loop(p.flies ? p.pack.moves.fly.id : p.pick('air'));
    await p.over(ms, t => {
      p.y = y - high * Math.min(1, hill(t) * 1.25);
    });
    p.land(this.world.surface(key) || p.fallback(), p.x);
    await p.touch();
  }
  /* knocked out for a moment. Nobody gets hurt */
  async bowl(p, dir) {
    const u = this.world.unit,
      x0 = p.x,
      flat = p.pack.states.flat && Math.random() < 0.5;
    p.dir = -dir;
    if (!flat)
      p.over(520, t => {
        p.x = clamp(x0 + dir * 34 * u * ease(t), ...p.range());
      });
    await p.act(flat ? 'flat' : p.pack.states.faint ? 'faint' : 'failed');
    this.world.count(p, 'bowled');
    if (flat || !p.pack.states.faint) return;
    await p.wait(rnd(700, 1800));
    await p.act('revive');
  }

  /* ---- things that somebody else brought ---- */
  fiddle(p, t) {
    if (!t.live || t.by) return;
    const w = this.world,
      owner = t.pet,
      free = q =>
        !q.dead &&
        !BUSY.includes(q.busy) &&
        !q.asleep &&
        !q.held &&
        !q.air &&
        !q.roof &&
        q.status === 'idle' &&
        q.key === t.surface;
    p.go(async () => {
      const s = w.surface(t.surface);
      await p.down();
      if (s && p.key !== s.key) await p.jump(s);
      const side = p.x < t.x ? -1 : 1;
      await p.walk(t.x + side * (p.half + 4 * w.unit));
      if (!t.live || t.by) return;
      p.dir = t.x > p.x ? 1 : -1;
      if (Math.random() < (p.pack.steals ?? 0.3)) await this.grab(p, t, owner, free);
      else {
        /* kicked over to whoever brought it, who may then do something with it */
        const to = free(owner) && owner !== p ? Math.sign(owner.x - t.x) || p.dir : p.dir;
        if (to !== p.dir) {
          await p.walk(t.x - to * (p.half + 4 * w.unit));
          p.dir = to;
        }
        if (!t.live) return;
        const kick = p.act('kick', { rate: 1.4 });
        await p.wait(220);
        const far = owner !== p && owner.key === t.surface ? Math.abs(owner.x - t.x) : rnd(80, 200);
        w.things.kick(t, to * clamp(far * 1.5, 120, 620), rnd(380, 520));
        await kick;
        if (owner !== p && free(owner) && t.live) owner.use(t);
      }
    });
  }
  /* off with it; whoever brought it runs after, and gets it back */
  async grab(p, t, owner, free) {
    this.bond(p, owner, -1, { kind: 'rob', temper: true });
    const w = this.world,
      item = borrow(p.pack, t.pet.pack, t.thing.id, t.dress);
    if (item) {
      /* as far from it as its own things are, and it picks it up like one of those */
      const side = p.x < t.x ? -1 : 1,
        [l, r] = p.range(),
        far = p.apart(t.pet.pack === p.pack ? t.thing.id : 'gift'),
        there = k => t.x + k * far,
        fits = k => there(k) >= l && there(k) <= r,
        same = k => (p.pack.turn === 'flip' && -k !== p.pack.faces) === !!t.flip, // so that it lies there the way he will draw it
        k = [-1, 1].sort((a, b) => fits(b) - fits(a) || same(b) - same(a) || (b === side) - (a === side))[0];
      await p.walk(there(k));
      if (!t.live || t.by) return;
      p.dir = -k;
    }
    const [a, b] = p.range(),
      to = p.x - a > b - p.x ? a : b,
      chased = owner !== p && free(owner);
    t.by = p;
    w.things.set.delete(t); // so it isn't the first to be tidied away
    w.things.set.add(t);
    p.hush();
    if (item) {
      t.drawn = item;
      await p.act('take', { item, rate: 1.5 });
      p.item = item;
    }
    let caught = false;
    if (chased)
      owner.go(async () => {
        owner.dir = Math.sign(p.x - owner.x) || 1;
        await owner.act('scared', { rate: 1.5 });
        const m = owner.pack.moves.run || owner.pack.moves.walk;
        owner.loop(m.id, { rate: (m.rate || 1) * 1.25 });
        await owner.each(n => {
          const d = p.x - owner.x,
            gap = (owner.half + p.half) * 0.9;
          owner.dir = Math.sign(d) || 1;
          if (Math.abs(d) <= gap + 1 || t.by !== p) return true;
          owner.x = clamp(
            owner.x + owner.dir * Math.min(Math.abs(d) - gap, m.speed * owner.cell * 1.25 * Math.min(n, 4)),
            ...owner.range(),
          );
          return owner.x === owner.range()[owner.dir > 0 ? 1 : 0]; // no further that way
        });
        caught = true;
        await owner.wait(500);
        if (t.live) owner.use(t);
      });
    const { sneak, run, walk, carry } = p.pack.moves,
      m = item ? carry : sneak || walk;
    await p.stride(to, !chased ? m : item ? { ...carry, rate: 2 } : run || m);
    if (item) p.loop(carry.id, { item, rate: 0.01 });
    for (let i = 0; chased && i < 40 && !caught; i++) await p.wait(100);
    if (item && !caught) await p.act('give', { item, rate: 1.3 });
    this.put(t, item && !caught);
    await p.act(caught ? 'scared' : 'tickle');
  }
  /* down: he has put it on the floor himself. Otherwise it falls from where it was carried */
  put(t, down) {
    const p = t.by;
    if (!p) return;
    const [x, y] = t.drawn ? holds(p) : mouth(p);
    t.by = null;
    t.surface = p.shelf().key;
    t.x = down ? p.x + p.dir * p.laid(t.pet.pack === p.pack ? t.thing.id : 'gift') : x;
    t.alt = down ? 0 : Math.max(1, p.y - y - (t.h * this.world.unit) / 2);
    t.v = 0;
    if (!t.drawn) return;
    /* from his drawing onto the page */
    if (p.player.opts.item === t.drawn) {
      p.player.opts = { ...p.player.opts, item: 'nothing' };
      p.player.redraw = true;
    }
    if (p.item === t.drawn) p.item = null;
    if (!down && lies(p.pack, t.thing.id) && !this.world.still)
      t.c.animate?.([{ rotate: p.dir * 90 + 'deg' }, { rotate: '0deg' }], { duration: 220, easing: 'ease-in' });
    t.drawn = '';
  }
}
