/* A place of their own for each of the mascots. */
import {
  B,
  HIGH,
  T,
  INK,
  L,
  R,
  across,
  along,
  bump,
  crown,
  cumulus,
  disc,
  full,
  high,
  hash,
  mix,
  mod,
  puff,
  rock,
  rough,
  shadow,
  sheet,
  sky,
  stars,
  stone,
  th,
  tones,
  tree,
} from './brushes.js';
import { mountains, plaster, pebbles, tufts } from './nature.js';
export const steam = (p, x, y, high, seed, c = '#fff4f0', f = 0) => {
  for (let j = 0; j < high; j++) {
    const u = j / high,
      half = Math.round(Math.sin(Math.min(1, u * 1.15) * Math.PI) * 2.6 * (0.7 + 0.3 * Math.sin(j / 3 + seed - f / 4))),
      m = Math.round(x + Math.sin(j / 5.5 + seed - f / 7) * (1 + u * 4)),
      a = u < 0.35 ? '9c' : u < 0.7 ? '74' : '44';
    p.rect(m - half, y - j, half * 2 + 1, 1, c + a);
    if (half > 1) p.rect(m - half + 1, y - j, half, 1, c + '50');
  }
};

/* ---- Bruno: a hot spring in the mountains at dusk ---- */
export function spring(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#3d3a7c', '#5a4590', '#80529b', '#aa649c', '#d57d92', '#f29d86', '#fbc08d', '#ffdfa8'], 72);
  stars(p, 16, 26, ['#ffffff', '#c9b6ea', '#9486c8'], 4);
  disc(p, 128, 50, 9, '#ffe9b0');
  disc(p, 128, 50, 7, '#fff6d8');
  for (const [x, y, w] of [
    [20, 36, 34],
    [92, 24, 26],
    [140, 42, 40],
    [58, 46, 30],
  ]) {
    p.rect(x, y, w, 1, '#f6b0a4');
    p.rect(x + 4, y - 1, w * 0.6, 1, '#ffd0b4');
    p.rect(x - 6, y + 1, w * 0.7, 1, '#c97a9a');
  }
  high(p, ['#e8a8b8', '#c98cb4', '#a074ac', '#7c5c9c']);
  /* the big mountain */
  const peak = 26 + Math.round(T * 0.32);
  mountains(p, {
    tops: [[92, 78 - peak, 1.55]],
    base: 78,
    to: 78,
    c: '#8a6ab0',
    cool: '#3f3478',
    snow: '#ffe6dc',
    cap: 0.4,
    seed: 6,
    jag: 2,
    haze: ['#e0a0b8', 56],
  });
  /* hills at its foot, each with some mist lying behind the next */
  for (const [seed, base, tall, long, c, mist] of [
    [4, 66, 12, 34, '#8a6aa2', '#c98fae'],
    [9, 72, 11, 22, '#66538c', '#a679a4'],
  ])
    for (let x = L; x < R; x++) {
      const top = Math.round(base - rough(x, seed, long) * tall);
      for (let y = top; y < 80; y++) {
        const v = (y - top) / (80 - top);
        p.put(x, y, y === top ? mix(c, '#ffd0c0', 0.35) : v + (th(x, y) - 0.5) * 0.2 > 0.62 ? mist : c);
      }
    }
  /* firs on the far bank */
  for (let k = Math.floor(L / 6) - 1; k * 6 < R + 6; k++) {
    const x = k * 6 + Math.round(hash(k + 9) * 3),
      h = 9 + Math.round(hash(k * 3 + 2) * 8);
    for (let j = 0; j < h; j++) {
      const w = Math.round((j % 4) * 0.5 + j * 0.24);
      p.rect(x - w, 80 - h + j, w * 2 + 1, 1, '#3d3564');
      p.rect(x + 1, 80 - h + j, w, 1, '#544880');
    }
  }
  /* bathhouse on the right */
  const hx = 142;
  const end = Math.min(R, 232);
  if (more) tree(p, 262, 84, 60 - T * 0.4, 22 - T * 0.1, '#d8502f', { seed: 6, bark: '#5a3a38', ink: '#2a1a28' });
  p.wood(hx, 46, end - hx, 34, '#6e4433', 0);
  for (let x = hx; x < end; x += 13) p.rect(x, 46, 2, 34, '#472b28');
  for (const x of [hx + 4, hx + 17, hx + 58, hx + 71]) {
    if (x > end - 8) continue;
    p.rect(x, 52, 9, 17, '#ffdf9a');
    p.rect(x, 52, 9, 5, '#fff2c4');
    p.rect(x + 4, 52, 1, 17, '#8a5638');
    for (const y of [57, 63]) p.rect(x, y, 9, 1, '#8a5638');
  }
  p.rect(hx + 30, 50, 22, 30, '#2f1f2a');
  p.rect(hx + 32, 58, 18, 22, '#ffc673');
  for (let i = 0; i < 4; i++) {
    p.rect(hx + 30 + i * 5.5, 51, 5, 13, i % 2 ? '#2f5d8e' : '#356aa0');
    p.rect(hx + 30 + i * 5.5, 51, 1, 13, '#5b93c4');
  }
  p.art(hx + 38, 53, ['.w..w.w', 'w..w..w', '.w..w.w', '.......', 'w.....w', '.wwwww.'], { w: '#fff4dc' });
  p.part(t => {
    for (let j = 0; j < 13; j++) {
      const x = hx - 12 + Math.round(18 * (1 - ((j + 1) / 13) ** 1.8));
      for (let q = x; q < Math.min(R, 232 + 232 - 216 - (x - hx)); q++)
        t.put(q, 34 + j, j > 10 ? '#2a2440' : (q + (j >> 2) * 2) % 5 === 0 ? '#332d50' : j % 4 === 0 ? '#6a6796' : '#4a4672');
    }
  });
  p.glow(hx + 14, 62, 34, 26, '#ffb35a', 0.5);
  p.glow(hx + 41, 70, 28, 24, '#ffb35a', 0.5);
  /* cherry trees in blossom look over the fence; in a high picture they have grown */
  const grown = -T * 0.42;
  for (const [x, h, r, c, seed] of [
    [-104, 66, 25, '#f0a0c0', 5],
    [-46, 62, 23, '#d8502f', 9],
    [14, 74, 27, '#ee94b8', 4],
  ])
    if (x > L - 30) tree(p, x, 80, h + grown, r + grown * 0.22, c, { seed, bark: '#5a3a44', flat: 0.66, ink: '#3a1f38' });
  /* bamboo fence on the left */
  for (let x = Math.floor(L / 4) * 4; x < 46; x += 4) {
    const top = 50 + (x % 8 ? 1 : 0);
    p.rect(x, top, 4, 30, '#a8874a');
    p.rect(x, top, 1, 30, '#e0c07a');
    p.rect(x + 3, top, 1, 30, '#6d5230');
    for (let y = top + 7 + mod(x, 3) * 2; y < 78; y += 11) p.rect(x, y, 4, 1, '#6d5230');
    p.rect(x, top - 1, 4, 1, INK);
  }
  p.rect(46, 50, 1, 30, INK);
  for (const y of [56, 71]) {
    p.rect(L, y, 46 - L, 2, '#7d5c34');
    p.rect(L, y, 46 - L, 1, '#c49a5a');
    for (let x = 2 - Math.floor(more / 8) * 8; x < 46; x += 8) p.rect(x, y - 1, 1, 4, '#33242a');
  }
  /* the pool */
  full(p, 78, 26, '#6d5a6a');
  for (let y = 78; y < 91; y++)
    for (let x = 20; x < 176; x++) {
      const e = ((x - 98) / 78) ** 2 + ((y - 84) / 7) ** 2;
      if (e < 1) {
        const v = (y - 77) / 13;
        p.put(x, y, v < 0.3 ? '#3f8c96' : v < 0.62 ? '#55aaa8' : '#77c6b6');
        if (hash(Math.floor(x / 5) + y * 13) > 0.78) p.put(x, y, '#a9e6cc');
        if (Math.abs(x - 128 + Math.sin(y * 2) * 3) < 6 && y & 1) p.put(x, y, '#ffe3a8');
      }
    }
  /* ground in front: old slabs */
  for (let y = 89; y < B; y++)
    for (let x = L; x < R; x++) {
      const e = ((x - 98) / 80) ** 2 + ((y - 84) / 8.5) ** 2;
      if (e < 1) continue;
      const r = y < 95 ? 0 : 1,
        k = Math.floor((x + r * 13) / 24),
        c = mix('#8a7280', '#9d8490', hash(k + r * 9)),
        f = mod(x + r * 13, 24);
      p.put(
        x,
        y,
        f === 0 || y === 95 ? '#5b4a5e' : f === 1 || y === 96 ? '#b79ca2' : hash(x * 1.7 + y * 31) > 0.95 ? '#7c6674' : c,
      );
    }
  for (const [x, y, w, h, c] of [
    [22, 88, 17, 9, '#77697e'],
    [39, 91, 13, 6, '#8a7a8a'],
    [55, 92, 14, 6, '#74667a'],
    [146, 92, 15, 7, '#80708a'],
    [131, 93, 13, 5, '#6d6076'],
    [164, 91, 14, 8, '#8a7a8a'],
    [181, 88, 16, 10, '#74667a'],
  ])
    stone(p, x, y, w, h, c);
  /* stone lantern */
  const lx = 53;
  shadow(p, lx, 97, 20);
  p.block(lx - 6, 93, 13, 4, '#8b8296');
  p.block(lx - 2, 81, 5, 12, '#7d7488');
  p.block(lx - 5, 78, 11, 3, '#968ca0');
  p.block(lx - 4, 69, 9, 9, '#7d7488');
  p.rect(lx - 2, 71, 5, 5, '#ffd774');
  p.rect(lx - 1, 72, 3, 3, '#fff4c0');
  p.part(t => [5, 7, 9].forEach((h, j) => t.rect(lx - h, 66 + j, h * 2 + 1, 1, j ? '#756c82' : '#a89fb2')));
  p.block(lx - 1, 62, 3, 3, '#968ca0');
  p.glow(lx, 73, 34, 30, '#ffb04a', 0.65);
  /* bucket with a towel */
  shadow(p, 141, 101, 18);
  p.wood(134, 92, 14, 9, '#b87c48');
  p.rect(134, 95, 14, 1, '#ffd98a');
  p.part(t => {
    t.rect(135, 89, 9, 4, '#fff4e4');
    t.rect(135, 91, 9, 1, '#e8a0a0');
  });
  /* petals that have come down */
  for (const [x, y] of [
    [84, 86],
    [76, 90],
    [62, 95],
    [18, 96],
    [106, 82],
    [150, 87],
    [112, 98],
    [30, 99],
  ]) {
    p.rect(x, y, 2, 1, '#ffc4d8');
    p.put(x, y + 1, '#d87ca4');
  }
  return p;
}

