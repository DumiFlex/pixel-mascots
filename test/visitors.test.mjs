/* What the page of the desktop app makes of its friends: who comes in, what it says about yours, and how they work together.
   The mascots in here only remember what they were told. And how you come by the emojis. */
import fs from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { ask as timer, clean, leftOf } from '../desktop/main/timer.js';
import { FAR, cardOf, createFriendly, goes, idOf, whose } from '../desktop/src/friends.js';
import { emojisOf, hasEmoji, isEmojiKey } from '../player/emojis.js';
import { DEFAULTS, cleanSave, priceOf, visiting } from '../player/rules.js';
import { DOES, clean as relayed } from '../relay/src/words.js';

const ME = 'AAAA-AAAA-AAAA',
  MIA = 'BBBB-BBBB-BBBB',
  TOM = 'CCCC-CCCC-CCCC',
  pack = id => packs.find(p => p.id === id),
  saved = (id, own = {}) => cleanSave({ pets: { [id]: own } }, packs).pets[id],
  calm = { ...DEFAULTS, season: false };

function page(t, mine = ['bruno', 'gus']) {
  let clock = 1000;
  t.mock.timers.enable({ apis: ['setInterval', 'setTimeout'] });
  t.mock.method(performance, 'now', () => clock);
  globalThis.requestAnimationFrame = () => 1;
  globalThis.document = {
    createElement: () => ({ style: {}, remove() {}, append() {}, classList: { add() {} } }),
  };
  const sent = [],
    pet = (id, pack, own, friend) => ({
      ...{
        id,
        pack,
        own,
        friend,
        name: friend?.name || pack.name,
        x: 50,
        y: 50,
        half: 10,
        high: 20,
        view: { x0: 0, x1: 500, y0: 0 },
      },
      ...{ meals: 0, sink: 0, busy: '', said: [], did: [], root: { style: {}, classList: { contains: () => false } } },
      say(text, act) {
        this.said.push({ text, act });
      },
      sleep() {
        this.asleep = true;
      },
      react(x) {
        this.did.push(x);
        this.asleep = false;
      },
      go: fn => fn(),
      async down() {},
      async back() {},
      async act(x) {
        this.did.push(x);
      },
      async play(x) {
        this.did.push(x);
      },
    });
  const world = {
    packs,
    friends: new Map(),
    layer: { append() {} },
    still: false,
    calm: () => false,
    newyear: { on: null, soon: false },
    mode: () => 'off',
    family: mine.map(id => pet(id, pack(id), saved(id))),
    guests: [],
    get pets() {
      return [...this.family, ...this.guests];
    },
    get empty() {
      return !this.family.length;
    },
    welcome(id, p, how) {
      const old = this.guests.find(q => q.id === id);
      if (old) return Object.assign(old, { own: how, name: how.name });
      this.friends.set(id, how);
      this.guests.push(pet(id, pack(p), how, how));
      return this.guests.at(-1);
    },
    farewell(id) {
      this.friends.delete(id);
      this.guests = this.guests.filter(q => q.id !== id);
    },
    together: {
      room: null,
      played: [],
      inRoom: p => !!world.together.room?.ids.includes(p.id),
      resting: p => !!world.together.room?.rests.includes(p.id),
      perform: (...x) => world.together.played.push(x),
      remember() {},
      propose: () => ['race', world.pets[0]],
      shared: { settled: true, pets: () => world.pets.filter(p => world.together.inRoom(p) && !world.together.resting(p)) },
    },
  };
  const focus = { on: false, running: false },
    is = { locked: false },
    f = createFriendly({
      store: { world, settings: calm, tell() {}, show() {} },
      ours: packs,
      say: (k, o) => `${k} ${Object.values(o || {}).join(' ')}`.trim(),
      desktop: { say: (...x) => sent.push(x) },
      focus,
      locked: () => is.locked,
    });
  t.after(() => f.stop());
  const list = [
    { code: MIA, name: 'Mia', yes: true, here: true },
    { code: TOM, name: 'Jonas', yes: true, here: true },
  ];
  return {
    f,
    world,
    focus,
    is,
    sent,
    on: (where, what) => sent.filter(x => x[0] === where && x[1] === what).map(x => x[2]),
    me: () => (f.look(), sent.filter(x => x[1] === 'me').at(-1)[2]),
    pass: ms => (clock += ms),
    room: (who, host = ME) =>
      f.set({
        on: true,
        code: ME,
        pack: '',
        list,
        room: who && { host, who: [{ code: ME, me: { pack: 'bruno' }, busy: '' }, ...who] },
      }),
  };
}

