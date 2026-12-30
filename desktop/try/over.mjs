/* Tries the programs they may stay in front of in full screen, with the built app and a real window that fills the screen:
     node desktop/try/over.mjs "…/Pixel Mascots.exe" pictures
   It uses the real pointer, so only where nobody is working. */
import fs from 'node:fs';
import path from 'node:path';
import { begin, check, colours, failed, until, wait } from './kit.mjs';

const [exe, out] = process.argv.slice(2, 4).map(p => path.resolve(p));
fs.mkdirSync(out, { recursive: true });
const { data, ps, tell, launch, connect } = begin({ exe, port: 9351, own: { music: false, move: true, photos: false } }),
  file = n => path.join(out, `over-${n}.png`),
  shot = n => tell(`shot ${file(n)}`),
  ask = async () => JSON.parse(await tell('ask'));
let app = null;
try {
  await until(async () => (await ask()).forms.length === 2, 60000);
  app = launch();
  const page = await connect();
  await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000);
  const { can } = await page.run(async () => (await window.desktop.begin()).own);
  if (can.over) {
    await page.run(() => {
      const { store } = pixelMascots;
      store.set({ sound: false });
      store.choose('cobble');
      store.set({ unlocked: true });
      store.set({ pets: ['cobble', 'rollo'], surprises: 'never', things: 0, wander: 'none' });
      store.show(null);
    });
    await wait(6000);
    const desk = () => page.run(() => pixelMascots.desk.now),
      seen = () => page.run(() => document.visibilityState === 'visible'),
      programs = () => page.run(() => window.desktop.programs()),
      mine = async () => (await programs()).find(p => /powershell|mascots-try/.test(p.id)),
      /* where he is in a picture of the screen */
      him = () =>
        page.run(() => {
          const p = pixelMascots.store.pet('cobble'),
            [x, y] = pixelMascots.desk.now.at;
          return {
            x: p.x,
            y: p.y,
            high: p.high,
            half: p.half,
            at: [x, y],
            dpr: devicePixelRatio,
            taps: p.own.n.tap || 0,
            air: p.air,
          };
        }),
      box = q => ({
        x0: (q.x - q.half) * q.dpr,
        x1: (q.x + q.half) * q.dpr,
        y0: (q.y - q.high) * q.dpr,
        y1: q.y * q.dpr,
      }),
      stands = () =>
        until(async () => (q => !q.air && (async () => (await wait(400), (await him()).y === q.y))())(await him()), 8000),
      looks = async n => {
        await stands();
        await wait(600);
        await shot(n);
        const l = colours(file(n), box(await him()));
        return [...l].filter(([, k]) => k > 8).length;
      };

    const usual = await desk();
    await tell('full two');
    check('from the start they leave', !!(await until(async () => !(await seen()), 8000)));
    /* long enough to count as a program that fills screens */
    await wait(6000);
    await tell('normal two');
    check('and come back', !!(await until(seen, 10000)));
    await wait(1500);
    const kept = JSON.parse(fs.readFileSync(path.join(data, 'mascots/app.json'), 'utf8')).filled;
    check('it is remembered as one that fills a screen', kept?.length === 1 && !!kept[0].name, kept);

    /* chosen in the panel, as you would */
    await page.run(() => pixelMascots.store.show('cobble', 'settings'));
    await wait(1200);
    await page.run(() => {
      [...document.querySelectorAll('.pxm-panel summary, .pxm-panel button')]
        .find(b => b.textContent.trim().startsWith('Places'))
        ?.click();
    });
    await wait(600);
    const { id, name } = await mine();
    const pressed = await page.run(name => {
      const e = [...document.querySelectorAll('.pxm-programs .pxm-switch')].find(
        b => b.ariaLabel === `Mascots in front of ${name} in full screen`,
      );
      e?.scrollIntoView({ block: 'center' });
      e?.click();
      return !!e;
    }, name);
    await wait(700);
    check('its switch is in the settings', pressed && (await mine()).over === true, [id, name]);
    await shot('settings');
    await page.run(() => pixelMascots.store.show(null));
    await wait(900);

    await tell('full two');
    if (process.platform === 'win32') {
      /* The taskbar only goes behind a window that has the keyboard, as a game does. Windows gives it to who is clicked, not to
         every program that asks */
      const two = (await ask()).forms.find(f => f.name === 'two').id;
      await tell('mouse 500 300');
      await tell('down');
      await tell('up');
      await until(async () => (await ask()).front === two, 5000);
      check('it has the keyboard', (await ask()).front === two, [two, (await ask()).front]);
    }
    const now = await until(async () => (d => d.over?.length && d)(await desk()), 8000);
    check('it knows that it is in front of a program in full screen', !!now && now.game && !now.full, now);
    await wait(2500);
    check('they stay', await seen());
    check(
      'at the very bottom of the screen, without the taskbar',
      now?.floors.length === 1 && Math.abs(now.floors[0].y - now.h) < 1,
      [usual.floors, now?.floors],
    );
    const drawn = await looks('full-screen');
    check('and are to be seen in front of it', drawn > 4, drawn);
    check('nothing is to be heard', await page.run(() => pixelMascots.desk.quiet));

    /* clicks */
    const q = await him(),
      { clicks } = await ask(),
      [x, y] = [Math.round((q.x + q.at[0]) * q.dpr), Math.round((q.y + q.at[1] - q.high * 0.4) * q.dpr)];
    await tell(`mouse ${x + 2} ${y}`);
    await wait(300);
    await tell(`mouse ${x} ${y}`);
    await wait(700);
    const under = process.platform === 'win32' ? await tell(`under ${x} ${y}`) : '';
    await tell('down');
    await tell('up');
    await wait(600);
    const after = await him();
    check('a click on one of them goes to the program', (await ask()).clicks === clicks + 1 && after.taps === q.taps, [
      clicks,
      (await ask()).clicks,
      q.taps,
      after.taps,
      [x, y],
      under,
    ]);
    if (process.platform === 'win32') {
      await tell('top two on');
      await tell('front two');
      await wait(1200);
      const above = await looks('in-front-of-everything');
      check('also when the program puts itself in front of everything', above > 4, above);
      await tell('top two off');
    }
    /* no longer chosen, while it fills the screen */
    await page.run(id => window.desktop.say('own', { app: id, over: false }), id);
    check('switched off, they leave at once', !!(await until(async () => !(await seen()), 8000)));
    await tell('normal two');
    check('and are back afterwards', !!(await until(seen, 10000)));
    await wait(1500);
    check('on the taskbar', JSON.stringify((await desk()).floors.map(f => f.y)) === JSON.stringify(usual.floors.map(f => f.y)));
    await shot('back');
  } else console.log('this desktop lets nobody in front of a program in full screen');
  page.close();
} catch (e) {
  console.error(e);
  failed.push(String(e));
  await shot('failed').catch(() => {});
}
app?.kill();
await tell('quit').catch(() => {});
ps.kill();
console.log(failed.length ? `\n${failed.length} failed` : '\nall good');
process.exit(failed.length ? 1 : 0);
