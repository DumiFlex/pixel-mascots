/* Tries keeping a moment, the book, saving, the backup and the shortcuts in the built app, on a computer somebody may be working on:
     node desktop/try/moments.mjs "…/Pixel Mascots.exe" pictures [--keys]
   It opens no windows of its own, makes no sound and never touches the pointer, and the pictures show the app's own page and
   nothing of your screen. --keys also presses the shortcuts and copies pictures, so only where nobody is working. */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { begin, check, failed, until, wait } from './kit.mjs';

const [exe, out] = process.argv.slice(2, 4).map(p => path.resolve(p)),
  into = fs.mkdtempSync(path.join(os.tmpdir(), 'mascots-saved-'));
fs.mkdirSync(out, { recursive: true });
const { data, ps, tell, launch, connect } = begin({
  exe,
  port: 9336,
  own: { music: false, move: true, photos: false }, // at first nobody but us takes one
  more: ['-Quiet'],
  env: { PIXEL_MASCOTS_INTO: into },
});
let app = null,
  page = null;
/* Linux switches its consoles with Ctrl, Alt and an F key, and a Mac may keep F11 for itself */
const [AWAY, KEEP] = process.platform !== 'win32' ? ['J', 'K'] : ['F11', 'F12'];
/* asked at its door: under Wayland the one that runs isn't the one that was started */
const gone = () =>
  fetch('http://127.0.0.1:9336/json').then(
    () => false,
    () => true,
  );
const start = async () => {
    app = launch();
    page = await connect();
    await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000);
  },
  shot = async (n, of = '.pxm-book') => {
    await wait(400);
    const clip = await page.run(of => {
      const b = document.querySelector(of).getBoundingClientRect();
      return { x: b.left - 20, y: b.top - 20, width: b.width + 40, height: b.height + 40, scale: 1 };
    }, of);
    const x = await page.send('Page.captureScreenshot', { format: 'png', clip });
    fs.writeFileSync(path.join(out, `moments-${n}.png`), x.result.data, 'base64');
  },
  /* presses the button of that name in the book, as soon as it is there. A tab also says what is new behind it: "Cards. A new picture in it" */
  press = async name => {
    const ok = await until(
      () =>
        page.run(name => {
          const b = [...document.querySelectorAll('.pxm-book button')].find(x => x.ariaLabel?.split('. ')[0] === name);
          b?.click();
          return !!b;
        }, name),
      8000,
    );
    if (!ok) throw new Error(`no button ${name}`);
    await wait(500);
  },
  has = name =>
    page.run(name => [...document.querySelectorAll('.pxm-book button')].some(x => x.ariaLabel?.split('. ')[0] === name), name),
  saved = end => fs.readdirSync(into).filter(f => f.endsWith(end)),
  starts = (f, l) => fs.readFileSync(path.join(into, f)).subarray(0, l.length).equals(Buffer.from(l)),
  list = () => JSON.parse(fs.readFileSync(path.join(data, 'mascots/moments.json'), 'utf8'));
