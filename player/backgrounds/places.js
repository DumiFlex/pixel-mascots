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
  disc,
  full,
  high,
  hash,
  mix,
  mod,
  puff,
  rough,
  shadow,
  sheet,
  sky,
  stars,
  stone,
  th,
  tones,
} from './brushes.js';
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
  /* the big mountain */
  for (let x = 24; x < 168; x++) {
    const d = Math.abs(x - 92),
      top = 26 + Math.max(0, d - 5) * 0.62 + Math.max(0, d - 30) * 0.12 * -1 + bump(x, 3, 5) * 1.6;
    for (let y = Math.round(top); y < 76; y++) {
      const right = x - 92 > (y - 26) * 0.1 + (bump(y, 8, 4) - 0.5) * 7,
        snow = y < 40 + (bump(x, 5, 4) - 0.5) * 11;
      p.put(x, y, snow ? (right ? '#ffe3d8' : '#c6aad6') : right ? '#9a74a8' : '#735c9c');
    }
  }
  /* mist, woods */
  for (let y = 58; y < 76; y++) for (let x = L; x < R; x++) if (th(x, y) < ((y - 58) / 18) * 0.7) p.put(x, y, '#e6a3a6');
  const pines = (seed, base, high, c, step) => {
    for (let x = L - 4 - mod(L, 7); x < R + 6; x += step + hash(x + seed) * step) {
      const h = high * (0.65 + hash(x * 3 + seed) * 0.5);
      for (let j = 0; j < h; j++) {
        const v = (j % 5) * 0.55 + j * 0.2;
        p.rect(x - v, base - h + j, v * 2 + 1, 1, c);
        p.rect(x - v, base - h + j, Math.max(1, v), 1, mix(c, '#17131c', 0.2));
      }
    }
    full(p, base - 2, 6, c);
  };
  pines(2, 73, 15, '#6d4f86', 5);
  pines(9, 76, 13, '#4c3f70', 6);
  /* bathhouse on the right */
  const hx = 142;
  p.wood(hx, 46, 56 + more, 34, '#6e4433', 0);
  for (let x = hx; x < R; x += 13) p.rect(x, 46, 2, 34, '#472b28');
  for (const x of [hx + 4, hx + 17]) {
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
      for (let q = x; q < R; q++)
        t.put(q, 34 + j, j > 10 ? '#2a2440' : (q + (j >> 2) * 2) % 5 === 0 ? '#332d50' : j % 4 === 0 ? '#6a6796' : '#4a4672');
    }
  });
  p.glow(hx + 14, 62, 34, 26, '#ffb35a', 0.5);
  p.glow(hx + 41, 70, 28, 24, '#ffb35a', 0.5);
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
  /* a maple branch reaches in from above */
  p.line(
    [
      [L, 20],
      [0, 20],
      [14, 24],
      [30, 22],
      [46, 27],
    ],
    '#3b2530',
  );
  p.line(
    [
      [L, 21],
      [0, 21],
      [14, 25],
      [30, 23],
    ],
    '#5a3838',
  );
  p.line(
    [
      [14, 24],
      [24, 32],
    ],
    '#3b2530',
  );
  for (let i = 0; i < 74 + more; i++) {
    const x = i < 74 ? hash(i + 2) * 52 - 3 : hash(i + 2) * L,
      y = 22 + (hash(i + 90) - 0.5) * 17 + (x > 34 ? 3 : 0),
      c = ['#e0452f', '#f2703a', '#b8303a', '#ff9a4a'][i % 4];
    p.rect(x - 1, y, 3, 1, c);
    p.put(x, y - 1, c);
    p.put(x, y + 1, mix(c, INK, 0.3));
  }
  for (const [x, y] of [
    [66, 58],
    [76, 90],
    [150, 87],
    [112, 98],
    [30, 99],
  ]) {
    p.rect(x, y, 2, 1, '#f2703a');
    p.put(x, y + 1, '#b8303a');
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
      const y = 46 - x * 0.2 + j;
      if (hash(x * 3.3 + j * 17) > 0.9 + Math.abs(j) * 0.011) p.put(x, y, hash(x + j) > 0.6 ? '#d8ccff' : '#7f74c8');
    }
  const mx = 148,
    my = 38;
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
  /* far heaps of cloud, light from the moon */
  const heap = (seed, base, r, up, cols) => {
    for (let row = 0; row < 3; row++) {
      const l = [];
      for (let i = 0; i <= (R - L + 24) / 14; i++) {
        const x = L - 12 + (i + (row % 2) * 0.5) * 14 + (hash(i + seed + row * 9) - 0.5) * 7,
          k = rough(x, seed, 40);
        l.push([x, base - k * up * (1 - row * 0.36), r * (0.65 + hash(i * 3 + seed + row) * 0.75) * (1 + row * 0.12)]);
      }
      puff(
        p,
        l.sort((a, b) => a[1] - b[1]),
        cols,
        HIGH,
        0.42,
        -0.86,
      );
    }
  };
  heap(3, 76, 9, 30, ['#a98cc4', '#8570b4', '#66599f', '#4f4888']);
  heap(11, 88, 11, 26, ['#d6b6dc', '#ab95d0', '#8073b8', '#625a9f']);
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
    0.62,
    -0.72,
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
  p.part(t => {
    for (let i = 0; i < 12; i++)
      t.rect(23 + i * 0.75, 35 + i, 12 - i * 0.4 - Math.abs(i - 5) * 0.8, 1, i < 5 ? '#ffffff' : '#c8c4ea');
  });
  p.line(
    [
      [29, 40],
      [22, 34],
    ],
    '#e8e4ff',
  );
  p.rect(21, 33, 2, 2, '#5de0ff');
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
    0.42,
    -0.86,
  );
  /* the cloud they stand on */
  const l = [];
  for (let i = 0; i < (R - L) / 10 + 2; i++)
    l.push([L + i * 10 - 4, 95 + hash(i + 4) * 3 - Math.min(9, Math.abs(L + i * 10 - 100) * 0.09), 8 + hash(i + 8) * 3]);
  puff(p, l, ['#ffffff', '#e8dff8', '#c1b4e4', '#968ccb'], B, 0.5, -0.82);
  for (let y = 92; y < B; y++)
    for (let x = L; x < R; x++) {
      const v = (y - 91) / 13;
      p.put(x, y, v + (th(x, y) - 0.5) * 0.35 < 0.45 ? '#e8dff8' : '#cdc1ea');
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

/* ---- Salty: a cave with a lava fall ---- */
/* where the nearer rock leaves the view free */
const ledge = (x, y) => {
  const roof =
      9 +
      T * 0.8 +
      rough(x, 4, 26) * 13 +
      Math.max(0, 1 - Math.abs(mod(x + 9, 27) - 13) / (4 + hash(Math.floor((x + 9) / 27)) * 5)) *
        (10 + hash(Math.floor((x + 9) / 27) + 4) * 17),
    side = L + 12 + rough(y, 12, 20) * 15,
    rside = R - 7 - rough(y, 15, 18) * 12;
  const floor = 71 + rough(x, 21, 22) * 9;
  return y > roof && x > side && x < rside && y < floor;
};
const fx = 132,
  wide = y => 9 + rough(y, 5, 13) * 4 + y * 0.03,
  mid = y => fx + (rough(y, 9, 24) - 0.5) * 9;
export const lavafall = (p, f) => {
  for (let y = T; y < (f ? 77 : 84); y++) {
    const m = mid(y),
      h = wide(y);
    for (let x = Math.floor(m - h - 2); x <= m + h + 2; x++) {
      if (f && !ledge(x, y)) continue;
      const d = Math.abs(x - m) / h;
      if (d > 1) {
        p.put(x, y, '#1a0f1a');
        continue;
      }
      const flow = hash(Math.floor((x - m) / 2) * 5.3 + Math.floor((y - f + hash(Math.floor((x - m) / 2)) * 20) / 9));
      p.put(
        x,
        y,
        d > 0.82
          ? '#a8261c'
          : d > 0.6
            ? flow > 0.6
              ? '#ff7a24'
              : '#dd451c'
            : flow > 0.72
              ? '#fff0a4'
              : flow > 0.34
                ? '#ffb636'
                : '#ff8424',
      );
    }
  }
};
export function cave(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  full(p, T, B - T, '#241a30');
  const wall = (seed, base, c, scale, hole) => {
    for (let y = T; y < B; y++)
      for (let x = L; x < R; x++) {
        if (hole(x, y)) continue;
        const gx = Math.floor((x + Math.floor(y / scale) * 7 + rough(y, seed, 9) * 6) / (scale * 1.7)),
          gy = Math.floor((y + rough(x, seed + 2, 14) * 8) / scale),
          v = hash(gx * 13 + gy * 7 + seed),
          fy = (y + rough(x, seed + 2, 14) * 8) / scale - gy;
        p.put(
          x,
          y,
          fy < 0.14
            ? mix(c, '#d8a0c0', 0.2 + v * 0.12)
            : fy > 0.86
              ? mix(c, '#0d0714', 0.42)
              : mix(c, v > 0.5 ? '#6a4a6e' : '#0f0918', v > 0.5 ? (v - 0.5) * 0.5 : (0.5 - v) * 0.5),
        );
      }
  };
  wall(2, 0, '#46304f', 11, () => false);
  /* the fall and where it comes from */
  lavafall(p, 0);
  /* a nearer ledge with ends of rock from the roof */
  wall(6, 0, '#352440', 9, ledge);
  /* lake of lava */
  for (let y = 77; y < 91; y++)
    for (let x = L; x < R; x++) {
      const v = Math.sin(x / 9 + y * 1.9) + Math.sin(x / 4.3 - y * 1.1) * 0.6,
        near = Math.abs(x - fx) < 20 - (y - 77) * 0.3;
      p.put(
        x,
        y,
        y < 78 ? '#ffe08a' : v > 0.85 || (near && y < 82) ? '#ffe694' : v > 0.05 ? '#ff9a2c' : v > -0.8 ? '#ec5a1c' : '#bb3118',
      );
    }
  for (const [x, y, w] of [
    [30, 82, 17],
    [78, 80, 13],
    [104, 84, 19],
    [166, 82, 16],
    [61, 86, 12],
    [150, 87, 13],
  ]) {
    p.rect(x, y, w, 2, '#3a2230');
    p.rect(x + 1, y - 1, w - 3, 1, '#6e4450');
    p.rect(x, y + 2, w, 1, '#ffd070');
  }
  p.glow(fx, 60, 74, 74, '#ff7a30', 0.62, 6);
  p.glow(97, 88, 120 + more, 30, '#ff7a30', 0.5, 5);
  /* floor */
  for (let x = L; x < R; x++) {
    const top = Math.round(87 + rough(x, 31, 15) * 4);
    for (let y = top; y < B; y++) {
      const f = mod(x + Math.floor((y - top) / 6) * 11 + Math.floor(rough(y, 3, 6) * 4), 21);
      p.put(
        x,
        y,
        y === top
          ? '#d8764a'
          : y === top + 1
            ? '#8a4c50'
            : f === 0 || (y - top) % 6 === 5
              ? '#2b1c30'
              : mix(
                  '#57404f',
                  '#48344a',
                  hash(Math.floor((x + 11 * Math.floor((y - top) / 6)) / 21) + Math.floor((y - top) / 6) * 5),
                ),
      );
    }
  }
  p.glow(97, 90, 90 + more, 13, '#ff8a3a', 0.35);
  /* crystals */
  const crystal = (x, y, h, w, lean, c) =>
    p.part(t => {
      const [a, b, d, e] = tones(c);
      for (let j = 0; j < h; j++) {
        const u = j / h,
          half = u > 0.72 ? w * (1 - (u - 0.72) / 0.28) : w * (0.72 + u * 0.4),
          m = x + lean * j;
        for (let i = -half; i <= half; i++) t.put(m + i, y - j, i < -half * 0.3 ? d : i < half * 0.35 ? (u > 0.72 ? e : b) : a);
        t.put(m - half * 0.3, y - j, e);
      }
    }, '#1a1028');
  const group = (x, y, k, l) => l.forEach(([dx, h, w, lean, c]) => crystal(x + dx * k, y, h * k, w * k, lean, c));
  shadow(p, 44, 96, 34);
  group(44, 96, 1, [
    [-10, 17, 3, -0.42, '#8a5ad8'],
    [9, 20, 3.4, 0.34, '#6f6ae0'],
    [-3, 33, 4.6, -0.1, '#a56af0'],
    [5, 14, 3, 0.1, '#c98aff'],
    [-15, 9, 2.4, -0.6, '#6f6ae0'],
  ]);
  p.glow(42, 78, 36, 38, '#a070ff', 0.7);
  shadow(p, 172, 98, 26);
  group(172, 98, 1, [
    [7, 18, 3, 0.38, '#4aa8d8'],
    [-6, 14, 2.8, -0.36, '#5ac8e0'],
    [0, 27, 4, 0.05, '#62d8ee'],
  ]);
  p.glow(172, 84, 28, 30, '#5ad8ff', 0.55);
  /* mushrooms, a cairn and sparks */
  for (const [x, y, k] of [
    [64, 97, 1],
    [70, 99, 0],
  ]) {
    p.part(t => {
      t.rect(x - 1, y - 5 - k * 2, 2, 5 + k * 2, '#e6d4d0');
      t.rect(x - 3 - k, y - 6 - k * 2, 7 + k * 2, 2, '#58d8b0');
      t.rect(x - 2 - k, y - 8 - k * 2, 5 + k * 2, 2, '#8af0cc');
    });
  }
  p.glow(67, 92, 15, 13, '#5affc8', 0.6);
  stone(p, 148, 97, 17, 7, '#5e4a5c');
  stone(p, 147, 90, 12, 6, '#6e586a');
  stone(p, 148, 84, 7, 5, '#5e4a5c');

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
export const waterfall = (p, f, from, to) => {
  for (let y = from; y < to; y++) {
    const h = 9 + y * 0.05 + rough(y, 4, 12) * 2,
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
      }
      crown(p, x, T + top + hash(x + seed) * 8, 13, mix(c, '#5fc07a', 0.35), seed + x);
    }
  };
  trunks(3, 25, 1.6, '#7fbd92', 12);
  for (let y = 40; y < 90; y++)
    for (let x = L; x < R; x++)
      if (y > 47 + rough(x, 15, 30) * 14) p.put(x, y, y > 66 + rough(x, 19, 24) * 10 ? '#b4e4b260' : '#b4e4b240');
  trunks(8, 38, 2.8, '#4b8c74', 8);
  /* sunbeams */
  for (let y = T; y < 88; y++)
    for (const [x, w] of [
      [52, 7],
      [70, 4],
      [98, 9],
    ])
      for (let i = 0; i < w + Math.max(0, y) * 0.06; i++)
        p.put(x + i - y * 0.32, y, y < 40 ? '#f4ffcf4c' : y < 66 ? '#f4ffcf36' : '#f4ffcf1e');
  /* the rock the water comes down from */
  const cliff = x => 24 + rough(x, 17, 15) * 9 + Math.max(0, 112 - x) * 1.5;
  for (let x = 88; x < R; x++)
    for (let y = Math.round(cliff(x)); y < 90; y++) {
      const gy = Math.floor((y + rough(x, 5, 12) * 9) / 9),
        gx = Math.floor((x + gy * 7 + rough(y, 6, 8) * 5) / 15),
        f = mod(y + rough(x, 5, 12) * 9, 9),
        v = hash(gx * 11 + gy * 5),
        d = y - cliff(x);
      p.put(
        x,
        y,
        d < 3 + bump(x, 2, 3) * 4
          ? d < 1.4
            ? '#a6e070'
            : '#5fae58'
          : f < 1.2
            ? mix('#5f7f78', '#c8e8c0', 0.35)
            : f > 7.6
              ? '#274a48'
              : mix('#3d6560', '#5a8078', v),
      );
    }
  /* the water */
  waterfall(p, 0, 26, 84);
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
  p.block(x, y - h, w, h, wall);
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
  p.block(110, 42, 9, 28, '#e4dcd0');
  p.part(t => {
    for (let j = 0; j < 13; j++) t.rect(114 - j * 0.45, 29 + j, 1 + j * 0.9, 1, j % 3 === 2 ? '#4a5a80' : '#6a80a8');
  });
  p.rect(114, 25, 1, 4, INK);
  p.part(t => t.ell(114, 48, 2.4, 2.4, '#fff8e4'));
  p.put(114, 47, INK);
  p.put(114, 48, INK);
  p.put(115, 48, INK);
  p.rect(112, 56, 1, 5, '#5a7aa0');
  p.rect(116, 56, 1, 5, '#5a7aa0');
  for (let i = 0, x = 128; x < R + 6; i++, x += 37)
    cottage(p, x, 72, 27, 18 - (i % 2) * 2, i % 2 ? '#f2cf9c' : '#f6ead6', i % 2 ? '#c8603e' : '#a8583c', i + 1);
  cottage(p, 74, 71, 24, 15, '#f2d8a8', '#c8743e', 0);
  for (let i = 0, x = -30; x > L - 30; i++, x -= 37) cottage(p, x, 72, 27, 17, i % 2 ? '#f6ead6' : '#f2cf9c', '#b8603e', i);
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
  /* willow */
  for (let k = 0; k < 17; k++) {
    const x = L - 2 + k * ((44 - L) / 17),
      long = 26 + hash(k + 5) * 26 - k * 0.7;
    for (let y = T; y < long; y++) {
      const m = x + Math.sin(y / 15 + k) * 2.4;
      p.put(m, y, '#4f9448');
      if (mod(y + k, 3) === 0) {
        p.rect(m - 1, y, 2, 1, '#a4dc68');
        p.rect(m, y + 1, 2, 1, '#74bc54');
      }
    }
  }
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
  p.rect(82, 71, 24, 1, '#cdeef8');
  p.ox += 38;
  /* the rock with the lighthouse */
  for (let x = 126; x < R; x++) {
    const top = 76 - Math.sin(Math.min(1, (x - 126) / 34) * Math.PI * 0.5) * 17 + rough(x, 9, 8) * 5;
    for (let y = Math.round(top); y < 90; y++) {
      const gy = Math.floor((y + rough(x, 3, 9) * 7) / 6),
        v = hash(Math.floor((x + gy * 5) / 9) * 7 + gy * 3),
        d = y - top;
      p.put(
        x,
        y,
        d < 1
          ? '#c8e088'
          : d < 3 + bump(x, 4, 3) * 2
            ? '#7cb45c'
            : mod(y + rough(x, 3, 9) * 7, 6) < 1
              ? '#a89c9c'
              : y > 86
                ? '#4a4a5c'
                : mix('#6c6470', '#8c8088', v),
      );
    }
  }
  for (let x = 124; x < R; x++) if (hash(x) > 0.25) p.rect(x, 89 + (hash(x * 2) > 0.5 ? 1 : 0), 1, 2, '#e8faff');
  const lx = 161;
  p.part(t => {
    for (let y = 33; y < 62; y++) {
      const h = 5 + (y - 33) * 0.08;
      for (let i = -h; i <= h; i++) {
        const red = Math.floor((y - 33) / 6) % 2 === 1,
          u = i / h;
        t.put(
          lx + i,
          y,
          red
            ? u < -0.45
              ? '#ff8a70'
              : u < 0.45
                ? '#e24a40'
                : '#a82c3a'
            : u < -0.45
              ? '#ffffff'
              : u < 0.45
                ? '#f4ecdf'
                : '#c4b8c4',
        );
      }
    }
  });
  p.block(lx - 1, 41, 3, 4, '#3a4a70');
  p.block(lx - 2, 53, 5, 9, '#3a5a80');
  p.block(lx - 7, 31, 15, 2, '#4a5474');
  p.part(t => {
    t.rect(lx - 4, 25, 9, 6, '#ffe89a');
    t.rect(lx - 1, 25, 3, 6, '#fffbe0');
    t.rect(lx - 5, 23, 11, 2, '#d8423c');
    t.rect(lx - 3, 21, 7, 2, '#ec6a58');
  });
  /* the keeper's hut */
  p.block(176, 50, 16 + more, 12, '#f6efe2');
  p.part(t => {
    for (let j = 0; j < 7; j++) t.rect(180 - j, 43 + j, 14 + more + j, 1, j % 2 ? '#5a6a94' : '#7486b0');
  });
  p.block(181, 54, 4, 4, '#8fd0ea');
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
  p.ox += 14;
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
  p.ox -= 14;
  /* a coil of rope */
  p.ox += 7;
  shadow(p, 178, 99, 20);
  for (let j = 0; j < 3; j++)
    p.part(t => {
      t.ell(178, 96 - j * 3, 8 - j, 2.4, '#dcc08a');
      for (let i = -7; i < 8; i += 3) t.rect(178 + i, 96 - j * 3, 1, 2, '#a88858');
    });
  p.ell(178, 89.5, 3.6, 1, '#4a3038');
  p.ox -= 7;
  return p;
}

