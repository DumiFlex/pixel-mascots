/* Drags pictures out of the book into another program and opens Windows' share window, with the real pointer, so only where nobody is working:
     node desktop/try/drag.mjs "…/Pixel Mascots.exe" pictures */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { begin, check, failed, linux, until, wait } from './kit.mjs';

const [exe, out] = process.argv.slice(2, 4).map(p => path.resolve(p));
fs.mkdirSync(out, { recursive: true });
const { dir, data, ps, tell, launch, connect } = begin({ exe, port: 9338, own: { music: false, move: true, photos: false } }),
  got = path.join(dir, 'got.json'),
  electron = createRequire(import.meta.url)('../node_modules/electron');
let app = null,
  chat = null;
try {
  /* under Wayland: a program that runs through X11, as ours does. GNOME hands nothing over from one kind to the other */
  chat = spawn(
    electron,
    [
      ...(linux ? ['--no-sandbox', '--ozone-platform=x11'] : []),
      fileURLToPath(new URL('chat', import.meta.url)),
      got,
      '20',
      '60',
      '260',
      '320',
    ],
    { stdio: 'inherit' },
  );
  check('a chat is there', !!(await until(async () => fs.existsSync(`${got}.on`), 30000)));
  app = launch();
  const page = await connect();
  await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000);
  await page.run(() => {
    const { store } = pixelMascots;
    store.set({ sound: false });
    store.choose('gus');
    store.set({ unlocked: true });
    store.set({ pets: ['gus', 'cobble'], surprises: 'never', things: 0 });
    store.show(null);
  });
  await wait(9000);
  await page.run(() => pixelMascots.album.keep());
  const name = n => page.run(n => [...document.querySelectorAll('.pxm-book button')].find(b => b.ariaLabel === n)?.click(), n);
  await until(() => page.run(() => !!document.querySelector('.pxm-out')), 15000);
  const from = () =>
    page.run(() => {
      const b = document.querySelector('.pxm-out').getBoundingClientRect(),
        d = devicePixelRatio;
      return [Math.round((b.left + b.width / 2) * d), Math.round((b.top + b.height * 0.7) * d)];
    });
  for (const [kind, end, starts] of [
    ['Still', '.png', [0x89, 0x50, 0x4e, 0x47]],
    ['Moving', '.gif', [0x47, 0x49, 0x46, 0x38]],
  ]) {
    await name(kind);
    await wait(800);
    const [x, y] = await from();
    fs.rmSync(got, { force: true });
    fs.rmSync(`${got}.bytes`, { force: true });
    await tell(`mouse ${x - 5} ${y}`);
    await wait(200);
    await tell(`mouse ${x} ${y}`);
    const began = Date.now(),
      ready = await until(
        async () =>
          fs.existsSync(path.join(data, 'mascots/dragged')) &&
          fs.readdirSync(path.join(data, 'mascots/dragged')).some(f => f.endsWith(end)),
        40000,
      );
    check(`${kind}: ready before anybody drags it`, !!ready, Date.now() - began);
    await wait(500);
    await tell('down');
    for (let i = 1; i <= 24; i++) {
      await tell(`mouse ${Math.round(x + ((150 - x) * i) / 24)} ${Math.round(y + ((240 - y) * i) / 24)}`);
      await wait(40);
      if (i === 12) await tell(`shot ${path.join(out, `drag-${kind}.png`)}`);
    }
    await wait(400);
    await tell(`shot ${path.join(out, `drag-${kind}-over.png`)}`);
    await tell('up');
    const f = (await until(async () => fs.existsSync(got) && [JSON.parse(fs.readFileSync(got, 'utf8'))], 8000))?.[0];
    check(`${kind}: it is in the chat`, !!f?.name?.endsWith(end), f);
    if (f) {
      const bytes = fs.readFileSync(`${got}.bytes`);
      check('and it is that picture', starts.every((b, i) => bytes[i] === b) && bytes.length > 2000, bytes.length);
    }
    check(
      'the window is itself again',
      !!(await until(() => page.run(() => !!document.querySelector('.pxm-book:not(.pxm-aside)')), 5000)),
    );
  }
  /* Windows' own share window. What is in it belongs to Windows, so it is only looked at */
  const shares = await page.run(async () => (await desktop.begin()).own.can.share);
  console.log(`     a share window: ${shares}`);
  if (shares) {
    /* with the real button: Windows only opens it for whoever was clicked last */
    const [x, y] = await page.run(() => {
      const b = [...document.querySelectorAll('.pxm-book button')].find(b => b.ariaLabel === 'Share').getBoundingClientRect(),
        d = devicePixelRatio;
      return [Math.round((b.left + b.width / 2) * d), Math.round((b.top + b.height / 2) * d)];
    });
    await tell(`mouse ${x - 5} ${y}`);
    await wait(300);
    await tell(`mouse ${x} ${y}`);
    await wait(500);
    await tell('down');
    await wait(80);
    await tell('up');
    await wait(300);
    await until(() => page.run(() => document.querySelector('.pxm-said').textContent !== 'One moment …'), 30000);
    const said = await page.run(() => document.querySelector('.pxm-said').textContent);
    /* GitHub's Windows may have none after all: then the app has to say so */
    console.log(`     it ${said ? 'did not open' : 'opened, and Windows has the picture'}`);
    check('it opens, or the app says that it does not', said === '' || said.includes('share window'), said);
    await wait(4000);
    await tell(`shot ${path.join(out, 'share.png')}`);
    await tell('keys {ESC}');
    await wait(1500);
  }
  await name('Close');
  check('and its buttons still work', !!(await until(() => page.run(() => !document.querySelector('.pxm-book')), 5000)));
} catch (e) {
  check('all of it', false, String(e.stack || e));
} finally {
  chat?.kill();
  app?.kill();
  ps.kill();
}
console.log(failed.length ? `${failed.length} FAILED` : 'all fine');
process.exit(failed.length ? 1 : 0);
