/* What win.js is on Windows, for the Mac: where the windows, the screens, the Dock and the pointer are, and which programs the
   windows belong to. None of it needs a permission there, and titles, which do, are never asked for. Everything is in points,
   which is what a Mac counts its desktop in, however fine its screens are. What it all means is worked out in mac-desk.js. */
import { app, screen } from 'electron';
import koffi from 'koffi';
import path from 'node:path';
import { deskOf, screensOf } from './mac-desk.js';
import { heard } from './plays.js';

/* No shaking of windows: a Mac asks for the right to control the whole computer for that, which is too much for a joke.
   And hiding from recordings isn't something it still does for a program */
export const can = { windows: true, over: true, pointer: true, shake: false, private: false, keys: true, types: true, mac: true },
  begin = () => app.setActivationPolicy('accessory'); // no icon in the Dock, when it is started from its source

const load = (name, where = '') => koffi.load(`/System/Library/${where}Frameworks/${name}.framework/${name}`),
  /* What Apple has, but promises nobody. Without it they do with less */
  maybe = fn => {
    try {
      return fn();
    } catch {
      return null;
    }
  };
const graphics = load('CoreGraphics'),
  things = load('CoreFoundation'),
  audio = load('CoreAudio'),
  colour = load('ColorSync'),
  objc = koffi.load('/usr/lib/libobjc.A.dylib'),
  system = koffi.load('/usr/lib/libSystem.B.dylib'),
  sky = maybe(() => load('SkyLight', 'Private')),
  services = maybe(() =>
    koffi.load('/System/Library/Frameworks/ApplicationServices.framework/Frameworks/HIServices.framework/Versions/A/HIServices'),
  );
koffi.struct('CGPoint', { x: 'double', y: 'double' });
koffi.struct('CGRect', { x: 'double', y: 'double', w: 'double', h: 'double' });
koffi.struct('AudioAddress', { selector: 'uint32_t', scope: 'uint32_t', element: 'uint32_t' });

/* pointers are plain numbers here: nothing of them is ever looked into */
const listWindows = graphics.func('intptr_t CGWindowListCopyWindowInfo(uint32_t which, uint32_t window)'),
  rectFrom = graphics.func('bool CGRectMakeWithDictionaryRepresentation(intptr_t dict, _Out_ CGRect *rect)'),
  warp = graphics.func('int32_t CGWarpMouseCursorPosition(CGPoint to)'),
  associate = graphics.func('int32_t CGAssociateMouseAndMouseCursorPosition(uint32_t on)'),
  pressed = graphics.func('bool CGEventSourceButtonState(int32_t source, uint32_t button)'),
  presses = graphics.func('uint32_t CGEventSourceCounterForEventType(int32_t source, uint32_t type)'),
  uuidOf = colour.func('intptr_t CGDisplayCreateUUIDFromDisplayID(uint32_t display)'),
  uuidText = things.func('intptr_t CFUUIDCreateString(intptr_t none, intptr_t uuid)'),
  count = things.func('long CFArrayGetCount(intptr_t list)'),
  at = things.func('intptr_t CFArrayGetValueAtIndex(intptr_t list, long i)'),
  value = things.func('intptr_t CFDictionaryGetValue(intptr_t dict, intptr_t key)'),
  number = things.func('bool CFNumberGetValue(intptr_t number, long type, _Out_ double *to)'),
  makeText = things.func('intptr_t CFStringCreateWithCString(intptr_t none, const char *text, uint32_t encoding)'),
  readText = things.func('bool CFStringGetCString(intptr_t text, _Out_ uint8_t *to, long most, uint32_t encoding)'),
  makeNumber = things.func('intptr_t CFNumberCreate(intptr_t none, long type, _In_ int64_t *value)'),
  makeList = things.func('intptr_t CFArrayCreate(intptr_t none, _In_ intptr_t *values, long n, intptr_t calls)'),
  release = things.func('void CFRelease(intptr_t thing)'),
  fileOf = system.func('int proc_pidpath(int pid, _Out_ uint8_t *to, uint32_t most)'),
  classOf = objc.func('intptr_t objc_getClass(const char *name)'),
  selector = objc.func('intptr_t sel_registerName(const char *name)'),
  begins = objc.func('intptr_t objc_autoreleasePoolPush()'),
  ends = objc.func('void objc_autoreleasePoolPop(intptr_t pool)'),
  say = objc.func('objc_msgSend', 'intptr_t', ['intptr_t', 'intptr_t']),
  sayWith = objc.func('objc_msgSend', 'intptr_t', ['intptr_t', 'intptr_t', 'intptr_t']),
  sayYes = objc.func('objc_msgSend', 'intptr_t', ['intptr_t', 'intptr_t', 'bool']),
  sayInt = objc.func('objc_msgSend', 'int32_t', ['intptr_t', 'intptr_t']),
  audioSize = audio.func(
    'int32_t AudioObjectGetPropertyDataSize(uint32_t object, _In_ AudioAddress *what, uint32_t n, intptr_t more, _Out_ uint32_t *size)',
  ),
  audioData = audio.func(
    'int32_t AudioObjectGetPropertyData(uint32_t object, _In_ AudioAddress *what, uint32_t n, intptr_t more, _Inout_ uint32_t *size, _Out_ uint8_t *data)',
  );

