/* Small things of the book that stand about: the book itself behind the panel, and a frame for a picture on the desktop */
import { backdrop } from './backdrop.js';
import { lookOf } from './facts.js';
import { DARK as D, box, dim, make } from './grid.js';

const sheet = (w, h, draw) => {
  const [c, x] = make(w, h);
  draw((colour, a, b, m = 1, n = 1) => box(x, colour, a, b, m, n), x);
  return c;
};
/* the closed book: the same cover as the large one */
export const book = () =>
  sheet(30, 36, b => {
    b('#c9b48a', 26, 4, 2, 28);
    b('#f3e6c6', 26, 5, 1, 26);
    b(D, 28, 4, 1, 28);
    b(D, 26, 3, 2);
    b(D, 26, 32, 2);
    b(D, 1, 2, 25, 32);
    b(D, 2, 1, 23, 34);
    b('#7d4030', 2, 2, 23, 32);
    b('#96523d', 3, 2, 21);
    b('#5b2c22', 2, 32, 23, 2);
    b('#5b2c22', 2, 3, 4, 30);
    for (const y of [6, 14, 24]) {
      b('#d59a34', 2, y, 3, 2);
      b('#f5cf6b', 2, y, 3);
    }
    for (let i = 0; i < 5; i++) {
      b(i > 3 ? '#8a5a1c' : '#f5cf6b', 20 + i, 2, 1, i + 1);
      b(i > 3 ? '#8a5a1c' : '#d59a34', 20 + i, 33 - i, 1, i + 1);
    }
    b('#8a5a1c', 8, 6, 13, 6);
    b('#f5cf6b', 8, 6, 13, 5);
    b('#fdf4df', 9, 7, 11, 3);
    b('#5b2c22', 11, 8, 7);
    b('#8a5a1c', 8, 14, 14, 13);
    b('#f5cf6b', 8, 14, 14, 12);
    b('#8fc3ee', 9, 15, 12, 6);
    b('#ffffff', 11, 16, 4);
    b('#e6f0fa', 9, 20, 12, 5);
    b('#e0662f', 10, 19, 2, 4);
    b('#a8683c', 13, 20, 3, 3);
    b('#ffffff', 17, 19, 2, 4);
    b('#6cc24a', 19, 21, 2, 2);
    b('#c8414b', 10, 34, 3, 2);
  });

const EDGE = 8; // the wood round the picture
/* a moment in a wooden frame that stands on two feet, as large as whoever is in it needs. cut: the sheet with them on it */
/* most: how wide it may be, in pixels of the drawing */
export function framed(r, cut, most = 200) {
  const [a, b, c] = r.box,
    w = Math.max(72, Math.min(most, c - a + 14)),
    h = Math.max(62, Math.min(130, r.ground - b + 22)),
    feet = h - 10,
    W = w + 2 * EDGE,
    H = h + 2 * EDGE;
  return sheet(W, H + 6, (q, x) => {
    for (const f of [12, W - 20]) {
      q(D, f, H, 8, 6);
      q('#8a5a30', f + 1, H, 6, 5);
    }
    q(D, 1, 0, W - 2, H);
    q(D, 0, 1, W, H - 2);
    q('#b07a45', 1, 1, W - 2, H - 2);
    q('#d59c62', 2, 1, W - 4, 2);
    q('#d59c62', 1, 2, 2, H - 5);
    q('#8a5a30', 2, H - 4, W - 4, 3);
    q('#8a5a30', W - 4, 3, 3, H - 5);
    for (const f of [3, W - 5]) for (const y of [3, H - 5]) q('#f5cf6b', f, y, 2, 2);
    q('#f5cf6b', EDGE - 2, EDGE - 2, w + 4, h + 4);
    q('#8a5a1c', EDGE - 2, EDGE + h + 1, w + 4);
    q(D, EDGE - 1, EDGE - 1, w + 2, h + 2);
    const [see, v] = make(w, h);
    v.drawImage(backdrop({ w, h, feet, ...lookOf(r) }), 0, 0);
    dim(v, cut, w, h);
    v.drawImage(cut, Math.round(w / 2 - (a + c) / 2), feet - r.ground);
    /* the light on the glass */
    for (let y = 0; y < h; y++) box(v, '#ffffff2c', w - 16 - Math.round(y * 0.3), y, 6, 1);
    x.drawImage(see, EDGE, EDGE);
  });
}
