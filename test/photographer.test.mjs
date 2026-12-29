/* Who takes a picture, of what, and how often. How it looks is not to be tested here. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanOwn } from '../desktop/main/files.js';
import { OFTEN, Photographer, REST, free } from '../desktop/src/photographer.js';
import { goings } from '../desktop/src/moments.js';
import { draw, perch } from '../desktop/src/reporter.js';
import { packs } from '../dist/pixel-mascots.mjs';
import { moveUp } from '../desktop/src/pick.js';

/* a world in which somebody has an easter egg or a scene of several */
function stage({ dice = 0, known = true, missed = 0, on = true } = {}) {
  const pets = ['gus', 'rollo', 'nook'].map(id => ({ id, key: 'floor', pack: { anims: {} } })),
    w = { pets, unit: 2 },
    s = { t: 0, sent: 0, w, pets, dice, missed, list: [], hush: false, pictured: true, got: [] };
  s.p = new Photographer({
    world: () => w,
    list: () => s.list,
    on: () => on,
    hush: () => s.hush,
    known: () => known,
    pictured: () => s.pictured,
    taken: x => (s.got.push(x), {}),
    missed: () => s.missed,
    dice: () => s.dice,
    clock: () => s.t,
  });
  s.p.send = () => {
    s.sent++;
    s.p.last = s.t;
    return true;
  };
  s.play = (x, more) => {
    const run = { open: true, pet: pets[0], ...x };
    if (more) for (const p of more) p.part = run;
    pets[0].scene = run;
    for (let i = 0; i < 20; i++, s.t += 250) s.p.step();
    pets[0].scene = null;
    for (const p of pets) p.part = null;
    s.p.step();
    return s.sent;
  };
  return s;
}
const egg = { secret: { id: 'crane' } };

