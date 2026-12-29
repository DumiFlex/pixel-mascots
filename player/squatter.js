/* Somebody sits in the nest, and it isn't him: how he gets it back. The nest itself is in spot.js. */
import { NEST } from './odds.js';
import { clamp, one } from './rules.js';
import { aside, face, flung, shout, take, until } from './pranks.js';

/* out of it with a swing, away from him */
const tossed = (g, away) =>
  g.do(async x => {
    await flung(x, away, 1.1);
    await x.act('failed', { rate: 1.4 });
    if (near(x)) await yields(x, away);
    else x.loop(x.idle());
  }, 9000);
const near = x => {
  const n = x.world.spots.fought;
  return !!n && Math.abs(x.x - n.x) < n.half + x.half + 20 * x.world.unit;
};
/* a few steps away from it, so that there is room for him, and looks at it from there */
const yields = async (x, away) => {
  const n = x.world.spots.fought;
  if (!n) return;
  if (n.has(x)) await n.out(x, away);
  await x.walk(clamp(n.x + away * (n.half + x.half + 22 * x.world.unit), ...x.range()));
  face(x, n);
  x.loop(x.idle());
};
/* each gets the stage, him, the guest, and to which side of the nest he stands */
const TOOLS = {
  /* two warnings, and then he means it */
  sweep: async (s, p, g, side, hits) => {
    const n = s.world.spots.of(p);
    await s._(p.walk(n.x + side * 47 * s.u));
    face(p, n);
    g.do(x => (face(x, p), x.loop(x.pick('scared'))));
    const call = s.play('sweep');
    for (const [i, f] of hits.entries()) {
      await s._(until(p, () => p.player.f >= f || p.player.id !== 'sweep'));
      s.sound('thump', { x: n.x, loud: 0.5 + i * 0.2 });
      if (i < hits.length - 1) g.pet.wobble(0.35 + i * 0.2);
      else if (!s.firm) {
        const gone = tossed(g, -side);
        s.react('laugh');
        await s._(call);
        return s._(gone);
      }
    }
    await s._(call);
  },
  /* right into his ear */
  loud: async (s, p, g, side, hits) => {
    const n = s.world.spots.of(p);
    await s._(p.walk(n.x + side * 62 * s.u));
    face(p, n);
    g.do(x => (face(x, p), x.loop(x.idle())));
    const call = s.play('loud');
    for (const [i, f] of hits.entries()) {
      await s._(until(p, () => p.player.f >= f || p.player.id !== 'loud'));
      if (i < hits.length - 1) {
        g.pet.wobble(0.25 + i * 0.2);
        if (!i) g.do(x => x.loop(x.pick('scared')));
      } else {
        const gone = tossed(g, -side);
        s.react('ouch');
        await s._(call);
        return s._(gone);
      }
    }
  },
  /* he doesn't say anything. He doesn't have to */
  knife: async (s, p, g, side, hits) => {
    const n = s.world.spots.of(p);
    await s._(p.walk(n.x + side * (g.pet.half + 49 * s.u))); // the point stays clear of whoever it is
    face(p, n);
    g.do(x => (face(x, p), x.loop(x.idle())));
    const call = s.play('knife');
    await s._(until(p, () => p.player.f >= hits[0] || p.player.id !== 'knife'));
    g.do(x => x.loop(x.pick('scared')));
    s.react('ouch');
    await s._(until(p, () => p.player.f >= hits[1] || p.player.id !== 'knife'));
    s.says(g.pet, 'I was just leaving.');
    const gone = g.do(async x => {
      await x.wait(700);
      await n.out(x, -side);
      await x.stride(clamp(x.x - side * 90 * s.u, ...x.range()), x.pack.moves.flee || x.pack.moves.run || x.pack.moves.walk);
      face(x, p);
      x.loop(x.pick('scared'));
    }, 9000);
    await s._(call);
    await s._(gone);
  },
};
export const NESTS = {
  squatter: {
    lead: p => !!p.pack.spot?.tools,
    /* whoever is in it, also when he is asleep */
    pick: lead => {
      const n = lead.world.spots.of(lead);
      return n.on && n.sitter && n.sitter !== lead ? [n.sitter] : null;
    },
    play: async (s, q) => {
      const p = s.pet,
        w = s.world,
        n = w.spots.of(p),
        d = p.pack.spot,
        u = s.u;
      let g = null;
      /* you want to see it now: he builds one, and doesn't look for a moment */
      if (!n.sitter || n.sitter === p) {
        [g] = s.invite(true, q);
        if (!g) return;
        g.do(async x => {
          if (x.key !== p.key) await x.jump(p.ground, x.x);
          x.loop(x.idle());
        });
        if (!n.on && !(await s._(n.build(p)))) return;
        await s.wait(900);
        const [a, b] = p.range(),
          k = q.x < n.x ? 1 : -1,
          room = d => (d > 0 ? b - n.x : n.x - a),
          off = room(k) > 80 * u ? k : room(-k) > room(k) ? -k : k;
        await s._(n.out(p, off));
        await s._(p.walk(clamp(n.x + off * 96 * u, a, b)));
        p.dir = off;
        p.loop(p.pick('quiet'));
        await s._(g.do(x => n.enter(x), 12000));
        if (n.sitter !== q) return;
        g.do(x => x.loop(x.pick('quiet')));
        await s.wait(1600);
      }
      if (p.key !== n.key) await s._(p.jump(n.surface, clamp(n.x + (p.x < n.x ? -1 : 1) * 100 * u, ...p.range(n.surface))));
      s.star = p; // what he swings goes in front of whoever is in there
      n.keeps = q;
      s.risks.push(() => {
        if (n.keeps === q) n.keeps = null;
      });
      /* he stands on the side he came from, unless there is no room to swing anything */
      const [a, b] = p.range(),
        d0 = p.x < n.x ? -1 : 1,
        side = n.x + d0 * 74 * u >= a && n.x + d0 * 74 * u <= b ? d0 : -d0,
        far = [n.x + side * (74 * u + p.half), n.x - side * 100 * u];
      face(p, n);
      if (!q.asleep) g ||= s.invite(true, q)[0]; // before the others make room, or it would do that too
      aside(s, Math.min(...far), Math.max(...far));
      await s._(p.glance('notice'));
      s.says(p, one(d.mine), 1800);
      await s.wait(900);
      await s._(p.walk(n.x + side * 64 * u, 'run'));
      face(p, n);
      g ||= s.invite(true, q)[0];
      if (!g || n.sitter !== q) return;
      await s._(shout(p));
      const kind = take(q, s),
        tools = Object.keys(d.tools).filter(k => k !== n.last),
        tool = one(tools);
      n.last = tool;
      if (kind === 'unmoved') await cushion(s, p, g, side);
      else if (kind === 'hide' && Math.random() < 0.5) await vanished(s, p, g, side);
      else if (Math.random() < NEST.spite) return spite(s, p, g, side);
      else {
        if (kind === 'stomp') await stomped(s, p, g, side);
        if (g.here && n.sitter === q) {
          s.shot([p, q], n.front);
          await TOOLS[tool](s, p, g, side, d.tools[tool]);
          s.endShot();
        }
      }
      n.keeps = null;
      if (n.sitter === q && g.here) await s._(g.do(x => yields(x, -side)));
      if (!n.on || (n.sitter && n.sitter !== p)) return;
      w.count(p, 'squatter');
      if (await s._(n.enter(p))) {
        n.rest(p);
        s.says(p, one(d.back), 1800);
        await s.wait(2000);
      }
    },
  },
};
/* a heavy one doesn't like to be shouted at */
async function stomped(s, p, g, side) {
  const id = g.pet.pick('stomp'),
    ms = (g.pet.pack.total(id) / g.pet.pack.fps(id)) * 1000;
  let hit = false;
  p.loop(p.idle());
  g.do(async x => {
    face(x, p);
    x.loop(id);
    await x.wait(ms * 0.4);
    hit = true;
    if (!x.pack.quakes?.[id]) x.world.quake(x, Math.max(0.5, x.pack.heavy || 0));
    await x.wait(ms * 0.6);
    x.loop(x.idle());
  });
  await s._(until(p, () => hit, 3000));
  s.react('ouch');
  await s._(flung(p, side, 0.9));
  await s._(p.act('failed', { rate: 1.4 }));
}
/* nothing gets this one out. So he takes the seat above it */
async function cushion(s, p, g, side) {
  const n = s.world.spots.of(p),
    q = g.pet,
    d = p.pack.spot,
    calm = () => g.do(x => (face(x, p), x.loop(x.pick('unmoved'))));
  calm();
  s.firm = true;
  await TOOLS.sweep(s, p, { ...g, pet: q, do: calm }, side, d.tools.sweep);
  await s._(p.act('snubbed', { rate: 1.3 }));
  const { body } = q.pack,
    top = n.lift(q) + (body.back ?? (body.h - (body.over || 0)) * 0.86) * q.cell;
  await s._(p.walk(n.x + side * (n.half + p.half * 0.75)));
  await s._(p.jump(n.surface, n.x, { high: q.high + 10 * s.u, seat: top, on: q }));
  p.loop(p.pick('quiet'));
  s.says(p, one(d.top), 2200);
  s.react('laugh');
  s.shot([p, q], n.front);
  await s.wait(5200);
  s.endShot();
  /* that is enough. It gets up, and he comes down where he wanted to be all along */
  s.says(q, '…', 900);
  await s.wait(900);
  n.keeps = null;
  const off = g.do(x => yields(x, -side));
  p.loop(p.pick('scared'));
  await s.wait(140);
  await s._(p.jump(n.surface, n.x, { high: 12 * s.u, seat: n.lift(p) }));
  await s._(off);
}
/* it looks as if nobody were in it any more */
async function vanished(s, p, g, side) {
  const n = s.world.spots.of(p),
    q = g.pet,
    id = q.pick('hide');
  let there = false;
  g.do(async x => {
    there = true;
    await x.play(id);
    x.loop(x.idle());
  }, 14000);
  await s._(until(p, () => there, 2000));
  await s.wait(600);
  p.loop(p.pick('thinking'));
  await s.wait(1500);
  s.says(p, 'Hm. Nobody.', 1200);
  await s._(p.walk(n.x + side * (n.half + p.half * 0.75)));
  await s._(p.jump(n.surface, n.x, { high: 40 * s.u, seat: n.lift(q) + q.pack.body.h * q.cell * 0.5, on: q }));
  s.sound('squeak', { by: q, x: q.x });
  s.shot([p, q], n.front);
  s.wait(900).then(() => s.endShot());
  s.react('laugh');
  g.do(x => x.act('tickle', { rate: 1.2 }));
  await s._(flung(p, side, 1));
  await s._(p.act('scared', { rate: 1.3 }));
  n.keeps = null;
  await s._(g.do(x => yields(x, -side)));
}
/* if he can't have it, nobody can */
export async function spite(s, p, g, side) {
  const n = s.world.spots.of(p);
  s.says(p, one(p.pack.spot.spite), 1800);
  g.do(x => (face(x, p), x.loop(x.pick('scared'))));
  await s.wait(700);
  await s._(p.walk(n.x + side * (p.pack.spot.gap + 4) * s.u));
  s.shot([p, g.pet], n.front);
  const apart = n.takeApart(p);
  /* the second pull, and there is nothing left to sit in */
  g.do(async x => {
    await until(p, () => p.player.id === p.pack.spot.apart && p.player.f >= 24, 3000);
    n.keeps = null;
    await n.out(x, -side);
    face(x, p);
    x.loop(x.pick('scared'));
  });
  await s._(apart);
  s.endShot();
  g.do(async x => {
    await x.act('failed', { rate: 1.3 });
    await x.walk(x.room(x.x - side * 60 * s.u));
  });
  s.react('laugh');
  await s._(p.act('done'));
}