/* ---- Nimbo: on top of the clouds ---- */
export function clouds(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#15143f', '#1d1c52', '#292766', '#38337b', '#4e418f', '#6d519e', '#9365a8', '#bd7fae'], 78);
  stars(p, 90, 62, ['#ffffff', '#b9b4f0', '#7a74c0'], 8);
  /* the milky way */
  for (let x = L; x < R; x++)
    for (let j = -9; j < 9; j++) {
      const y = 46 + T * 0.5 - x * 0.2 + j;
      if (hash(x * 3.3 + j * 17) > 0.9 + Math.abs(j) * 0.011) p.put(x, y, hash(x + j) > 0.6 ? '#d8ccff' : '#7f74c8');
    }
  const mx = 126,
    my = 29 + Math.round(T * 0.42);
  for (const [r, c] of [
    [27, '#8f86ff22'],
    [22, '#a79cff30'],
  ])
    p.ell(mx, my, r, r, c);
  for (let y = -15; y <= 15; y++)
    for (let x = -15; x <= 15; x++)
      if (x * x + y * y <= 232) {
        const far = Math.hypot(x - 3, y + 3);
        p.put(mx + x, my + y, far < 9 ? '#fffbe6' : far < 15.4 ? '#fdeebc' : '#ecd097');
      }
  for (const [x, y, r] of [
    [-5, -4, 3],
    [4, 5, 4],
    [-7, 6, 2],
    [6, -7, 2],
    [0, 10, 2],
  ]) {
    disc(p, mx + x, my + y, r, '#e8cd96');
    disc(p, mx + x + 1, my + y + 1, r - 1, '#f3dcab');
  }
  /* banks of cloud, one behind the other, piled up high to both sides; the light is that of the moon */
  const bank = (seed, base, gap, w, h, cols) => {
    for (let k = Math.floor((L - w / 2) / gap); k * gap < R + w / 2; k++) {
      const x = k * gap + hash(k + seed) * gap * 0.5,
        side = Math.min(1, Math.abs(x - 122) / 80);
      cumulus(
        p,
        x,
        base,
        w * (0.8 + hash(k * 3 + seed) * 0.5),
        h * (0.4 + side * 0.4 + hash(k * 5 + seed) * 0.4),
        cols,
        seed + k,
      );
    }
    for (let x = L; x < R; x++)
      for (let y = base - 2; y < 92; y++) p.put(x, y, cols[y - base > 4 + rough(x, seed, 12) * 4 ? 3 : 2]);
  };
  bank(3, 68, 44, 60, 26 - T * 0.34, ['#a489c6', '#7f6bb2', '#64579f', '#544c90']);
  bank(11, 80, 38, 52, 22 - T * 0.08, ['#dcbce0', '#b39cd4', '#8d7fc0', '#776bb0']);
  /* a mast with a dish on a cloud of its own */
  puff(
    p,
    [
      [34, 63, 7],
      [24, 69, 6],
      [44, 68, 6],
      [14, 71, 4],
      [54, 71, 4],
    ],
    ['#f3e2f6', '#cdbce6', '#9b8fcc', '#7269b0'],
    74,
  );
  p.part(t => {
    for (let y = 30; y < 62; y++) {
      const half = 1 + (y - 30) / 9;
      t.put(38 - half, y, '#d8d4f0');
      t.put(38 + half, y, '#8f8ac0');
      if (y % 6 === 0) t.rect(38 - half, y, half * 2, 1, '#b4aede');
      else t.put(38 - half + ((y % 6) / 6) * half * 2, y, '#8f8ac0');
    }
  });
  /* the dish: a round bowl that looks up to the left, held by an arm, with the receiver on a rod in front of it */
  p.block(35, 45, 5, 3, '#8f8ac0');
  const bowl = (t, r, c) => {
    for (let y = -11; y <= 11; y++)
      for (let x = -11; x <= 11; x++) {
        const u = (x + y * 0.62) / 1.177, // towards where it looks
          v = (y - x * 0.62) / 1.177;
        if ((u / (r * 0.62)) ** 2 + (v / r) ** 2 <= 1) t.put(28 + x, 44 + y, typeof c === 'function' ? c(u / r, v / r) : c);
      }
  };
  p.part(t => {
    bowl(t, 10, '#ffffff');
    bowl(t, 8.7, (u, v) =>
      Math.abs(v) < 0.07 || Math.abs(u) < 0.05
        ? '#b4aede'
        : u + v * 0.3 > 0.22
          ? '#efeafc'
          : u + v * 0.3 > -0.2
            ? '#cfc8ea'
            : '#9d95cc',
    );
  });
  p.part(t => {
    for (let i = 0; i < 9; i++) t.rect(20 + i, 36 + i, 2, 1, i < 5 ? '#d8d4f0' : '#6a639e');
    t.rect(18, 34, 4, 4, '#5de0ff');
    t.rect(18, 34, 2, 2, '#d8f8ff');
  });
  p.rect(38, 27, 1, 3, INK);
  p.rect(37, 25, 3, 3, '#ff5a6e');
  p.glow(38, 26, 8, 8, '#ff5a6e', 0.7);
  puff(
    p,
    [
      [38, 66, 6],
      [30, 67, 5],
      [47, 68, 5],
      [22, 69, 4],
      [55, 70, 3],
    ],
    ['#fbf0fb', '#dccdee', '#aca0d6', '#7d74b8'],
    73,
  );
  /* the cloud they stand on */
  const l = [];
  for (let i = 0; i < (R - L) / 10 + 2; i++)
    l.push([L + i * 10 - 4, 95 + hash(i + 4) * 3 - Math.min(9, Math.abs(L + i * 10 - 100) * 0.09), 8 + hash(i + 8) * 3]);
  puff(p, l, ['#ffffff', '#e8dff8', '#c1b4e4', '#968ccb'], B);
  for (let y = 92; y < B; y++)
    for (let x = L; x < R; x++) {
      const v = (y - 91) / 13;
      /* billows, each with its light from above and a soft shadow below */
      const row = Math.floor((y - 90) / 5),
        f = mod(x + row * 11 + rough(row * 9, 3, 5) * 9, 22) - 11,
        r = (y - 90 - row * 5) / 5 - (1 - (f / 11) ** 2) * 0.55,
        k = v * 0.5 + r * 0.55 + (th(x, y) - 0.5) * 0.22;
      p.put(x, y, k < 0.02 ? '#ffffff' : k < 0.42 ? '#e8dff8' : k < 0.72 ? '#d2c7ee' : '#b9addf');
    }
  for (let i = 0; i < across(20); i++)
    p.rect(along(hash(i + 70)), 94 + hash(i + 80) * 9, 5 + hash(i) * 9, 1, i % 2 ? '#ffffff' : '#b9addf');
  /* a socket in the cloud with a lamp, for a robot */
  shadow(p, 134, 96, 14);
  p.block(130, 91, 9, 5, '#5a5490');
  p.block(133, 77, 3, 14, '#8f8ac0');
  p.part(t => {
    t.ell(134, 72, 5, 5, '#aef0ff');
    t.ell(133, 71, 3, 3, '#f2fdff');
  });
  p.glow(134, 73, 36, 32, '#7fe0ff', 0.45);
  return p;
}

