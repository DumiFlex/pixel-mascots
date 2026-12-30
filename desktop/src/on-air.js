/* The stream window as it looks on a stream, small, for its settings: a game that isn't there, and them in it in the shape, the
   size and with what is behind them that you chose. It is seen from afar first and then from near */
import { seasonOf } from '../../player/rules.js';
import { game } from './cheers/sample.js';
import { Stage, clamp, lerp } from './cheers/stage.js';

const WIDE = 1920, // px: so large most streams are
  HIGH = 1080,
  AFAR = 1.6, // s: so long all of it is seen
  NEAR = 11, // and then what is in the window
  GOES = 0.8;
export const CLOSE = AFAR + GOES; // s: from here on they are seen from near
/* where a stream has its webcam and its chat: [x, y, w, h], in parts of it */
const CAM = [0.035, 0.42, 0.25, 0.27],
  CHAT = [0.72, 0.3, 0.245, 0.46];

/* 0 from afar, 1 from near */
export const zoom = t => {
  const at = t % (AFAR + GOES + NEAR + GOES),
    q = at < AFAR + GOES + NEAR ? clamp((at - AFAR) / GOES, 0, 1) : 1 - clamp((at - AFAR - GOES - NEAR) / GOES, 0, 1);
  return q * q * (3 - 2 * q);
};
/* where the window is on the stream: a strip below in the middle, a small picture in the corner */
export function boxOf({ shape, sizes }) {
  if (shape === 'whole') return { x: 0, y: 0, w: WIDE, h: HIGH };
  const [w0, h0] = sizes[shape],
    k = Math.min(1, WIDE / w0, HIGH / h0),
    [w, h] = [w0 * k, h0 * k];
  if (shape === 'strip') return { x: (WIDE - w) / 2, y: HIGH - h, w, h };
  return { x: Math.max(0, WIDE - w - 40), y: Math.max(0, HIGH - h - 40), w, h };
}
/* what is seen of the stream from near: the window with something around it */
export function viewOf(box) {
  const w = Math.min(WIDE, Math.max(box.w * 1.3, (box.h * 1.5 * WIDE) / HIGH)),
    h = (w * HIGH) / WIDE;
  return { x: clamp(box.x + box.w / 2 - w / 2, 0, WIDE - w), y: clamp(box.y + box.h / 2 - h / 2, 0, HIGH - h), w, h };
}
/* they walk to and fro, each on its own part of the ground, and stop at both ends: [x, what it does, where it looks] */
export function strolls(t, x0, x1, i) {
  const far = x1 - x0;
  if (far < 12) return [(x0 + x1) / 2, 'idle', -1];
  const go = far / 26,
    rest = 2.6 + (i % 3) * 0.7,
    at = (t + go * 0.3 + i * 1.7) % (2 * (go + rest)),
    back = at >= go + rest,
    q = at - (back ? go + rest : 0),
    [a, b] = back ? [x1, x0] : [x0, x1];
  return q < go ? [lerp(a, b, q / go), 'walk', back ? -1 : 1] : [b, i % 2 ? 'hello' : 'idle', back ? -1 : 1];
}

