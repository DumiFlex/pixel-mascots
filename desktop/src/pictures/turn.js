/* How the book moves: a page goes over, and the cover swings open. Both are drawn column by column from the pictures of the pages, so
   nothing is painted twice. k: how large a pixel is; q goes from 0 to 1 */
import { BOOK } from './book.js';
import { ONE } from './one.js';

const PAGE = { left: 26, y: 58, w: 329, h: 362 },
  MID = PAGE.left + PAGE.w,
  COVER = { x: 16, y: 22, w: 332, h: 404 }, // where the closed book is in its picture
  HALF = BOOK.wide / 2,
  OUT = 44; // how far anything looks out from behind it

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
  /* whatever isn't a page is the new one at once: the ribbons, the tabs and who sits on top */
  x.drawImage(b, 0, 0);
  only(x, k, PAGE.left, PAGE.y, PAGE.w, PAGE.h, () => x.drawImage(A, 0, 0));
  /* below it is the next page already */
  only(x, k, MID, PAGE.y, PAGE.w, PAGE.h, () => x.drawImage(B, 0, 0));
  x.fillStyle = `rgba(60,36,16,${0.28 * up})`;
  x.fillRect((right ? MID : MID - shade) * k, PAGE.y * k, shade * k, PAGE.h * k);
  if (right) sheet(x, k, A, { x: MID, y: PAGE.y, w: PAGE.w, h: PAGE.h }, lies, 1, wide, 0.07 * up, 0.3 * up);
  else sheet(x, k, B, { x: PAGE.left, y: PAGE.y, w: PAGE.w, h: PAGE.h }, lies, -1, wide, 0.07 * up, 0.22 * up);
  /* the bookmark lies over all of them */
  only(x, k, MID - 14, PAGE.y - 1, 9, PAGE.h, () => x.drawImage(b, 0, 0));
}

/* the same where one page is seen at a time: it goes over to the left, or comes back from there */
export function turnOne(x, k, a, b, q, dir) {
  const wide = Math.cos(((dir > 0 ? q : 1 - q) * Math.PI) / 2),
    up = Math.sqrt(1 - wide * wide),
    page = { x: PAGE.left, y: PAGE.y, w: ONE - 2 * PAGE.left - 26, h: PAGE.h },
    [over, below] = dir > 0 ? [a, b] : [b, a];
  x.clearRect(0, 0, x.canvas.width, x.canvas.height);
  x.drawImage(b, 0, 0);
  only(x, k, page.x, page.y, page.w, page.h, () => {
    x.drawImage(below, 0, 0);
    x.fillStyle = `rgba(60,36,16,${0.28 * up * wide})`;
    x.fillRect(page.x * k, page.y * k, Math.round(page.w * Math.min(1, wide + 0.12)) * k, page.h * k);
  });
  sheet(x, k, over, page, page, 1, wide, 0.05 * up * wide, 0.3 * up);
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
  /* the ribbons come out from behind it, and whoever sits on it climbs up */
  const out = Math.round(OUT * (1 - Math.max(0, (q - 0.7) / 0.3)));
  if (out < OUT) {
    only(x, k, mid + HALF, BOOK.y, OUT, BOOK.tall, () => x.drawImage(b, (over - out) * k, 0));
    only(x, k, 0, 0, BOOK.w, BOOK.y - 1, () => x.drawImage(b, over * k, out * k));
  }
  /* the pages below the cover */
  const left = c > 0 ? 0 : 3;
  only(x, k, mid - left, BOOK.y - 1, HALF + 1 + left, BOOK.tall + 20, () => x.drawImage(b, over * k, 0));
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