/* ---- Rollo: deep in the rainforest, by a waterfall ---- */
/* a big leaf from a stem: from (x, y) along (dx, dy), w wide, with cuts in its edge */
const leaf = (p, x, y, dx, dy, w, c, bend = 0, cuts = 0) =>
  p.part(t => {
    const [a, b, d, e] = tones(c),
      long = Math.hypot(dx, dy),
      n = Math.ceil(long * 1.6),
      nx = -dy / long,
      ny = dx / long;
    for (let k = 0; k <= n; k++) {
      const u = k / n,
        mx = x + dx * u,
        my = y + dy * u + bend * u * u,
        h = Math.sin(Math.min(1, u * 0.94 + 0.06) * Math.PI) ** 0.75 * w;
      for (let s = -h; s <= h; s += 0.5) {
        if (cuts && Math.abs(s) > h * 0.45 && (k + Math.round(Math.abs(s))) % cuts < 2) continue;
        const vein = (k + Math.round(Math.abs(s) * 1.2)) % 7 === 0;
        t.put(
          mx + nx * s,
          my + ny * s,
          vein ? (s < 0 ? b : a) : s < -h * 0.55 ? d : s < 0 ? mix(b, d, 0.5) : s > h * 0.6 ? a : b,
        );
      }
    }
    for (let k = 0; k <= n; k++) t.put(x + (dx * k) / n, y + (dy * k) / n + bend * (k / n) ** 2, e);
  }, '#10261f');
