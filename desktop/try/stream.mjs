/* Tries the window for streams in the built app:
     node desktop/try/stream.mjs "…/Pixel Mascots.exe" pictures
   It covers its window once with another, makes no sound and never touches the real pointer. */
import fs from 'node:fs';
import path from 'node:path';
import { begin, check, failed, linux, mac, until, wait } from './kit.mjs';

const [exe, out] = process.argv.slice(2, 4).map(p => path.resolve(p));
fs.mkdirSync(out, { recursive: true });
const { data, ps, tell, launch, connect } = begin({
  exe,
  port: 9342,
  own: { music: false, move: true, photos: false },
  more: ['-Quiet'],
});
const app = launch(),
  own = () => JSON.parse(fs.readFileSync(path.join(data, 'mascots/app.json'), 'utf8')).stream;
try {
  const page = await connect();
  await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000);
  await page.run(() => {
    const { store } = pixelMascots;
    store.set({ sound: false });
    store.choose('gus');
    store.set({ unlocked: true });
    store.edit(v => (v.pets.rollo.snacks[store.pack('rollo').foods[0].id] = 3));
    store.set({ pets: ['cobble', 'rollo', 'bruno'], surprises: 'never', things: 0, wander: 'little' });
    store.show('rollo', 'settings');
  });
  const set = x => page.run(x => desktop.say('stream', 'set', x), x),
    shot = async (p, n) => {
      if (p !== page) await p.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
      const x = await p.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(out, `stream-${n}.png`), x.result.data, 'base64');
    },
    here = () =>
      page.run(() =>
        pixelMascots.store.world.pets
          .map(p => p.id)
          .sort()
          .join(),
      );
  await wait(2500);
  /* as you do it: the last tab of the settings, and the switch */
  await page.run(() => {
    const tabs = [...document.querySelectorAll('.pxm-top [role=tab]')];
    tabs.at(-1).click();
  });
  await wait(300);
  await page.run(() => document.querySelector('.pxm-panel input[aria-label="Stream window"]').click());
  let live = await connect('stream');
  const there = () =>
    live.run(() =>
      (window.pixelStream?.store.world?.pets || [])
        .map(p => p.id)
        .sort()
        .join(),
    );
  check('the first one of them is in the window', !!(await until(async () => (await there()) === 'cobble', 20000)));
  check('and has left the desktop', !!(await until(async () => (await here()) === 'bruno,rollo', 5000)), await here());
  await page.run(() =>
    [...document.querySelectorAll('.pxm-panel .pxm-field button')].find(b => b.innerText === 'Open …').click(),
  );
  check('its settings open in the place of the panel', !!(await until(() => page.run(() => !!document.querySelector('.pxm-menu .pxm-stream') && !document.querySelector('.pxm-panel')), 5000))); // prettier-ignore
  await wait(3700);
  check('a small stream shows how it looks', await page.run(async () => {
    const c = document.querySelector('.pxm-preview canvas'), a = c.toDataURL();
    await new Promise(ok => setTimeout(ok, 700));
    return c.toDataURL() !== a;
  })); // prettier-ignore
  await shot(page, '1-settings');
  await page.run(() => document.querySelector('.pxm-menu header button').click());
  check('and close again', !!(await until(() => page.run(() => !document.querySelector('.pxm-menu')), 3000)));
  await set({ who: ['cobble', 'rollo'] });
  check('a second one goes there too', !!(await until(async () => (await there()) === 'cobble,rollo', 8000)));
  await wait(5000);
  await shot(live, '2-strip');
  check(
    'nothing is behind them',
    await live.run(
      () => getComputedStyle(document.body).backgroundColor === 'rgba(0, 0, 0, 0)' && document.querySelector('#back').hidden,
    ),
  );

  /* one life: what is chosen in the panel is seen there, and what happens there counts here */
  await page.run(() => pixelMascots.store.wear('rollo', pixelMascots.store.pack('rollo').wear[3].id));
  check(
    'an outfit from the panel arrives',
    !!(await until(
      () => live.run(() => pixelStream.store.save.pets.rollo.wear === pixelStream.store.pack('rollo').wear[3].id),
      4000,
    )),
  );
  const xp = await page.run(() => pixelMascots.store.save.pets.rollo.xp),
    snack = async () => {
      await page.run(() => {
        const { store } = pixelMascots;
        store.hand('rollo').feed(store.pack('rollo').foods[0].id);
      });
      return until(() => page.run(xp => pixelMascots.store.save.pets.rollo.xp > xp, xp), 25000);
    };
  /* Salty may thump his staff beside him: knocked away before the first bite, he gets the snack back and is given it again */
  check('a snack from the panel is eaten there and counts here', !!((await snack()) || (await snack())));
  check(
    'and the outfit is still the one you chose',
    await page.run(() => pixelMascots.store.save.pets.rollo.wear === pixelMascots.store.pack('rollo').wear[3].id),
  );

  /* a place behind them */
  await set({ shape: 'picture', behind: 'place', scene: '' });
  check(
    'the picture has a place behind it',
    !!(await until(() => live.run(() => !document.querySelector('#back').hidden), 5000)),
  );
  check('and its own size', !!(await until(() => live.run(() => innerWidth === 388 && innerHeight === 208), 5000)));
  await wait(3000);
  await shot(live, '3-picture');
  const moves = () => live.run(() => document.querySelector('#front').toDataURL());
  const one = await moves();
  check('something moves in it', !!(await until(async () => (await moves()) !== one, 6000)));
  /* the way a game covers it: it must not stand still in the stream then */
  if (!linux) {
    const at = await live.run(() => [screenX - 40, screenY - 40, outerWidth + 80, outerHeight + 80]);
    await tell(`still cover ${at.join(' ')} DimGray`);
    await wait(3000);
    const was = await moves();
    check('it goes on behind another window', !!(await until(async () => (await moves()) !== was, 6000)));
    if (mac) {
      await tell(`shot ${path.join(out, 'stream-3-covered.png')}`);
      check('OBS can list it', (await tell('listed Pixel Mascots for your stream')).trim() === 'yes');
    }
    await tell('close cover');
  }
  await set({ behind: 'colour', colour: '#ff00ff' });
  check(
    'a colour instead',
    !!(await until(() => live.run(() => getComputedStyle(document.body).backgroundColor === 'rgb(255, 0, 255)'), 5000)),
  );
  await shot(live, '4-colour');

  /* the whole stream, and a line drawn with the pointer */
  if (mac) await tell(`shot ${path.join(out, 'stream-4-screen.png')}`);
  await set({ shape: 'whole', behind: 'nothing', sizes: { ...own().sizes, whole: [1000, 560] } });
  await until(() => live.run(() => innerWidth === 1000), 5000);
  const frame = await connect('frame');
  await page.run(() => {
    pixelMascots.store.show(null);
    desktop.say('stream', 'find', 'lines');
  });
  check(
    'you can draw',
    !!(await until(
      () => frame.run(() => document.body.classList.contains('draws') && document.visibilityState === 'visible'),
      5000,
    )),
  );
  await wait(700); // a press before the first picture of a window is lost
  const mouse = (type, x, y, buttons) =>
      frame.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons, clickCount: 1, pointerType: 'mouse' }),
    draw = async (x0, x1, y) => {
      const r = await frame.run(() => {
        const { left, top } = document.querySelector('#inner').getBoundingClientRect();
        return { left, top };
      });
      await mouse('mousePressed', r.left + x0, r.top + y, 1);
      for (let i = 1; i <= 5; i++) await mouse('mouseMoved', r.left + x0 + ((x1 - x0) * i) / 5, r.top + y, 1);
      await mouse('mouseReleased', r.left + x1, r.top + y, 0);
    };
  await draw(60, 420, 330);
  await draw(940, 640, 200);
  await draw(100, 120, 60); // too short
  check('two lines are kept', !!(await until(async () => own().lines.length === 2, 4000)), own().lines);
  await shot(frame, '5-draws');
  const stands = () =>
    live.run(
      () => pixelStream.store.world.pets.every(p => /^lines/.test(p.key) && !p.air) && pixelStream.store.world.pets.length === 2,
    );
  check('they stand on them', !!(await until(stands, 15000)));
  await wait(1000);
  await shot(live, '6-whole');
  await frame.run(() => document.querySelector('#done').click());
  check('done', !!(await until(() => frame.run(() => !document.body.classList.contains('draws')), 4000)));

  /* closed, everybody is back home */
  await frame.run(() => document.querySelector('#close').click()).catch(() => {}); // it goes with its page
  check('× closes it', !!(await until(async () => own().on === false, 4000)));
  check(
    'and they are back on the desktop',
    !!(await until(async () => (await here()) === 'bruno,cobble,rollo', 8000)),
    await here(),
  );
  await wait(1500);
  await shot(page, '7-back');
  live.close();
  frame.close();
  /* sent away, nothing of it is left; called back, it is there again */
  await set({ on: true, shape: 'strip' });
  live = await connect('stream');
  await page.run(() => pixelMascots.store.show('bruno', 'settings'));
  await page.run(() => pixelMascots.store.set({ on: false }));
  const list = async () => (await (await fetch('http://127.0.0.1:9342/json')).json()).map(t => t.url.split('/').at(-1));
  check('sent away, that window goes too', !!(await until(async () => !(await list()).includes('stream.html'), 5000)));
  await page.run(() => pixelMascots.store.set({ on: true }));
  check('and comes back with them', !!(await until(async () => (await list()).includes('stream.html'), 5000)));
  page.close();
} catch (e) {
  console.error(e);
  failed.push(String(e));
}
app.kill();
await tell('quit').catch(() => {});
ps.kill();
console.log(failed.length ? `\n${failed.length} failed` : '\nall good');
process.exit(failed.length ? 1 : 0);
