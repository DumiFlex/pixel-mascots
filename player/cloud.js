/* The cloud over somebody's head with a picture of what it wishes for (wishes.js), in the same pixels as the mascots. What is
   in it is drawn twice as fine, so a whole friend and the picture beside it fit. */
import { paint } from './animator.js';
import { el } from './util.js';

const W = 52,
  H = 38,
  FINE = 2,
  INK = '#2a2433',
  SHADE = '#dfe4f4',
  PUFFS = [[12, 13, 11], [24, 11, 11], [38, 12, 11], [42, 23, 10], [30, 27, 11], [14, 25, 11]], // prettier-ignore
  DOTS = { w: 12, h: 14, puffs: [[7, 4, 3.4], [3.5, 11, 2.6]] }; // prettier-ignore

/* round puffs that have grown together: one outline round all of them, and a shade where the light doesn't get */
function puffy(w, h, puffs, fine = 1) {
  const inside = (x, y, more) => puffs.some(([a, b, r]) => (x - a) ** 2 + (y - b) ** 2 < (r + more) ** 2),
    px = [];
  for (let j = 0; j < h * fine; j++)
    for (let i = 0; i < w * fine; i++) {
      const x = Math.floor(i / fine),
        y = Math.floor(j / fine);
      px.push(inside(x, y, -1) ? (inside(x + 1, y + 2, -1) ? '#ffffff' : SHADE) : inside(x, y, 0.3) ? INK : null);
    }
  return px;
}
/* only what there is of a picture, without the empty room round it */
export function trim({ w, h, px }) {
  let [x0, x1, y0, y1] = [w, -1, h, -1];
  px.forEach((c, i) => {
    if (!c) return;
    const x = i % w,
      y = Math.floor(i / w);
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);
  });
  const [W, H] = [Math.max(0, x1 - x0 + 1), Math.max(0, y1 - y0 + 1)];
  return { w: W, h: H, px: Array.from({ length: W * H }, (_, i) => px[(y0 + Math.floor(i / W)) * w + x0 + (i % W)] || null) };
}
/* as large as it fits, in whole pixels */
function grown({ w, h, px }, wide, high) {
  const k = Math.max(1, Math.floor(Math.min(wide / w, high / h)));
  return k === 1
    ? { w, h, px }
    : {
        w: w * k,
        h: h * k,
        px: Array.from({ length: w * h * k * k }, (_, i) => px[Math.floor(i / (w * k * k)) * w + Math.floor((i % (w * k)) / k)]),
      };
}
/* what is in it: a picture, and before it the friend it is about, who looks out of the lower edge */
export function drawn(pic, friend) {
  const w = W * FINE,
    h = H * FINE,
    px = puffy(W, H, PUFFS, FINE),
    white = px.map(c => c && c !== INK),
    put = (p, x0, y0) =>
      p.px.forEach((c, i) => {
        const x = x0 + (i % p.w),
          y = y0 + Math.floor(i / p.w);
        if (c && x >= 0 && x < w && y < h && white[y * w + x]) px[y * w + x] = c;
      }),
    thing = friend ? grown(trim(pic), 32, 32) : grown(trim(pic), 72, 50);
  let mid = w / 2 + 1;
  if (friend) {
    const f = trim(friend);
    put(f, Math.round(33 - f.w / 2), Math.max(9, h - 10 - f.h));
    mid = 75;
  }
  put(thing, Math.round(mid - thing.w / 2), Math.round(h / 2 - thing.h / 2));
  return { w, h, px };
}
/* the cloud as something to press. unit: how large one of its pixels is */
export function cloud(layer, unit, pic, friend) {
  const b = el('button', 'pxm-wish', layer),
    add = (q, w, h) => {
      const c = el('canvas', '', b);
      paint(c, q.w, q.h, q.px);
      c.style.width = `${w * unit}px`;
      c.style.height = `${h * unit}px`;
      return c;
    };
  b.style.width = `${W * unit}px`;
  b.style.height = `${(H + DOTS.h) * unit}px`;
  add(drawn(pic, friend), W, H);
  const dots = add({ w: DOTS.w, h: DOTS.h, px: puffy(DOTS.w, DOTS.h, DOTS.puffs) }, DOTS.w, DOTS.h);
  b.cloud = true;
  /* the way down to the head: x is where that is, from the left edge of the cloud. null: there is no head under it */
  b.lead = x => {
    dots.style.visibility = x === null ? 'hidden' : '';
    if (x !== null)
      dots.style.transform = `translate(${Math.round(Math.max(8 * unit, Math.min((W - 18) * unit, x - 2 * unit)))}px,${Math.round(H * unit)}px)`;
  };
  return b;
}
