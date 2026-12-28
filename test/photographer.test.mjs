/* Who takes a picture, of what, and how often. How it looks is not to be tested here. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanOwn } from '../desktop/main/files.js';
import { OFTEN, Photographer, REST, free } from '../desktop/src/photographer.js';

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
  assert.deepEqual([own.photos, own.frame, own.frameAt], [true, false, null]);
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
