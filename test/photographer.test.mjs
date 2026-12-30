/* Who takes a picture, of what, and how often. How it looks is not to be tested here. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanOwn } from '../desktop/main/files.js';
import { OFTEN, Photographer, REST, free } from '../desktop/src/photographer.js';
import { goings, inPixels } from '../desktop/src/moments.js';
import { createAsked } from '../desktop/src/asked.js';
import { leaving } from '../desktop/src/shelves.js';
import { draw, perch } from '../desktop/src/reporter.js';
import { recordOf } from '../desktop/src/pictures/facts.js';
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
  assert.deepEqual([own.photos, own.keeping, own.frame, own.frameAt], [true, 'ask', false, null]);
  assert.equal(cleanOwn({ askMe: false }).keeping, 'wait', 'the switch it was before');
  assert.equal(cleanOwn({ askMe: false, keeping: 'keep' }).keeping, 'keep');
  assert.equal(cleanOwn({ keeping: 'odd' }).keeping, 'ask');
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
  const alone = [{ ...shot('party'), on: null }];
  assert.equal(moveUp(alone, 0), alone, 'nothing else is moved');
});

test('whoever comes too late still has the picture, and whoever is called away is made up for', async () => {
  const s = stage({ dice: 0 }),
    [gus, rollo] = s.pets;
  let press = null;
  s.p.fly = (w, on, r) => (s.flown = [on.id, !!r]);
  s.p.send = (w, on, r) => {
    rollo.scene = { open: true, unseen: true };
    Object.assign(r, { taken: true, who: rollo });
    press = () => {
      r.pressed = true;
      return s.p.show(rollo.id, on, { r });
    };
    return true;
  };
  await brief(s, 'crane', 20);
  assert.ok(press);
  s.list = []; // he had a long way to go
  press();
  await steps(s, 2);
  assert.deepEqual([s.got.length, s.got[0].shots.length > 5], [1, true]);
  rollo.scene = null;
  /* and the next one never gets there */
  s.t += REST * 2;
  s.got = [];
  s.p.send = (w, on, r) => (Object.assign(r, { taken: true, who: rollo }), (s.sent = (s.sent || 0) + 1), true);
  await brief(s, 'disco', 24, gus);
  assert.ok(s.sent > 1, 'somebody else comes');
  await steps(s, 260);
  assert.deepEqual([s.got.length, s.got[0].on.id, s.got[0].quiet], [1, 'disco', true]);
});
test('the question comes up although whoever took the picture went away, and after the panel is closed', async () => {
  const cards = [],
    pets = [
      { id: 'bruno', x: 50, y: 900, high: 60, half: 30, gone: true },
      { id: 'brick', x: 700, y: 900, high: 60, half: 30 },
    ],
    screen = { x0: 0, y0: 0, x1: 1920, y1: 1080, work: { x0: 0, y0: 0, x1: 1920, y1: 1040 } },
    card = () => ({
      offsetWidth: 300,
      offsetHeight: 200,
      style: { setProperty() {} },
      classList: { add() {} },
      matches: () => false,
      remove: () => cards.pop(),
    }),
    frames = globalThis.requestAnimationFrame;
  globalThis.requestAnimationFrame = () => 0;
  let open = true;
  const asked = createAsked({
    root: { append: c => cards.push(c) },
    desk: { screenAt: () => screen, screens: () => [screen] },
    store: { world: { pets, unit: 2 } },
    album: { shoot: async () => ({ id: 'a', who: ['brick'] }), card: async () => card() },
    closed: () => !open,
  });
  const done = asked.show({ by: 'bruno' });
  await new Promise(r => setTimeout(r, 60));
  assert.deepEqual([cards.length, asked.busy], [0, true]);
  open = false;
  await done;
  assert.equal(cards.length, 1);
  assert.match(cards[0].style.transform, /^translate\(550px,/, 'over the one it is about');
  globalThis.requestAnimationFrame = frames;
});
test('a hat that lies upside down doesn’t stop the camera', () => {
  assert.equal(
    inPixels('translate(4px,8px) scale(1,1) translateY(-100%) scaleY(-1)', 30, 20),
    'translate(4px,8px) scale(1,1) translateY(-20px) scaleY(-1)',
  );
  assert.equal(inPixels('translate(50%, 10%)', 30, 20), 'translate(15px,2px)');
});

test('whoever comes too late still has the picture, and whoever is called away is made up for', async () => {
  const s = stage({ dice: 0 }),
    [gus, rollo] = s.pets;
  let press = null;
  s.p.fly = (w, on, r) => (s.flown = [on.id, !!r]);
  s.p.send = (w, on, r) => {
    rollo.scene = { open: true, unseen: true };
    Object.assign(r, { taken: true, who: rollo });
    press = () => {
      r.pressed = true;
      return s.p.show(rollo.id, on, { r });
    };
    return true;
  };
  await brief(s, 'crane', 20);
  assert.ok(press);
  s.list = []; // he had a long way to go
  press();
  await steps(s, 2);
  assert.deepEqual([s.got.length, s.got[0].shots.length > 5], [1, true]);
  rollo.scene = null;
  /* and the next one never gets there */
  s.t += REST * 2;
  s.got = [];
  s.p.send = (w, on, r) => (Object.assign(r, { taken: true, who: rollo }), (s.sent = (s.sent || 0) + 1), true);
  await brief(s, 'disco', 24, gus);
  assert.ok(s.sent > 1, 'somebody else comes');
  await steps(s, 260);
  assert.deepEqual([s.got.length, s.got[0].on.id, s.got[0].quiet], [1, 'disco', true]);
});
test('the question comes up although whoever took the picture went away, and after the panel is closed', async () => {
  const cards = [],
    pets = [
      { id: 'bruno', x: 50, y: 900, high: 60, half: 30, gone: true },
      { id: 'brick', x: 700, y: 900, high: 60, half: 30 },
    ],
    screen = { x0: 0, y0: 0, x1: 1920, y1: 1080, work: { x0: 0, y0: 0, x1: 1920, y1: 1040 } },
    card = () => ({
      offsetWidth: 300,
      offsetHeight: 200,
      style: { setProperty() {} },
      classList: { add() {} },
      matches: () => false,
      remove: () => cards.pop(),
    }),
    frames = globalThis.requestAnimationFrame;
  globalThis.requestAnimationFrame = () => 0;
  let open = true;
  const asked = createAsked({
    root: { append: c => cards.push(c) },
    desk: { screenAt: () => screen, screens: () => [screen] },
    store: { world: { pets, unit: 2 } },
    album: { shoot: async () => ({ id: 'a', who: ['brick'] }), card: async () => card() },
    closed: () => !open,
  });
  const done = asked.show({ by: 'bruno' });
  await new Promise(r => setTimeout(r, 60));
  assert.deepEqual([cards.length, asked.busy], [0, true]);
  open = false;
  await done;
  assert.equal(cards.length, 1);
  assert.match(cards[0].style.transform, /^translate\(550px,/, 'over the one it is about');
  globalThis.requestAnimationFrame = frames;
});
test('a hat that lies upside down doesn’t stop the camera', () => {
  assert.equal(
    inPixels('translate(4px,8px) scale(1,1) translateY(-100%) scaleY(-1)', 30, 20),
    'translate(4px,8px) scale(1,1) translateY(-20px) scaleY(-1)',
  );
  assert.equal(inPixels('translate(50%, 10%)', 30, 20), 'translate(15px,2px)');
});
test('the first time with friends always gets a picture, also of what there is one of at home', () => {
  const s = stage({ dice: 0.99 }),
    had = [];
  s.w.together = { inRoom: () => false };
  s.p.pictured = on => (had.push(on.with), !on.with.some(id => id.includes('@')));
  s.pets[1].id = 'gus@ABCD';
  assert.equal(s.play({ name: 'listen' }, [s.pets[2]]), 0, 'at home there is one');
  assert.equal(s.play({ name: 'listen' }, [s.pets[1]]), 1);
  assert.deepEqual(had.at(-1), ['gus@ABCD']);
  assert.equal(
    free({ ...s.w, together: { inRoom: () => true } }, { run: { pet: s.pets[0] } }).length,
    0,
    'nobody of the room takes it',
  );
});
test('a picture with a friend in it is about yours, and says whose the other one is', () => {
  const all = Object.values(packs),
    store = {
      pack: id => all.find(p => p.id === id.split('@')[0]),
      nameOf: id => (id === 'gus@ABCD' ? 'Alex’s Gus' : 'Rollo'),
      scene: () => ({ scene: 'meadow' }),
      world: { together: { nameOf: () => '' } },
    },
    of = on =>
      recordOf({
        m: {
          on,
          crew: [
            { id: 'rollo', wear: '' },
            { id: 'gus@ABCD', wear: '' },
          ],
        },
        at: { who: ['gus@ABCD', 'rollo'] },
        store,
      });
  const race = of({ kind: 'group', id: 'race', by: 'gus@ABCD', with: ['rollo'] });
  assert.deepEqual([race.by, race.kind, race.names], ['rollo', 'together', ['Alex’s Gus', 'Rollo']]);
  const egg = of({ kind: 'egg', id: all.find(p => p.id === 'gus').secrets[0].id, by: 'gus@ABCD', with: [] });
  assert.deepEqual([egg.kind, egg.nr], ['together', undefined], 'no find of yours');
});

test('where they stay by themselves a photo goes into the book, and nobody waits for an answer', async () => {
  const cards = [],
    did = [],
    pets = [{ id: 'bruno', x: 500, y: 900, high: 60, half: 30 }],
    screen = { x0: 0, y0: 0, x1: 1920, y1: 1080, work: { x0: 0, y0: 0, x1: 1920, y1: 1040 } },
    names = new Set(),
    frames = globalThis.requestAnimationFrame,
    card = {
      offsetWidth: 176,
      offsetHeight: 224,
      style: { setProperty() {} },
      classList: { add: x => names.add(x) },
      matches: () => false,
      remove() {},
    };
  let next = null,
    t = 0,
    open = false,
    press = null;
  globalThis.requestAnimationFrame = fn => (next = fn);
  try {
    const asked = createAsked({
      root: { append: c => cards.push(c) },
      desk: { screenAt: () => screen, screens: () => [screen] },
      store: { world: { pets, unit: 2 } },
      album: {
        shoot: async () => ({ id: 'a', who: ['bruno'], auto: true }),
        slip: async (_, k, fn) => ((press = fn), card),
        answer: (...x) => did.push(x),
      },
      closed: () => !open,
      asks: () => false,
      keeps: () => true,
      clock: () => t,
    });
    await asked.show({ by: 'bruno' });
    assert.deepEqual([cards.length, asked.busy, names.size], [1, true, 0]);
    t = 5000;
    next();
    assert.ok(names.has('pxm-in'));
    t = 6001;
    next();
    assert.deepEqual([asked.busy, asked.missed], [false, 0]);
    await asked.show({ by: 'bruno' });
    press();
    assert.deepEqual([did, asked.busy], [[['a', 'open']], false]);
    open = true;
    await asked.show({ by: 'bruno' });
    assert.deepEqual([cards.length, asked.busy], [2, false], 'not over the panel');
  } finally {
    globalThis.requestAnimationFrame = frames;
  }
});

test('those that came in by themselves make room, and never what you chose or a first time', () => {
  const m = (id, more) => ({ id, kind: 'egg', by: 'gus', of: 'crane', who: ['gus'], auto: true, ...more }),
    go = (l, most = 1000, not) => leaving(l, most, not).map(x => x.id ?? x);
  assert.deepEqual(go([m(1), m(2), m(3)]), []);
  assert.deepEqual(go([m(1), m(2), m(3), m(4), m(5)]).sort(), [1, 2]);
  assert.deepEqual(go([m(1, { first: true }), m(2, { auto: false }), m(3), m(4), m(5)]), []);
  assert.deepEqual(go([m(1), m(2, { by: 'bruno' }), m(3), m(4)]), [], 'somebody else has it as well');
  const us = (id, who) => m(id, { kind: 'together', of: 'race', who });
  assert.deepEqual(go([us(1, ['a', 'b']), us(2, ['b', 'a']), us(3, ['a', 'c']), us(4, ['a', 'b']), us(5, ['a', 'b'])]), [1]);
});
