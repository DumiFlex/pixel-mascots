/* The snail post: what is in the parcels, how often they come, and what happens on the ground when one is opened. */
import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { packs } from '../dist/pixel-mascots.mjs';
import { lend, wayOf } from '../player/hands.js';
import { PULL } from '../player/snail.js';
import { PARCELS, cleanSnail, finds, gather, mergeSnail, owned, pick, topUp, used, wayTo } from '../player/parcels.js';
import { DEFAULTS, RARITY, bought, cleanSave, cleanSettings, dayOf, mergeSaves, priceOf, rarityOf } from '../player/rules.js';

const ids = packs.map(p => p.id),
  fresh = () => cleanSave({ snail: {} }, packs),
  settings = { ...DEFAULTS };
/* always the same dice */
const dice =
  (n = 1) =>
  () =>
    ((n = Math.imul(n ^ (n >>> 15), 2246822519) + 0x6d2b79f5) >>> 0) / 2 ** 32;

test('what is in them adds up to what the panel says', () => {
  const rnd = dice(7),
    n = 40000,
    seen = { coin: 0, coins: 0 };
  const save = fresh();
  for (let i = 0; i < n; i++) {
    const x = pick(packs, save, settings, rnd);
    assert.ok(x.snacks >= PARCELS.snacks[0] && x.snacks <= PARCELS.snacks[1]);
    assert.ok(!(x.coins && x.find), 'one thing besides the snacks');
    const what = x.find ? rarityOf(x.find.thing) : x.coins === 1 ? 'coin' : x.coins ? 'coins' : '';
    if (what) seen[what] = (seen[what] || 0) + 1;
  }
  for (const [k, percent] of Object.entries(PARCELS.odds)) {
    const got = (100 * seen[k]) / n;
    assert.ok(Math.abs(got - percent) < 0.15 + percent * 0.12, `${k}: ${got.toFixed(2)} instead of ${percent}`);
  }
});

test('nobody holds the string over the head while pulling: there the hats are', () => {
  for (const p of packs) {
    lend(p, 'end', PULL, true);
    const { id } = p.moves.carry;
    for (let f = 0; f < p.total(id); f++) {
      const [x, y] = wayOf(p, id, f, 'end', p.turn === 'dir' ? 1 : p.faces);
      assert.ok(Math.abs(x) > p.body.w * 0.3, `${p.id} holds it ${x} away`);
      assert.ok(y < p.body.h * (p.id === 'gus' || p.id === 'dunk' ? 1 : 0.6), `${p.id} holds it ${y} high`); // a goose and a duck have it in their bills
    }
  }
});

test('the fifteenth in a row has something to keep', () => {
  const save = fresh();
  save.snail.dry = PARCELS.sure - 1;
  for (let i = 0; i < 300; i++) assert.ok(pick(packs, save, settings, dice(i)).find);
  /* and nobody waits longer than that */
  const rnd = dice(3);
  let gap = 0,
    longest = 0;
  const own = fresh();
  for (let i = 0; i < 3000; i++) {
    const { find } = pick(packs, own, settings, rnd);
    used(own.snail, `day ${i}`, !!find);
    longest = Math.max(longest, (gap = find ? 0 : gap + 1));
  }
  assert.equal(longest, PARCELS.sure - 1);
});

test('never a second one, nothing of a season, no rewards, and nothing for who is not there', () => {
  const save = fresh(),
    rnd = dice(11),
    had = new Set(),
    two = packs.slice(0, 2);
  save.snail.dry = PARCELS.sure;
  const n = Object.values(finds(two, save, settings)).flat().length;
  for (let i = 0; i < n; i++) {
    const { find } = pick(two, save, settings, rnd),
      key = `${find.pack.id} ${find.kind} ${find.thing.id}`;
    assert.ok(!had.has(key), key);
    had.add(key);
    assert.ok(two.includes(find.pack));
    assert.ok(!find.thing.season && !find.thing.reward && priceOf(find.thing) > 0);
    owned(save, find);
    assert.ok(bought(find.kind, find.thing, save.pets[find.pack.id], settings));
  }
  /* they have everything: from now on it is coins where a find would have been */
  const l = Array.from({ length: 2000 }, () => pick(two, save, settings, rnd));
  assert.ok(l.every(x => !x.find) && l.some(x => x.coins));
  /* and with everything unlocked it is snacks */
  assert.ok(
    Array.from({ length: 500 }, () => pick(packs, save, { ...settings, unlocked: true }, rnd)).every(x => !x.coins && !x.find),
  );
});
test('what a plugin brings stays with the plugin', () => {
  const pack = {
    ...packs[0],
    wear: [...packs[0].wear, { id: 'x:hat', name: 'Hat', rarity: 'rare', from: { id: 'x', name: 'X' } }],
  };
  assert.ok(!finds([pack], fresh(), settings).rare.some(x => x.thing.id === 'x:hat'));
});

