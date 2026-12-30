/* Plays the small games in the built app with the real pointer, so only where nobody is working:
     node desktop/try/games.mjs "…/Pixel Mascots.exe" pictures [--keys] */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { begin, check, failed, linux, mac, until, wait } from './kit.mjs';

if (!process.argv.includes('--keys')) {
  console.log('this moves the pointer: only with --keys');
  process.exit();
}
const [exe, out] = process.argv.slice(2, 4).map(p => path.resolve(p));
fs.mkdirSync(out, { recursive: true });
const { ps, tell, launch, connect } = begin({
  exe,
  port: Number(process.env.TRY_PORT) || 9343,
  own: { music: false, move: true, photos: false },
  more: ['-Quiet'],
});
let app = null,
  page = null,
  code = 0,
  at = [640, 200],
  n = 0;
const shot = name => tell(`shot ${path.join(out, `games-${++n}-${name}.png`)}`),
  put = async (x, y) => {
    at = [Math.round(x), Math.round(y)];
    if (linux) execFileSync('xdotool', ['mousemove', ...at], { env: { ...process.env, DISPLAY: process.env.TRY_HOST } });
    else await tell(`mouse ${at.join(' ')}`);
  },
  /* px a second */
  go = async (x, y, fast = 700) => {
    const [x0, y0] = at,
      ms = (Math.hypot(x - x0, y - y0) / fast) * 1000,
      t0 = Date.now();
    for (let k = 0; k < 1; await wait(12)) {
      k = ms ? Math.min(1, (Date.now() - t0) / ms) : 1;
      const q = k * k * (3 - 2 * k);
      await put(x0 + (x - x0) * q, y0 + (y - y0) * q);
    }
  },
  /* the middle of what this finds on the page, on the screen */
  spot = (q, text = '') =>
    page.run(
      (q, text) => {
        const e = [...document.querySelectorAll(q)].find(x => (x.ariaLabel || x.innerText || '').startsWith(text)),
          r = e?.getBoundingClientRect(),
          d = devicePixelRatio;
        return r?.width ? [(r.left + r.width / 2) * d, (r.top + r.height / 2) * d] : null;
      },
      q,
      text,
    ),
  click = async (q, text, rest = 250) => {
    const p = await until(() => spot(q, text), 5000);
    if (!p) return check(`there is ${q} ${text || ''}`, false);
    await go(...p);
    await wait(rest);
    await tell('down');
    await wait(60);
    await tell('up');
  },
  on = () => page.run(() => pixelMascots.store.world.games.on?.id || ''),
  why = () => page.run(() => pixelMascots.store.world.games.ended),
  count = id => page.run(id => pixelMascots.store.save.pets[id].n?.played || 0, id),
  /* over its head and through the small menu, the way you would */
  menu = async id => {
    /* nobody stands in front of it, or the click is theirs, and both are where they mean to be */
    const t0 = Date.now(), // a small Mac's Dock has no room for that: after a while they stand as far apart as they can
      p = await until(
        () =>
          page.run(
            (id, tight) => {
              const { store } = pixelMascots,
                p = store.pet(id),
                q = store.world.pets.find(q => q !== p);
              if (p.busy || q?.busy) return null;
              if (!q || tight || Math.abs(q.x - p.x) > q.half + p.half + 60) return [p.x, p.y - p.high / 2];
              q.go(() => q.walk(innerWidth * (p.x > innerWidth / 2 ? 0.15 : 0.85))); // there is room, on a small screen too
              return null;
            },
            id,
            Date.now() - t0 > 8000,
          ),
        30000,
      );
    if (!p) {
      const at = () => pixelMascots.store.world.pets.map(q => [q.id, Math.round(q.x), Math.round(q.half), q.busy, q.status]);
      check(`${id} is free, with nobody in front`, false, await page.run(at));
      return null;
    }
    await go(...p);
    await wait(300);
    await page.run(id => {
      document.querySelector('#dots')?.removeAttribute('id');
      pixelMascots.store.pet(id).more.id = 'dots';
    }, id);
    await click('#dots');
    return until(() => page.run(() => !!document.querySelector('.pxm-quick')), 2000);
  },
  play = async (id, name, face) => {
    /* on a slow computer it may have set off just before the click, and then you click once more, as anybody would */
    for (let i = 0; !(await menu(id)); i++) {
      if (i === 3) return check(`the small menu of ${id} opens`, false);
      console.log('no menu there, once more');
      await wait(1000);
    }
    await wait(300);
    if (face) await shot(`${face}-menu`);
    await click('.pxm-quick button', 'Play');
    await wait(400);
    if (face) await shot(`${face}-games`);
    check(
      'every game can be read and pressed',
      await page.run(() => {
        const e = document.querySelector('.pxm-quick'),
          c = e.getBoundingClientRect(),
          l = [...e.querySelectorAll('.pxm-tiles button')].map(b => b.getBoundingClientRect());
        return l.length === 3 && l.every(r => r.left >= c.left && r.right <= c.right && r.top >= c.top && r.bottom <= c.bottom);
      }),
    );
    await click('.pxm-quick button', name);
    return until(on, 10000);
  };