const orchid = (p, x, y, c) => {
  const [a, b, , e] = tones(c);
  p.part(t => t.art(x - 3, y - 2, ['.ee.bb.', 'eebebbb', '.bbyba.', '..byb..', '.bb.ba.'], { a, b, e, y: '#ffe27a' }), '#3a1538');
};
/* where it comes over the rock: higher up in a high picture */
export const brink = () => 25 + Math.round(T * 0.5);
export const waterfall = (p, f, from, to) => {
  for (let y = from; y < to; y++) {
    const h = 9 + (y - from) * 0.05 + rough(y, 4, 12) * 2,
      m = 141 + (rough(y, 3, 26) - 0.5) * 4;
    for (let x = Math.floor(m - h); x <= m + h; x++) {
      const d = Math.abs(x - m) / h,
        k = Math.floor((x - m) / 2),
        v = hash(k * 5.7 + Math.floor((y - f * 2 + hash(k) * 23) / 11));
      p.put(x, y, d > 0.86 ? '#6fb4c4' : v > 0.6 ? '#ffffff' : v > 0.28 ? '#cdf2f4' : '#93d6e2');
    }
  }
};
export function rainforest(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#d9f2b0', '#b9e4a4', '#93d09a', '#6fb98f', '#559f82', '#438a76'], 90, T);
  /* trees behind trees, paler the further away */
  const trunks = (seed, gap, w, c, top) => {
    for (let x = L - 6 - mod(L, gap); x < R + 6; x += gap * (0.7 + hash(x + seed) * 0.7)) {
      const k = w * (0.7 + hash(x * 2 + seed) * 0.6);
      for (let y = T; y < 90; y++) {
        const m = x + Math.sin(y / 19 + x) * 1.6,
          h = k + Math.max(0, y - 66) ** 1.5 * 0.035;
        p.rect(m - h, y, h * 2, 1, c);
        p.rect(m - h, y, Math.max(1, h * 0.5), 1, mix(c, '#e8ffc0', 0.18));
        /* bark and moss on those that are close */
        if (w > 2)
          for (let i = Math.ceil(-h) + 1; i < h; i++) {
            const k = hash(i * 7 + Math.floor((y + hash(i + x) * 9) / 6) * 3 + x);
            if (k > 0.72) p.put(m + i, y, mix(c, k > 0.9 ? '#a8e08a' : '#1c4c48', k > 0.9 ? 0.4 : 0.3));
          }
      }
      crown(p, x, T + top + hash(x + seed) * 8, 17, mix(c, '#5fc07a', 0.35), Math.floor(seed + x), 0.62);
    }
  };
  trunks(3, 25, 1.6, '#7fbd92', 10);
  for (let y = 40; y < 90; y++)
    for (let x = L; x < R; x++)
      if (y > 47 + rough(x, 15, 30) * 14) p.put(x, y, y > 66 + rough(x, 19, 24) * 10 ? '#b4e4b260' : '#b4e4b240');
  trunks(8, 34, 2.8, '#4b8c74', 3);
  /* sunbeams */
  for (let y = T; y < 88; y++)
    for (const [x, w] of [
      [52, 7],
      [70, 4],
      [98, 9],
    ])
      for (let i = 0; i < w + Math.max(0, y) * 0.06; i++)
        p.put(x + i - y * 0.32, y, y < 40 ? '#f4ffcf4c' : y < 66 ? '#f4ffcf36' : '#f4ffcf1e');
  /* the rock the water comes down from, in two steps, with moss on both */
  const step = brink() + (74 - brink()) * 0.45,
    cliff = x =>
      x < 113
        ? step + rough(x, 9, 9) * 5 + Math.max(0, 100 - x) * 2.2
        : brink() - 2 + rough(x, 17, 15) * 8 * (Math.abs(x - 141) < 14 ? 0 : 1);
  for (let x = 82; x < R; x++) {
    const top = Math.round(cliff(x)),
      moss = 3 + bump(x, 2, 3) * 5;
    for (let y = top; y < 90; y++) {
      if (y < top + moss) p.put(x, y, y === top ? '#b4e87a' : y < top + 2 ? '#7cc463' : '#4f9a55');
      else rock(p, x, y, '#55776f', 5);
    }
    /* what hangs down from it */
    if (hash(x * 1.3) > 0.8 && Math.abs(x - 141) > 13)
      for (let j = 0; j < 6 + hash(x) * 14; j++) p.put(x + (j > 5 ? 1 : 0), top + moss + j, j % 3 ? '#4f9a55' : '#8fd062');
  }
  /* the water */
  waterfall(p, 0, brink(), 84);
  for (let x = 130; x < 152; x++) p.rect(x, brink() - 1, 1, 2, x % 5 ? '#e4faff' : '#a8dfe8');
  /* the pool and its spray */
  for (let y = 80; y < 92; y++)
    for (let x = 70; x < R; x++) {
      if (((x - 146) / 74) ** 2 + ((y - 85) / 6.4) ** 2 > 1 && x < 146) continue;
      const v = (y - 80) / 12,
        l = hash(Math.floor((x + y * 5) / 6) + y * 17);
      p.put(x, y, l > 0.84 ? '#b8f0e4' : v < 0.35 ? '#2f8a90' : v < 0.7 ? '#3fa39c' : '#5cbcaa');
    }
  puff(
    p,
    [
      [128, 83, 4],
      [135, 81, 5],
      [142, 82, 6],
      [150, 81, 5],
      [156, 83, 4],
    ],
    ['#ffffff', '#f0fcff', '#cdeff4', '#a5dce4'],
    87,
  );
  /* forest floor */
  for (let x = L; x < R; x++) {
    const top = Math.round(88 + rough(x, 7, 18) * 3);
    for (let y = top; y < B; y++) {
      const v = (y - top) / 16 + (th(x, y) - 0.5) * 0.3,
        k = hash(x * 3.1 + y * 13);
      p.put(x, y, y === top ? '#b2e070' : v < 0.28 ? '#6db554' : v < 0.62 ? '#4b954c' : '#357844');
      if (k > 0.972) p.rect(x, y, 2, 1, k > 0.988 ? '#c8a050' : '#8fd062');
    }
    if (hash(x * 1.9) > 0.6) p.rect(x, top - 1 - hash(x) * 2, 1, 2, '#8fd062');
  }
  tufts(p, 40, 91, B - 2, ['#2f6c42', '#5aa84e', '#a4dc6c'], { seed: 5 });
  pebbles(p, 8, 92, B - 2, '#8a9a8c', { seed: 3 });
  /* a root as thick as an arm, and a log to sit on */
  shadow(p, 164, 98, 44);
  p.part(t => {
    for (let i = 0; i < 40; i++)
      for (let j = 0; j < 9; j++)
        t.put(
          143 + i,
          89 + j,
          j === 0
            ? '#a8d868'
            : j === 1
              ? '#6fb050'
              : (i * 3 + j * 11) % 17 < 2
                ? '#4a3228'
                : j < 4
                  ? '#a5764c'
                  : j < 7
                    ? '#835838'
                    : '#60402e',
        );
    t.ell(183, 93, 3, 4.3, '#e0b880');
    t.ell(183, 93, 1.6, 2.6, '#a87848');
    t.put(183, 93, '#e0b880');
  });
  for (const [x, k] of [
    [150, 0],
    [156, 1],
  ])
    p.part(t => {
      t.rect(x, 84 + k, 2, 5 - k, '#ffe8d0');
      t.rect(x - 2, 82 + k, 6, 2, '#ff7a5a');
      t.rect(x - 1, 81 + k, 4, 1, '#ffb08a');
      t.put(x, 82 + k, '#fff4e0');
    });
  /* vines from above */
  for (const [x, long, seed] of [
    [40, 38, 1],
    [58, 26, 4],
    [104, 21, 2],
    [116, 30, 6],
    [172, 40, 3],
    [L + 6, 44, 5],
  ]) {
    for (let y = T; y < long; y++) {
      const m = x + Math.sin(y / 9 + seed) * 2;
      p.put(m, y, '#1f4a38');
      p.put(m + 1, y, '#3f8a50');
      if (mod(y, 5) === seed % 5) {
        const s = y % 2 ? 1 : -1;
        p.rect(m + (s > 0 ? 2 : -3), y, 3, 2, '#5fb45a');
        p.rect(m + (s > 0 ? 2 : -3), y, 3, 1, '#96dc6e');
      }
    }
  }
  /* leaves in front, bigger than any of them */
  shadow(p, 24, 98, 46);
  leaf(p, 22, 97, -18, -34, 8, '#2f8a58', 6);
  leaf(p, 24, 97, 6, -46, 9, '#3a9c5c', 4, 9);
  leaf(p, 26, 97, 28, -30, 8, '#46ac5e', 10);
  leaf(p, 20, 98, -26, -14, 6, '#46ac5e', 8);
  leaf(p, 28, 98, 24, -10, 5, '#2f8a58', 8);
  orchid(p, 30, 82, '#e86ac0');
  orchid(p, 37, 87, '#f08ad0');
  orchid(p, 24, 88, '#c85ad8');
  leaf(p, R + 4, T + 26, -36, 6, 8, '#2f8a58', 14, 8);
  leaf(p, R + 4, T + 12, -46, 4, 8, '#3a9c5c', 12);
  leaf(p, L - 4, T + 6, 40, 4, 8, '#3a9c5c', 14, 9);
  leaf(p, L - 4, T + 18, 26, 4, 6, '#2f8a58', 14);
  return p;
}

