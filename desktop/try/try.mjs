/* Tries the built app on a real Windows with real windows, a real pointer and pictures of the screen:
     node desktop/try/try.mjs "desktop/dist/win-unpacked/Pixel Mascots.exe" desktop/dist/try
   On Linux the same under an X server with a desktop on it:
     node desktop/try/try.mjs desktop/dist/linux-unpacked/pixel-mascots desktop/dist/try
   And on a Mac, which has to allow the terminal to use the pointer and to look at the screen:
     node desktop/try/try.mjs "desktop/dist/mac-arm64/Pixel Mascots.app/Contents/MacOS/Pixel Mascots" desktop/dist/try
   Runs in GitHub Actions (desktop.yml). Don't use the mouse meanwhile. */
import fs from 'node:fs';
import path from 'node:path';
import { begin, check, climb as climbOn, cost, failed, scrolling, until, wait, settings } from './kit.mjs';

const [exe, out] = process.argv.slice(2).map(p => path.resolve(p));
fs.mkdirSync(out, { recursive: true });
/* the machine has animations turned off, as servers do: this also tries the switch for that */
const { data, ps, tell, launch, connect } = begin({ exe, port: 9333, own: { move: true } }),
  ask = async () => JSON.parse(await tell('ask')),
  shot = n => tell(`shot ${path.join(out, `${n}.png`)}`),
  climb = (id, win) => climbOn(page, id, win);
let app = null,
  page = null;
const where = () =>
  page.run(() =>
    pixelMascots.store.world.pets.map(p => ({
      id: p.id,
      x: p.x,
      y: p.y,
      high: p.high,
      busy: p.busy,
      air: p.air,
      win: pixelMascots.desk.under(p)?.win ?? 0,
    })),
  );
const calm = () => page.run(() => pixelMascots.store.set({ wander: 'none', surprises: 'never', things: 0 }));