const UTF8 = 0x08000100,
  DOUBLE = 13,
  INT64 = 4,
  SEEN = 1 | 16, // on the screen now, without the desktop itself
  THIS = 8, // one window by its number
  FULL = 4; // a space that a program in full screen has to itself
const once = make => {
  const known = new Map();
  return k => known.get(k) ?? (known.set(k, make(k)), known.get(k));
};
const key = once(k => makeText(0, k, UTF8)),
  sel = once(k => selector(k));
const num = (dict, k) => {
    const v = value(dict, key(k)),
      out = [0];
    return v && number(v, DOUBLE, out) ? out[0] : 0;
  },
  text = v => {
    const b = Buffer.alloc(2048);
    return v && readText(v, b, b.length, UTF8) ? b.toString('utf8', 0, b.indexOf(0)) : '';
  },
  /* for a while objects live in a pool of ours, so nothing of what we ask piles up */
  pooled = fn => {
    const pool = begins();
    try {
      return fn();
    } finally {
      ends(pool);
    }
  };

/* ---- windows and programs ---- */
/* "/Applications/Safari.app", or the file itself for what is no app. Numbers of programs are given out again, so it is only
   remembered while it has a window */
let programs = new Map();
const programOf = pid => {
  const b = Buffer.alloc(4096),
    n = fileOf(pid, b, b.length),
    all = b.toString('utf8', 0, Math.max(0, n)),
    i = all.indexOf('.app/');
  return i < 0 ? all : all.slice(0, i + 4);
};
function ask(which, window = 0) {
  const l = listWindows(which, window),
    out = [];
  if (!l) return out;
  for (let i = 0, n = count(l); i < n; i++) {
    const d = at(l, i),
      r = {};
    if (!rectFrom(value(d, key('kCGWindowBounds')), r)) continue;
    out.push({
      id: num(d, 'kCGWindowNumber'),
      pid: num(d, 'kCGWindowOwnerPID'),
      layer: num(d, 'kCGWindowLayer'),
      alpha: num(d, 'kCGWindowAlpha'),
      x0: r.x,
      y0: r.y,
      x1: r.x + r.w,
      y1: r.y + r.h,
    });
  }
  release(l);
  return out;
}
const inFront = () =>
  pooled(() => {
    const one = say(say(classOf('NSWorkspace'), sel('sharedWorkspace')), sel('frontmostApplication'));
    return one ? sayInt(one, sel('processIdentifier')) : 0;
  });