test('two a day, and what is left over counts for the next one', () => {
  const s = cleanSnail(),
    [first, second] = PARCELS.each;
  assert.equal(gather(s, first - 5, 'mon'), false);
  assert.deepEqual(wayTo(s, 'mon'), { k: (first - 5) / first, ready: false, left: 5 });
  /* the next day it goes on from there */
  assert.equal(wayTo(s, 'tue').left, 5);
  assert.equal(gather(s, 5, 'tue'), true);
  assert.ok(wayTo(s, 'tue').ready);
  assert.equal(gather(s, 60, 'tue'), false, 'it waits, and nothing is gathered meanwhile');
  assert.equal(used(s, 'tue', false), true, 'the first of its day');
  assert.equal(wayTo(s, 'tue').left, second);
  gather(s, second, 'tue');
  assert.equal(used(s, 'tue', false), false);
  assert.equal(wayTo(s, 'tue'), null, 'that was it for today');
  assert.equal(gather(s, 999, 'tue'), false);
  assert.equal(wayTo(s, 'wed').left, first);
  assert.deepEqual([s.all, s.dry], [2, 2]);
});
test('one that waited overnight is the one of the day before', () => {
  const s = cleanSnail(),
    [first] = PARCELS.each;
  gather(s, first, '2026-12-27');
  assert.equal(used(s, '2026-12-28', true), true);
  assert.equal(wayTo(s, '2026-12-28').left, first, 'today still has both of its own');
  assert.equal(s.dry, 0);
});

test('saved, read again, and brought together with another window', () => {
  assert.equal(cleanSave({}, packs).snail, undefined, 'where it never came there is nothing about it');
  assert.deepEqual(cleanSnail({ sec: -4, n: 'x', day: 'yesterday', since: 7, topped: 1 }), cleanSnail());
  const a = fresh(),
    b = fresh();
  Object.assign(a.snail, { all: 4, sec: 10 });
  Object.assign(b.snail, { all: 3, sec: 800, topped: true });
  assert.deepEqual(mergeSaves(a, b, packs).snail, { ...a.snail, topped: true });
  assert.equal(mergeSnail({ ...a.snail, all: 3 }, b.snail).sec, 800);
  assert.equal(cleanSettings({}, { ids, places: ['box'] }).snail, true);
  assert.equal(cleanSettings({ snail: false }, { ids, places: ['box'] }).snail, false);
});
test('what was saved before is worth a quarter more, once', () => {
  const save = fresh();
  assert.equal(topUp(save, 10), 3);
  assert.equal(save.purse.made, 3);
  assert.equal(topUp(save, 10), 0);
});
test('only where the snail comes the rarest things cost more', () => {
  const of = rarity => [priceOf({ rarity }), priceOf({ rarity }, true)];
  assert.deepEqual(Object.keys(RARITY).map(of), [[1, 1], [2, 2], [3, 3], [5, 6], [8, 10]]); // prettier-ignore
});

