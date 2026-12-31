/* Tries the small card the three dots open in the built app, and the picture taken from it:
     node desktop/try/quick.mjs "…/Pixel Mascots.exe" pictures [--keys]
   It never touches the pointer. --keys also copies a picture and presses beside the card with the real pointer, so only where nobody
   is working. */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { begin, check, failed, linux, until, wait } from './kit.mjs';

const [exe, out] = process.argv.slice(2, 4).map(p => path.resolve(p));
fs.mkdirSync(out, { recursive: true });
const { data, ps, tell, launch, connect } = begin({
  exe,
  port: 9346,
  own: { music: false, move: true, photos: false },
  more: ['-Quiet'],
});
let app = null,
  page = null,
  code = 0;
/* the mascot with what is over it, on a plain ground: the page itself is see-through */
const shot = async (n, dark = false) => {
    await page.send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-color-scheme', value: dark ? 'dark' : 'light' }],
    });
    await page.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 92, g: 112, b: 160, a: 1 } });
    await wait(400);
    const clip = await page.run(() => {
      const p = pixelMascots.store.pet('bruno'),
        b = document.getElementById('mascots').getBoundingClientRect();
      return { x: Math.max(0, p.x + b.left - 260), y: Math.max(0, p.y + b.top - 550), width: 520, height: 560, scale: 2 };
    });
    const x = await page.send('Page.captureScreenshot', { format: 'png', clip });
    fs.writeFileSync(path.join(out, `quick-${n}.png`), x.result.data, 'base64');
  },
  dots = () => page.run(() => pixelMascots.store.pet('bruno').more.click()),
  press = (where, name) =>
    page.run(
      (where, name) => {
        const b = [...document.querySelectorAll(`${where} button`)].find(x => (x.ariaLabel || x.innerText).startsWith(name));
        b?.click();
        return !!b;
      },
      where,
      name,
    ),
  is = q => page.run(q => !!document.querySelector(q), q),
  moments = () => {
    try {
      return JSON.parse(fs.readFileSync(path.join(data, 'mascots/moments.json'), 'utf8'));
    } catch {
      return [];
    }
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
    store.set({ pets: ['gus', 'bruno'], surprises: 'never', things: 0, wander: 'none' });
    store.show(null);
  });
  await wait(9000);

  await dots();
  check('the dots open the card, not the panel', (await is('.pxm-quick')) && !(await is('.pxm-panel')));
  await shot('1-card');
  /* its pictures take the colour of the words when it opens */
  await dots();
  await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] });
  await wait(300);
  await dots();
  await shot('2-dark', true);
  if (!(await is('.pxm-quick:not(.pxm-going)'))) await dots(); // your pointer is far away, and a slow computer takes its time for a picture
  check(
    'all of it is on the screen, and nobody’s face is behind it',
    await page.run(() => {
      const r = document.querySelector('.pxm-quick').getBoundingClientRect(),
        p = pixelMascots.store.pet('bruno'),
        b = document.getElementById('mascots').getBoundingClientRect();
      return r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= p.y + b.top - p.high;
    }),
  );
  await dots();
  check('and close it again', !!(await until(async () => !(await is('.pxm-quick')), 2000)));

  /* the presses that go to a window behind it: nobody tells the page of those */
  if (process.argv.includes('--keys')) {
    const spot = q =>
        page.run(q => {
          const { left, top, right, bottom } = document.querySelector(q).getBoundingClientRect(),
            d = devicePixelRatio;
          return [left, top, right, bottom].map(v => Math.round(v * d));
        }, q),
      go = async (x, y) => {
        if (linux) execFileSync('xdotool', ['mousemove', x, y], { env: { ...process.env, DISPLAY: process.env.TRY_HOST } });
        else await tell(`mouse ${x} ${y}`);
        await wait(250);
      },
      click = async () => {
        await tell('down');
        await wait(60);
        await tell('up');
      },
      clicks = async () => JSON.parse(await tell('ask')).clicks,
      gone = ms => until(async () => !(await is('.pxm-quick:not(.pxm-going)')), ms);
    if (process.env.XDG_SESSION_TYPE === 'wayland') {
      /* a desktop in a window of another one tells of a pointer that moves only now and then, so here it is just one press, before
         the card would go by itself */
      await go(40, 200);
      await dots();
      await wait(300);
      check('it is there', await is('.pxm-quick:not(.pxm-going)'));
      await click();
      check('a press far from it closes it', !!(await gone(300)));
      await wait(1500);
    } else {
      await go(5, 5);
      await page.run(() => (pixelMascots.store.pet('bruno').hit.id = 'try-hit'));
      await dots();
      /* measured on the very card that is pressed beside: closed and opened again it can be somewhere else, for they walk */
      const [x0, y0, x1] = await spot('.pxm-quick'),
        wide = await page.run(() => innerWidth * devicePixelRatio),
        right = x1 + 320 < wide,
        beside = [right ? x1 + 40 : x0 - 40, y0 + 90];
      await go(...beside);
      await tell(`new near ${right ? x1 + 10 : x0 - 310} ${y0}`);
      await wait(1500);
      check('it stays while the pointer is close to it', await is('.pxm-quick:not(.pxm-going)'));
      const [a, b, c] = await spot('.pxm-quick header');
      await go(Math.round((a + c) / 2), b + 6);
      await click();
      await wait(400);
      check('and when you press on it', await is('.pxm-quick:not(.pxm-going)'));
      await go(...beside);
      /* the other one may be standing there just then, and would take the press: then we wait until the place is free */
      const there = () =>
        page.run(([x, y]) => {
          const e = document.elementFromPoint(x / devicePixelRatio, y / devicePixelRatio);
          return !e || e === document.documentElement || e === document.body ? '' : String(e.className) || e.tagName;
        }, beside);
      await until(async () => {
        const who = await there();
        if (who) console.log('in the way of the press:', who);
        await wait(300);
        return !who && !(await there());
      }, 20000);
      const had = await clicks();
      await click();
      check('a press right beside it, on another window, closes it', !!(await gone(2000)), { beside, card: [x0, y0, x1] });
      check('and that window gets it too', !!(await until(async () => (await clicks()) === had + 1, 3000)), [
        await tell('ask'),
        await there(),
      ]);
      await tell('close near').catch(() => {});
      await wait(800);
      await dots();
      const [l, t, r, u] = await spot('#try-hit');
      await go(Math.round((l + r) / 2), Math.round((t + u) / 2));
      await click();
      check('and so does one on the mascot itself', !!(await gone(2000)));
      await go(5, 5);
      await wait(1500);
    }
  }

  await dots();
  await press('.pxm-quick', 'Photo');
  check('with a small light', await is('.pxm-light'));
  check('a picture comes up', !!(await until(() => is('.pxm-asked'), 8000)));
  await shot('3-photo');
  const m = moments()[0];
  check('of nobody but the one you asked', m?.by === 'bruno' && m.who.length === 1, m?.who);
  if (process.argv.includes('--keys')) {
    await press('.pxm-asked', 'Copy');
    const says = () => page.run(() => pixelMascots.store.pet('bruno').bubble?.textContent || '');
    check('it is copied, and says so', !!(await until(async () => (await says()).startsWith('Copied!'), 10000)), await says());
    await shot('4-copied');
    await dots();
    await press('.pxm-quick', 'Photo');
    await until(() => is('.pxm-asked:not(.pxm-going)'), 8000);
  }
  await press('.pxm-asked', 'Keep');
  check('it is kept', !!(await until(async () => moments().some(x => !x.waits), 8000)));

  await wait(500);
  const snacks = () => page.run(() => Object.values(pixelMascots.store.save.pets.bruno.snacks).reduce((a, b) => a + b, 0)),
    had = await snacks();
  await dots();
  await press('.pxm-quick', 'Snack');
  check('a snack is given', (await snacks()) === had - 1);
  await wait(1500);
  await page.run(() => pixelMascots.store.pet('bruno').hit.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' })));
  check(
    'Enter opens it with the first button chosen',
    await page.run(() => document.activeElement?.innerText.startsWith('Photo')),
  );
  await page.run(() => document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })));
  check('and Escape closes it', !!(await until(async () => !(await is('.pxm-quick')), 2000)));
  await dots();
  await press('.pxm-quick', 'Open the panel');
  check('the panel', !!(await until(() => is('.pxm-panel'), 5000)));
  await page.run(() => pixelMascots.store.show(null));
  await wait(600);
  await dots();
  await press('.pxm-quick', 'Book');
  check('the book', !!(await until(() => is('.pxm-book'), 5000)));
  await page.run(() => pixelMascots.album.close());
  await wait(600);
  await dots();
  await press('.pxm-quick', 'Send away');
  check('and it leaves', (await page.run(() => pixelMascots.store.settings.pets.join())) === 'gus');
} catch (e) {
  code = 1;
  console.error(e);
}
app?.kill();
await tell('quit').catch(() => {});
ps.kill();
if (!code && failed.length) code = 1;
console.log(code ? `${failed.length} failed` : 'all good');
process.exit(code);
