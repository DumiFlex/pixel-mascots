/* The stream window, as numbers: what is kept of it, where it fits, and what a pull at its frame makes of it. The windows
   themselves are in stream.js */
import { cleanCheers } from './cheers.js';

export const SHAPES = {
  strip: [640, 180], // only them, one beside the other
  picture: [388, 208], // a place behind them, like a second webcam
  whole: [1280, 720], // as large as the stream, and they stand on lines you draw
};
export const BEHIND = ['nothing', 'place', 'colour'],
  SIZES = ['', 'small', 'compact', 'medium', 'large', 'huge']; // '' is the one from the settings
const LEAST = [160, 100],
  MOST = 3840,
  LINES = 12, // so many lines are enough for any stream
  SHORT = 60; // px: nobody can stand on less
/* how large they are in it. Over the whole stream they are seen from afar, so they are larger the larger it is */
export const sizeIn = (s, usual, high = 0) =>
  s.size || (s.shape === 'whole' && high ? (high < 480 ? 'medium' : high < 900 ? 'large' : 'huge') : usual) || 'medium';
export const BAR = 34, // px: how high the bar with its name is
  EDGE = 10; // and how wide the frame around it that can be pulled

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)),
  part = v => Math.round(clamp(v, 0, 1) * 10000) / 10000,
  size = (l, usual) =>
    Array.isArray(l) && l.length === 2 && l.every(Number.isFinite)
      ? l.map((v, i) => Math.round(clamp(v, LEAST[i], MOST)))
      : [...usual];
/* a line somebody can stand on, in parts of the window, so it stays where it is on the picture when that gets larger */
const line = l =>
  l && [l.x0, l.x1, l.y].every(Number.isFinite) && l.x0 !== l.x1
    ? { x0: part(Math.min(l.x0, l.x1)), x1: part(Math.max(l.x0, l.x1)), y: part(l.y) }
    : null;
export function cleanStream(raw) {
  const s = raw && typeof raw === 'object' ? raw : {},
    of = (v, l) => (l.includes(v) ? v : l[0]),
    text = (v, ok, usual) => (typeof v === 'string' && ok.test(v) ? v : usual);
  return {
    on: s.on === true,
    who: Array.isArray(s.who) ? [...new Set(s.who.filter(x => typeof x === 'string' && x && x.length < 60))].slice(0, 40) : [],
    shape: of(s.shape, Object.keys(SHAPES)),
    behind: of(s.behind, BEHIND),
    scene: text(s.scene, /^[a-z:-]{1,40}$/, ''), // '' is home for the first of them
    colour: text(s.colour, /^#[0-9a-f]{6}$/i, '#00ff00'),
    size: of(s.size, SIZES),
    at: Array.isArray(s.at) && s.at.length === 2 && s.at.every(Number.isFinite) ? s.at.map(Math.round) : null,
    sizes: Object.fromEntries(Object.entries(SHAPES).map(([k, usual]) => [k, size(s.sizes?.[k], usual)])),
    lines: (Array.isArray(s.lines) ? s.lines : []).map(line).filter(Boolean).slice(0, LINES),
    cheers: cleanCheers(s.cheers), // what they do when something happens on your stream
  };
}
/* Where it goes: where it was, unless that screen isn't there any more. Then it is in the middle of the first one.
   areas: { x, y, width, height } of what can be used of each screen */
export function boundsOf(s, areas) {
  const [width, height] = s.sizes[s.shape],
    [a] = areas,
    seen = (x, y) =>
      areas.some(
        r =>
          Math.min(x + width, r.x + r.width) - Math.max(x, r.x) >= 80 &&
          Math.min(y + height, r.y + r.height) - Math.max(y, r.y) >= 60,
      );
  if (s.at && seen(...s.at)) return { x: s.at[0], y: s.at[1], width, height };
  return {
    x: Math.round(a.x + Math.max(0, a.width - width) / 2),
    y: Math.round(a.y + Math.max(0, a.height - height) / 2),
    width,
    height,
  };
}
/* The frame around it: `outer` is its window, `inner` and `bar` are in it. The bar is above, or below where there is no room
   above, or inside at the top where there is none at all: it is a window of its own, so it isn't in the stream there either */
export function frameOf(b, area) {
  const over = b.y - BAR - EDGE >= area.y,
    under = !over && b.y + b.height + BAR + EDGE <= area.y + area.height,
    top = over ? BAR + EDGE : EDGE,
    low = under ? BAR + EDGE : EDGE;
  return {
    outer: { x: b.x - EDGE, y: b.y - top, width: b.width + 2 * EDGE, height: b.height + top + low },
    inner: { x: EDGE, y: top, width: b.width, height: b.height },
    bar: { x: EDGE, y: over ? 0 : under ? top + b.height + EDGE : EDGE, width: b.width, height: BAR },
  };
}
/* what the pointer finds of the frame: the bar and the edges, not what is inside. all: also that, while you draw */
export function gripsAt({ outer, inner, bar }, x, y, all) {
  const within = r => x >= r.x && y >= r.y && x < r.x + r.width && y < r.y + r.height;
  if (within(bar)) return true;
  if (!within({ x: 0, y: 0, width: outer.width, height: outer.height })) return false;
  if (within(inner)) return !!all;
  return x >= inner.x - EDGE && x < inner.x + inner.width + EDGE && y >= inner.y - EDGE && y < inner.y + inner.height + EDGE;
}
/* grip: 'move', or the sides that are pulled ('n', 'se' …). by: how far, from where it was when you took hold of it */
export function pulled(was, grip, [dx, dy]) {
  if (grip === 'move') return { ...was, x: was.x + dx, y: was.y + dy };
  const b = { ...was };
  if (grip.includes('e')) b.width = clamp(was.width + dx, LEAST[0], MOST);
  if (grip.includes('s')) b.height = clamp(was.height + dy, LEAST[1], MOST);
  if (grip.includes('w')) {
    b.width = clamp(was.width - dx, LEAST[0], MOST);
    b.x = was.x + was.width - b.width;
  }
  if (grip.includes('n')) {
    b.height = clamp(was.height - dy, LEAST[1], MOST);
    b.y = was.y + was.height - b.height;
  }
  return b;
}
/* a line you drew, in pixels of the window: too short a one is none, and one from right to left is the same */
export const drawn = (x0, x1, y, w, h) => (Math.abs(x1 - x0) < SHORT ? null : line({ x0: x0 / w, x1: x1 / w, y: y / h }));
