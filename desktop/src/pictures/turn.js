/* How the book moves: a page goes over, and the cover swings open. Both are drawn column by column from the pictures of the pages, so
   nothing is painted twice. k: how large a pixel is; q goes from 0 to 1 */
import { BOOK } from './book.js';

const PAGE = { left: 26, y: 58, w: 329, h: 362 },
  MID = PAGE.left + PAGE.w,
  COVER = { x: 16, y: 22, w: 332, h: 404 }, // where the closed book is in its picture
  HALF = BOOK.wide / 2;

/* One side of a sheet that stands up in the middle. from: the part of `im` that is on it   to: how large it is when it lies flat
   side: 1 right, -1 left   wide: how much of its width is seen   lift: how much nearer its edge comes   dark: its shade */
function sheet(x, k, im, from, to, side, wide, lift, dark) {
  const n = Math.round(to.w * wide);
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n,
      tall = Math.round(to.h * (1 + lift * u * u)),
      a = side > 0 ? from.x + Math.floor(u * from.w) : from.x + from.w - 1 - Math.floor(u * from.w),
      left = (to.x + side * i - (side < 0 ? 1 : 0)) * k,
      top = (to.y + Math.round((to.h - tall) / 2 - lift * u * 18)) * k,
      s = dark * (0.35 + 0.65 * Math.sin((u * Math.PI) / 1.4));
    x.drawImage(im, a * k, from.y * k, k, from.h * k, left, top, k, tall * k);
    if (s > 0.02) {
      x.fillStyle = `rgba(58,34,16,${s})`;
      x.fillRect(left, top, k, tall * k);
    }
  }
}
const only = (x, k, a, b, w, h, draw) => {
  x.save();
  x.beginPath();
  x.rect(a * k, b * k, w * k, h * k);
  x.clip();
  draw();
  x.restore();
};

/* from one open page (a) to the next (b), or back with dir -1 */
export function turnPage(x, k, a, b, q, dir) {
  const [A, B] = dir > 0 ? [a, b] : [b, a],
    f = (dir > 0 ? q : 1 - q) * Math.PI,
    wide = Math.abs(Math.cos(f)),
    up = Math.sin(f),
    right = Math.cos(f) > 0,
    lies = { x: MID, y: PAGE.y, w: PAGE.w, h: PAGE.h },
    shade = Math.round(PAGE.w * Math.min(1, wide + 0.12));
  x.clearRect(0, 0, x.canvas.width, x.canvas.height);
  x.drawImage(A, 0, 0);
  /* below it is the next page already */
  only(x, k, MID, PAGE.y, PAGE.w, PAGE.h, () => x.drawImage(B, 0, 0));
  x.fillStyle = `rgba(60,36,16,${0.28 * up})`;
  x.fillRect((right ? MID : MID - shade) * k, PAGE.y * k, shade * k, PAGE.h * k);
  if (right) sheet(x, k, A, { x: MID, y: PAGE.y, w: PAGE.w, h: PAGE.h }, lies, 1, wide, 0.07 * up, 0.3 * up);
  else sheet(x, k, B, { x: PAGE.left, y: PAGE.y, w: PAGE.w, h: PAGE.h }, lies, -1, wide, 0.07 * up, 0.22 * up);
}

/* the closed book (a) opens, and moves over so that the pages (b) end where they stay */
export function swingOpen(x, k, a, b, q) {
  const c = Math.cos(q * Math.PI),
    up = Math.sin(q * Math.PI),
    e = q * q * (3 - 2 * q),
    s = Math.min(1, q * 2.5),
    over = -Math.round((1 - e) * (HALF / 2)),
    mid = MID + over,
    at = (m, n) => Math.round(m + (n - m) * s);
  x.clearRect(0, 0, x.canvas.width, x.canvas.height);
  /* the pages below the cover, without what looks out over it until they are there */
  only(x, k, mid - 3, BOOK.y - 1, HALF + 4, BOOK.tall + 8, () => x.drawImage(b, over * k, 0));
  if (c > 0)
    sheet(
      x,
      k,
      a,
      COVER,
      { x: mid, y: at(COVER.y, BOOK.y), w: at(COVER.w, HALF), h: at(COVER.h, BOOK.tall) },
      1,
      c,
      0.1 * up,
      0.35 * up,
    );
  else
    sheet(
      x,
      k,
      b,
      { x: BOOK.x, y: BOOK.y, w: HALF, h: BOOK.tall + 4 },
      { x: mid, y: BOOK.y, w: HALF, h: BOOK.tall + 4 },
      -1,
      -c,
      0.1 * up,
      0.3 * up,
    );
}