test('an easter egg nobody has seen is always taken, also right after another one', () => {
  const s = stage({ known: false, dice: 0.99 });
  assert.equal(s.play(egg), 1);
  assert.equal(s.play(egg), 2);
});
test('others now and then, and never two within ten minutes', () => {
  const s = stage();
  assert.equal(s.play(egg), 1);
  assert.equal(s.play(egg), 1, 'too soon');
  s.t += REST;
  assert.equal(s.play(egg), 2);
  s.t += REST;
  s.dice = OFTEN.egg;
  assert.equal(s.play(egg), 2, 'not every time');
});
test('who gets no answer asks less and less often', () => {
  const s = stage({ missed: 1 });
  s.play(egg);
  s.t += REST;
  assert.equal(s.play(egg), 1);
  s.t += REST;
  assert.equal(s.play(egg), 2);
  s.missed = 0;
  s.t += REST;
  assert.equal(s.play(egg), 3);
});
test('nobody takes one while it is switched off, and it is on from the start; the frame is not', () => {
  assert.equal(stage({ on: false, known: false }).play(egg), 0);
  const own = cleanOwn({});
  assert.deepEqual([own.photos, own.askMe, own.frame, own.frameAt], [true, true, false, null]);
  assert.equal(cleanOwn({ askMe: false }).askMe, false);
  assert.deepEqual(cleanOwn({ photos: false, frame: true, frameAt: [10.4, 900] }).frame, true);
  assert.equal(cleanOwn({ frameAt: ['x', 2] }).frameAt, null);
});
test('whoever is in it, asleep, away or busy with something of its own takes none', () => {
  const s = stage(),
    [gus, rollo, nook] = s.pets,
    run = { open: true, pet: gus },
    who = () => free(s.w, { run }).map(p => p.id);
  assert.deepEqual(who(), ['rollo', 'nook']);
  rollo.asleep = true;
  assert.deepEqual(who(), ['nook']);
  nook.key = 'another window';
  assert.deepEqual(who(), []);
  rollo.asleep = false;
  rollo.busy = 'held';
  assert.deepEqual(who(), []);
});
const steps = async (s, n) => {
  for (let i = 0; i < n; i++, s.t += 250) {
    s.p.step();
    for (let k = 0; k < 5; k++) await null;
  }
};
/* an easter egg that is over after so many looks */
const brief = async (s, id, n, who = s.pets[0]) => {
  const run = { open: true, pet: who, secret: { id } };
  who.scene = run;
  for (let i = 0; i < n; i++) {
    const [on, ...also] = goings(s.w);
    s.list.push({ t: s.t, on, also, crew: [], parts: [] });
    await steps(s, 1);
  }
  run.open = false;
  who.scene = null;
  await steps(s, 2);
};
test('the first time there is a picture, also when it was over at once, nobody could come or you had the panel open', async () => {
  const s = stage({ known: false });
  s.p.send = () => false;
  await brief(s, 'short', 2);
  assert.deepEqual([s.got.length, s.got[0]?.on.id, s.got[0]?.first, s.got[0]?.shots.length], [1, 'short', true, 2]);
  await brief(s, 'short', 2);
  assert.equal(s.got.length, 1, 'only the first time');
  s.hush = true;
  await brief(s, 'long', 40);
  assert.deepEqual([s.got[1]?.on.id, s.got[1]?.quiet], ['long', true]);
  assert.equal(s.got.length, 2);
});
test('the first carol is taken although all of them sing, the next only now and then', async () => {
  const s = stage({ dice: 0.9 }),
    flown = [];
  s.pictured = false;
  s.p.send = () => false;
  s.p.fly = (w, on) => flown.push(on.id);
  s.play({ name: 'carol' }, s.pets.slice(1));
  assert.deepEqual(flown, ['carol']);
  s.pictured = true;
  s.play({ name: 'carol' }, s.pets.slice(1));
  assert.deepEqual(flown, ['carol']);
});
test('two at once on two screens are two pictures, each only of its own', async () => {
  const s = stage({ known: false }),
    [gus, rollo] = s.pets;
  s.p.send = () => false;
  rollo.scene = { open: true, pet: rollo, secret: { id: 'disco' } };
  await brief(s, 'crane', 3);
  rollo.scene.open = false;
  await steps(s, 2);
  assert.deepEqual(
    s.got.map(x => [x.on.by, x.on.id, x.shots.every(m => m.on.by === x.on.by)]),
    [
      [gus.id, 'crane', true],
      [rollo.id, 'disco', true],
    ],
  );
});
test('what is found in the air is still new when it is played, and has a picture when nothing is played', async () => {
  const s = stage(),
    [gus] = s.pets;
  s.p.send = () => false;
  gus.own = { secrets: ['crane'] };
  await steps(s, 1);
  gus.own.secrets.push('wall');
  await steps(s, 4);
  await brief(s, 'wall', 3);
  assert.deepEqual([s.got.length, s.got[0]?.first], [1, true]);
  gus.own.secrets.push('space');
  s.list = [{ t: s.t, on: null, crew: [], parts: [] }];
  await steps(s, 40);
  assert.deepEqual([s.got.length, s.got[1]?.on.id], [2, 'space']);
  gus.own.secrets.push('a', 'b');
  await steps(s, 40);
  assert.equal(s.got.length, 2, 'a backup is no find');
});
test('whoever was sent and called away is made up for, and one without a picture is taken the next time', async () => {
  const s = stage({ known: false }),
    [, rollo] = s.pets;
  s.p.send = (w, on, r) => {
    rollo.scene = { open: true, unseen: true };
    Object.assign(r, { taken: true, who: rollo });
    return true;
  };
  await brief(s, 'crane', 20);
  assert.equal(s.got.length, 0, 'still on the way');
  rollo.scene.open = false;
  await steps(s, 2);
  assert.equal(s.got.length, 1);
  const old = stage({ dice: 0.9 });
  assert.equal(old.play(egg), 0);
  old.pictured = false;
  assert.equal(old.play(egg), 1);
});
test('a bird comes when nobody else can take it, and only once there is something to see', () => {
  const s = stage({ known: false }),
    [gus] = s.pets,
    flown = [];
  s.p.fly = (w, on) => flown.push([on.id, s.t]);
  s.p.send = () => true;
  s.play(egg);
  assert.deepEqual(flown, [], 'somebody else did it');
  s.p.send = () => false;
  s.play(egg);
  assert.equal(flown.length, 1);
  gus.gone = true;
  s.play(egg);
  assert.equal(flown.length, 1, 'it has walked out');
});
test('the bird stays on the screen, off to the side with more room, and holds the camera in front of its eye', () => {
  const at = perch({ x: 80, y: 700, half: 40, high: 90, x0: 0, x1: 1000, top: 0, u: 2 });
  assert.ok(at.side > 0 && at.x > 120 && at.y < 610, JSON.stringify(at));
  const low = perch({ x: 80, y: 60, half: 40, high: 90, x0: 0, x1: 150, top: 0, u: 2 });
  assert.ok(low.x <= 150 && low.y >= 48, JSON.stringify(low));
  const pack = packs.find(p => p.id === 'bruno'),
    left = up => {
      const px = draw(pack, 0, { fly: true, up });
      return Math.min(...px.flatMap((c, i) => (c ? [i % 30] : [])));
    };
  assert.ok(left(1) < left(0) && left(1) > 0, 'and nothing of it is cut off');
});
test('for a selfie everybody moves up until all of them fit, and nobody changes places', () => {
  const at = [0, 90, 210, 330],
    ids = ['gus', 'rollo', 'nook', 'moby'],
    shot = id => ({
      on: { id, by: 'gus', with: ids.slice(1) },
      crew: ids.map((id, i) => ({ id, x: at[i], y: 0, half: 25, high: 40 })),
      parts: [...ids.map((pet, i) => ({ pet, w: 50, h: 40, m: [1, 0, 0, 1, at[i] - 25, 0] })), { m: [1, 0, 0, 1, 7, 0] }],
    }),
    [, m] = moveUp([shot('selfie'), shot('selfie')], 1),
    xs = m.crew.map(c => c.x);
  assert.ok(xs.at(-1) - xs[0] + 50 <= 254, String(xs));
  assert.deepEqual(
    [...xs].sort((a, b) => a - b),
    xs,
  );
  assert.deepEqual(
    m.parts.map(p => p.m[4]),
    [...xs.map(x => x - 25), 7],
  );
  const party = [shot('party')];
  assert.equal(moveUp(party, 0), party, 'nothing else is moved');
});
