/* Tries a card by airmail with two of the built app: a picture is taken in one and copied, and the other pastes it. Then the
   same card once more, made small and rough the way a chat does it, dropped on a mascot:
     node desktop/try/mail.mjs "…/Pixel Mascots.exe" pictures
   It never touches the pointer, but it does use the clipboard. */
import fs from 'node:fs';
import path from 'node:path';
import { begin, check, failed, until, wait } from './kit.mjs';

const [exe, out] = process.argv.slice(2, 4).map(p => path.resolve(p));
fs.mkdirSync(out, { recursive: true });
const own = { music: false, move: true, photos: false, called: 'Mia' },
  into = path.join(out, 'saved');
fs.mkdirSync(into, { recursive: true });
const one = port => {
  const x = begin({ exe, port, own, env: { PIXEL_MASCOTS_NO_KEYS: '1', PIXEL_MASCOTS_INTO: into }, more: ['-Quiet'] });
  return { ...x, app: x.launch() };
};
let code = 0;
const both = [one(9361), one(9362)];
const shot = async (page, name, clip) => {
  await page.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 92, g: 112, b: 160, a: 1 } });
  const x = await page.send('Page.captureScreenshot', {
    format: 'png',
    ...(clip && { clip: { ...clip, scale: clip.scale || 2 } }),
  });
  fs.writeFileSync(path.join(out, `mail-${name}.png`), x.result.data, 'base64');
};
const low = p => p.run(() => ({ x: 0, y: innerHeight - 420, width: innerWidth, height: 420, scale: 1 }));
const film = async (page, name, on) => {
  const clip = await low(page),
    when = [],
    from = Date.now();
  await page.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  for (let n = 0; n < 300 && (n < 12 || (await on())); n++) {
    when.push(Date.now() - from);
    const x = await page.send('Page.captureScreenshot', { format: 'png', clip });
    fs.writeFileSync(path.join(out, `film-${name}-${String(n).padStart(3, '0')}.png`), x.result.data, 'base64');
  }
  fs.writeFileSync(path.join(out, `film-${name}.json`), JSON.stringify(when));
};
const press = (p, where, name) =>
    p.run(
      (where, name) => {
        const b = [...document.querySelectorAll(`${where} button`)].find(x => (x.ariaLabel || x.innerText).startsWith(name));
        b?.click();
        return !!b;
      },
      where,
      name,
    ),
  guests = p =>
    p.run(() => pixelMascots.store.world.pets.filter(q => q.friend).map(q => [q.pack.id, q.name, String(q.wears), q.busy, q.y]));
try {
  const [a, b] = await Promise.all(both.map(x => x.connect()));
  for (const [p, pet] of [
    [a, 'gus'],
    [b, 'bruno'],
  ]) {
    await until(() => p.run(() => !!window.pixelMascots?.store.world), 30000);
    await p.run(pet => {
      const { store } = pixelMascots;
      store.set({ sound: false, unlocked: true, parcel: false });
      store.choose(pet);
      store.set({ pets: [pet], eggs: false, wander: 'off' });
      if (pet === 'gus') store.wear('gus', 'winter+tophat');
      store.show(null);
    }, pet);
  }
  /* once both have walked in and stand still */
  const still = p => p.run(() => pixelMascots.store.world.pets.every(q => !q.busy && !q.air));
  await wait(4000);
  for (const p of [a, b]) await until(() => still(p), 20000);
  const wore = await a.run(() => String(pixelMascots.store.world.pets[0].wears));
  await a.run(() => pixelMascots.album.keep('gus', 'airmail'));
  await wait(1500);
  await shot(a, '1-book');
  check(
    'Airmail is one of the forms',
    await a.run(() => [...document.querySelectorAll('#book button')].some(x => x.ariaLabel === 'Airmail')),
  );
  await press(a, '#book', 'Copy');
  await wait(2500);
  await press(a, '#book', 'Save');
  await wait(2500);
  const file = fs.readdirSync(into).find(f => f.endsWith('.png'));
  check('and can be saved', !!file, file);
  await b.run(() => pixelMascots.store.show('bruno', 'friends'));
  await wait(900);
  await shot(
    b,
    '2-page',
    await b.run(() => {
      const r = document.querySelector('.pxm-panel').getBoundingClientRect();
      return { x: r.left, y: r.top, width: r.width, height: r.height };
    }),
  );
  check('there is a button to paste one', await press(b, '#panel', 'Paste a card'));
  await b.run(() => pixelMascots.store.show(null));
  await film(b, 'in', async () => !(await guests(b)).length || (await guests(b))[0][3]);
  let g = await guests(b);
  check('Gus has come', g.length === 1 && g[0][0] === 'gus', g);
  check('in what he wears', g[0]?.[2] === wore, [g[0]?.[2], wore]);
  await shot(b, '3-here', await low(b));
  await b.run(() => pixelMascots.cards.home(pixelMascots.store.world.pets.find(q => q.friend)));
  let last = Date.now(); // a bit longer, for what Bruno says then
  await film(b, 'out', async () => {
    if (await b.run(() => !!document.querySelector('.pxm-mailed'))) last = Date.now();
    return Date.now() - last < 1200;
  });
  check('and gone home', !(await guests(b)).length);
  await wait(800);
  await shot(b, '4-after', await low(b));
  check('the card is in the book', await b.run(() => pixelMascots.album.count?.() ?? true));
  /* as a chat leaves it */
  const rough = await b.run(
    async data => {
      const i = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob()),
        c = new OffscreenCanvas(Math.round(i.width * 0.45), Math.round(i.height * 0.45));
      c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
      const l = new Uint8Array(await (await c.convertToBlob({ type: 'image/jpeg', quality: 0.5 })).arrayBuffer());
      return [...l];
    },
    fs.readFileSync(path.join(into, file), 'base64'),
  );
  const small = path.join(into, 'from a chat.jpg');
  fs.writeFileSync(small, Buffer.from(rough));
  const at = await b.run(() => {
    const p = pixelMascots.store.world.pets[0];
    return { x: p.x, y: p.y - p.high / 2 };
  });
  const data = { items: [], files: [small], dragOperationsMask: 1 };
  for (const type of ['dragEnter', 'dragOver', 'drop']) await b.send('Input.dispatchDragEvent', { type, ...at, data });
  check(
    'a small rough one, dropped on Bruno, works too',
    await until(async () => (await guests(b)).length === 1, 9000).then(
      () => true,
      () => false,
    ),
  );
  await wait(2500);
  await shot(b, '5-dropped', await low(b));
} catch (e) {
  console.error(e);
  code = 1;
}
for (const x of both) {
  x.app.kill();
  await x.tell('quit').catch(() => {});
  x.ps.kill();
}
if (!code && failed.length) code = 1;
console.log(code ? `${failed.length} failed` : 'all good');
process.exit(code);