/* ---- on the ground ---- */
const { createStage, packs: all } = createRequire(import.meta.url)('../opencode/packs/stage.cjs');
const has = (wears, x) => wears.split('+').includes(x);
const flush = () => new Promise(ok => setImmediate(ok));
let time = 1e6;
const real = performance.now;
/* one clock for the pictures and for whoever waits, or a fast computer is through with the pictures before the waiting is over */
mock.timers.enable({ apis: ['setTimeout'] });
const later = ms => {
  time += ms;
  mock.timers.tick(ms);
};
async function ground(t, { pets = ['bruno'], wide = 640, ...more } = {}) {
  performance.now = () => time;
  t.after(() => {
    performance.now = real;
  });
  const box = {
    isConnected: true,
    contains: () => false,
    getBoundingClientRect: () => ({ left: 0, right: wide, top: 136, bottom: 150, width: wide, height: 14 }),
  };
  const seconds = PARCELS.each[0] - 1,
    stage = createStage({
      packs: all.filter(p => pets.includes(p.id)), // each has a drawer of drawings round it, and those are large
      key: `t${Math.random()}`,
      kept: { save: { met: pets, snail: { sec: seconds, topped: true } }, settings: { pets, places: ['box'], wander: 'off' } },
      letters: { w: 7, h: 16, most: 30 },
      density: 1,
      places: [{ id: 'box', elements: () => [box] }],
      defaults: { places: ['box'] },
      screens: () => [{ x0: 0, y0: 0, x1: wide, y1: 150 }],
      onOpen() {},
      onPanel: () => true,
      ...more,
    });
  t.after(() => stage.stop());
  const g = {
    stage,
    seen: [],
    async go(ms) {
      for (const end = time + ms; time < end;) {
        later(ms > 30000 ? 200 : 50);
        g.seen = stage.beat({ width: wide, height: 150 });
        await flush();
      }
    },
    /* until something is so, while somebody is at it */
    async until(what, ms = 60000) {
      for (const end = time + ms; time < end;) {
        g.world.touched = time;
        if (ms > 60000) later(400); // a long while: not every picture of it
        await g.go(100);
        if (what()) return;
      }
      const { state, busy, held, wish, opens, all } = g.post;
      assert.fail(
        `waited for ${what}: ${JSON.stringify({ state, busy, held, wish, opens: !!opens, lie: all.length, opened: g.save.snail.n, pets: g.world.pets.map(p => [p.id, Math.round(p.x), p.busy, g.world.free(p, true)]) })}`,
      );
    },
    click() {
      const { x, ground } = g.post.bundle;
      stage.point('move', x, ground.y - 8);
      stage.point('down', x, ground.y - 8);
      stage.point('up', x, ground.y - 8);
    },
    get world() {
      return stage.store.world;
    },
    get post() {
      return stage.store.world.snailpost;
    },
    get save() {
      return stage.store.save;
    },
  };
  await g.go(2500);
  return g;
}
/* and nobody is only just coming in */
const here = g => g.until(() => g.post.state === 'here' && !g.post.busy && g.world.pets.every(p => g.world.free(p, true)));
/* this is in the next one */
const holds = (g, id, kind, what) => {
  const pack = all.find(p => p.id === id),
    thing = pack[kind].find(x => x.id === what),
    { box } = g.post,
    open = box.open;
  box.open = who => {
    const x = open(() => who(g.world.packs.find(p => p.id === id)));
    if (x.find) delete g.save.pets[x.find.pack.id].bought[`${x.find.kind}:${x.find.thing.id}`];
    g.save.pets[id].bought[`${kind}:${what}`] = 0;
    return { ...x, find: { pack: g.world.packs.find(p => p.id === id), kind, thing } };
  };
};