try {
  app = launch();
  page = await connect();
  await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000);
  await page.run(() => {
    const { store } = pixelMascots;
    store.set({ sound: false });
    store.choose('gus');
    store.set({ unlocked: true });
    store.set({ pets: ['gus', 'bruno'], places: ['floor'], surprises: 'never', things: 0, wander: 'none', size: 'large' });
    store.show(null);
  });
  await wait(9000);

  const only = process.env.GAMES?.split(',') || ['rps', 'catch', 'sneak', 'window', 'asks'];
  if (only.includes('rps')) {
    check('rock, paper, scissors begins', (await play('gus', 'Rock', 'rps')) === 'rps');
    const free = '.pxm-hand.pxm-on button';
    /* Gus shows what would have beaten you the last time. One after the other would be the same as his every time, this way round you win */
    for (let i = 0; i < 9; i++) {
      await until(async () => (await spot(free)) || !(await on()), 12000);
      if (!(await on())) break;
      if (!i) await shot('rps-hands');
      await wait(500);
      await page.run((free, i) => (document.querySelectorAll(free)[(i * 2) % 3].id = `choice${i}`), free, i);
      /* now and then you think about it, with the pointer at rest: the click is no typing */
      await click(`#choice${i}`, '', i % 2 ? 250 : 1900);
      await wait(900);
      if (!i) await shot('rps-shown');
      await until(async () => !(await spot(free)), 2000);
    }
    check('it is played to its end', !!(await until(async () => !(await on()), 15000)) && (await count('gus')) === 1, [
      await count('gus'),
      await why(),
    ]);
    await wait(2500);
  }
  if (only.includes('catch')) {
    check('catch the snack begins', (await play('bruno', 'Catch')) === 'catch');
    for (const t0 = Date.now(); (await on()) && Date.now() - t0 < 40000; await wait(30)) {
      /* under the lowest good one */
      const to = await page.run(() => {
        const l = [...document.querySelectorAll('.pxm-falls')]
          .map(e => [e.getBoundingClientRect(), e.dataset.bad])
          .filter(x => !x[1]);
        l.sort((a, b) => b[0].top - a[0].top);
        return l[0] && [l[0][0].left + l[0][0].width / 2, Math.min(innerHeight - 90, l[0][0].top + 40)];
      });
      if (to) {
        const d = Math.hypot(to[0] - at[0], to[1] - at[1]),
          k = Math.min(1, 26 / (d || 1));
        await put(at[0] + (to[0] - at[0]) * k, at[1] + (to[1] - at[1]) * k);
      }
      if (Date.now() - t0 > 7000 && !fs.existsSync(path.join(out, 'games-catch.png')))
        await tell(`shot ${path.join(out, 'games-catch.png')}`);
    }
    check('and is over after a while', !(await on()) && (await count('bruno')) === 1, [await count('bruno'), await why()]);
    await wait(3000);
  }
  if (only.includes('sneak')) {
    check('get it back begins', (await play('gus', 'Get it back')) === 'sneak');
    const was = await count('gus');
    let seen = '';
    for (const t0 = Date.now(); (await on()) && Date.now() - t0 < 70000; await wait(25)) {
      const s = await page.run(() => {
        const p = pixelMascots.store.pet('gus'),
          key = [...document.querySelectorAll('#mascots canvas')]
            .find(c => c.width === 13 && c.height === 6)
            ?.getBoundingClientRect();
        return {
          says: document.querySelector('.pxm-score span')?.textContent || '',
          key: key && [key.left + key.width / 2, key.top + key.height / 2],
          x: p.x,
        };
      });
      if (s.says !== seen) await shot(`sneak-${(seen = s.says).replace(/\W+/g, '-').slice(0, 24)}`);
      const mine = /have it/.test(s.says),
        to = mine ? [s.x > 640 ? s.x - 520 : s.x + 520, 420] : s.key;
      if (to && (mine || /away/.test(s.says))) {
        const d = Math.hypot(to[0] - at[0], to[1] - at[1]),
          k = Math.min(1, 9 / (d || 1));
        await put(at[0] + (to[0] - at[0]) * k, at[1] + (to[1] - at[1]) * k);
      }
    }
    check('and ends', !(await on()) && (await count('gus')) === was + 1, [was, await count('gus'), await why()]);
    await wait(4000);
  }
  if (only.includes('window')) {
    if (!linux) {
      await tell('new two 700 120');
      await tell('new one 380 120');
    }
    /* a Mac lets no program come to the front by itself, only by a click */
    const front = async (name, x) => {
      if (!mac) return tell(`front ${name}`);
      await go(x, 230);
      await tell('down');
      await wait(60);
      await tell('up');
    };
    await front('one', 530);
    await wait(2500);
    check('one begins', (await play('bruno', 'Rock')) === 'rps');
    await until(() => spot('.pxm-hand'), 8000);
    await wait(1500);
    await put(at[0] - 3, at[1]);
    await front('two', 850);
    check('a click on another window ends it', !!(await until(async () => !(await on()), 6000)), await why());
    check('and nothing is left of it', !!(await until(async () => !(await spot('.pxm-hand, .pxm-score')), 3000)));
    await wait(3000);
  }
  if (only.includes('asks')) {
    await page.run(() => pixelMascots.store.world.games.ask(pixelMascots.store.pet('bruno')));
    await wait(600);
    await shot('asks');
    await click('.pxm-answers button', 'Play');
    check('one that asks you is taken at its word', !!(await until(on, 8000)));
    await click('.pxm-score button');
    check('and the × ends it', !!(await until(async () => !(await on()), 4000)));
  }
} catch (e) {
  code = 1;
  console.error(e);
}
app?.kill();
await tell('quit').catch(() => {});
ps.kill();
console.log(failed.length ? `${failed.length} failed` : 'all well');
process.exit(code || (failed.length ? 1 : 0));
