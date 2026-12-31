/* Tries midnight on New Year's Eve in the built app: two of them, friends in one room, with a relay of our own between them. Their
   clocks are put forward to a minute before it, nothing else is changed:
     (cd relay && npm ci) && node desktop/try/newyear.mjs "…/Pixel Mascots.exe" pictures */
import fs from 'node:fs';
import path from 'node:path';
import { createRelay } from '../../relay/src/server.js';
import { begin, check, failed, until, wait } from './kit.mjs';

const [exe, out] = process.argv.slice(2, 4).map(p => path.resolve(p));
fs.mkdirSync(out, { recursive: true });
const relay = createRelay(),
  env = { PIXEL_MASCOTS_RELAY: `ws://127.0.0.1:${await relay.listen(0, '127.0.0.1')}/v1`, PIXEL_MASCOTS_NO_KEYS: '1' },
  one = port => {
    const x = begin({ exe, port, own: { music: false, move: true, photos: false }, env, more: ['-Quiet'] });
    return { ...x, app: x.launch() };
  },
  all = [one(9361), one(9362)],
  state = p => p.run(() => pixelMascots.friends.state),
  say = (p, what, value) => p.run((what, value) => pixelMascots.friends.ask(what, value), what, value),
  shot = async (page, name) => {
    const { width, height } = await page.run(() => ({ width: innerWidth, height: innerHeight }));
    await page.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 40, g: 34, b: 56, a: 1 } });
    const x = await page.send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width, height, scale: 1 } });
    fs.writeFileSync(path.join(out, `newyear-${name}.png`), x.result.data, 'base64');
  },
  now = p =>
    p.run(() => {
      const w = pixelMascots.store.world;
      return {
        on: !!w.newyear.on,
        still: [w.mode(), document.hidden, w.still].join(),
        who: w.pets.filter(q => !q.gone).map(q => [q.pack.id, q.wears]),
      };
    }),
  kinds = s => new Set(s.who.map(([id]) => id)).size;
let code = 0;
try {
  const pages = await Promise.all(all.map(x => x.connect())),
    [a, b] = pages;
  for (const [p, pets] of [
    [a, ['bruno', 'cobble']],
    [b, ['gus']],
  ]) {
    await until(() => p.run(() => !!window.pixelMascots?.store.world), 30000);
    await p.run(pets => {
      const { store } = pixelMascots;
      for (const x of pets) store.choose(x);
      store.set({ sound: false, unlocked: true, season: false, pets, surprises: 'never', things: 0, quiet: 'off' });
      store.show(null);
    }, pets);
    await say(p, 'on', true);
  }
  await until(async () => (await state(a)).code && (await state(b)).code);
  await say(b, 'add', { code: (await state(a)).code, name: 'Alex' });
  await say(a, 'add', { code: (await state(b)).code, name: 'Mia' });
  await until(async () => (await state(b)).list[0].here && (await state(a)).list[0].yes);
  await say(b, 'visit', (await state(a)).code);
  check(
    'they are together',
    !!(await until(async () => (await now(a)).who.length === 3 && (await now(b)).who.length >= 2, 20000)),
  );
  const before = await Promise.all(pages.map(now));
  await wait(3000);
  const left = 60000;
  for (const p of pages)
    await p.run(left => {
      const real = Date.now.bind(Date),
        d = new Date(),
        ahead = new Date(d.getMonth() ? d.getFullYear() + 1 : d.getFullYear(), 0, 1).getTime() - left - real();
      Date.now = () => real() + ahead;
    }, left);
  const t0 = Date.now(),
    at = s => wait(t0 + left + s * 1000 - Date.now());
  for (const s of [-44, -36, -20, -3.5, 2, 9, 17]) {
    await at(s);
    await Promise.all(pages.map((p, i) => shot(p, `${s < 0 ? 'a' : 'b'}${String(Math.abs(s)).padStart(4, '0')}-${'ab'[i]}`)));
    const l = await Promise.all(pages.map(now));
    console.log(s, JSON.stringify(l));
    if (s === -20 || s === 2) {
      check(
        `${s} s: it is on, on both screens`,
        l.every(x => x.on),
      );
      check(
        `${s} s: more have come than live there`,
        l.every((x, i) => kinds(x) > kinds(before[i])),
      );
      check(
        `${s} s: nobody is in plain clothes`,
        l.every(x => x.who.every(([, wear]) => wear !== 'plain')),
      );
    }
  }
  await at(50);
  const after = await Promise.all(pages.map(now));
  check('it is over, and the visitors are gone', after.every((x, i) => !x.on && x.who.length === before[i].who.length), after); // prettier-ignore
  check('they wear what they wore before', JSON.stringify(after.map(x => x.who.sort())) === JSON.stringify(before.map(x => x.who.sort())), before); // prettier-ignore
  await Promise.all(pages.map((p, i) => shot(p, `c-${'ab'[i]}`)));
} catch (e) {
  console.error(e);
  code = 1;
} finally {
  for (const x of all) x.app.kill();
  await wait(1000);
  process.exit(code || (failed.length ? 1 : 0));
}
