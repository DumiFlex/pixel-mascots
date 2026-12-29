/* What somebody does with the others who doesn't see any of them, and would never admit it. Same shape as the scenes in pranks.js.
   The one who starts them has the drawings for it (greet, who, bonk, spat, lamp); who else is in it doesn't matter to him. */
import { clamp, one } from './rules.js';
import { ease, lerp } from './util.js';
import { aside, face, until } from './pranks.js';

const has = (p, state) => !!p.pack.states[state],
  dark = p => !!p.pack.anims.bonk && !!p.pack.anims.who,
  /* pixels in a second, on its own legs */
  pace = (p, m) => m.speed * p.cell * p.pack.fps(m.id),
  huff = p => p.act(has(p, 'snubbed') ? 'snubbed' : 'failed'),
  says = async (s, p, text, ms = 2000) => {
    p.say(text, null, ms);
    s.voice(p);
    await s.wait(ms);
  };
/* somebody's name in a text, in any language */
const with$ = (s, text, name) => s.world.line(text).replace('$', () => name);
/* anybody's name but this one's: rather of somebody who is here */
const wrong = (s, ...not) => {
  const free = l => l.map(p => p.name).filter(n => !not.includes(n)),
    here = free(s.world.pets.filter(p => p !== s.pet)),
    all = free(s.world.packs.filter(p => !s.world.pets.some(x => x.pack === p)));
  return one(here.length ? here : all) || 'Carl';
};
/* in step with somebody else's walk: its own legs, as much faster or slower as it takes */
const keepUp = (p, to, v) => {
  const m = p.pack.moves.walk,
    d = Math.sign(to - p.x) || 1;
  p.dir = d;
  p.loop(m.id, { rate: v / pace(p, m) });
  return p.each(n => {
    p.x += d * Math.min(Math.abs(to - p.x), m.speed * p.cell * n);
    return Math.abs(to - p.x) < 1;
  });
};
/* where it was hit, a few drops */
const splat = (s, q) => {
  s.sound('splat', { x: q.x });
  s.burst(q.x, q.y - q.high * 0.55, ['#6fae8f', '#b9ecc8', '#ffffff'], 9, 26 * s.u, 2 * s.u);
};
const BALL = { w: 3, h: 2, px: ['#b9ecc8', '#ffffff', '#b9ecc8', '#6fae8f', '#b9ecc8', '#6fae8f'] };

