/* The small games you play with them, see player/games.js */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { HABITS, beats, pictureOf, won } from '../player/games.js';
import { cleanSave, mergeSaves } from '../player/rules.js';

const { createStage, packs } = createRequire(import.meta.url)('../opencode/packs/stage.cjs'),
  flush = () => new Promise(ok => setImmediate(ok)),
  real = performance.now,
  wide = 900;
let time = 1e6;

test('rock, paper, scissors: each beats one and loses to one', () => {
  for (const a of [0, 1, 2]) {
    assert.equal(won(beats(a), a), 1);
    assert.equal(won(a, beats(a)), -1);
    assert.equal(won(a, a), 0);
  }
  assert.equal(beats(0), 1, 'paper beats rock');
});
test('everybody has a habit that can be found out, and says what it does with a snack', () => {
  for (const p of packs) {
    assert.ok(HABITS[p.games?.hand], p.id);
    for (const a of ['glad', 'sad']) if (p.games[a]) assert.ok(p.anims[p.games[a]], `${p.id}: ${a}`);
    const frame = p.games.bite?.[2] ?? 7,
      eats = p.anims[p.foods[0].eat || 'eat'];
    assert.ok(!eats || frame < p.total(p.foods[0].eat || 'eat'), `${p.id}: the picture it bites with`);
    for (const id of ['rps', 'catch', 'sneak']) assert.ok(pictureOf(id, p).px.some(Boolean));
  }
  assert.ok(new Set(packs.map(p => p.games.hand)).size > 5, 'not all the same');
});
test('a habit only ever says one of the three, from the first round on', () => {
  for (const [name, f] of Object.entries(HABITS))
    for (const n of [0, 1, 2, 5]) {
      const l = Array.from({ length: n }, (_, i) => (i * 2) % 3);
      for (const r of [0, 0.4, 0.7, 0.99]) assert.ok([0, 1, 2].includes(f(l, l.toReversed(), () => r)), `${name}, ${n}`);
    }
  for (let i = 0; i < 3; i++) assert.notEqual(HABITS.changes([i], [0], Math.random), i);
});
test('the snack for the first win of the day comes once, in two windows too', () => {
  const s = cleanSave({ purse: { won: '2026-12-29' } }, packs),
    old = cleanSave({ purse: { won: '2026-12-28' } }, packs);
  assert.equal(s.purse.won, '2026-12-29');
  assert.equal(cleanSave({ purse: { won: 'soon' } }, packs).purse.won, '');
  for (const m of [mergeSaves(s, old, packs), mergeSaves(old, s, packs)]) assert.equal(m.purse.won, '2026-12-29');
});

async function stage(t) {
  performance.now = () => time;
  const pets = ['gus', 'bruno'],
    rect = { left: 0, right: wide, top: 136, bottom: 150, width: wide, height: 14 },
    box = { isConnected: true, contains: () => false, getBoundingClientRect: () => rect },
    s = createStage({
      packs: packs.filter(p => pets.includes(p.id)),
      key: 'games',
      kept: { save: { met: pets }, settings: { pets, places: ['box'], wander: 'none', surprises: 'never', company: false } },
      letters: { w: 7, h: 16, most: 30 },
      density: 1,
      places: [{ id: 'box', elements: () => [box] }],
      defaults: { places: ['box'] },
      screens: () => [{ x0: 0, y0: 0, x1: wide, y1: 150 }],
      onOpen() {},
      onPanel: () => true,
    });
  t.after(() => {
    s.stop();
    performance.now = real;
  });
  const until = async (what, ms = 20000) => {
    for (const end = time + ms; time < end; time += 50) {
      s.beat({ width: wide, height: 150 });
      await flush();
      if (what()) return;
    }
    assert.fail(`waited for ${what}`);
  };
  await until(() => s.store?.world);
  const { world } = s.store;
  await until(() => world.pets.length === 2 && world.pets.every(p => !p.busy));
  return { store: s.store, world, until, gus: s.store.pet('gus') };
}
for (const id of ['rps', 'catch', 'sneak'])
  test(`${id}: ended in the middle, nobody is left with anything`, async t => {
    const { world, until, gus } = await stage(t),
      { games } = world;
    assert.ok(games.list(gus).includes(id));
    assert.ok(games.start(id, gus));
    await until(() => games.on?.id === id && games.has(gus));
    for (let i = 0; i < 30; i++) await until(() => true); // well into it
    const { scene } = games.on;
    games.stop();
    assert.equal(games.on, null);
    await until(() => !scene.open && world.pets.every(p => !p.busy && !p.scene && !p.cast));
    assert.equal(scene.parts.size, 0);
    assert.equal(gus.item, null);
    assert.equal(gus.looks, null);
    assert.equal(gus.own.n.played || 0, 0, 'it doesn’t count');
  });
test('in quiet hours nobody plays, and one that is on ends', async t => {
  const { store, world, until, gus } = await stage(t);
  assert.ok(world.games.start('rps', gus));
  await until(() => world.games.on);
  store.set({ quiet: 'peek' });
  await until(() => !world.games.on);
  assert.equal(world.games.start('rps', gus), false);
});
