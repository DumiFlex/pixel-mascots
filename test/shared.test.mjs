/* The same scene on two screens: one is wide and one narrow, everybody stands somewhere else and has another name there, and
   still the same ones win, fall and sneeze. */
import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { luckOf } from '../player/rules.js';
import { planRace } from '../player/together.js';

const { createStage, packs } = createRequire(import.meta.url)('../opencode/packs/stage.cjs');
const flush = () => new Promise(ok => setImmediate(ok)),
  real = performance.now;
let time = 1e6;
mock.timers.enable({ apis: ['setTimeout'] });

/* mine: who lives here.   guests: [code, pack] */
async function screen(t, mine, guests, wide, host = false) {
  performance.now = () => time;
  const box = {
      isConnected: true,
      contains: () => false,
      getBoundingClientRect: () => ({ left: 0, right: wide, top: 386, bottom: 400, width: wide, height: 14 }),
    },
    stage = createStage({
      packs,
      key: `s${Math.random()}`,
      kept: { save: { met: mine }, settings: { pets: mine, places: ['box'], wander: 'off', eggs: false } },
      letters: { w: 7, h: 16, most: 30 },
      density: 1,
      places: [{ id: 'box', elements: () => [box] }],
      defaults: { places: ['box'] },
      screens: () => [{ x0: 0, y0: 0, x1: wide, y1: 400 }],
      onOpen() {},
    }),
    beat = () => stage.beat({ width: wide, height: 400 }),
    asked = [];
  t.after(() => {
    stage.stop();
    performance.now = real;
  });
  beat();
  await flush();
  const w = stage.store.world;
  for (const [code, pack] of guests) w.welcome(`${pack}@${code}`, pack);
  w.together.room = {
    ids: [mine[0], ...guests.map(([c, p]) => `${p}@${c}`)],
    host,
    start: (id, lead, cast) => asked.push([id, lead.id, cast.map(p => p.id)]),
  };
  return { w, beat, asked, many: mine.length + guests.length };
}
const idle = l => l.every(x => x.w.pets.length === x.many && x.w.pets.every(p => !p.busy && !p.silent && !p.air));
async function go(ms, l, until = () => false) {
  for (const end = time + ms; time < end && !until();) {
    time += 50;
    mock.timers.tick(50);
    for (const x of l) x.beat();
    await flush();
  }
}

test('luck is the same for the same number, and fair', () => {
  assert.equal(luckOf(7, 'pace:1'), luckOf(7, 'pace:1'));
  assert.notEqual(luckOf(7, 'pace:1'), luckOf(8, 'pace:1'));
  const l = Array.from({ length: 4000 }, (_, i) => luckOf(i * 7919, 'save::1'));
  assert.ok(l.every(x => x >= 0 && x < 1));
  assert.ok(Math.abs(l.filter(x => x < 0.42).length / 4000 - 0.42) < 0.03);
});

/* somebody may be in the middle of something, then they ask again */
const ask = (id, l, luck) =>
  l.forEach(async x => {
    while (!(await x.w.together.perform(id, x.cast, luck)));
  });
