/* Little wishes: one a day, seen over somebody's head, and a coin when it comes true. The real player in fast time */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { packs as all } from '../dist/pixel-mascots.mjs';
import { cloud, drawn, trim } from '../player/cloud.js';
import { emblem } from '../player/icons.js';
import { WISH } from '../player/odds.js';
import { cleanSave, cleanSettings, dayOf, mergeSaves } from '../player/rules.js';
import { WORDS } from '../plugin/src/words.js';

const { createStage, packs } = createRequire(import.meta.url)('../opencode/packs/stage.cjs'),
  flush = () => new Promise(ok => setImmediate(ok)),
  real = performance.now,
  wide = 900,
  today = dayOf(new Date());
let time = 1e6;

async function stage(t, pets, { settings, ...more } = {}) {
  performance.now = () => time;
  const rect = { left: 0, right: wide, top: 236, bottom: 250, width: wide, height: 14 },
    box = { isConnected: true, contains: () => false, getBoundingClientRect: () => rect },
    s = createStage({
      packs: packs.filter(p => pets.includes(p.id)),
      key: `wishes ${t.name}`,
      kept: {
        save: { met: pets },
        settings: { pets, places: ['box'], wander: 'none', surprises: 'never', sleep: 0, things: 0, ...settings },
      },
      letters: { w: 7, h: 16, most: 30 },
      density: 1,
      places: [{ id: 'box', elements: () => [box] }],
      defaults: { places: ['box'] },
      screens: () => [{ x0: 0, y0: 0, x1: wide, y1: 250 }],
      onOpen() {},
      onPanel: () => true,
      ...more,
    });
  t.after(() => {
    s.stop();
    performance.now = real;
  });
  const until = async (what, ms = 40000) => {
    for (const end = time + ms; time < end;) {
      time += 50;
      s.beat({ width: wide, height: 250 });
      await flush();
      if (what()) return;
    }
    assert.fail(`waited for ${what}`);
  };
  await until(() => s.store?.world);
  const { world } = s.store,
    { wishes } = world;
  await until(() => world.pets.length === pets.length && world.pets.every(p => !p.busy));
  return {
    s,
    store: s.store,
    world,
    wishes,
    until,
    for: async ms => {
      const end = time + ms;
      await until(() => ((world.touched = time), time >= end), ms + 100);
    },
    seen: () => until(() => ((world.touched = time), wishes.on?.el)),
    coins: () => world.save.purse.found,
  };
}

