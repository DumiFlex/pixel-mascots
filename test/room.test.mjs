/* Friends' mascots between two scenes: two screens of another width, one of them joined later, and all of them do the same. */
import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mixed, places } from '../player/room.js';
import { luckOf } from '../player/rules.js';

const { createStage, packs } = createRequire(import.meta.url)('../opencode/packs/stage.cjs');
const flush = () => new Promise(ok => setImmediate(ok)),
  real = performance.now;
let time = 1e6;
mock.timers.enable({ apis: ['setTimeout'] });

async function screen(t, me, who, wide, more = []) {
  performance.now = () => time;
  const edge = (place, top, left, right) => ({
      isConnected: true,
      place,
      contains: () => false,
      getBoundingClientRect: () => ({ left, right, top, bottom: top + 14, width: right - left, height: 14 }),
    }),
    floor = edge('floor', 386, 0, wide),
    high = edge('box', 200, 40, 340),
    stage = createStage({
      packs,
      key: `s${Math.random()}`,
      kept: { save: { met: [who[me][1]] }, settings: { pets: [who[me][1], ...more], places: ['floor', 'box'], wander: 'lots' } },
      letters: { w: 7, h: 16, most: 30 },
      density: 1,
      places: [
        { id: 'floor', elements: () => [floor] },
        { id: 'box', high: true, elements: () => [high] },
      ],
      defaults: { places: ['floor', 'box'] },
      screens: () => [{ x0: 0, y0: 0, x1: wide, y1: 400 }],
      onOpen() {},
    });
  t.after(() => {
    stage.stop();
    performance.now = real;
  });
  stage.beat({ width: wide, height: 400 });
  await flush();
  const w = stage.store.world,
    idOf = i => (i === me ? who[i][1] : `${who[i][1]}@${who[i][0]}`);
  who.forEach(([, pack], i) => i !== me && w.welcome(idOf(i), pack));
  w.together.room = { ids: who.map((_, i) => idOf(i)), rests: [], seed: 4711, clock: () => time };
  /* the terminal's stage sends somebody for a walk now and then. No terminal has friends in it, so not here */
  for (const p of w.pets) if (w.together.inRoom(p)) p.stroll = () => {};
  return {
    w,
    wide,
    pets: who.map((_, i) => w.pets.find(p => p.id === idOf(i))),
    ids: who.map((_, i) => idOf(i)),
    beat: () => stage.beat({ width: wide, height: 400 }),
    floor: () => w.surfaces().find(s => s.place === 'floor').key,
    high: () => w.surfaces().find(s => s.place === 'box'),
  };
}
async function go(ms, l, each = () => {}) {
  for (const end = time + ms; time < end;) {
    time += 50;
    mock.timers.tick(50);
    for (const x of l) x.beat();
    await flush();
    each();
  }
}
const row = x => x.pets.map((p, i) => [p.x, i]).sort((a, b) => a[0] - b[0]).map(q => q[1]).join(''); // prettier-ignore

test('places: side by side, never over the end, and elsewhere each time', () => {
  const luck = k => x => luckOf(9, `${k}:${x}`),
    halves = [40, 60, 30, 50];
  const where = new Set();
  for (let k = 0; k < 40; k++)
    for (const wide of [2000, 900, 300]) {
      const l = places(halves, wide, luck(k));
      l.forEach((x, i) => {
        assert.ok(x >= halves[i] - 1 && x <= wide - halves[i] + 1, `${wide}: ${x}`);
        if (i && wide > 800) assert.ok(x - l[i - 1] >= halves[i] + halves[i - 1], 'nobody stands in somebody else');
      });
      where.add(Math.round(l[0] / 100));
    }
  assert.ok(where.size > 5);
  assert.notEqual(mixed([1, 2, 3, 4], luck(1)).join(), mixed([1, 2, 3, 4], luck(2)).join());
});

const WHO = [['a', 'bruno'], ['b', 'gus'], ['c', 'moby']]; // prettier-ignore

test('on every screen they stand in the same order and do the same, also for whoever comes later', async t => {
  const a = await screen(t, 0, WHO, 1800, ['nook']);
  await go(47_000, [a]);
  const b = await screen(t, 1, WHO, 1100),
    all = [a, b];
  await go(80_000, all);
  let same = 0,
    n = 0,
    moved = new Set();
  const did = [new Set(), new Set()];
  await go(240_000, all, () => {
    all.forEach((x, i) => x.pets.forEach((p, j) => did[i].add(`${j} ${p.player.id}`)));
    if (time % 1000) return;
    n++;
    if (row(a) === row(b)) same++;
    moved.add(row(a));
  });
  assert.ok(same / n > 0.85, `in the same order ${Math.round((same / n) * 100)} % of the time`);
  assert.ok(moved.size > 2, 'and not always the same one');
  const [x, y] = did,
    both = [...x].filter(k => y.has(k)).length / new Set([...x, ...y]).size;
  assert.ok(both > 0.7, `the same animations: ${Math.round(both * 100)} %`);
  for (const s of all) for (const p of s.pets) assert.equal(p.key, s.floor(), 'nobody of the room is up on a window');
});

