/* What an X server knows about windows and screens: the same questions win.js asks Windows. It is asked in the background and
   by its own events, and the last answers are kept here, so nobody has to wait for one. Titles and contents are never asked
   for and no key is listened to. In real screen pixels. */
import { createRequire } from 'node:module';
import { listOf, workOf } from './work.js';

const x11 = createRequire(import.meta.url)('x11'),
  { StructureNotify, SubstructureNotify, PropertyChange } = x11.eventMask;
const NAMES = [
  '_NET_CLIENT_LIST_STACKING',
  '_NET_ACTIVE_WINDOW',
  '_NET_CURRENT_DESKTOP',
  '_NET_WM_DESKTOP',
  '_NET_WM_STATE',
  '_NET_WM_STATE_HIDDEN',
  '_NET_WM_STATE_FULLSCREEN',
  '_NET_WM_STATE_MAXIMIZED_VERT',
  '_NET_WM_STATE_MAXIMIZED_HORZ',
  '_NET_WM_STATE_ABOVE',
  '_NET_WM_STATE_SKIP_TASKBAR',
  '_NET_WM_WINDOW_TYPE',
  '_NET_WM_WINDOW_TYPE_NORMAL',
  '_NET_WM_WINDOW_TYPE_DIALOG',
  '_NET_WM_WINDOW_TYPE_UTILITY',
  '_NET_WM_WINDOW_TYPE_DOCK',
  '_NET_WM_WINDOW_TYPE_MENU',
  '_NET_WM_WINDOW_TYPE_POPUP_MENU',
  '_NET_WM_WINDOW_TYPE_DROPDOWN_MENU',
  '_NET_WM_WINDOW_TYPE_COMBO',
  '_NET_WM_STRUT_PARTIAL',
  '_NET_WM_STRUT',
  '_NET_WM_ICON',
  '_NET_FRAME_EXTENTS',
  '_GTK_FRAME_EXTENTS',
  '_NET_MOVERESIZE_WINDOW',
  '_NET_WM_PING',
  'WM_PROTOCOLS',
  'WM_DELETE_WINDOW',
];
const EVERYWHERE = 0xffffffff,
  POINTER_ROOT = 1, // the keyboard follows the pointer
  FOUND = 2; // of a window's shapes, the one for the pointer

