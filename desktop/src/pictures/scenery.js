/* What is behind the mascots in a picture. One function makes it, from a size, a season and a time of the day, so another place
   can take the place of this one without anything else changing. */
import { box, dice, grain, make, mix } from './grid.js';

export const SEASONS = ['winter', 'spring', 'summer', 'autumn'];
export const seasonAt = d => SEASONS[Math.floor(((d.getMonth() + 1) % 12) / 3)];
export const timeAt = d => {
  const h = d.getHours();
  return h < 6 || h > 20 ? 'night' : h < 9 ? 'dawn' : h > 16 ? 'dusk' : 'day';
};

const SKY = {
    day: ['#5fa9e6', '#7fbdf0', '#a5d3f6', '#c9e6fa', '#e8f5fc'],
    dusk: ['#33337a', '#5f4a96', '#a0609f', '#e2838b', '#f9b487', '#ffdfa3'],
    night: ['#0f1030', '#171942', '#23265c', '#343872', '#4b4e8c'],
    dawn: ['#7d8fdc', '#a8a8ea', '#d9bdea', '#f7ccd6', '#ffe6cf'],
  },
  LIGHT = { day: null, dusk: ['#8a4a86', 0.42], night: ['#1a1c4e', 0.62], dawn: ['#c9a2d8', 0.22] },
  LAND = {
    winter: {
      far: '#9dc1e2',
      farShade: '#7ea6cf',
      cap: '#ffffff',
      hill: '#8db7cf',
      tree: '#2f7a68',
      treeShade: '#1f5a55',
      top: '#ffffff',
      low: '#e3eff9',
      shade: '#c3daee',
      dot: '#b3cfe8',
    },
    spring: {
      far: '#9ccfc9',
      farShade: '#7db7b4',
      cap: '#ffffff',
      hill: '#8fd08c',
      tree: '#f4a9c4',
      treeShade: '#dd80a6',
      top: '#93d66c',
      low: '#78c257',
      shade: '#5faa48',
      dot: '#fff3a8',
    },
    summer: {
      far: '#8fc7cf',
      farShade: '#6fabba',
      hill: '#74c27c',
      tree: '#3f9b56',
      treeShade: '#2b7a49',
      top: '#8ed262',
      low: '#6fbb4d',
      shade: '#559f41',
      dot: '#ffe06b',
    },
    autumn: {
      far: '#cdb3a6',
      farShade: '#ad8f8c',
      hill: '#d9a35d',
      tree: '#e07b35',
      treeShade: '#b3532b',
      top: '#e0b863',
      low: '#c99c4c',
      shade: '#a97d3c',
      dot: '#c4532f',
    },
  };
const disc = (x, cx, cy, r, colour) => {
  for (let j = -r; j <= r; j++)
    for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + r * 0.6) box(x, colour, cx + i, cy + j);
};
/* up and down between 0 and 1, every n */
const zigzag = (v, n) => Math.abs((((v % n) + n) % n) - n / 2) / (n / 2);

/* w, h: its size   floor: the row the ground begins at   sun: how far to the right the sun or the moon is, 0 to 1
   snowing: whether snow falls in it */