try {
  await start();
  await page.run(() => {
    const { store } = pixelMascots;
    store.set({ sound: false });
    store.choose('gus');
    store.set({ unlocked: true });
    store.set({ pets: ['gus', 'cobble', 'bruno', 'rollo'], surprises: 'never', things: 0 });
    store.show(null);
  });
  await wait(9000);

  /* an easter egg, kept a little late */
  await page.run(() => pixelMascots.store.pet('gus').secret('crane'));
  check(
    'the egg is on',
    !!(await until(() => page.run(() => pixelMascots.store.pet('gus').scene?.secret?.id === 'crane'), 20000)),
  );
  await until(() => page.run(() => !pixelMascots.store.pet('gus').scene?.secret), 40000);
  await wait(800);
  await page.run(() => pixelMascots.album.keep());
  check('the window is there', !!(await until(() => has('Keep in the book'), 10000)));
  await shot('1-keep');
  await press('Keep in the book');
  const kept = await until(async () => list().length === 1 && list()[0], 15000);
  check('it is in the book, and it is the easter egg', kept?.kind === 'egg' && kept.of === 'crane', kept);
  await press('Save');
  check('a picture', !!(await until(async () => saved('.png').length === 1, 15000)), saved(''));
  check('that is one', starts(saved('.png')[0], [0x89, 0x50, 0x4e, 0x47]));
  await press('Postcard');
  await press('Moving');
  await wait(1500);
  await shot('2-postcard');
  /* what it says about it has a place of its own: nothing else moves */
  const lies = () =>
      page.run(() => {
        const { x, y, width, height } = document.querySelector('.pxm-leaf').getBoundingClientRect();
        return [x, y, width, height].map(Math.round).join();
      }),
    before = await lies();
  await press('Save');
  check('and one that moves', !!(await until(async () => saved('.gif').length === 1, 40000)), saved(''));
  check('it says so', !!(await until(() => page.run(() => /gif/.test(document.querySelector('.pxm-said')?.textContent)), 10000)));
  check('and the window stays as it was', (await lies()) === before, [before, await lies()]);
  if (process.argv.includes('--keys')) {
    const says = () => page.run(() => document.querySelector('.pxm-said')?.textContent || ''),
      /* what another program would get, asked from outside the app */
      pasted = what =>
        execFileSync('powershell', [
          '-NoProfile',
          '-STA',
          '-Command',
          `Add-Type -A System.Windows.Forms, System.Drawing; ${what}`,
        ])
          .toString()
          .trim(),
      copy = async word => {
        await press('Copy');
        return !!(await until(async () => (await says()).includes(word), 40000));
      };
    await until(async () => (await says()).startsWith('Saved as'), 10000); // until then it takes no other button
    check('a moving one is copied', await copy('into a chat or a folder'), await says());
    if (process.platform === 'win32') {
      const file = pasted('[Windows.Forms.Clipboard]::GetFileDropList()');
      check(
        'as a file that moves',
        file.endsWith('.gif') && fs.readFileSync(file).equals(fs.readFileSync(path.join(into, saved('.gif')[0]))),
        file,
      );
    }
    await press('Still');
    check('a still one is copied', await copy('into a chat or a picture'), await says());
    if (process.platform === 'win32') {
      const size = pasted('[Windows.Forms.Clipboard]::GetImage().Width');
      check('as a picture', Number(size) > 100, size);
    }
  }
  await wait(500);
  check(
    'of a reasonable size',
    fs.statSync(path.join(into, saved('.gif')[0])).size > 5000,
    fs.statSync(path.join(into, saved('.gif')[0])).size,
  );
  await until(() => has('Open the book'), 10000);
  await press('Open the book');
  await until(() => has('Cards'), 10000);
  await shot('3-days');
  await press('Cards');
  await wait(800);
  await shot('4-cards');
  await press('The crane kick');
  await until(() => has('Meadow'), 10000);
  await press('Meadow');
  check('another background is kept', !!(await until(async () => list()[0]?.back === 'meadow', 10000)), list()[0]?.back);
  await press('Gus');
  check('a wardrobe', !!(await until(() => has('As it was'), 10000)));
  await shot('4-wardrobe');
  await press('As it was');
  await press('Done');
  await press('Close');
  check('and back to the cards', !!(await until(async () => (await has('Cards')) && !(await has('Meadow')), 10000)));

  /* who left a tip. The names are made up here, so nobody has to be asked */
  await page.run(() =>
    pixelMascots.thanks.put({
      donors: [{ name: 'Mira', on: '2026-12-29' }, ...Array.from({ length: 11 }, (_, i) => ({ name: `n${i}` }))],
    }),
  );
  await press('Thanks');
  check(
    'the gallery',
    !!(await until(() => page.run(() => /Mira/.test(document.querySelector('.pxm-book ol')?.textContent)), 10000)),
  );
  await shot('5-thanks');
  /* on a small screen the book shows one page at a time, so it takes one more */
  const free = () => has('You? Leave a tip, and your picture hangs here.');
  for (let i = 0; i < 3 && !(await free()); i++) {
    await press('Turn the page');
    await until(free, 2000);
  }
  check('and the last frame is free', await free());
  await press('Cards');
  await until(() => has('The crane kick'), 10000);

  /* the backup, and back to it after the book was emptied */
  check('a backup', typeof (await page.run(() => desktop.backup())) === 'string', saved('.mascots'));
  fs.renameSync(path.join(into, saved('.mascots')[0]), path.join(into, 'back.mascots'));
  await page.run(id => desktop.say('book', 'remove', id), kept.id);
  check('taken out', !!(await until(async () => list().length === 0)), list());
  await page.run(() => void desktop.restore()).catch(() => {}); // it may close before it answers
  check('it closes to start again', !!(await until(gone, 15000)));
  page.close();
  check('the moment is back', list()[0]?.id === kept.id && fs.existsSync(path.join(data, `mascots/moments/${kept.id}.json`)));
  check('and what was there before is kept', fs.existsSync(path.join(data, 'mascots/before the backup.mascots')));
  await wait(1500);
  await start();
  check('they are still the same four', (await page.run(() => pixelMascots.store.world.pets.length)) === 4);

  /* somebody else takes one, and asks */
  const asks = () => page.run(() => !!document.querySelector('.pxm-asked')),
    answer = name =>
      page.run(name => {
        const b = [...document.querySelectorAll('.pxm-asked button')].find(x => x.ariaLabel === name);
        b?.click();
        return !!b;
      }, name);
  await page.run(() => desktop.say('own', { photos: true }));
  await wait(9000);
  await page.run(() => {
    pixelMascots.photographer.dice = () => 0;
    pixelMascots.store.pet('gus').secret('crane');
  });
  check('somebody asks', !!(await until(asks, 60000)));
  const taken = list().find(m => m.waits);
  check('the picture waits for an answer, without who took it', !!taken?.taker && !taken.who.includes(taken.taker), taken);
  check('Keep', await answer('Keep'));
  check('it stays', !!(await until(async () => !(await asks()) && list().some(m => m.id === taken.id && !m.waits), 10000)));
  await page.run(id => {
    const { album } = pixelMascots;
    album.answer(id, 'share');
  }, taken.id);
  await until(() => page.run(() => !!document.querySelector('.pxm-name')), 10000);
  await page.run(() => {
    const e = document.querySelector('.pxm-name');
    e.focus();
    e.value = 'Our best one';
    e.blur();
    if (!document.hasFocus()) e.dispatchEvent(new FocusEvent('focusout', { bubbles: true })); // a window without the keyboard tells nobody
  });
  check('another name for it', !!(await until(async () => list().some(m => m.name === 'Our best one'), 10000)));
  await wait(800);
  await shot('5-taken');
  await page.run(() => pixelMascots.album.close());

  /* without the question it only waits in the book */
  await page.run(() => desktop.say('own', { keeping: 'wait' }));
  await wait(1000);
  const many = list().length;
  await page.run(() => pixelMascots.photographer.show('rollo', null, { last: true }));
  check('it waits in the book', !!(await until(async () => list().length === many + 1 && list().at(-1).waits, 10000)));
  await wait(1000);
  check('and nobody asks', !(await asks()));

  /* where they stay by themselves a small photo goes into the book */
  await page.run(() => desktop.say('own', { keeping: 'keep' }));
  await wait(1000);
  await page.run(() => pixelMascots.photographer.show('rollo', null, { last: true }));
  check('a small photo comes up', !!(await until(() => page.run(() => !!document.querySelector('.pxm-slip')), 10000)));
  await shot('5-by-itself', '.pxm-slip');
  check(
    'it is in the book already',
    !!(await until(async () => list().at(-1).auto && !list().at(-1).waits, 10000)),
    list().at(-1),
  );
  check('and it goes by itself', !!(await until(() => page.run(() => !document.querySelector('.pxm-slip')), 20000)));

  /* the shortcuts, where the desktop lets a program have some */
  if (await page.run(async () => (await desktop.begin()).own.can.keys)) {
    await page.run((away, keep) => desktop.say('own', { keys: { away, keep } }), `Ctrl+Alt+${AWAY}`, `Ctrl+Alt+${KEEP}`);
    await wait(600);
    check(
      'the system took both shortcuts',
      JSON.parse(fs.readFileSync(path.join(data, 'mascots/app.json'), 'utf8')).keys.keep === `Ctrl+Alt+${KEEP}` &&
        (await page.run(async () => (await desktop.begin()).own.taken.length)) === 0,
    );
    if (process.argv.includes('--keys')) {
      await wait(6000);
      await tell(`keys ^%{${KEEP}}`);
      check('one opens the window', !!(await until(() => has('Keep in the book'), 10000)));
      await page.run(() => pixelMascots.album.close());
      await wait(500);
      const on = () => JSON.parse(fs.readFileSync(path.join(data, 'mascots/settings.json'), 'utf8')).on !== false;
      await tell(`keys ^%{${AWAY}}`);
      check('one sends them away', !!(await until(async () => !on(), 10000)));
      await wait(1500);
      await tell(`keys ^%{${AWAY}}`);
      check('and brings them back', !!(await until(async () => on(), 10000)));
    }
  }
} catch (e) {
  console.error(e);
  failed.push(String(e));
}
app?.kill();
await tell('quit').catch(() => {});
ps.kill();
console.log(failed.length ? `\n${failed.length} failed` : '\nall good');
process.exit(failed.length ? 1 : 0);
