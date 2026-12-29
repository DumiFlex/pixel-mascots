/* What several of the same mascot do together, when others of its kind are visiting (welcome() in world.js). `few` is how many
   of them it takes at least. Whoever else is there watches. */
import { clamp, one } from './rules.js';
import { ease, hill, lerp, now } from './util.js';
import { aside, face } from './pranks.js';
import { hop } from './plays.js';
import { Lance } from './dragon.js';

const rnd = (a, b) => a + Math.random() * (b - a);
/* everybody of its kind who has time, the nearest first and no more than `most`, and a way to tell each of them something */
const crew = (s, most = 9) => {
  const me = s.pet,
    guests = s.world.together
      .guests(me, s.asked)
      .filter(g => g.pet.pack === me.pack)
      .sort((a, b) => Math.abs(a.pet.x - me.x) - Math.abs(b.pet.x - me.x))
      .slice(0, most - 1);
  s.guests.push(...guests);
  for (const g of guests) g.pet.part = s;
  return {
    /* on friends' screens they stand somewhere else, and who does what may not hang on that */
    all: s.shared
      ? s.shared.cast.map(id => [me, ...guests.map(g => g.pet)].find(p => p.id === id)).filter(Boolean)
      : [me, ...guests.map(g => g.pet)].sort((a, b) => a.x - b.x),
    tell: (p, fn, ms = 60000) => (p === me ? s._(fn(p)) : guests.find(g => g.pet === p).do(fn, ms)),
  };
};
/* They stand side by side, `gap` drawn pixels from one to the next, closer when there is less room, around where they are.
   dir(i) says which way each of them looks. Whoever watches makes room. Gives where they stand */
const line = async (s, { all, tell }, gap, dir, ends = gap / 2) => {
  const me = s.pet,
    u = s.u,
    n = all.length - 1,
    wide = (n * gap + ends * 2) * u,
    ground = s.world.together.stage(me, wide),
    k = Math.min(1, (ground.x1 - ground.x0) / wide),
    mid = all.reduce((sum, p) => sum + p.x, 0) / all.length,
    from = clamp(mid - (n / 2) * gap * u * k, ground.x0 + ends * u * k, ground.x1 - (ends + n * gap) * u * k),
    at = all.map((_, i) => from + i * gap * u * k);
  await s.all(
    all.map((p, i) =>
      tell(p, async x => {
        if (x !== me) await x.wait(rnd(80, 500));
        if (x.key !== ground.key) await x.jump(ground, at[i]);
        else await x.walk(at[i]);
        x.dir = dir(i);
        x.loop(x.pick('quiet'));
      }),
    ),
  );
  aside(s, from - ends * u * k, from + (n * gap + ends) * u * k);
  return at;
};
const kind = (id, few, more) => ({
  lead: p => p.pack.id === id,
  with: (q, p) => q.pack === p.pack,
  few,
  mood: 1,
  ...more,
});

/* a bolt, h high, with its foot in the middle at the bottom */
const zigzag = h => {
  const w = 13,
    px = Array(w * h).fill(null);
  for (let y = 0; y < h; y++) {
    const z = 6 + Math.round(4 * (2 * Math.abs(((y / 14) % 1) - 0.5) - 0.5) * Math.min(1, (h - y) / 8));
    for (const [dx, c] of [[-2, '#e8912d'], [-1, '#ffd84d'], [0, '#fff6c8'], [1, '#ffd84d'], [2, '#e8912d']]) px[y * w + z + dx] = c; // prettier-ignore
  }
  return { w, h, px };
};

/* Bruno's bird when it is out by itself, for as long as the scene lasts. x and y: its feet. It never goes in front of the ground */
class Bird {
  constructor(s, p) {
    Object.assign(this, { s, p, ...Bird.home(p), dir: p.dir, fly: false });
    const { pack } = p,
      u = s.u;
    this.c = s.prop({ w: pack.W, h: pack.H, px: this.draw() }, 0, 0, '', { of: p });
    this.c.el.style.zIndex = 1;
    s.tick(() => {
      const f = Math.floor((now() / 1000) * 16);
      if (f !== this.f) {
        this.f = f;
        this.c.show(this.draw());
      }
      const { x } = this,
        y = this.y + 34 * u,
        low = Math.max(0, y - s.ground.y);
      this.c.el.style.transform = `translate(${Math.round(x - (pack.W / 2) * u)}px,${Math.round(y - pack.H * u)}px)${this.dir > 0 ? ' scaleX(-1)' : ''}`;
      this.c.el.style.clipPath = low ? `inset(0 0 ${low}px)` : '';
      return true;
    });
  }
  /* where it sits on him */
  static home(p) {
    return { x: p.x - p.dir * 7 * p.cell, y: p.y - 38 * p.cell };
  }
  draw() {
    const { pack, wears, colour } = this.p;
    return pack.draw('bird', this.f || 0, { colour, outfit: wears, fly: this.fly, open: this.open, shadow: false });
  }
  /* there in an arc. to() may move */
  async go(to, ms, high = 10) {
    const { x, y } = this,
      end = typeof to === 'function' ? to : () => to;
    this.fly = true;
    if (Math.abs(end().x - x) > 4) this.dir = Math.sign(end().x - x);
    await this.s.carry(ms, t => {
      const { x: a, y: b } = end(),
        k = ease(t);
      this.x = lerp(x, a, k);
      this.y = lerp(y, b, k) - high * this.s.u * hill(t);
      if (this.has)
        this.has.at(
          this.x + this.dir * 5 * this.s.u,
          this.y + 6 * this.s.u,
          Math.max(0, this.y + 6 * this.s.u - this.s.ground.y),
        );
    });
    this.fly = false;
  }
}

