/* Tries the built app on a Mac with two screens, the second one made up (second.m):
     node desktop/try/screens.mjs "…/Pixel Mascots" pictures
   With real windows and the real pointer, so only where nobody is working. */
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { begin, check, failed, until, wait } from './kit.mjs';

const [exe, out] = process.argv.slice(2, 4).map(p => path.resolve(p));
fs.mkdirSync(out, { recursive: true });
const { dir, ps, tell, launch, connect } = begin({
    exe,
    port: 9344,
    own: { music: false, move: true, photos: false },
  }),
  second = path.join(dir, 'second');
execFileSync('clang', [
  '-fobjc-arc',
  '-w',
  '-framework',
  'Cocoa',
  fileURLToPath(new URL('second.m', import.meta.url)),
  '-o',
  second,
]);
const screen = spawn(second, ['1280', '720', '-200'], { stdio: 'inherit' }),
  shot = n => tell(`shot ${path.join(out, `screens-${n}.png`)}`),
  ask = async () => JSON.parse(await tell('ask'));
let app = null;
try {
  await wait(4000);
  await until(async () => (await ask()).forms.length === 2, 30000);
  app = launch();
  const page = await connect();
  await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000);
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
    { screens, floors } = await desk();
  console.log(JSON.stringify({ screens, floors }));
  check('it knows both screens', screens.length === 2, screens.length);
  const [one, two] = screens;
  check('the Dock is on one of them', !!one.bar && !two.bar, [one.bar, two.bar]);
  check(
    'there is a floor on both',
    !!floors.some(f => f.x0 >= two.x0 && f.y === two.work.y1) && floors.some(f => f.x1 <= one.x1),
  );
  /* asked again when something else took them away in the middle of it. A Mac without a graphics card draws few pictures a
     second, and then they walk slower than elsewhere */
  const go = async (id, x) => (await until(async () => (await hop(id, x)) && [true], 120000)) !== null,
    hop = (id, x) =>
      page.run(
        async (id, x) => {
          const { store, desk } = pixelMascots,
            p = store.pet(id),
            s = store.world.surfaces().find(q => desk.lineOf(q.el)?.kind === 'floor' && q.x0 <= x && q.x1 >= x);
          p.go(() => p.jump(s, x));
          /* it walks to where the two screens meet and hops across there, and that is a long way */
          const there = () => p.key === s.key && Math.abs(p.y - s.y) < 2 && Math.abs(p.x - x) < 40;
          for (let i = 0; i < 200 && !there(); i++) await new Promise(ok => setTimeout(ok, 100));
          return there();
        },
        id,
        x,
      ),
    middle = s => (s.x0 + s.x1) / 2;
  check(
    'Rollo stands on the second',
    await go('rollo', middle(two)),
    await page.run(() => (({ x, y, key }) => ({ x, y, key }))(pixelMascots.store.pet('rollo'))),
  );
  check('and Salty on the first', await go('cobble', middle(one)));
  await shot('1-both');

  /* a window over there. The page counts from the corner of all screens, the pointer from the one of the first */
  const top = Number(two.id.split(',')[1]) - two.y0;
  await tell(`at two ${two.x0 + 300} ${top + 300}`);
  /* a slow Mac takes its time to see where a window went */
  let there, edge;
  await until(async () => {
    there = (await ask()).forms.find(f => f.name === 'two');
    edge = (await desk()).edges.find(e => e.win === there.id);
    return !!edge && Math.abs(edge.x0 - there.x) < 2;
  });
  check('its edge is where the window is', !!edge && Math.abs(edge.x0 - there.x) < 2, [edge, there]);
  await page.run(async id => {
    const { store, desk } = pixelMascots,
      p = store.pet('rollo'),
      s = store.world.surfaces().find(q => desk.lineOf(q.el)?.win === id);
    p.go(() => p.jump(s, (s.x0 + s.x1) / 2));
    for (let i = 0; i < 200 && (p.key !== s.key || Math.abs(p.y - s.y) > 1); i++) await new Promise(ok => setTimeout(ok, 100));
    await new Promise(ok => setTimeout(ok, 1500));
  }, there.id);
  await shot('2-window');

  /* the real pointer on Rollo, over there. A slow Mac takes its time until the app has heard of it, and he may have
     gone a step meanwhile: then the pointer goes after him, as yours would */
  const aim = () =>
      page.run(() => {
        const p = pixelMascots.store.pet('rollo');
        return !p.busy && !p.air && { x: p.x, y: p.y - p.high * 0.4, taps: p.own.n.tap || 0, at: performance.now() };
      }),
    onHim = async () => {
      const q = await aim();
      if (!q) return null;
      /* by way of the pixel beside it: a pointer that is there already sends nothing, and the app would have nothing to hear */
      await tell(`mouse ${Math.round(q.x) + 2} ${Math.round(q.y + top)}`);
      await tell(`mouse ${Math.round(q.x)} ${Math.round(q.y + top)}`);
      const heard = await until(() => page.run(t => pixelMascots.store.world.moved > t, q.at), 3000);
      await wait(500);
      const r = await aim();
      return heard && r && Math.abs(r.x - q.x) < 8 && Math.abs(r.y - q.y) < 8 && q;
    },
    spot = await until(onHim, 30000);
  await tell('down');
  await tell('up');
  const tapped = await until(() => page.run(n => (pixelMascots.store.pet('rollo').own.n.tap || 0) > n, spot?.taps ?? 0), 4000);
  check('a click finds him', !!spot && !!tapped, [
    spot,
    await page.run(() => {
      const { store } = pixelMascots,
        p = store.pet('rollo'),
        ms = performance.now() - store.world.moved;
      return { x: p.x, y: p.y, busy: p.busy, taps: p.own.n.tap || 0, moved: Math.round(ms) };
    }),
  ]);

  /* full screen over there: only that one is left */
  await tell('full two');
  const alone = await until(async () => (s => s.length === 1 && s)((await desk()).screens), 8000);
  check('they leave the screen that is filled', alone?.[0].id === one.id, alone);
  await wait(1500);
  await shot('3-full');
  check('and stay on the other', await page.run(() => document.visibilityState === 'visible'));
  await tell('normal two');
  check('both are back', !!(await until(async () => (await desk()).screens.length === 2, 8000)));
  await wait(2500);
  await shot('4-back');
  page.close();
} catch (e) {
  console.error(e);
  failed.push(String(e));
  await shot('failed').catch(() => {});
}
app?.kill();
await tell('quit').catch(() => {});
ps.kill();
screen.kill();
console.log(failed.length ? `\n${failed.length} failed` : '\nall good');
process.exit(failed.length ? 1 : 0);