let seen = { windows: [], menu: false };
export function windows(own) {
  const all = ask(SEEN),
    was = programs;
  programs = new Map();
  for (const { pid } of all) if (!programs.has(pid)) programs.set(pid, was.get(pid) ?? programOf(pid));
  seen = deskOf(all, { own, me: process.pid, screens: shown, fileOf: pid => programs.get(pid) });
  return seen.windows;
}
export function rectOf(id) {
  const w = seen.windows.find(v => v.id === id && v.fills) || ask(THIS, id)[0];
  if (!w) return null;
  const { x0, y0, x1, y1 } = w;
  return { x0, y0, x1, y1 };
}
/* the uppermost window of the program you are in. 0 when it has none, the Finder for example */
export const front = () => {
  const pid = inFront();
  return seen.windows.find(w => w.pid === pid)?.id || 0;
};
export const nameOf = file => path.basename(file).replace(/\.app$/, '');

/* ---- screens and the Dock ---- */
const line = sky && maybe(() => sky.func('int SLSMainConnectionID()')()),
  spacesOf = line && maybe(() => sky.func('intptr_t SLSCopyManagedDisplaySpaces(int line)')),
  dockAt = services && maybe(() => services.func('void CoreDockGetRect(_Out_ CGRect *rect)'));
const uuid = once(id => {
  const u = uuidOf(id),
    s = u && uuidText(0, u),
    out = text(s);
  for (const x of [s, u]) if (x) release(x);
  return out;
});
/* the screens on which a program is in full screen right now */
function filled() {
  const l = spacesOf ? spacesOf(line) : 0,
    out = new Set();
  if (!l) return out;
  for (let i = 0; i < count(l); i++) {
    const d = at(l, i),
      now = value(d, key('Current Space'));
    if (now && num(now, 'type') === FULL) out.add(text(value(d, key('Display Identifier'))));
  }
  release(l);
  return out;
}
let shown = [];
export function screens() {
  const dock = {},
    full = filled(),
    main = screen.getPrimaryDisplay().id;
  dockAt?.(dock);
  shown = screensOf(
    screen.getAllDisplays().map(d => ({
      bounds: d.bounds,
      work: d.workArea,
      main: d.id === main,
      /* "Main" stands for all of them when they share their spaces */
      full: full.has(uuid(d.id)) || full.has('Main'),
    })),
    dock,
  );
  return shown;
}
/* the Dock grows and shrinks with what is in it, and a program goes to full screen at any time */
export const often = 250;

/* ---- the pointer ---- */
export const cursor = () => screen.getCursorScreenPoint();
/* Moved like this the pointer holds still for a moment whatever the mouse does, unless it is said that the two belong together */
export const point = (x, y) => {
  const ok = !warp({ x: Math.round(x), y: Math.round(y) });
  associate(1);
  return ok;
};
export const pointerBusy = () => (pressed(0, 0) || pressed(0, 1) ? 'held' : seen.menu ? 'menu' : '');
export const down = () => pressed(0, 0);
/* Was a button of the mouse pressed since this was asked last (left, right, any other)? See press.js */
let counted = 0;
const pressedSince = () => {
  const n = presses(0, 1) + presses(0, 3) + presses(0, 25),
    yes = n !== counted;
  counted = n;
  return yes;
};
export { pressedSince as pressed };

