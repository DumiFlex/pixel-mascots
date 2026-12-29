/* The knight and the dragon. Everybody hides behind Gus, who wants to fight it, but the dragon thinks he is a dog, and a lance is
   a very good stick. The dragon himself is drawn in dragon.js. The same shape as the scenes in pranks.js. */
import { clamp } from './rules.js';
import { ease, hill, row } from './util.js';
import { everyone, teller } from './plays.js';
import { is } from './court.js';
import { Dragon, HELD, LOG, Lance, log } from './dragon.js';

/* nose on the ground: this is how he lays it down and picks it up. And how he takes it, playing: right on the point */
const DOWN = { bow: 0.45, hx: -5, hy: 21, nod: -0.3 },
  SNAP = { bow: 1, hx: 0, hy: 3, nod: 0 },
  WIDE = { jaw: 0.9 }, // he opens his mouth for what he takes, and closes it on it
  SNIFF = { bow: 0.3, hx: -6, hy: 25, nod: -0.2 },
  AHEAD = 230; // how much room they need in front of the knight
/* a point of the knight's own drawing on the page. He is drawn looking to the left, with his feet at 38, 56 */
const on = (p, x, y) => [p.x - p.dir * (x - 38) * p.cell, p.y + (y - 56) * p.cell];
const GRIP = [16, 53]; // where he picks it up, see `picks` in his art.js
const wideEnough = p => {
  const { together, unit } = p.world,
    s = together.stage(p, AHEAD * 1.3 * unit);
  return s.x1 - s.x0 > AHEAD * unit;
};