export async function connect() {
  const display = await new Promise((ok, no) => x11.createClient((e, d) => (e ? no(e) : ok(d)))),
    X = display.client,
    { root } = display.screen[0];
  /* a window may be gone before the question about it arrives, and then there is no answer */
  X.on('error', () => {});
  const ask = (what, ...a) => new Promise(ok => X[what](...a, (e, x) => ok(e ? null : x))),
    ext = name => new Promise(ok => X.require(name, (e, x) => ok(e ? null : x))),
    of = (o, what, ...a) => new Promise(ok => o[what](...a, (e, x) => ok(e ? null : x)));
  const atoms = Object.fromEntries(await Promise.all(NAMES.map(async n => [n, await ask('InternAtom', false, n)]))),
    [shape, fixes, randr] = await Promise.all(['shape', 'fixes', 'randr'].map(ext));
  if (fixes) await of(fixes, 'QueryVersion', 5, 0);
  if (randr) await of(randr, 'QueryVersion', 1, 2);

  const get = async (id, name, most = 1024) => listOf(await ask('GetProperty', 0, id, atoms[name] || name, 0, 0, most));
  const holes = new Map(); // our own windows, and what puts their shape for the pointer right again
  const known = new Map(); // every window of a program: { id, app, x0, y0, x1, y1, desk, type, ... }
  let order = [],
    front = 0,
    current = 0,
    docks = new Map(), // panels: the strip they keep free
    monitors = [],
    pointer = null,
    size = { w: display.screen[0].pixel_width, h: display.screen[0].pixel_height },
    moved = 0, // how often it was moved from here
    hidden = false;
  const menus = new Set();

  /* where it seems to end: with the frame the desktop puts around it, without the shadow a program draws itself */
  async function where(w) {
    const [g, at] = await Promise.all([ask('GetGeometry', w.id), ask('TranslateCoordinates', w.id, root, 0, 0)]);
    if (!g || !at) return;
    const [l, r, t, b] = w.frame,
      [sl, sr, st, sb] = w.shadow;
    Object.assign(w, {
      x0: at.destX - l + sl,
      y0: at.destY - t + st,
      x1: at.destX + g.width + r - sr,
      y1: at.destY + g.height + b - sb,
    });
  }
  const four = l => (l.length >= 4 ? l.slice(0, 4) : [0, 0, 0, 0]);
  async function about(w) {
    const [state, desk, frame, shadow] = await Promise.all(
      ['_NET_WM_STATE', '_NET_WM_DESKTOP', '_NET_FRAME_EXTENTS', '_GTK_FRAME_EXTENTS'].map(n => get(w.id, n)),
    );
    const is = n => state.includes(atoms[`_NET_WM_STATE_${n}`]);
    Object.assign(w, {
      desk: desk[0] ?? EVERYWHERE,
      frame: four(frame),
      shadow: four(shadow),
      hidden: is('HIDDEN'),
      full: is('FULLSCREEN'),
      maximised: is('MAXIMIZED_VERT') && is('MAXIMIZED_HORZ') && !is('FULLSCREEN'),
      above: is('ABOVE') && is('SKIP_TASKBAR'),
    });
    await where(w);
  }
  async function meet(id) {
    const w = { id, frame: [0, 0, 0, 0], shadow: [0, 0, 0, 0] };
    known.set(id, w);
    X.ChangeWindowAttributes(id, { eventMask: StructureNotify | PropertyChange });
    const [name, type] = await Promise.all([get(id, X.atoms.WM_CLASS), get(id, '_NET_WM_WINDOW_TYPE')]);
    const [instance = '', klass = ''] = Buffer.from(name).toString('latin1').split('\0'),
      kinds = ['NORMAL', 'DIALOG', 'UTILITY'].map(k => atoms[`_NET_WM_WINDOW_TYPE_${k}`]);
    w.file = klass || instance;
    w.app = w.file.toLowerCase();
    w.stands = !type.length || kinds.includes(type[0]);
    if (type.includes(atoms._NET_WM_WINDOW_TYPE_DOCK)) await strip(id);
    await about(w);
    w.met = true;
  }
  async function strip(id) {
    let l = await get(id, '_NET_WM_STRUT_PARTIAL');
    if (l.length < 12) {
      l = four(await get(id, '_NET_WM_STRUT'));
      l = [...l, 0, 1e6, 0, 1e6, 0, 1e6, 0, 1e6];
    }
    docks.set(id, l);
  }
  async function list() {
    const l = await get(root, '_NET_CLIENT_LIST_STACKING', 4096);
    await Promise.all(l.filter(id => !known.has(id)).map(meet));
    order = l;
    for (const id of known.keys())
      if (!l.includes(id)) {
        known.delete(id);
        docks.delete(id);
      }
  }
  async function screens() {
    const g = await ask('GetGeometry', root),
      found = [];
    if (g) size = { w: g.width, h: g.height };
    const r = randr && (await of(randr, 'GetScreenResourcesCurrent', root)),
      first = r && (await of(randr, 'GetOutputPrimary', root));
    for (const crtc of r?.crtcs || []) {
      const c = await of(randr, 'GetCrtcInfo', crtc, r.configTimestamp || 0);
      if (!c?.width || !c.output.length) continue;
      const m = { x0: c.x, y0: c.y, x1: c.x + c.width, y1: c.y + c.height, main: c.output.includes(first?.output ?? first) };
      /* two that show the same */
      if (!found.some(f => f.x0 === m.x0 && f.y0 === m.y0)) found.push(m);
    }
    if (!found.length) found.push({ x0: 0, y0: 0, x1: size.w, y1: size.h, main: true });
    if (!found.some(m => m.main)) found[0].main = true;
    /* GNOME and Cinnamon say it themselves, screen by screen. For the others it is worked out from the panels */
    const said = await get(root, await ask('InternAtom', false, `_GTK_WORKAREAS_D${current}`)),
      areas = Array.from({ length: said.length >> 2 }, (_, i) => said.slice(i * 4, i * 4 + 4));
    monitors = found
      .map(m => {
        const a = areas.find(([x, y, w, h]) => x >= m.x0 && y >= m.y0 && x + w <= m.x1 && y + h <= m.y1),
          work = a ? { x0: a[0], y0: a[1], x1: a[0] + a[2], y1: a[1] + a[3] } : workOf(m, size, [...docks.values()]);
        return { id: `${m.x0},${m.y0},${m.x1 - m.x0}x${m.y1 - m.y0}`, ...m, work };
      })
      .sort((a, b) => a.x0 - b.x0 || a.y0 - b.y0);
  }
  async function all() {
    [[front = 0], [current = 0]] = await Promise.all([get(root, '_NET_ACTIVE_WINDOW'), get(root, '_NET_CURRENT_DESKTOP')]);
    await list();
    await Promise.all([...known.values()].filter(w => w.met).map(where));
  }
  async function look() {
    const before = moved,
      p = await ask('QueryPointer', root);
    if (p && before === moved) pointer = { x: p.rootX, y: p.rootY, buttons: p.keyMask & 0x700 };
    return pointer;
  }
  async function shows() {
    const c = await of(fixes, 'GetCursorImage');
    if (c) hidden = !c.cursorImage.some((v, i) => i % 4 === 3 && v);
  }

  const nameOfAtom = Object.fromEntries(Object.entries(atoms).map(([k, v]) => [v, k]));
  X.on('event', ev => {
    if (fixes && ev.type === fixes.firstEvent + 1) return void shows();
    if (ev.name === 'ShapeNotify') return void (ev.kind === FOUND && holes.get(ev.window)?.(ev));
    const w = known.get(ev.wid);
    if (ev.name === 'ConfigureNotify' && w?.met) return void where(w);
    if (ev.name === 'PropertyNotify') {
      const what = nameOfAtom[ev.atom];
      if (ev.wid === root) {
        if (what === '_NET_CLIENT_LIST_STACKING') list();
        else if (what === '_NET_ACTIVE_WINDOW') get(root, what).then(([id = 0]) => (front = id));
        else if (what === '_NET_CURRENT_DESKTOP') get(root, what).then(([n = 0]) => (current = n));
      } else if (w?.met && /STATE|DESKTOP|EXTENTS/.test(what)) about(w);
      else if (w && /STRUT/.test(what)) strip(w.id);
      return;
    }
    /* menus that are open: they come without asking the desktop */
    if (ev.name === 'MapNotify' && ev.overrideRedirect)
      get(ev.wid, '_NET_WM_WINDOW_TYPE').then(t => t.some(a => /MENU|COMBO/.test(nameOfAtom[a])) && menus.add(ev.wid));
    if (ev.name === 'UnmapNotify' || ev.name === 'DestroyNotify') menus.delete(ev.wid);
  });
  X.ChangeWindowAttributes(root, { eventMask: SubstructureNotify | PropertyChange });
  if (fixes) {
    fixes.SelectCursorInput(root, 1);
    shows();
  }
  await all();
  await screens();
  await look();
  const again = [setInterval(all, 1000), setInterval(screens, 2000)];

  const activate = id => X.SendClientMessage(root, id, atoms._NET_ACTIVE_WINDOW, 32, [2, 0, 0, 0, 0]);
  const place = w => ({ x0: w.x0, y0: w.y0, x1: w.x1, y1: w.y1 });
  return {
    root,
    windows: own =>
      order
        .map(id => known.get(id))
        .filter(w => w?.met && w.stands && !w.hidden && w.app && !own.includes(w.id) && [current, EVERYWHERE].includes(w.desk))
        .filter(w => w.x1 - w.x0 >= 120 && w.y1 - w.y0 >= 60)
        .reverse()
        .map(w => ({
          id: w.id,
          app: w.app,
          file: w.file,
          ...place(w),
          maximised: w.maximised,
          glass: w.above && !w.frame[2] && w.id !== front,
        })),
    rectOf: id => (known.get(id)?.met ? place(known.get(id)) : null),
    screens: () => monitors,
    front: () => front,
    appOf: id => known.get(id)?.app || '',
    pointer: () => pointer,
    look,
    busy: () => (hidden ? 'hidden' : pointer?.buttons ? 'held' : menus.size ? 'menu' : ''),
    point(x, y) {
      moved++;
      const to = { x: Math.max(0, Math.min(size.w - 1, x)), y: Math.max(0, Math.min(size.h - 1, y)) };
      X.WarpPointer(0, root, 0, 0, 0, 0, Math.round(to.x), Math.round(to.y));
      if (pointer) Object.assign(pointer, { x: Math.round(to.x), y: Math.round(to.y) });
      return true;
    },
    /* a program that keeps the pointer to itself (a game, a menu) lets nobody else have it, not even for a moment */
    async taken() {
      const no = await ask('GrabPointer', root, 1, 0, 1, 1, 0, 0);
      if (no === 0) X.UngrabPointer(0);
      return no !== 0;
    },
    /* a window you could move yourself: where its frame is. The desktop moves it, and counts from there too */
    loose(id) {
      const w = known.get(id);
      return w?.met && !w.hidden && !w.maximised && !w.full ? { x: w.x0 - w.shadow[0], y: w.y0 - w.shadow[1] } : null;
    },
    nudge(id, x, y) {
      const NORTHWEST = 1,
        BY_YOU = 2;
      X.SendClientMessage(root, id, atoms._NET_MOVERESIZE_WINDOW, 32, [
        NORTHWEST | (3 << 8) | (BY_YOU << 12),
        Math.round(x) >>> 0,
        Math.round(y) >>> 0,
        0,
        0,
      ]);
      return true;
    },
    /* only ever our own window: where it is, and where the pointer finds it (all of it, nowhere, or a list of [x, y, w, h]) */
    async put(id, r) {
      const to = { x: r.x0, y: r.y0, width: r.x1 - r.x0, height: r.y1 - r.y0 },
        [g, at] = await Promise.all([ask('GetGeometry', id), ask('TranslateCoordinates', id, root, 0, 0)]);
      if (g && at && (g.width !== to.width || g.height !== to.height || at.destX !== to.x || at.destY !== to.y))
        X.ConfigureWindow(id, to);
    },
    solid(id, l) {
      if (!shape) return;
      if (!holes.has(id)) shape.SelectInput(id, 1);
      const set = () => shape.Rectangles(0, FOUND, id, 0, 0, l),
        x = l.length ? Math.min(...l.map(b => b[0])) : 0,
        y = l.length ? Math.min(...l.map(b => b[1])) : 0,
        w = Math.max(0, ...l.map(b => b[0] + b[2] - x)),
        h = Math.max(0, ...l.map(b => b[1] + b[3] - y));
      /* Electron makes the whole window solid again when it gets its size, and every click on the screen would end there */
      holes.set(id, ev => (ev.x !== x || ev.y !== y || ev.width !== w || ev.height !== h) && set());
      set();
    },
    /* over every window of a program, under menus and hints. A frame of the desktop's counts as the window in it */
    async above(id) {
      const { children = [] } = (await ask('QueryTree', root)) || {};
      for (const c of children.slice(children.indexOf(id) + 1).reverse()) {
        if (known.has(c) || (await ask('QueryTree', c))?.children.some(k => known.has(k)))
          return void X.ConfigureWindow(id, { stackMode: 0 });
      }
    },
    /* whether a click on it, or the desktop by itself, may give it the keyboard */
    takes(id, on) {
      const longs = l => Buffer.from(new Uint32Array(l).buffer),
        INPUT = 1;
      X.ChangeProperty(0, id, X.atoms.WM_HINTS, X.atoms.WM_HINTS, 32, longs([INPUT, +on, 1, 0, 0, 0, 0, 0, 0]));
      X.ChangeProperty(0, id, atoms.WM_PROTOCOLS, X.atoms.ATOM, 32, longs([atoms.WM_DELETE_WINDOW, atoms._NET_WM_PING]));
    },
    focus(id) {
      activate(id);
      X.SetInputFocus(id, 1);
    },
    /* the keyboard back from our window to the one that had it, unless that has gone or you are in another one already */
    raise(id, own) {
      if (known.has(id) && !known.get(id).hidden && (!front || front === id || front === own)) activate(id);
      else if (!front || front === own) X.SetInputFocus(POINTER_ROOT, 1);
    },
    /* the largest picture of itself a program gives: { w, h, data } in BGRA */
    async icon(app) {
      const w = [...known.values()].find(q => q.app === app),
        l = w ? await get(w.id, '_NET_WM_ICON', 1 << 18) : [];
      let best = null;
      for (let i = 0; i + 2 < l.length;) {
        const [wide, high] = [l[i], l[i + 1]],
          n = wide * high;
        if (!n || i + 2 + n > l.length) break;
        if (!best || (wide > best.w && best.w < 48) || (wide >= 48 && wide < best.w)) best = { w: wide, h: high, at: i + 2 };
        i += 2 + n;
      }
      if (!best) return null;
      const data = Buffer.alloc(best.w * best.h * 4);
      for (let i = 0; i < best.w * best.h; i++) data.writeUInt32LE(l[best.at + i] >>> 0, i * 4);
      return { w: best.w, h: best.h, data };
    },
    close() {
      again.forEach(clearInterval);
      X.terminate();
    },
  };
}