export const BLIND = {
  /* somebody has to go first */
  lead: {
    lead: p => !!p.pack.pranks?.lead && dark(p),
    several: true,
    mood: 1,
    play: async (s, l) => {
      const p = s.pet,
        u = s.u;
      await s.gather(l);
      const [a, b] = p.range(),
        left = l.filter(g => g.pet.x < p.x).length,
        d = left > l.length / 2 || (left === l.length / 2 && p.x < (a + b) / 2) ? 1 : -1, // with most of them behind him
        file = [...l].sort((g, h) => (h.pet.x - g.pet.x) * d);
      /* nose to tail: how far behind him each of them is. Who doesn't fit on here any more watches */
      const back = [];
      let at = p.half;
      for (const g of file) {
        back.push(at + g.pet.half + (back.length ? 5 : 11) * u); // room for his nose when he turns round
        at = back.at(-1) + g.pet.half;
      }
      while (file.length > 1 && b - a - at < 60 * u) {
        const out = file.pop();
        at = back.pop() - out.pet.half;
        out.do(x => x.loop(x.idle()));
      }
      const wall = (d > 0 ? b : a) - d * 7 * p.cell, // his nose is there before the rest of him
        far = clamp(b - a - at, 30 * u, 230 * u),
        start = wall - d * far,
        lines = file.map((g, i) =>
          g.do(async x => {
            await x.walk(clamp(start - d * back[i], ...x.range()));
            x.dir = d;
            x.loop(x.idle());
          }),
        );
      await s.walk(start);
      await s.all(lines);
      p.dir = -d;
      s.set('idle');
      await says(s, p, 'Everybody behind me. I know the way.', 2300);
      p.dir = d;
      const v = pace(p, p.pack.moves.walk);
      let there = false;
      const come = file.map((g, i) =>
        g.do(async x => {
          await x.wait(180 + i * 140);
          await keepUp(x, clamp(wall - d * back[i], ...x.range()), v);
          x.loop(x.idle());
          await x.each(() => there);
          /* and into the back of the one in front, one after the other */
          await x.wait(i * 150);
          const x0 = x.x;
          s.sound('knock', { x: x0, loud: 0.5 });
          await x.over(220, t => {
            x.x = x0 + d * 6 * u * Math.sin(Math.PI * t);
          });
          x.x = x0;
          await x.act('scared', { rate: 1.6 });
          x.loop(x.idle());
        }, 30000),
      );
      await s._(keepUp(p, wall, v));
      there = true;
      await s.play('bonk');
      await s.all(come);
      p.dir = -d;
      s.set('idle');
      await says(s, p, 'So. Here we are.', 1700);
      const [first] = file;
      if (first?.here) {
        s.says(first.pet, 'This is a wall.', 1700);
        await s.wait(1900);
        await says(s, p, 'And what a wall!', 1700);
      }
      file.forEach((g, i) => g.do(async x => (await x.wait(i * 220), await huff(x))));
      await s.play('proud');
      s.world.count(p, 'guided');
    },
  },
  /* he never forgets a face. He hasn't seen one either */
  mistaken: {
    lead: p => !!p.pack.pranks?.mistaken && dark(p),
    mood: 0,
    play: async (s, q) => {
      const p = s.pet,
        u = p.cell,
        [g] = s.invite(true, q);
      if (!g) return;
      const name = wrong(s, p.name, q.name),
        [a, b] = p.range(),
        gap = q.half + p.half + 8 * u,
        room = gap + p.half + 46 * u; // for the lamp behind him, later on
      let side = Math.sign(p.x - q.x) || 1;
      if (side > 0 ? q.x + room > b : q.x - room < a) side = -side;
      const spot = clamp(q.x, side > 0 ? a : a + room, side > 0 ? b - room : b);
      aside(s, Math.min(spot - side * q.half, spot + side * room), Math.max(spot - side * q.half, spot + side * room));
      const ready = g.do(async x => {
        if (x.key !== p.key) await x.jump(s.ground, spot);
        if (Math.abs(x.x - spot) > 2) await x.walk(spot);
        x.dir = side;
        x.loop(x.idle());
      }, 15000);
      await s._(ready);
      await s.walk(clamp(q.x + side * gap, a, b));
      p.dir = -side;
      s.set('idle');
      await says(s, p, with$(s, 'Good day, $!', name), 1700);
      s.says(q, with$(s, 'I am $.', q.name), 1600);
      await s.wait(1700);
      /* so he makes sure */
      g.do(async x => {
        x.loop(x.pick('scared'), { rate: 0.6 });
        await x.wait(3600);
        x.loop(x.idle());
      });
      await s.play('who');
      await says(s, p, with$(s, 'Yes. $. You have changed.', name), 2300);
      await s._(g.do(x => x.act('thinking', { rate: 1.3 })));
      s.says(q, 'I give up.', 1500);
      await s.wait(1700);
      await says(s, p, with$(s, 'And if you see $, say hello.', q.name), 2200);
      g.do(async x => {
        await huff(x);
        face(x, p);
        x.loop(x.idle());
      });
      /* there is somebody else over there */
      p.dir = side;
      s.set('lamp');
      await s.wait(1900);
      s.says(p, with$(s, '$! There you are.', q.name), 2300);
      await s.wait(2500);
      s.react('laugh');
      await s._(g.do(x => x.act(s.luck('takes it') < 0.5 ? 'done' : 'failed')));
      await s.wait(600);
      s.world.count(p, 'mistaken');
    },
  },
  /* he has had enough of somebody, and lets them know. Roughly in their direction */
  stray: {
    lead: p => !!p.pack.pranks?.stray && dark(p) && has(p, 'snubbed'),
    mood: -1,
    play: async (s, q) => {
      const p = s.pet,
        u = p.cell,
        [g] = s.invite(true, q);
      if (!g) return;
      const [a, b] = p.range();
      if (q.key !== p.key) await s._(g.do(x => x.jump(p.ground, x.x)));
      const near = p.half + q.half + 16 * u;
      if (Math.abs(q.x - p.x) < near) {
        const d = Math.sign(q.x - p.x) || 1,
          to = q.x - d * near;
        await s.walk(clamp(to >= a && to <= b ? to : q.x + d * near, a, b));
      }
      const side = Math.sign(q.x - p.x) || 1; // that's where they are
      g.do(async x => {
        face(x, p);
        x.loop(x.idle());
        await x.wait(4000);
      });
      p.dir = side;
      s.set('idle');
      await says(s, p, 'You there! I have had enough.', 2100);
      p.dir = -side; // and that's where he thinks they are
      s.set('stare');
      await s.wait(700);
      const other = s
          .invite(false)
          .filter(o => o.pet !== q && (o.pet.x - p.x) * side < 0 && o.pet.key === p.key)
          .sort((x, y) => Math.abs(x.pet.x - p.x) - Math.abs(y.pet.x - p.x))[0],
        act = s.play('spat');
      /* his own drawing lets go of it after so many frames */
      await s._(until(p, () => p.player.f >= 32, 4000));
      const x0 = p.x - side * 52 * u,
        y0 = p.y - 16 * u,
        ball = s.prop(BALL, x0, y0, '', { cell: u });
      const fly = (from, to, y1, ms, hop = 0) =>
        s.carry(ms, t => ball.at(lerp(from, to, t), lerp(y0, y1, t) - hop * u * Math.sin(Math.PI * t)));
      if (other && Math.abs(other.pet.x - p.x) > 52 * u) {
        const o = other.pet;
        await fly(x0, o.x + side * o.half * 0.5, o.y - o.high * 0.5, clamp(Math.abs(o.x - x0) / u, 60, 500) * 3, 8);
        ball.away(0);
        splat(s, o);
        const wet = other.do(async x => {
          await x.act('scared', { rate: 1.3 });
          face(x, p);
          await huff(x);
        });
        await s._(act);
        await says(s, p, 'Let that be a lesson to you.', 2000);
        g.do(x => x.act('done', { rate: 1.2 }));
        await s._(wet);
        s.world.together.bond(p, o, -1);
      } else {
        /* nobody there: out at this side of the window, and in again at the other */
        const v = p.view,
          end = side > 0 ? v.x0 - 20 : v.x1 + 20,
          start = side > 0 ? v.x1 + 20 : v.x0 - 20;
        await fly(x0, end, y0 - 14 * u, 900);
        await s._(act);
        await says(s, p, 'Let that be a lesson to you.', 2000);
        s.sound('whoosh', { x: start });
        g.do(async x => {
          x.dir = side;
          x.loop(x.pick('scared'));
          await x.wait(1100);
          face(x, p);
        });
        await s.carry(1100, t => ball.at(lerp(start, p.x + side * p.half * 0.4, t), lerp(y0 - 40 * u, p.y - 30 * u, ease(t))));
        ball.away(0);
        splat(s, p);
        await s.play('ruffle');
        p.dir = side;
        await says(s, p, 'Who was that?', 1800);
        await s._(g.do(x => x.act('done', { rate: 1.2 })));
      }
      s.world.count(p, 'strayed');
    },
  },
  /* blind man's buff. He doesn't need the blindfold, he says */
  buff: {
    lead: p => !!p.pack.pranks?.buff && dark(p),
    several: true,
    mood: 1,
    play: async (s, l) => {
      const p = s.pet,
        u = p.cell;
      await s.gather(l);
      const [a, b] = p.range();
      await says(s, p, 'I am it. No peeking!', 1900);
      /* they go on tiptoe, all of them somewhere else */
      p.dir = p.x < (a + b) / 2 ? -1 : 1;
      s.set('hum');
      const calm = x => x.pack.moves.sneak || x.pack.moves.walk;
      await s.all(
        l.map((g, i) =>
          g.do(async x => {
            await x.wait(i * 260);
            const to = clamp(x.x + (Math.sign(x.x - p.x) || (i % 2 ? 1 : -1)) * (14 + 10 * i) * s.u, ...x.range());
            await x.stride(to, calm(x));
            face(x, p);
            x.loop(x.pick('quiet'));
          }, 9000),
        ),
      );
      await says(s, p, 'Ready or not!', 1300);
      /* the first one he finds */
      const found = [...l]
        .filter(g => g.here && g.pet.key === p.key)
        .sort((g, h) => Math.abs(g.pet.x - p.x) - Math.abs(h.pet.x - p.x));
      for (const g of found.slice(0, 2)) {
        const q = g.pet,
          side = Math.sign(p.x - q.x) || 1;
        await s._(p.stride(clamp(q.x + side * (q.half + p.half + 5 * u), a, b), p.pack.moves.sneak || p.pack.moves.walk));
        p.dir = -side;
        g.do(async x => {
          x.loop(x.pick('scared'), { rate: 0.7 });
          await x.wait(4200);
          x.loop(x.pick('quiet'));
        });
        await s.play('who');
        await says(s, p, g === found[0] ? 'Hm. A cushion.' : 'Somebody left a coat here.', 2000);
        await s.wait(200);
      }
      /* and then he is sure */
      const [far] = found.slice(-1),
        d = far && far.pet.x < p.x ? 1 : -1, // away from them
        wall = (d > 0 ? b : a) - d * 7 * u;
      if (Math.abs(wall - p.x) > 260 * s.u) await s._(p.stride(p.x + d * 200 * s.u, p.pack.moves.walk));
      else await s._(p.stride(wall, p.pack.moves.walk));
      p.dir = d;
      await s.play('bonk');
      s.set('nuzzle');
      s.says(p, with$(s, 'Got you, $!', wrong(s)), 2300);
      await s.wait(900);
      l.forEach((g, i) => g.do(async x => (await x.wait(i * 240), face(x, p), await x.act('done'))));
      await s.wait(1700);
      await says(s, p, 'You are very quiet today.', 2100);
      await s.play('proud');
      s.world.count(p, 'buffed');
    },
  },
};
