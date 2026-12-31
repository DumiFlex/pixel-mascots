/* What somebody does with the others who hears everything, has a tail for a pillow, and lives among wires. Same shape as the
   scenes in pranks.js. The one who starts them has the drawings for it (listen, unfinished, tailrest); who else is in it can be
   anybody. */
import { clamp } from './rules.js';
import { ease, hill, lerp } from './util.js';
import { aside, face } from './pranks.js';

const has = (p, state) => !!p.pack.states[state],
  soft = p => !!p.pack.anims.tailrest && !!p.pack.anims.listen,
  huff = p => p.act(has(p, 'snubbed') ? 'snubbed' : 'failed'),
  calm = p => p.pack.moves.sneak || p.pack.moves.walk,
  says = async (s, p, text, ms = 1900) => {
    p.say(text, null, ms);
    s.voice(p);
    await s.wait(ms);
  };

/* A wire that hangs between two points, in whole pixels, with its outline. Gives its pixels in a picture of w by h, and where on
   it something is that has come so far, 0 to 1 */
const WIRES = [
  ['#8b62e0', '#c9b2ff'],
  ['#3fa7a0', '#9be8dc'],
  ['#e08a3c', '#ffcf94'],
  ['#d9588c', '#ffb0cf'],
  ['#5b8cff', '#b4ccff'],
];
const wire = (w, h, [x0, y0], [x1, y1], [base, light]) => {
  const far = Math.abs(x1 - x0),
    sag = clamp(far / 5, Math.min(3, far), 12),
    path = t => [lerp(x0, x1, t), lerp(y0, y1, t) + sag * hill(t)],
    px = Array(w * h).fill(null),
    n = Math.ceil(far + Math.abs(y1 - y0)) * 3 + 2,
    dots = Array.from({ length: n }, (_, i) => path(i / (n - 1)).map(Math.round)),
    dot = (r, c) => {
      for (const [x, y] of dots)
        for (let v = -r; v <= r; v++)
          for (let u = -r; u <= r; u++)
            if (Math.abs(u) + Math.abs(v) <= r + (r > 1 ? 1 : 0) && x + u >= 0 && x + u < w && y + v >= 0 && y + v < h)
              px[(y + v) * w + x + u] = c;
    };
  dot(2, '#17131f');
  dot(1, base);
  for (const [x, y] of dots) if (x >= 0 && x < w && y > 0 && y <= h) px[(y - 1) * w + x] = light;
  return { px, path };
};
/* One he has for the two of them. It runs out of his paws to the first, and then the other end goes to the second: pull(k), k
   from 0 to 1, and back again. In pixels, from a corner that has room for all of it */
const cable = (s, p, q, next, port, colours) => {
  const u = s.u,
    all = [port(p, q), port(q, next), port(next, q)],
    x = Math.min(...all.map(a => a[0])) - 4 * u,
    y = Math.min(...all.map(a => a[1])) - 4 * u,
    [from, a, b] = all.map(([v, w]) => [(v - x) / u, (w - y) / u]),
    w = Math.ceil(Math.max(from[0], a[0], b[0])) + 4,
    h = Math.ceil(Math.max(from[1], a[1], b[1])) + 16,
    mid = (k, c, d) => [lerp(c[0], d[0], k), lerp(c[1], d[1], k)],
    draw = k => wire(w, h, mid(ease(clamp(k / 0.6, 0, 1)), from, a), mid(ease(clamp((k - 0.5) / 0.5, 0, 1)), from, b), colours),
    prop = s.prop({ w, h, px: draw(0).px }, x + (w * u) / 2, y + h * u, '', { of: [q, next] }),
    { path } = draw(1);
  return {
    q,
    next,
    pull: k => prop.show(draw(k).px),
    away: () => prop.away(0),
    at: t => [x + path(t)[0] * u, y + path(t)[1] * u],
  };
};
const SPARK = { w: 5, h: 5, px: [...'..y...ywy.ywwwy.ywy...y..'].map(c => ({ y: '#ffd45e', w: '#ffffff' })[c] || null) };
/* what everybody is in there, one after the other */
const PARTS = [
  'You are the model.',
  'You are the prompt. Keep it short.',
  'You are the noise.',
  'You just load.',
  "You are the seed. Don't change.",
  'You are the step everybody forgets.',
  'You are an upscaler. Grow a little.',
  'You were red a moment ago.',
];