/* ---- Gus: the village pond, where the sign means nothing ---- */
const cottage = (p, x, y, w, h, wall, roof, seed = 0) => {
  const [ra, rb, rd] = tones(roof);
  p.block(x + w * 0.68, y - h - 13, 5, 12, '#a5685a');
  p.rect(x + w * 0.68, y - h - 10, 5, 1, '#7c4a44');
  p.rect(x + w * 0.68, y - h - 7, 5, 1, '#7c4a44');
  plaster(p, x, y - h, w, h, wall, { seed: seed + 2 });
  p.part(t => {
    for (let j = 0; j < 11; j++)
      for (let i = -3 + (10 - j) * 0.75; i < w + 3 - (10 - j) * 0.75; i++)
        t.put(x + i, y - h - 9 + j, j % 3 === 2 ? ra : (Math.round(i) + (j / 3) * 2) % 4 < 1 ? ra : j < 4 ? rd : rb);
  });
  const dx = x + Math.round(w * (seed % 2 ? 0.16 : 0.62));
  p.part(t => {
    t.rect(dx, y - 11, 6, 11, '#7a4a38');
    t.rect(dx, y - 11, 2, 11, '#a86a4c');
  });
  p.put(dx + 4, y - 5, '#ffd45e');
  for (let q = x + 3; q < x + w - 6; q += 9)
    if (q + 5 < dx - 1 || q > dx + 7) {
      p.block(q, y - h + 5, 5, 5, '#8fd0ea');
      p.rect(q + 2, y - h + 5, 1, 5, '#fff8e8');
      p.rect(q - 1, y - h + 11, 7, 2, '#5aa84e');
      for (let i = 0; i < 3; i++) p.put(q + i * 2 + (seed & 1), y - h + 10, i % 2 ? '#ff7a8a' : '#ffd45e');
    }
};
export function pond(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#5cb4f0', '#78c4f4', '#98d5f7', '#b9e4f8', '#d9f1f4'], 66);
  const cl = ['#ffffff', '#ffffff', '#e4f1fa', '#c4e0f2'];
  high(p, cl);
  puff(
    p,
    [
      [70, 30, 5],
      [79, 27, 7],
      [89, 29, 6],
      [97, 32, 4],
      [62, 33, 3],
    ],
    cl,
    35,
  );
  puff(
    p,
    [
      [150, 25, 4],
      [157, 23, 5],
      [165, 25, 4],
    ],
    cl,
    28,
  );
  /* fields and hedges on the hills */
  const hill = (seed, base, up, long, c) => {
    for (let x = L; x < R; x++) {
      const top = Math.round(base - rough(x, seed, long) * up);
      for (let y = top; y < 84; y++)
        p.put(x, y, y === top ? mix(c, '#ffffc0', 0.4) : (x + (y - top) * 3) % 14 === 0 ? mix(c, '#205030', 0.16) : c);
    }
  };
  hill(4, 64, 18, 46, '#9fd492');
  hill(9, 70, 14, 38, '#7cc274');
  for (let x = L; x < R; x += 11 + hash(x) * 14) crown(p, x, 63 - hash(x + 4) * 3, 4, '#4f9f62', x);
  /* the village: a church and cottages */
  const c = Math.round(T * 0.2);
  p.block(110, 42 + c, 9, 28 - c, '#e4dcd0');
  p.rect(111, 60 + c, 7, 1, '#b8aca4');
  p.part(t => {
    for (let j = 0; j < 14; j++)
      t.rect(114 - j * 0.45, 28 + c + j, 1 + j * 0.9, 1, j % 3 === 2 ? '#4a5a80' : j * 0.45 < 1 ? '#8aa0c4' : '#6a80a8');
  });
  p.rect(114, 23 + c, 1, 5, INK);
  p.rect(113, 24 + c, 3, 1, INK);
  p.part(t => t.ell(114, 48 + c, 2.4, 2.4, '#fff8e4'));
  p.put(114, 47 + c, INK);
  p.put(114, 48 + c, INK);
  p.put(115, 48 + c, INK);
  for (let y = 55 + c; y < 66; y += 9) for (const x of [112, 116]) p.rect(x, y, 1, 4, '#5a7aa0');
  /* a windmill on the hill, further out */
  if (more > 24) {
    p.part(t => {
      const [a, b, d] = tones('#e8dcc8');
      for (let j = 0; j < 34; j++) {
        const h = 5 + j * 0.13;
        for (let i = -h; i <= h; i++) t.put(-52 + i, 38 + j, i < -h * 0.4 ? d : i > h * 0.45 ? a : b);
      }
      for (let j = 0; j < 6; j++) t.rect(-57 + 3 - j * 0.6, 32 + j, 5 + j * 1.2, 1, j > 4 ? '#5a3a34' : '#a8583c');
      t.rect(-54, 62, 5, 10, '#7a4a38');
      t.rect(-53, 46, 3, 4, '#5aa0c8');
    });
    for (const [i, j] of [
      [1, -1],
      [-1, -1],
      [1, 1],
      [-1, 1],
    ])
      p.part(t => {
        for (let k = 3; k < 17; k++) {
          t.rect(-52 + i * k, 38 + j * k, 2, 1, '#8a6a50');
          if (k > 5) t.rect(-52 + i * k + (i > 0 ? 2 : -3), 38 + j * k, 3, 1, k % 3 ? '#fff6e4' : '#d0c0aa');
        }
      });
    p.part(t => t.ell(-52, 38, 1.4, 1.4, '#5a3a34'));
  }
  for (let i = 0, x = 128; x < R + 6; i++, x += 37)
    cottage(p, x, 72, 27, 18 - (i % 2) * 2, i % 2 ? '#f2cf9c' : '#f6ead6', i % 2 ? '#c8603e' : '#a8583c', i + 1);
  cottage(p, 74, 71, 24, 15, '#f2d8a8', '#c8743e', 0);
  for (let i = 0, x = -30; x > L - 30; i++, x -= i === 1 ? 64 : 34)
    cottage(p, x, 72, 27, 17, i % 2 ? '#f6ead6' : '#f2cf9c', '#b8603e', i);
  /* hedge and the lawn */
  for (let x = L; x < R; x += 5) crown(p, x, 73 + hash(x) * 1.5, 4, '#4a9a52', x);
  full(p, 74, 30, '#79c25c');
  for (let y = 74; y < B; y++)
    for (let x = L; x < R; x++) {
      const v = (y - 74) / 30 + (th(x, y) - 0.5) * 0.16;
      p.put(x, y, v < 0.18 ? '#9ad868' : v < 0.55 ? '#80c85c' : v < 0.85 ? '#69b554' : '#559f4c');
      const k = hash(x * 2.7 + y * 19);
      if (k > 0.975) p.rect(x, y - 1, 1, 2, '#4a9448');
    }
  const water = (x, y) => ((x - 92) / 67) ** 2 + ((y - 84) / 9.5) ** 2 < 1;
  tufts(p, 58, 78, B - 1, ['#4a9448', '#62b052', '#c4ee84'], { seed: 7, skip: water });
  /* the pond */
  for (let y = 76; y < 93; y++)
    for (let x = 28; x < 156; x++) {
      const e = ((x - 92) / (62 + rough(y, 3, 5) * 3)) ** 2 + ((y - 84) / 7.4) ** 2;
      if (e >= 1) continue;
      const l = hash(Math.floor((x + y * 7) / 6) + y * 23),
        v = (y - 77) / 14;
      p.put(
        x,
        y,
        e > 0.86
          ? y < 84
            ? '#8a6a48'
            : '#d8c08a'
          : l > 0.88
            ? '#e4faff'
            : v < 0.35
              ? '#3f94cc'
              : v < 0.7
                ? '#58aedd'
                : '#7cc8e8',
      );
    }
  for (const [x, y] of [
    [60, 82],
    [73, 87],
    [122, 80],
    [134, 85],
  ]) {
    p.rect(x - 3, y, 7, 2, '#3f8f4c');
    p.rect(x - 3, y, 6, 1, '#7cd068');
    p.put(x + 1, y + 1, '#58aedd');
  }
  p.art(71, 84, ['.w.w.', 'wpwpw', '.pyp.'], { w: '#ffffff', p: '#ffb0cc', y: '#ffe27a' });
  /* reeds */
  const reeds = (x, y, n, seed) => {
    for (let i = 0; i < n; i++) {
      const q = x + i * 2.4,
        h = 12 + hash(i + seed) * 11,
        lean = (hash(i + seed + 8) - 0.5) * 5;
      p.line(
        [
          [q, y],
          [q + lean, y - h],
        ],
        i % 2 ? '#3f8a48' : '#5fae50',
      );
      if (i % 2 === 0) {
        p.rect(q + lean - 1, y - h - 5, 2, 6, '#7a4a2e');
        p.rect(q + lean - 1, y - h - 5, 1, 6, '#b0764a');
      }
    }
  };
  reeds(41, 90, 8, 3);
  reeds(140, 87, 6, 11);
  /* the sign */
  shadow(p, 164, 97, 12);
  p.block(163, 74, 2, 23, '#9a6a44');
  p.block(152, 55, 25, 21, '#fff8ea');
  p.part(t => {
    t.ell(164, 65, 8.4, 8.4, '#e03c36');
    t.ell(164, 65, 6.4, 6.4, '#ffffff');
  }, '#e03c36');
  p.art(
    158,
    60,
    [
      '..kk........',
      'okkk........',
      '..kk........',
      '..kk....kk..',
      '..kkkkkkkk..',
      '...kkkkkkk..',
      '...kkkkkk...',
      '....kkkk....',
      '.....k.k....',
      '....oo.oo...',
    ],
    { k: '#3a3444', o: '#f08a2c' },
  );
  for (let i = -5; i <= 5; i++) p.rect(164 + i, 65 + i, 1, 1, '#e03c36');
  /* a willow, with the bench below it */
  const wy = 24 + Math.round(T * 0.42),
    wx = 13;
  shadow(p, wx, 91, 26);
  p.part(t => {
    const [a, b, d] = tones('#7a5a44');
    for (let y = wy; y < 91; y++) {
      const h = 3.4 + Math.max(0, y - 80) ** 1.6 * 0.12 + Math.max(0, wy + 12 - y) * 0.2,
        m = wx + Math.sin(y / 13) * 1.4;
      for (let i = -h; i <= h; i++)
        t.put(m + i, y, hash(Math.round(i) * 3 + Math.floor(y / 7)) > 0.72 ? a : i < -h * 0.3 ? d : i > h * 0.4 ? a : b);
    }
  }, '#2c2020');
  /* its boughs hang down all around: the ones behind are darker */
  const strands = (n, wide, from, long, cols, seed) => {
    for (let k = 0; k < n; k++) {
      const u = (k / (n - 1)) * 2 - 1,
        x = wx + u * wide,
        top = from + u * u * 13,
        end = top + long * (0.62 + hash(k + seed) * 0.5) - (1 - Math.abs(u)) * long * 0.32;
      for (let y = Math.round(top); y < end; y++) {
        const m = x + u * Math.min(6, (y - top) * 0.3) + Math.sin(y / 9 + k * 2) * 1.1;
        p.put(m, y, cols[2]);
        if (mod(y + k, 3) < 2) p.rect(mod(y + k, 6) < 3 ? m - 1 : m, y, 2, 1, cols[y - top < long * 0.4 ? 0 : 1]);
      }
      p.put(x + u * 6, Math.round(end), cols[1]);
    }
  };
  const drop = 40 - T * 0.2;
  strands(24, 40, wy - 10, drop, ['#5a9c4c', '#4a8a46', '#3c763e'], 3);
  crown(p, wx, wy - 7, 32, '#7cbc52', 5, 0.4);
  strands(20, 43, wy - 9, drop + 5, ['#b4e47a', '#8cc85c', '#64a64c'], 9);
  /* a bench with a sandwich nobody is watching */
  const bx = 8;
  shadow(p, bx + 17, 98, 44);
  for (const x of [bx, bx + 32]) p.block(x, 78, 2, 20, '#5a5a6e');
  for (const y of [77, 82]) p.wood(bx - 3, y, 40, 3, '#b87a48');
  p.wood(bx - 4, 88, 42, 4, '#c88850');
  p.part(t => {
    t.rect(bx + 17, 83, 11, 2, '#f2c880');
    t.rect(bx + 18, 82, 9, 1, '#fbe2a8');
    t.rect(bx + 17, 85, 11, 1, '#6fc05c');
    t.rect(bx + 17, 86, 11, 2, '#e8b468');
  });
  for (const [x, y, c] of [
    [118, 97, '#ffffff'],
    [126, 101, '#ffe27a'],
    [62, 100, '#ffffff'],
    [148, 100, '#ff9ab8'],
    [180, 95, '#ffffff'],
    [76, 96, '#ffe27a'],
  ]) {
    p.rect(x - 1, y, 3, 1, c);
    p.rect(x, y - 1, 1, 3, c);
    p.put(x, y, '#f0a030');
  }
  return p;
}