const pets = (a, b) => [a.cast, b.cast].map((l, i) => l.map(id => [a, b][i].w.pets.find(p => p.id === id)));
for (const luck of [3, 77, 4242]) {
  test(`shots at the goal with luck ${luck} go the same way on both screens`, async t => {
    const a = await screen(t, ['bruno'], [['g', 'gus'], ['b', 'brick']], 1700, true), // prettier-ignore
      b = await screen(t, ['gus', 'nook'], [['a', 'bruno'], ['b', 'brick']], 1200); // prettier-ignore
    await go(9000, [a, b]);
    a.cast = ['bruno', 'gus@g', 'brick@b'];
    b.cast = ['bruno@a', 'gus', 'brick@b'];
    const log = [[], []];
    for (const [i, x] of [a, b].entries()) {
      const { count } = x.w;
      x.w.count = (p, what, ...m) => {
        if (['goals', 'saves', 'goal'].includes(what)) log[i].push(`${what} ${x.cast.indexOf(p.id)}`);
        return count.call(x.w, p, what, ...m);
      };
    }
    ask('goal', [a, b], luck);
    const leads = pets(a, b).map(l => l[0]);
    await go(60000, [a, b], () => leads.every(p => p.scene?.shared));
    assert.ok(leads.every(p => p.scene?.shared));
    await go(90000, [a, b], () => leads.every(p => !p.scene?.open));
    assert.ok(log[0].length, 'somebody shot');
    assert.deepEqual(log[0], log[1]);
  });
  test(`the wall with luck ${luck} comes down over the same Brick`, async t => {
    const a = await screen(t, ['brick'], [['b', 'brick'], ['c', 'brick']], 1700, true), // prettier-ignore
      b = await screen(t, ['brick'], [['c', 'brick'], ['a', 'brick']], 1100); // prettier-ignore
    await go(9000, [a, b]);
    a.cast = ['brick', 'brick@b', 'brick@c'];
    b.cast = ['brick@a', 'brick', 'brick@c'];
    const nose = [];
    pets(a, b).forEach((l, i) =>
      l.forEach((p, n) => {
        const { play } = p;
        p.play = (id, ...m) => (id === 'sneeze' && (nose[i] = n), play.call(p, id, ...m));
      }),
    );
    ask('wall', [a, b], luck);
    await go(90000, [a, b], () => nose[0] !== undefined && nose[1] !== undefined);
    assert.ok(nose[0] >= 0);
    assert.equal(nose[0], nose[1]);
  });
}

test('a race with friends has no dead heat, and whoever falls doesn’t win it', () => {
  const l = [
    { pace: 80, fall: 1, at: 0 },
    { pace: 70, fall: 0, at: 1 },
    { pace: 70.1, fall: 0, at: 2 },
  ];
  const times = planRace(l, true).map(x => x.time),
    order = times.map((_, i) => i).sort((a, b) => times[a] - times[b]);
  assert.deepEqual(order, [2, 0, 1]);
  assert.ok(order.slice(1).every((k, i) => times[k] >= times[order[i]] * 1.059));
  /* everybody stands somewhere else there, and it is still the same */
  assert.deepEqual(planRace([l[2], l[0], l[1]], true).map(x => x.time), [times[2], times[0], times[1]]); // prettier-ignore
  assert.equal(planRace(l, false)[1].pace, 70, 'at home everything stays possible');
});

