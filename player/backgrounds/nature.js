/* What many of the backgrounds have, drawn once so that it is as detailed in one as in the other: mountains, grass, sand, snow,
   pebbles, and walls of houses */
import { HIGH, INK, L, R, across, along, bump, hash, mix, rough, th, tones } from './brushes.js';

const same = c => c;
/* a row of mountains. Spurs run down from each top, with their light on the left and their shadow on the right, and snow lies
   on top of that and in the gullies. tops: [x, height, how wide]; base: the row they stand on; to: how far down they are drawn;
   c: rock; snow: its colour, or nothing; cap: how much of a mountain is under snow; haze: [colour, from which row]; at: what
   the time of day makes of a colour */
export function mountains(
  p,
  { tops, base, to, c, seed = 1, snow = '#ffffff', cap = 0.42, haze, at = same, jag = 4, cool = '#4a5a94' },
) {
  const rock = [mix(c, cool, 0.62), mix(c, cool, 0.36), c, mix(c, '#fff4e0', 0.24), mix(c, '#fff8ec', 0.46)].map(q => at(q)),
    white = snow && [mix(snow, cool, 0.5), mix(snow, cool, 0.3), mix(snow, c, 0.2), snow, snow].map(q => at(q)),
    mist = haze && at(haze[0]);
  for (let x = L; x < R; x++) {
    let best = null;
    for (const t of tops) {
      const y = t[1] - Math.abs(x - t[0]) / t[2] - rough(x, seed + 2, 6) * jag - hash(x + seed) * 0.8;
      if (!best || y > best[0]) best = [y, t];
    }
    const [high, [m, h, wide]] = best,
      top = Math.round(base - high);
    for (let y = top; y < to; y++) {
      const d = y - (base - h),
        u = x - m - (rough(d, seed + m, 9) - 0.5) * d * 0.34,
        side = u < 0 ? -1 : 1,
        q = Math.abs(u) - d * wide * 0.52 + rough(d, seed + 5, 13) * 7,
        k = seed + m * 0.13 + side,
        slope = bump(q + 1.6, k, 5.5) - bump(q - 1.6, k, 5.5) + (bump(q * 2 + d * 0.6, k + 4, 3.4) - 0.5) * 0.3,
        v = -side * 0.34 + slope * side * -0.9 + (th(x, y) - 0.5) * 0.12,
        s = v > 0.62 ? 4 : v > 0.24 ? 3 : v > -0.12 ? 2 : v > -0.5 ? 1 : 0,
        line = h * cap * (0.72 + bump(q, k + 9, 4) * 0.75) - (slope * side > 0.18 ? 3 : 0);
      let one = white && d < line && !(d > 5 && s === 0 && hash(x * 1.7 + y * 3.1) > 0.45) ? white[s] : rock[s];
      if (y === top) one = white && d < line ? white[3] : rock[4];
      if (haze && y > haze[1] && (y - haze[1]) / (to - haze[1]) + (th(x, y) - 0.5) * 0.35 > 0.5) one = mix(one, mist, 0.42);
      p.put(x, y, one);
    }
  }
}
/* tops for a whole row of them, one every gap pixels */
export const chain = (seed, tall, gap, wide = 1) => {
  const l = [];
  for (let k = Math.floor(L / gap) - 1; k * gap < R + gap; k++)
    l.push([
      k * gap + (hash(k + seed) - 0.5) * gap * 0.6,
      tall * (0.62 + hash(k * 3 + seed) * 0.55),
      wide * (0.85 + hash(k * 7 + seed) * 0.5),
    ]);
  return l;
};

/* places on the ground, the further to the front the more room between them: calls draw(x, y, how near, a number of its own).
   A picture with more ground has more of them further down, and those it had stay where they are */