export const DROWSY = {
  /* everybody is a box, and he has the wires for it */
  wiring: {
    lead: p => !!p.pack.pranks?.wiring && soft(p),
    several: true,
    mood: 1,
    longest: 60000,
    play: async (s, l) => {
      const p = s.pet,
        u = s.u;
      await s.gather(l, 14 * u);
      const left = l.filter(g => g.pet.x < p.x),
        right = l.filter(g => g.pet.x >= p.x),
        /* he goes to the end that is nearer, and they go on from there without him in between */
        d = left.length <= right.length ? -1 : 1,
        near = d < 0 ? left : right,
        /* the nearer ones step over to where he stood */
        file = [...l].sort((a, b) => (a.pet.x - b.pet.x) * -d);
      await says(s, p, 'Stand still, please. I have to connect you.', 2200);
      if (near.length) {
        const spots = file.map(g => g.pet.x).concat(p.x);
        spots.sort((a, b) => (a - b) * -d);
        const [mine, ...rest] = spots;
        await s.all([
          s._(p.walk(clamp(mine, ...p.range()))),
          ...file.map((g, i) => g.do(async x => (await x.walk(clamp(rest[i], ...x.range())), x.loop(x.idle())), 9000)),
        ]);
      }
      p.dir = -d;
      file.forEach(g => g.do(async x => (face(x, p), x.loop(x.idle()))));
      /* from the far end to him: whoever stands there is where it begins */
      const chain = [...file].reverse(),
        port = (q, to) => [q.x + Math.sign(to.x - q.x) * q.half * 0.62, q.y - Math.min(q.high * 0.42, 17 * u)],
        wires = [];
      s.set('ears');
      for (const [i, g] of chain.entries()) {
        if (!g.here) continue;
        const q = g.pet,
          next = chain.slice(i + 1).find(o => o.here)?.pet || p,
          w = cable(s, p, q, next, port, WIRES[i % WIRES.length]);
        s.sound('whoosh', { x: p.x, loud: 0.4 });
        await s.carry(460, w.pull);
        s.sound('snap', { x: q.x });
        wires.push(w);
        s.says(p, PARTS[i % PARTS.length], 1250);
        await s.wait(chain.length > 5 ? 700 : 1100);
      }
      await says(s, p, 'And I am the output. I just have to wait.', 2100);
      s.set('idle');
      s.sound('tick');
      /* a spark goes along, and everybody it comes to has to do something */
      const first = chain.find(g => g.here);
      if (first) await s._(first.do(x => x.act('writing', { rate: 1.6 }), 2600));
      for (const w of wires) {
        const spark = s.prop(SPARK, ...w.at(0), '', { of: [w.q, w.next] });
        s.sound('whirr', { x: w.q.x, loud: 0.5 });
        await s.carry(clamp(Math.abs(w.at(1)[0] - w.at(0)[0]) * 5, 260, 900), t => {
          const [x, y] = w.at(t);
          spark.at(x, y + 2.5 * u);
        });
        spark.away(0);
        const g = chain.find(o => o.pet === w.next);
        if (!g?.here) continue;
        g.do(async x => (await x.act(has(x, 'thinking') ? 'thinking' : 'done', { rate: 1.7 }), x.loop(x.idle())), 3000);
        await s.wait(620);
      }
      if (s.luck('works') < 0.6) {
        /* there it is */
        s.sound('tada');
        s.says(p, 'Four hundred and seven tries. This is the one.', 2600);
        l.forEach((g, i) => g.do(async x => (await x.wait(500 + i * 160), await x.act('party'))));
        await s.play('proud');
      } else {
        await s.play('drop');
        s.set('sleep');
        await s.wait(1500);
        l.forEach((g, i) => g.do(async x => (await x.wait(i * 180), await huff(x))));
        await s.wait(1900);
        await s._(p.act('waking', { rate: 1.3 }));
        await says(s, p, 'Is it done? I heard nothing.', 2000);
      }
      s.sound('unknot');
      await s.carry(460, t => wires.forEach(w => w.pull(1 - t)));
      for (const w of wires) w.away();
      s.world.count(p, 'wired');
    },
  },
  /* a tail like that is room for everybody. Only it has dreams of its own */
  pillow: {
    lead: p => !!p.pack.pranks?.pillow && soft(p),
    several: true,
    mood: 1,
    longest: 50000,
    play: async (s, l) => {
      const p = s.pet;
      await s.gather(l);
      await says(s, p, 'Is anybody else tired? There is room.', 2100);
      s.set('tailrest');
      /* close together, each against the one before */
      const side = [-1, 1].map(d => l.filter(g => (g.pet.x - p.x) * d > 0).sort((a, b) => (a.pet.x - b.pet.x) * d)),
        beds = side.flatMap((file, i) => {
          let at = p.x,
            was = p;
          return file.map(g => {
            at += (i ? 1 : -1) * (was.half + g.pet.half) * 0.86;
            was = g.pet;
            return [g, at];
          });
        });
      await s.all(
        beds.map(([g, at], i) =>
          g.do(async x => {
            await x.wait(400 + i * 320);
            await x.walk(clamp(at, ...x.range()));
            face(x, p);
            x.loop(x.pick('asleep'));
          }, 12000),
        ),
      );
      s.set('sleep');
      const quiet = s.mute([p, ...l.map(g => g.pet)]);
      let beat = 0,
        asleep = true;
      s.every(720, () => {
        const all = [p, ...l.map(g => g.pet)],
          q = all[beat++ % all.length];
        if (asleep) s.sound('snooze', { by: q, x: q.x, loud: 0.5, pitch: 2 ** (((q.pack.sounds?.tone ?? 57) - 57) / 24) });
      });
      await s.wait(4600);
      /* noodles. In a dream the tail is awake */
      s.set('chew');
      await s.wait(2600);
      s.sound('flap');
      /* the one beside it is pushed, and so on, to both sides */
      await s.all(
        side.flatMap((file, i) =>
          file.map((g, n) =>
            g.do(async x => {
              await x.wait(n * 210);
              if (n < 2) s.sound('boing', { x: x.x, loud: 0.6 });
              await x.fall((i ? 1 : -1) * 70, -300);
              await x.act('waking', { rate: 1.5 });
              face(x, p);
              x.loop(x.idle());
            }, 9000),
          ),
        ),
      );
      asleep = false;
      quiet();
      s.set('sleep');
      l.forEach((g, i) => g.do(async x => (await x.wait(300 + i * 220), await huff(x), x.loop(x.idle()))));
      await s.wait(2500);
      await s._(p.act('waking', { rate: 1.2 }));
      await says(s, p, 'Why is everybody up? Did something happen?', 2300);
      await s.play('plump');
      s.world.count(p, 'pillowed');
    },
  },
  /* nobody has ever crept past him. That one's stomach, on the other hand */
  overhear: {
    lead: p => !!p.pack.pranks?.overhear && soft(p),
    mood: 1,
    longest: 50000,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        [g] = s.invite(true, q);
      if (!g) return;
      const [a, b] = p.range();
      if (q.key !== p.key) await s._(g.do(x => x.jump(p.ground, x.x)));
      const away = Math.sign(q.x - p.x) || 1,
        /* where there is more room to creep off to */
        d = away > 0 ? (b - q.x > 40 * u || p.x - a < 60 * u ? 1 : -1) : q.x - a > 40 * u || b - p.x < 60 * u ? -1 : 1,
        start = clamp(q.x + d * (p.half + q.half + 6 * u) * (d === away ? 0 : 1), a, b),
        far = clamp(p.x + d * (p.half + q.half + 130 * u), a, b);
      aside(s, Math.min(p.x, far) - p.half, Math.max(p.x, far) + p.half);
      if (d !== away) await s._(g.do(x => x.walk(clamp(p.x + d * (p.half + x.half + 6 * u), a, b))));
      p.dir = d;
      g.do(async x => (face(x, p), x.loop(x.idle())));
      s.set('ears');
      await says(s, p, 'You had soup.', 1600);
      await s._(g.do(x => x.act('scared', { rate: 1.3 }), 4000));
      /* so that one would rather be somewhere else */
      const steps = g.do(async x => {
        const x0 = x.x || start,
          to = lerp(x0, far, 0.55);
        await x.stride(to, calm(x));
        x.loop(x.pick('quiet'));
      }, 9000);
      s.set('listen');
      await s.wait(700);
      s.says(p, 'Left foot.', 1100);
      await s.wait(1300);
      s.says(p, 'Right foot. That is the heavy one.', 1700);
      await s._(steps);
      await s.wait(700);
      s.set('ears');
      await says(s, p, 'Now you have stopped.', 1700);
      await s._(g.do(async x => (await x.stride(far, calm(x)), face(x, p), x.loop(x.pick('quiet'))), 9000));
      await says(s, p, "You are holding your breath. Don't, that is loud.", 2300);
      await s._(g.do(x => x.act('failed', { rate: 1.3 }), 4000));
      await says(s, p, 'And that is your heart. It is a good one.', 2200);
      /* boom, boom. There is a song in it */
      const near = g.do(async x => {
        await x.walk(clamp(p.x + d * (p.half + x.half + 8 * u), a, b));
        face(x, p);
        x.loop(x.pick(has(x, 'nod') ? 'nod' : 'party'));
        await x.wait(3600);
        await x.act('done');
      }, 14000);
      s.set('nod');
      let n = 0;
      s.every(420, () => {
        if (n++ < 14) s.sound('drum', { loud: n % 2 ? 0.7 : 0.4 });
      });
      await s._(near);
      await s.play('hearts');
      s.world.count(p, 'overheard');
    },
  },
};
