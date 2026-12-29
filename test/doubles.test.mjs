/* What several of the same mascot do together, played to the end and broken off half way: they all stand on the ground
   afterwards, with everything back that they had taken off or sent away. */
import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { createStage, packs } = createRequire(import.meta.url)('../opencode/packs/stage.cjs');
const flush = () => new Promise(ok => setImmediate(ok)),
  real = performance.now;
let time = 1e6;
mock.timers.enable({ apis: ['setTimeout'] });

const SCENES = {
  standoff: ['bruno', 2],
  bathhouse: ['bruno', 3],
  pile: ['bruno', 4],
  tilt: ['gus', 2],
  vee: ['gus', 3],
  heist: ['gus', 4],
  wall: ['brick', 3],
  shimmer: ['rollo', 3],
  street: ['nook', 3],
  tempest: ['nimbo', 3],
  fountains: ['moby', 3],
  taller: ['cobble', 2],
  headcount: ['mop', 3],
  yawns: ['noodle', 3],
};

function open(t, id, wide = 1600) {
  performance.now = () => time;
  const box = {
      isConnected: true,
      contains: () => false,
      getBoundingClientRect: () => ({ left: 0, right: wide, top: 386, bottom: 400, width: wide, height: 14 }),
    },
    stage = createStage({
      packs: packs.filter(p => p.id === id),
      key: `d${Math.random()}`,
      kept: { save: { met: [id] }, settings: { pets: [id], places: ['box'], wander: 'off', eggs: false } },
      letters: { w: 7, h: 16, most: 30 },
      density: 1,
      places: [{ id: 'box', elements: () => [box] }],
      defaults: { places: ['box'] },
      screens: () => [{ x0: 0, y0: 0, x1: wide, y1: 400 }],
      onOpen() {},
    });
  t.after(() => {
    stage.stop();
    performance.now = real;
  });
  return {
    get world() {
      return stage.store.world;
    },
    async go(ms, until = () => false) {
      for (const end = time + ms; time < end && !until();) {
        time += 50;
        mock.timers.tick(50);
        stage.beat({ width: wide, height: 400 });
        await flush();
      }
    },
  };
}
/* somebody may still be on the way home, on foot or by air. Not for ever, though */
const calm = async (g, id) => {
  const w = g.world;
  await g.go(25000, () => w.pets.every(p => !p.air && p.busy !== 'group' && Math.abs(p.y - p.ground.y) < 1));
  for (const p of w.pets) {
    const who = `${id}: ${p.id}`;
    assert.equal(p.air, false, `${who} is still up in the air`);
    assert.equal(p.row, 0, `${who} is still in front of somebody`);
    assert.equal(p.lane, 0, `${who} is still above the ground`);
    assert.equal(p.player.bare, null, `${who} doesn't look like itself`);
    assert.equal(p.item, null, `${who} still has something`);
    assert.ok(Math.abs(p.y - p.ground.y) < 1, `${who} stands on the ground`);
  }
};

for (const [id, [pack, few]] of Object.entries(SCENES))
  test(`${id}: ${few} of ${pack}, to the end and broken off`, async t => {
    const g = open(t, pack);
    await g.go(9000);
    const w = g.world,
      T = w.together;
    for (let i = 1; i < few; i++) {
      assert.equal(T.ready(id, w.pets[0], true), false, `not with ${i}`);
      w.welcome(`${pack}@${i}`, pack);
      await g.go(9000);
    }
    const me = w.pets[0],
      begin = async () => {
        await g.go(60000, () => T.ready(id, me, true)); // when nobody is in the middle of something
        T.play(id, me, true);
        await g.go(12000, () => me.scene?.open); // whoever stands at the very edge comes in first
        assert.ok(me.scene?.open, 'it has begun');
        return me.scene;
      };
    const s = await begin();
    await g.go(95000, () => !s.open);
    assert.ok(!s.open, 'it comes to an end');
    await g.go(2500);
    await calm(g, id);
    /* and once more, until somebody has enough of it */
    await begin();
    await g.go(9500);
    me.go(async () => {});
    await g.go(9000);
    await calm(g, `${id}, broken off`);
  });