for (const [luck, slow] of [[1], [2], [77], [4242], [2, 0], [2, 1], [2, 2]])
  test(`the race with luck ${luck} has the same cheat, the same fall and the same winner${slow === undefined ? '' : `, also where number ${slow} is held up`}`, async t => {
    const a = await screen(t, ['bruno', 'brick'], [['b', 'bruno'], ['c', 'gus']], 1800, true), // prettier-ignore
      b = await screen(t, ['bruno'], [['a', 'bruno'], ['c', 'gus']], 1000), // prettier-ignore
      c = await screen(t, ['gus'], [['b', 'bruno'], ['a', 'bruno']], 1300), // prettier-ignore
      all = [a, b, c],
      seen = all.map(() => []),
      birds = [];
    await go(9000, all);
    a.cast = ['bruno', 'bruno@b', 'gus@c'];
    b.cast = ['bruno@a', 'bruno', 'gus@c'];
    c.cast = ['bruno@a', 'bruno@b', 'gus'];
    all.forEach((x, i) =>
      x.cast.forEach((id, n) => {
        const p = x.w.pets.find(q => q.id === id),
          { act } = p;
        p.act = (what, ...m) => (what === 'slip' && m[0]?.rate === 1.7 && seen[i].push(`${n} slips`), act.call(p, what, ...m));
        /* the referee is the bird of one of them, and of the same one everywhere */
        let { dress } = p.player;
        Object.defineProperty(p.player, 'dress', {
          get: () => dress,
          set: v => (v?.nobird && !dress?.nobird && (birds[i] = n), (dress = v)),
        });
      }),
    );
    /* a computer that is busy gets behind with one of them */
    if (slow !== undefined) {
      const p = c.w.pets.find(q => q.id === c.cast[slow]),
        { stride } = p;
      p.stride = async (to, m, ...more) => {
        if (m?.through) await p.wait(2500);
        return stride.call(p, to, m, ...more);
      };
    }
    all.forEach((x, i) => {
      const { count } = x.w;
      x.w.count = (p, what, ...m) => {
        if (what === 'won') seen[i].push(`${x.cast.indexOf(p.id)} wins`);
        return count.call(x.w, p, what, ...m);
      };
    });
    Object.getPrototypeOf(a.w.layer).appendChild ??= function (e) {
      this.append(e);
      return e;
    };
    /* what happened here before is not the same everywhere */
    a.w.together.book.set('gus@c', 1);
    ask('race', all, luck);
    await go(90000, all, () => seen.every(l => l.at(-1)?.endsWith('wins')));
    assert.ok(seen[0].length);
    assert.deepEqual([seen[1], seen[2]], [seen[0], seen[0]]);
    assert.deepEqual(birds, [birds[0], birds[0], birds[0]]);
    assert.ok(birds[0] < 2);
  });

test('a scene for two is with the same one of three on every screen', async t => {
  const a = await screen(t, ['bruno'], [['g', 'gus'], ['n', 'noodle']], 1700, true), // prettier-ignore
    b = await screen(t, ['noodle'], [['g', 'gus'], ['a', 'bruno']], 1200); // prettier-ignore
  await go(9000, [a, b]);
  a.cast = ['bruno', 'gus@g', 'noodle@n'];
  b.cast = ['bruno@a', 'gus@g', 'noodle'];
  const all = pets(a, b),
    with_ = [];
  for (let luck = 1; luck < 9; luck++) {
    ask('huff', [a, b], luck);
    const seen = [new Set(), new Set()];
    await go(60000, [a, b], () => {
      all.forEach((l, i) => l.forEach((p, n) => n && p.cast === l[0] && seen[i].add(n)));
      return seen.every(x => x.size) && all.every(l => !l[0].scene);
    });
    assert.deepEqual([...seen[0]], [...seen[1]], `luck ${luck}`);
    with_.push(...seen[0]);
    await go(20000, [a, b], () => idle([a, b]));
  }
  assert.equal(new Set(with_).size, 2, 'and not always the same one');
});

test('nobody in the room begins anything here alone, and only the host by itself', async t => {
  const a = await screen(t, ['bruno', 'brick'], [['g', 'gus']], 1500, true),
    T = a.w.together;
  await go(2000, [a]);
  await go(300000, [a], () => idle([a])); // one sleeps, one flies about: that all three have a moment can take a while
  const [bruno, brick, gus] = ['bruno', 'brick', 'gus@g'].map(id => a.w.pets.find(p => p.id === id));
  assert.deepEqual(
    T.others(bruno, true).map(p => p.id),
    ['gus@g'],
  );
  assert.deepEqual(T.others(brick, true), []);
  T.play('race', bruno, true);
  assert.deepEqual(a.asked, [['race', 'bruno', ['bruno', 'gus@g']]]);
  assert.ok(!bruno.scene, 'it waits until everybody has been told');
  T.room.host = false;
  T.play('race', gus);
  assert.equal(T.any(bruno), false);
  assert.equal(a.asked.length, 1);
  assert.equal(await T.perform('race', ['bruno', 'gus@nobody'], 1), false);
  T.room = null;
  assert.equal(T.others(brick, true).length, 2);
});
