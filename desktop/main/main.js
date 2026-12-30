/* The desktop app. One see-through window lies over all screens and lets every click pass, except on a mascot. This file
   keeps it in place and tells its page (../page) where the windows and the screens are, what the pointer does, and what
   else is going on. Places are worked out in places.js, the system is asked in win.js on Windows,
   in linux.js on Linux and in mac.js on a Mac. */
import {
  app,
  BrowserWindow,
  crashReporter,
  Menu,
  Notification,
  Tray,
  clipboard,
  ClipboardItem,
  dialog,
  globalShortcut,
  ipcMain,
  nativeImage,
  net,
  powerMonitor,
  safeStorage,
  screen,
  shell,
  systemPreferences,
  utilityProcess,
} from 'electron';
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as backups from './backup.js';
import { choose, chooseOver, cleanOwn, files, staysOff } from './files.js';
import { dayIn, saysIn, tongueOf } from './tongue.js';
import { createFriends } from './friends.js';
import { cleanEar, createEar } from './ear.js';
import { createEars, createKeys, pretended } from './ears.js';
import { createHooks } from './hooks.js';
import { journal } from './journal.js';
import { createLog } from './log.js';
import { gallery } from './gallery.js';
import { newest } from './newest.js';
import { fileName, kindOf } from './pictures.js';
import { around, name, survey } from './places.js';
import { shaker } from './shaker.js';
import { presses } from './press.js';
import { thief } from './thief.js';
import { createStream } from './stream.js';
import * as clocks from './timer.js';
import { TOOLS, createTools } from './tools.js';

/* where the links on the page About go that are not on GitHub (plugin/src/tips.js) */
const TIP = /^https:\/\/(ko-fi\.com\/dumiflex|paypal\.me\/DumiFlex|wp\.dumiflex\.dev\/impressum)$/;
const here = path.dirname(fileURLToPath(import.meta.url)),
  FAST = 16, // ms between two looks while a window moves
  SLOW = 60, // and while nothing does
  ALL = 250, // ms between two looks at everything
  STAYS = 4000, // ms something fills a screen before it counts: a program for screenshots does that for a moment too
  QUIET = 30_000; // ms without a word from the page: then it hangs
const icon = f => path.join(here, '../icons', f),
  linux = process.platform === 'linux',
  mac = process.platform === 'darwin',
  win = await import(linux ? './linux.js' : mac ? './mac.js' : './win.js'),
  sharing = linux ? null : await import(mac ? './mac-share.js' : './share.js').catch(() => null), // not every Windows has a window for it
  picture = icon(linux || mac ? 'app.png' : 'app.ico');

/* On Linux it starts itself again, because Electron's own way goes wrong there twice. An AppImage is a disk that is put in each
   time it starts, so that file has to be started, and Electron's helper may ask for no rights, without which only root can put
   in a disk. And the helper only comes when everything ended well, which it doesn't always that early. A shell waits until we
   are gone, five seconds at most, when we have been running for a while */
const WAIT = 'i=0; while kill -0 "$0" 2>/dev/null && [ $i -lt 50 ]; do sleep 0.1; i=$((i+1)); done; exec "$@"';
const again = more => {
  const args = [...process.argv.slice(1), ...more];
  if (!linux) return app.relaunch({ args });
  const file = process.env.APPIMAGE || process.execPath,
    how = { detached: true, stdio: 'inherit' };
  if (!app.isReady()) return spawn(file, args, how).unref();
  app.releaseSingleInstanceLock();
  spawn('/bin/sh', ['-c', WAIT, String(process.pid), file, ...args], how).unref();
};
/* Under Wayland no program may say where its window goes. On the X server that comes with it ours can, but that is only
   heard at the very start */
const X11 = '--ozone-platform=x11',
  moves = linux && process.env.WAYLAND_DISPLAY && !process.argv.includes(X11);

/* what is left of a crash stays in the folder of the app, and is sent to nobody */
crashReporter.start({ uploadToServer: false });
app.setAppUserModelId?.('io.github.dumiflex.pixel-mascots'); // Windows shows no notes of a program without a name
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
/* or Chromium stops drawing the stream window as soon as a game covers it, and it stands still in the stream */
app.commandLine.appendSwitch('disable-features', 'CalculateNativeWinOcclusion');
if (process.env.PIXEL_MASCOTS_DATA) app.setPath('userData', process.env.PIXEL_MASCOTS_DATA); // for tests
const data = path.join(app.getPath('userData'), 'mascots'),
  store = files(data),
  log = createLog(data);
/* With animations turned off in Windows they hold still. Whoever wants them to move all the same says so in the settings */
if (cleanOwn(store.read('app')).move) app.commandLine.appendSwitch('force-prefers-no-reduced-motion');
/* PIXEL_MASCOTS_HOME: for tests, a folder in which the settings of the coding tools are looked for instead of your own */
const home = process.env.PIXEL_MASCOTS_HOME,
  hooks = createHooks(home ? { home, env: { SystemRoot: process.env.SystemRoot } } : {});
if (process.argv.includes('--forget-tools')) {
  /* the app is being removed, see installer.nsh */
  for (const x of TOOLS)
    try {
      hooks.remove(x);
    } catch (e) {
      console.error('pixel mascots:', e.message);
    }
  app.exit();
} else if (moves) {
  again([X11]);
  app.exit();
} else if (!app.requestSingleInstanceLock()) app.quit();
else app.whenReady().then(start);

/* A try-out can't press OK in Electron's box about a mistake, and would wait for ever */
if (process.env.PIXEL_MASCOTS_LOG)
  process.on('uncaughtException', e => {
    console.error(e);
    app.exit(1);
  });

