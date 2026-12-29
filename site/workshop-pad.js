/* A small pixel editor for one picture at a time. It knows nothing about mascots: give it a picture, and it says when the
   picture changed.

   pad({ make, change, picked, high })
     change(picture, word)   after every stroke, `word` says what was done
     picked(colour)          another colour is in the hand
     cut(picture)            something was taken into the clipboard
   gives { el, show(picture, { ghost, back }), colour(c), tool(name), undoable } */
import { blank, bounds, copy, cut as part, hex, lay } from './workshop-sheet.mjs?v=137';

/* name, key, and a picture of it: k line, a and b colours */
export const TOOLS = {
  pen: ['Pen', 'b', ['.......kkk.', '......kaabk', '.....kyakbk', '....kyyykk.', '...kyyyk...', '..kyyyk....', '.kcyyk.....', '.kcck......', 'kkkk.......']],
  eraser: ['Eraser', 'e', ['.....kkkk..', '....kaaaak.', '...kaaaakak', '..kwwaakaak', '.kwwwwkaak.', '.kwwwkaak..', '.kkkkkkk...', '...........', 'kkkkkkkkk..']],
  fill: ['Fill', 'g', ['...kk......', '..k.kk.....', '..k.kwkk...', '..kkwwwwk..', '.kwwwwwwwk.', 'kbbbbbbbkb.', '.kbbbbbk.b.', '..kbbbk..b.', '...kkk.....']],
  line: ['Line', 'l', ['.........kk', '........kk.', '.......kk..', '......kk...', '.....kk....', '....kk.....', '...kk......', '..kk.......', '.kk........']],
  pick: ['Take a colour from the drawing', 'i', ['.......kkk.', '......kkkkk', '....kkkkkk.', '.....kwkk..', '....kwwkkk.', '...kwwk.k..', '..kbbk.....', '.kbbk......', '.kkk.......']],
  move: ['Select a part and move it', 'm', ['kk.kk.kk...', 'k......k...', '.......k...', 'k...k......', 'k...kk.k...', '....kwk....', 'k...kwwk...', 'kk.kkwwwk..', '....kkkkk..']],
}; // prettier-ignore
export const INKS = { k: '#2a2030', a: '#ff8fa8', b: '#5b9dff', y: '#ffc94a', c: '#f1dcb0', w: '#ffffff' };
const rgba = c => (c ? [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)).concat(255) : [0, 0, 0, 0]);

