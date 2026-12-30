/* Tries visits with three of the built app and a relay of our own between them. All of them lie on the same screen, but each has only
   its own page to look at:
     (cd relay && npm ci) && node desktop/try/friends.mjs "…/Pixel Mascots.exe" pictures
   TRY_RELAY=wss://… takes a running one instead, TRY_THIRD=noodle somebody else for the third visitor. It never
   touches the pointer. */
import fs from 'node:fs';
import path from 'node:path';
import { createRelay } from '../../relay/src/server.js';
import { begin, check, failed, until, wait } from './kit.mjs';

const [exe, out] = process.argv.slice(2, 4).map(p => path.resolve(p));
fs.mkdirSync(out, { recursive: true });
const real = process.env.TRY_RELAY,
  third = process.env.TRY_THIRD || 'gus',
  Third = third[0].toUpperCase() + third.slice(1),
  relay = !real && createRelay(),
  at = real || `ws://127.0.0.1:${await relay.listen(0, '127.0.0.1')}/v1`,
  env = { PIXEL_MASCOTS_RELAY: at, PIXEL_MASCOTS_NO_KEYS: '1' },
  own = { music: false, move: true, photos: false },
  one = port => {
    const x = begin({ exe, port, own, env, more: ['-Quiet'] });
    return { ...x, app: x.launch() };
  };
let code = 0;
const all = [one(9351), one(9352), one(9353)];
const shot = async (page, name, box, scale = 2) => {
  await page.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 92, g: 112, b: 160, a: 1 } });
  await wait(200);
  const clip = await page.run(q => {
    const r = q
      ? document.querySelector(q).getBoundingClientRect()
      : { left: 0, top: innerHeight - 330, width: innerWidth, height: 330 };
    return { x: Math.max(0, r.left), y: Math.max(0, r.top), width: r.width, height: r.height };
  }, box);
  const x = await page.send('Page.captureScreenshot', { format: 'png', clip: { ...clip, scale } });
  fs.writeFileSync(path.join(out, `friends-${name}.png`), x.result.data, 'base64');
};
/* all three screens at the same moments, for as long as somebody plays: pictures/film-<n>-<who>.png and when each was */
const film = async (pages, on) => {
  const when = [],
    from = Date.now();
  for (const p of pages) await p.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  for (let n = 0; n < 400 && (n < 10 || (await on())); n++) {
    when.push(Date.now() - from);
    await Promise.all(
      pages.map(async (p, i) => {
        const { width, height } = await p.run(() => ({ width: innerWidth, height: innerHeight })),
          x = await p.send('Page.captureScreenshot', {
            format: 'png',
            clip: { x: 0, y: height - 250, width, height: 250, scale: 1 },
          });
        fs.writeFileSync(path.join(out, `film-${n}-${'abc'[i]}.png`), x.result.data, 'base64');
      }),
    );
  }
  fs.writeFileSync(path.join(out, 'film.json'), JSON.stringify(when));
};
const state = p => p.run(() => pixelMascots.friends.state),
  say = (p, what, value) => p.run((what, value) => pixelMascots.friends.ask(what, value), what, value),
  press = (p, where, name) =>
    p.run(
      (where, name) => {
        const b = [...document.querySelectorAll(`${where} button`)].find(x => (x.ariaLabel || x.innerText).startsWith(name));
        b?.click();
        return !!b;
      },
      where,
      name,
    ),
  playing = p => p.run(() => pixelMascots.store.world.pets.map(q => q.scene?.name).find(Boolean) || '');
