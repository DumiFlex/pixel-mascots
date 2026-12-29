/* Gus's nest in the built app, on a real Windows:
     node desktop/try/nest.mjs "…/Pixel Mascots.exe" pictures
   He builds it at the bottom of the screen, it is carried onto a window with him in it and down again without him, its tag
   says what a click does, and with a right-click he packs it away. Your pointer is borrowed for two seconds, for the tag: that
   goes by where the real one is. The hand that carries is the page's own, and the pictures show only the app's page. Takes about a minute. */
import fs from 'node:fs';
import path from 'node:path';
import { begin, check, failed, until, wait } from './kit.mjs';

const [exe, out] = process.argv.slice(2, 4).map(p => path.resolve(p));
fs.mkdirSync(out, { recursive: true });
const { ps, tell, launch, connect } = begin({
  exe,
  port: 9337,
  own: { music: false, move: true, night: false },
  more: ['-Quiet'],
});
let app = null,
  code = 0;
try {
  app = launch();
  const page = await connect();
  await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000);
  await page.run(() => {
    const { store } = pixelMascots;
    store.set({ sound: false });
    store.choose('gus');
    store.set({ pets: ['gus'], wander: 'none', surprises: 'never', things: 0 });
    store.show(null);
    setInterval(() => (store.world.touched = performance.now()), 500);
  });
  await wait(2000);
  /* a window to put it on */
  const desk = await page.run(() => ({ ...pixelMascots.desk.now, dpr: devicePixelRatio })),
    k = desk.dpr,
    corner = (await tell('corner')).split(' ').map(Number),
    { work } = desk.screens[0],
    at = [Math.round(corner[0] + work.x0 * k + 300), Math.round(corner[1] + work.y0 * k + 360)],
    id = Number(await tell(`still nest ${at.join(' ')} ${Math.round(560 * k)} ${Math.round(70 * k)} LightSteelBlue frame`));
  const edge = await until(() => page.run(id => pixelMascots.desk.now.edges.find(e => e.win === id), id), 8000);
  let shots = 0;
  const now = () =>
      page.run(() => {
        const { store } = pixelMascots,
          n = store.world.nest,
          r = n.near?.getBoundingClientRect();
        if (!r) return { on: false };
        const x = r.left + r.width / 2,
          y = r.bottom - r.height * 0.3;
        return {
          on: n.on,
          key: n.key,
          held: n.held,
          still: !n.held && !n.falls,
          sitter: n.sitter?.id,
          x,
          y,
          free: n.near.contains(document.elementFromPoint(x, y)),
          tag: document.querySelector('.pxm-tag')?.textContent || '',
        };
      }),
    picture = async name => {
      const { x = 400, y = 400 } = await now(),
        clip = { x: Math.max(0, x - 300), y: Math.max(0, y - 260), width: 600, height: 310, scale: 1 },
        shot = await page.send('Page.captureScreenshot', { format: 'png', clip });
      fs.writeFileSync(path.join(out, `nest-${String(shots++).padStart(2, '0')}-${name}.png`), shot.result.data, 'base64');
    },
    mouse = (type, x, y, buttons = 0, button = 'left') =>
      page.send('Input.dispatchMouseEvent', { type, x, y, button, buttons, clickCount: 1 }),
    carry = async (x, y, name) => {
      const q = await now();
      await mouse('mouseMoved', q.x, q.y);
      await wait(120);
      await mouse('mousePressed', q.x, q.y, 1);
      for (let i = 1; i <= 15; i++) {
        await mouse('mouseMoved', q.x + ((x - q.x) * i) / 15, q.y + ((y - q.y) * i) / 15, 1);
        await wait(30);
      }
      check(`it is in your hand (${name})`, (await now()).held);
      await picture(name);
      await mouse('mouseReleased', x, y);
      await until(async () => (await now()).still, 5000);
      await wait(400);
    };
  await page.run(() => {
    const g = pixelMascots.store.pet('gus');
    g.go(() => g.play('nest'), 'act');
  });
  check('Gus sits in his nest', !!(await until(async () => (await now()).sitter === 'gus', 20000)));
  await wait(800);
  let q = await now();
  const { x: x0, y: y0, key: floor } = q;
  check('nothing lies over it', q.free);
  /* where the pointer finds something is said a moment after it came to lie there */
  const spot = [corner[0] + q.x * k, corner[1] + q.y * k].map(Math.round);
  await tell(`mouse ${spot.join(' ')}`);
  await wait(200);
  await tell(`mouse ${spot[0] + 1} ${spot[1]}`);
  await wait(1300);
  q = await now();
  check('its tag says what your hand does', q.tag.split('\n').length === 4, q.tag);
  await picture('tag');
  if (edge) {
    await carry((edge.x0 + edge.x1) / 2, edge.y - 120, 'with-him');
    q = await now();
    check('it lies on the window, and he still sits in it', q.key !== floor && q.sitter === 'gus', q);
    await picture('window');
  } else check('the window is there', false);
  await mouse('mousePressed', q.x, q.y, 1);
  await mouse('mouseReleased', q.x, q.y);
  check('a click, and he gets out', !!(await until(async () => !(await now()).sitter, 8000)));
  await wait(1200);
  await carry(x0, y0 - 60, 'empty');
  check('it lies at the bottom again', (await now()).key === floor, await now());
  await wait(500);
  q = await now();
  await mouse('mouseMoved', q.x, q.y);
  await mouse('mousePressed', q.x, q.y, 2, 'right');
  await mouse('mouseReleased', q.x, q.y, 0, 'right');
  check('a right-click, and he packs it away', !!(await until(async () => !(await now()).on, 30000)));
  await picture('gone');
} catch (e) {
  code = 1;
  console.error(e);
}
app?.kill();
await tell('quit').catch(() => {});
ps.kill();
console.log(code || failed.length ? 'FAILED' : 'all good');
process.exit(code || (failed.length ? 1 : 0));
