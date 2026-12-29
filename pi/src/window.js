/* The window the panel stands in, for terminal-panel.js, which knows OpenCode's: ctx.ui.dialog, ctx.theme, ctx.renderer. Here it lies
   over Pi's text, in Pi's colours. Escape, the cross and a click beside it close it. */
import { colorToRgb, isKeyRelease, parseKey } from '@earendil-works/pi-tui';
import { BoxRenderable, RGBA, createGrid, onChange } from './boxes.js';

const WIDE = 100, // then the names of all pages fit in one row
  WHEEL = 3; // lines
const NAMES = { enter: 'return' };

/* Pi's colours under OpenCode's names */
function colours(theme) {
  const l = theme.colors,
    get = name => {
      const c = colorToRgb(l[name]);
      return [c.r, c.g, c.b];
    },
    mix = (a, b, part) => RGBA.fromInts(...a.map((v, i) => Math.round(v + (b[i] - v) * part)), 255),
    dark = theme.appearance !== 'light',
    ink = get('text'),
    paper = get('toolPendingBg'),
    accent = get('accent'),
    of = c => RGBA.fromInts(...c, 255),
    light = accent[0] * 0.3 + accent[1] * 0.59 + accent[2] * 0.11 > 140;
  const main = { focused: of(accent) },
    chosen = { selected: of(accent), focused: light ? RGBA.fromInts(20, 20, 24, 255) : RGBA.fromInts(255, 255, 255, 255) };
  return {
    dark,
    text: {
      base: of(ink),
      muted: of(get('muted')),
      faint: mix(paper, ink, 0.25),
      action: { primary: chosen, secondary: { base: of(accent) } },
    },
    background: {
      base: of(paper),
      raised: { high: mix(paper, ink, 0.1), max: mix(paper, ink, 0.22) },
      action: { primary: main },
    },
  };
}

export function createWindow({ tui, theme, screen }) {
  let root = null,
    handle = null,
    grid = null,
    onClose = null,
    lit = [], // the boxes the pointer is over
    stale = true;
  const keys = new Set(),
    of = { theme: null, name: '', is: null };
  const pi = () => {
    const now = theme(),
      name = `${now.name} ${now.appearance} ${now.getBgAnsi('toolPendingBg')} ${now.getFgAnsi('text')} ${now.getFgAnsi('accent')}`;
    if (of.name !== name) Object.assign(of, { name, is: colours(now) });
    return of.is;
  };
  const wide = () => Math.min(WIDE, tui.terminal.columns - 2);
  onChange(() => {
    if (!root || stale) return;
    stale = true;
    tui.requestViewRender ? tui.requestViewRender() : tui.requestRender();
  });
  /* what is to be in it comes a moment after it was asked for, and until then there is none: an empty one would flash */
  const open = () => {
    if (!root || handle || !root.getChildren().length) return;
    handle = tui.showOverlay(component, {
      anchor: 'center',
      get width() {
        return wide();
      },
    });
  };
  const close = () => {
    if (!root) return;
    const [was, told] = [handle, onClose];
    root = handle = onClose = grid = null;
    lit = [];
    was?.hide();
    told?.();
  };
  const draw = w => {
    /* a row over it, with its name and the cross */
    const h = root.arrange(w) + 1,
      { text, background } = pi();
    root.settle(0, 1);
    grid = createGrid(w, h);
    grid.fill({ x: 0, y: 0, width: w, height: h }, 0);
    const back = background.base;
    root.backgroundColor = back;
    const [r, g, b] = back.toInts(),
      colour = ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
    grid.fill({ x: 0, y: 0, width: w, height: h }, colour);
    root.paint(grid);
    grid.drawText('Pixel mascots', 2, 0, text.muted, null, 0);
    grid.drawText('esc ×', w - 7, 0, text.muted, null, 0);
    stale = false;
  };
  const tell = (name, l, e = {}) => {
    let over = false;
    const event = { button: 0, ...e, stopPropagation: () => (over = true), preventDefault() {} };
    for (const b of l) {
      if (over || !root) return;
      b[name]?.(event);
    }
  };
  const component = {
    render(w) {
      if (!root) return [];
      try {
        draw(w);
      } catch {
        return ['']; // never Pi's trouble
      }
      return Array.from({ length: grid.h }, (_, y) => screen.ink(grid, y, 0, w));
    },
    invalidate() {},
    handleInput(data) {
      if (isKeyRelease(data)) return;
      const key = parseKey(data);
      if (key === 'escape' || key === 'ctrl+c') return close();
      const l = (key || '').split('+'),
        last = l.pop();
      const event = { name: NAMES[last] || last, shift: l.includes('shift'), eventType: 'press', preventDefault() {} };
      for (const fn of [...keys]) fn(event);
      stale = false; // so that this one is drawn
      root?.requestRender();
    },
    handleMouse(e) {
      if (!root) return undefined;
      const l = root.under(e.x, e.y);
      if (e.type === 'wheel') {
        const b = l.find(q => 'scrollTop' in q);
        if (b) b.scrollTop = Math.min(b.most, b.scrollTop + Math.sign(e.wheelDelta || 0) * WHEEL);
        return { handled: true };
      }
      if (e.type !== 'click') {
        const now = l.filter(b => b.onMouseOver);
        for (const b of lit) if (!now.includes(b)) b.onMouseOut?.({});
        for (const b of now) if (!lit.includes(b)) b.onMouseOver({});
        lit = now;
      }
      if (e.type === 'press' && e.y === 0 && e.x >= e.width - 8) close();
      else if (e.type === 'press') tell('onMouseDown', l, { button: e.button === 'left' ? 0 : 1 });
      else if (e.type === 'release') tell('onMouseUp', l);
      return e.type === 'press' ? { handled: true, capture: true } : { handled: true };
    },
  };
  return {
    get open() {
      return !!root;
    },
    /* where it is, in cells, once it is to be seen */
    bounds: () => (grid && handle?.getBounds()) || null,
    /* once there is something in it */
    beat: open,
    /* the pictures in it */
    images() {
      const at = grid && handle?.getBounds();
      return at ? grid.images.map(q => ({ ...q, x: q.x + at.col, y: q.y + at.row, panel: true })) : [];
    },
    /* a click beside it */
    beside(raw) {
      if (!handle || raw.release || raw.button & 32 || raw.button > 2) return false;
      const at = handle.getBounds();
      if (!at || (raw.x >= at.col && raw.x < at.col + at.width && raw.y >= at.row && raw.y < at.row + at.height)) return false;
      close();
      return true;
    },
    close,
    ctx: {
      get theme() {
        return pi();
      },
      get themeMode() {
        return pi().dark ? 'dark' : 'light';
      },
      renderer: {
        get width() {
          return tui.terminal.columns;
        },
        get height() {
          return tui.terminal.rows;
        },
        requestRender: () => root?.requestRender(),
        keyInput: { on: (_, fn) => keys.add(fn), off: (_, fn) => keys.delete(fn) },
      },
      ui: {
        dialog: {
          show(make, closed) {
            root = make() || new BoxRenderable();
            onClose = closed;
          },
          set() {},
          clear: close,
        },
      },
    },
  };
}
