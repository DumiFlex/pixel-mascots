/* Who takes a picture, of what, and how often. How it looks is not to be tested here. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanOwn } from '../desktop/main/files.js';
import { OFTEN, Photographer, REST, free } from '../desktop/src/photographer.js';
import { draw, perch } from '../desktop/src/reporter.js';
import { packs } from '../dist/pixel-mascots.mjs';
import { moveUp } from '../desktop/src/pick.js';

/* a world in which somebody has an easter egg or a scene of several */
function stage({ dice = 0, known = true, missed = 0, on = true } = {}) {
  const pets = ['gus', 'rollo', 'nook'].map(id => ({ id, key: 'floor', pack: { anims: {} } })),
    w = { pets, unit: 2 },
    s = { t: 0, sent: 0, w, pets, dice, missed };
  s.p = new Photographer({
    world: () => w,
    list: () => [],
    on: () => on,
    known: () => known,
    taken: () => {},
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