/* ---- Moby: a harbour with a lighthouse ---- */
/* where the light is */
export const lantern = () => ({ x: 151, y: 27 + Math.round(T * 0.42) });
export function harbour(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#4a8fd8', '#6aa8e4', '#90c2ee', '#b8d9f2', '#e2e6e8', '#fbe4c4', '#ffd8a4'], 64);
  const cl = ['#fffaf0', '#fff0e0', '#e0dcec', '#b4c4e4'];
  high(p, cl);
  puff(
    p,
    [
      [20, 40, 5],
      [30, 36, 8],
      [42, 38, 7],
      [52, 42, 4],
      [10, 43, 4],
    ],
    cl,
    46,
  );
  puff(
    p,
    [
      [104, 29, 4],
      [112, 26, 6],
      [121, 28, 5],
    ],
    cl,
    32,
  );
  /* far coast */
  for (let x = L; x < R; x++) {
    const h = Math.max(0, rough(x, 6, 34) * 13 - 2.5);
    for (let j = 0; j < h; j++) p.put(x, 63 - j, j > h - 2 ? '#b4cfe4' : '#8fb2d4');
  }
  /* sea */
  for (let y = 64; y < B; y++)
    for (let x = L; x < R; x++) {
      const v = (y - 64) / 26 + (th(x, y) - 0.5) * 0.14,
        l = hash(Math.floor((x + y * 9) / (4 + (y - 60) * 0.22)) + y * 19);
      p.put(
        x,
        y,
        y === 64
          ? '#e8f0e8'
          : l > 0.87
            ? v < 0.4
              ? '#a8daf0'
              : '#6fc4e0'
            : v < 0.25
              ? '#4a98cc'
              : v < 0.6
                ? '#3480bc'
                : v < 0.9
                  ? '#286aa8'
                  : '#1f5894',
      );
    }
  /* a cutter under sail, and two gulls */
  p.ox -= 38;
  p.part(t => {
    t.poly(
      [
        [84, 64],
        [104, 64],
        [100, 70],
        [87, 70],
      ],
      '#3a6a5a',
    );
    t.rect(85, 65, 18, 1, '#f2ead8');
    t.rect(94, 40, 1, 24, '#7a4a34');
    for (let j = 0; j < 20; j++) {
      t.rect(96, 42 + j, 1 + j * 0.42, 1, j % 6 === 5 ? '#c8503c' : '#ec7a54');
      if (j > 4) t.rect(93 - j * 0.42, 42 + j, j * 0.42, 1, '#fff2dc');
    }
  });
  p.rect(86, 67, 16, 1, '#2a5046');
  p.rect(88, 69, 12, 1, '#2a5046');
  for (const x of [89, 93, 97]) p.put(x, 66, '#f2ead8');
  for (const j of [9, 14, 19]) p.rect(93 - j * 0.42, 42 + j, j * 0.42, 1, '#d8c8b8');
  p.rect(94, 37, 4, 2, '#e8483c');
  p.rect(82, 71, 24, 1, '#cdeef8');
  p.ox += 38;
  /* a buoy further out */
  if (more)
    p.part(t => {
      for (let j = 0; j < 9; j++) t.rect(-34 - j * 0.4, 62 + j, 3 + j * 0.8, 1, j > 2 && j < 6 ? '#ffffff' : '#e2503e');
      t.rect(-40, 71, 15, 2, '#a83a38');
      t.rect(-33, 59, 1, 3, '#ffe27a');
    });
  /* the rock with the lighthouse */
  for (let x = 120; x < R; x++) {
    const top = 76 - Math.sin(Math.min(1, (x - 120) / 28) * Math.PI * 0.5) * 17 + rough(x, 9, 8) * 5;
    for (let y = Math.round(top); y < 90; y++) {
      const d = y - top;
      if (d < 3 + bump(x, 4, 3) * 3) p.put(x, y, d < 1 ? '#cdea8c' : d < 2 ? '#94c868' : '#6ba658');
      else rock(p, x, y, y > 86 ? '#55525f' : '#8a7e86', 3, 14, 9);
    }
  }
  for (let x = 118; x < R; x++) if (hash(x) > 0.25) p.rect(x, 89 + (hash(x * 2) > 0.5 ? 1 : 0), 1, 2, '#e8faff');
  /* the higher the picture, the higher the tower */
  const { x: lx, y: ly } = lantern();
  p.part(t => {
    for (let y = ly + 5; y < 63; y++) {
      const h = 5 + (y - ly - 5) * (T < -30 ? 0.055 : 0.08),
        red = mod(Math.floor((62 - y) / 7), 2) === 1;
      for (let i = -h; i <= h; i++) {
        const u = i / h,
          k = u < -0.55 ? 0 : u < -0.1 ? 1 : u < 0.5 ? 2 : 3;
        t.put(lx + i, y, (red ? ['#ff9478', '#ee6050', '#d8423e', '#9c2a3a'] : ['#ffffff', '#fbf4e8', '#ece2d8', '#bcb0c0'])[k]);
      }
    }
  });
  for (let y = 41 - Math.floor((41 - ly - 9) / 14) * 14; y < 50; y += 14) {
    p.block(lx - 1, y, 3, 4, '#3a4a70');
    p.put(lx - 1, y, '#8fb0dc');
  }
  p.block(lx - 2, 53, 5, 9, '#3a5a80');
  p.put(lx + 1, 58, '#ffd45e');
  /* the gallery with its rail, the lamp, and a copper roof */
  p.block(lx - 8, ly + 3, 17, 2, '#4a5474');
  for (let x = lx - 8; x < lx + 10; x += 4) p.rect(x, ly, 1, 3, '#2c3450');
  p.rect(lx - 8, ly - 1, 17, 1, '#2c3450');
  p.part(t => {
    t.rect(lx - 4, ly - 4, 9, 7, '#ffe89a');
    t.rect(lx - 1, ly - 4, 3, 7, '#fffbe0');
    t.rect(lx - 5, ly - 6, 11, 2, '#c43a3c');
    t.rect(lx - 4, ly - 8, 9, 2, '#e25a4c');
    t.rect(lx - 2, ly - 9, 5, 1, '#ff9478');
    t.rect(lx, ly - 12, 1, 3, '#4a5474');
  });
  /* the keeper's house, and somebody else's further on */
  const house = (x, w, wall, roof) => {
    const [a, b, d] = tones(roof);
    p.block(x + w - 8, 38, 5, 9, '#a5685a');
    plaster(p, x, 50, w, 13, wall, { seed: x });
    p.part(t => {
      for (let j = 0; j < 9; j++)
        for (let i = -3 + (8 - j) * 0.6; i < w + 3 - (8 - j) * 0.6; i++)
          t.put(x + i, 42 + j, j % 3 === 2 ? a : mod(Math.round(i) + j, 5) ? (j < 3 ? d : b) : a);
    });
    for (let q = x + 4; q < x + w - 12; q += 10) {
      p.block(q, 54, 4, 4, '#8fd0ea');
      p.put(q, 54, '#e4f8ff');
    }
    p.block(x + w - 8, 54, 5, 9, '#3a6a86');
  };
  house(172, 28, '#f6efe2', '#6476a4');
  if (more > 24) {
    house(220, 32, '#f2cf9c', '#b8603e');
    for (let x = 201; x < 218; x += 5) p.block(x, 57, 1, 6, '#f4f0e4');
    p.rect(200, 59, 18, 1, '#f4f0e4');
    tree(p, 270, 64, 36, 15, '#5aa04e', { seed: 4 });
  }
  /* a jetty: posts first, then the boards */
  for (let x = 12 - Math.ceil(more / 34) * 34; x < R; x += 34) {
    p.wood(x, 80, 5, 24, '#7a5440');
    p.rect(x, 80, 5, 2, '#f4f0e4');
    p.rect(x, 82, 5, 1, '#a8a0a8');
  }
  for (let y = 90; y < B; y++)
    for (let x = L; x < R; x++) {
      const q = 97 + (x - 97) / (1 + (y - 90) * 0.02),
        k = Math.floor((q + 400) / 11),
        f = (q + 400) % 11,
        c = mix('#a87c58', '#c09468', hash(k));
      p.put(
        x,
        y,
        y === 90
          ? '#e0b88a'
          : y > 101
            ? y === 102
              ? '#4a3038'
              : '#6a4840'
            : f < 1
              ? '#5f4038'
              : f < 2
                ? '#d4ab7c'
                : hash(k * 9 + Math.floor(y / 2) * 5 + Math.floor(q)) > 0.93
                  ? '#8e6448'
                  : c,
      );
      if (y === 92 && f > 5 && f < 6) p.put(x, y, '#5f4038');
    }
  full(p, 89, 1, INK);
  /* rope from post to post, a life ring, crates with fish */
  for (let a = 14 - Math.ceil(more / 34) * 34; a < R; a += 34)
    for (let i = 0; i <= 34; i++) {
      const y = 84 + Math.sin((i / 34) * Math.PI) * 4;
      p.put(a + i, y, i % 3 ? '#e4cc98' : '#a88858');
      p.put(a + i, y + 1, '#6a4a40');
    }
  shadow(p, 32, 98, 40);
  p.wood(15, 82, 20, 15, '#b8824e', 5);
  p.wood(30, 88, 18, 9, '#a06c42', 4);
  p.art(33, 83, ['..bbb...b.', '.bbbbb.bb.', 'bkbbbbbbb.', '.wwwwb.bb.', '..www...b.'], { b: '#6a9ac8', w: '#dceaf4', k: INK });
  p.part(t => {
    t.ell(22, 76, 6.4, 6.4, '#fffaf0');
    for (let y = -7; y <= 7; y++)
      for (let x = -7; x <= 7; x++)
        if (x * x + y * y <= 42 && (Math.abs(x) < 2 || Math.abs(y) < 2)) t.put(22 + x, 76 + y, '#e8503f');
  });
  p.part(t => t.ell(22, 76, 2.4, 2.4, '#c8dcea'));
  /* anchor */
  p.ox += 17;
  shadow(p, 146, 98, 22);
  p.part(t => {
    const c = '#5f6a88';
    t.rect(145, 78, 3, 19, c);
    t.rect(140, 82, 13, 2, c);
    t.ell(146, 76, 3, 3, c);
    for (let i = -9; i <= 9; i++) t.rect(146 + i, 97 - (i * i) / 13, 1, 3, c);
    t.rect(135, 88, 4, 2, c);
    t.rect(154, 88, 4, 2, c);
    t.rect(145, 79, 1, 17, '#a4b0cc');
    t.rect(140, 82, 13, 1, '#a4b0cc');
  });
  p.rect(146, 76, 1, 1, '#c8dcea');
  p.ox -= 17;
  /* a coil of rope */
  p.ox += 9;
  shadow(p, 178, 99, 20);
  for (let j = 0; j < 3; j++)
    p.part(t => {
      t.ell(178, 96 - j * 3, 8 - j, 2.4, '#dcc08a');
      for (let i = -7; i < 8; i += 3) t.rect(178 + i, 96 - j * 3, 1, 2, '#a88858');
    });
  p.ell(178, 89.5, 3.6, 1, '#4a3038');
  p.ox -= 9;
  return p;
}