test('it comes, is opened with a click, and takes everything home again', async t => {
  const g = await ground(t);
  await here(g);
  assert.ok(g.save.snail.since);
  holds(g, 'bruno', 'wear', 'lei');
  const coins = g.save.purse.found;
  g.click();
  assert.equal(g.post.opens?.pet.pack.id, 'bruno');
  assert.ok(g.save.purse.found > coins, 'the coin of the day is in it');
  assert.equal(g.save.purse.day, dayOf(new Date()));
  const [bruno] = g.world.pets,
    { wear } = g.save.pets.bruno,
    before = bruno.wears;
  assert.ok(!has(bruno.wears, 'lei'), 'not on yet');
  await g.until(() => has(bruno.wears, 'lei'), 20000);
  const { snail, bundle } = g.post;
  await g.until(() => !g.post.bundle, 20000);
  assert.ok(!bundle.el.parentElement);
  await g.until(() => g.post.snail !== snail, 30000);
  for (const q of ['inside', 'bundle', 'string']) assert.ok(!g.post[q], q);
  assert.equal(g.save.snail.n, 1);
  /* and he has his own things on again, which nothing changed */
  await g.until(() => bruno.wears === before, 20000);
  assert.equal(g.save.pets.bruno.wear, wear);
  assert.ok('wear:lei' in g.save.pets.bruno.bought);
});
test('everybody who can hold something can open one', async t => {
  for (const { id } of all) {
    const g = await ground(t, { pets: [id], wide: 700 });
    await here(g);
    g.click();
    await g.until(() => g.post.opens?.pet.scene, 12000);
    await g.until(() => !g.post.bundle, 25000);
    assert.equal(g.save.snail.n, 1, id);
    const costs = x => priceOf(x) && !x.season;
    /* and gets into something and out of it again */
    const [p] = g.world.pets;
    await g.until(() => !g.post.trial && g.world.free(p, true), 60000);
    const before = p.wears;
    for (const thing of [p.pack.wear.find(costs), p.pack.wear.findLast(costs)]) {
      const find = { pack: p.pack, kind: 'wear', thing };
      g.post.tries(p, find, g.post.box.look(find));
      assert.ok(has(p.wears, thing.id), `${id} ${thing.id}`);
      await g.until(() => !p.tries, 40000);
      await g.go(1500);
      assert.equal(p.wears, before, id);
      assert.ok(!p.scene, `${id} is done with it`);
    }
    g.stage.stop();
  }
});
test('a second click, or a hand that takes him away, and it is open at once', async t => {
  for (const how of ['click', 'grab']) {
    const g = await ground(t);
    await here(g);
    holds(g, 'bruno', 'wear', 'lei');
    g.click();
    await g.go(2600);
    if (how === 'click') g.click();
    else g.post.opens.pet.go(async () => {}, 'held');
    await g.go(1000);
    assert.ok(!g.post.opens, how);
    const [bruno] = g.world.pets;
    assert.ok(has(bruno.wears, 'lei'), how);
    await g.until(() => !g.post.bundle, 15000);
    await g.until(() => !has(bruno.wears, 'lei'), 45000);
  }
});
test('whoever is busy comes when he is done, and nobody waits for long', async t => {
  const g = await ground(t);
  await here(g);
  const [p] = g.world.pets;
  p.go(() => p.wait(2500), 'secret');
  g.click();
  assert.ok(!g.post.opens && g.post.wish);
  await g.until(() => g.post.opens?.pet === p, 4000);
  const h = await ground(t);
  await here(h);
  h.world.pets[0].go(() => h.world.pets[0].wait(60000), 'secret');
  h.click();
  await h.until(() => h.save.snail.n === 1, 7000);
});
test('it is there within seconds, however wide the ground is', async t => {
  for (const wide of [900, 2560]) {
    const g = await ground(t, { wide });
    await g.until(() => g.post.snail);
    const from = time;
    await here(g);
    assert.ok(time - from < 15000, `${wide}: ${time - from}`);
    g.stage.stop();
  }
});
const at = q => [q.x, (q.y ?? q.ground.y) - 14];
const hand = (g, type, x, y) => g.stage.point(type, x, y);
test('a click takes the bundle from its back while it is still on its way', async t => {
  const g = await ground(t);
  await g.until(() => g.post.snail && g.post.snail.x < g.post.snail.ground.x1 - 20);
  assert.ok(!g.post.bundle);
  const [x, y] = at(g.post.snail);
  for (const type of ['move', 'down', 'up']) hand(g, type, x, y);
  await g.until(() => g.post.opens, 6000);
  await g.until(() => g.save.snail.n === 1 && !g.post.bundle, 30000);
});
const carry = async (g, to, high = 60) => {
  const { snail } = g.post,
    [x, y] = at(snail);
  hand(g, 'move', x, y);
  hand(g, 'down', x, y);
  for (let k = 1; k <= 10; k++) {
    hand(g, 'move', x + ((to - x) * k) / 10, y - high);
    await g.go(50);
  }
  assert.ok(g.post.held && snail.y < snail.ground.y - high / 2, 'it is in your hand');
  assert.ok(Math.abs(snail.x - to) < 3);
  hand(g, 'up', to, y - high);
  await g.go(1500);
  assert.ok(!g.post.held && snail.y === null, 'and on the ground again');
};
test('you can pick it up, with its bundle, and put it anywhere', async t => {
  const g = await ground(t, { wide: 1100 });
  await g.until(() => g.post.snail && g.post.snail.x < g.post.snail.ground.x1 - 20);
  await carry(g, 600);
  await here(g);
  assert.ok(g.post.bundle.x < 600 && g.save.snail.n === 0, 'being put down is no click');
  /* it is standing there already, and comes along */
  await carry(g, 760);
  assert.ok(Math.abs(g.post.snail.x - 760) < 3);
  await here(g);
  assert.ok(Math.abs(g.post.bundle.x - 760) < 140);
  g.click();
  await g.until(() => g.post.state === 'home' && !g.post.bundle, 30000);
  /* and on its way home too */
  await carry(g, 300);
  const from = time;
  await g.until(() => !g.post.snail, 20000);
  assert.ok(time - from < 15000, 'it is not on its way for long');
  assert.equal(g.save.snail.n, 1);
});
test('at the left end it puts the bundle down on its other side, for everybody', async t => {
  for (const { id } of all) {
    const g = await ground(t, { pets: [id], wide: 900 });
    await g.until(() => g.post.snail && g.post.snail.x < g.post.snail.ground.x1 - 20);
    await carry(g, 40);
    await here(g);
    assert.equal(g.post.way, 1, id);
    g.click();
    await g.until(() => g.post.opens?.pet.scene, 12000);
    await g.until(() => !g.post.bundle, 25000);
    assert.equal(g.save.snail.n, 1, id);
    g.stage.stop();
  }
});
test('nobody clicks: somebody opens it after a while, and only of time somebody was at it', async t => {
  const g = await ground(t);
  await here(g);
  await g.go((PARCELS.alone + 60) * 1000); // away
  assert.equal(g.post.state, 'here');
  assert.equal(g.save.snail.n, 0);
  await g.until(() => g.save.snail.n === 1, (PARCELS.alone + 60) * 1000);
});
test('it is only tried on: whatever you picked is back afterwards, or what you pick meanwhile', async t => {
  const g = await ground(t),
    { look } = g.post.box,
    [bruno] = g.world.pets,
    pack = bruno.pack,
    find = (kind, id) => ({ pack, kind, thing: pack[kind].find(x => x.id === id) }),
    own = g.save.pets.bruno;
  for (const x of ['wear:straw', 'wear:iron', 'wear:lei', 'colours:cocoa', 'colours:mint']) own.bought[x] = 0;
  Object.assign(own, { wear: 'straw', colour: 'cocoa' });
  bruno.dressUp();
  assert.equal(look(find('foods', 'yuzu')), null);
  assert.deepEqual(look(find('wear', 'tophat')), ['tophat', 'cocoa'], 'instead of the other hat');
  assert.deepEqual(look(find('wear', 'lei')), ['lei+straw', 'cocoa'], 'with the hat');
  assert.deepEqual(look(find('colours', 'mint')), ['straw', 'mint']);
  own.wear = 'iron';
  assert.equal(look(find('colours', 'mint')), null, 'nobody would see it under a costume');
  own.wear = 'straw';
  for (const [kind, id] of [
    ['wear', 'tophat'],
    ['wear', 'iron'],
    ['colours', 'mint'],
  ]) {
    const x = find(kind, id);
    g.post.tries(bruno, x, look(x));
    assert.deepEqual([bruno.wears, bruno.colour], look(x));
    bruno.dressUp(); // something else in the panel changed
    assert.deepEqual([bruno.wears, bruno.colour], look(x));
    await g.until(() => !g.post.trial, 40000);
    await g.go(3000);
    assert.deepEqual([bruno.wears, bruno.colour, own.wear, own.colour], ['straw', 'cocoa', 'straw', 'cocoa'], id);
  }
  g.post.tries(bruno, find('wear', 'tophat'), look(find('wear', 'tophat')));
  own.wear = 'lei';
  bruno.dressUp();
  assert.equal(bruno.wears, 'lei');
  await g.go(1000);
  assert.ok(!g.post.trial);
});
test('whatever you are at, it puts the bundle down and leaves, and the bundle waits', async t => {
  for (const how of ['typing', 'focus', 'quiet', 'away']) {
    const g = await ground(t, { pets: ['bruno', 'cobble'], wide: 900 });
    if (how === 'focus') g.post.box.hush = () => true;
    if (how === 'quiet') g.stage.store.set({ quiet: 'peek' });
    await g.until(() => g.post.snail);
    const from = time,
      goes = async (what, ms) => {
        for (const end = time + ms; time < end && !what();) {
          if (how === 'typing') g.world.types();
          else if (how !== 'away') g.world.touched = time;
          await g.go(100);
        }
        assert.ok(what(), `${how}: ${what}`);
      };
    if (how === 'away') await g.go(70000);
    await goes(() => g.post.bundle && !g.post.snail && !g.post.off, 40000);
    if (how !== 'away') assert.ok(time - from < 26000, `${how}: ${time - from}`);
    await goes(() => time - from > 60000, 60000);
    assert.equal(g.post.state, 'here', how);
    assert.ok(!g.post.snail && g.save.snail.n === 0, `${how}: it is still closed, and the snail doesn't come back`);
    if (how === 'quiet') g.stage.store.set({ quiet: 'off' });
    await g.go(3000);
    g.click();
    await g.until(() => g.save.snail.n === 1, 15000);
    await g.until(() => !g.post.all.length, 90000); // somebody has to be free to fold the cloth
    g.stage.stop();
  }
});
test('when the window under the bundle goes, it falls onto what is below', async t => {
  const edge = top => ({
      isConnected: true,
      contains: () => false,
      getBoundingClientRect: () => ({ left: 0, right: 900, top, bottom: top + 14, width: 900, height: 14 }),
    }),
    boxes = [edge(90), edge(136)],
    g = await ground(t, { wide: 900, places: [{ id: 'box', elements: () => boxes }] });
  await here(g);
  await g.until(() => !g.post.snail && !g.post.off, 20000);
  const { bundle } = g.post,
    { y } = bundle.ground,
    i = boxes.findIndex(b => b.getBoundingClientRect().top === y);
  assert.ok(i >= 0);
  boxes[i].isConnected = false;
  boxes.splice(i, 1);
  await g.go(2500);
  assert.equal(g.post.bundle, bundle);
  assert.equal(bundle.y, null);
  assert.ok(bundle.ground.y !== y);
  g.click();
  await g.until(() => g.save.snail.n === 1 && !g.post.all.length, 40000);
});
test('everybody tidies the cloth away when the snail has left', async t => {
  for (const { id } of all) {
    const g = await ground(t, { pets: [id], wide: 900 });
    await here(g);
    await g.until(() => !g.post.snail && !g.post.off, 20000);
    g.click();
    await g.until(() => g.post.state === 'cloth', 35000);
    const { bundle } = g.post;
    /* now and then he is off on something of his own, past the edge and back, and nobody else is there to do it */
    await g.until(() => bundle.look.folds === 3, 45000);
    await g.until(() => !g.post.all.length, 3000);
    assert.ok(!bundle.el.parentElement, id);
    g.stage.stop();
  }
});
test('the snail can be picked up on its way home, and its bundle stays where it is', async t => {
  const g = await ground(t, { wide: 1100 });
  await here(g);
  /* he stays where he is, and not in front of it */
  const [bruno] = g.world.pets;
  bruno.x = 80;
  bruno.go(() => bruno.wait(60000), 'secret');
  await g.until(() => g.post.off?.snail);
  const { off, bundle } = g.post,
    { snail } = off,
    was = bundle.x,
    [x, y] = at(snail);
  hand(g, 'move', x, y);
  hand(g, 'down', x, y);
  for (let k = 1; k <= 10; k++) {
    hand(g, 'move', x - 40 * k, y - 60);
    await g.go(50);
  }
  assert.ok(off.held && snail.y !== null);
  hand(g, 'up', x - 400, y - 60);
  await g.until(() => !g.post.off, 20000);
  assert.ok(g.post.bundle === bundle && bundle.x === was && g.post.state === 'here');
});
test('while nobody is at it nothing is counted, and there is no snail before its bundle is ready', async t => {
  const g = await ground(t);
  g.save.snail.sec = 100;
  g.save.snail.since = '';
  await g.go(200000);
  const { sec } = g.save.snail;
  assert.ok(!g.post.snail);
  await g.go(60000);
  assert.equal(g.save.snail.sec, sec);
  /* an answer is being written: that goes on for a while after you asked for it */
  g.world.touched = time;
  g.stage.state({ state: 'working', helpers: [], waiting: null });
  await g.go(PARCELS.working * 1000 + 60000);
  assert.ok(Math.abs(g.save.snail.sec - sec - PARCELS.working) < 15, `${g.save.snail.sec - sec}`);
});
test('switched off, it goes away and nothing is counted', async t => {
  const g = await ground(t);
  await g.until(() => g.post.snail);
  g.stage.store.set({ snail: false });
  await g.go(300);
  assert.ok(!g.post.snail);
  const { sec } = g.save.snail;
  g.world.touched = time;
  await g.go(20000);
  assert.equal(g.save.snail.sec, sec);
  assert.equal(g.stage.store.snail, null);
});
test('with less motion it is there and open without any of it', async t => {
  const g = await ground(t, { still: () => true });
  await here(g);
  await g.until(() => !g.world.pets[0].bubble); // "The snail post!" may lie over it
  g.click();
  await g.until(() => !g.post.bundle, 5000);
  assert.equal(g.save.snail.n, 1);
});
test('where the snail does not come, everything is as it was', async t => {
  const g = await ground(t, { snail: null });
  assert.equal(g.stage.store.snail, null);
  g.world.touched = time;
  await g.go(20000);
  assert.ok(!g.post.snail);
  assert.equal(g.stage.store.priceOf({ rarity: 'legendary' }), 8);
  assert.deepEqual(ids, all.map(p => p.id)); // prettier-ignore
});