test('names over their heads', () => {
  assert.equal(whose('Mia', 'Gus'), 'Mia’s Gus');
  assert.equal(whose('Jonas', 'Bruno'), 'Jonas’ Bruno');
  assert.equal(idOf(MIA, 'gus'), 'gus@bbbb-bbbb-bbbb');
});

test('the one you chose goes along while it is out, or else the first', () => {
  const l = [{ id: 'bruno' }, { id: 'gus' }];
  assert.equal(goes(l, 'gus').id, 'gus');
  assert.equal(goes(l, 'moby').id, 'bruno');
  assert.equal(goes([], 'moby'), null);
});

test('friends see what you see on it, and the relay lets all of it through', () => {
  const p = pack('bruno'),
    hat = p.wear.find(x => priceOf(x) > 0).id,
    colour = p.colours.at(-1).id,
    own = saved('bruno', { wear: hat, colour, xp: 120, bought: {} }),
    /* picked while everything was open, and not yours: it isn't on it anymore */
    now = cardOf({ pack: p, own }, packs, calm);
  assert.notEqual(now.wear, hat);
  const all = cardOf({ pack: p, own }, packs, { ...calm, unlocked: true });
  assert.deepEqual([all.wear, all.colour], [hat, colour]);
  assert.deepEqual(relayed(all), all);
  assert.deepEqual(relayed(now), now);
  const there = visiting(p, all);
  assert.deepEqual([there.wear, there.colour], [hat, colour], 'also where nobody has bought it');
  assert.ok(!JSON.stringify(cardOf({ pack: p, own: { ...own, name: 'Secret' } }, packs, calm)).includes('Secret'));
  assert.deepEqual(cardOf({ pack: { id: 'my-own' }, own }, packs, calm), { pack: 'bruno' }, 'one of your own making stays home');
  assert.deepEqual(cardOf({ pack: { id: 'my-own' }, own }, packs, calm, 'Mia'), { pack: 'bruno', name: 'Mia' });
  assert.deepEqual(relayed({ ...now, name: 'Mia' }), cardOf({ pack: p, own }, packs, calm, 'Mia'));
});

test('whoever is in the room comes in, and goes again', t => {
  const x = page(t);
  x.room([
    { code: MIA, me: { pack: 'gus' }, busy: '' },
    { code: TOM, me: { pack: 'somebody-new' }, busy: 'away' },
  ]);
  assert.deepEqual(
    x.world.guests.map(p => p.name),
    ['Mia’s Gus', 'Jonas’ Bruno'],
    'one this version does not know has a stand-in',
  );
  const { ids, rests, host } = x.world.together.room;
  assert.deepEqual([ids.length, ids[0], rests, host], [3, 'bruno', [idOf(TOM, 'bruno')], true], 'your Gus only watches');
  x.room([{ code: MIA, me: { pack: 'nook' }, busy: '' }]);
  assert.deepEqual(
    x.world.guests.map(p => p.id),
    [idOf(MIA, 'nook')],
    'somebody else came along with her',
  );
  x.room(null);
  assert.deepEqual([x.world.guests, x.world.together.room], [[], null]);
});

