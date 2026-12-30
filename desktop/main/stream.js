/* The window for streams: some of them in a window of their own, for OBS and programs like it. It is an ordinary window with a
   name, because OBS lists no others, and what is around it (the bar with its name, the edges you pull) is a second window that
   lies over it and is never in the stream. Its page is ../page/stream.html, that of the frame ../page/frame.html */
import { BrowserWindow, ipcMain, screen } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { boundsOf, cleanStream, frameOf, gripsAt, pulled } from './streams.js';

const here = path.dirname(fileURLToPath(import.meta.url)),
  STAYS = 1200, // ms that the frame stays after the pointer has left
  SHOWN = 12000; // and when it has just opened, or was asked for
export const TITLE = 'Pixel Mascots for your stream';
/* own() the settings, keep(change) writes some of ours, tell(kind, value) to the page over the desktop, kept() what is saved,
   icon: its picture on the taskbar, hush: never takes the keyboard */
export function createStream({ own, tongue, keep, tell, kept, icon, hush = false }) {
  let view = null, // what is in the stream
    frame = null, // and what is around it
    ready = false,
    framed = false,
    up = false, // it should be there
    draws = false, // you are drawing lines
    until = 0, // so long the frame is there without a pointer
    near = [false, false], // the pointer is in the one, or on the other
    pull = null,
    solid = null,
    timer = 0;
  const now = () => own().stream,
    alive = w => !!w && !w.isDestroyed(),
    bounds = () =>
      boundsOf(
        now(),
        [screen.getPrimaryDisplay(), ...screen.getAllDisplays()].map(d => d.workArea),
      ),
    say = (kind, value) => ready && alive(view) && view.webContents.send(kind, value),
    word = (kind, value) => framed && alive(frame) && frame.webContents.send(kind, value);

  function make(page, more) {
    const w = new BrowserWindow({
      show: false,
      frame: false,
      transparent: true,
      hasShadow: false,
      thickFrame: false,
      roundedCorners: false,
      resizable: false, // the frame does that
      maximizable: false,
      fullscreenable: false,
      icon,
      ...more,
      webPreferences: {
        preload: path.join(here, 'stream.cjs'),
        sandbox: true,
        contextIsolation: true,
        spellcheck: false,
        backgroundThrottling: false, // a game in front of it doesn't stop it
      },
    });
    const { webContents: c } = w;
    c.setWindowOpenHandler(() => ({ action: 'deny' }));
    c.on('will-navigate', e => e.preventDefault());
    c.on('page-title-updated', e => e.preventDefault());
    if (process.env.PIXEL_MASCOTS_LOG) c.on('console-message', e => console.log(`${page}:`, e.message));
    w.loadFile(path.join(here, `../page/${page}.html`));
    return w;
  }
  function open() {
    const b = bounds();
    /* minimised it would stand still in the stream */
    view = make('stream', { ...b, title: TITLE, minimizable: false });
    view.webContents.on('render-process-gone', () => {
      ready = false;
      setTimeout(() => alive(view) && view.webContents.reload(), 1000);
    });
    view.on('close', () => up && keep({ on: false })); // by the taskbar, or Alt and F4
    /* a tool window: OBS leaves those out, and so does the taskbar */
    frame = make('frame', { ...frameOf(b, area(b)).outer, title: 'Frame', parent: view, type: 'toolbar', skipTaskbar: true });
    frame.on('close', e => alive(view) && up && e.preventDefault());
    frame.webContents.on('render-process-gone', () => {
      framed = false;
      setTimeout(() => alive(frame) && frame.webContents.reload(), 1000);
    });
    solid = null;
    clicks();
    touch(false);
    view.once('ready-to-show', () => alive(view) && clear(view));
  }
  function shut() {
    ready = framed = draws = false;
    pull = null;
    near = [false, false];
    clearTimeout(timer);
    timer = 0;
    const l = [frame, view];
    frame = view = null;
    for (const w of l) if (alive(w)) w.destroy();
  }
  const area = b => screen.getDisplayMatching(b).workArea;
  /* as large as the stream it would be in the way of everything behind it, so clicks go through */
  const clicks = () => alive(view) && view.setIgnoreMouseEvents(now().shape === 'whole');
  const touch = on => {
    if (solid === on || !alive(frame)) return;
    solid = on;
    frame.setIgnoreMouseEvents(!on);
  };
  /* shows it. Windows paints the see-through part of it white until its size has changed once */
  function clear(w) {
    w.showInactive();
    const b = w.getBounds();
    w.setBounds({ ...b, height: b.height + 1 });
    w.setBounds(b);
  }
  function put(b) {
    if (!alive(view)) return;
    const f = frameOf(b, area(b));
    view.setBounds(b);
    frame.setBounds(f.outer);
    word('at', { ...f, size: [b.width, b.height] });
  }
  const show = ms => {
    until = Math.max(until, Date.now() + ms);
    timer ||= setTimeout(look, 0);
  };
  /* while the frame is there: is the pointer on it, and may it go? */
  function look() {
    timer = 0;
    if (!alive(frame) || !framed) return;
    if (!frame.isVisible()) {
      put(bounds());
      clear(frame);
    }
    const p = screen.getCursorScreenPoint(),
      f = frameOf(view.getBounds(), area(view.getBounds()));
    if (pull) {
      const b = pulled(pull.was, pull.grip, [p.x - pull.x, p.y - pull.y]);
      if (Object.keys(b).some(k => b[k] !== pull.is[k])) put((pull.is = b));
    }
    const on = !!pull || gripsAt(f, p.x - f.outer.x, p.y - f.outer.y, draws);
    touch(on);
    if (near.some(Boolean) || draws || pull) until = Math.max(until, Date.now() + STAYS);
    if (Date.now() > until) {
      frame.hide();
      touch(false);
      return;
    }
    timer = setTimeout(look, pull ? 12 : 40);
  }
  const drawing = on => {
    draws = !!on && now().shape === 'whole';
    say('draws', draws);
    word('draws', draws);
    if (draws) show(STAYS);
    if (draws && !hush) frame.focus();
  };
  const stand = () => ({ stream: now(), size: view.getContentSize(), tongue: tongue() });

  const from = w => e => alive(w()) && e.sender === w().webContents,
    inView = from(() => view),
    inFrame = from(() => frame);
  ipcMain.handle('stream:begin', e =>
    inView(e)
      ? { ...kept(), ...stand() }
      : inFrame(e)
        ? { ...stand(), at: frameOf(view.getBounds(), area(view.getBounds())) }
        : null,
  );
  ipcMain.on('stream:say', (e, what, value) => {
    if (inView(e)) {
      if (what === 'ready') {
        ready = true;
        tell('stream', { ready: true });
      } else if (what === 'near') {
        near[0] = !!value;
        if (value) show(STAYS);
      } else if (what === 'save') tell('stream', { save: value });
      else if (what === 'menu') tell('panel', { pet: String(value?.pet), tab: value?.tab });
    } else if (inFrame(e)) {
      if (what === 'ready') {
        framed = true;
        show(SHOWN);
        if (draws) drawing(true);
      } else if (what === 'near') near[1] = !!value;
      else if (what === 'pull' && /^(move|[ns]?[ew]?)$/.test(value) && value) {
        const p = screen.getCursorScreenPoint(),
          was = view.getBounds();
        pull = { grip: value, x: p.x, y: p.y, was, is: was };
        show(STAYS);
      } else if (what === 'let' && pull) {
        const { x, y, width, height } = pull.is;
        pull = null;
        keep({ at: [x, y], sizes: { ...now().sizes, [now().shape]: [width, height] } });
      } else if (what === 'lines') keep({ lines: value });
      else if (what === 'draws') drawing(value);
      else if (what === 'close') keep({ on: false });
    }
  });
  return {
    /* so that nobody stands on it, and nothing takes it for a program that fills the screen */
    get windows() {
      return [view, frame].filter(alive);
    },
    /* the settings changed, or they were sent away or called back */
    turn(on) {
      up = on && now().on && now().who.length > 0;
      if (!up) return shut();
      if (!alive(view)) return open();
      const b = bounds(),
        is = view.getBounds();
      if (!pull && Object.keys(b).some(k => b[k] !== is[k])) put(b);
      if (draws && now().shape !== 'whole') drawing(false);
      clicks();
      const x = stand();
      say('stream', x);
      word('stream', x);
    },
    /* another language: both begin again in it */
    speaks() {
      ready = framed = false;
      for (const w of [view, frame]) if (alive(w)) w.webContents.reload();
    },
    /* what is new in the page over the desktop: { settings }, { save }, { looks } or { does } */
    hear: x => say('hear', x),
    /* you asked for it in the settings: here it is, and with `lines` you can draw at once */
    find(lines) {
      if (!alive(view)) return;
      view.showInactive();
      view.moveTop();
      show(SHOWN);
      if (lines) drawing(true);
    },
    stop() {
      up = false;
      shut();
    },
  };
}
export { cleanStream };
