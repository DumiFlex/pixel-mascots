/* The mascots on Pi's screen. Pi draws lines of text, and what an extension lays over them takes a whole rectangle. So each run of
   cells they are painted in becomes a rectangle of its own, one row high, and everything beside and between them stays as it is.

   createScreen({ tui, theme })
     size()      { w, h }
     box()       where the message box is, { x, y, w }, or null while something else stands in its place
     full        whether Pi has the whole screen for itself, as it has unless that is switched off
     lines()     what Pi drew last, without us
     show(grid)  the mascots
     at(x, y)    whether one of them is there
     alone       whether no window of Pi's is open
     hide()      nobody is there, and nothing of us is left with Pi
     mouse(fn)   fn(raw) hears of every move and click, wherever it is; true: Pi doesn't
     stop() */
import { backgroundAnsi, foregroundAnsi, rgbColor } from '@earendil-works/pi-tui';

const MOST = 160, // rectangles: more than eight mascots in their widest scenes need
  STEP = 100; // ms from one look for the box to the next

const colour = v => rgbColor(v & 255, (v >>> 8) & 255, (v >>> 16) & 255);

/* turns cells into text with colours. before[i]: what colours what is behind cell i, for those that have nothing there */
export function createInk(mode) {
  const known = [new Map(), new Map()];
  const ansi = (v, back) => {
    const m = known[+back];
    if (m.size > 4000) m.clear();
    if (!m.has(v)) m.set(v, (back ? backgroundAnsi : foregroundAnsi)(colour(v), mode()));
    return m.get(v);
  };
  return (grid, y, from, to, before) => {
    let out = '',
      last = '';
    for (let x = from; x < to; x++) {
      const i = y * grid.w + x,
        over = grid.over[i],
        under = grid.under[i],
        style = `\x1b[0m${grid.bold[i] ? '\x1b[1m' : ''}${under ? ansi(under, true) : before?.[x] || ''}${over ? ansi(over, false) : ''}`;
      out += (style === last ? '' : style) + grid.chars[i];
      last = style;
    }
    return `${out}\x1b[0m`;
  };
}

/* the colour behind every column of a line, as the codes that make it, and the letters in it */
const WIDE =
  /[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6f\uff00-\uff60\uffe0-\uffe6\u{1f300}-\u{1faff}\u{20000}-\u{3fffd}]/u;