test('when nobody new comes in, and when whoever is here goes home', t => {
  const x = page(t),
    is = () => (({ shut, closed, busy }) => [shut, closed, busy])(x.me());
  x.room(null);
  assert.deepEqual(is(), [false, false, '']);
  x.is.locked = true;
  assert.deepEqual(is(), [false, true, 'away'], 'they stay, and yours naps');
  x.is.locked = false;
  x.world.mode = () => 'peek';
  assert.deepEqual(is(), [false, true, '']);
  x.world.mode = () => 'off';
  x.f.idle(FAR);
  assert.deepEqual(is(), [false, false, 'away']);
  x.f.idle(0);
  x.focus.on = x.focus.running = true;
  assert.deepEqual(is(), [true, false, 'focus'], 'only when you want to work alone they go');
});

test('somebody in the room thinks of something, and the next one only when nothing comes', t => {
  const x = page(t),
    mia = { code: MIA, me: { pack: 'gus' }, busy: '' },
    { now } = Date,
    scenes = () => x.on('friends', 'scene').length;
  let time = 1.8e12;
  Date.now = () => time;
  globalThis.document ??= { hidden: false };
  t.after(() => (Date.now = now));
  const wait = s => {
    for (let i = 0; i < s; i++) x.f.look((time += 1000));
  };
  x.room([mia]);
  wait(20);
  assert.equal(scenes(), 0, 'they say hello first');
  wait(8);
  assert.equal(scenes(), 1);
  assert.deepEqual(x.on('friends', 'scene')[0], { id: 'race', cast: [ME, MIA] });
  x.f.heard({ is: 'scene', id: 'race', cast: [ME, MIA], luck: 1 });
  wait(59);
  assert.equal(scenes(), 1);
  wait(62);
  assert.ok(scenes() > 1, 'two minutes later at the latest');
  /* at a friend's place the friend comes first */
  x.f.set({ ...x.f.state, room: { host: MIA, who: [mia, x.f.state.room.who[0]] } });
  x.f.heard({ is: 'scene', id: 'race', cast: [ME, MIA], luck: 1 });
  const n = scenes();
  wait(127);
  assert.ok(scenes() > n, 'nothing came from there');
});

test('the next scene waits until the one before is over on slower screens as well', t => {
  const x = page(t),
    { now } = Date,
    scenes = () => x.on('friends', 'scene').length;
  let time = 1.8e12;
  Date.now = () => time;
  globalThis.document ??= { hidden: false };
  t.after(() => (Date.now = now));
  const wait = s => {
    for (let i = 0; i < s; i++) x.f.look((time += 1000));
  };
  x.room([{ code: MIA, me: { pack: 'gus' }, busy: '' }]);
  x.f.heard({ is: 'scene', id: 'race', cast: [ME, MIA], luck: 0 });
  const p = x.f.mine();
  p.scene = { shared: {} };
  wait(120);
  assert.equal(scenes(), 0);
  p.scene = null;
  wait(7);
  assert.equal(scenes(), 0, 'somebody else may still be at it');
  wait(5);
  assert.equal(scenes(), 1);
});

test('an emoji of somebody behind a bush waits until they come out', t => {
  const x = page(t),
    up = [];
  let frames = [];
  globalThis.requestAnimationFrame = f => frames.push(f);
  x.world.layer.append = e => up.push(Object.assign(e, { offsetWidth: 40, remove: () => (e.off = true) }));
  const frame = () => frames.splice(0).forEach(f => f()),
    pass = ms => (x.pass(ms), frame());
  x.room([{ code: MIA, me: { pack: 'gus' }, busy: '' }]);
  const [p] = x.world.guests;
  assert.ok(p, 'the visitor');
  p.silent = true;
  x.f.heard({ is: 'do', from: MIA, what: 'emoji:popcorn' });
  const e = up.find(q => q.className === 'pxm-emoji');
  pass(6000);
  assert.ok(e.hidden && !e.off, 'it waits');
  p.silent = false;
  pass(100);
  pass(4000);
  assert.ok(!e.hidden && !e.off, 'and is up as long as any other');
  pass(1000);
  t.mock.timers.tick(200);
  assert.ok(e.off, 'then it goes');
});

