/* New Year's Eve. A minute before midnight on the 31st of December everybody comes: whoever is out goes and puts on its costume, and
   the others walk in, as many as there is room for. A big clock comes up between them, they count down with it, and at midnight, by
   your own clock, there are fireworks, from those who carry some. Then the visitors leave, and the rest changes back. Nobody has to
   have been told, and there is no switch: whoever is there sees it, once a year.
   With friends the whole room celebrates every midnight there is in it, each time zone its own: whoever gets there tells the
   others, and all of them start on all screens together. Midnight itself then comes from everybody's own clock again, since the
   whole hour is the same one everywhere. */
import { CLOCK, HUES, board, clock, crate, firework, rocket, yearInSky } from './fireworks.js';
import { teller } from './plays.js';
import { clamp, festive, one } from './rules.js';
import { Scene } from './scene.js';
import { Guest } from './together.js';
import { ease, lerp, now } from './util.js';

export const LEAD = 52000, // ms before midnight it begins
  LAST = 13000; // and for whoever comes later than this there is no time to count
const QUARTER = 15 * 60000, // every time zone is so many of these away from every other
  HOUR = 36e5,
  LATE = HOUR, // so long after midnight there are fireworks for somebody who wasn't there
  LONGEST = 170000,
  AFTER = 24000, // ms the party goes on after midnight
  AGAIN = 1500, // ms until a room is asked once more
  READY = 27000, // ms before midnight everybody has to be there
  ALONE = 5000, // and when it doesn't answer for so long they begin by themselves
  KEY = 'pixel-mascots.newyear';

/* the midnight that comes next, on the last day of the year. Everything here is in ms like Date.now() */
export const midnight = (t = Date.now()) => {
  const d = new Date(t);
  return d.getMonth() === 11 && d.getDate() === 31 ? new Date(d.getFullYear() + 1, 0, 1).getTime() : 0;
};
/* the midnight there was on the first day of it */
export const passed = (t = Date.now()) => {
  const d = new Date(t);
  return d.getMonth() || d.getDate() !== 1 ? 0 : new Date(d.getFullYear(), 0, 1).getTime();
};
/* Midnight somewhere in the world that is so near: the full hour or quarter of one, or 0. It is New Year from ten in the morning
   of the 31st to noon of the 1st, in Greenwich */
export const somewhere = (t = Date.now(), ahead = LEAD + 15000) => {
  const at = Math.ceil(t / QUARTER) * QUARTER,
    y = new Date(at + 14 * HOUR).getUTCFullYear(),
    from = Date.UTC(y, 0, 1) - 14 * HOUR;
  return at - t <= ahead && at >= from && at <= from + 26 * HOUR ? at : 0;
};
/* the year that begins at a midnight, wherever that is */
export const yearOf = at => new Date(at + 15 * HOUR).getUTCFullYear();

/* Who has rockets on, and where the tops of them are, in dots from its feet: [ahead, up] */
export const ROCKETS = {
  'moby firework': [[-6, 46]],
  'rollo fireworks': [[-5, 41]],
  'nook stand': [[-10, 50], [-1, 54], [7, 50]], // prettier-ignore
};
const rocketsOf = p => ROCKETS[`${p.pack.id} ${p.wears}`];
/* what it wears tonight */
export const gala = (pack, t) => festive(pack, { season: true }, t)?.id;

const said = {
  get last() {
    try {
      return +localStorage.getItem(KEY) || 0;
    } catch {
      return 0;
    }
  },
  set last(y) {
    try {
      localStorage.setItem(KEY, y);
    } catch {
      /* then it is said again */
    }
  },
};

