/* What win.js is on Windows, for Linux. With an X server that is all there is, it knows everything (x11.js). Under Wayland our
   own window lives on the X server that comes with it, which knows nothing about the other windows: KDE tells us (kwin.js),
   and anywhere else the mascots keep to the bottom of the screen. */
import { app, nativeImage, screen } from 'electron';
import { idler, join, locks, players } from './bus.js';
import * as desktops from './apps.js';
import * as kwin from './kwin.js';
import * as quiet from './wayland.js';
import { connect } from './x11.js';

const wayland = !!process.env.WAYLAND_DISPLAY || process.env.XDG_SESSION_TYPE === 'wayland';
let x = null,
  line = null,
  kde = null,
  away = null;
/* windows: whether we know where they are. pointer: whether Gus can take it, shake: whether we can move a window,
   types: whether we can tell that you are typing, from the pointer and from when you last did something */
export const can = {
  windows: !wayland,
  over: !wayland, // there a program in full screen lies over every panel
  pointer: !wayland,
  shake: !wayland,
  private: false,
  keys: !wayland, // no program may hear of keys there while another one is in front
  linux: true,
  types: !wayland,
  boxes: wayland,
  blind: false,
};
/* boxes: under Wayland the pointer only finds something of ours when that was said before it got there, so the page always
   says where it has something to click on. blind: and nobody says where the pointer is, so they only know while it is on them */
let blind = false;

export async function begin() {
  x = await connect();
  line = await join().catch(() => null);
  if (wayland && line && (await line.here('org.kde.KWin'))) kde = await kwin.begin(line, x).catch(() => null);
  can.windows = !wayland || !!kde;
  can.blind = blind = wayland && !kde;
  if (!wayland) return;
  const told = kde && (await quiet.idler());
  can.types = !!told;
  away = told || (line && (await idler(line)));
}
export const end = () => Promise.race([kde?.end(), new Promise(ok => setTimeout(ok, 500))]);

export const handleOf = win => {
  const b = win.getNativeWindowHandle();
  return b.readUInt32LE();
};
export const screens = () => kde?.now().screens || x.screens();
export const windows = own => {
  if (kde) return kde.now().windows;
  const l = x.windows(own);
  /* the ones we see here may lie behind others we don't, but a game that fills a screen is still good to know */
  return blind
    ? l.filter(w => !w.maximised && x.screens().some(m => w.x0 <= m.x0 && w.y0 <= m.y0 && w.x1 >= m.x1 && w.y1 >= m.y1))
    : l;
};
export const rectOf = id => {
  if (!kde) return x.rectOf(id);
  const w = kde.now().windows.find(q => q.id === id);
  return w ? { x0: w.x0, y0: w.y0, x1: w.x1, y1: w.y1 } : null;
};
export const front = () => (kde ? kde.now().front : blind ? 0 : x.front());
export const cursor = () => {
  if (kde) return kde.pointer();
  if (!blind) x.look(); // the answer is there for the next time
  return blind ? null : x.pointer();
};
/* is a button of the mouse down? Under Wayland nobody says, and the page finds out by itself (boxes). See press.js */
export const pressed = () => {
  if (wayland) return false;
  x.look();
  return !!x.pointer()?.buttons;
};
export const fresh = () => x.look();
export const taken = () => x.taken();
export const point = (a, b) => x.point(a, b);
export const pointerBusy = () => x.busy();
/* Steam's games for Windows say what they are, and so does everything else that runs in Wine */
export const playing = () => {
  const id = front(),
    name = kde ? kde.now().windows.find(w => w.id === id)?.app : x.appOf(id);
  return /^steam_app_|\.exe$|^gamescope$/.test(name || '');
};
export const scaleOf = () => screen.getPrimaryDisplay().scaleFactor;
export const loose = id => (can.shake ? x.loose(id) : null);
export const nudge = (id, a, b) => x.nudge(id, a, b);
let last = '',
  looked = 0;
export function put(id, r) {
  const now = `${id} ${r.x0} ${r.y0} ${r.x1} ${r.y1}`,
    t = Date.now();
  if (last === now && t - looked < 500) return false; // the desktop may have put it somewhere else meanwhile
  last = now;
  looked = t;
  x.put(id, r);
  return true;
}
/* Under Wayland it is a panel to the desktop and keeps its place among those by itself. Otherwise the desktop has nothing to
   do with it, and it would stay below a window that is put on top */
export const managed = wayland;
export const above = id => !wayland && x.above(id);
export const modest = id => {
  solid(id, false);
  if (managed) x.takes(id, false);
};
/* what the pointer finds of our window: all of it, nothing, or some places [x, y, w, h] */
export const solid = (id, on) => x.solid(id, on === true ? [[0, 0, 32767, 32767]] : on || []);
/* the panel takes the keyboard when it opens, and whoever had it gets it back */
let had = 0;
export const focus = id => {
  had = (blind ? x.front() : front()) || had;
  if (had === id) had = 0;
  if (managed) x.takes(id, true);
  x.focus(id);
};
/* false: nobody can say who had it. Then our window goes for a moment, and the desktop finds out by itself */
export const back = id => {
  const to = had;
  had = 0;
  if (managed) x.takes(id, false);
  if (blind && !x.appOf(to)) {
    last = '';
    return false;
  }
  if (kde && to) kde.raise(to);
  else x.raise(to, id);
  return true;
};

export const nameOf = file => desktops.nameOf(file);
export async function iconOf(file) {
  const i = await x.icon(file.toLowerCase());
  return i ? nativeImage.createFromBitmap(i.data, { width: i.w, height: i.h }).resize({ width: 32 }).toDataURL() : '';
}
export const idle = () => away?.();
export const watch = tell => line && locks(line, tell);
export const music = tell => line && players(line, tell);
export const startup = {
  get: () => desktops.starts(),
  set: on => desktops.start(on, process.env.APPIMAGE || app.getPath('exe')),
};