export function scenery({ w, h, floor, season, time, seed = 7, sun = 0.8, snowing = false }) {
  const [c, x] = make(w, h),
    roll = dice(seed),
    lit = colour => (LIGHT[time] ? mix(colour, ...LIGHT[time]) : colour),
    land = Object.fromEntries(Object.entries(LAND[season]).map(([k, v]) => [k, lit(v)])),
    sky = SKY[time],
    last = sky.length - 1,
    winter = season === 'winter',
    night = time === 'night';

  for (let y = 0; y < h; y++) {
    const t = Math.min(1, y / (floor * 0.96)) * last,
      i = Math.min(last - 1, Math.floor(t)),
      step = Math.floor((t - i) * 4),
      rest = (t - i) * 4 - step,
      a = mix(sky[i], sky[i + 1], step / 4),
      b = mix(sky[i], sky[i + 1], (step + 1) / 4);
    for (let q = 0; q < w; q++) box(x, rest > grain(q, y) ? b : a, q, y);
  }
  const sx = Math.round(w * sun);
  if (night) {
    for (let i = 0; i < (w * floor) / 170; i++) {
      const [a, b, k] = [roll() * w, roll() * floor * 0.75, roll()];
      if (k > 0.93)
        for (const [p, q] of [
          [-1, 0],
          [1, 0],
          [0, -1],
          [0, 1],
        ])
          box(x, '#a9adea', a + p, b + q);
      box(x, k > 0.8 ? '#ffffff' : k > 0.4 ? '#a9adea' : '#6d71b8', a, b);
    }
    const r = Math.max(6, Math.round(h * 0.065)),
      cy = Math.round(h * 0.2);
    disc(x, sx, cy, r, '#fff0c2');
    disc(x, sx - 2, cy + 2, r - 3, '#ffe39b');
    disc(x, sx + 1, cy - 1, r - 3, '#fff0c2');
    box(x, '#f0cf86', sx - 3, cy + 1, 2, 2);
    box(x, '#f0cf86', sx + 2, cy - 3, 2, 1);
    box(x, '#f0cf86', sx + 1, cy + 3, 3, 1);
  } else {
    const day = time === 'day',
      r = Math.max(6, Math.round(h * (day ? 0.06 : 0.085))),
      cy = Math.round(day ? h * 0.17 : floor * 0.74);
    if (!day) disc(x, sx, cy, r + 4, mix(sky[4], '#fff2c0', 0.35));
    disc(x, sx, cy, r, day ? '#fff3b5' : '#fff1bd');
    disc(x, sx - 1, cy - 1, r - 2, '#fffbe2');
  }
  const cloud = (a, b, s) => {
    const colour = night ? '#3f437f' : time === 'day' ? '#ffffff' : mix('#ffffff', sky[3], 0.45),
      under = night ? '#343872' : time === 'day' ? '#dcecf9' : mix(sky[3], sky[4], 0.3);
    for (const [i, j, q] of [
      [0, 0, 9],
      [5, -2, 6],
      [11, -4, 8],
      [18, -2, 7],
      [24, 0, 7],
    ]) {
      const r = Math.round((q * s) / 2);
      for (let m = -r; m <= 0; m++) {
        const v = Math.round(Math.sqrt(r * r - m * m));
        box(x, colour, a + i * s - v, b + j * s + m, v * 2);
      }
    }
    box(x, colour, a - s, b - Math.round(3 * s), Math.round(26 * s), Math.round(3 * s) + 1);
    box(x, colour, a - 4 * s, b, Math.round(32 * s), Math.max(2, Math.round(2 * s)));
    box(x, under, a - 3 * s, b + Math.max(2, Math.round(2 * s)), Math.round(30 * s));
    box(x, under, a + 4 * s, b - 1, Math.round(9 * s));
  };
  const large = Math.min(1.3, h / 130);
  cloud(w * 0.1, h * 0.2, large * 0.9);
  cloud(w * 0.5, h * 0.11, large * 0.7);
  if (w > 150) cloud(w * 0.72, h * 0.36, large * 0.8);

  /* mountains, with the light from the right and snow on top */
  const peaks = [];
  for (let a = -20; a < w + 40; a += 26 + roll() * 24) peaks.push([Math.round(a), Math.round((0.22 + 0.2 * roll()) * h * 1.05)]);
  for (const [a, high] of peaks) {
    const slope = 0.8 + 0.25 * zigzag(a, 17);
    for (let j = 0; j < high; j++) {
      const left = Math.round(j * slope + zigzag(j, 9) * 2),
        right = Math.round(j * (slope + 0.12) + zigzag(j + 4, 11) * 2),
        ridge = Math.round(zigzag(j + a, 14) * 5 + j * 0.12) - 2;
      for (let d = -left; d <= right; d++) {
        const dark = d < ridge,
          snow = land.cap && j < high * 0.26 + zigzag(d + a, 8) * 5 + zigzag(d, 13) * 3;
        box(
          x,
          snow ? (dark ? mix(land.cap, land.farShade, 0.4) : land.cap) : dark ? land.farShade : land.far,
          a + d,
          floor - high + j,
        );
      }
    }
  }
  /* haze at their feet, and a hill in front of them */
  const haze = mix(sky[last], land.far, time === 'day' ? 0.35 : 0.6);
  for (let y = Math.round(floor - h * 0.1); y < floor; y++)
    for (let a = 0; a < w; a++) if (grain(a, y) < ((y - (floor - h * 0.1)) / (h * 0.1)) * 0.45) box(x, haze, a, y);
  for (let a = 0; a < w; a++) {
    const y = Math.round(floor - h * 0.05 - h * 0.035 * Math.sin(a / 19 + seed) - h * 0.012 * Math.sin(a / 7));
    box(x, land.hill, a, y, 1, Math.max(0, h - y));
    box(x, mix(land.hill, '#ffffff', night ? 0.12 : 0.4), a, y);
  }
  const pine = (a, b, z) => {
    box(x, lit('#6b4632'), a - 1, b - 3, 2, 3);
    for (let k = 0; k < 3; k++) {
      const y = b - 3 - z + Math.round(k * z * 0.27),
        high = Math.round(z * 0.46);
      for (let j = 0; j < high; j++) {
        const v = Math.round(j * (0.42 + 0.07 * k)) + 1,
          foot = j > high - 3;
        box(x, land.treeShade, a - v, y + j, v);
        box(x, land.tree, a, y + j, v);
        if (j < 2 || (foot && (a + j + k) % 2)) box(x, land.top, a - v, y + j, j < 2 ? v * 2 : 2);
        if (foot) box(x, land.low, a + v - 2, y + j, 2);
      }
    }
  };
  const round = (a, b, z) => {
    box(x, lit('#7a4f36'), a - 1, b - z * 0.4, 2, Math.round(z * 0.4));
    const r = Math.round(z * 0.36);
    for (const [i, j, q, colour] of [
      [0, 0, r, land.treeShade],
      [-r * 0.55, r * 0.25, r * 0.75, land.treeShade],
      [r * 0.55, r * 0.25, r * 0.75, land.tree],
      [1, -1, r * 0.8, land.tree],
    ]) {
      const n = Math.round(q);
      for (let m = -n; m <= n; m++) {
        const v = Math.round(Math.sqrt(n * n - m * m));
        box(x, colour, a + i - v, b - z * 0.65 + j + m, v * 2);
      }
    }
    for (let i = 0; i < r * 1.6; i++)
      box(x, mix(land.tree, '#ffffff', 0.35), a + (roll() - 0.2) * r, b - z * 0.7 + (roll() - 0.7) * r);
  };
  for (const [a, z] of [
    [0.05, 0.2],
    [0.12, 0.28],
    [0.2, 0.17],
    [0.83, 0.18],
    [0.9, 0.3],
    [0.97, 0.22],
    ...(w > 200
      ? [
          [0.3, 0.15],
          [0.7, 0.14],
        ]
      : []),
  ])
    (winter ? pine : round)(Math.round(w * a), floor + 1, Math.round(h * z * 0.9));

  const deep = h - floor;
  for (let a = 0; a < w; a++)
    for (const [colour, y] of [
      [land.top, floor + 1.6 * Math.sin(a / 23 + seed)],
      [land.low, floor + deep * 0.34 + 2 * Math.sin(a / 17 + 2)],
      [mix(land.low, land.shade, 0.6), floor + deep * 0.72 + 2 * Math.sin(a / 29)],
    ])
      box(x, colour, a, y, 1, Math.max(0, h - Math.round(y)));
  for (let i = 0; i < (w * deep) / 70; i++) {
    const a = roll() * w,
      b = floor + 4 + roll() * (deep - 5);
    if (winter) box(x, roll() > 0.5 ? land.dot : land.shade, a, b, 1 + Math.floor(roll() * 3));
    else if (season === 'autumn') box(x, roll() > 0.5 ? land.dot : lit('#e8902f'), a, b, 2);
    else {
      box(x, land.shade, a, b, 1, 2);
      if (roll() > 0.75) box(x, land.dot, a, b - 1);
    }
  }
  if (snowing)
    for (let i = 0; i < (w * h) / 200; i++) {
      const k = roll(),
        n = k > 0.8 ? 2 : 1;
      box(x, k > 0.3 ? '#ffffff' : '#e8f3fc', roll() * w, roll() * h, n, n);
    }
  return c;
}