const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
/* s: the stream's settings. unit: how many px of the window one of theirs is. Gives draw(ctx, t) */
export function onAir(s, { cast, scene, unit }) {
  const box = boxOf(s),
    near = viewOf(box),
    [w, h] = s.sizes[s.shape],
    whole = s.shape === 'whole',
    lines = whole ? s.lines : [],
    example = whole && !lines.length,
    /* the game, with a webcam and a chat over it */
    back = new Stage(480, 270, null),
    behind = canvas(back.w, back.h),
    on = new Stage(Math.max(1, Math.ceil(w / unit)), Math.max(1, Math.ceil(h / unit)), null),
    layer = canvas(on.w, on.h),
    lc = layer.getContext('2d'),
    image = new ImageData(new Uint8ClampedArray(on.px.buffer), on.w, on.h),
    place = !whole && s.behind === 'place' && scene,
    feet = place ? on.ground : on.h;
  game(back);
  const part = ([x, y, a, b], f) => f(back.w * x, back.h * y, back.w * a, back.h * b);
  if (!lines.length) {
    part(CAM, (x, y, a, b) => {
      back.rect(x, y, a, b, '#e8c45a');
      back.rect(x + 2, y + 2, a - 4, b - 4, '#3a4256');
      const m = x + a / 2,
        low = y + b - 2;
      for (let j = 0; j < 15; j++) back.rect(m - 21 + j ** 2 / 14, low - j - 1, 42 - j ** 2 / 7, 1, '#7a56c8');
      back.disc(m, low - 32, 12, '#e6b48a');
      back.disc(m, low - 40, 12, '#3a2a2a', 1, 1.1);
      back.rect(m - 9, low - 36, 18, 9, '#e6b48a');
    });
    part(CHAT, (x, y, a, b) => {
      back.rect(x, y, a, b, '#191627', 0.86);
      for (let i = 0; i < 9; i++)
        back.rect(
          x + 8,
          y + 9 + i * 12,
          (a - 16) * [0.5, 0.9, 0.7, 0.95, 0.4, 0.8, 0.9, 0.6, 0.75][i],
          4,
          i % 3 ? '#a7a3b8' : '#74a8d8',
        );
    });
  }
  behind.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(back.px.buffer), back.w, back.h), 0, 0);
  on.look = { dark: new Date().getHours() < 6 || new Date().getHours() > 20, season: seasonOf(new Date()) };
  /* what they stand on, and who of them where */
  const grounds = (
      lines.length
        ? lines
        : example
          ? [CAM, CHAT].map(([x, y, a]) => ({ x0: x, x1: x + a, y }))
          : [{ x0: 0, x1: 1, y: feet / on.h }]
    ).map(l => ({ x0: l.x0 * on.w, x1: l.x1 * on.w, y: Math.round(l.y * on.h) })),
    stands = cast.map((c, i) => {
      const g = grounds[i % grounds.length],
        n = Math.ceil((cast.length - (i % grounds.length)) / grounds.length),
        j = Math.floor(i / grounds.length),
        half = Math.min((g.x1 - g.x0) / 2, c.pack.body.w / 2 + 2),
        each = (g.x1 - g.x0) / n;
      return {
        c,
        y: g.y,
        x0: Math.max(g.x0 + half, g.x0 + j * each + half),
        x1: Math.min(g.x1 - half, g.x0 + (j + 1) * each - half),
      };
    });
  return (ctx, t) => {
    const { width: W, height: H } = ctx.canvas,
      q = zoom(t),
      v = Object.fromEntries(['x', 'y', 'w', 'h'].map(k => [k, lerp({ x: 0, y: 0, w: WIDE, h: HIGH }[k], near[k], q)])),
      k = W / v.w,
      at = [(box.x - v.x) * k, (box.y - v.y) * k, box.w * k, box.h * k];
    on.clear();
    if (place) on.place(place, t);
    else if (s.behind === 'colour') on.fill(s.colour);
    stands.forEach(({ c, x0, x1, y }, i) => {
      const [x, what, dir] = strolls(t, x0, Math.max(x0, x1), i);
      on.pet(c, what, t, x, y, { dir });
    });
    lc.putImageData(image, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(behind, (v.x / WIDE) * back.w, (v.y / HIGH) * back.h, (v.w / WIDE) * back.w, (v.h / HIGH) * back.h, 0, 0, W, H);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(layer, ...at);
    ctx.lineWidth = Math.max(1, W / 480);
    ctx.setLineDash([W / 100, W / 130]);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    /* from afar one sees how large the window is; the lines are there all the time */
    if (!whole && q < 1) {
      ctx.globalAlpha = 1 - q;
      ctx.strokeRect(...at);
      ctx.globalAlpha = 1;
    }
    for (const l of lines) {
      ctx.beginPath();
      ctx.moveTo(at[0] + l.x0 * at[2], at[1] + l.y * at[3] + 1);
      ctx.lineTo(at[0] + l.x1 * at[2], at[1] + l.y * at[3] + 1);
      ctx.stroke();
    }
  };
}
