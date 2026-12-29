/* Tries standing on the picture frame and on the panel in the built app:
     node desktop/try/frame.mjs "…/Pixel Mascots.exe" pictures
   It opens no windows of its own, makes no sound and never touches the real pointer. */
import fs from 'node:fs';
import path from 'node:path';
import { begin, check, failed, until, wait } from './kit.mjs';

const [exe, out] = process.argv.slice(2, 4).map(p => path.resolve(p));
fs.mkdirSync(out, { recursive: true });
const { data, ps, tell, launch, connect } = begin({
  exe,
  port: 9341,
  own: { music: false, move: true, photos: false },
  more: ['-Quiet'],
});
const app = launch();
try {
  const page = await connect();
  await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000);
  const list = () => JSON.parse(fs.readFileSync(path.join(data, 'mascots/moments.json'), 'utf8')),
    shot = async n => {
      const x = await page.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(out, `frame-${n}.png`), x.result.data, 'base64');
    },
    /* what it stands on: 'frame', 'panel', a window, a floor, or nothing while it is in the air */
    on = id =>
      page.run(id => {
        const { store, desk } = pixelMascots,
          p = store.pet(id);
        return p.air || p.held ? '' : desk.lineOf(store.world.surface(p.on)?.el)?.key;
      }, id),
    up = async (id, key) => {
      await page.run(
        (id, key) => {
          const { store, desk } = pixelMascots,
            p = store.pet(id),
            s = store.world.surfaces().find(q => desk.lineOf(q.el)?.key === key);
          window.landed = false; // it may have been there already
          p.go(async () => {
            await p.jump(s, (s.x0 + s.x1) / 2);
            window.landed = true;
            await p.wait(1e6);
          }, 'try');
        },
        id,
        key,
      );
      return !!(await until(async () => (await page.run(() => window.landed)) && (await on(id)) === key, 30000));
    },
    mouse = (type, x, y, buttons) =>
      page.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons, clickCount: 1, pointerType: 'mouse' }),
    grip = () =>
      page.run(() => {
        const r = document.querySelector('.pxm-hung').getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height * 0.6 };
      }),
    /* carries the frame along in steps, one every picture or so */
    carry = async (steps, by) => {
      const { x, y } = await grip();
      await mouse('mousePressed', x, y, 1);
      for (let i = 1; i <= steps; i++) await mouse('mouseMoved', x + i * by, y, 1);
      return () => mouse('mouseReleased', x + steps * by, y, 0);
    };
  await page.run(() => {
    const { store } = pixelMascots;
    store.set({ sound: false });
    store.choose('gus');
    store.set({ unlocked: true });
    store.set({ pets: ['cobble', 'rollo'], surprises: 'never', things: 0, wander: 'little' });
    store.show(null);
  });
  await wait(8000);

  /* something to put into it */
  await page.run(() => pixelMascots.album.keep());
  const keep = () =>
    page.run(() => {
      const b = [...document.querySelectorAll('.pxm-book button')].find(x => x.ariaLabel === 'Keep in the book');
      b?.click();
      return !!b;
    });
  check('a moment is kept', !!(await until(keep, 10000)) && !!(await until(async () => list().length === 1, 15000)));
  await page.run(() => pixelMascots.album.close());
  await page.run(() => {
    const { work } = pixelMascots.desk.now.screens[0];
    desktop.say('own', { frame: true, frameAt: [Math.round((work.x0 + work.x1) / 2), work.y1] });
  });
  const there = key =>
    page.run(key => pixelMascots.desk.places.some(p => p.elements().some(e => pixelMascots.desk.lineOf(e).key === key)), key);
  /* gone, and it stands on something else: on the floor, or on a window that happens to be below */
  const down = async (id, key) => {
    const at = await on(id);
    return !!at && at !== key && !(await there(key));
  };
  check('the frame has an edge to stand on', !!(await until(() => there('frame'), 10000)));
  /* the app asks around for half a minute until somebody has time, and then there is the way there */
  check(
    'somebody comes to see it',
    !!(await until(async () => (await on('cobble')) === 'frame' || (await on('rollo')) === 'frame', 60000)),
  );
  await shot('1-visit');

  await page.run(() => {
    const { store } = pixelMascots;
    for (const p of store.world.pets) p.go(() => p.jump(store.world.surface('floor', 100), 100)); // room for one
  });
  await wait(9000); // they walk there
  check('Rollo gets up on it', await up('rollo', 'frame'));
  const feet = await page.run(() => {
    const { store, desk } = pixelMascots,
      r = document.querySelector('.pxm-hung').getBoundingClientRect();
    return store.pet('rollo').y - desk.now.at[1] - r.top;
  });
  check('with its feet on the wood', feet >= 0 && feet < 8, feet);
  await shot('2-stands');
  let drop = await carry(60, 3);
  check('it holds on while the frame is carried along', (await on('rollo')) === 'frame');
  await shot('3-carried');
  await drop();
  await wait(500);
  check('and still stands there', (await on('rollo')) === 'frame');
  check(
    'where it was put is remembered',
    !!(await until(
      async () => Array.isArray(JSON.parse(fs.readFileSync(path.join(data, 'mascots/app.json'), 'utf8')).frameAt),
      5000,
    )),
  );
  drop = await carry(5, -110);
  check('a yank throws it off', !!(await until(async () => (await on('rollo')) !== 'frame', 3000)));
  await shot('4-yank');
  await drop();
  await wait(3000);

  /* somebody heavy */
  await page.run(() => {
    window.rocked = false;
    const e = document.querySelector('.pxm-hung');
    window.look = setInterval(() => (window.rocked ||= e.getAnimations({ subtree: true }).length > 0), 20);
  });
  check('Salty gets up on it', await up('cobble', 'frame'));
  await wait(120);
  await shot('5-heavy');
  check('and it rocks under him', await page.run(() => (clearInterval(window.look), window.rocked)));
  await page.run(() => desktop.say('own', { frame: false }));
  check('put away, he falls down', !!(await until(async () => await down('cobble', 'frame'), 8000)));

  /* the panel */
  await page.run(() => pixelMascots.store.show('rollo', 'care'));
  check('the panel has an edge too', !!(await until(() => there('panel'), 5000)));
  await wait(5500);
  check('Rollo gets up on the panel', await up('rollo', 'panel'));
  await wait(600);
  await shot('6-panel');
  check(
    'nothing to stand on where the book looks out',
    await page.run(() => {
      const { desk } = pixelMascots,
        l = desk.places
          .find(p => p.id === 'things')
          .elements()
          .map(desk.lineOf)[0],
        b = document.querySelector('.pxm-peek').getBoundingClientRect();
      return l.x1 - desk.now.at[0] <= b.left;
    }),
  );
  await page.run(() => pixelMascots.store.show(null));
  check(
    'it closes, and down it goes',
    !!(await until(async () => await down('rollo', 'panel'), 8000)),
    await page.run(() => {
      const { store, desk } = pixelMascots,
        { x, y, on, air, busy, held } = store.pet('rollo');
      return {
        x,
        y,
        on,
        air,
        busy,
        held: !!held,
        panel: !!document.querySelector('.pxm-panel'),
        all: desk.places.map(p => p.id),
      };
    }),
  );
  await shot('7-closed');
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