test('whoever is away naps out of the way, and wakes up with the others', async t => {
  const a = await screen(t, 0, WHO, 1500);
  await go(20_000, [a]);
  a.w.together.room.rests = [a.ids[2]];
  await go(30_000, [a]);
  assert.ok(a.pets[2].asleep);
  assert.ok(a.pets[2].x > 1200);
  a.w.together.room.rests = [];
  await go(20_000, [a]);
  assert.ok(!a.pets[2].asleep);
});

test('a scene begins with everybody, also with somebody up on a window or in your hand', async t => {
  const a = await screen(t, 0, WHO, 1500),
    [bruno, gus, moby] = a.pets;
  await go(20_000, [a]);
  const s = a.high();
  gus.go(() => gus.jump(s, 200));
  for (let i = 0; i < 160 && gus.key !== s.key; i++) await go(50, [a]);
  assert.equal(gus.key, s.key);
  let began = null;
  a.w.together.perform('party', a.ids, 5).then(x => (began = x));
  for (let i = 0; i < 200 && began === null; i++) await go(50, [a]); // a party can be over in less than nine seconds
  assert.equal(began, true);
  assert.equal(bruno.scene?.name, 'party');
  for (const p of [gus, moby]) assert.equal(p.part || p.cast, p.part ? bruno.scene : bruno);
  await go(30_000, [a]);
  moby.held = { x: 0, y: 0 };
  const late = a.w.together.perform('party', a.ids, 6);
  await go(9000, [a]);
  assert.equal(await late, true, 'not for ever');
  assert.equal(gus.cast, bruno);
});

test('there is always something to play, never the same one twice in a row', async t => {
  const a = await screen(t, 0, WHO, 1500),
    T = a.w.together;
  await go(20_000, [a]);
  const l = [];
  for (let i = 0; i < 60; i++) {
    const [id, lead] = T.propose() || [];
    assert.ok(id && T.ready(id, lead, true), id);
    T.remember(id, lead.id);
    assert.ok(!l.slice(-6).includes(id), id);
    l.push(id);
  }
  assert.ok(new Set(l).size > 9);
  assert.ok(l.includes('race') && l.includes('party'));
});

test('one more scene while one is going on: everybody hears of it, and nobody plays it alone', async t => {
  const two = [
      ['me', 'bruno'],
      ['mia', 'gus'],
    ],
    a = await screen(t, 0, two, 1500),
    b = await screen(t, 1, two, 1900),
    both = [a, b],
    names = () => both.map(x => x.pets.map(p => p.scene?.name).find(Boolean) || ''),
    told = [];
  /* what the relay does: all of them hear the same */
  both.forEach((x, i) => {
    x.w.together.room.start = (id, lead, cast) => {
      const l = cast.map(p => x.pets.indexOf(p));
      told.push([i, id]);
      for (const y of both) y.w.together.perform(id, l.map(n => y.ids[n]), told.length); // prettier-ignore
    };
  });
  await go(45_000, both); // they have said hello
  a.w.together.play('yawn', a.pets[0], true);
  await go(1500, both);
  assert.deepEqual(names(), ['yawn', 'yawn']);
  a.w.together.play('race', a.pets[0], true);
  a.w.together.prank('squatter', a.pets[0]);
  await go(1500, both);
  assert.deepEqual(names(), ['race', 'race']);
  assert.deepEqual(told, [[0, 'yawn'], [0, 'race']]); // prettier-ignore
});

test('a race ends everywhere at about the same time, also where the screen is hardly drawn twice a second', async t => {
  const a = await screen(t, 0, WHO, 1500),
    b = await screen(t, 1, WHO, 1500),
    won = [];
  [a, b].forEach((x, i) => {
    const { count } = x.w;
    x.w.count = (p, what, ...more) => {
      if (what === 'won') won.push([i, x.pets.indexOf(p), time]);
      return count.call(x.w, p, what, ...more);
    };
  });
  await go(45_000, [a, b]);
  let n = 0;
  const { step } = b.w;
  b.w.step = t => n++ % 12 || step.call(b.w, t);
  for (const x of [a, b]) x.w.together.perform('race', x.ids, 7);
  await go(60_000, [a, b]);
  assert.deepEqual(won.map(x => x[0]).sort(), [0, 1], 'it has a winner on both');
  assert.equal(won[0][1], won[1][1], 'the same one');
  assert.ok(won[1][2] - won[0][2] < 3000, `${won[1][2] - won[0][2]} ms`);
});
