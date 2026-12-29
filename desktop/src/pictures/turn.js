/* How the book moves: a page goes over, and the cover swings open. Whatever turns lifts towards you, so it gets larger on its way, and
   comes down on the other side. It is drawn column by column from the pictures of the pages, so nothing is painted twice.
   k: how large a pixel is; q goes from 0 to 1. The origin is where the picture of the book begins: something that stands up is larger
   than the book, so its canvas needs `roomOf` around it */
import { BOOK } from './book.js';
import { DARK } from './grid.js';
import { BENT, ONE } from './one.js';

const PAGE = { left: 26, y: 58, w: 329, h: 362 },
  MID = PAGE.left + PAGE.w,
  COVER = { x: 16, y: 22, w: 332, h: 404 }, // where the closed book is in its picture
  HALF = BOOK.wide / 2,
  OUT = 44, // how far anything looks out from behind it
  EYE = 1900, // how far away you are
  PAPER = '#f6ead0',
  LEATHER = '#7d4030',
  SINGLE = { x: PAGE.left, y: PAGE.y, w: ONE - 2 * PAGE.left - 26, h: PAGE.h },
  soft = q => q * q * (3 - 2 * q),
  within = q => Math.max(0, Math.min(1, q));

export const roomOf = one => ({ x: one ? 400 : 40, y: 60 });

/* A sheet that is held along one side. to: where it lies when it is flat   near, far: how far round it is there and at its free edge,
   0 is flat on the right, half a turn flat on the left, and beyond that it is behind the book
   front, back: { im, k, x, y, w, h }, the part of a picture that is on it, k times its size, or nothing where it is bare paper
   dark: its deepest shade   rim: how wide the leather is around that paper */
function leaf(x, k, to, near, far, front, back, dark, rim = 0) {
  const n = Math.round(to.w),
    cols = [new Map(), new Map()], // behind the book and before it: what is seen in each column
    mid = to.y + to.h / 2;
  let a = 0,
    z = 0,
    was = 0;
  for (let i = 0; i < n; i++) {
    const turn = near + (far - near) * ((i + 0.5) / n);
    a += Math.cos(turn);
    z += Math.sin(turn);
    const big = EYE / (EYE - z),
      is = a * big,
      l = cols[z < -0.01 || turn > 1.5 * Math.PI ? 0 : 1];
    for (let c = Math.floor(Math.min(was, is)); c < Math.max(was, is); c++)
      if (!(l.get(c)?.z > z)) l.set(c, { z, i, big, up: is > was, dim: dark * (1 - Math.abs(Math.cos(turn)) ** 1.5) });
    was = is;
  }
  return cols.map(l => () => {
    for (const [c, { z, i, big, up, dim }] of l) {
      const tall = Math.round(to.h * big),
        left = (to.x + c) * k,
        top = Math.round(mid - tall / 2 - z * 0.03) * k,
        f = up ? front : back,
        at = (i + 0.5) / n;
      if (f) {
        const col = Math.floor(at * f.w),
          s = f.k || k;
        x.drawImage(f.im, (f.x + (up ? col : f.w - 1 - col)) * s, f.y * s, s, f.h * s, left, top, k, tall * k);
      } else {
        x.fillStyle = i < n - rim ? PAPER : LEATHER;
        x.fillRect(left, top, k, tall * k);
        x.fillStyle = LEATHER;
        for (const y of rim ? [top, top + (tall - rim) * k] : []) x.fillRect(left, y, k, rim * k);
      }
      /* the back is turned to the light */
      const s = up ? dim : dim * 0.6;
      if (s > 0.02) {
        x.fillStyle = `rgba(58,34,16,${s})`;
        x.fillRect(left, top, k, tall * k);
      }
      if (i > n - 2) {
        x.fillStyle = rim ? DARK : '#c5aa7c';
        x.fillRect(left, top, k, tall * k);
      }
    }
  });
}
/* its free edge goes first and the rest comes after it, forwards (dir 1) and back. all: how far round it goes */
const bent = (q, dir, all) => {
  const [near, far] = [soft(within((q - 0.16) / 0.84)), soft(within(q / 0.86))].map(v => (dir > 0 ? v : 1 - v) * all);
  return [near, far];
};
const only = (x, k, a, b, w, h, draw) => {
  x.save();
  x.beginPath();
  x.rect(a * k, b * k, w * k, h * k);
  x.clip();
  draw();
  x.restore();
};
/* what a sheet that stands up throws on the page below it. from: the side it is held at, wide: how far it reaches, up: how high */
const shade = (x, k, from, dir, page, wide, up) => {
  const n = Math.round(Math.min(page.w, page.w * (wide + 0.3 * up)));
  for (let i = 0; i < n; i++) {
    x.fillStyle = `rgba(60,36,16,${0.34 * up * Math.min(1, (n - i) / 70)})`;
    x.fillRect((dir > 0 ? from + i : from - 1 - i) * k, page.y * k, k, page.h * k);
  }
};