const PIECES = /\x1b\[([\d;:]*)m|\x1b\[[\d;?]*[ -/]*[@-~]|\x1b[\]_P^][^\x07\x1b]*(?:\x07|\x1b\\)|\x1b.|([^\x1b])/gsu;
export function groundOf(line) {
  const grounds = [];
  let ground = '',
    turned = false,
    front = '',
    text = '';
  for (const [, codes, char] of line.matchAll(PIECES)) {
    if (char) {
      if (/[\p{M}\u200d\ufe0f]/u.test(char)) continue;
      /* swapped colours, as under a cursor: what is behind is then the colour of the letters */
      const now = turned ? front.replace('[38', '[48') : ground;
      for (let i = WIDE.test(char) ? 2 : 1; i; i--) grounds.push(now);
      text += char;
    } else if (codes !== undefined) {
      const l = codes.replace(/:/g, ';').split(';').map(Number);
      for (let i = 0; i < l.length; i++) {
        const c = l[i];
        if (!c) [ground, front, turned] = ['', '', false];
        else if (c === 49) ground = '';
        else if (c === 39) front = '';
        else if (c === 7 || c === 27) turned = c === 7;
        else if ((c >= 40 && c <= 47) || (c >= 100 && c <= 107)) ground = `\x1b[${c}m`;
        else if (c === 48 || c === 38 || c === 58) {
          const n = l[i + 1] === 2 ? 5 : 3,
            code = `\x1b[${l.slice(i, i + n).join(';')}m`;
          if (c === 48) ground = code;
          if (c === 38) front = code;
          i += n - 1;
        }
      }
    }
  }
  return { grounds, text };
}

export function createScreen({ tui, theme }) {
  const ink = createInk(() => theme().getColorMode()),
    shared = () => hooks(tui);
  let slots = [],
    used = 0,
    boxAt = -Infinity,
    box = null,
    ears = null;

  const make = () => {
    const ours = shared(),
      slot = { on: false, line: '', options: null };
    slot.options = { nonCapturing: true, row: 0, col: 0, width: 1, visible: () => slot.on && !ours.asking };
    slot.handle = tui.showOverlay(
      {
        render: () => [slot.line],
        invalidate() {},
      },
      slot.options,
    );
    return slot;
  };
  /* drawn again without asking the whole conversation how it looks, which takes long in a long one */
  const redraw = () => (tui.requestViewRender ? tui.requestViewRender() : tui.requestRender());
  /* from the message box down everything is where the screen ends */
  const find = () => {
    const l = tui.children || [],
      { rows, columns: w } = tui.terminal,
      at = l.findIndex(c => c.children?.length === 1 && typeof c.children[0].getText === 'function' && c.children[0].handleInput);
    if (at < 0) return null;
    const high = from => l.slice(from).reduce((n, c) => n + c.render(w).length, 0);
    let y = rows - high(at);
    /* a conversation that is shorter than the screen begins at its top, unless Pi has it all */
    if (!screen.full) y -= Math.max(0, rows - high(0));
    return y > 0 ? { x: 0, y, w } : null;
  };
  const screen = {
    get alone() {
      return !tui.hasOverlay?.();
    },
    get full() {
      return tui.mode !== 'regular';
    },
    size: () => ({ w: tui.terminal.columns, h: tui.terminal.rows }),
    box() {
      const t = performance.now();
      if (t - boxAt > STEP) {
        boxAt = t;
        box = find();
      }
      return box;
    },
    lines: () => tui.currentLayout?.lines || [],
    /* whether one of them is there */
    at: (x, y) => slots.some(q => q.on && q.options.row === y && x >= q.options.col && x < q.options.col + q.options.width),
    show(grid) {
      /* Pi puts its own windows over what was there before, so all of them have to be there from the beginning */
      if (!slots.length) {
        if (tui.hasOverlay?.()) return;
        slots = Array.from({ length: MOST }, make);
      }
      const lines = screen.lines(),
        runs = [];
      for (let y = 0; y < grid.h; y++) {
        let from = -1;
        for (let x = 0; x <= grid.w; x++) {
          const there = x < grid.w && (grid.over[y * grid.w + x] || grid.under[y * grid.w + x]);
          if (there && from < 0) from = x;
          else if (!there && from >= 0) {
            runs.push([y, from, x]);
            from = -1;
          }
        }
      }
      let moved = false;
      const grounds = new Map();
      runs.slice(0, MOST).forEach(([y, from, to], i) => {
        if (!grounds.has(y)) grounds.set(y, lines[y] ? groundOf(lines[y]).grounds : null);
        const slot = slots[i],
          line = ink(grid, y, from, to, grounds.get(y)),
          { options: o } = slot;
        if (slot.on && slot.line === line && o.row === y && o.col === from && o.width === to - from) return;
        Object.assign(o, { row: y, col: from, width: to - from });
        Object.assign(slot, { on: true, line });
        moved = true;
      });
      for (let i = Math.min(MOST, runs.length); i < used; i++) if (slots[i].on) ((slots[i].on = false), (moved = true));
      used = Math.min(MOST, runs.length);
      if (moved) redraw();
      return moved;
    },
    hide() {
      if (!slots.length) return;
      for (const s of slots) {
        s.on = false;
        s.handle.hide();
      }
      slots = [];
      used = 0;
      redraw();
    },
    redraw,
    ink,
    mouse(fn) {
      ears = fn;
    },
    /* Pi has another screen after its setting for that was changed, so this is said again and again */
    listen() {
      shared().hear = ears;
    },
    stop() {
      screen.hide();
      shared().hear = ears = null;
    },
  };
  return screen;
}
/* Two things Pi has no way for. It asks whether anything lies over its text before it lets you drag the scroll bar, or keeps what
   you marked in its place: we are no window, so then we are not there. And nobody hears when the pointer leaves, or clicks beside
   a window. Done once for each screen of Pi's, and kept there: with /reload another copy of us takes over */
function hooks(tui) {
  if (tui.pixelMascots) return tui.pixelMascots;
  const shared = (tui.pixelMascots = { asking: false, hear: null }),
    { hasOverlay, handleMouseEvent } = tui;
  if (typeof hasOverlay === 'function')
    tui.hasOverlay = () => {
      shared.asking = true;
      try {
        return hasOverlay();
      } finally {
        shared.asking = false;
      }
    };
  if (typeof handleMouseEvent === 'function')
    tui.handleMouseEvent = raw => {
      try {
        if (shared.hear?.(raw)) return;
      } catch {
        /* then Pi has it alone */
      }
      /* and it finds its text under them, also when a stretch of it that is being marked ends there */
      shared.asking = true;
      try {
        handleMouseEvent(raw);
      } finally {
        shared.asking = false;
      }
    };
  return shared;
}