const dragon = {
  lead: p => is('gus')(p) && (!p.world || wideEnough(p)),
  several: true,
  whole: true,
  mood: 2,
  longest: 110000,
  play: async (s, l) => {
    const gus = s.pet,
      u = s.u,
      { world } = s;
    s.star = gus;
    const place = world.together.stage(gus, AHEAD * 1.3 * u);
    if (gus.key !== place.key) await s.jump(place, clamp(gus.x, place.x0 + gus.half, place.x1 - gus.half));
    const tell = teller(s, l),
      others = everyone(s, l).slice(1),
      { x0, x1 } = s.ground,
      /* which side he comes from: where the screen ends, if one of the two does */
      half = gus.x > (x0 + x1) / 2 ? -1 : 1,
      d = !world.exits(s.ground, half) && world.exits(s.ground, -half) ? -half : half,
      side = d > 0 ? x1 : x0,
      sight = world.view((x0 + x1) / 2, s.ground.y - 1),
      end = d > 0 ? Math.max(sight.x1, x1) : Math.min(sight.x0, x0), // of all you can see
      off = end + d * 110 * u, // out of sight
      brink = Math.abs(end - side) > 12 ? side - d * 24 * u : null, // they stand on something shorter: from here he flies
      quiet = q => q.loop(q.pick('quiet')),
      gusTo = id => s.play(id),
      /* how much the crowd behind him takes */
      wide = others.reduce((n, q) => n + q.half * 2, 0),
      free = Math.max(0, x1 - x0 - AHEAD * u - gus.half),
      crowd = Math.min(wide, free),
      /* on a wide screen they all go nearer to where he comes from, or he would be on his way for ages */
      home = side - d * clamp(AHEAD * u + Math.max(0, free - crowd) * 0.6, 0, AHEAD * 1.4 * u);

    /* the ground shakes, but not so that anybody falls over: they all have a part in this */
    const rumble = force => s.shake(2 + 6 * force);

    /* it is heard before it is seen */
    for (const force of [0.35, 0.6, 0.9]) {
      rumble(force);
      if (force > 0.5) for (const q of others) tell(q, x => ((x.dir = d), x.loop(x.pick('scared'))));
      await s.wait(560);
    }
    /* they have been heard: from here on they only tremble, or nobody hears anything else */
    let calm = s.mute(others);
    await s.walk(home, 'run');
    gus.dir = d;
    s.set('stare');
    const line = [...others].sort((a, b) => (b.x - a.x) * d),
      spots = row(line, home - d * (gus.half + (line[0]?.half || 0)) * 0.95, -d, Math.max(1, crowd - gus.half));
    for (const [q, x] of spots)
      tell(q, async p => {
        if (p.key !== s.pet.key) await p.jump(s.ground, clamp(x, ...p.range()));
        else await p.walk(clamp(x, ...p.range()), 'run');
        p.dir = d;
        p.loop(p.pick('scared'));
      });
    s.says(gus, 'A dragon! Stand behind me!', 1900, { as: 'yelp' });
    await gusTo('enguard');
    s.set('guard');

    /* he comes in like something terrible, takes a deep breath, and this is all that comes out */
    const at = on({ x: home, y: gus.y, dir: d, cell: gus.cell }, ...GRIP), // where the lance lies for the knight to pick it up
      it = new Dragon(s, off, -d, [gus, ...others]),
      pole = new Lance(s, [gus]),
      near = it.stand(DOWN, ...HELD, at[0], -d); // and where he stands to put it there
    /* All the way out of sight and back, however far that is from the end of what they stand on */
    const away = async ({ eye = null, rounds, gait = 'gallop' } = {}) => {
        if (gait === 'gallop') await it.up(180);
        else await it.turn(d);
        it.eye = eye;
        const o = { gait, rounds, stop: false },
          to = off + (it.hold === 'log' ? (d * LOG * u) / 2 : 0);
        if (brink === null) return it.go(to, o);
        if ((brink - it.x) * d > 0) await it.go(brink, o);
        await it.flies(to, { out: true, high: it.hold === 'log' ? 20 : 34 });
      },
      back = async (x, { sniffs, ...o } = {}) => {
        it.dir = -d;
        if (brink !== null) {
          await it.flies(brink, { high: it.hold === 'log' ? 20 : 34 });
          if (o.heavy) rumble(0.8);
        }
        if (x !== undefined) await it.run(x, o);
      };
    s.risks.push(() => (it.gone = true));
    s.eyes = () => it.x;
    pole.prop.el.style.zIndex = 6;
    it.eyes = 'wide';
    calm(); // but this is worth a scream
    await s._(back(near + d * 26 * u, { slide: 34, heavy: true }));
    calm = s.mute(others);
    it.eye = gus;
    s.sound('drumroll', { loud: 0.5 });
    await s._(it.to({ wing: 1, nod: 0.35, hy: -4, hx: 5 }, 620));
    await s.wait(420);
    it.to({ wing: 0.2, nod: -0.05, hy: 3, hx: -5 }, 120).then(() => it.jump(4, 200));
    it.says('yip');
    s.says(it.top, 'Woof!', 1100);
    it.eyes = 'look';
    await s.wait(500);
    it.pants = true;
    it.joy = 1;
    await s._(it.to({ wing: 0, nod: 0, hy: 0, hx: 0 }, 300));
    await s.wait(700);

    /* the knight charges, and he can't believe his luck: a stick! */
    it.to({ ...SNAP, ...WIDE, wing: 0.3 }, 300);
    s.set('charge');
    await s.carry(340, () => {});
    it.pants = false;
    /* he runs until the point is between his teeth */
    const from = gus.x,
      [hold] = on({ x: 0, y: 0, dir: d, cell: gus.cell }, 12.5, 33.4),
      meet = it.head(...HELD, { ...it.P, ...SNAP })[0] - hold;
    await s.carry(Math.max(260, (Math.abs(meet - from) / u / 95) * 1000), t => (gus.x = from + (meet - from) * t));
    const take = what => {
      pole.hide();
      it.hold = what;
      it.P.jaw = 0;
      s.sound('snap', { x: it.x });
    };
    take('lance');
    const lost = gusTo('robbed');
    it.eyes = 'wide';
    await s.wait(260);
    /* one pull and it is his */
    await s._(it.to({ bow: 0, hy: -3, nod: 0.15, wing: 0 }, 240));
    it.eyes = 'happy';
    it.flaps = 0.5;
    await s._(it.to({ nod: 0, hy: 0 }, 160));
    await s._(it.jump(7, 260));
    await s._(it.jump(9, 280));
    it.flaps = 0;
    it.eyes = 'look';
    it.eye = gus;
    await s._(lost);
    s.set(gus.pick('quiet'));

    /* he puts it down in front of him, and looks at him, and at it, and at him */
    const drop = async (looks = 1) => {
      await s._(it.to({ sit: 0, ...DOWN }, 380));
      await s.wait(120);
      it.hold = '';
      pole.dir = d;
      pole.show(...it.head(...HELD), -DOWN.nod);
      it.P.jaw = 0.8;
      it.eye = pole;
      await s._(pole.fly(...at, 100, { high: 0, a: 0 }));
      s.sound('clatter', { x: at[0], loud: 0.5 }); // when it is down
      await s._(it.up(260));
      /* a step back from it, so that there is room to throw it */
      await s._(it.go(near + d * 13 * u, { back: true }));
      it.joy = 1;
      await s._(it.sit());
      it.pants = true;
      for (const e of [gus, pole, gus].slice(0, looks)) {
        it.eye = e;
        await s.wait(360);
      }
    };
    const pick = async () => {
      await s.walk(home);
      gus.dir = d;
      const has = gusTo('picks');
      await s.wait(690);
      pole.hide();
      await s._(has);
      it.eye = gus;
    };
    /* away with it. Where it is when he lets go of it is what `hurls` says */
    const hurl = async (x, ms, high) => {
      const has = gusTo('hurls');
      it.joy = 1;
      const ready = it.up(180).then(() => it.go(near + d * 34 * u, { back: true, rounds: 2.9 })).then(() => it.to({ bow: 1, hy: 5 }, 150)); // prettier-ignore
      await s.wait(860);
      pole.dir = d;
      pole.show(...on(gus, 10, 28), 0.5);
      it.eye = pole;
      it.pants = false;
      /* it lands with its point towards him, so that he has it the same way again */
      const lands = s._(pole.fly(x, gus.y - 3 * u, ms, { high, a: -Math.PI * 3 }));
      await s._(ready);
      /* he keeps his head down until it is over him */
      await s.wait(170);
      await s._(it.to({ bow: 0, hy: 0, nod: 0.2 }, 160));
      return { lands, has };
    };
    s.set(gus.pick('quiet'));
    /* the first two steps back to where he stood, so that there is room to put it down */
    const step = s.walk(home);
    await s._(it.go(near, { back: it.x * d < near * d }));
    await step;
    gus.dir = d;
    await drop(3);
    calm();
    for (const q of others) tell(q, x => ((x.dir = d), quiet(x)));
    await pick();
    s.says(gus, 'Shoo!', 1100, { as: 'cross' });
    /* far out of sight, wherever that is. He is round before it is gone, and off as soon as it doesn't come down on his nose */
    const reach = Math.abs(end - gus.x) / u,
      fling = high => hurl(end + d * 60 * u, clamp(700 + reach * 1.1, 1050, 2200), high),
      first = await fling(146),
      after = s._(it.turn(d).then(() => away({ eye: pole })));
    await first.lands;
    pole.hide();
    s.sound('clatter', { x: end, loud: 0.5 });
    await first.has;
    gus.dir = d;
    s.set(gus.pick('quiet'));
    await after;
    await s.wait(500);
    it.hold = 'lance';
    it.flaps = 0.4;
    await s._(back(near, { slide: 20 }));
    it.flaps = 0;
    it.eye = gus;
    await drop();
    await pick();

    /* the oldest trick there is */
    const trick = gusTo('feints');
    it.up().then(() => it.to({ bow: 0.9 }, 220));
    await s.wait(1320);
    it.pants = false;
    /* he is off so fast that he is out of sight before he misses it */
    const search = away();
    await s._(trick);
    s.set('sniggers');
    for (const [i, q] of others.entries())
      tell(q, async x => (await x.wait(i * 140), await x.act('tickle', { rate: 1.2 }), quiet(x)), 3500);
    await s._(search);
    await s.wait(900);
    /* it must be here somewhere: he comes back with his nose on the ground */
    it.joy = 0;
    it.eyes = 'look';
    await s._(back());
    it.dir = -d;
    if (brink === null) Object.assign(it.P, SNIFF);
    else await s._(it.to(SNIFF, 260));
    it.eye = { x: home, y: gus.y };
    it.sniffing = true;
    for (const [far, ms] of [
      [104, 420],
      [84, 300],
      [56, 380],
    ]) {
      await s._(it.go(near + d * far * u, { rounds: 1.8 }));
      await s.wait(ms);
    }
    it.sniffing = false;
    await s._(it.up(280));
    s.says(it.top, '?', 1000);
    it.says('huh');
    it.eye = gus;
    await s._(it.sit());
    await s._(it.to({ nod: 0.22, hx: 3 }, 200));
    await s.wait(600);
    await gusTo('enguard');
    s.set('guard');
    it.joy = 1;
    it.eyes = 'wide';
    it.P.ear = 0.6;
    await s._(it.to({ nod: 0, hx: 0, hy: -3 }, 120));
    await s.wait(380);
    it.eyes = 'look';
    it.P.ear = 0;
    await s._(it.run(near, { slide: 16 }));
    it.eye = gus;

    /* this time it goes where nobody finds it again */
    await s.wait(300);
    const last = await fling(170),
      gone = s._(away({ eye: pole }));
    await s.all([last.lands, last.has]);
    pole.hide();
    gus.dir = d;
    /* he has his triumph to the end, and then it is very quiet */
    const triumph = s.play('proud', { rate: 1.7 });
    await gone;
    await triumph;
    s.set('stare');
    await s.wait(250);
    s.sound('cricket', { loud: 0.6 });
    await s.wait(1300);

    /* and he comes back with something better */
    for (const force of [0.4, 0.7]) {
      rumble(force);
      await s.wait(420);
    }
    it.hold = 'log';
    it.joy = 1;
    const far = near + d * 26 * u;
    await s._(back(far, { slide: 26, heavy: true }));
    it.eye = gus;
    await s.wait(380);
    await s._(it.to({ hy: 9, hx: -4, bow: 0.8 }, 340));
    it.hold = '';
    it.P.jaw = 0.8;
    const wood = s.prop(log(), 0, 0, 'pxm-back'),
      [wx, wy] = it.head(34, 40);
    wood.el.style.transformOrigin = '50% 50%';
    const lay = (x, y) => {
      wood.at(x, y);
      if (d > 0) wood.el.style.transform += ' scaleX(1)';
      else wood.el.style.transform += ' scaleX(-1)';
      wood.el.style.clipPath = '';
    };
    await s.carry(240, t => lay(wx, wy + 8 * u + (gus.y - wy - 8 * u) * t * t));
    rumble(0.8);
    s.sound('knock', { x: wx });
    gus.dir = d;
    await s.carry(200, t => lay(wx, gus.y - 5 * u * hill(t)));
    lay(wx, gus.y);
    await s._(it.to({ hy: 0, hx: 0, bow: 0, jaw: 0 }, 220));
    await s._(it.sit());
    it.pants = true;
    await s.wait(600);
    s.says(gus, 'That is not my lance.', 1800);
    it.pants = false;
    it.joy = 0;
    it.to({ hy: 7, ear: -0.3 }, 400);
    s.wait(450).then(() => it.says('whine'));
    await s.wait(1200);
    it.to({ hy: 0, ear: 0.6 }, 160);
    it.eyes = 'wide';
    it.says('yip');
    s.says(it.top, '!', 800);
    await s.wait(500);
    it.eyes = 'look';
    it.P.ear = 0;
    await s._(away({ rounds: 2.9 }));
    await s.wait(500);
    it.hold = 'lance';
    it.joy = 1;
    await s._(back(near, { slide: 20 }));
    it.eye = gus;
    await drop();
    await pick();

    /* a knight has to admit it */
    s.set('guard');
    s.says(gus, 'Good boy.', 1700);
    await s.wait(700);
    it.pants = false;
    it.eyes = 'happy';
    it.joy = 0.5;
    await s._(it.up());
    await s._(it.go(near));
    await s._(it.sit());
    await s._(it.to({ hy: 13, hx: -6 }, 420));
    s.sound('drumroll', { loud: 0.5 });
    s.shot([gus], it.prop);
    const dubbed = gusTo('dubs');
    for (const ms of [1080, 1370]) {
      await s.wait(ms);
      const [x, y] = it.head(22, 18);
      for (const [i, j] of [
        [-1, -0.4],
        [-0.3, -1],
        [0.8, -0.6],
      ])
        s.bit(x, y, { color: '#fff0a0', size: 2 * u, ms: 420, to: [[i * 13 * u, j * 13 * u, 0]] });
    }
    await s._(dubbed);
    s.endShot();
    const put = gusTo('sheathes').then(() => s.set(gus.pick('quiet')));
    s.sound('fanfare', { loud: 0.7 });
    s.burst(it.x - d * 20 * u, s.ground.y - 80 * u, ['#f2b632', '#ffe48a', '#d62f3f', '#8563d6'], 18, 34 * u, 2 * u);
    it.joy = 1;
    it.flaps = 0.9;
    for (const q of others) tell(q, async x => (await x.act('party', { rate: 1.2 }), quiet(x)), 3200);
    /* he jumps for joy, twice */
    await s._(it.up());
    for (let i = 0; i < 2; i++) await s._(it.jump(15, 380));
    it.flaps = 0;
    /* and there is only one way to say thank you */
    it.eyes = 'look';
    await s._(put);
    it.eye = gus;
    await s._(it.go(near - d * 14 * u));
    await s._(it.to({ hy: 8, hx: -7, bow: 0.7, jaw: 0.6 }, 260));
    it.prop.el.style.zIndex = 6; // his tongue is in front of him
    it.eyes = 'happy';
    it.tongue = 'lick';
    it.lap = -0.6;
    await s.wait(150);
    const wet = gusTo('licked');
    await s.carry(520, t => ((it.lap = -0.6 + 1.5 * ease(t)), (it.P.hy = 8 - 6 * ease(t)), (it.P.bow = 0.7 * (1 - ease(t)))));
    it.tongue = '';
    it.pants = true;
    await s._(it.to({ hy: 0, hx: 0, jaw: 0 }, 220));
    it.prop.el.style.zIndex = '';
    wet.then(() => s.set(gus.pick('quiet')));
    await s.wait(1500);

    /* off he goes, and he doesn't forget his stick */
    it.pants = false;
    it.eyes = 'look';
    s.says(it.top, 'Woof!', 1000);
    it.says('woof');
    await s.wait(700);
    await s._(it.go(far, { back: true }));
    await s._(it.to({ ...WIDE, hy: 14, hx: -4, bow: 0.9 }, 340));
    it.hold = 'log';
    it.P.jaw = 0;
    wood.away(0);
    s.sound('snap', { x: it.x });
    await s._(it.to({ hy: 0, hx: 0, bow: 0 }, 260));
    const leaves = away({ gait: 'trot' }); // the proud way, with a stick like that
    await s.wait(500);
    for (const q of [gus, ...others]) tell(q, async x => (await x.act('hello', { rate: 1.2 }), quiet(x)), 3000);
    await s._(leaves);
    it.leave();
    for (const q of [gus, ...others]) world.count(q, 'dragon');
    await s.wait(500);
  },
};

export const DRAGON = { dragon };