export function pad({ make, change, picked = () => {}, high = 520 }) {
  const view = make('canvas', { className: 'pad-view', tabIndex: 0 }),
    el = make('div', { className: 'pad' }, view),
    g = view.getContext('2d'),
    state = { tool: 'pen', colour: '#2b2030', size: 1, mirror: false };
  view.setAttribute('role', 'application');
  view.setAttribute('aria-label', 'Drawing. Arrow keys move the square, space draws there');
  let pic = blank(8, 8),
    ghost = null, // what shines through from behind
    marks = null, // more to draw on top, by whoever uses this
    k = 8, // screen pixels for one of the picture
    at = null, // where the pointer is
    pen = null, // the stroke that is going on
    sel = null, // { x, y, w, h, lifted } what is selected
    clip = null; // what was copied last

  const size = () => {
    const wide = (el.clientWidth || 500) - 20, // 10px of frame on each side
      dpr = devicePixelRatio || 1;
    k = Math.max(2, Math.floor((Math.min(wide / pic.w, high / pic.h) * dpr) | 0));
    view.width = pic.w * k;
    view.height = pic.h * k;
    view.style.width = `${view.width / dpr}px`;
    view.style.height = `${view.height / dpr}px`;
    draw();
  };
  new ResizeObserver(size).observe(el);

  const onto = (p, x, y, alpha = 1) => {
    const c = new OffscreenCanvas(p.w, p.h);
    c.getContext('2d').putImageData(new ImageData(p.data, p.w, p.h), 0, 0);
    g.globalAlpha = alpha;
    g.imageSmoothingEnabled = false;
    g.drawImage(c, x * k, y * k, p.w * k, p.h * k);
    g.globalAlpha = 1;
  };
  let asked = 0;
  const draw = () => (asked ||= requestAnimationFrame(now));
  const now = () => {
    asked = 0;
    /* light and dark squares: what is clear */
    for (let y = 0; y < pic.h; y++)
      for (let x = 0; x < pic.w; x++) {
        g.fillStyle = (x + y) % 2 ? '#efe3cb' : '#f8efdc';
        g.fillRect(x * k, y * k, k, k);
      }
    if (ghost) onto(ghost, 0, 0, ghost.alpha || 0.28);
    onto(pen?.now || pic, 0, 0);
    if (sel?.lifted) onto(sel.lifted, sel.x, sel.y);
    if (k >= 6 * (devicePixelRatio || 1)) {
      g.fillStyle = '#2a203016';
      for (let x = 1; x < pic.w; x++) g.fillRect(x * k, 0, 1, view.height);
      for (let y = 1; y < pic.h; y++) g.fillRect(0, y * k, view.width, 1);
    }
    g.fillStyle = '#c93d3640';
    if (state.mirror) g.fillRect((pic.w / 2) * k - 1, 0, 2, view.height);
    marks?.(g, k);
    if (sel) {
      g.lineWidth = Math.max(2, k / 5);
      g.strokeStyle = '#fff';
      g.setLineDash([]);
      g.strokeRect(sel.x * k, sel.y * k, sel.w * k, sel.h * k);
      g.strokeStyle = '#c93d36';
      g.setLineDash([k * 0.7, k * 0.7]);
      g.strokeRect(sel.x * k, sel.y * k, sel.w * k, sel.h * k);
      g.setLineDash([]);
    } else if (at && state.tool !== 'move') {
      const n = ['pen', 'eraser', 'line'].includes(state.tool) ? state.size : 1,
        o = (n - 1) >> 1;
      g.lineWidth = 2;
      g.strokeStyle = '#2a2030';
      g.strokeRect((at[0] - o) * k, (at[1] - o) * k, n * k, n * k);
    }
  };

  /* ---- drawing ---- */
  const dot = (p, x, y, c) => {
    const o = (state.size - 1) >> 1;
    for (let j = 0; j < state.size; j++)
      for (let i = 0; i < state.size; i++)
        for (const a of state.mirror ? [x - o + i, pic.w - 1 - (x - o + i)] : [x - o + i]) {
          const b = y - o + j;
          if (a >= 0 && b >= 0 && a < p.w && b < p.h) p.data.set(c, (b * p.w + a) * 4);
        }
  };
  const line = (p, [x, y], [u, v], c) => {
    const n = Math.max(Math.abs(u - x), Math.abs(v - y), 1);
    for (let i = 0; i <= n; i++) dot(p, Math.round(x + ((u - x) * i) / n), Math.round(y + ((v - y) * i) / n), c);
  };
  const fill = (p, [x, y], c) => {
    const get = i => p.data.subarray(i * 4, i * 4 + 4).join(),
      from = get(y * p.w + x),
      todo = [y * p.w + x];
    if (from === c.join() || (from.endsWith(',0') && !c[3])) return;
    const clear = from.endsWith(',0'),
      is = i => (clear ? !p.data[i * 4 + 3] : get(i) === from);
    while (todo.length) {
      const i = todo.pop();
      if (!is(i)) continue;
      p.data.set(c, i * 4);
      const a = i % p.w;
      if (a) todo.push(i - 1);
      if (a < p.w - 1) todo.push(i + 1);
      if (i >= p.w) todo.push(i - p.w);
      if (i < p.w * (p.h - 1)) todo.push(i + p.w);
    }
  };
  const done = (p, word) => {
    pic = p;
    draw();
    change(p, word);
  };
  /* what is lifted comes down again */
  const down = () => {
    if (!sel?.lifted) return;
    const p = copy(pic),
      { lifted: l, x, y } = sel;
    for (let j = 0; j < l.h; j++)
      for (let i = 0; i < l.w; i++) {
        const q = (j * l.w + i) * 4,
          [a, b] = [x + i, y + j];
        if (l.data[q + 3] && a >= 0 && b >= 0 && a < p.w && b < p.h) p.data.set(l.data.subarray(q, q + 4), (b * p.w + a) * 4);
      }
    sel.lifted = null;
    done(p, 'move');
  };
  const lift = () => {
    if (sel.lifted) return;
    sel.lifted = part(pic, sel.x, sel.y, sel.w, sel.h);
    const p = copy(pic);
    lay(p, blank(sel.w, sel.h), sel.x, sel.y);
    pic = p;
  };
  const drop = () => {
    down();
    sel = null;
    draw();
  };

  /* ---- the pointer ---- */
  const under = e => {
    const r = view.getBoundingClientRect();
    return [Math.floor(((e.clientX - r.left) / r.width) * pic.w), Math.floor(((e.clientY - r.top) / r.height) * pic.h)];
  };
  const within = ([x, y]) => sel && x >= sel.x && y >= sel.y && x < sel.x + sel.w && y < sel.y + sel.h;
  const take = ([x, y]) => {
    const i = (y * pic.w + x) * 4;
    if (pic.data[i + 3]) picked((state.colour = hex(pic.data, i)));
  };
  const start = (p, other) => {
    const c = rgba(state.tool === 'eraser' || other ? null : state.colour);
    if (state.tool === 'pick') return take(p);
    if (state.tool === 'fill') {
      const q = copy(pic);
      fill(q, p, c);
      if (state.mirror) fill(q, [pic.w - 1 - p[0], p[1]], c);
      return done(q, 'fill');
    }
    if (state.tool === 'move') {
      if (within(p)) {
        lift();
        pen = { grab: [p[0] - sel.x, p[1] - sel.y] };
      } else {
        drop();
        pen = { from: p };
      }
      return draw();
    }
    const q = copy(pic);
    dot(q, ...p, c);
    pen = { c, from: p, last: p, now: q };
    draw();
  };
  const go = p => {
    if (!pen) return;
    if (pen.grab) [sel.x, sel.y] = [p[0] - pen.grab[0], p[1] - pen.grab[1]];
    else if (state.tool === 'move') {
      const lim = ([x, y]) => [Math.min(pic.w - 1, Math.max(0, x)), Math.min(pic.h - 1, Math.max(0, y))],
        [a, b] = lim(pen.from),
        [c, d] = lim(p);
      sel = { x: Math.min(a, c), y: Math.min(b, d), w: Math.abs(a - c) + 1, h: Math.abs(b - d) + 1 };
    } else if (state.tool === 'line') {
      pen.now = copy(pic);
      line(pen.now, pen.from, p, pen.c);
    } else {
      line(pen.now, pen.last, p, pen.c);
      pen.last = p;
    }
    draw();
  };
  const stop = () => {
    const p = pen;
    pen = null;
    if (p?.now) done(p.now, state.tool);
    if (p?.from && sel && sel.w * sel.h < 2 && state.tool === 'move') sel = null;
    draw();
  };
  view.onpointerdown = e => {
    if (e.button === 1) return;
    e.preventDefault();
    view.focus({ preventScroll: true });
    view.setPointerCapture(e.pointerId);
    const p = under(e);
    if (e.altKey) return take(p);
    start(p, e.button === 2);
  };
  view.oncontextmenu = e => e.preventDefault();
  view.onpointermove = e => {
    at = under(e);
    if (state.tool === 'move') view.style.cursor = within(at) ? 'move' : 'crosshair';
    for (const m of e.getCoalescedEvents?.() || [e]) go(under(m));
    draw();
  };
  view.onpointerup = view.onpointercancel = stop;
  view.onpointerleave = () => {
    at = null;
    draw();
  };
  /* the same with keys */
  view.onkeydown = e => {
    const by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (by && sel) {
      lift();
      sel.x += by[0];
      sel.y += by[1];
    } else if (by) {
      at = at ? [Math.min(pic.w - 1, Math.max(0, at[0] + by[0])), Math.min(pic.h - 1, Math.max(0, at[1] + by[1]))] : [pic.w >> 1, pic.h >> 1]; // prettier-ignore
    } else if (e.key === ' ' || (e.key === 'Enter' && !sel)) {
      if (at && state.tool !== 'move') {
        start(at);
        stop();
      }
    } else if (sel && (e.key === 'Delete' || e.key === 'Backspace')) erase();
    else if (sel && (e.key === 'Escape' || e.key === 'Enter')) drop();
    else if ((e.ctrlKey || e.metaKey) && e.key === 'c' && sel) grab();
    else if ((e.ctrlKey || e.metaKey) && e.key === 'v' && clip) paste();
    else if ((e.ctrlKey || e.metaKey) && e.key === 'a') all();
    else return;
    e.preventDefault();
    e.stopPropagation();
    draw();
  };
  const all = () => {
    drop();
    tool('move');
    const b = bounds(pic);
    if (b) sel = { x: b[0], y: b[1], w: b[2] - b[0] + 1, h: b[3] - b[1] + 1 };
    draw();
  };
  const grab = () => (clip = { ...(sel.lifted || part(pic, sel.x, sel.y, sel.w, sel.h)), at: [sel.x, sel.y] });
  const paste = () => {
    drop();
    tool('move');
    sel = { x: clip.at[0], y: clip.at[1], w: clip.w, h: clip.h, lifted: part(clip, 0, 0, clip.w, clip.h) };
    draw();
  };
  const erase = () => {
    lift();
    sel = null;
    done(copy(pic), 'erase');
  };
  const tool = t => {
    if (state.tool === 'move' && t !== 'move') drop();
    state.tool = t;
    view.style.cursor = 'crosshair';
    el.dispatchEvent(new CustomEvent('tool', { detail: t }));
    draw();
  };
  const turn = () => {
    /* the selected part, or all of it */
    const back = p => {
      const q = blank(p.w, p.h);
      for (let y = 0; y < p.h; y++)
        for (let x = 0; x < p.w; x++)
          q.data.set(p.data.subarray((y * p.w + x) * 4, (y * p.w + x + 1) * 4), (y * p.w + p.w - 1 - x) * 4);
      return q;
    };
    if (sel) {
      lift();
      sel.lifted = back(sel.lifted);
      draw();
    } else done(back(pic), 'flip');
  };
  return {
    el,
    view,
    state,
    tool,
    all,
    turn,
    drop,
    grab: () => sel && grab(),
    paste: () => clip && paste(),
    erase: () => sel && erase(),
    get selected() {
      return sel && { ...(sel.lifted || part(pic, sel.x, sel.y, sel.w, sel.h)), at: [sel.x, sel.y] };
    },
    get clip() {
      return clip;
    },
    colour: c => (state.colour = c),
    marks: fn => {
      marks = fn;
      draw();
    },
    show(p, more = {}) {
      const other = p.w !== pic.w || p.h !== pic.h;
      if (p !== pic) sel = null;
      pic = p;
      ghost = more.ghost || null;
      if (other) size();
      else draw();
    },
    again: size,
  };
}
