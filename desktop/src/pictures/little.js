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

/* The same book lying closer, for a photo that goes into it. k: how large a pixel of it is */
export function tome(k) {
  const W = 66,
    H = 76,
    c = sheet(W, H, b => {
      const corner = (x, y, i, j) => {
        for (let q = 0; q < 11; q++)
          for (let p = 0; p < 11 - q; p++)
            b(p + q > 9 ? D : p + q > 8 || p < 1 || q < 1 ? '#f5cf6b' : '#d59a34', x + i * p, y + j * q);
        b('#fff0b3', x + i * 3, y + j * 3);
      };
      /* the pages, and the back cover behind them */
      b(D, 56, 3, 9, 71);
      b('#5b2c22', 57, 4, 7, 69);
      b(D, 55, 6, 7, 65);
      b('#f3e6c6', 56, 7, 5, 63);
      for (let y = 9; y < 69; y += 3) b('#d9c69c', 56, y, 5);
      /* the front */
      b(D, 1, 1, 57, 73);
      b(D, 2, 0, 55, 75);
      b('#7d4030', 2, 1, 55, 73);
      b('#96523d', 3, 1, 53, 2);
      b('#5b2c22', 2, 71, 55, 3);
      b('#5b2c22', 2, 3, 8, 69);
      b('#96523d', 4, 3, 1, 68);
      b('#4a221b', 10, 3, 1, 69);
      for (const y of [11, 34, 57]) {
        b('#8a5a1c', 2, y + 3, 8);
        b('#d59a34', 2, y, 8, 3);
        b('#f5cf6b', 2, y, 8);
      }
      corner(56, 1, -1, 1);
      corner(56, 73, -1, -1);
      /* its name, and a small picture of them */
      b('#8a5a1c', 16, 14, 28, 11);
      b('#f5cf6b', 16, 14, 28, 10);
      b('#fdf4df', 18, 16, 24, 6);
      b('#5b2c22', 21, 18, 18, 1);
      b('#c9a37e', 24, 20, 12, 1);
      b('#8a5a1c', 16, 31, 30, 28);
      b('#f5cf6b', 16, 31, 30, 27);
      b('#8fc3ee', 18, 33, 26, 15);
      b('#ffffff', 21, 36, 8, 2);
      b('#ffffff', 23, 35, 4);
      b('#8fd07a', 18, 47, 26, 9);
      b('#6cb35c', 18, 53, 26, 3);
      b('#e0662f', 20, 44, 5, 8);
      b(D, 21, 46);
      b(D, 23, 46);
      b('#a8683c', 27, 46, 7, 6);
      b(D, 32, 48);
      b('#ffffff', 36, 43, 3, 6);
      b('#ffffff', 36, 47, 6, 4);
      b('#f2a23c', 39, 44, 2);
      b('#c8414b', 22, 74, 5, 2);
    }),
    [big, x] = make(W * k, H * k);
  x.drawImage(c, 0, 0, W * k, H * k);
  return big;
}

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
    v.drawImage(backdrop({ w, h, feet, ...lookOf(r), aside: Math.round(w / 2 - (a + c) / 2) }), 0, 0);
    dim(v, cut, w, h);
    v.drawImage(cut, Math.round(w / 2 - (a + c) / 2), feet - r.ground);
    /* the light on the glass */
    for (let y = 0; y < h; y++) box(v, '#ffffff2c', w - 16 - Math.round(y * 0.3), y, 6, 1);
    x.drawImage(see, EDGE, EDGE);
  });
}