async function start() {
  try {
    await win.begin();
  } catch (e) {
    dialog.showErrorBox('Pixel Mascots can’t start', `Your desktop doesn’t let them in: ${e.message}`);
    return app.exit(1); // better than running where nobody sees it
  }
  /* what it speaks: what you chose, or the language of the system */
  const tongue = () => tongueOf(own.language, app.getPreferredSystemLanguages()),
    says = (k, v) => saysIn(tongue(), k, v);
  let own = cleanOwn(store.read('app')),
    overlay = null,
    hwnd = 0,
    ready = false,
    panel = false,
    solid = false, // the pointer is on something of ours
    out = store.read('settings')?.on !== false, // the first switch in the settings, and the one in the tray
    rest = false, // they were switched off and the last one has left: nothing runs until you open the panel
    timer = 0,
    locked = false,
    riding = [],
    cached = [],
    monitors = win.screens(),
    edges = [],
    floors = [],
    ceilings = [],
    count = 0,
    said = '',
    playing = false, // a game is in front
    game = false, // that, or something has a screen to itself
    shown = null,
    music = false,
    listener = null,
    time = clocks.clean(store.read('time'), Date.now()), // the focus timer and the reminders
    tray = null,
    done = false; // everything was just replaced by a backup: nothing old is written over it
  const book = journal(data),
    everyWeek = backups.weekly(path.join(data, 'backups'));
  /* what the page is told while it is still being read waits for it: that you opened the panel, or want them back */
  const waiting = new Map();
  const send = (kind, value) => {
    if (ready && overlay && !overlay.isDestroyed()) overlay.webContents.send(kind, value);
    else if (['panel', 'out'].includes(kind)) waiting.set(kind, value);
  };

  /* ---- the window for streams, see stream.js ---- */
  const ids = new WeakMap(),
    idOf = w => ids.get(w) || (ids.set(w, win.handleOf(w)), ids.get(w)),
    onAir = createStream({
      own: () => own,
      tongue: () => tongue(),
      keep: change => set({ stream: { ...own.stream, ...change } }),
      tell: (kind, value) => {
        if (kind === 'panel') sleep(false);
        send(kind, value);
      },
      kept: () => ({ settings: store.read('settings'), save: store.read('save') }),
      icon: picture,
      hush: !!process.env.PIXEL_MASCOTS_NO_KEYS,
    }),
    ours = () => [hwnd, ...onAir.windows.map(idOf)],
    /* what happens on the stream: Twitch or Streamer.bot tell us, see ears.js */
    ears = createEars({
      cheers: () => own.stream.cheers,
      keys: createKeys({
        store,
        safe: {
          can: () => safeStorage.isEncryptionAvailable() && !(linux && safeStorage.getSelectedStorageBackend() === 'basic_text'),
          hide: x => safeStorage.encryptString(x).toString('base64'),
          show: x => safeStorage.decryptString(Buffer.from(x, 'base64')),
        },
      }),
      tell: note => onAir.hear({ heard: note }),
      changed: () => send('own', about()),
    }),
    hears = () => ears.turn(out && own.stream.on && own.stream.who.length > 0);

  log.note(`${app.getVersion()} starts on ${process.platform} ${process.getSystemVersion()}, ${monitors.length} screens`);

  /* ---- the window ---- */
  /* everything is counted from the top left corner of all screens together, at the scale of the main one */
  const scale = () => win.unit?.() ?? screen.getPrimaryDisplay().scaleFactor,
    all = () => around(monitors);
  /* while a picture is dragged out nothing of ours is in the way of where it goes */
  let dragged = false,
    last = false; // what of ours can be touched
  const touchable = on => (win.solid ? win.solid(hwnd, on) : overlay.setIgnoreMouseEvents(!on));
  function open() {
    overlay = new BrowserWindow({
      show: false,
      x: 0,
      y: 0,
      width: 400,
      height: 300,
      frame: false,
      transparent: true,
      resizable: !!win.managed, // or the desktop would hold it to this size
      thickFrame: false,
      hasShadow: false,
      roundedCorners: false,
      skipTaskbar: true,
      focusable: !!win.managed, // on an X server that also means: no desktop puts it anywhere or lists it
      ...(linux && { type: 'dock' }), // a panel: on every desktop, never in a list of windows
      /* a panel there can have the keyboard while your program stays the one in front. And it may lie under the menu bar */
      ...(mac && { type: 'panel', enableLargerThanScreen: true, fullscreenable: false }),
      title: 'Pixel Mascots',
      icon: picture,
      webPreferences: { preload: path.join(here, 'preload.cjs'), sandbox: true, contextIsolation: true, spellcheck: false },
    });
    hwnd = win.handleOf(overlay);
    if (!mac) overlay.setAlwaysOnTop(true, 'screen-saver');
    win.modest(hwnd);
    touchable(false);
    overlay.setContentProtection(own.private);
    const { webContents: page } = overlay;
    page.setWindowOpenHandler(({ url }) => {
      if (/^https:\/\/(mascots\.dumiflex\.dev|dumiflex\.github\.io|github\.com)\//.test(url) || TIP.test(url))
        shell.openExternal(url);
      return { action: 'deny' };
    });
    page.on('will-navigate', e => e.preventDefault());
    page.session.setPermissionRequestHandler((_, what, ok) => ok(false));
    page.on(
      'render-process-gone',
      (_, x) => app.quitting || page.isDestroyed() || renew(`the page is gone, ${x.reason} ${x.exitCode}`),
    );
    page.on('did-fail-load', (_, nr, what) => log.note(`the page wasn't read: ${what} ${nr}`));
    page.on('console-message', e => e.level === 'error' && log.note(`page: ${e.message}`));
    alive = Date.now();
    if (process.env.PIXEL_MASCOTS_LOG) page.on('console-message', e => console.log('page:', e.message));
    overlay.on('close', e => {
      if (!app.quitting) e.preventDefault(); // Alt+F4 in the panel closes nothing but the panel
      send('panel', false);
    });
    /* Letting go of the keyboard also pushes whatever lies behind us to the front. While Windows is asked for its share window
       that would take the front from the one who asks, and nothing would open. So that waits (see `share`) */
    overlay.on('blur', () => panel && !app.quitting && !sharing?.busy() && typing(false));
    overlay.loadFile(path.join(here, '../page/index.html'));
  }
  /* The page has stopped, or can't be seen any more: another window with a new one. Your friends stay meanwhile. When that doesn't
     help it is tried again, but not all the time */
  let alive = 0, // when the page last said something
    tries = 0,
    fresh = 0, // when the last new window came: for a moment there was none, and that is no reason to close the app
    renewing = null;
  function renew(why) {
    log.note(`${why}, so there is a new window`);
    ready = false;
    clearTimeout(renewing);
    renewing = setTimeout(
      () => {
        renewing = null;
        if (app.quitting || rest) return;
        fresh = Date.now();
        shut();
        said = '';
        lastAll = lastScreens = 0;
        open();
      },
      Math.min(60_000, 1000 * 2 ** tries++),
    );
  }
  /* what draws everything on the screen, for all windows. After it was gone a see-through window can stay empty for good */
  app.on('child-process-gone', (_, x) => {
    if (x.reason === 'clean-exit' || app.quitting) return;
    if (x.type === 'GPU') renew(`what draws is gone, ${x.reason} ${x.exitCode}`);
    else log.note(`${x.type} ${x.serviceName || ''} is gone, ${x.reason} ${x.exitCode}`);
  });
  let looked = Date.now();
  setInterval(() => {
    const t = Date.now(),
      slept = t - looked > 15_000; // the whole computer did
    looked = t;
    if (slept || renewing || rest || !overlay || (ready && !shown)) alive = t;
    else if (t - alive > QUIET) {
      alive = t;
      renew(ready ? 'the page hangs' : 'the page never got ready');
    } else if (ready && t - began > 600_000) tries = 0;
  }, 5000);
  /* Nobody is out: the page goes too, and gives back what it took. It is read again when you open the panel or call them */
  function shut() {
    ready = solid = false;
    panel = false;
    shown = null;
    sized = '';
    riding = [];
    overlay?.destroy();
    overlay = null;
    hwnd = 0;
  }
  /* Over the screens they can be on, or away when there is none. While the panel is open it stays the way it is, whatever
     fills a screen meanwhile (a program for screenshots does, for as long as you choose): the panel would jump with it */
  let sized = '',
    asks = false; // a window of the system's own is open, see question()
  function place(free) {
    if (!overlay) return;
    const now = JSON.stringify(all()),
      rect = rest || locked || asks ? null : panel && shown && sized === now ? shown : around(free);
    sized = now;
    if (!rect) {
      if (overlay.isVisible()) overlay.hide();
      shown = null;
      return;
    }
    win.put(hwnd, rect);
    const zoom = scale() / win.scaleOf(hwnd);
    if (Math.abs(overlay.webContents.getZoomFactor() - zoom) > 0.001) overlay.webContents.setZoomFactor(zoom);
    if (!overlay.isVisible()) {
      overlay.showInactive();
      win.put(hwnd, rect);
      win.up?.(hwnd);
    }
    shown = rect;
  }

  /* The window somebody heavy came down on, or for the floor the one you have in front on that screen */
  const shakes = shaker({ at: win.loose, move: win.nudge, busy: () => /^(held|menu)$/.test(win.pointerBusy()) });
  function shake(id, force) {
    const floor = floors.find(f => f.key === id)?.screen,
      m = floor && monitors.find(s => s.id === floor),
      front = m && win.front(),
      w = cached.find(c => c.id === (floor ? front : id)),
      x = w && (w.x0 + w.x1) / 2;
    if (!w || w.maximised || w.glass || staysOff(own, w.app) || (m && (x < m.x0 || x > m.x1))) return;
    shakes.shake(w, force);
  }

  /* ---- what the page has to know ---- */
  let despite = '', // the screen the panel comes up on although a program fills it, see settings()
    hides = '', // why nobody can see them
    filler = null; // the last program that had a screen to itself: { id, name, since, kept }
  /* It stands in the settings from then on, and in the menu by the clock, so you can choose it when it no longer runs */
  function filled(l) {
    const w = l.find(q => q.file && q.app);
    if (!w) return filler && !filler.kept && (filler = null);
    if (filler?.id !== w.app) filler = { id: w.app, name: win.nameOf(w.file), since: Date.now(), kept: false };
    if (filler.kept || Date.now() - filler.since < STAYS) return;
    filler.kept = true;
    const { id, name } = filler;
    own = cleanOwn({ ...own, filled: [...own.filled.filter(x => x.id !== id), { id, name: name.slice(0, 190) }] });
    store.write('app', own);
    menu();
  }
  function look(fresh) {
    if (!ready) return false;
    if (fresh) {
      cached = win.windows(ours()).map(shakes.still);
      playing = win.playing();
    } else {
      /* only the ones that matter right now: what they stand on, and what you may be dragging */
      const front = win.front();
      cached = cached.map(w => (riding.includes(w.id) || w.id === front ? shakes.still({ ...w, ...win.rectOf(w.id) }) : w));
    }
    const s = scale(),
      o = all(),
      map = survey({
        windows: cached,
        screens: monitors,
        stayOff: x => staysOff(own, x),
        stayOver: x => win.can.over && own.over.includes(x),
        closed: own.closed,
        despite,
        scale: s,
      });
    if (fresh) {
      const tops = map.over.map(x => x.win);
      if (shown) win.above(hwnd, tops);
      if (win.can.over) filled(map.filled);
    }
    game = map.full || map.over.length > 0 || playing;
    edges = name(map.edges, edges, () => `w${++count}`);
    /* a floor belongs to its screen and keeps its name while other screens come and go, so nobody is moved along with it */
    const named = (l, was) =>
      name(
        l.map(f => ({ ...f, win: f.screen, all: [0, 0] })),
        was,
        () => `f${++count}`,
      );
    floors = named(map.floors, floors);
    ceilings = named(map.ceilings, ceilings);
    place(map.free);
    friends.seen(!!shown);
    const none = shown || locked || asks ? '' : map.fills ? says('fills', { name: map.fills }) : says('noScreen');
    if (none !== hides) {
      if (!none || !hides)
        log.note(
          none ? `hidden: ${map.fills ? 'a program has the whole screen' : 'no screen is left for them'}` : 'to be seen again',
        );
      hides = none;
      tell();
    }
    if (shown && !map.free.length) return false; // only while the panel is open: they wait until there is room again
    const x = v => (v - o.x0) / s,
      y = v => (v - o.y0) / s,
      rect = r => ({ x0: x(r.x0), y0: y(r.y0), x1: x(r.x1), y1: y(r.y1) }),
      line = l => ({ key: l.key, x0: x(l.x0), x1: x(l.x1), y: y(l.y), ...(l.shut && { shut: l.shut }) });
    const desk = {
      w: (o.x1 - o.x0) / s,
      h: (o.y1 - o.y0) / s,
      at: shown ? [x(shown.x0), y(shown.y0)] : null,
      full: map.full,
      over: map.over.map(x => x.screen),
      game,
      screens: map.free.map(m => ({
        id: m.id,
        ...rect(m),
        work: rect(m.work),
        ...(m.bar && { bar: { x0: x(m.bar.x0 - m.bar.round), x1: x(m.bar.x1 + m.bar.round) } }),
      })),
      floors: floors.map(line),
      ceilings: ceilings.map(line),
      edges: edges.map(e => ({ win: e.win, ...line(e), all: e.all.map(x) })),
    };
    const now = JSON.stringify(desk);
    if (now === said) return false;
    said = now;
    if (shown) send('desk', { ...desk, since: Date.now() - lastLook }); // while nobody can see them, time stands still
    return true;
  }
  let lastAll = 0,
    lastMove = 0,
    lastLook = 0,
    lastScreens = 0;
  function turn() {
    clearTimeout(timer);
    if (rest || overlay.isDestroyed()) return; // gone: the app is about to quit
    const t = Date.now();
    try {
      if (t - lastScreens >= (win.often || 2000)) {
        monitors = win.screens();
        lastScreens = t;
      }
      const fresh = t - lastAll >= ALL;
      if (fresh) lastAll = t;
      if (look(fresh)) lastMove = t;
      lastLook = t;
    } catch (e) {
      console.error('pixel mascots:', e);
    }
    timer = setTimeout(turn, t - lastMove < 1500 ? FAST : locked ? ALL : SLOW);
  }
  /* The pointer, while clicks pass through and the page hears nothing of it */
  let point = '';
  const follow = () => {
    if (!shown || solid) return;
    const p = win.cursor(),
      s = scale();
    if (!p || point === `${p.x},${p.y}`) return;
    point = `${p.x},${p.y}`;
    send('pointer', { x: (p.x - shown.x0) / s, y: (p.y - shown.y0) / s });
  };
  /* and where you press meanwhile, while something is open that goes with a press beside it */
  const button = presses(win.pressed);
  ipcMain.on('presses', (e, on) => e.sender === overlay?.webContents && button.watch(!!on));
  setInterval(() => {
    follow();
    if (!button.fresh() || !shown || solid) return;
    const p = win.cursor(),
      s = scale();
    if (p) send('pressed', { x: (p.x - shown.x0) / s, y: (p.y - shown.y0) / s });
  }, 33);

  const pointerBusy = () => {
    const why = game ? 'in a game' : win.pointerBusy();
    if (why && process.env.PIXEL_MASCOTS_LOG) console.log('pointer in use:', why);
    return why;
  };
  const beak = thief({
    at: win.cursor,
    put: win.point,
    busy: pointerBusy,
    freed: () => send('freed'),
    tug: (x, y) => send('tug', { x: x / scale(), y: y / scale() }),
  });
  ipcMain.handle('take', async e => {
    if (e.sender !== overlay?.webContents || !shown || locked || !win.can.pointer) return false;
    return !(await win.taken?.()) && beak.take();
  });
  ipcMain.on('carry', async (e, x, y) => {
    await win.fresh?.(); // where you have pulled it since
    if (e.sender === overlay?.webContents && shown) beak.carry(shown.x0 + x * scale(), shown.y0 + y * scale());
  });
  ipcMain.on('shake', (e, id, force) => {
    if (e.sender === overlay?.webContents && shown && !locked) shake(id, force);
  });
  ipcMain.on('drop', e => e.sender === overlay?.webContents && beak.drop());

  /* ---- what else is going on ---- */
  /* Where the window in front is, and on which screen: that is where you type, when you do. Only its edges, nothing of what
     is in it. null is our own */
  function inFront() {
    const id = win.front(),
      r = id && !ours().includes(id) && win.rectOf(id);
    if (!r) return null;
    const s = scale(),
      o = all(),
      flat = q => ({ x0: (q.x0 - o.x0) / s, y0: (q.y0 - o.y0) / s, x1: (q.x1 - o.x0) / s, y1: (q.y1 - o.y0) / s }),
      [x, y] = [(r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2],
      on = monitors.find(m => x >= m.x0 && x < m.x1 && y >= m.y0 && y < m.y1);
    return { ...flat(r), screen: on && flat(on) };
  }
  setInterval(async () => {
    if (!shown) return;
    const s = (await win.idle?.()) ?? powerMonitor.getSystemIdleTime();
    if (s < 2) {
      follow(); // or a pointer that has only just moved looks like a key
      send('front', inFront());
    }
    send('idle', s);
  }, 1000);
  /* friends' mascots: only while somebody is out, and only when you have switched it on */
  const friends = createFriends({
      read: () => store.read('friends'),
      write: x => store.write('friends', x),
      tell: x => send('friends', x),
      hear: x => send('friend', x),
      note: log.note,
    }),
    there = () => friends.out(out && !rest && ready);
  const lock = on => () => {
    locked = on;
    send('locked', on);
  };
  win.watch?.(on => lock(on)());
  powerMonitor.on('lock-screen', lock(true));
  powerMonitor.on('unlock-screen', lock(false));
  powerMonitor.on('suspend', lock(true));
  powerMonitor.on('resume', lock(false));
  powerMonitor.on('resume', friends.woke);
  let plays = false;
  win.music?.(on => {
    plays = on;
    listen();
  });
  function listen() {
    if (win.music) {
      win.hear?.(own.music && !rest);
      const on = own.music && !rest && plays;
      if (on !== music) send('music', (music = on));
      return;
    }
    if (own.music && !rest && !listener) {
      const p = (listener = utilityProcess.fork(path.join(here, 'media.js'), [], { serviceName: 'Pixel Mascots music' }));
      p.on('message', on => send('music', (music = on)));
      p.on('exit', () => {
        if (listener === p) listener = null; // an older Windows: then nobody dances
        send('music', (music = false));
      });
    } else if ((!own.music || rest) && listener) {
      const p = listener;
      listener = null;
      p.kill();
    }
  }

  /* ---- the focus timer and the reminders ---- */
  const minutes = () => Math.ceil(clocks.leftOf(time.run, Date.now()) / 60000);
  let tip = '';
  const tell = () => {
    const { run } = time,
      now = hides
        ? `Pixel Mascots: ${says('hidden', { why: hides })}`.slice(0, 120)
        : !run
          ? 'Pixel Mascots'
          : `Pixel Mascots: ${says(run.part === 'rest' ? 'onRest' : 'onFocus', { n: minutes() })}${run.left ? `, ${says('paused')}` : ''}`;
    if (tray && tip !== now) tray.setToolTip((tip = now));
  };
  const timed = next => {
    if (next === time || done) return;
    time = next;
    store.write('time', time);
    send('time', time);
    menu();
  };
  /* Nobody is out to bring it, so Windows says it. A mascot has it too as soon as they are back, until you answer */
  let note = null;
  const announce = ({ text, clock }) => {
    const n = new Notification({ title: text, body: clock, ...(!mac && { icon: picture }) });
    n.on('click', () => settings());
    note = n; // or it is tidied away before you click it
    n.show();
  };
  setInterval(() => {
    const [next, news] = clocks.step(time, Date.now());
    timed(next);
    for (const x of news) {
      if (x.kind === 'due' && !out) announce(next.reminders.find(q => q.id === x.id));
      send('news', x.kind);
    }
    tell();
  }, 1000);
  /* ---- news from coding tools ---- */
  /* The lines in their own settings say which ones are switched on, so that is where it is looked up */
  const tools = createTools(),
    heard = new Map(), // tool: when it last left word
    ear = createEar(x => {
      heard.set(x.tool, Date.now());
      tools.hear(x, Date.now());
      spread();
    });
  let at = cleanEar(store.read('ear')),
    spoken = '[]';
  const linked = x => hooks.on(x, at);
  function spread(again) {
    const l = tools.look(Date.now()),
      s = JSON.stringify(l);
    if (s === spoken && !again) return;
    spoken = s;
    send('tools', l);
  }
  const reopen = () => at && !ear.on && TOOLS.some(linked) && ear.open(at);
  reopen();
  setInterval(() => spread(), 1000);
  setInterval(reopen, 30000); // another program had the port
  /* true when it is as you want it now, false when it couldn't be done and nothing has changed */
  async function link(x, on) {
    if (!TOOLS.includes(x)) return false;
    try {
      if (!on) {
        hooks.remove(x);
        tools.forget(x);
        heard.delete(x);
        spread();
        if (!TOOLS.some(linked)) ear.close();
        return true;
      }
      if (!ear.on && !(at && (await ear.open(at)))) {
        const others = TOOLS.filter(linked),
          next = await ear.settle();
        if (!next) return false;
        at = next;
        store.write('ear', at);
        for (const y of others) hooks.add(y, at);
      }
      hooks.add(x, at);
      return true;
    } catch (e) {
      console.error('pixel mascots:', e.message);
      return false;
    }
  }
  const links = () =>
    TOOLS.map(id => ({
      id,
      here: hooks.here(id),
      on: linked(id),
      heard: heard.has(id),
      file: hooks.file[id],
      lines: hooks.lines(id, at || undefined),
    }));

  const asked = (what, value) => {
    /* they are out, but nobody can see them: in full screen or in quiet hours */
    if (what === 'note') {
      const r = time.reminders.find(x => x.id === value && x.due);
      if (r && out) announce(r);
      return;
    }
    timed(clocks.ask(time, what, value, Date.now()));
    tell();
  };

  let began = 0; // when the page was ready
  /* ---- what the page asks for ---- */
  const mine =
    fn =>
    (e, ...a) =>
      overlay && !overlay.isDestroyed() && e.sender === overlay.webContents && fn(...a);
  const about = () => ({
    ...own,
    can: { ...win.can, share: !!sharing?.can() },
    ears: ears.state, // who tells us about the stream
    startup: !app.isPackaged ? null : win.startup ? win.startup.get() : app.getLoginItemSettings().openAtLogin,
    still: systemPreferences.getAnimationSettings().prefersReducedMotion,
    version: app.getVersion(),
    tongue: tongue(),
    systemTongue: tongueOf('', app.getPreferredSystemLanguages()),
    backups: everyWeek.list(),
    taken, // shortcuts another program has already
    monitors: monitors.map((m, i) => ({ id: m.id, n: i + 1, main: m.main, w: m.x1 - m.x0, h: m.y1 - m.y0 })),
  });
  ipcMain.handle('begin', e =>
    e.sender === overlay?.webContents ? { settings: store.read('settings'), save: store.read('save'), own: about() } : null,
  );
  ipcMain.on(
    'ready',
    mine(() => {
      ready = true;
      alive = began = Date.now();
      said = '';
      send('music', music);
      send('time', time);
      send('friends', friends.state());
      there();
      spread(true);
      look(true); // where everything is comes first
      for (const [kind, value] of waiting) send(kind, value);
      waiting.clear();
    }),
  );
  ipcMain.on(
    'alive',
    mine(() => (alive = Date.now())),
  );
  ipcMain.on(
    'keep',
    mine((kind, value) => {
      if (done || !['settings', 'save'].includes(kind) || !value || typeof value !== 'object') return;
      store.write(kind, value);
      onAir.hear({ [kind]: value });
      if (kind !== 'settings' || out === (value.on !== false)) return;
      out = !out;
      if (out) sleep(false);
      there();
      onAir.turn(out);
      hears();
      menu();
    }),
  );
  /* The page says when nobody is out anymore. The window goes with its page, and with it every look at windows, pointer and music */
  const sleep = on => {
    if (rest === on) return;
    rest = on;
    said = '';
    listen();
    there();
    if (rest) return shut();
    lastAll = lastScreens = 0;
    open();
    turn();
  };
  ipcMain.on(
    'rest',
    mine(() => !out && !panel && sleep(true)),
  );
  ipcMain.on(
    'solid',
    mine(on => {
      solid = on === true;
      const s = scale();
      last = Array.isArray(on)
        ? on.filter(b => b.length === 4 && b.every(Number.isFinite)).map(b => b.map(v => Math.round(v * s)))
        : solid;
      if (!dragged) touchable(last);
    }),
  );
  ipcMain.on(
    'riding',
    mine(l => {
      riding = Array.isArray(l) ? l.filter(Number.isFinite) : [];
    }),
  );
  /* The panel has a name to type in, so it takes the keyboard when it opens and when you click into it, and leaves it again
     as soon as you go on in another window */
  let keys = false; // could it have the keyboard?
  const typing = on => {
    if (process.env.PIXEL_MASCOTS_NO_KEYS) return; // for trying it out beside somebody who is typing or playing
    keys = on;
    overlay.setFocusable(on);
    overlay.setSkipTaskbar(true);
    if (on) overlay.focus();
    if (on) win.focus?.(hwnd);
  };
  ipcMain.on(
    'panel',
    mine(on => {
      if (panel === !!on) return;
      panel = !!on;
      if (!panel) despite = '';
      if (panel) sleep(false);
      if (!panel && sharing?.busy()) return; // Windows' share window has it, or is about to
      typing(panel);
      if (panel || process.env.PIXEL_MASCOTS_NO_KEYS) return;
      if (!win.back) overlay.blur();
      else if (!win.back(hwnd) && shown) {
        overlay.hide();
        overlay.showInactive();
        win.put(hwnd, shown);
        win.up?.(hwnd);
      }
    }),
  );
  ipcMain.on(
    'type',
    mine(() => panel && !overlay.isFocused() && typing(true)),
  );
  const set = change => {
    const { move } = own,
      spoke = tongue();
    own = cleanOwn({ ...own, ...change });
    store.write('app', own);
    if (own.move !== move) {
      again([]); // only known when it starts
      app.quit();
      return;
    }
    overlay?.setContentProtection(own.private);
    onAir.turn(out);
    hears();
    listen();
    shortcuts();
    said = '';
    if (tongue() !== spoke) {
      onAir.speaks();
      if (mac) keysOf();
      menu();
      tell();
    }
    send('own', about());
  };
  ipcMain.on(
    'own',
    mine(({ startup, app: program, off, over, ...change }) => {
      if (typeof startup === 'boolean') {
        if (win.startup) win.startup.set(startup);
        else app.setLoginItemSettings({ openAtLogin: startup });
      }
      if (typeof program !== 'string') set(change);
      else set(typeof over === 'boolean' ? chooseOver(own, program, over) : choose(own, program, !!off));
      menu();
    }),
  );
  ipcMain.on(
    'time',
    mine((what, value) => asked(what, value)),
  );
  ipcMain.on(
    'friends',
    mine((what, value) => {
      if (what === 'copy') clipboard.writeText(friends.state().code);
      else friends.say(what, value);
    }),
  );
  ipcMain.on(
    'stream',
    mine((what, value) => {
      if (what === 'set') set({ stream: { ...own.stream, ...value } });
      else if (what === 'find') onAir.find(value === 'lines');
      else if (what === 'try') {
        const heard = pretended(value);
        if (heard) onAir.hear({ heard });
      } else if (what === 'password') ears.password(value);
      else if (['sign', 'leave', 'forget'].includes(what)) ears[what]();
      else if (what === 'twitch' && ears.state.url) shell.openExternal(ears.state.url);
      else if (['save', 'looks', 'does'].includes(what)) onAir.hear({ [what]: value });
    }),
  );
  ipcMain.on(
    'tools',
    mine((key, when) => {
      tools.seen(key, when);
      spread();
    }),
  );
  ipcMain.handle('links', e => (e.sender === overlay?.webContents ? links() : []));
  ipcMain.handle('link', (e, x, on) => e.sender === overlay?.webContents && link(x, !!on));
  /* asked once a day by the page, unless you don't want to know */
  ipcMain.handle('newest', e =>
    e.sender === overlay?.webContents
      ? newest(
          (...a) => net.fetch(...a),
          mac
            ? `mac-${process.arch === 'arm64' || app.runningUnderARM64Translation ? 'arm64' : 'x64'}`
            : linux
              ? process.env.APPIMAGE
                ? 'appimage'
                : 'deb'
              : existsSync(path.join(path.dirname(process.execPath), 'Uninstall Pixel Mascots.exe'))
                ? 'setup'
                : 'folder',
        )
      : null,
  );
  /* who is in the gallery of the book. The same once a day, with the same switch */
  ipcMain.handle('gallery', e => (e.sender === overlay?.webContents ? gallery((...a) => net.fetch(...a)) : null));
  /* the programs that are open, and the ones you have chosen something for */
  const icons = new Map();
  ipcMain.handle('programs', async e => {
    if (e.sender !== overlay?.webContents) return [];
    const open = new Map();
    for (const w of cached) if (w.file && !open.has(w.app)) open.set(w.app, w.file);
    for (const [, file] of open)
      if (!icons.has(file))
        icons.set(
          file,
          await (win.iconOf ? win.iconOf(file) : app.getFileIcon(file, { size: 'normal' }).then(i => i.toDataURL())).catch(
            () => '',
          ),
        );
    return [
      ...[...open].map(([id, file]) => ({
        id,
        name: win.nameOf(file),
        icon: icons.get(file),
        off: staysOff(own, id),
        over: own.over.includes(id),
        open: true,
      })),
      ...[...new Set([...own.off, ...own.on, ...own.over, ...own.filled.map(x => x.id)])]
        .filter(id => !open.has(id))
        .map(id => ({
          id,
          name: own.filled.find(x => x.id === id)?.name || id.replace(/\.(exe|app)$/, ''),
          icon: '',
          off: staysOff(own, id),
          over: own.over.includes(id),
          open: false,
        })),
    ].sort((a, b) => a.name.localeCompare(b.name));
  });

  /* ---- the book, and what leaves it ---- */
  const answer = (what, fn, no = null) =>
    ipcMain.handle(what, (e, ...a) => (e.sender === overlay?.webContents && !done ? fn(...a) : no));
  answer('book', () => book.all());
  answer('film', id => book.film(id));
  answer('store', m => book.add(m), false);
  ipcMain.on(
    'book',
    mine((what, id, value) => {
      if (what === 'change') book.change(id, value || {});
      else if (what === 'remove') book.remove(id);
      else if (what === 'day') book.day(id, value || {});
    }),
  );
  /* A window of the system's own with a question. On Linux and on a Mac it would come up behind ours, which lies over every
     other, so ours goes away for as long as it is there */
  const question = async (open, o) => {
    if (!linux && !mac) return open(overlay, o);
    asks = true;
    place([]);
    if (mac) app.focus({ steal: true }); // it has no window of its own in front, so its question would stay behind
    try {
      return await open(o);
    } finally {
      asks = false; // the next look brings it back
    }
  };
  const dated = () => new Date().toLocaleDateString('en-GB').replaceAll('/', '-');
  /* the name of the file it was saved in, null when you changed your mind, false when it didn't work */
  const INTO = process.env.PIXEL_MASCOTS_INTO; // for tests: the folder everything is saved in, and nobody is asked anything
  const saveAs = async (bytes, name, kind, folder) => {
    const { filePath } = INTO
      ? { filePath: path.join(INTO, `${name}.${kind.id}`) }
      : await question(dialog.showSaveDialog, {
          defaultPath: path.join(app.getPath(folder), `${name}.${kind.id}`),
          filters: [{ name: kind.name, extensions: [kind.id] }],
        });
    if (!filePath) return null;
    try {
      writeFileSync(filePath, bytes);
      return path.basename(filePath);
    } catch (e) {
      console.error('pixel mascots:', e.message);
      return false;
    }
  };
  answer('save', (bytes, name) => {
    const id = kindOf(bytes);
    return id ? saveAs(bytes, fileName(name), { id, name: id.toUpperCase() }, 'pictures') : false;
  });
  /* A still picture is copied as a picture. A moving one would stand still like that, so it is copied as a file, the way a
     file manager does it. That file stays until the next one is copied, because it is only read when it is pasted */
  const COPIED = path.join(data, 'copied');
  const alone = (folder, bytes, name, id) => {
    const file = path.join(folder, `${fileName(name)}.${id}`);
    rmSync(folder, { recursive: true, force: true });
    mkdirSync(folder, { recursive: true });
    writeFileSync(file, bytes);
    return file;
  };
  answer('copy', async (bytes, name) => {
    const id = kindOf(bytes);
    if (!id) return false;
    try {
      let what = { 'image/png': new Blob([bytes], { type: 'image/png' }) };
      if (id !== 'png') {
        what = { 'text/uri-list': pathToFileURL(alone(COPIED, bytes, name, id)).href };
      }
      await clipboard.write([new ClipboardItem(what)]);
      return await clipboard.has(Object.keys(what)[0]);
    } catch (e) {
      console.error('pixel mascots:', e.message);
      return false;
    }
  });
  /* A card by airmail comes in: the picture you copied, or one you choose. Its bytes, null when you changed your mind, false when
     there is none */
  const CARD = 20e6; // bytes a picture of a card has at most
  const opened = async file => {
    const { size } = await stat(file);
    return size < CARD && /\.(png|jpe?g|webp)$/i.test(file) && new Uint8Array(await readFile(file));
  };
  answer('mail', async how => {
    try {
      if (how === 'open') {
        const { filePaths: [file] = [] } = await question(dialog.showOpenDialog, {
          defaultPath: app.getPath('downloads'),
          filters: [{ name: 'PNG, JPEG, WebP', extensions: ['png', 'jpg', 'jpeg', 'webp'] }],
          properties: ['openFile'],
        });
        return file ? await opened(file) : null;
      }
      for (const item of await clipboard.read()) {
        const type = ['image/png', 'image/jpeg', 'image/webp'].find(x => item.types.includes(x));
        if (type) {
          const blob = await item.getType(type);
          return blob.size < CARD && new Uint8Array(await blob.arrayBuffer());
        }
        if (item.types.includes('text/uri-list')) {
          const l = await item.getType('text/uri-list'),
            at = (typeof l === 'string' ? l : await l.text()).split(/\r?\n/).find(x => x.startsWith('file:'));
          if (at) return await opened(fileURLToPath(at));
        }
      }
      return false;
    } catch (e) {
      console.error('pixel mascots:', e.message);
      return false;
    }
  });
  /* A picture you drag out of the book. It lies ready as a file before you begin, because a drag can't wait for it. Where it
     goes makes its own copy. small: what you see under the pointer meanwhile */
  let given = null;
  answer('hold', (bytes, name, small) => {
    const id = kindOf(bytes);
    if (!id || dragged || kindOf(small) !== 'png') return false;
    try {
      given = {
        file: alone(path.join(data, 'dragged'), bytes, name, id),
        icon: nativeImage.createFromBuffer(Buffer.from(small)),
      };
      return true;
    } catch (e) {
      console.error('pixel mascots:', e.message);
      given = null;
      return false;
    }
  });
  answer('drag', async () => {
    if (!given || dragged) return false;
    dragged = true;
    try {
      touchable(false);
      overlay.webContents.startDrag(given); // comes back when it was let go
      while (win.down?.()) await new Promise(ok => setTimeout(ok, 50)); // on a Mac it comes back at once
      return true;
    } catch (e) {
      console.error('pixel mascots:', e.message);
      return false;
    } finally {
      dragged = false;
      if (overlay && !overlay.isDestroyed()) touchable(last);
    }
  });
  /* The share window of Windows, or the Mac's menu for it, over the picture: x and y are its middle on the page */
  answer('share', async (bytes, name, x, y) => {
    const id = kindOf(bytes);
    if (!sharing || !id || !shown || ![x, y].every(Number.isFinite)) return false;
    try {
      const file = alone(path.join(data, 'shared'), bytes, name, id);
      await sharing.share(
        file,
        fileName(name),
        shown.x0 + x * scale(),
        shown.y0 + y * scale(),
        () => {
          if (keys && !app.quitting && !overlay.isDestroyed() && !overlay.isFocused()) typing(false);
        },
        overlay,
      );
      return true;
    } catch (e) {
      console.error('pixel mascots:', e.message);
      return false;
    }
  });
  const backupKind = () => ({ id: 'mascots', name: says('backup') });
  answer('backup', () =>
    saveAs(backups.packed(store, book, app.getVersion(), Date.now()), `Pixel Mascots ${dated()}`, backupKind(), 'documents'),
  );
  /* once a week by itself, as soon as somebody lives here */
  const save = () => {
    if (!own.weekly || done || !everyWeek.due(Date.now()) || !Object.keys(store.read('save')?.pets || {}).length) return;
    try {
      everyWeek.keep(backups.packed(store, book, app.getVersion(), Date.now()), Date.now());
      send('own', about());
    } catch (e) {
      log.note(`no backup this week, ${e.code || e.name}`);
    }
  };
  setTimeout(save, INTO ? 3000 : 60_000);
  setInterval(save, 36e5);
  /* one of those from the list, or a file you choose */
  answer('restore', async name => {
    const kept = typeof name === 'string' ? everyWeek.at(name) : '';
    const { filePaths } = kept
      ? { filePaths: [kept] }
      : INTO
        ? { filePaths: [path.join(INTO, 'back.mascots')] }
        : await question(dialog.showOpenDialog, {
            defaultPath: app.getPath('documents'),
            filters: [{ name: backupKind().name, extensions: ['mascots'] }],
            properties: ['openFile'],
          });
    if (!filePaths[0]) return null;
    let x = null;
    try {
      x = backups.unpacked(readFileSync(filePaths[0]));
    } catch (e) {
      console.error('pixel mascots:', e.message);
    }
    if (!x) return false;
    const { response } = INTO
      ? { response: 0 }
      : await question(dialog.showMessageBox, {
          type: 'question',
          title: 'Pixel Mascots',
          message: says('restore', { day: dayIn(tongue(), x.at) }),
          detail: says('restoreMore'),
          buttons: [says('restoreYes'), says('cancel')],
          defaultId: 1,
          cancelId: 1,
        });
    if (response) return null;
    try {
      writeFileSync(path.join(data, 'before the backup.mascots'), backups.packed(store, book, app.getVersion(), Date.now()));
      done = true;
      backups.restore(x, store, book, Date.now());
    } catch (e) {
      done = false;
      console.error('pixel mascots:', e.message);
      return false;
    }
    if (!INTO) again([]);
    app.quit();
    return true;
  });

  /* ---- shortcuts ---- */
  /* Windows calls when one is pressed. The keyboard itself is never listened to */
  let taken = [];
  const DOES = {
    away: () => show(!out),
    keep: () => shown && send('snap'),
  };
  function shortcuts() {
    globalShortcut.unregisterAll();
    taken = [];
    for (const k of Object.keys(DOES)) {
      if (!own.keys[k] || !win.can.keys) continue;
      let ok = false;
      try {
        ok = globalShortcut.register(own.keys[k], DOES[k]);
      } catch {
        /* no such key here */
      }
      if (!ok) taken.push(k);
    }
  }

  /* ---- on a Mac ---- */
  /* Nobody sees this menu, but it is what makes copying, pasting and closing work in the panel */
  const keysOf = () =>
    Menu.setApplicationMenu(
      Menu.buildFromTemplate([
        { role: 'appMenu' },
        { role: 'editMenu' },
        { label: says('window'), submenu: [{ label: says('close'), accelerator: 'Cmd+W', click: () => send('panel', false) }] },
      ]),
    );
  /* Opened out of the downloads a Mac runs it from a place that is another one each time, and then it can't start by itself */
  async function settle() {
    if (!app.isPackaged || process.env.PIXEL_MASCOTS_DATA || own.stays || app.isInApplicationsFolder()) return;
    const { response } = await question(o => dialog.showMessageBox(o), {
      type: 'question',
      message: says('move'),
      detail: says('moveMore'),
      buttons: [says('moveYes'), says('moveNo')],
      defaultId: 0,
      cancelId: 1,
    });
    if (response) return set({ stays: true });
    try {
      app.moveToApplicationsFolder();
    } catch (e) {
      console.error('pixel mascots:', e.message);
    }
  }

  /* ---- the tray ---- */
  const show = on => {
    sleep(false);
    send('out', on);
  };
  const settings = tab => {
    sleep(false);
    /* You have clicked, so you are there. And the panel comes up where you are, even when a program has all of that screen */
    if (locked) lock(false)();
    if (ready && !shown) {
      const p = win.cursor?.();
      despite = (monitors.find(m => p && p.x >= m.x0 && p.x < m.x1 && p.y >= m.y0 && p.y < m.y1) || monitors[0])?.id || '';
      lastAll = 0;
      turn();
      setTimeout(() => panel || (despite = ''), 5000);
    }
    if (!ready) return send('panel', tab || true);
    setTimeout(() => send('panel', tab || true), 120);
  };
  function menu() {
    tray.setContextMenu(
      Menu.buildFromTemplate([
        { label: says('open'), click: () => settings() },
        { label: says('keep'), enabled: out, click: () => shown && send('snap') },
        { label: says('book'), click: () => settings('book') },
        { label: says('settings'), click: () => settings('settings') },
        { type: 'separator' },
        { label: says(out ? 'away' : 'back'), click: () => show(!out) },
        { label: says('home'), enabled: out, click: () => send('home') },
        ...(filler?.kept
          ? [
              {
                label: says('over', { name: filler.name.replaceAll('&', '&&') }),
                type: 'checkbox',
                checked: own.over.includes(filler.id),
                click: x => {
                  set(chooseOver(own, filler.id, x.checked));
                  menu();
                },
              },
            ]
          : []),
        { type: 'separator' },
        time.run
          ? { label: says(time.run.part === 'rest' ? 'stopRest' : 'stopFocus'), click: () => asked('stop') }
          : { label: says('focus', { n: time.focus.minutes }), enabled: out, click: () => asked('start') },
        { type: 'separator' },
        { label: says('quit'), click: () => app.quit() },
      ]),
    );
  }
  tray = new Tray(nativeImage.createFromPath(icon(linux ? 'tray.png' : mac ? 'trayTemplate.png' : 'tray.ico')));
  tell();
  tray.on('click', () => settings());
  menu();
  app.on('second-instance', () => settings());
  if (mac) {
    app.on('activate', () => settings()); // started once more, from the Finder or Spotlight
    keysOf();
    settle();
  }
  app.on('before-quit', () => {
    app.quitting = true;
    globalShortcut.unregisterAll();
    shakes.stop();
    friends.stop();
    onAir.stop();
    ears.stop();
    win.end?.();
  });
  app.on('window-all-closed', () => rest || Date.now() - fresh < 5000 || app.quit());
  shortcuts();
  open();
  onAir.turn(out);
  hears();
  listen();
  turn();
}