export const DOUBLES = {
  /* two of him, and neither draws */
  standoff: kind('bruno', 2, {
    play: async s => {
      const c = crew(s, 2),
        { all, tell } = c;
      await line(s, c, 150, i => (i ? -1 : 1), 40);
      await s.wait(500);
      const both = all.map((p, i) => tell(p, x => x.play('standoff', { stay: [192, 239], weed: !i })));
      await s.wait(12000 + 5200);
      for (const p of all) {
        if (p.player.id === 'standoff') p.player.go(p === all[0] ? 240 : 243);
        await s.wait(420);
      }
      await s.all(both);
      await s.all(all.map(p => tell(p, x => x.act('meet', { rate: 1.2 }))));
    },
  }),
  /* a tub for each of them, and hardly a word */
  bathhouse: kind('bruno', 3, {
    play: async s => {
      const c = crew(s, 5),
        { all, tell } = c,
        d = s.pet.dir;
      await line(s, c, 80, () => d, 46);
      if (d > 0) all.reverse(); // from the front to the back
      const tubs = [];
      for (const p of all) {
        tubs.push(tell(p, x => x.play('bath', { stay: [48, 95] })));
        await s.wait(650);
      }
      await s.wait(4200);
      const say = async (i, text, ms) => {
        s.says(all[i % all.length], text, 1700);
        await s.wait(ms);
      };
      await say(1, 'Mm.', 2600);
      await say(0, 'Mm.', 3000);
      await say(2, 'Mm-hm.', 4200);
      await say(0, 'Same time tomorrow?', 2600);
      await say(1, 'Mm.', 1900);
      for (const p of all) {
        if (p.player.id === 'bath') p.player.go();
        await s.wait(260);
      }
      await s.all(tubs);
    },
  }),
  /* one on top of the other. Their birds put a yuzu on it, and one more, and one more */
  pile: kind('bruno', 4, {
    longest: 90000,
    play: async s => {
      const c = crew(s, 5),
        { all, tell } = c,
        u = s.u,
        n = all.length,
        spots = await line(s, c, 66, i => (i < n / 2 ? 1 : -1), 40),
        base = all[n >> 1],
        mid = spots[n >> 1],
        d = base.dir,
        order = [base, ...all.filter(p => p !== base).sort((a, b) => Math.abs(a.x - mid) - Math.abs(b.x - mid))],
        step = 22 * u,
        floor = base.y,
        birds = new Map();
      let sway = 0,
        from = 0,
        down = false;
      const lean = i => Math.sin((now() - from) / 260) * sway * i * i * 1.6 * u,
        head = i => ({ x: mid + lean(i) + d * 11 * u, y: floor - i * step - 30 * u }),
        /* three of them have room on his back. The last one sits on top of the yuzus */
        back = (i, k) =>
          k > 2
            ? { x: head(i).x + lean(1) * (n - 1) * 0.4, y: head(i).y - n * 6 * u }
            : { x: mid + lean(i) - d * (k * 12 - 1) * u, y: floor - i * step - (29 - k * k * 0.7) * u },
        off = p => {
          const b = new Bird(s, p);
          birds.set(p, b);
          p.player.bare = { nobird: true }; // it is out by itself now, whatever he does
          p.loop('quiet');
          return b;
        };
      base.row = n + 1;
      const top = n - 1,
        holding = [];
      for (let i = 1; i < n; i++) {
        /* the bird goes first, or it would be sat on */
        const b = off(order[i - 1]);
        s.sound('tweet', { by: order[i - 1], x: b.x, loud: 0.5 });
        b.go({ x: b.x - d * (30 + i * 12) * u, y: floor - (i + 1) * step - 40 * u }, 700).then(() => (b.fly = true));
        await s.wait(300);
        const p = order[i];
        let on = false;
        holding.push(
          tell(p, async x => {
            x.row = n + 1 - i; // his head is in front of whoever sits on him
            await hop(x, mid, floor - i * step, 26 * u, 720);
            x.dir = d;
            x.loop('quiet');
            on = true;
            await x.every(() => {
              x.x = mid + lean(i);
              return down;
            });
            await x.fall((i % 2 ? 1 : -1) * (70 + 75 * i), -120 - 50 * i);
            x.loop('idle');
            await x.wait(500 + 150 * i);
            x.row = 0;
          }),
        );
        while (!on) await s.wait(50);
        s.sound('thump', { x: mid, loud: 0.5 });
        s.sound('hm', { by: order[i - 1], x: mid, loud: 0.5 });
        await s.wait(500);
      }
      const last = off(order[top]),
        fruit = [];
      last.go(back(top, 0), 200, 2);
      /* one yuzu each, from down behind the edge */
      const pic = base.pack.thing('yuzu'),
        flock = order.map(p => birds.get(p));
      for (const [i, b] of flock.entries()) {
        const side = i % 2 ? 1 : -1,
          hole = { x: mid + side * (64 + 8 * i) * u, y: floor + 14 * u };
        await b.go(hole, 620, 4);
        const y = s.prop(pic, hole.x, floor + 30 * u, '', { of: order[top] });
        b.has = y;
        s.sound('pop', { x: hole.x, loud: 0.5 });
        await b.go(() => ({ x: head(top).x - b.dir * 5 * u, y: head(top).y - (i * 6 + 6) * u }), 1000, 16);
        b.has = null;
        const me = { y, on: true };
        fruit.push(me);
        s.tick(() => {
          if (me.on) y.at(head(top).x + lean(1) * i * 0.4, head(top).y - i * 6 * u);
          return me.on;
        });
        s.sound('thump', { x: mid, loud: 0.3 });
        from ||= now();
        const was = sway;
        s.carry(500, t => (sway = lerp(was, (i + 1) * 0.12, t)));
        b.go(() => back(top, i), 520, 8).then(() => ((b.dir = d), (b.sits = i)));
        await s.wait(420);
      }
      s.tick(() => {
        for (const b of flock) if (b.sits >= 0) Object.assign(b, back(top, b.sits));
        return !down;
      });
      await s.wait(900);
      const was = sway;
      s.sound('creak', { x: mid });
      s.carry(1800, t => (sway = lerp(was, 1.25, ease(t))));
      await s.wait(1900);
      /* down it comes. The yuzus go up */
      down = true;
      for (const [i, b] of flock.entries()) {
        b.sits = -1;
        b.go({ x: mid + (i - (n - 1) / 2) * 34 * u, y: floor - n * step - (32 + (i % 2) * 14) * u }, 500).then(
          () => (b.fly = true),
        );
      }
      s.sound('alarm', { by: base, x: mid, loud: 0.6 });
      const v = s.pet.view;
      fruit.forEach((q, i) => {
        q.on = false;
        const a = head(top);
        s.carry(520 + i * 60, t => q.y.at(a.x + (i - 1.5) * 12 * u * t, lerp(a.y - i * 6 * u, v.y0 - 20 * u, ease(t)), 0, 0));
      });
      await s.all(holding);
      /* beside each other again, with room for what comes */
      const again = [...all].sort((p, q) => p.x - q.x);
      s.pet.dir = d;
      await s.all(
        again.map((p, i) =>
          tell(p, async x => {
            await x.walk(spots[i]);
            x.dir = d;
            x.loop('idle');
          }),
        ),
      );
      await s.wait(500);
      /* and one by one they are back, one for each */
      const row = [...order].sort((p, q) => p.x - q.x),
        on = p => [p.x + p.dir * 11 * u, p.y - 36 * u];
      for (const [i, p] of row.entries()) {
        const [x, y] = on(p),
          q = fruit[i].y;
        await s.carry(420, t => q.at(x, lerp(v.y0 - 20 * u, y, t * t)));
        s.sound('pop', { x, loud: 0.6 });
        await s.wait(160);
      }
      await s.wait(1100);
      /* so that is what it was for */
      await s.all(
        row.map(async (p, i) => {
          await s.wait(i * 240);
          const [x, y] = on(p),
            q = fruit[i].y,
            b = birds.get(p);
          const home = b.go(Bird.home(p), 700);
          await s.carry(380, t => q.at(lerp(x, p.x + p.dir * 35 * u, t), lerp(y, p.y - 2 * u, t * t) - 6 * u * hill(t)));
          await home;
          b.c.away(0);
          p.player.bare = null;
          const eats = tell(p, x => x.play('eat-yuzu', { at: 84 }));
          q.away(0);
          await eats;
        }),
      );
      for (const p of all) s.world.count(p, 'tower');
    },
  }),

  /* two knights, one meadow. Neither saw this coming, and each of them knows whose fault it was */
  tilt: kind('gus', 2, {
    play: async s => {
      const c = crew(s, 2),
        { all, tell } = c,
        u = s.u,
        [a, b] = all;
      await line(s, c, 170, i => (i ? -1 : 1), 46);
      s.sound('fanfare', { loud: 0.5 });
      await s.all(all.map((p, i) => tell(p, x => x.wait(i * 160).then(() => x.play('enguard')))));
      for (const p of all) p.loop('guard');
      s.sound('drumroll', { loud: 0.4 });
      await s.wait(1300);
      for (const p of all) p.loop('charge');
      const [xa, xb] = [a.x, b.x],
        mid = (xa + xb) / 2,
        stop = 33 * u;
      await s.carry(Math.max(500, ((xb - xa) / 2 / u / 100) * 1000), t => {
        a.x = lerp(xa, mid - stop, t * t);
        b.x = lerp(xb, mid + stop, t * t);
      });
      s.sound('clang', { x: mid, loud: 0.9 });
      s.sound('yelp', { by: a, x: a.x });
      s.burst(mid, a.y - 24 * u, ['#fff3c4', '#ffd166', '#ffffff'], 14, 26 * u, 1.6 * u);
      s.react('ouch');
      /* the lances go straight up, and come down where nobody wants them any more */
      const poles = all.map((p, i) => {
          const l = new Lance(s, p);
          l.dir = i ? -1 : 1;
          l.show(mid + (i ? 14 : -14) * u, p.y - 24 * u, 0.2);
          return l;
        }),
        land = poles.map((l, i) =>
          l
            .fly(mid + (i ? 41 : -41) * u, a.y - 2 * u, 1100, { high: 74, a: Math.PI * 4 })
            .then(() => s.sound('clatter', { x: l.x, loud: 0.6 })),
        );
      await s.all([...land, ...all.map((p, i) => tell(p, x => x.fall((i ? 1 : -1) * 230, -260)))]);
      /* a word about that */
      for (const [i, p] of all.entries()) {
        p.dir = i ? -1 : 1;
        p.loop('idle');
      }
      await s.wait(500);
      for (let i = 0; i < 6; i++) {
        const p = all[i % 2];
        await tell(p, x => x.play('honk', { rate: 1.7 + i * 0.35 }));
        p.loop('idle');
      }
      await s.wait(900);
      /* off they go, each with his own. It was a draw */
      await s.all(
        all.map((p, i) =>
          tell(p, async x => {
            await x.walk(poles[i].x - (i ? -1 : 1) * 32 * u);
            x.dir = i ? -1 : 1;
            const up = x.play('picks');
            await x.wait(460);
            poles[i].hide();
            await up;
            await x.play('sheathe');
            x.dir = i ? 1 : -1;
            await x.act('snubbed');
          }),
        ),
      );
    },
  }),
  /* over everybody's heads and back, and everybody has to say so */
  vee: kind('gus', 3, {
    play: async s => {
      const c = crew(s, 7),
        { all, tell } = c,
        u = s.u,
        d = s.side(200 * u);
      const spots = await line(s, c, 62, () => d, 34),
        n = all.length,
        lead = all[n >> 1],
        flock = [lead, ...all.filter(p => p !== lead).sort((a, b) => Math.abs(a.x - lead.x) - Math.abs(b.x - lead.x))],
        v = lead.view,
        floor = lead.y,
        wing = n >> 1, // how many there are on a side
        high = Math.max(v.y0 + (58 + wing * 20) * u, floor - 150 * u),
        out = (60 + wing * 44) * u,
        /* where each one flies: the first at the tip, the others left and right behind him */
        slot = (i, k) => [-k * Math.ceil(i / 2) * 44 * u, (i % 2 ? -1 : 1) * Math.ceil(i / 2) * 20 * u];
      s.says(lead, 'Honk.', 900, { as: 'honk' });
      await s.wait(700);
      let x = lead.x,
        y = floor - 70 * u,
        k = d,
        done = false;
      const up = flock.map((p, i) =>
        tell(p, async q => {
          await q.wait(i * 240);
          await q.play('takeoff');
          q.air = true;
          q.on = '';
          q.loop('fly');
          const [x0, y0] = [q.x, q.y];
          await q.over(1100, t => {
            const [a, b] = slot(i, k);
            q.x = lerp(x0, x + a, ease(t));
            q.y = lerp(y0, y + b, ease(t));
          });
          await q.every(() => {
            const [a, b] = slot(i, k);
            q.x = x + a;
            q.y = y + b + Math.sin(now() / 300 + i) * 1.5 * u;
            q.dir = k;
            return done;
          });
          await q.over(
            900 + i * 160,
            ((a, b) => t => {
              q.x = lerp(a, spots[all.indexOf(q)], ease(t));
              q.y = lerp(b, floor, t * t);
            })(q.x, q.y),
          );
          q.land(s.ground, q.x);
          await q.play('touchdown');
          q.loop('idle');
        }),
      );
      await s.wait(1500 + n * 240);
      const pass = async (from, to, y0, y1, dir) => {
        k = dir;
        const ms = (Math.abs(to - from) / u / 165) * 1000;
        let said = 0;
        await s.carry(ms, t => {
          x = lerp(from, to, t);
          y = lerp(y0, y1, ease(t));
          /* one after another, from the first to the last */
          if (t * ms > 300 + said * 330 && x > v.x0 && x < v.x1) {
            const p = flock[said % n];
            s.sound('honk', { by: p, x: p.x, pitch: 1.05 - (said % n) * 0.06, loud: 0.45 });
            said++;
          }
        });
      };
      const a = v.x0 - out,
        b = v.x1 + out;
      await pass(x, d > 0 ? b : a, y, high, d);
      await s.wait(120);
      await pass(d > 0 ? b : a, d > 0 ? a : b, high, high, -d);
      await s.wait(120);
      await pass(d > 0 ? a : b, spots[n >> 1] - d * 60 * u, high, floor - 80 * u, d);
      done = true;
      await s.all(up);
      s.says(lead, 'Honk.', 1000, { as: 'honk' });
      await s.wait(1200);
    },
  }),
  /* nobody here has seen anything */
  heist: kind('gus', 4, {
    longest: 90000,
    play: async s => {
      const c = crew(s, 5),
        { all, tell } = c,
        u = s.u,
        g = s.ground,
        side = s.pet.x > (g.x0 + g.x1) / 2 ? 1 : -1, // where the presents are
        spots = await line(s, c, 58, i => (i % 2 ? 1 : -1), 34),
        thief = side > 0 ? all.at(-1) : all[0],
        watch = all.filter(p => p !== thief),
        end = side > 0 ? g.x1 - thief.half - 4 * u : g.x0 + thief.half + 4 * u,
        far = side > 0 ? g.x0 + thief.half + 4 * u : g.x1 - thief.half - 4 * u;
      /* a look to the left, a look to the right */
      for (const d of [1, -1, 1]) {
        all.forEach((p, i) => (p.dir = i % 2 ? d : -d));
        await s.wait(520);
      }
      s.says(watch[1], 'Psst. Now.', 1100, { as: 'mutter' });
      await s.wait(900);
      const seen = new Set();
      let safe = false;
      /* left, right, and up in the air */
      for (const [i, p] of watch.entries())
        tell(p, x => {
          let next = now() + i * 300;
          return x.every(() => {
            if (now() > next && !seen.has(x)) {
              next = now() + rnd(700, 1500);
              x.dir = -x.dir;
            }
            return safe;
          });
        });
      const job = tell(
        thief,
        async x => {
          await x.walk(end, 'sneak');
          await x.duck();
          s.sound('rummage', { x: end, loud: 0.5 });
          s.sound('rustle', { x: end, loud: 0.5 });
          x.item = 'gift';
          await x.wait(1200);
          await x.rise();
          x.loop('carry', { rate: 0.01, item: 'gift' });
          await x.wait(500);
          await x.walk(far, 'carry');
          await x.duck();
          x.item = null;
          await x.wait(700);
          s.sound('thump', { x: far, loud: 0.4 });
          await x.wait(900);
          await x.rise();
          safe = true;
        },
        60000,
      );
      /* whoever he comes past looks the other way */
      s.tick(() => {
        if (safe) return false;
        if (thief.player.id === 'carry')
          for (const p of watch)
            if (!seen.has(p) && Math.abs(p.x - thief.x) < 50 * u) {
              seen.add(p);
              s.says(p, one(['Nice weather.', 'I saw nothing.', 'What goose?', 'La la la.']), 1300, { as: 'mutter' });
              p.dir = -Math.sign(thief.x - p.x) || 1;
            }
        return true;
      });
      await job;
      await s.all([
        tell(thief, x => x.walk(side > 0 ? spots[0] - 58 * u : spots.at(-1) + 58 * u, 'run')),
        ...watch.map(p => tell(p, async x => void (x.dir = -side))),
      ]);
      await s.wait(300);
      s.says(thief, 'What present?', 1300, { as: 'honk' });
      await s.all(
        all.map((p, i) => tell(p, x => x.wait(i * 140).then(() => x.act('laugh' in x.pack.states ? 'laugh' : 'tickle')))),
      );
    },
  }),
  /* brick on brick. It holds, as long as nobody has a tickle in his nose */
  wall: kind('brick', 3, {
    play: async s => {
      const c = crew(s, 7),
        { all, tell } = c,
        u = s.u,
        n = all.length,
        gap = 37,
        low = Math.ceil((Math.sqrt(8 * n + 1) - 1) / 2), // so that every row has one fewer
        spots = await line(s, c, gap, () => 1, 40),
        first = (n - low) >> 1,
        base = all.slice(first, first + low),
        rest = [...all.slice(0, first), ...all.slice(first + low)],
        floor = s.pet.y,
        step = 31 * u,
        rows = [base.map((p, i) => [p, spots[first + i]])];
      while (rest.length) {
        const under = rows.at(-1),
          now_ = rest.splice(0, Math.max(1, under.length - 1));
        rows.push(now_.map((p, i) => [p, (under[i][1] + (under[i + 1] || under[i])[1]) / 2]));
      }
      let down = false;
      const up = [];
      for (const [r, list] of rows.entries()) {
        if (!r) continue;
        for (const [p, x] of list) {
          let on = false;
          up.push(
            tell(p, async q => {
              await q.walk(clamp(x, ...q.range()), 'run').catch(() => {});
              await hop(q, x, floor - r * step, 22 * u, 560);
              q.dir = 1;
              q.loop('stare');
              on = true;
              await q.every(() => down);
              await q.fall((x < (spots[0] + spots.at(-1)) / 2 ? -1 : 1) * rnd(140, 240), -rnd(180, 300));
              q.loop('idle');
            }),
          );
          while (!on) await s.wait(50);
          s.sound('clang', { by: p, x, loud: 0.5, pitch: 0.9 + r * 0.1 });
          await s.wait(260);
        }
      }
      for (const [p] of rows[0]) p.loop('stare');
      await s.wait(500);
      s.says(rows.at(-1)[0][0], 'Solid.', 1300);
      await s.wait(1900);
      /* oh no */
      const nose = s.pickOne('sneezes', base);
      const ah = tell(nose, x => x.play('sneeze', { rate: 0.8 }));
      await s.wait(900);
      down = true;
      s.sound('boom', { x: nose.x, loud: 0.6 });
      s.sound('clatter', { x: nose.x, loud: 0.7 });
      s.shake(4);
      s.react('ouch');
      await s.all([ah, ...up]);
      /* nobody stands in front of anybody */
      const again = [...all].sort((p, q) => p.x - q.x),
        far = ((n - 1) / 2) * 52 * u + 30 * u,
        mid = clamp((spots[0] + spots.at(-1)) / 2, s.ground.x0 + far, Math.max(s.ground.x0 + far, s.ground.x1 - far));
      await s.all(again.map((p, i) => tell(p, x => x.walk(clamp(mid + (i - (n - 1) / 2) * 52 * u, ...x.range())))));
      for (const p of all) {
        p.dir = Math.sign(nose.x - p.x) || 1;
        p.loop('stare');
      }
      await s.wait(900);
      s.says(nose, 'Sorry.', 1500, { as: 'sad' });
      await s.wait(1500);
    },
  }),
  /* a colour goes from one to the next, and back, and faster */
  shimmer: kind('rollo', 3, {
    play: async s => {
      const c = crew(s, 7),
        { all, tell } = c,
        u = s.u,
        n = all.length,
        tints = ['coral', 'amber', 'green', 'teal', 'blue', 'violet', 'pink'];
      await line(s, c, 72, i => (i < n / 2 ? 1 : -1), 40);
      let end = false;
      const jumps = new Map(all.map(p => [p, []]));
      for (const p of all)
        tell(p, async x => {
          x.loop('idle');
          await x.every(() => {
            const l = jumps.get(x),
              t = l.length ? (now() - l[0].at) / l[0].ms : 1;
            x.lane = t < 1 ? -l[0].high * u * hill(t) : 0;
            if (l.length && t >= 1) l.shift();
            return end;
          });
          x.lane = 0;
        });
      const tint = (p, colour, i, ms, high) => {
        p.player.bare = colour ? { colour } : null;
        jumps.get(p).push({ at: now(), ms, high });
        s.sound('pop', { x: p.x, loud: 0.4, pitch: 0.8 + i * 0.14 });
      };
      let gap = 420,
        k = 0;
      for (let round = 0; round < 7; round++) {
        const go = round % 2 ? [...all].reverse() : all;
        for (const [i, p] of go.entries()) {
          tint(p, tints[k % tints.length], i, 340, 9);
          await s.wait(gap);
        }
        k++;
        gap *= 0.7;
        if (round < 3) await s.wait(gap);
      }
      /* and all of them at once */
      all.forEach((p, i) => tint(p, tints[Math.round((i / Math.max(1, n - 1)) * (tints.length - 1))], i, 620, 20));
      s.sound('tada', { loud: 0.5 });
      for (const p of all)
        s.burst(p.x, p.y - p.high, ['#ff7a6b', '#ffb84d', '#6fd08c', '#5aa9f0', '#b48cf2'], 10, 34 * u, 1.6 * u);
      await s.wait(1900);
      for (const [i, p] of all.entries()) {
        tint(p, null, n - i, 340, 6);
        await s.wait(150);
      }
      await s.wait(400);
      end = true;
      await s.wait(60);
      await s.all(
        all.map((p, i) => tell(p, x => x.wait(i * 90).then(() => x.act('laugh' in x.pack.states ? 'laugh' : 'tickle')))),
      );
    },
  }),
  /* it gets dark in the street, and one light after the other goes on. And off again */
  street: kind('nook', 3, {
    play: async s => {
      const c = crew(s, 8),
        { all, tell } = c,
        u = s.u,
        n = all.length;
      await line(s, c, 56, () => 1, 30);
      let night = true;
      const lit = new Set(),
        homes = all.map(p =>
          tell(
            p,
            async x => {
              x.loop('evening', { lit: false });
              await x.every(() => {
                x.player.bare = { lit: lit.has(x) };
                return !night;
              });
              x.player.bare = null;
            },
            60000,
          ),
        );
      s.shade(0.6);
      s.sound('cricket', { loud: 0.4 });
      const click = (p, on) => {
        if (on) lit.add(p);
        else lit.delete(p);
        s.sound('click', { by: p, x: p.x, loud: 0.6, pitch: on ? 1.1 : 0.9 });
      };
      await s.wait(1300);
      for (const p of all) {
        click(p, true);
        await s.wait(480);
      }
      await s.wait(700);
      const last = s.pickOne('last', all);
      s.says(all[0], 'Evening.', 1200, { as: 'hm' });
      await s.wait(1300);
      s.says(all.at(-1), 'Evening.', 1200, { as: 'hm' });
      await s.wait(1500);
      s.sound('yawn', { by: all[n >> 1], x: all[n >> 1].x });
      await s.wait(900);
      for (const p of all) {
        if (p === last) continue;
        click(p, false);
        await s.wait(520);
      }
      s.sound('cricket', { loud: 0.4 });
      await s.wait(1600);
      s.says(
        all.find(p => p !== last),
        'Psst. Your light.',
        1500,
        { as: 'grumble' },
      );
      await s.wait(1700);
      click(last, false);
      await s.wait(1300);
      s.shade(0);
      night = false;
      await s.all(homes);
      await s.all(all.map((p, i) => tell(p, x => x.wait(i * 120).then(() => x.act('waking')))));
    },
  }),
  /* three small clouds are one big one */
  tempest: kind('nimbo', 3, {
    play: async s => {
      const c = crew(s, 6),
        { all, tell } = c,
        u = s.u,
        n = all.length,
        spots = await line(s, c, 62, () => 1, 40),
        mid = (spots[0] + spots.at(-1)) / 2,
        floor = s.pet.y,
        v = s.pet.view,
        high = Math.min(96, (floor - v.y0) / u - 62);
      let phase = 'up',
        mad = false;
      const fly = all.map((p, i) =>
        tell(
          p,
          async x => {
            const off = (i - (n - 1) / 2) * 27 * u,
              lift = (i % 2 ? 12 : 0) * u;
            x.row = i % 2 ? 1 : 2;
            x.air = true;
            x.on = '';
            x.loop('pour');
            s.sound('wisp', { by: x, x: x.x, loud: 0.5 });
            await x.over(
              1500 + i * 120,
              ((a, b) => t => {
                x.x = lerp(a, mid + off, ease(t));
                x.y = lerp(b, floor - high * u - lift, ease(t));
              })(x.x, x.y),
            );
            await x.every(() => {
              const w = now() / 420;
              x.x = mid + off + Math.sin(w) * 2 * u;
              x.y = floor - high * u - lift + Math.sin(w * 1.3 + i) * 1.2 * u;
              if (mad !== (x.player.id === 'storm')) x.loop(mad ? 'storm' : 'pour', { high: true });
              return phase === 'down';
            });
            x.loop('pour');
            await x.over(
              1300 + i * 120,
              ((a, b) => t => {
                x.x = lerp(a, spots[i], ease(t));
                x.y = lerp(b, floor, ease(t));
              })(x.x, x.y),
            );
            x.land(s.ground, x.x);
            x.row = 0;
            x.loop('idle');
          },
          60000,
        ),
      );
      await s.wait(1900 + n * 120);
      s.shade(0.35);
      const wide = Math.max(150 * u, (spots.at(-1) - spots[0]) * 1.1),
        rain = k => {
          for (let i = 0; i < k; i++)
            s.bit(mid + rnd(-0.5, 0.5) * wide, floor - (high + rnd(0, 10)) * u, {
              color: one(['#7fc4ff', '#a8dcff', '#5aa6ee']),
              size: 1.6 * u,
              to: [[-6 * u, high * u, 0.9]],
              ms: rnd(420, 640),
              easing: 'ease-in',
            });
        };
      s.sound('rain', { by: s.pet, x: mid, loud: 0.6 });
      for (let i = 0; i < 9; i++) {
        rain(3 + i * 1.5);
        await s.wait(150);
      }
      s.react('warn');
      mad = true;
      for (let i = 0; i < 3; i++) {
        /* a bolt from below them down to the ground */
        const x0 = mid + rnd(-0.35, 0.35) * wide,
          bolt = s.prop(zigzag(Math.round(high) - 4), x0, floor);
        s.sound('zap', { by: s.pet, x: x0, loud: 0.6 });
        s.burst(x0, floor - 2 * u, ['#fff3a8', '#ffd84d'], 8, 16 * u, 1.4 * u);
        rain(8);
        await s.wait(170);
        bolt.away(120);
        await s.wait(230);
        s.sound('thunder', { by: s.pet, x: x0, loud: 0.7 });
        s.shake(3);
        s.react('ouch', { most: 2 });
        for (let j = 0; j < 7; j++) {
          rain(15);
          await s.wait(130);
        }
      }
      mad = false;
      for (let i = 8; i > 0; i--) {
        rain(i);
        await s.wait(150);
      }
      s.shade(0);
      phase = 'down';
      await s.all(fly);
      s.sound('tada', { loud: 0.4 });
      await s.all(all.map((p, i) => tell(p, x => x.wait(i * 110).then(() => x.act('party', { rate: 1.2 })))));
    },
  }),
  /* one after the other, and back, in pairs, and all of them */
  fountains: kind('moby', 3, {
    play: async s => {
      const c = crew(s, 6),
        { all, tell } = c,
        n = all.length;
      await line(s, c, 78, () => s.pet.dir, 44);
      s.sound('fanfare', { loud: 0.4 });
      await s.wait(900);
      const blow = (p, rate = 1.25) => tell(p, x => x.play('spout', { at: 10, rate }).then(() => x.loop('idle')));
      const turn = async (list, ms, rate) => {
        const l = [];
        for (const [i, p] of list.entries()) {
          l.push(blow(p, rate));
          if (i < list.length - 1) await s.wait(ms);
        }
        await s.all(l);
      };
      await turn(all, 520, 1.3);
      await turn([...all].reverse(), 380, 1.5);
      /* the ones outside, and then the ones in the middle */
      const mid = (n - 1) / 2,
        far = [...new Set(all.map((_, i) => Math.abs(i - mid)))].sort((a, b) => b - a);
      for (const k of far) {
        const l = all.filter((_, i) => Math.abs(i - mid) === k).map(p => blow(p, 1.7));
        await s.wait(1250);
        if (k === far.at(-1)) await s.all(l);
      }
      s.sound('drumroll', { loud: 0.4 });
      await s.wait(900);
      const big = all.map(p => tell(p, x => x.play('spout', { at: 10, rate: 0.8, big: 1.45 }).then(() => x.loop('idle'))));
      await s.wait(500);
      s.sound('tada', { loud: 0.6 });
      s.react('gotcha');
      await s.all(big);
      await s.all(all.map((p, i) => tell(p, x => x.wait(i * 90).then(() => x.act('party', { rate: 1.2 })))));
    },
  }),
  /* round one fire, and every story is taller than the one before */
  taller: kind('cobble', 2, {
    longest: 90000,
    play: async s => {
      const c = crew(s, 4),
        { all, tell } = c,
        n = all.length,
        half = Math.ceil(n / 2);
      await line(s, c, 58, i => (i < half ? 1 : -1), 34);
      s.shade(0.5);
      let teller = null,
        big = 0,
        over = false;
      const fire = all[half - 1],
        sits = all.map(p =>
          tell(
            p,
            async x => {
              x.player.bare = { hush: true, cold: x !== fire };
              x.loop('tale');
              await x.every(() => {
                const hush = teller !== x;
                if (x.player.bare?.hush !== hush || x.player.bare?.big !== big) x.player.bare = { hush, big, cold: x !== fire };
                return over;
              });
              x.player.bare = null;
            },
            80000,
          ),
        );
      s.sound('fire', { x: fire.x, loud: 0.5 });
      await s.wait(1500);
      for (let i = 0; i < 4; i++) {
        teller = all[i % n];
        big = i;
        s.says(
          teller,
          ['I met a dragon once. THIS big.', 'Mine was as big as a house.', 'Mine ate the house.', 'Mine ate yours.'][i],
          2300,
          { as: i % 2 ? 'grunt' : 'hello', pitch: 1 - i * 0.05 },
        );
        await s.wait(2700);
      }
      teller = null;
      await s.wait(1300);
      s.says(all[0], 'It was a small house.', 2000, { as: 'mutter' });
      await s.wait(2300);
      s.shade(0);
      over = true;
      await s.all(sits);
      await s.all(
        all.map((p, i) => tell(p, x => x.wait(i * 100).then(() => x.act('laugh' in x.pack.states ? 'laugh' : 'tickle')))),
      );
    },
  }),
};