/* from one open page (a) to the next (b), or back with dir -1 */
export function turnPage(x, k, a, b, q, dir) {
  const [A, B] = dir > 0 ? [a, b] : [b, a],
    [near, far] = bent(q, dir, Math.PI),
    f = (near + far) / 2,
    right = { x: MID, y: PAGE.y, w: PAGE.w, h: PAGE.h },
    left = { ...right, x: PAGE.left },
    [, sheet] = leaf(x, k, right, near, far, { im: A, ...right }, { im: B, ...left }, 0.34);
  /* whatever isn't a page is the new one at once: the ribbons, the tabs and who sits on top */
  x.drawImage(b, 0, 0);
  only(x, k, left.x, left.y, left.w, left.h, () => x.drawImage(A, 0, 0));
  /* below it is the next page already */
  only(x, k, right.x, right.y, right.w, right.h, () => x.drawImage(B, 0, 0));
  shade(x, k, MID, Math.cos(f) > 0 ? 1 : -1, right, Math.abs(Math.cos(f)), Math.sin(f));
  /* the bookmark lies over the pages, and what is turned goes over it */
  only(x, k, MID - 14, PAGE.y - 1, 9, PAGE.h, () => x.drawImage(b, 0, 0));
  sheet();
}

/* the same where one page is seen at a time: it goes over to the left and lies down on the half that is bent back, or comes from there */
export function turnOne(x, k, a, b, q, dir) {
  const [over, below] = dir > 0 ? [a, b] : [b, a],
    [near, far] = bent(q, dir, BENT),
    [behind, before] = leaf(x, k, SINGLE, near, far, { im: over, ...SINGLE }, null, 0.34),
    f = (near + far) / 2;
  x.drawImage(b, 0, 0);
  only(x, k, SINGLE.x, SINGLE.y, SINGLE.w, SINGLE.h, () => x.drawImage(below, 0, 0));
  if (f < Math.PI) shade(x, k, SINGLE.x, 1, SINGLE, Math.max(0, Math.cos(f)), Math.sin(f));
  behind();
  before();
}

/* where the cover is while it opens: it grows from the closed book to the open one. The closed one can be drawn larger, r times, and
   stands in the middle of the same place */
const between = (q, x, wide, a, r) => {
  const at = (m, n) => Math.round(m + (n - m) * within(q * 2.5));
  return { x, y: at(BOOK.h / 2 + (COVER.y - a.h / 2) * r, BOOK.y), w: at(COVER.w * r, wide), h: at(COVER.h * r, BOOK.tall) };
};
/* the ribbons (from: where they begin) come out from behind it, and whoever sits on it climbs up */
const comeOut = (x, k, b, q, over, from) => {
  const out = Math.round(OUT * (1 - Math.max(0, (q - 0.7) / 0.3)));
  if (out >= OUT) return;
  only(x, k, from, BOOK.y, OUT, BOOK.tall, () => x.drawImage(b, (over - out) * k, 0));
  only(x, k, -OUT, 0, BOOK.w, BOOK.y - 1, () => x.drawImage(b, over * k, out * k));
};

/* the closed book opens (a: { im, h, k }, h its picture without the k), and moves over so that the pages (b) end where they stay */
export function swingOpen(x, k, a, b, q) {
  const over = -Math.round((1 - soft(q)) * (HALF / 2)),
    mid = MID + over,
    left = q < 0.5 ? 0 : 3,
    [, cover] = leaf(
      x,
      k,
      between(q, mid, HALF, a, a.k / k),
      q * Math.PI,
      q * Math.PI,
      { ...a, ...COVER },
      { im: b, x: BOOK.x, y: BOOK.y, w: HALF, h: BOOK.tall },
      0.4,
      7,
    );
  comeOut(x, k, b, q, over, mid + HALF);
  /* the pages below the cover */
  only(x, k, mid - left, BOOK.y - 1, HALF + 1 + left, BOOK.tall + 20, () => x.drawImage(b, over * k, 0));
  cover();
}

/* the same for one page at a time: the cover swings over to the left and is bent back there */
export function swingOne(x, k, a, b, q) {
  const at = PAGE.left,
    wide = ONE - (BOOK.w - BOOK.wide) + BOOK.x - at,
    /* the closed one stands in the middle of its picture, and so does the open one */
    from = Math.round((ONE - (COVER.w * a.k) / k) / 2) - at,
    over = Math.round((1 - soft(within(q * 2.5))) * from),
    f = q * BENT,
    [behind, before] = leaf(x, k, between(q, at + over, wide, a, a.k / k), f, f, { ...a, ...COVER }, null, 0.4, 8);
  comeOut(x, k, b, q, over, at + over + wide);
  only(x, k, at + over, BOOK.y - 1, wide, BOOK.tall + 20, () => x.drawImage(b, over * k, 0));
  behind();
  before();
}