/* ---- Brick: a building site ---- */
export const bricks = (p, x, y, w, h, c, seed = 0) => {
  const [a, b, d] = tones(c);
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const row = Math.floor(j / 4),
        f = mod(i + (row % 2) * 4, 8),
        k = hash(Math.floor((i + (row % 2) * 4) / 8) * 3 + row * 7 + seed);
      p.put(
        x + i,
        y + j,
        j % 4 === 3 || f === 7 ? '#d8c4b4' : j % 4 === 0 ? d : k > 0.7 ? mix(b, d, 0.5) : k < 0.25 ? mix(b, a, 0.4) : b,
      );
    }
};
export function site(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#6cb8ec', '#8ac8f0', '#a8d8f4', '#c8e6f4', '#e8f0ea', '#fbeccc'], 74);
  const cl = ['#ffffff', '#ffffff', '#e6f0f8', '#c8deee'];
  high(p, cl);
  puff(
    p,
    [
      [78, 34, 4],
      [86, 31, 6],
      [95, 33, 5],
    ],
    cl,
    37,
  );
  /* the town behind */
  for (let x = L - mod(L, 17), i = 0; x < R; i++, x += 13 + Math.round(hash(i) * 6)) {
    const h = 10 + hash(i + 7) * 18;
    p.rect(x, 76 - h, 16, h, i % 2 ? '#a8c4dc' : '#9ab8d4');
    p.rect(x, 76 - h, 16, 1, '#c8dcec');
    for (let y = 79 - h; y < 73; y += 4) for (let q = 2; q < 12; q += 3) p.rect(x + q, y, 1, 2, '#c8dcec');
  }
  /* the crane */
  const cx = 128,
    Y = '#f2b632';
  const lattice = (x0, y0, x1, y1, w) => {
    const [a, , , e] = tones(Y),
      up = x0 === x1,
      n = up ? y1 - y0 : x1 - x0;
    p.part(t => {
      for (let k = 0; k <= n; k++) {
        const z = mod(k, w * 2) < w ? mod(k, w * 2) : w * 2 - mod(k, w * 2);
        if (up) {
          t.put(x0, y0 + k, e);
          t.put(x0 + w, y0 + k, a);
          t.put(x0 + z, y0 + k, Y);
        } else {
          t.put(x0 + k, y0, e);
          t.put(x0 + k, y0 + w, a);
          t.put(x0 + k, y0 + z, Y);
        }
      }
    }, '#5a4030');
  };
  lattice(cx, 34, cx, 84, 5);
  lattice(76, 32, 188, 32, 4);
  p.line(
    [
      [cx + 2, 23],
      [84, 32],
    ],
    '#5a4030',
  );
  p.line(
    [
      [cx + 3, 23],
      [178, 32],
    ],
    '#5a4030',
  );
  p.block(cx + 1, 22, 4, 10, Y);
  p.block(cx - 2, 37, 9, 8, '#f6efe0');
  p.rect(cx - 1, 39, 5, 4, '#6ab8dc');
  p.block(172, 37, 14, 8, '#8a8e9c');
  /* a fence of boards */
  for (let x = L - mod(L, 9); x < R; x += 9) p.wood(x, 73, 9, 16, x % 2 ? '#c8a070' : '#bc9464');
  for (const y of [76, 82]) {
    for (let x = L; x < R; x++) p.rect(x, y, 1, 2, mod(x + y, 10) < 5 ? '#f2b632' : '#2f2a38');
    full(p, y - 1, 1, INK);
    full(p, y + 2, 1, INK);
  }
  /* the ground: earth with tracks */
  for (let x = L; x < R; x++) {
    const top = Math.round(86 + rough(x, 14, 16) * 2);
    for (let y = top; y < B; y++) {
      const v = (y - top) / 17 + (th(x, y) - 0.5) * 0.3,
        k = hash(x * 3.3 + y * 7);
      p.put(x, y, y === top ? '#e8c08c' : v < 0.3 ? '#cc9c68' : v < 0.7 ? '#b98858' : '#a0724a');
      if (k > 0.97) p.rect(x, y, 2, 1, k > 0.985 ? '#e4be90' : '#8a6042');
      if ((y === 94 || y === 95 || y === 101 || y === 102) && mod(x + y, 5) < 2) p.put(x, y, '#93683f');
    }
  }
  /* the house so far */
  const hx = 0;
  p.part(t => {
    bricks(t, L, 58, hx + 14 - L, 38, '#cc5c3c', 1);
    for (let i = 0; i < 5; i++) bricks(t, hx + 14, 64 + i * 6 - 4 * (i > 0 ? 1 : 0), 8, 8, '#cc5c3c', i);
    bricks(t, hx + 14, 82, 40, 14, '#cc5c3c', 3);
    bricks(t, hx + 40, 70, 14, 12, '#cc5c3c', 9);
    bricks(t, hx + 46, 66, 8, 4, '#cc5c3c', 2);
    bricks(t, L, 50, hx + 6 - L, 8, '#cc5c3c', 4);
  });
  p.wood(hx + 21, 79, 20, 3, '#e8c890');
  for (const x of [hx + 22, hx + 38]) p.block(x, 66, 2, 13, '#e8c890');
  p.block(hx + 21, 63, 20, 2, '#e8c890');
  /* scaffold */
  for (const x of [hx + 9, hx + 34, hx + 59]) p.block(x, 34, 1, 64, '#b4bccc');
  for (const y of [47, 68]) p.wood(L, y, hx + 62 - L, 2, '#d8a464');
  p.line(
    [
      [hx + 35, 97],
      [hx + 58, 70],
    ],
    '#8a92a6',
  );
  p.line(
    [
      [hx + 10, 66],
      [hx + 33, 49],
    ],
    '#8a92a6',
  );
  /* a bucket and a trowel up there */
  p.block(hx + 43, 40, 8, 7, '#7a8498');
  p.rect(hx + 43, 41, 8, 1, '#e8e4dc');
  p.part(t => bricks(t, hx + 15, 43, 16, 4, '#d86a44', 3));
  /* cement mixer */
  shadow(p, 160, 98, 40);
  p.block(150, 88, 3, 9, '#5a5f74');
  p.block(168, 88, 3, 9, '#5a5f74');
  p.part(t => {
    t.ell(151, 95, 4, 4, '#3a3444');
    t.ell(151, 95, 1.6, 1.6, '#b4bccc');
  });
  p.part(t => {
    const [a, b, d, e] = tones('#f08a2c');
    for (let j = 0; j < 23; j++) {
      const h = j < 9 ? 6 + j * 0.62 : 11.6 - Math.max(0, j - 15) * 0.8,
        m = 157 + j * 0.28;
      for (let i = -h; i <= h; i++)
        t.put(m + i, 66 + j, j === 10 || j === 11 ? '#5a4040' : i < -h * 0.6 ? d : i < -h * 0.4 ? e : i < h * 0.5 ? b : a);
    }
    t.ell(157, 66, 6, 2, '#6a6470');
    t.ell(157, 66.4, 4.4, 1, '#c4bcb4');
  });
  /* a pile of bricks, a cone, a sign of three */
  shadow(p, 181, 99, 26);
  p.part(t => {
    bricks(t, 175, 91, 23 + more, 8, '#d0603c', 4);
    bricks(t, 179, 83, 19 + more, 8, '#c8583a', 7);
  });
  shadow(p, 134, 98, 16);
  p.block(128, 95, 13, 2, '#e8602c');
  p.part(t => {
    for (let j = 0; j < 15; j++)
      t.rect(134 - j * 0.3, 80 + j, 1 + j * 0.6, 1, (j > 3 && j < 7) || (j > 9 && j < 13) ? '#ffffff' : '#ff7a34');
  });
  for (let j = 2; j < 15; j++) p.put(134 + j * 0.3, 80 + j, '#c04a2a');
  return p;
}

/* ---- Nook: a street of small houses when the lamps come on ---- */
export function street(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#1c2458', '#26306c', '#363e80', '#504e94', '#7a62a0', '#ac7aa2', '#dc9a9c'], 78);
  stars(p, 46, 44, ['#ffffff', '#b8c0f0', '#7078b8'], 31);
  for (let y = -6; y <= 6; y++)
    for (let x = -6; x <= 6; x++) if (x * x + y * y <= 40 && (x - 3) ** 2 + (y + 2) ** 2 > 28) p.put(106 + x, 33 + y, '#fff0c8');
  full(p, 78, 9, '#3f3c78');
  /* roofs behind */
  for (let x = L - mod(L, 23), i = 0; x < R; i++, x += 15 + Math.round(hash(i + 3) * 9)) {
    const h = 20 + hash(i + 2) * 12;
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
      if (x + w + 6 > L && x - 6 < R) house(x, w, h, c, roof, how, i + 1);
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
    p.glow(x, 45, 34, 34, '#ffc060', 0.6);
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