const strew = (n, from, to, seed, skip, draw) => {
  const l = [],
    span = Math.max(1, Math.min(to, HIGH - 2) - from);
  for (let more = 0; from + more * span < to; more++)
    for (let i = 0; i < across(n); i++) {
      const k = i + more * 1000,
        y = from + (more + hash(k * 5.3 + seed + 9)) * span;
      if (y <= to) l.push([along(hash(k * 3.7 + seed)), y, k]);
    }
  for (const [x, y, k] of l.sort((a, b) => a[1] - b[1]))
    if (!skip?.(x, y)) draw(Math.round(x), Math.round(y), Math.min(1, (y - from) / span), hash(k * 7.1 + seed));
};
/* tufts of grass, each with a dark foot and light tips. cols: [dark, middle, light] */
export function tufts(p, n, from, to, [dark, middle, light], { seed = 1, skip } = {}) {
  strew(n, from, to, seed, skip, (x, y, near, k) => {
    const blades = 3 + Math.round(near * 2 + k * 1.4);
    p.rect(x, y + 1, blades - 1, 1, dark);
    for (let i = 0; i < blades; i++) {
      const h = 2 + Math.round((1.4 + near * 2.2) * (1 - Math.abs(i / (blades - 1) - 0.5)) + hash(i + k * 90) * 1.2),
        out = i < blades / 3 ? -1 : i > (blades * 2) / 3 - 0.4 ? 1 : 0;
      for (let j = 0; j < h; j++) p.put(x + i + (j === h - 1 && h > 2 ? out : 0), y - j, j === h - 1 ? light : j ? middle : dark);
    }
  });
}
/* small waves in sand or snow: a light crest and its shadow below */
export function ripples(p, n, from, to, light, dark, { seed = 1, skip, long = 9 } = {}) {
  strew(n, from, to, seed, skip, (x, y, near, k) => {
    const w = Math.round(long * (0.6 + near * 0.7 + k * 0.6));
    for (let i = 0; i < w; i++) {
      const u = (i / (w - 1)) * 2 - 1,
        j = Math.round(u * u * 1.6);
      if (skip?.(x + i, y + j)) continue;
      p.put(x + i, y + j, light);
      if (Math.abs(u) < 0.8) p.put(x + i, y + j + 1, dark);
    }
  });
}
/* pebbles, each with its light and a bit of shadow */
export function pebbles(p, n, from, to, c, { seed = 1, skip } = {}) {
  const [a, b, d, e] = tones(c);
  strew(n, from, to, seed, skip, (x, y, near, k) => {
    const w = k > 0.6 ? 4 : k > 0.25 ? 3 : 2;
    p.rect(x, y + 1, w + 1, 1, mix(a, INK, 0.3) + '90');
    if (w > 2) p.rect(x + 1, y - 1, w - 2, 1, e);
    p.rect(x, y, w, 1, b);
    p.put(x, y, d);
    p.put(x + w - 1, y, a);
  });
}
/* a wall with plaster on it: shadow below the roof, a darker side, patches where it has come off, and a foot of stones */
export function plaster(p, x, y, w, h, c, { seed = 1, foot = '#a89a92' } = {}) {
  const [a, b, d] = tones(c);
  p.block(x, y, w, h, c);
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const k = hash((x + i) * 2.3 + (y + j) * 7.9 + seed);
      p.put(
        x + i,
        y + j,
        j < 1
          ? mix(a, b, 0.35)
          : j < 2
            ? mix(a, b, 0.7)
            : i > w * 0.82
              ? mix(a, b, k > 0.85 ? 0.45 : 0.66)
              : k > 0.93
                ? mix(a, b, 0.7)
                : k < 0.12 || i < 1
                  ? d
                  : b,
      );
    }
  /* a few bricks look out */
  const bx = x + 2 + Math.floor(hash(seed + 4) * (w - 9)),
    by = y + 3 + Math.floor(hash(seed + 8) * Math.max(1, h - 9));
  p.rect(bx, by, 4, 1, mix('#b8604a', c, 0.35));
  p.rect(bx + 1, by + 1, 4, 1, mix('#9c4c3e', c, 0.35));
  const [fa, fb, fd] = tones(foot);
  for (let i = 0; i < w; i++) {
    const k = Math.floor((x + i) / 3);
    p.put(x + i, y + h - 2, (x + i) % 3 === 0 ? fa : hash(k + seed) > 0.5 ? fd : fb);
    p.put(x + i, y + h - 1, (x + i + 1) % 3 === 0 ? fa : fb);
  }
}
