/* The snail post in the built app, on a real Windows:
     node desktop/try/parcel.mjs "…/Pixel Mascots.exe" pictures
   The snail comes with a bundle that has something legendary in it, is picked up and put down somewhere else, the bundle is
   clicked, and somebody opens it. No windows of its own and not your pointer: the click goes to the app's page, and the pictures show that page and nothing of your screen.
   Takes about a minute, and goes on while you work. */
import fs from 'node:fs';
import path from 'node:path';
import { begin, check, failed, until, wait, settings } from './kit.mjs';

const [exe, out] = process.argv.slice(2, 4).map(p => path.resolve(p));
fs.mkdirSync(out, { recursive: true });
/* night: between 23 and 6 they sleep once nobody has done anything for a while, and then nothing counts */
const { ps, tell, launch, connect } = begin({
  exe,
  port: 9335,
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
    store.choose('cobble');
    store.set({ pets: ['cobble', 'rollo', 'bruno'], places: ['floor'], wander: 'none', surprises: 'never', things: 0 });
    store.show(null);
    Object.assign(store.save.snail, { sec: 15 * 60 - 60, dry: 0 });
  });

  /* does it count by itself? Only while somebody is at the computer */
  const sec = () => page.run(() => pixelMascots.store.save.snail.sec),
    from = await sec();
  let idle = 0;
  for (let i = 0; i < 12; i++) {
    await wait(1000);
    idle = Math.max(idle, Number(await tell('idle')));
  }
  const more = (await sec()) - from;
  if (idle < 20) check('it counts while you do something', more >= 5 && more <= 14, more);
  else console.log(`nobody at the computer for ${Math.round(idle)} s, it counted ${more} s`);

  /* from here on somebody is, whatever really happens */
  await page.run(() => {
    const { store } = pixelMascots;
    setInterval(() => (store.world.touched = performance.now()), 500);
    store.save.snail.sec = 15 * 60 - 12;
  });
  const state = () =>
    page.run(() => {
      const q = pixelMascots.store.world.snailpost;
      return { state: q.state, busy: q.busy, opens: !!q.opens, by: q.opens?.pet.id };
    });
  let shots = 0;
  /* on a small screen somebody could stand right where it comes in, in front of it */
  await page.run(() => {
    for (const p of pixelMascots.store.world.pets) p.go(() => p.jump(p.world.surface('floor', 160), 160));
  });
  const picture = async name => {
    const clip = await page.run(() => {
      const q = pixelMascots.store.world.snailpost,
        r = (q.bundle || q.snail)?.el.getBoundingClientRect();
      if (!r) return null;
      const x = Math.max(0, r.left + r.width / 2 - 280),
        y = Math.max(0, r.bottom - 300);
      return { x, y, width: 560, height: 310, scale: 1 };
    });
    if (!clip) return;
    const shot = await page.send('Page.captureScreenshot', { format: 'png', clip });
    fs.writeFileSync(path.join(out, `parcel-${String(shots++).padStart(2, '0')}-${name}.png`), shot.result.data, 'base64');
  };
  check('the snail is on its way', !!(await until(async () => (await state()).state === 'way', 30000)));
  const came = Date.now();
  await until(
    () =>
      page.run(() => {
        const { snail } = pixelMascots.store.world.snailpost;
        return !!snail && !snail.sink && snail.x < snail.ground.x1 - 20;
      }),
    15000,
  );
  await picture('way');

  /* the pointer of the page only: yours stays where it is */
  const mouse = (type, x, y, buttons = 1) =>
      page.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons, clickCount: 1 }),
    back = () =>
      page.run(() => {
        const q = pixelMascots.store.world.snailpost.snail,
          r = q.el.getBoundingClientRect(),
          x = r.left + r.width / 2,
          y = r.bottom - r.height * 0.3;
        return { x, y, at: q.x, unit: pixelMascots.store.world.unit, on: q.el.contains(document.elementFromPoint(x, y)) };
      });
  const q = await back();
  check('nothing lies over the snail', q.on);
  await mouse('mouseMoved', q.x, q.y, 0);
  await wait(150);
  await mouse('mousePressed', q.x, q.y);
  for (let i = 1; i <= 12; i++) {
    await mouse('mouseMoved', q.x - i * 25, q.y - Math.min(i, 6) * 25);
    await wait(30);
  }
  check('you can pick it up', await page.run(() => pixelMascots.store.world.snailpost.held));
  await wait(600);
  await picture('held');
  await mouse('mouseReleased', q.x - 300, q.y - 150, 0);
  await wait(1200);
  const put = await back();
  check('and put it down somewhere else', Math.abs(q.at - 300 - put.at) < 20 * put.unit, { from: q.at, to: put.at });
  const here = await until(async () => {
    await page.run(() => pixelMascots.store.world.types());
    const { state: s, busy } = await state();
    return s === 'here' && !busy;
  }, 60000);
  check('it puts the bundle down', !!here, await state());
  console.log(`from coming in to the bundle on the ground: ${((Date.now() - came) / 1000).toFixed(1)} s, with being carried`);
  await picture('here');

  /* and off it goes, while somebody types all the time. The bundle stays */
  const left = Date.now(),
    alone = () =>
      page.run(() => {
        const { world } = pixelMascots.store,
          q = world.snailpost;
        world.types();
        return !q.snail && !q.off && q.state === 'here' && !!q.bundle;
      });
  check('the snail leaves by itself while you type', !!(await until(alone, 30000)), await state());
  console.log(`from the bundle on the ground to an empty edge: ${((Date.now() - left) / 1000).toFixed(1)} s`);
  await picture('left');

  /* a click where the bundle is: the page has to take it, and nothing may lie over it */
  const at = await page.run(() => {
    const e = pixelMascots.store.world.snailpost.bundle.el,
      r = e.getBoundingClientRect(),
      x = r.left + r.width / 2,
      y = r.bottom - r.height * 0.3;
    return { x, y, on: e.contains(document.elementFromPoint(x, y)) };
  });
  check('nothing lies over the bundle', at.on);
  await page.run(() => {
    /* legendary: the last of the odds in parcels.js, for this one draw */
    const real = Math.random,
      { store } = pixelMascots,
      { snailpost } = store.world,
      open = snailpost.box.open;
    snailpost.box.open = who => {
      let n = 0; // how many snacks is asked first, then what else
      Math.random = () => (n++ === 1 ? 0.3049 : real());
      try {
        return (window.got = open(who));
      } finally {
        Math.random = real;
      }
    };
  });
  const press = { x: at.x, y: at.y, button: 'left', clickCount: 1 };
  await page.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: at.x, y: at.y });
  await wait(150);
  await page.send('Input.dispatchMouseEvent', { type: 'mousePressed', ...press });
  await page.send('Input.dispatchMouseEvent', { type: 'mouseReleased', ...press });
  check('a click has it opened', !!(await until(async () => (await state()).opens, 8000)), await state());
  for (let i = 0; i < 40; i++) {
    const s = await state();
    if (!s.opens) break;
    await picture(`open-${s.by}`);
    await wait(250);
  }
  const got = await page.run(() => window.got && { snacks: got.snacks.length, coins: got.coins, find: got.find?.thing.id });
  check('there is something legendary in it, and the coin of the day', !!got?.find && got.coins === 1 && got.snacks > 0, got);
  const gone = () => page.run(() => !pixelMascots.store.world.snailpost.all.length);
  check('somebody tidies the cloth away', !!(await until(gone, 40000)), await state());
  await picture('home');

  /* what the panel says about it */
  await settings(page, 'cobble', 'progress');
  await wait(500);
  const box = await page.run(() => {
    const r = document.querySelector('.pxm-panel').getBoundingClientRect();
    return { x: r.left, y: r.top, width: r.width, height: r.height, scale: 1 };
  });
  const shot = await page.send('Page.captureScreenshot', { format: 'png', clip: box });
  fs.writeFileSync(path.join(out, 'parcel-panel.png'), shot.result.data, 'base64');
  console.log('the panel says:', await page.run(() => document.querySelector('.pxm-set').innerText.slice(0, 700)));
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
