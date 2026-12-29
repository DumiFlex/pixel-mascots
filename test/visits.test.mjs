/* Mascots that are only visiting: there may be several of the same kind, and nothing of them is saved. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { createStage, packs: all } = createRequire(import.meta.url)('../opencode/packs/stage.cjs');
const flush = () => new Promise(ok => setImmediate(ok)),
  real = performance.now;
let time = 1e6;
function ground(t, pets = ['bruno'], wide = 900) {
  performance.now = () => time;
  const box = {
      isConnected: true,
      contains: () => false,
      getBoundingClientRect: () => ({ left: 0, right: wide, top: 136, bottom: 150, width: wide, height: 14 }),
    },
    panels = [],
    stage = createStage({
      packs: all.filter(p => ['bruno', 'gus'].includes(p.id)),
      key: `v${Math.random()}`,
      kept: { save: { met: pets }, settings: { pets, places: ['box'], wander: 'off' } },
      letters: { w: 7, h: 16, most: 30 },
      density: 1,
      places: [{ id: 'box', elements: () => [box] }],
      defaults: { places: ['box'] },
      screens: () => [{ x0: 0, y0: 0, x1: wide, y1: 150 }],
      onOpen() {},
      onPanel: id => panels.push(id),
    });
  t.after(() => {
    stage.stop();
    performance.now = real;
  });
  return {
    stage,
    panels,
    get world() {
      return stage.store.world;
    },
    async go(ms) {
      for (const end = time + ms; time < end;) {
        time += 50;
        stage.beat({ width: wide, height: 150 });
        await flush();
      }
    },
  };
}
const ids = w => w.pets.map(p => p.id);

test('a second and a third Bruno come in, each in its own clothes, and stand beside each other', async t => {
  const g = ground(t),
    { go } = g;
  await go(4000);
  t.mock.method(Math, 'random', () => 0.9); // nobody comes in round the corner
  const w = g.world;
  const hat = w.packs.find(p => p.id === 'bruno').slots.head[0],
    mila = w.welcome('bruno@mila', 'bruno', { of: 'Mila', name: 'Brunhilde', wear: hat }),
    ole = w.welcome('bruno@ole', 'bruno', { of: 'Ole' });
  assert.deepEqual(ids(w), ['bruno', 'bruno@mila', 'bruno@ole']);
  assert.equal(mila.name, 'Brunhilde');
  assert.equal(ole.name, 'Bruno');
  assert.equal(mila.wears, hat, 'it was paid for at home');
  await go(1500); // later on they may walk up to each other
  const [a, b, c] = w.pets.map(p => p.x).sort((p, q) => p - q);
  assert.ok(b - a > mila.half && c - b > mila.half, `${[a, b, c]}`);
  assert.deepEqual(
    w.family.map(p => p.id),
    ['bruno'],
  );
  assert.equal(w.welcome('bruno@mila', 'bruno'), mila, 'only once');
});

test('nothing of a visitor is saved, and none of what it does counts here', async t => {
  const g = ground(t),
    { go, panels } = g;
  await go(4000);
  const w = g.world;
  const p = w.welcome('bruno@mila', 'bruno', { xp: 40 }),
    was = JSON.stringify(w.save.pets),
    { found } = w.save.purse;
  await go(6000);
  w.count(p, 'won');
  w.earn(p, 'secret');
  w.found(p, p.pack.secrets[0]);
  w.coin(p, 'a coin');
  w.together.bond(p, w.pets[0], 5);
  p.stay();
  w.menu(p);
  assert.equal(JSON.stringify(w.save.pets), was);
  assert.equal(w.save.purse.found, found);
  assert.ok(!Object.keys(w.save.bonds).some(k => k.includes('@')));
  assert.deepEqual(panels, [], 'its panel is at home');
});

test('they go home, one or all of them, and so they do when everybody is switched off', async t => {
  const g = ground(t),
    { go, stage } = g;
  await go(4000);
  const w = g.world;
  w.welcome('bruno@mila', 'bruno');
  w.welcome('gus@ole', 'gus');
  assert.equal(w.welcome('x@ole', 'nobody'), null, 'who isn’t in this set can’t come');
  await go(5000);
  stage.store.set({ size: 'small' });
  assert.equal(w.pets.length, 3, 'a setting changes nothing about them');
  w.farewell('bruno@mila');
  assert.deepEqual(ids(w), ['bruno', 'gus@ole']);
  await go(25000);
  assert.equal(w.parting.size, 0, 'it has walked out');
  w.farewell();
  assert.deepEqual(ids(w), ['bruno']);
});