try {
  await until(async () => (await ask()).forms.length === 2, 60000);
  app = launch();
  page = await connect();
  check('it starts and knows the screen', !!(await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000)));
  check('they move, although animations are off in Windows', await page.run(() => !pixelMascots.store.world.still));
  /* what this desktop lets it do: under Wayland not everything (linux.js) */
  const { can } = await page.run(async () => (await window.desktop.begin()).own);
  console.log('can:', JSON.stringify(can));
  await wait(1500);
  await shot('1-first-start');
  check('nobody lives here yet, so it asks', await page.run(() => !!document.querySelector('.pxm-first')));
  await page.run(() => {
    const { store } = pixelMascots;
    store.choose('cobble');
    store.set({ unlocked: true });
    store.set({ pets: ['cobble', 'rollo', 'bruno', 'gus'] });
    store.show(null);
  });
  await wait(6000);
  await calm();
  let { forms } = await ask();
  const one = forms.find(f => f.name === 'one'),
    two = forms.find(f => f.name === 'two'),
    desk = await page.run(() => pixelMascots.desk.now);
  console.log(JSON.stringify(desk));
  /* a window by its name here: KDE has names of its own for them */
  const seenAs = f => desk.edges.find(e => Math.abs(e.y - f.y) <= 2 && Math.abs(e.x0 - f.x) <= 12)?.win;
  if (can.linux && can.windows && !can.pointer) for (const f of [one, two]) f.id = seenAs(f);
  const e1 = desk.edges.find(e => e.win === one.id);
  if (can.windows) {
    check('it found both windows', !!e1 && desk.edges.some(e => e.win === two.id));
    check('and their edges are where they are', !!e1 && Math.abs(e1.y - one.y) <= 2 && Math.abs(e1.x0 - one.x) <= 12, [e1, one]);
  }
  if (can.mac) {
    const [a, b, c] = desk.floors;
    check(
      'there is a floor on the Dock and one on either side',
      desk.floors.length === 3 && b.y < desk.h && a.y === desk.h && c.y === desk.h && a.x1 < b.x0 && b.x1 < c.x0,
      desk.floors,
    );
  } else check('the floor is above the taskbar', desk.floors.length === 1 && desk.floors[0].y < desk.h, desk.floors);
  await shot('2-on-the-taskbar');
  /* before the pointer has been on any of them */
  {
    const { clicks } = await ask();
    await tell(`mouse ${one.x + 120} ${one.y + 150}`);
    await wait(500);
    await tell('down');
    await tell('up');
    await wait(400);
    check('the very first click goes to the window behind', (await ask()).clicks === clicks + 1);
  }
  if (can.windows) {
    check('Salty climbs onto window one', await climb('cobble', one.id));
    check('Rollo climbs onto window two', await climb('rollo', two.id));
    await shot('3-on-the-windows');

    /* a ride */
    const before = (await where()).find(p => p.id === 'cobble');
    await tell('slide one 60 90 60');
    await wait(400);
    const during = (await where()).find(p => p.id === 'cobble');
    await shot('4-riding');
    await wait(1800);
    const after = (await where()).find(p => p.id === 'cobble');
    check('he rides along', during.win === one.id && after.win === one.id && Math.abs(after.y - before.y - 90) < 4, [
      before,
      during,
      after,
    ]);
    await page.run(
      () =>
        (window.throwns = 0) ||
        (window.watching = setInterval(() => (window.throwns += pixelMascots.store.pet('cobble').busy === 'thrown'), 20)),
    );
    /* The pull is over within 72 ms. A slow machine may look only once in that time, and then the window has jumped somewhere else for
       the app and wasn't pulled at all: then back, slowly enough for him to hold on, and once more */
    const back = async () => {
      await tell('slide one -420 0 20');
      await until(async () => Math.abs((await ask()).forms.find(f => f.name === 'one').x - one.x - 60) < 2);
      await wait(700);
    };
    let fell = 0;
    for (let i = 0; i < 4 && !fell; i++) {
      if (i) {
        await back();
        await climb('cobble', one.id);
        await page.run(() => (window.throwns = 0));
      }
      await tell('slide one 420 0 6');
      await wait(250);
      if (!i) await shot('5-pulled-away');
      await wait(2500);
      fell = await page.run(() => throwns);
      if (!fell) console.log('that was no pull for the app:', JSON.stringify(await where()));
    }
    await page.run(() => clearInterval(watching));
    check('and falls off when it is pulled away', fell > 0, await where());
    await back();
  }

  /* the pointer */
  if (can.windows) await climb('cobble', one.id);
  /* Clicks go through the app until it has heard that the pointer is on somebody, and a slow Mac takes its time over that. He may
     have moved meanwhile, with the window or by himself: then the pointer goes after him, as yours would */
  const point = async (x, y) => {
    const t = await page.run(() => performance.now());
    /* by way of the pixel beside it: a pointer that is there already sends nothing, and the app would have nothing to hear */
    await tell(`mouse ${x + 2} ${y}`);
    await tell(`mouse ${x} ${y}`);
    await until(() => page.run(t => pixelMascots.store.world.moved > t, t), 3000);
    await wait(500);
  };
  const aim = () =>
      page.run(() => {
        const p = pixelMascots.store.pet('cobble'),
          { at } = pixelMascots.desk.now,
          [x, y] = [p.x, p.y - p.high * 0.4];
        return {
          x,
          y,
          at,
          dpr: devicePixelRatio,
          taps: p.own.n.tap || 0,
          busy: p.busy,
          air: p.air,
          on: pixelMascots.desk.under(p),
          there: String(document.elementFromPoint(x, y)?.className),
        };
      }),
    onHim = async () => {
      const q = await aim();
      if (q.air || q.busy) return null;
      await point(Math.round(q.x * q.dpr), Math.round(q.y * q.dpr));
      const r = await aim(),
        still = !r.air && Math.abs(r.x - q.x) < 8 && Math.abs(r.y - q.y) < 8;
      if (!still) console.log('he has moved:', JSON.stringify([q, r]));
      return still && r;
    };
  const was = await ask();
  await tell('front two');
  const px = (await until(onHim, 30000)) || (await aim());
  const front = (await ask()).front;
  if (can.mac) console.log('in front:', (await ask()).who);
  await tell('down');
  await tell('up');
  await wait(600);
  const now = await ask(),
    taps = await page.run(() => pixelMascots.store.pet('cobble').own.n.tap || 0);
  check('a click on him tickles him', taps === px.taps + 1, [px, taps]);
  if (can.mac) console.log('and then:', now.who, now.key);
  check('and doesn’t take the keyboard away from your window', now.front === front && front !== 0, [front, now.front]);
  /* beside him somebody else may be passing by just then, and would take the click: then we wait until the place is free */
  const beside = [one.x + 120, one.y + 90 + 200],
    there = () =>
      page.run(([x, y]) => {
        const e = document.elementFromPoint(x / devicePixelRatio, y / devicePixelRatio);
        return !e || e === document.documentElement || e === document.body ? '' : String(e.className) || e.tagName;
      }, beside),
    isFree = async () => {
      if (await there()) return false;
      await point(...beside);
      const who = await there();
      if (who) console.log('in the way of the click:', who);
      return !who;
    };
  await until(isFree, 30000);
  await tell('down');
  await tell('up');
  await until(async () => (await ask()).clicks > was.clicks, 3000);
  const beyond = (await ask()).clicks;
  check('a click beside him goes to the window', beyond === was.clicks + 1, [was.clicks, beyond, await there()]);
  /* something lying beside him says what it is, with the pointer resting on it */
  const coin = await page.run(() => {
    const p = pixelMascots.store.pet('cobble'),
      t = (window.coin = p.world.things.coin(p, p.x + 90)),
      r = t.el.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2].map(v => Math.round(v * devicePixelRatio));
  });
  await tell(`mouse ${coin.join(' ')}`);
  /* where the pointer finds something is said a moment after it came to lie there */
  await wait(200);
  await tell(`mouse ${coin[0] + 1} ${coin[1]}`);
  await wait(1200);
  const tag = await page.run(() => document.querySelector('.pxm-tag')?.textContent);
  await shot('6a-coin');
  await page.run(() => window.coin.live && pixelMascots.store.world.things.lift(window.coin));
  check('a coin says what it is when the pointer rests on it', /coin/i.test(tag || ''), [coin, tag]);
  await wait(500);
  const rests = await page.run(() => pixelMascots.store.world.pointer);
  check('it is gone, and they still know where the pointer rests', !!rests && Math.abs(rests.x - coin[0] / px.dpr) < 4, rests);
  /* Gus flies off with the real pointer, and pulls back when you pull */
  if (can.pointer) {
    const spotted = () => page.run(() => ({ ...pixelMascots.store.world.pointer, busy: pixelMascots.store.pet('gus').busy })),
      steal = async pull => {
        await until(async () => !(await spotted()).busy, 15000);
        await tell(`mouse ${Math.round(desk.w * px.dpr * 0.6)} ${Math.round(desk.h * px.dpr * 0.45)}`);
        await wait(400);
        const from = await until(async () => (p => p.x !== undefined && p)(await spotted()), 5000);
        if (!from) return { plays: false, took: false };
        const plays = await page.run(() => pixelMascots.life.play('pointer'));
        const took = await until(async () => Math.abs((await spotted()).x - from.x) > 60, 16000);
        /* how far he is pulled off his way, and how long until he lets go: from the first real pull, not from when it was asked
           for, which a slow Mac takes half a second to get to */
        await page.run(() => {
          const { life } = pixelMascots,
            { freed, tugged } = life;
          window.fight = { far: 0, freed: 0 };
          fight.since = performance.now();
          life.tugged = p => {
            const far = Math.hypot(p.x, p.y);
            if (far > 24 && fight.far <= 24) fight.since = performance.now();
            fight.far = Math.max(fight.far, far);
            tugged(p);
          };
          life.freed = () => ((fight.freed = performance.now() - fight.since), freed());
          fight.end = () => Object.assign(life, { freed, tugged });
        });
        if (pull) {
          await tell(`pull ${pull.join(' ')}`);
          await wait(250);
          await shot(`6c-tug-${pull[2]}`);
          await wait(3200);
        } else {
          await shot('6b-gus-has-the-pointer');
          await wait(3500);
        }
        const fought = await page.run(() => (fight.end(), { far: Math.round(fight.far), freed: Math.round(fight.freed) }));
        const to = await spotted();
        return { plays, took: !!took, from, to, off: Math.abs(to.x - from.x), ...fought };
      };
    const stolen = await steal();
    check('Gus flies off with the pointer', stolen.took && stolen.off > 200, stolen);
    const eased = await steal([-9, 0, 14]);
    check('pull a little, and he pulls back and keeps it', eased.took && eased.far > 24 && !eased.freed, eased);
    const back = await steal([-30, 0, 200]);
    check('a firm pull always has it back', back.took && back.freed > 0 && back.freed < 2800, back);
    await until(async () => !(await spotted()).busy, 15000);
    /* but never while you play: a game that keeps the pointer in, one in a window, and one that fills another screen */
    const tries = () => page.run(() => pixelMascots.life.play('pointer')),
      inGame = () => page.run(() => pixelMascots.desk.now.game);
    if (!can.mac) {
      await tell('fence 100 100 400 300');
      await tell('mouse 200 200');
      await wait(400);
      const penned = await page.run(() => window.desktop.take());
      await tell('unfence');
      check('Gus gets no pointer that a program keeps in', penned === false, penned);
    }
    await tell('front two');
    await wait(400);
    const plain = await inGame();
    await tell('game on');
    const game = await until(inGame, 70000);
    const refused = game && !(await tries());
    await tell('game off');
    check('and none while a game is in front, in a window too', !plain && !!game && refused, [plain, game, refused]);
    check('and may again afterwards', !!(await until(async () => !(await inGame()), 70000)));
  }
  /* carried over to the other window */
  if (can.windows) {
    await climb('cobble', one.id);
    Object.assign(
      px,
      await page.run(() => {
        const p = pixelMascots.store.pet('cobble');
        return { x: p.x, y: p.y - p.high * 0.4 };
      }),
    );
    await point(Math.round(px.x * px.dpr), Math.round(px.y * px.dpr));
    await tell('down');
    for (let i = 1; i <= 12; i++)
      await tell(
        `mouse ${Math.round(px.x + ((two.x + 150 - px.x) * i) / 12)} ${Math.round(px.y + ((two.y - 90 - px.y) * i) / 12)}`,
      );
    await shot('6-in-your-hand');
    await wait(300);
    await tell('up');
    await wait(2500);
    check('you can carry him to another window', (await where()).find(p => p.id === 'cobble').win === two.id, await where());
    await tell('mouse 5 5');
  }

  /* somebody heavy comes down on a window: it shakes, only when you want it, and ends where it was */
  if (can.shake) {
    const drop = async on => {
      await climb('cobble', one.id);
      await wait(800);
      await page.run(on => pixelMascots.store.set({ shake: on }), on);
      const at = async () => (await ask()).forms.find(f => f.name === 'one'),
        a = await at();
      await tell('watch one');
      await page.run(() => {
        const p = pixelMascots.store.pet('cobble');
        p.world.quake(p, 1);
      });
      if (on) {
        await wait(60);
        await shot('6d-shaken');
      }
      await wait(900);
      const b = await at();
      return {
        way: Number(await tell('watched')),
        same: a.x === b.x && a.y === b.y,
        on: (await where()).find(p => p.id === 'cobble').win === one.id,
      };
    };
    const off = await drop(false),
      on = await drop(true);
    await page.run(() => pixelMascots.store.set({ shake: false }));
    check('no window shakes unless you want it', off.way === 0 && off.same, off);
    check('a heavy landing shakes the window, and it ends where it was', on.way >= 6 && on.same && on.on, on);
  }

  /* games */
  if (can.windows) {
    await climb('cobble', one.id);
    await climb('rollo', two.id);
    check('they play catch', !!(await until(() => page.run(() => pixelMascots.life.play('catch')), 8000)));
    await wait(4300);
    await shot('7-catch');
    await wait(8000);
    check('one of them hides', !!(await until(() => page.run(() => pixelMascots.life.play('hide')), 15000)));
    await until(
      () =>
        page.run(() => {
          const l = pixelMascots.store.world.pets.map(p => p.sink),
            still = window.sinks && l.some((x, i) => x > 0 && x < 1 && x === window.sinks[i]);
          window.sinks = l;
          return still;
        }),
      6000,
    );
    await shot('8-hiding');
    await wait(6000);
  }

  /* windows that go away */
  if (can.windows) {
    await climb('rollo', two.id);
    await tell('min two');
    await wait(3000);
    const down = (await where()).find(p => p.id === 'rollo');
    check('a minimised window drops who stood on it', down.win !== two.id && !down.air, down);
    await tell('normal two');
    await wait(700);
  }
  await tell('full two');
  check('full screen: they are gone', !!(await until(() => page.run(() => document.visibilityState === 'hidden'), 5000)));
  await wait(500);
  await shot('9-full-screen');
  await tell('normal two');
  check('and back afterwards', !!(await until(() => page.run(() => document.visibilityState === 'visible'), 5000)));
  await wait(1500);
  await shot('10-back');

  /* a program that is to be left alone */
  if (can.windows) {
    const programs = await page.run(() => window.desktop.programs());
    console.log(JSON.stringify(programs.map(p => ({ ...p, icon: p.icon.length }))));
    const shell = programs.find(p => /powershell|mascots-try/.test(p.id));
    check('programs have names and icons', !!shell && !/\.exe/.test(shell.name) && shell.icon.length > 100, shell?.name);
    await page.run(id => window.desktop.say('own', { app: id, off: true }), shell.id);
    await wait(3000);
    check(
      'nobody stays on a program that is to be left alone',
      (await where()).every(p => !p.win) &&
        (await page.run(l => !pixelMascots.desk.now.edges.some(e => l.includes(e.win)), [one.id, two.id])),
      await where(),
    );
    await shot('11-left-alone');
    await page.run(id => window.desktop.say('own', { app: id, off: false }), shell.id);
    await wait(500);
  }

  /* the panel */
  await settings(page, 'cobble', 'does');
  await wait(1200);
  await shot('12-panel');
  /* the real pointer in it: the wheel scrolls it without a jump, and a switch goes over where it is */
  const spot = q =>
    page.run(q => {
      const l = [...document.querySelectorAll(q)],
        b = document.querySelector('.pxm-body').getBoundingClientRect(),
        r = l.map(e => e.getBoundingClientRect()).find(r => r.top > b.top + 40 && r.bottom < b.bottom - 8) || b;
      return [(r.left + r.width / 2) * devicePixelRatio, (r.top + r.height / 2) * devicePixelRatio].map(Math.round);
    }, q);
  await tell(`mouse ${(await spot('.pxm-none')).join(' ')}`);
  await wait(300);
  const rolled = await scrolling(page, async () => {
    for (let i = 0; i < 6; i++) await tell('wheel -120');
  });
  console.log('scrolling, ms between two pictures:', JSON.stringify(rolled));
  /* GNOME in a window of another desktop hears nothing of a wheel */
  if (!can.blind) check('the wheel scrolls the panel, and never back', rolled.to > 60 && rolled.back === 0, rolled);
  if (can.windows) {
    await settings(page, 'cobble', 'where');
    await page.run(() => document.querySelector('.pxm-programs').scrollIntoView({ block: 'center' }));
    await wait(200);
    await tell(`mouse ${(await spot('.pxm-programs .pxm-switch')).join(' ')}`);
    await wait(300);
    const state = () =>
        page.run(() => {
          const e = document.querySelector('.pxm-switch:hover');
          return (
            e && { on: e.checked, y: Math.round(e.getBoundingClientRect().y), top: document.querySelector('.pxm-body').scrollTop }
          );
        }),
      lit = await state();
    await tell('down');
    await tell('up');
    await wait(400);
    const flipped = await state();
    check(
      'a switch goes over where it is, and nothing moves',
      lit && flipped?.on === !lit.on && flipped.y === lit.y && flipped.top === lit.top,
      [lit, flipped],
    );
    await tell('down');
    await tell('up');
    await wait(300);
  }
  await page.run(() => pixelMascots.store.show('cobble', 'looks'));
  await wait(900);
  await shot('12b-outfits');
  await page.run(() => pixelMascots.store.show('cobble', 'care'));
  await wait(500);
  const typed = (await ask()).typed;
  await page.run(() => (document.querySelector('.pxm-name').focus(), document.querySelector('.pxm-name').select()));
  await tell('keys Pebble');
  /* a slow machine takes a while for six letters */
  const named = async name => {
    const is = () => page.run(() => pixelMascots.store.nameOf('cobble'));
    await until(async () => (await is()) === name, 5000);
    return is();
  };
  const name = await named('Pebble');
  check('you can type a name', name === 'Pebble', [name, await page.run(() => document.querySelector('.pxm-name')?.value)]);
  /* it stays where it opened, whatever goes on around it: looked at in every picture the page draws */
  await page.run(() => {
    window.stood = new Set();
    window.standing = true;
    const look = () => {
      const r = document.querySelector('.pxm-panel')?.getBoundingClientRect();
      stood.add(r ? [screenX + r.left, screenY + r.top, document.visibilityState].map(String).join() : 'gone');
      if (standing) requestAnimationFrame(look);
    };
    look();
  });
  await tell('slide one 120 40 20');
  await wait(600);
  await tell('slide one -120 -40 20');
  await wait(600);
  await tell('full two');
  await wait(900);
  await shot('12c-panel-over-full-screen');
  await tell('normal two');
  await wait(900);
  await page.run(() => pixelMascots.store.show('rollo', 'care'));
  await wait(400);
  await page.run(() => pixelMascots.store.show('cobble', 'care'));
  await wait(400);
  const stood = await page.run(() => ((standing = false), [...stood]));
  check('the panel stays where it opened', stood.length === 1 && stood[0] !== 'gone', stood);
  /* you go on in another window while the panel is open, and come back to it */
  await tell('front two');
  await wait(500);
  check('screenshot programs pass it over, with the panel open too', (await tell('picked')) === 'no');
  const field = await page.run(() => {
    const r = document.querySelector('.pxm-name').getBoundingClientRect(),
      [x, y] = pixelMascots.desk.now.at;
    return { x: (r.left + x + r.width / 2) * devicePixelRatio, y: (r.top + y + r.height / 2) * devicePixelRatio };
  });
  await point(Math.round(field.x), Math.round(field.y));
  await tell('down');
  await tell('up');
  await wait(500);
  await page.run(() => document.querySelector('.pxm-name').select());
  await tell('keys Boulder');
  await wait(500);
  check('a click into it, and you can type again', (await named('Boulder')) === 'Boulder');
  await page.run(() => pixelMascots.store.show(null));
  await wait(900);
  const last = await ask();
  if (can.mac) console.log('closed:', last.who, last.key);
  check('closed, the keyboard is yours again', last.front !== 0 && last.forms.some(f => f.id === last.front), last.front);
  if (can.mac) {
    await tell('keys ab');
    await wait(400);
    const then = (await ask()).typed;
    check('what you type goes to your window, and nothing of the name did', last.typed === typed && then === typed + 2, [
      typed,
      last.typed,
      then,
    ]);
  }

  /* on a Mac the window goes for a moment to give the keyboard back, and a slow one takes a while to list it again */
  const passed = await until(() => tell('picked'), 10000);
  check('and screenshot programs pass it over', passed === 'no', passed);

  /* one switch for all of them: they leave, and nothing runs. Starting the app again only opens the panel, as the icon does */
  const seen = () => page.run(() => document.visibilityState === 'visible'),
    outs = () => page.run(() => pixelMascots.store.world.pets.length);
  await page.run(() => pixelMascots.store.set({ on: false }));
  /* the whole page goes, so there is nobody left to ask */
  const pages = async () => (await (await fetch('http://127.0.0.1:9333/json')).json()).filter(t => t.type === 'page').length;
  check('switched off, they leave and the window goes', !!(await until(async () => !(await pages()), 30000)), await pages());
  page.close();
  await wait(1000);
  /* what still winds down on a slow computer is over the second time; what goes on isn't */
  const idle = can.mac && process.arch === 'x64' ? 5 : 3; // the old Macs need 1 to 3 % for an app that rests, and 27 and more for one that runs
  let nothing = await cost(6);
  if (nothing.processor >= idle) nothing = await cost(6);
  check('and nothing runs meanwhile', nothing.processor < idle, nothing);
  launch({ second: true });
  page = await connect();
  check('the panel still opens', !!(await until(() => page.run(() => !!document.querySelector('.pxm-panel')), 8000)));
  await wait(1200);
  await shot('12d-switched-off');
  check('with everything they had', (await page.run(() => pixelMascots.store.nameOf('cobble'))) === 'Boulder');
  check('without bringing them back', (await outs()) === 0 && (await page.run(() => !pixelMascots.store.settings.on)));
  await page.run(() => document.querySelector('.pxm-panel .pxm-switch').click());
  check('the switch there does', !!(await until(async () => (await outs()) === 4, 8000)), await outs());
  await page.run(() => pixelMascots.store.show(null));
  await wait(4000);
  check('and they stay', (await seen()) && (await outs()) === 4);

  /* what it costs */
  await tell('mouse 5 5');
  const used = await cost(12);
  console.log(`processor: ${used.processor}% of one core (no graphics card here), memory: ${used.memory} MB`);

  /* it remembers */
  page.close();
  app.kill();
  await wait(2500);
  check('it wrote down what it knows', fs.existsSync(path.join(data, 'mascots/settings.json')));
  app = launch();
  page = await connect();
  await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000);
  await wait(3000);
  check('and knows it the next time', (await page.run(() => pixelMascots.store.settings.pets.length)) === 4);
  await shot('13-next-time');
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