try {
  const [a, b, c] = await Promise.all(all.map(x => x.connect()));
  for (const [p, pets] of [
    [a, ['bruno', 'cobble']],
    [b, ['bruno']],
    [c, [third]],
  ]) {
    await until(() => p.run(() => !!window.pixelMascots?.store.world), 30000);
    await p.run(pets => {
      const { store } = pixelMascots;
      store.set({ sound: false });
      for (const x of pets) store.choose(x);
      store.set({ unlocked: true });
      store.set({ pets, surprises: 'never', things: 0, wander: 'none', quiet: 'off' });
      store.show(null);
    }, pets);
  }
  await b.run(() => pixelMascots.store.colour('bruno', pixelMascots.store.pack('bruno').colours[2].id));
  await b.run(() => pixelMascots.store.putOn('bruno', pixelMascots.store.pack('bruno').wear[2].id));
  await wait(8000);
  await a.run(() => pixelMascots.store.show('bruno', 'friends'));
  await wait(800);
  await shot(a, '1-off', '.pxm-panel');
  if (relay) check('nobody is connected before it is switched on', relay.rooms.count.people === 0);
  await say(a, 'on', true);
  await say(b, 'on', true);
  check('both have a code', !!(await until(async () => (await state(a)).code && (await state(b)).code, 15000)));
  const [ca, cb] = [(await state(a)).code, (await state(b)).code];
  await say(b, 'add', { code: ca, name: 'Alex' });
  check('the other one hears of it', !!(await until(async () => (await state(a)).asks.length === 1, 5000)));
  await wait(300);
  await shot(a, '2-asked', '.pxm-panel');
  await say(a, 'add', { code: cb, name: 'Mia' });
  await say(a, 'add', { code: '7KQ2-M4XD-P9RT', name: 'Jonas' });
  check('both are friends', !!(await until(async () => (await state(b)).list[0].here && (await state(a)).list[0].yes, 5000)));
  await wait(300);
  await shot(a, '3-list', '.pxm-panel');
  /* somebody else goes along, who has to come out for it. Then Bruno again */
  await a.run(() => pixelMascots.store.show('bruno', 'friends'));
  const mine = () => a.run(() => [pixelMascots.friends.mine().id, pixelMascots.store.settings.pets.length].join());
  await press(a, '.pxm-who', 'Mop');
  check('Mop comes out to go along', !!(await until(async () => (await mine()) === 'mop,3', 5000)), await mine());
  check('and the others see it', !!(await until(async () => (await state(b)).list[0].me?.pack === 'mop', 5000)));
  await shot(a, '3-mop', '.pxm-panel');
  await a.run(() => pixelMascots.store.set({ pets: ['bruno', 'cobble'] }));
  await press(a, '.pxm-who', 'Bruno');
  check('and Bruno again', !!(await until(async () => (await state(b)).list[0].me?.pack === 'bruno', 5000)), await mine());
  await a.run(() => pixelMascots.store.show(null));
  await wait(500);
  await say(b, 'visit', ca);
  const guest = p => p.run(() => pixelMascots.store.world.pets.filter(q => q.friend && !q.side && !q.gone).map(q => q.name));
  check(
    'Mia’s Bruno is here',
    (await until(async () => (await guest(a)).length, 20000)) && (await guest(a))[0] === 'Mia’s Bruno',
  );
  check(
    'and yours is there',
    (await until(async () => (await guest(b)).length, 20000)) && (await guest(b))[0] === 'Alex’s Bruno',
  );
  await wait(1200);
  await shot(a, '4-here');
  await wait(9000);
  await shot(a, '5-names');
  await shot(b, '5-names-there');
  await a.run(() => {
    const { store } = pixelMascots;
    store.world.pets.find(q => q.friend).more.click();
  });
  await wait(300);
  check('a visitor has a small menu too', await a.run(() => !!document.querySelector('.pxm-quick')));
  await shot(a, '6-card', '.pxm-quick', 3);
  await press(a, '.pxm-quick', 'Dance');
  await wait(1200);
  await shot(a, '7-dance');
  await shot(b, '7-dance-there');
  await wait(9000);
  /* an emoji: some are there from the start, one is bought */
  await b.run(() => pixelMascots.store.pet('bruno').more.click());
  await wait(300);
  await shot(b, 'e1-own-card', '.pxm-quick', 3);
  await press(b, '.pxm-quick', 'Emoji');
  await wait(600);
  await shot(b, 'e2-emojis', '.pxm-quick', 3);
  await b.run(() => pixelMascots.store.edit(v => (v.purse.found += 5)));
  await b.run(() => pixelMascots.store.set({ unlocked: false }));
  await b.run(() => (pixelMascots.quick.hide(), pixelMascots.quick.show('bruno', false, true)));
  await wait(400);
  await press(b, '.pxm-quick', 'Popcorn');
  await wait(200);
  await shot(b, 'e3-buy', '.pxm-quick', 3);
  await press(b, '.pxm-how', 'Buy');
  await wait(300);
  await press(b, '.pxm-quick', 'Popcorn');
  /* whoever is behind a bush just then holds it up on coming out */
  const up = p => p.run(() => document.querySelector('.pxm-emoji:not([hidden]) img')?.src.split('/').pop());
  check(
    'it is held up on both screens',
    (await Promise.all([a, b].map(p => until(() => up(p), 21000)))).every(x => x === 'bruno_popcorn.png'),
  );
  await wait(400);
  await shot(a, 'e4-there');
  await shot(b, 'e4-here');
  await wait(5000);
  check('and gone again', !(await up(a)) && !(await up(b)));
  /* The same scene on both, with the same end. The room may just have begun one by itself: one asked for in the middle of that
     would only be played here, so it is over first */
  const calm = p =>
    p.run(() => {
      const w = pixelMascots.store.world;
      return !w.pets.some(q => q.scene || w.together.sharing(q));
    });
  await until(async () => (await calm(a)) && (await calm(b)), 60000);
  await a.run(() => {
    const w = pixelMascots.store.world,
      p = pixelMascots.friends.mine();
    w.together.play('standoff', p, true);
  });
  const scenes = await until(async () => {
    const l = [await playing(a), await playing(b)];
    return l[0] && l[0] === l[1] && l;
  }, 15000);
  check('both screens play the same', !!scenes, scenes || [await playing(a), await playing(b)]);
  await wait(3500);
  await shot(a, '8-scene');
  await shot(b, '8-scene-there');
  /* another one in the middle of it: the relay lets two through that are four seconds apart */
  await wait(1500);
  const next = scenes?.[0] === 'race' ? 'yawn' : 'race';
  await a.run(id => pixelMascots.store.world.together.play(id, pixelMascots.friends.mine(), true), next);
  const others = await until(async () => {
    const l = [await playing(a), await playing(b)];
    return l.every(x => x === next) && l;
  }, 15000);
  check('and the one picked in the middle of it', !!others, others || [await playing(a), await playing(b)]);
  await until(async () => !(await playing(a)) && !(await playing(b)), 40000);
  /* what somebody puts on is seen by everybody */
  await b.run(() => {
    const { store } = pixelMascots;
    store.set({ unlocked: true });
    store.putOn('bruno', store.pack('bruno').wear[4].id);
  });
  const worn = (p, mine) => p.run(mine => pixelMascots.store.world.pets.find(q => !!q.friend !== mine).wears, mine);
  check('new clothes are seen there too', !!(await until(async () => (await worn(b, true)) === (await worn(a, false)), 4000)));
  /* a third one, who knows only the host */
  await say(c, 'on', true);
  /* it is typed the moment the field is there, as on a computer that is slow to finish the panel: nothing of it may be lost */
  await c.run(
    () =>
      new Promise(done => {
        const { store } = pixelMascots;
        store.show(null);
        new MutationObserver((_, all) => {
          const e = document.querySelector('.pxm-called-me input');
          if (!e) return;
          all.disconnect();
          e.focus();
          Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, 'Tom');
          e.dispatchEvent(new Event('input', { bubbles: true }));
          e.dispatchEvent(new Event('focusout', { bubbles: true })); // it isn't the window in front, so blur() does nothing
          done();
        }).observe(document, { childList: true, subtree: true });
        store.show(store.settings.pets[0], 'friends');
      }),
  );
  await wait(600);
  await shot(c, 't0-name', '.pxm-panel');
  const typed = await c.run(() => document.querySelector('.pxm-called-me input').value);
  check('a name typed as soon as the field is there stays', typed === 'Tom', typed);
  await c.run(() => pixelMascots.store.show(null));
  await until(async () => (await state(c)).code, 15000);
  const cc = (await state(c)).code;
  await say(c, 'add', { code: ca, name: 'Alex' });
  await say(a, 'add', { code: cc, name: 'Tom' });
  await until(async () => (await state(c)).list[0].here, 5000);
  await say(c, 'visit', ca);
  const three = async () => (await Promise.all([a, b, c].map(guest))).map(l => l.sort());
  await until(async () => (await three()).every(l => l.length === 2), 20000);
  /* a relay from before names lets none of them through */
  const told = !real || (await state(b)).room.who.some(p => p.me.name === 'Tom');
  if (!told) console.log('     this relay knows no names yet');
  check(
    'three of them, under the names they gave themselves, or none',
    JSON.stringify(await three()) ===
      JSON.stringify([
        ['Mia’s Bruno', `Tom’s ${Third}`],
        ['Alex’s Bruno', `${told ? 'Tom' : 'Somebody'}’s ${Third}`],
        ['Alex’s Bruno', 'Somebody’s Bruno'],
      ]),
    [await three(), (await state(b)).room?.who.map(p => p.me?.name ?? ''), (await state(c)).line],
  );
  await wait(6000);
  for (const [p, n] of [
    [a, 'a'],
    [b, 'b'],
    [c, 'c'],
  ])
    await shot(p, `t1-three-${n}`);
  for (const p of [a, b, c])
    await p.run(() => {
      const { world } = pixelMascots.store,
        { count } = world,
        from = q => pixelMascots.friends.guest(q).code || pixelMascots.friends.state.code;
      world.count = (q, what, ...more) => {
        if (what === 'won') window.won = from(q);
        return count.call(world, q, what, ...more);
      };
      /* what it was told to play and when, in case it goes wrong */
      const { together } = world,
        { perform } = together,
        from0 = Date.now();
      window.told = [];
      together.perform = async (id, ...more) => {
        const x = [id, Date.now() - from0];
        window.told.push(x);
        const ok = await perform.call(together, id, ...more);
        x.push(ok, Date.now() - from0);
        return ok;
      };
    });
  await a.run(() => {
    const w = pixelMascots.store.world;
    w.together.play('race', pixelMascots.friends.mine(), true);
  });
  const group = p => p.run(() => pixelMascots.store.world.pets.filter(q => q.shared && (q.scene || q.busy === 'group')).length);
  check(
    'they play something, on all three screens',
    !!(await until(async () => (await group(a)) && (await group(b)) && (await group(c)), 15000)),
  );
  await film([a, b, c], async () => (await Promise.all([a, b, c].map(group))).some(Boolean));
  for (const [p, n] of [
    [a, 'a'],
    [b, 'b'],
    [c, 'c'],
  ])
    await shot(p, `t2-group-${n}`);
  await until(async () => !(await group(a)) && !(await group(b)) && !(await group(c)), 60000);
  const won = await Promise.all([a, b, c].map(p => p.run(() => window.won)));
  const same = !!won[0] && new Set(won).size === 1;
  check(
    'and the same one wins on each',
    same,
    same ? won : [won, await Promise.all([a, b, c].map(p => p.run(() => window.told)))],
  );
  await a.run(() => pixelMascots.store.show('bruno', 'friends'));
  await wait(800);
  await shot(a, '9-room', '.pxm-panel');
  /* an hourglass for all of them */
  await a.run(() => {
    for (const x of document.querySelectorAll('.pxm-panel .pxm-field button')) if (x.innerText === 'Start') x.click();
  });
  await a.run(() => pixelMascots.store.show(null));
  check('Mia is asked', !!(await until(() => press(b, '.pxm-say', 'Yes'), 10000)));
  check('Tom too', !!(await until(() => press(c, '.pxm-say', 'Yes'), 10000)));
  const glassed = p => p.run(() => [...pixelMascots.store.world.things.kept].some(t => t.thing.id === 'hourglass' && !t.by));
  /* whoever is in the middle of a scene plays it to its end first, and that takes up to 75 seconds */
  const glasses = !!(await until(async () => (await glassed(a)) && (await glassed(b)) && (await glassed(c)), 100000));
  check(
    'each of them has the hourglass',
    glasses,
    glasses
      ? ''
      : await Promise.all(
          [a, b, c].map(p =>
            p.run(() => {
              const w = pixelMascots.store.world;
              return {
                mode: w.mode(),
                kept: [...w.things.kept].map(t => [t.thing.id, !!t.by]),
                pets: w.pets.map(({ id, busy, status, scene, shared, asking, air, x }) => [
                  id,
                  busy,
                  status,
                  scene?.name,
                  !!shared,
                  !!asking,
                  !!air,
                  Math.round(x),
                ]),
              };
            }),
          ),
        ),
  );
  await wait(3000);
  check(
    'nobody went home',
    (await three()).every(l => l.length === 2),
    await three(),
  );
  for (const [p, n] of [
    [a, 'a'],
    [b, 'b'],
    [c, 'c'],
  ])
    await shot(p, `t3-focus-${n}`);
  await say(a, 'send', cc);
  check(
    'Tom went home, and Mia is still here',
    !!(await until(async () => (await three())[0].length === 1 && !(await three())[2].length, 25000)),
  );
  await a.run(() => pixelMascots.store.show('bruno', 'friends'));
  await wait(800);
  check('sent home from the page', await press(a, '.pxm-friend', 'Send home'));
  check('and gone', !!(await until(async () => !(await state(a)).room && !(await state(b)).room, 5000)));
  check('on the screen too', !!(await until(async () => !(await guest(a)).length && !(await guest(b)).length, 25000)));
  await b.run(() => pixelMascots.store.set({ quiet: 'peek' }));
  await wait(1500);
  await say(a, 'visit', cb);
  await wait(1500);
  check('nobody comes in while it is quiet', !(await state(a)).room);
} catch (e) {
  code = 1;
  console.error(e);
}
for (const x of all) {
  x.app.kill();
  await x.tell('quit').catch(() => {});
  x.ps.kill();
}
if (relay) await relay.stop();
if (!code && failed.length) code = 1;
console.log(code ? `${failed.length} failed` : 'all good');
process.exit(code);