test('one hourglass for all of you: they stay, nobody else comes in, and nobody plays', t => {
  const x = page(t);
  x.f.work(25);
  assert.deepEqual(x.on('time', 'along'), [], 'only with somebody there');
  x.room([{ code: MIA, me: { pack: 'gus' }, busy: '' }]);
  x.f.work(25);
  assert.deepEqual(x.on('friends', 'focus'), [25]);
  assert.deepEqual(x.on('time', 'along'), [{ minutes: 25, late: 0 }]);
  x.focus.on = x.focus.running = true;
  assert.deepEqual([x.me().shut, x.me().closed, x.me().busy], [false, true, 'focus']);
  assert.equal(x.world.together.room.rests.length, 2);
  x.f.heard({ is: 'scene', id: 'race', cast: [MIA, ME], luck: 1 });
  assert.deepEqual(x.world.together.played, []);
  x.pass(5000);
  x.focus.on = x.focus.running = false;
  assert.deepEqual([x.me().shut, x.me().closed, x.f.working], [false, false, false]);
  assert.equal(x.world.together.room.rests.length, 0, 'and everybody is up again');
  x.f.heard({ is: 'scene', id: 'race', cast: [MIA, ME], luck: 1 });
  assert.deepEqual(x.world.together.played, [['race', [idOf(MIA, 'gus'), 'bruno'], 1]]);
});

test('you are asked first, and come in where they are', t => {
  const x = page(t);
  x.room([{ code: MIA, me: { pack: 'gus' }, busy: '' }]);
  x.f.heard({ is: 'focus', from: MIA, minutes: 400 });
  assert.deepEqual(x.world.family[0].said, [], 'only what the timer knows');
  x.f.heard({ is: 'focus', from: MIA, minutes: 50 });
  const { text, act } = x.world.family[0].said.at(-1);
  assert.equal(text, 'friendAlong Mia 50');
  assert.deepEqual(x.on('time', 'along'), []);
  x.pass(8000);
  act[0][1]();
  assert.deepEqual(x.on('time', 'along'), [{ minutes: 50, late: 8000 }]);
  assert.deepEqual(x.on('friends', 'focus'), [], 'and nobody is asked again');
});

test('the timer goes along once, and what you usually do stays', () => {
  const T = 1.8e12,
    s = clean({ focus: { minutes: 25, rest: 10, rounds: 4 } }, T),
    x = timer(s, 'along', { minutes: 50, late: 8000 }, T);
  assert.deepEqual([x.run.minutes, x.run.rounds, leftOf(x.run, T)], [50, 1, 50 * 60000 - 8000]);
  assert.deepEqual(x.focus, s.focus);
  assert.equal(timer(s, 'along', { minutes: 400 }, T).run, null);
  assert.equal(leftOf(timer(s, 'along', { minutes: 25, late: 1e9 }, T).run, T), 24 * 60000);
});

test('emojis: six from the start, and a way to each of the others', () => {
  const own = saved('bruno'),
    l = emojisOf('bruno'),
    has = (own, s = calm) => l.filter(x => hasEmoji(x, own, s)).length;
  assert.deepEqual([l.length, has(own), has(own, { ...calm, unlocked: true })], [22, 6, 22]);
  assert.equal(has({ ...own, bought: { 'emojis:pog': 2 } }), 7);
  assert.equal(has({ ...own, xp: 1e6 }), 9);
  assert.equal(has({ ...own, secrets: Array.from({ length: 8 }, (_, i) => `s${i}`) }), 8);
  for (const p of packs)
    for (const x of emojisOf(p.id)) {
      assert.ok(isEmojiKey(`emojis:${x.id}`) && DOES.test(`emoji:${x.id}`), x.id);
      assert.ok(x.price || x.level || x.eggs || hasEmoji(x, saved(p.id), calm), x.id);
      assert.ok(fs.existsSync(new URL(`../mascots/${p.id}/emojis/${p.id}_${x.id}.png`, import.meta.url)), `${p.id} ${x.id}`);
    }
  assert.deepEqual(emojisOf('my-own'), []);
});