export class NewYear {
  /* hush(): you want nobody to begin anything just now */
  constructor(world, hush = () => false) {
    Object.assign(this, { world, hush, on: null, asked: 0, first: 0, done: 0, pause: 0 });
  }
  /* may a scene with friends begin now? Not just before midnight, whoever's that is: it would still be going on */
  get soon() {
    return !!this.on || !!somewhere(Date.now(), LEAD + 60000);
  }
  /* does a room that says so really have one? */
  get near() {
    return !!somewhere();
  }
  /* nobody is to be disturbed. That you are typing doesn't count, for once */
  get quiet() {
    const w = this.world;
    return w.empty || w.mode() !== 'off' || this.hush() || document.hidden;
  }
  think() {
    if (this.on) return;
    const t = Date.now(),
      at = midnight(t);
    if (at && at - t <= LEAD && at - t > LAST && this.done !== at)
      return void (this.quiet || this.world.still || now() < this.pause || this.call(at));
    const was = passed(t);
    if (!was || this.quiet || said.last >= yearOf(was) || now() - this.world.born < 6000) return;
    /* you weren't there, or it was quiet: then it is made up for */
    if (t - was < LATE && !this.world.still) this.begin(was, true);
    else this.wish(yearOf(was));
  }
  /* only a word */
  wish(year) {
    const p = this.world.pets.find(p => !p.silent && !p.asking);
    if (!p) return;
    said.last = year;
    p.say('Happy New Year!', null, 6000);
  }
  /* it is time. In a room everybody hears of it */
  call(at) {
    const w = this.world,
      { together } = w,
      { room } = together,
      t = now();
    if (!room) return this.begin(at);
    if (t < this.asked) return;
    this.first ||= t;
    this.asked = t + AGAIN;
    const l = together.shared.pets().filter(p => !together.resting(p));
    if (l.length < 2 || t - this.first > ALONE) return this.begin(at);
    const lead = l[l.length >> 1];
    room.start('newyear', lead, [lead, ...l.filter(p => p !== lead)]);
  }
  /* who comes: everybody, also those who work for a chat. Only who asks you something stays where it is */
  cast() {
    const w = this.world,
      ok = w.pets.filter(p => !p.held && !p.gone && !p.dead && !p.asking && !p.leaving && p.status !== 'waiting');
    /* where most of them are, with some sky over it */
    const sky = s => s.y - w.view((s.x0 + s.x1) / 2, s.y - 1).y0,
      grounds = [...new Set(ok.map(p => p.ground))].filter(s => s && !s.hang),
      good = s => Math.min(sky(s), 260 * w.unit) + Math.min(s.x1 - s.x0, 700) * 0.3 + ok.filter(p => p.key === s.key).length * 20,
      best = grounds.sort((a, b) => good(b) - good(a))[0],
      there = ok.filter(p => !best || p.key === best.key).sort((a, b) => a.x - b.x),
      lead = there[(there.length - 1) >> 1];
    return lead ? [lead, ...ok.filter(p => p !== lead && w.standing(p).some(s => s.key === lead.key))] : [];
  }
  /* here, and only here */
  begin(at, late = false) {
    const w = this.world,
      [p, ...rest] = this.cast();
    if (!p) return;
    this.done = at;
    this.plan = { at, late };
    p.go(async () => {
      await p.down();
      p.cast = p;
      const s = (p.scene = new Scene(p));
      s.asked = true;
      s.name = 'newyear';
      await w.together.land(s);
      const l = rest.filter(q => !q.held && !q.dead).map(q => new Guest(q, p));
      s.guests.push(...l);
      for (const g of l) g.pet.part = s;
      await s._(Promise.race([this.show(s, l), s.wait(LONGEST)]));
      s.close();
      if (p.scene === s) p.scene = null;
      await p.settle();
    }, 'group');
  }
  /* ---- the show ---- */
  async show(s, l) {
    const w = this.world,
      t = Date.now(),
      { late = false, at = somewhere(t) || t + LEAD } = this.plan || {},
      zero = now() + at - t, // midnight, on the clock everything here runs by
      left = () => (zero - now()) / 1000,
      here = late || midnight(t) === at,
      year = yearOf(at),
      { u } = s,
      me = s.pet,
      all = [me, ...l.map(g => g.pet)],
      tell = teller(s, l);
    this.plan = null;
    this.on = s;
    s.star = me;
    s.risks.push(() => {
      if (this.on !== s) return;
      this.on = null;
      this.first = this.asked = 0;
      if (here && left() < 0) said.last = year;
      /* somebody was petted or picked up in the middle of it: there is time to get together once more */
      else if (left() * 1000 > LAST) Object.assign(this, { done: 0, pause: now() + 6000 });
    });
    if (here) this.done = at;
    if (!late) {
      s.says(me, here ? 'Almost midnight!' : 'Somewhere it is almost midnight!', 3200);
      s.each(l, p => p.play(p.pick('meet')));
      await s.wait(1600);
    }
    const came = [];
    if (late || left() > READY / 1000 + 8) {
      const most = late ? 15000 : left() * 1000 - READY;
      await s._(Promise.race([this.arrives(s, l, all, came, tell), s.wait(most)]));
    }
    /* ---- everybody round the clock ---- */
    const wide = s.ground.x1 - s.ground.x0,
      bodies = all.reduce((n, p) => n + p.half * 2, 0),
      boxes = wide - bodies * 1.2 > (CLOCK.w + 78) * u,
      gap = Math.min((CLOCK.w + (boxes ? 82 : 6)) * u, wide * 0.6),
      /* gather() moves everybody closer together where it is narrow, and this gap with them */
      free = Math.max(gap, (bodies * 1.35 * gap) / (wide - gap));
    s.shade(0); // it is there from now on, so that the clock and the rockets are in front of it
    s.central = true;
    await s.gather(l, free);
    const next = all.filter(p => p.x > me.x).sort((a, b) => a.x - b.x)[0],
      g = s.ground,
      mid = clamp(next ? (me.x + me.half + next.x - next.half) / 2 : me.x + me.half + free / 2, g.x0 + 35 * u, g.x1 - 35 * u),
      base = () => s.ground.y + u,
      /* where there is no room for a clock over the floor, its board stands there alone */
      flat = base() - s.world.view(mid, base() - 20 * u).y0 < CLOCK.h * u,
      face = (...a) => (flat ? board(clock(...a)) : clock(...a)),
      big = s.prop(face(left(), year - 1), mid, base(), 'pxm-back');
    s.eyes = () => mid;
    for (const p of all)
      tell(p, async q => {
        q.dir = Math.sign(mid - q.x) || q.dir;
        q.looks = () => (s.open ? { x: mid, y: base() - 60 * u } : null);
        q.loop(q.idle());
      });
    s.sound('creak', { x: mid, loud: 0.5 });
    s.shot(all, big);
    /* it goes on all the time, and shows what there is to see */
    let shown = '';
    s.tick(() => {
      const n = Math.ceil(left()),
        text = n > 10 ? year - 1 : n > 0 ? n : year,
        lit = n > 0 ? null : Math.floor(-left() * 3),
        key = `${n > 0 ? n : 0} ${lit}`;
      if (key !== shown) big.show(face(n, text, lit).px);
      shown = key;
      return true;
    });
    const boxed = boxes && !late && !all.some(rocketsOf) ? this.boxes(s, mid, base) : null;
    await s.all([big.up(1100), boxed?.up()]);
    if (!late && left() > 15) {
      const p = one(all.filter(p => p !== me).concat(all.length < 2 ? me : []));
      s.wait((left() - 14.5) * 1000).then(() => !p.silent && s.says(p, 'Make a wish …', 2600));
    }
    if (!late) await this.count(s, all, left, tell);
    if (!late) await s.wait(left() * 1000);
    /* ---- midnight ---- */
    s.shade(0.45);
    s.sound('gong', { x: mid, loud: 0.9 });
    s.sound('crowd', { x: mid, loud: 0.6 });
    const tune = s.music('newyear', { loud: 0.45 });
    /* a few of them are enough to hear, or nobody would hear the fireworks */
    const hush = s.mute(all.filter((_, i) => i % 4));
    for (const p of all) {
      tell(
        p,
        async q => {
          q.looks = null;
          q.loop(q.pick('party'));
        },
        60000,
      );
      w.count(p, 'party');
    }
    s.best(all, big);
    this.cheer(s, all);
    await this.sky(s, mid, base, year, boxed, all.filter(rocketsOf));
    tune.stop();
    hush();
    s.shade(0);
    s.endShot();
    for (const p of all) tell(p, async q => q.loop(q.pick('happy') || q.idle()));
    await s.wait(900);
    s.sound('creak', { x: mid, loud: 0.4 });
    for (const p of all) tell(p, async q => q.loop(q.idle()));
    await s.all([big.down(900), boxed?.down()]);
    await s.wait(500);
    this.leave(came);
    await s.all(all.filter(p => p.tries?.gala).map(p => tell(p, q => this.redress(q, null), 25000)));
  }
  /* It goes out by the side, and comes back in something else. Nobody changes while you look */
  async redress(p, wear) {
    const { x } = p;
    p.looks = null;
    await p.exit();
    this.wears(p, wear);
    p.asked = true; // it comes right in and doesn't look round the corner first
    await p.wait(500 + Math.random() * 500);
    await p.enter();
    await p.walk(x, 'run');
    p.loop(p.idle());
  }
  wears(p, wear) {
    p.tryOn(wear && [wear, p.colour]);
    if (p.tries) p.tries.gala = true;
  }
  /* The visitors go home */
  leave(came) {
    const w = this.world;
    for (const p of came) if (w.friends.get(p.id) === p.friend) w.farewell(p.id);
  }
  /* Everybody in costume, and those who aren't out come as well: one of each, as many as fit beside each other */
  async arrives(s, l, all, came, tell) {
    const w = this.world,
      me = s.pet,
      g = s.ground,
      wide = g.x1 - g.x0;
    /* yours who aren't in the room are in it for this */
    for (const p of w.pets)
      if (
        !all.includes(p) &&
        !p.asking &&
        !p.held &&
        !p.gone &&
        !p.dead &&
        p.status !== 'waiting' &&
        w.standing(p).some(q => q.key === g.key)
      )
        this.joins(s, l, all, p);
    s.risks.push(() => {
      this.leave(came);
      if (now() < this.pause) return; // it goes on in a moment, so yours stay in costume
      for (const p of all)
        if (p.tries?.gala && !p.dead) setTimeout(() => !p.dead && !this.on && p.go(() => this.redress(p, null)), 1500);
    });
    const own = all.map(p => gala(p.pack) && p.wears !== gala(p.pack) && tell(p, q => this.redress(q, gala(q.pack)), 25000)),
      out = new Set(w.pets.map(p => p.pack.id)),
      rest = w.packs.filter(p => gala(p) && !out.has(p.id)).sort((a, b) => !ROCKETS[`${a.id} ${gala(a)}`] - !ROCKETS[`${b.id} ${gala(b)}`] || Math.random() - 0.5), // prettier-ignore
      size = p => (p.pack || p).body.w * w.unit;
    let room = wide - (CLOCK.w + 10) * s.u - all.reduce((n, p) => n + size(p) * 1.15, 0);
    const fit = rest.filter(p => (room > size(p) * 1.15 ? ((room -= size(p) * 1.15), true) : false));
    /* from both sides, those who stand further in first */
    const sides = [[], []],
      [a, b] = [-1, 1].map(d => all.filter(p => Math.sign(p.x - (g.x0 + g.x1) / 2) === d).length);
    fit.sort(() => Math.random() - 0.5).forEach(p => sides[+(a + sides[0].length > b + sides[1].length)].push(p));
    const in_ = sides.flatMap((list, i) => {
      let x = i ? g.x1 : g.x0;
      return list
        .map(p => {
          const to = x + (i ? -1 : 1) * size(p) * 0.6;
          x += (i ? -1 : 1) * size(p) * 1.15;
          return [p, to];
        })
        .reverse()
        .map(([p, to], n) => {
          /* there is only one of its kind, so it goes by its own name like at home */
          const q = w.invite(p.id, p.id, { wear: gala(p) }, g, to);
          if (!q) return null;
          came.push(q);
          this.joins(s, l, all, q);
          return tell(
            q,
            async q => {
              q.asked = true;
              await q.wait(300 + n * 1400 + i * 500);
              await q.enter();
              await q.walk(to, 'run');
              q.dir = i ? -1 : 1;
              q.loop(q.idle());
            },
            25000,
          );
        });
    });
    await s.all([...own, ...in_].filter(Boolean));
  }
  joins(s, l, all, p) {
    const g = new Guest(p, s.pet);
    p.part = s;
    s.guests.push(g);
    l.push(g);
    all.push(p);
  }
  /* the last ten seconds: everybody says a number, one after the other */
  async count(s, all, left, tell) {
    const row = [...all].sort((a, b) => a.x - b.x),
      from = Math.floor(row.length / 2);
    await s.wait((left() - 10) * 1000);
    for (let n = Math.min(10, Math.ceil(left() - 0.2)); n > 0; n--) {
      await s.wait((left() - n) * 1000);
      /* never two next to each other, so that no number lies on another */
      const p = row[(from + n * Math.max(1, Math.round(row.length * 0.38))) % row.length];
      if (!p.silent) s.says(p, `${n}!`, 800);
      s.sound(n > 3 ? 'tick' : 'drum', { x: p.x, loud: n > 3 ? 0.9 : 0.7 });
    }
  }
  /* they wish each other a happy new year: a few at a time, or nobody could read it */
  cheer(s, all) {
    const row = [...all].sort((a, b) => a.x - b.x),
      n = row.length,
      some = n < 4 ? row : [row[0], row[n >> 1], row[n - 1]],
      rest = row.filter(p => !some.includes(p));
    some.forEach((p, i) => s.wait(150 + i * 260).then(() => !p.silent && s.says(p, 'Happy New Year!', 3600, { loud: 0.4 })));
    rest
      .filter((_, i) => i % 2 === 0)
      .slice(0, 3)
      .forEach((p, i) =>
        s
          .wait(6200 + i * 1500)
          .then(() => !p.silent && s.says(p, one(['Happy New Year!', 'Hooray!', 'Wow!']), 2400, { loud: 0.3 })),
      );
  }
  /* A box with rockets on each side of the clock */
  boxes(s, mid, base) {
    const { u } = s,
      l = [];
    for (const side of [-1, 1]) {
      const x = mid + side * 54 * u;
      for (let i = 0; i < 4; i++) {
        const hue = ['rose', 'gold', 'mint', 'sky', 'plum'][(i + (side > 0 ? 2 : 0)) % 5],
          a = x + (i - 1.5) * 7 * u,
          b = base() - 5 * u;
        l.push({ hue, x: a, y: b, prop: s.prop(rocket(hue), a, b, 'pxm-back') });
      }
      l.push({ box: true, prop: s.prop(crate, x, base(), 'pxm-back') });
    }
    const go = up => s.all(l.filter(x => x.prop).map(x => x.prop[up ? 'up' : 'down'](up ? 900 : 700)));
    return {
      up: () => go(true),
      down: () => go(false),
      /* the next one of this side goes up */
      take(side) {
        const x = l.find(q => !q.box && q.prop && Math.sign(q.x - mid) === side) || l.find(q => !q.box && q.prop);
        if (!x) return null;
        const { prop } = x;
        x.prop = null;
        return { ...x, prop };
      },
    };
  }
  /* ---- the sky ---- */
  async sky(s, mid, base, year, boxes, armed) {
    const { u } = s,
      v = s.world.view(mid, base() - 60 * u),
      top = v.y0,
      room = base() - top,
      high = Math.max(0, room - 105 * u), // over the clock
      size = clamp(Math.round((high / u) * 0.75), Math.min(45, Math.max(25, Math.round((room / u) * 0.55))), 111),
      each = clamp(Math.floor(Math.min(high / u / 14, (v.x1 - v.x0) / u / 28)), 4, 12), // how far apart the dots of the year are
      reach = Math.min((v.x1 - v.x0) / 2, 400 * u),
      lo = Math.max(v.x0 + (size / 2) * u, mid - reach),
      hi = Math.min(v.x1 - (size / 2) * u, mid + reach),
      spot = k => {
        const x = lerp(lo, Math.max(lo, hi), k),
          near = (CLOCK.w / 2 + size / 2) * u; // where there is no sky over the board they go off beside it
        return high || Math.abs(x - mid) > near ? x : clamp(mid + (k < 0.5 ? -near : near), lo, Math.max(lo, hi));
      },
      height = k => top + (size / 2 + 3) * u + Math.max(0, high - size * u) * k;
    /* when, where from left to right, how far down, what, its colours, how large */
    const plan = [
      [0, 0.32, 0.45, 'peony', ['gold', 'rose'], 1],
      [250, 0.7, 0.3, 'peony', ['sky', 'gold'], 1],
      [900, 0.5, 0.1, 'ring', ['rose', 'gold'], 0.9],
      [1700, 0.12, 0.6, 'ring', ['mint', 'rose'], 0.8],
      [2000, 0.88, 0.5, 'ring', ['plum', 'gold'], 0.85],
      [2800, 0.44, 0.05, 'willow', ['gold'], 1.1],
      [3300, 0.7, 0.7, 'peony', ['mint', 'sky'], 0.7],
      [4200, 0.24, 0.3, 'heart', ['rose'], 1],
      [4700, 0.78, 0.35, 'star', ['gold'], 1],
      [5300, 0.52, 0.2, 'peony', ['plum', 'mint'], 0.95],
      [6100, 0.05, 0.7, 'peony', ['lime', 'gold'], 0.75],
      [6400, 0.95, 0.6, 'peony', ['rose', 'sky'], 0.8],
      [6900, 0.36, 0.2, 'ring', ['sky', 'plum'], 1],
      [7300, 0.66, 0.1, 'willow', ['plum'], 1.05],
      [8000, 0.16, 0.4, 'peony', ['mint', 'gold'], 0.95],
      [8400, 0.86, 0.4, 'heart', ['rose'], 0.95],
      [8900, 0.5, 0.3, 'star', ['mint'], 0.9],
      /* and now the year, with nothing in front of it */
      [10900, 0.5, 0, 'year'],
      [12600, 0.03, 0.8, 'peony', ['rose', 'gold'], 0.7],
      [12900, 0.97, 0.8, 'peony', ['mint', 'gold'], 0.7],
      [14000, 0.12, 0.7, 'ring', ['sky', 'gold'], 0.75],
      [14300, 0.88, 0.7, 'ring', ['plum', 'rose'], 0.75],
      [15600, 0.2, 0.4, 'willow', ['gold'], 1],
      [15800, 0.8, 0.4, 'willow', ['gold'], 1],
      [16300, 0.5, 0.1, 'peony', ['gold', 'rose'], 1.15],
      [16500, 0.32, 0.35, 'peony', ['sky', 'plum'], 0.9],
      [16700, 0.68, 0.35, 'peony', ['plum', 'mint'], 0.9],
      [16900, 0.08, 0.5, 'peony', ['rose', 'gold'], 0.9],
      [17000, 0.92, 0.5, 'peony', ['mint', 'gold'], 0.9],
      [17300, 0.42, 0.6, 'ring', ['lime', 'gold'], 0.8],
      [17400, 0.58, 0.6, 'ring', ['rose', 'sky'], 0.8],
    ];
    const shots = plan.map(async ([ms, x, y, kind, hues, k], i) => {
      await s.wait(ms);
      const to =
          kind === 'year'
            ? [
                clamp(mid, v.x0 + 12 * each * u, v.x1 - 12 * each * u),
                top + (4 + 3.5 * each) * u + Math.max(0, high - 14 * each * u) * 0.35,
              ]
            : [spot(x), height(y)],
        from = this.muzzle(armed, to[0], u) || boxes?.take(to[0] < mid ? -1 : 1);
      await this.rises(s, from, to, hues?.[0] || 'gold', base);
      const f = kind === 'year' ? yearInSky(year, each) : firework(kind, Math.round(size * k), hues, i + 1);
      await this.bursts(s, f, to, kind);
    });
    await s.all([...shots, s.wait(AFTER - 4000)]);
  }
  /* Where the next one takes off: behind one of those that somebody has on, most of the time whoever is nearest */
  muzzle(armed, x, u) {
    const l = armed.filter(p => !p.dead && !p.gone && !p.held).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x)),
      p = Math.random() < 0.7 ? l[0] : one(l);
    if (!p) return null;
    const [ahead, up] = one(rocketsOf(p) || [[0, 30]]);
    p.wobble(0.05);
    return { x: p.x + p.dir * ahead * u, y: p.y - (up - 23) * u };
  }
  /* from who has it on, from its box, or from behind the edge, up to where it bursts */
  async rises(s, from, [x1, y1], hue, base) {
    const { u } = s,
      x0 = from ? from.x : x1 + (Math.random() - 0.5) * 40 * u,
      y0 = from ? from.y : base() + 22 * u,
      it = from?.prop || s.prop(rocket(hue), x0, y0, 'pxm-back'),
      ms = clamp(((y0 - y1) / (230 * u)) * 1000, 520, 1150);
    s.sound('whistle', { x: x1, loud: 0.32, pitch: 0.9 + Math.random() * 0.5 });
    let trail = 0;
    await s.carry(ms, t => {
      const k = 1 - (1 - t) ** 1.7,
        x = lerp(x0, x1, ease(t)),
        y = lerp(y0, y1 + 10 * u, k),
        low = Math.max(0, y - base());
      it.at(x, Math.min(y, base()), low);
      if (t - trail < 0.045 || y > base()) return;
      trail = t;
      s.bit(x + (Math.random() - 0.5) * 2 * u, y, {
        color: one(HUES.gold.slice(0, 3)),
        size: one([1, 2, 2]) * u,
        ms: 420,
        to: [[(Math.random() - 0.5) * 6 * u, 12 * u, 0]],
      });
    });
    it.away(0);
  }
  bursts(s, f, [x, y], kind) {
    const { u } = s,
      c = s.prop({ w: f.w, h: f.h, px: f.at(0) }, x, y, 'pxm-back'),
      down = (kind === 'year' ? f.h - f.mid : f.h - f.w / 2) * u, // from its middle to the end of its picture
      ms = kind === 'year' ? 5200 : kind === 'willow' ? 2700 : 1900,
      t0 = now();
    c.at(x, y + down);
    s.sound('boom', { x, loud: 0.85, pitch: 1.1 + Math.random() * 0.4 });
    if (kind !== 'peony') s.wait(kind === 'year' ? 900 : 700).then(() => s.sound('crackle', { x, loud: 0.85 }));
    let last = 0;
    return s._(
      new Promise(ok => {
        s.tick(() => {
          const n = Math.floor(((now() - t0) / 1000) * 20); // so many pictures a second
          if (n === last) return true;
          last = n;
          const t = (n * 50) / ms;
          if (t < 1) c.show(f.at(t));
          else {
            c.away(0);
            ok();
          }
          return t < 1;
        });
      }),
    );
  }
}
