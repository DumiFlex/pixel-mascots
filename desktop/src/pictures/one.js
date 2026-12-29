/* The open book with one page at a time, for a screen both don't fit on. It is put together from the picture of both: the page with
   the edge of the book on its right, and on its left the fold. The other half of the book is bent back there, so little of it is seen. */
import { BOOK, PAGE, fold, ribbon, write } from './book.js';
import { DARK, box, grain, make, mix } from './grid.js';

/* what is left out of each: [from, to]. In there is the other page */
const OUT = [
  [334, 668],
  [26, 360],
];
export const ONE = BOOK.w - OUT[0][1] + OUT[0][0];
/* how far round the other half is, and how much of it is seen. What is that far away looks smaller */
export const BENT = Math.PI * 1.4793;
const SEEN = 22,
  SMALLER = 0.145;

/* the other half: the pages that are turned over already, and the cover below them */
function rest(x) {
  const mid = BOOK.y + BOOK.tall / 2,
    column = (d, colour, top, tall) => {
      const s = 1 - (SMALLER * d) / SEEN,
        y = Math.round(mid + (top - mid) * s);
      box(x, colour, PAGE.x - 1 - d, y, 1, Math.round(mid + (top + tall - mid) * s) - y);
    };
  for (let d = 0; d < SEEN + 3; d++) {
    const v = d / SEEN,
      paper = d < 2 ? '#b0946a' : mix('#d3bd93', '#efe0bf', Math.min(1, v * 1.6));
    for (let i = 5; i > 0; i--) column(d, 'rgba(24,16,40,.07)', BOOK.y, BOOK.tall + i);
    column(d, DARK, BOOK.y, BOOK.tall);
    if (d === SEEN + 2) continue;
    column(d, d > SEEN ? '#96523d' : '#7d4030', BOOK.y + 2, BOOK.tall - 4);
    column(d, '#b06b50', BOOK.y + 2, 1);
    if (d > SEEN - 4) continue;
    /* they lie on each other here too */
    for (let i = 4; i > 0; i--) column(d, i % 2 ? '#a58c62' : '#e3d2ac', PAGE.y, PAGE.h + i);
    column(d, paper, PAGE.y, PAGE.h);
  }
}
/* the page bends down into the fold */
function bend(x) {
  for (let i = 0; i < 26; i++) {
    const v = (1 - i / 26) ** 2;
    for (let y = 0; y < PAGE.h; y++)
      if (v > grain(PAGE.x + i, y) * 1.15)
        box(x, i < 1 ? '#a98a5c' : i < 3 ? '#cbb185' : i < 7 ? '#e2cfa8' : '#f3e6c8', PAGE.x + i, PAGE.y + y);
  }
}

/* p: both pages, im: their picture, k times the size   side: 0 left, 1 right. Each has a corner to turn to the other one */
export function onePage(p, im, k, side, t) {
  const [a, b] = OUT[side],
    [c, x] = make(ONE * k, BOOK.h * k),
    piece = (from, to, w, y, h, at = y) => x.drawImage(im, from * k, y * k, w * k, h * k, to * k, at * k, w * k, h * k);
  /* the tabs of the mascots and who sits on it stay where they are on both */
  piece(0, 0, ONE, 0, BOOK.y);
  piece(PAGE.x, PAGE.x, a - PAGE.x, BOOK.y, BOOK.h - BOOK.y);
  piece(b, a, BOOK.w - b, BOOK.y, BOOK.h - BOOK.y);
  piece(40, PAGE.x, 304, BOOK.y, 4);
  /* no gold where it is folded */
  for (const y of [BOOK.y, PAGE.y + PAGE.h]) piece(60, PAGE.x, 30, y, y === BOOK.y ? PAGE.y - y : BOOK.h - y);
  /* the twig hangs on the other page */
  if (!side) {
    piece(b, a, PAGE.x + PAGE.w * 2 - b, PAGE.y + 60, 50, PAGE.y);
    piece(300, a, 14, PAGE.y - 3, 3); // and a few needles over the cover
  }
  x.save();
  x.scale(k, k);
  rest(x);
  bend(x);
  ribbon({ x, top: x }, p.ribbon, PAGE.x - 8);
  x.restore();
  const spots = p.spots
    .filter(
      s => (s.y < BOOK.y ? s.x < ONE : s.x + s.w / 2 < a || s.x + s.w / 2 >= b) && !(s.does.turn && s.fold === (side ? -1 : 1)),
    )
    .map(s => (s.y >= BOOK.y && s.x + s.w / 2 >= b ? { ...s, x: s.x - (b - a) } : s));
  const q = { top: x, spots };
  x.save();
  x.scale(k, k);
  const { news } = p,
    there = news && news[side ? 'back' : 'on'] + news.here.filter(n => n.side !== side && !n.guest).length; // new on the page it leads to
  if (side) fold(q, -1, PAGE.x, t, there);
  else fold(q, 1, PAGE.x + PAGE.w * 2 - 1 - (b - a), t, there);
  x.restore();
  write(x, { w: ONE, h: BOOK.h }, k, q.high);
  const { note } = p;
  return { picture: c, p: { ...p, w: ONE, spots, note: note && side ? { ...note, x: note.x - (b - a) } : undefined } };
}
