/* Draws a moment again, on the grid of the picture: one pixel of a mascot is one pixel here */
import { paint } from '../../player/index.js';
import { paintBox } from './boxes.js';

export const sheet = (w, h) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d');
  x.imageSmoothingEnabled = false;
  return [c, x];
};
/* x, y: where the desktop's own corner is on it */
export function print(to, parts, x, y) {
  for (const p of parts) {
    const [a, b, c, d, e, f] = p.m;
    to.save();
    to.globalAlpha = p.fade ?? 1;
    if (p.within) {
      const [l, t, r, u] = p.within.map(Math.round);
      to.beginPath();
      to.rect(l + x, t + y, r - l, u - t);
      to.clip();
    }
    to.setTransform(a, b, c, d, e + x, f + y);
    if (p.pack || p.px || p.sheet) {
      const w = p.pack?.W ?? p.sheet?.width ?? p.w,
        h = p.pack?.H ?? p.sheet?.height ?? p.h,
        o = p.sheet || sheet(1, 1)[0];
      if (!p.sheet) paint(o, w, h, p.pack ? (p.px ||= p.pack.draw(...p.shown)) : p.px);
      const [l, t, r, u] = p.clip || [0, 0, w, h];
      if (r > l && u > t) to.drawImage(o, l, t, r - l, u - t, l, t, r - l, u - t);
    } else if (p.text) {
      to.font = `700 ${p.size}px system-ui, sans-serif`;
      to.textBaseline = p.mid ? 'middle' : 'top';
      if (p.mid) to.textAlign = 'center';
      else {
        to.fillStyle = '#2a2145';
        to.fillText(p.text, 1, 1);
      }
      to.fillStyle = p.colour;
      to.fillText(p.text, p.mid ? p.wide / 2 : 0, p.mid ? p.tall / 2 : 0);
    } else if (p.look) {
      paintBox(to, p.wide, p.tall, p.look);
    } else {
      to.fillStyle = p.colour;
      to.fillRect(0, 0, p.wide, p.tall);
    }
    to.restore();
  }
}
