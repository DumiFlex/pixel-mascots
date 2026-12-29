/* Quiet hours: everybody goes down behind the edge, whatever they were sitting in */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { createStage, packs } = createRequire(import.meta.url)('../opencode/packs/stage.cjs'),
  flush = () => new Promise(ok => setImmediate(ok)),
  real = performance.now,
  wide = 640,
  pets = ['gus', 'bruno'];
let time = 1e6;

async function stage(t) {
  performance.now = () => time;
  const rect = { left: 0, right: wide, top: 136, bottom: 150, width: wide, height: 14 },
    box = { isConnected: true, contains: () => false, getBoundingClientRect: () => rect },
    s = createStage({
      packs: packs.filter(p => pets.includes(p.id)),
      key: 'quiet',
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
  return { store: s.store, world, until };
}

for (const who of pets)
  test(`${who === 'gus' ? 'Gus' : 'a guest'} in the nest gets out of it and hides like everybody else`, async t => {
    const { store, world, until } = await stage(t),
      { nest } = world,
      gus = store.pet('gus'),
      p = store.pet(who);
    nest.lay(gus, nest.high || gus.pack.nest.rim, p.x);
    nest.sits(p);
    nest.notice = Infinity; // he doesn't throw anybody out meanwhile
    await until(() => nest.sitter === p && p.busy === 'nest');
    store.set({ quiet: 'peek' });
    await until(() => world.pets.every(q => q.busy === 'over' && q.player.id.startsWith('over')));
    assert.equal(nest.sitter, null);
    assert.ok(nest.on, 'the nest stays where it is');
    assert.equal(p.perch, 0);
  });
