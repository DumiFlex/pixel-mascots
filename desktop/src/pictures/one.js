/* The open book with one page at a time, for a screen both don't fit on. It is put together from the picture of both: the page, and
   at its other side the edge of the book, so that it is a whole book and nothing is cut off. */
import { BOOK, PAGE, fold, write } from './book.js';
import { make } from './grid.js';

/* what is left out of each: [from, to]. In there is only the fold in the middle, the ribbon and the other page */
const OUT = [
  [334, 668],
  [38, 372],
];
export const ONE = BOOK.w - OUT[0][1] + OUT[0][0];

/* p: both pages, im: their picture, k times the size   side: 0 left, 1 right. Each has a corner to turn to the other one */
export function onePage(p, im, k, side, t) {
  const [a, b] = OUT[side],
    [c, x] = make(ONE * k, BOOK.h * k),
    piece = (from, to, w, y, h, at = y) => x.drawImage(im, from * k, y * k, w * k, h * k, to * k, at * k, w * k, h * k);
  /* the tabs of the mascots and who sits on it stay where they are on both */
  piece(0, 0, ONE, 0, BOOK.y);
  piece(0, 0, a, BOOK.y, BOOK.h - BOOK.y);
  piece(b, a, BOOK.w - b, BOOK.y, BOOK.h - BOOK.y);
  piece(40, 40, 290, BOOK.y, 4);
  /* the twig hangs on the other page */
  if (!side) {
    piece(b, a, PAGE.x + PAGE.w * 2 - b, PAGE.y + 60, 50, PAGE.y);
    piece(300, a, 14, PAGE.y - 3, 3); // and a few needles over the cover
  }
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