test('the first wish of a day comes after a while on screen, and there is only one', async t => {
  const { world, wishes, seen, until, for: live } = await stage(t, ['gus']),
    { odds } = world;
  await live(1000);
  assert.deepEqual(world.save.wish, { day: today, had: false });
  const wait = (odds.pace.due.wish - odds.t) / 60;
  assert.ok(wait > WISH.after[0] - 1 && wait <= WISH.after[1], `${wait} minutes`);
  assert.ok(!wishes.on);
  odds.t = odds.pace.due.wish;
  await seen();
  assert.equal(world.save.wish.had, true);
  /* nobody minds when nothing comes of it, and nobody asks again */
  await live((WISH.stays - 0.5) * 60000);
  assert.ok(wishes.on);
  await until(() => ((world.touched = time), !wishes.on), 20 * 60000); // only the time it can be seen counts, and Gus may sit in his nest for five minutes
  assert.ok(!world.pets[0].bubble);
  odds.t += 5 * 3600;
  await live(10000);
  assert.ok(!wishes.on);
  /* but tomorrow */
  world.save.wish.day = '2020-01-01';
  await live(1000);
  assert.deepEqual(world.save.wish, { day: today, had: false });
});
test('a click makes it come true, and there is one coin', async t => {
  const { wishes, store, seen, coins, until } = await stage(t, ['bruno']),
    p = store.pet('bruno'),
    was = coins();
  assert.ok(wishes.start(p, 'bruno'));
  await seen();
  assert.equal(wishes.on.words, 'Run a bath');
  const { el } = wishes.on;
  el.onclick();
  el.onclick();
  await until(() => coins() > was, 60000);
  assert.ok(!wishes.on);
  await until(() => !p.busy, 60000);
  assert.equal(coins(), was + 1);
});
test('doing it yourself counts as well, and only for who wished for it', async t => {
  const { wishes, store, seen, coins } = await stage(t, ['bruno', 'gus']),
    [p, q] = ['bruno', 'gus'].map(id => store.pet(id)),
    was = coins();
  wishes.start(p, 'tap');
  await seen();
  q.tap();
  assert.equal(coins(), was);
  p.tap();
  assert.equal(coins(), was + 1);
  assert.ok(!wishes.on);
});
test('something with a friend: the one in the cloud is the one who gets a visit', async t => {
  const { wishes, store, world, seen, coins, until } = await stage(t, ['bruno', 'gus', 'moby']),
    p = store.pet('bruno'),
    was = coins();
  wishes.start(p, 'sit');
  await seen();
  const { who } = wishes.on,
    { bond } = world.together,
    met = [];
  assert.ok(who && who !== p && wishes.on.words.includes(who.name));
  world.together.bond = function (a, b, n) {
    met.push([a.id, b.id]);
    return bond.call(this, a, b, n);
  };
  wishes.on.el.onclick();
  await until(() => coins() > was, 90000);
  assert.deepEqual(met, [[p.id, who.id]]);
});
test('a friend who leaves takes the wish along, and the switches are obeyed', async t => {
  const { wishes, store, seen, for: live } = await stage(t, ['bruno', 'gus']),
    p = store.pet('bruno');
  wishes.start(p, 'photo');
  await seen();
  store.set({ pets: ['bruno'] });
  await live(1000);
  assert.ok(!wishes.on);
  for (const change of [{ wishes: false }, { bubbles: false }, { unlocked: true }]) {
    await live(6000);
    assert.ok(wishes.start(p, 'tap'));
    await seen();
    store.set(change);
    await live(1000);
    assert.ok(!wishes.on, JSON.stringify(change));
    assert.ok(!p.bubble);
    store.set({ wishes: true, bubbles: true, unlocked: false });
  }
});
test('nothing is wished for in quiet hours or while a chat waits, and it comes back afterwards', async t => {
  const { wishes, store, world, seen, for: live } = await stage(t, ['gus']);
  wishes.start(store.pet('gus'), 'tap');
  await seen();
  store.set({ quiet: 'calm' });
  await live(1000);
  assert.ok(wishes.on && !wishes.on.el);
  store.set({ quiet: 'off' });
  await seen();
});
test('five quiet minutes are quiet, and end with a coin', async t => {
  const { wishes, store, world, seen, coins, for: live } = await stage(t, ['gus', 'bruno']),
    was = coins();
  wishes.start(store.pet('gus'), 'quiet');
  await seen();
  wishes.on.el.onclick();
  assert.equal(coins(), was + 1);
  assert.ok(world.calm() && !world.calm(true));
  await live((WISH.quiet - 0.5) * 60000);
  assert.ok(world.calm());
  assert.equal(world.things.coins.size, 0, 'and nobody gets up for a coin meanwhile');
  await live(60000);
  assert.ok(!world.calm());
});
test('where a cloud would be too coarse it is said in words', async t => {
  const { wishes, store, seen, coins } = await stage(t, ['gus'], { clouds: false }),
    was = coins();
  wishes.start(store.pet('gus'), 'tap');
  await seen();
  assert.equal(wishes.on.el.textContent, WORDS.wishStroke);
  wishes.on.el.onclick();
  assert.equal(coins(), was + 1);
});
test('nobody wishes for what has to be bought, or for somebody who is not there', async t => {
  const { wishes, store } = await stage(t, ['cobble', 'nimbo']);
  for (const p of store.world.pets) {
    const { foods, wear } = p.pack;
    for (let i = 0; i < 30; i++)
      for (const x of wishes.of(p)) {
        const [kind, id] = x.id.split(':');
        if (kind === 'feed') assert.ok(p.own.snacks[foods.find(f => f.id === id).id] > 0, x.id);
        if (kind === 'wear') assert.ok(store.owns(p.id, 'wear', wear.find(w => w.id === id).id), x.id);
        assert.ok(!x.who || store.world.pets.includes(x.who));
      }
  }
});
test('every mascot has a wish of its own, for something there is, with a picture', () => {
  for (const p of all) {
    const { wish: x } = p;
    assert.ok(x, p.id);
    assert.equal(['act', 'scene', 'colour'].filter(k => x[k]).length, 1, p.id);
    if (x.act) assert.ok(p.acts.some(a => a.id === x.act), p.id); // prettier-ignore
    if (x.scene) assert.ok(p.pranks?.[x.scene] && WORDS[x.words], p.id);
    assert.ok(emblem(p.id, x.pic), `${p.id}: ${x.pic}`);
  }
});
test('the cloud: what is in it never lies over its edge', () => {
  const pic = emblem('shared', 'photo'),
    empty = drawn({ w: 1, h: 1, px: [null] }),
    gus = all.find(p => p.id === 'gus'),
    friend = { w: gus.W, h: gus.H, px: gus.draw('idle', 0, gus.dress('none', 'white')) };
  for (const c of [drawn(pic), drawn(pic, friend)])
    c.px.forEach((v, i) => assert.ok(v === empty.px[i] || ['#ffffff', '#dfe4f4'].includes(empty.px[i])));
  assert.deepEqual(trim({ w: 3, h: 2, px: [null, null, null, null, 'a', null] }), { w: 1, h: 1, px: ['a'] });
  assert.equal(typeof cloud, 'function');
});
test('what is saved: the switch, and one wish a day in two windows', () => {
  const rules = { ids: ['gus'], places: ['box'] },
    gus = all.filter(p => p.id === 'gus'),
    save = wish => cleanSave({ wish }, gus),
    both = (a, b) => mergeSaves(save(a), save(b), gus).wish;
  assert.equal(cleanSettings({}, rules).wishes, true);
  assert.equal(cleanSettings({ wishes: false }, rules).wishes, false);
  assert.equal(save({ day: 'soon', had: true }).wish, undefined);
  const [old, had, not] = [{ day: '2026-12-28', had: true }, { day: '2026-12-29', had: true }, { day: '2026-12-29', had: false }]; // prettier-ignore
  assert.deepEqual(both(had, not), had);
  assert.deepEqual(both(not, had), had);
  assert.deepEqual(both(old, not), not);
  assert.deepEqual(both(not, old), not);
});