/* Games say what they are in the list of facts every app carries, that is how a Mac knows them too. Steam's often don't */
const isGame = once(file => {
  if (/\/steamapps\/common\//i.test(file)) return true;
  if (!file.endsWith('.app')) return false;
  return pooled(() => {
    const one = sayWith(classOf('NSBundle'), sel('bundleWithPath:'), key(file)),
      kind = one && sayWith(one, sel('objectForInfoDictionaryKey:'), key('LSApplicationCategoryType'));
    return /games?$/.test(text(kind));
  });
});
export const playing = () => {
  const pid = inFront(),
    file = programs.get(pid) ?? programOf(pid);
  return !!file && isGame(file);
};

/* ---- our own windows ---- */
const windowsOf = new Map(); // their numbers: the windows. The one for streams has a number too
export const handleOf = win => {
  const id = Number(win.getMediaSourceId().split(':')[1]);
  if (!windowsOf.has(id)) win.once('closed', () => windowsOf.delete(id));
  windowsOf.set(id, win);
  return id;
};
/* points are points: nothing to work out */
export const unit = () => 1,
  scaleOf = () => 1;
/* In front of the Dock and behind the menu bar and its menus. On every desktop, but a program in full screen has its screen
   to itself */
export const modest = id => {
  const win = windowsOf.get(id),
    /* A click on a mascot leaves your program the one in front. A panel is made for that, but AppKit forgets it as soon as
       something about the window changes, unless it is told like this */
    panel = say(Number(win.getNativeWindowHandle().readBigInt64LE()), sel('window')),
    only = sel('_setPreventsActivation:');
  if (panel && sayWith(panel, sel('respondsToSelector:'), only) & 1) sayYes(panel, only, true);
  win.setAlwaysOnTop(true, 'main-menu', -1);
  win.setVisibleOnAllWorkspaces(true, { skipTransformProcessType: true });
};
export const above = () => false;
export function put(id, { x0, y0, x1, y1 }) {
  const win = windowsOf.get(id),
    b = win.getBounds();
  if (b.x === x0 && b.y === y0 && b.x + b.width === x1 && b.y + b.height === y1) return false;
  win.setBounds({ x: Math.round(x0), y: Math.round(y0), width: Math.round(x1 - x0), height: Math.round(y1 - y0) });
  return true;
}
/* A window belongs to a desktop, and every screen has desktops of its own: only the part on one screen would be seen. So
   ours gets a desktop for itself that lies over all screens. Said again each time it comes up */
let ours = 0;
const listOf = v => {
  const n = makeNumber(0, INT64, [v]),
    l = makeList(0, [n], 1, 0);
  return { l, done: () => (release(l), release(n)) };
};
const floats =
  line &&
  maybe(() => {
    const create = sky.func('int64_t SLSSpaceCreate(int line, int one, int zero)'),
      level = sky.func('int SLSSpaceSetAbsoluteLevel(int line, int64_t space, int level)'),
      show = sky.func('int SLSShowSpaces(int line, intptr_t list)'),
      add = sky.func('int SLSSpaceAddWindowsAndRemoveFromSpaces(int line, int64_t space, intptr_t list, int which)');
    return id => {
      if (!ours) {
        ours = create(line, 1, 0);
        level(line, ours, 0); // as high as the desktops themselves: the menu bar stays in front
        const s = listOf(ours);
        show(line, s.l);
        s.done();
      }
      const w = listOf(id);
      add(line, ours, w.l, 7);
      w.done();
    };
  });
export const up = id => floats?.(id);
/* The panel takes the keyboard without its app coming to the front, so whoever had it only gets it back when our window goes
   for a moment. main.js does that when this says no */
export const back = () => false;

/* ---- what plays ---- */
/* Every program that makes a sound is known to the system by its name, since macOS 14.2. Whether it does is all we ask */
const four = s => Buffer.from(s, 'latin1').readUInt32BE(),
  about = (object, what, size) => {
    const b = Buffer.alloc(size),
      n = [size];
    return audioData(object, { selector: four(what), scope: four('glob'), element: 0 }, 0, 0, n, b) ? null : b.subarray(0, n[0]);
  };
function sounding() {
  const n = [0];
  if (audioSize(1, { selector: four('prs#'), scope: four('glob'), element: 0 }, 0, 0, n) || !n[0]) return [];
  const l = about(1, 'prs#', n[0]) || Buffer.alloc(0),
    out = [];
  for (let i = 0; i + 4 <= l.length; i += 4) {
    const one = l.readUInt32LE(i);
    if (!about(one, 'piro', 4)?.readUInt32LE()) continue;
    const s = about(one, 'pbid', 8);
    if (s?.length !== 8) continue;
    const at = s.readBigInt64LE();
    if (!at) continue;
    out.push(text(at));
    release(at);
  }
  return out;
}
let ear = null,
  tell = () => {};
export const music = fn => (tell = fn);
export function hear(on) {
  if (!!ear === on) return;
  clearInterval(ear);
  ear = null;
  if (!on) return tell(false);
  let last = false;
  const look = () => {
    const is = heard(maybe(sounding) || []);
    if (is !== last) tell((last = is));
  };
  ear = setInterval(look, 1500);
  look();
}