/* ---- Nook: a street of small houses when the lamps come on ---- */
/* a high picture gives the houses more floors: how many rows they are higher, one by one */
export const floors = i => Math.round((-T / 12) * (0.28 + hash(i + 3) * 0.3)) * 12;
export function street(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#1c2458', '#26306c', '#363e80', '#504e94', '#7a62a0', '#ac7aa2', '#dc9a9c'], 78);
  stars(p, 46, 44, ['#ffffff', '#b8c0f0', '#7078b8'], 31);
  for (let y = -6; y <= 6; y++)
    for (let x = -6; x <= 6; x++)
      if (x * x + y * y <= 40 && (x - 3) ** 2 + (y + 2) ** 2 > 28) p.put(106 + x, 20 + Math.round(T * 0.5) + y, '#fff0c8');
  full(p, 78, 9, '#3f3c78');
  /* roofs behind */
  for (let x = L - mod(L, 23), i = 0; x < R; i++, x += 15 + Math.round(hash(i + 3) * 9)) {
    const h = 20 + hash(i + 2) * 12 - T * 0.5;
    p.rect(x, 78 - h, 17, h, '#3f3c78');
    for (let j = 0; j < 8; j++) p.rect(x + 8 - j - 1, 70 - h + j, j * 2 + 3, 1, '#35326c');
    if (i % 2) p.rect(x + 11, 68 - h, 3, 7, '#35326c');
    for (let y = 82 - h; y < 72; y += 6)
      for (let q = 3; q < 14; q += 6) if (hash(q + y + i) > 0.5) p.rect(x + q, y, 2, 3, '#e8b070');
  }
  /* the houses of the street. how: gable 0, steps 1, flat with a rim 2 */
  const house = (x, w, h, c, roof, how, seed) => {
    const top = 86 - h,
      [, , , e] = tones(c),
      m = x + w / 2 - 0.5;
    if (how === 0) {
      p.block(x + w - 8, top - 12, 4, 11, '#8a5a68');
      p.part(t => {
        const n = Math.ceil(w / 2) + 2;
        for (let j = 0; j < n; j++)
          t.rect(m - j, top - n + j + 1, j * 2 + 1, 1, j < 2 || j % 3 === 2 ? mix(roof, '#fff0cf', 0.25) : roof);
      });
    }
    if (how === 1)
      p.part(t => {
        for (let j = 0; j < 4; j++) t.rect(x + j * 3, top - 3 - j * 3, w - j * 6, 4, j === 3 ? e : c);
        for (let j = 0; j < 4; j++) t.rect(x + j * 3, top - 3 - j * 3, w - j * 6, 1, '#fff4e0');
      });
    p.block(x, top, w, h, c);
    if (how === 2) {
      p.block(x - 1, top - 3, w + 2, 3, roof);
      for (let q = x; q < x + w; q += 3) p.rect(q, top - 2, 1, 2, mix(roof, INK, 0.4));
    }
    const lit = k => hash(seed * 9 + k) > 0.28;
    const n = Math.max(2, Math.floor((w - 2) / 9)),
      gap = (w - n * 5) / (n + 1);
    let k = 0;
    for (let y = top + 5; y < 68; y += 12)
      for (let i = 0; i < n; i++) {
        const q = Math.round(x + gap + i * (5 + gap)),
          on = lit(k++);
        p.block(q, y, 5, 7, on ? '#ffcf74' : '#4a5a94');
        p.rect(q, y, 5, 2, on ? '#fff0b8' : '#6f84bc');
        p.rect(q + 2, y, 1, 7, '#fff4e0');
        p.rect(q, y + 3, 5, 1, '#fff4e0');
        p.rect(q - 1, y + 8, 7, 1, '#fff4e0');
        if (on) p.glow(q + 2, y + 4, 9, 9, '#ffb85a', 0.5);
      }
    const d = Math.round(x + gap),
      sh = Math.round(x + w - gap - 8);
    p.part(t => {
      t.rect(d, 73, 6, 13, mix(roof, '#2a4a80', 0.35));
      t.rect(d, 73, 6, 3, '#ffd884');
      t.rect(d, 73, 1, 13, mix(roof, '#fff0cf', 0.4));
    });
    p.put(d + 4, 80, '#ffe27a');
    if (w > 20) {
      p.block(sh, 74, 8, 8, '#ffcf74');
      p.rect(sh, 74, 8, 2, '#fff0b8');
      p.rect(sh + 4, 74, 1, 8, '#fff4e0');
      p.part(t => {
        for (let i = -1; i < 9; i++)
          t.rect(sh + i, 71, 1, 3 + (Math.floor((i + 1) / 2) % 2 ? 0 : 1), Math.floor((i + 1) / 2) % 2 ? '#fff4e0' : '#e0584a');
      });
      p.rect(sh - 1, 83, 10, 2, '#4a8a5c');
      for (let i = 0; i < 4; i++) p.put(sh + i * 2.5, 82, i % 2 ? '#ff8fb0' : '#ffe27a');
      p.glow(sh + 4, 79, 16, 13, '#ffb85a', 0.45);
    }
  };
  const ROW = [
    [25, 38, '#c86a6a', '#5a3a68', 0],
    [23, 46, '#5f8aa8', '#e8dcc8', 1],
    [28, 34, '#e0a868', '#8a4a4c', 0],
    [22, 42, '#8a6aa8', '#e4d4d0', 2],
    [26, 36, '#6a9a84', '#a85a50', 0],
    [24, 47, '#d8867a', '#f0e0d0', 1],
    [27, 38, '#7484b8', '#4a3a6c', 0],
  ];
  const total = ROW.reduce((a, r) => a + r[0] + 1, 0);
  for (let s = -2 - Math.ceil(more / total); s <= 2 + Math.ceil(more / total); s++) {
    let x = 4 + s * total;
    ROW.forEach(([w, h, c, roof, how], i) => {
      if (x + w + 6 > L && x - 6 < R) house(x, w, h + floors(i), c, roof, how, i + 1);
      x += w + 1;
    });
  }
  /* pavement, kerb, cobbles */
  full(p, 86, 5, '#8a7f9c');
  full(p, 86, 1, '#b4a8c0');
  for (let x = L - mod(L, 12); x < R; x += 12) p.rect(x, 87, 1, 4, '#665c80');
  full(p, 91, 2, '#c0b4c8');
  full(p, 92, 1, '#574e74');
  for (let y = 93; y < B; y++)
    for (let x = L; x < R; x++) {
      const r = Math.floor((y - 93) / 4),
        f = mod(x + r * 4, 8),
        g = (y - 93) % 4,
        k = hash(Math.floor((x + r * 4) / 8) * 5 + r * 11);
      p.put(x, y, f === 7 || g === 3 ? '#3c3660' : g === 0 && f > 0 && f < 6 ? '#8a80a8' : mix('#5f5684', '#736a98', k));
    }
  /* lamp */
  const lamp = x => {
    shadow(p, x, 97, 12);
    p.block(x - 3, 94, 7, 3, '#3a3c5c');
    p.block(x, 50, 1, 44, '#4a4e74');
    p.block(x - 1, 70, 3, 2, '#5a5f88');
    p.part(t => {
      t.rect(x - 3, 40, 7, 9, '#ffd874');
      t.rect(x - 1, 41, 3, 7, '#fffbe0');
      t.rect(x - 4, 38, 9, 2, '#4a4e74');
      t.rect(x - 2, 36, 5, 2, '#4a4e74');
      t.rect(x - 3, 49, 7, 1, '#4a4e74');
    });
    p.glow(x, 45, 26, 26, '#ffc060', 0.5, 9);
    p.glow(x, 97, 36, 7, '#ffc060', 0.45);
  };
  lamp(148);
  for (let x = 148 - 130; x > L; x -= 130) if (x < 0) lamp(x);
  /* post box */
  shadow(p, 172, 98, 18);
  p.block(169, 92, 6, 6, '#7a2f44');
  p.part(t => {
    const [a, b, d, e] = tones('#e0483f');
    for (let j = 0; j < 19; j++) {
      const h = j < 4 ? 3 + j : 7;
      t.rect(172 - h, 73 + j, h * 2 + 1, 1, b);
      t.rect(172 - h, 73 + j, 2, 1, d);
      t.rect(172 + h - 1, 73 + j, 2, 1, a);
      if (j < 2) t.rect(172 - h + 1, 73 + j, h, 1, e);
    }
  });
  p.rect(168, 80, 9, 2, INK);
  p.rect(168, 82, 9, 1, '#ff9a86');
  p.rect(169, 85, 7, 4, '#fff4e0');
  p.rect(170, 86, 5, 1, '#a89cb8');
  /* a little tree in a tub, and a bicycle against the wall */
  shadow(p, 30, 98, 26);
  p.block(29, 78, 2, 11, '#6a4648');
  crown(p, 30, 68, 9, '#3f8a70', 6);
  p.wood(22, 88, 17, 9, '#a8705a', 3);
  for (const [x, y] of [
    [25, 66],
    [33, 70],
    [30, 62],
    [36, 64],
    [27, 72],
  ])
    p.rect(x, y, 1, 1, '#ffe27a');
  const wheel = x =>
    p.part(t => {
      for (let i = 0; i < 40; i++) t.put(x + Math.cos((i / 40) * 6.283) * 6, 90 + Math.sin((i / 40) * 6.283) * 6, '#c4bcd4');
    });
  wheel(52);
  wheel(70);
  const F = '#5ad0c0';
  p.part(t => {
    t.line(
      [
        [52, 90],
        [57, 81],
        [67, 81],
        [61, 90],
        [52, 90],
      ],
      F,
    );
    t.line(
      [
        [57, 81],
        [61, 90],
      ],
      F,
    );
    t.line(
      [
        [66, 77],
        [70, 90],
      ],
      F,
    );
    t.rect(54, 79, 5, 2, '#7a4a3a');
    t.rect(63, 76, 5, 1, '#e8e0f0');
  });
  return p;
}
