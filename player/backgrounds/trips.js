/* Where any of them can go for a while. */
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
  field,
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
import { chain, mountains, pebbles, ripples, tufts } from './nature.js';
/* ---- a roof in the city, at night ---- */
export function city(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#12123a', '#1a1a4c', '#28245f', '#3d2f74', '#5b3a84', '#83488c', '#b45c8e', '#e07c88'], 84);
  stars(p, 40, 36, ['#ffffff', '#a8a4e6', '#6a66b0'], 12);
  const my = 22 + Math.round(T * 0.6);
  p.ell(120, my, 14, 14, '#c89adf28');
  p.ell(120, my, 8.3, 8.3, '#fff0c0');
  disc(p, 119, my - 1, 6, '#fffbe2');
  p.rect(121, my + 2, 2, 2, '#ecd49a');
  p.rect(116, my - 3, 2, 1, '#ecd49a');
  const row = (seed, base, lo, hi, w0, c, lit, n) => {
    let x = -4,
      i = 0;
    while (x > L) x -= Math.round(w0 * (0.7 + hash(--i * 3 + seed) * 0.8));
    while (x < R) {
      const w = Math.round(w0 * (0.7 + hash(i * 3 + seed) * 0.8)),
        h = Math.round(lo + hash(i * 5 + seed) * (hi - lo)),
        top = base - h;
      p.rect(x, top, w, h, c);
      p.rect(x, top, w, 1, mix(c, '#ff9ab0', 0.3));
      p.rect(x + w - 1, top, 1, h, mix(c, INK, 0.35));
      p.rect(x, top, 1, h, mix(c, '#c0a0ff', 0.18));
      const k = hash(i * 11 + seed);
      if (k > 0.72) {
        p.rect(x + w / 2, top - 9, 1, 9, c);
        p.put(x + w / 2, top - 10, '#ff5a6e');
      } else if (k > 0.45) p.rect(x + 2, top - 3, w - 6, 3, c);
      else if (k > 0.25) for (let j = 0; j < 4; j++) p.rect(x + j * 2, top - 1 - j * 2, w - j * 4, 2, c);
      for (let y = top + 3; y < base; y += n)
        for (let q = x + 2; q < x + w - 2; q += 3) {
          const v = hash(q * 1.3 + y * 7.7 + seed);
          if (v > 0.55) p.rect(q, y, n > 4 ? 2 : 1, n > 4 ? 3 : 2, v > 0.93 ? '#7fe0ff' : v > 0.7 ? lit : mix(lit, c, 0.55));
        }
      x += w;
      i++;
    }
  };
  row(4, 84, 26 - T * 0.3, 60 - T * 0.75, 12, '#4b3878', '#d890a8', 4);
  row(17, 86, 14 - T * 0.12, 42 - T * 0.5, 17, '#33285e', '#ffc877', 5);
  row(29, 90, 6, 26 - T * 0.12, 22, '#221c46', '#ffd98a', 6);
  /* the roof: a low wall, then slabs */
  full(p, 79, 8, '#7a5468');
  for (let r = 0; r < 2; r++)
    for (let x = (r % 2) * 6 - Math.ceil(more / 12) * 12; x < R; x += 12) p.rect(x, 80 + r * 4, 1, 3, '#4f3450');
  full(p, 83, 1, '#4f3450');
  full(p, 87, 1, INK);
  full(p, 75, 4, '#a98a98');
  full(p, 75, 1, '#dcbcc0');
  full(p, 78, 1, '#6d5268');
  full(p, 74, 1, INK);
  full(p, 79, 1, '#4a304a');
  for (let y = 88; y < B; y++)
    for (let x = L; x < R; x++) {
      const r = y < 94 ? 0 : 1,
        f = mod(x + r * 9 + 200 + Math.round((x - 97) * (HIGH - y) * 0.004), 19);
      p.put(
        x,
        y,
        f === 0 || y === 94 ? '#342a4a' : f === 1 || y === 95 ? '#6e5f84' : hash(x * 3 + y * 17) > 0.94 ? '#4a3e60' : '#56496f',
      );
    }
  /* further on: the door to the stairs, with a lamp over it, and somebody's washing */
  if (more > 24) {
    p.block(-60, 50, 36, 37, '#8a6478');
    for (let y = 54; y < 86; y += 5) for (let x = -59 + ((y / 5) & 1) * 5; x < -26; x += 10) p.rect(x, y, 5, 1, '#6d4c62');
    p.block(-62, 46, 40, 4, '#a98a98');
    p.block(-48, 62, 13, 25, '#4a7a86');
    p.rect(-46, 65, 9, 8, '#ffd98a');
    p.rect(-42, 65, 1, 8, '#2f5662');
    p.rect(-38, 76, 1, 2, '#ffe27a');
    p.block(-43, 55, 3, 3, '#fff2c0');
    p.glow(-42, 60, 22, 22, '#ffc870', 0.6, 7);
    p.block(214, 52, 1, 35, '#5a5478');
    p.block(256, 52, 1, 35, '#5a5478');
    for (let x = 215; x < 256; x++) p.put(x, 54 + Math.sin(((x - 215) / 41) * Math.PI) * 2, INK);
    for (const [x, w, h, c] of [
      [218, 9, 13, '#7fc8e8'],
      [230, 7, 10, '#ffd45e'],
      [240, 12, 15, '#f2e8f0'],
    ]) {
      p.block(x, 57, w, h, c);
      p.rect(x + w - 3, 59, 1, h - 3, mix(c, '#3d2f74', 0.35));
    }
  }
  /* water tower */
  const tx = 32;
  for (const x of [tx - 9, tx - 1, tx + 8]) p.block(x, 60, 2, 26, '#5a3f50');
  p.line(
    [
      [tx - 8, 78],
      [tx + 8, 63],
    ],
    '#3a2838',
  );
  p.line(
    [
      [tx - 8, 63],
      [tx + 8, 78],
    ],
    '#3a2838',
  );
  p.wood(tx - 13, 58, 26, 3, '#7a5040');
  p.part(t => {
    for (let x = -11; x < 12; x++) {
      const v = x / 11;
      t.rect(tx + x, 38, 1, 20, x % 4 === 0 ? '#6b4034' : v < -0.5 ? '#c08458' : v < 0.3 ? '#a56a48' : '#7c4c3c');
    }
    for (const y of [42, 51]) {
      t.rect(tx - 11, y, 23, 1, '#4a3040');
      t.rect(tx - 11, y - 1, 23, 1, '#d8a070');
    }
    for (let j = 0; j < 8; j++) t.rect(tx - 2 - j * 1.5, 30 + j, 5 + j * 3, 1, j < 2 ? '#8a80a8' : j % 3 ? '#5c5480' : '#75709c');
  });
  /* neon noodles */
  const nx = 146;
  p.block(nx + 3, 66, 2, 20, '#4a4460');
  p.block(nx + 33, 66, 2, 20, '#4a4460');
  p.block(nx, 41, 38, 26, '#241d40');
  const bowl = [
    '....p...p...p.....',
    '...p...p...p......',
    '....p...p...p.....',
    '..................',
    'cccccccccccccccccc',
    '.cyyyyyyyyyyyyyyc.',
    '.c..............c.',
    '..c............c..',
    '...c..........c...',
    '....cccccccccc....',
    '.....c......c.....',
    '.....cccccccc.....',
  ];
  p.art(nx + 10, 47, bowl, { p: '#ff7ab8', c: '#6af0ff', y: '#ffe27a' });
  p.rect(nx + 2, 43, 34, 1, '#ff5aa0');
  p.rect(nx + 2, 64, 34, 1, '#ff5aa0');
  p.rect(nx + 2, 43, 1, 22, '#ff5aa0');
  p.rect(nx + 35, 43, 1, 22, '#ff5aa0');
  p.glow(nx + 19, 54, 36, 30, '#ff5aa8', 0.55, 8);
  /* string of lights */
  let last;
  for (let x = 45; x <= 146; x++) {
    const u = (x - 45) / 101,
      y = 46 + Math.sin(u * Math.PI) * 15;
    if (last) p.line([last, [x, y]], '#17131c');
    last = [x, y];
  }
  for (let i = 1; i < 12; i++) {
    const u = i / 12,
      x = 45 + u * 101,
      y = 48 + Math.sin(u * Math.PI) * 15,
      c = ['#ffd45e', '#ff8a6a', '#8af0c0', '#ffd45e', '#7fc8ff'][i % 5];
    p.rect(x, y, 2, 3, c);
    p.put(x, y, '#ffffff');
    p.glow(x, y + 1, 6, 6, c, 0.55);
  }
  /* flower box and a fan */
  shadow(p, 60, 96, 30);
  p.wood(46, 88, 26, 8, '#8a5840');
  crown(p, 53, 84, 5, '#3f8a62', 3);
  crown(p, 65, 84, 5, '#3f8a62', 8);
  for (const [x, y, c] of [
    [50, 81, '#ff8fb0'],
    [55, 84, '#ffe27a'],
    [58, 80, '#ffffff'],
    [63, 83, '#ff8fb0'],
    [68, 81, '#ffe27a'],
  ]) {
    p.rect(x - 1, y, 3, 1, c);
    p.rect(x, y - 1, 1, 3, c);
    p.put(x, y, '#c8742f');
  }
  shadow(p, 134, 98, 24);
  p.block(123, 82, 22, 16, '#8f8ab0');
  p.part(t => t.ell(131, 90, 6, 6, '#3a3558'));
  for (const [a, b] of [
    [-3, -2],
    [2, -3],
    [3, 2],
    [-2, 3],
  ])
    p.rect(131 + a - 1, 90 + b - 1, 3, 2, '#6f6a98');
  p.rect(140, 85, 3, 1, '#4a4568');
  p.rect(140, 87, 3, 1, '#4a4568');
  p.rect(140, 89, 3, 1, '#4a4568');
  return p;
}

/* ---- the beach at noon ---- */
export function beach(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#3f9ee8', '#56b0f0', '#74c2f5', '#98d5f8', '#bfe7fa', '#def4f8'], 60);
  const sy = 24 + Math.round(T * 0.5);
  p.ell(150, sy, 12, 12, '#fff8c838');
  disc(p, 150, sy, 7, '#fff2a8');
  disc(p, 149, sy - 1, 5, '#fffbe0');
  const cl = ['#ffffff', '#ffffff', '#dff0fb', '#b9dcf2'];
  high(p, cl);
  puff(
    p,
    [
      [96, 32, 6],
      [105, 28, 8],
      [115, 31, 7],
      [87, 35, 4],
      [124, 34, 4],
    ],
    cl,
    37,
  );
  puff(
    p,
    [
      [172, 45, 4],
      [179, 42, 6],
      [187, 45, 5],
    ],
    cl,
    48,
  );
  puff(
    p,
    [
      [60, 47, 3],
      [66, 45, 4],
      [73, 47, 3],
    ],
    cl,
    49,
  );
  /* an island */
  for (let x = 98; x < 146; x++) {
    const y = 60 - Math.max(0, Math.sin(((x - 98) / 48) * Math.PI)) ** 0.8 * (9 + rough(x, 2, 9) * 7);
    for (let j = Math.round(y); j < 60; j++) p.put(x, j, j > 57 ? '#f0dca0' : th(x, j) < (x - 98) / 60 ? '#5cb87a' : '#3f9a72');
  }
  for (let i = 0; i < 9; i++) {
    const x = 106 + i * 4 + hash(i) * 2,
      y = 59 - Math.sin(((x - 98) / 48) * Math.PI) * (4 + hash(i + 3) * 6);
    p.rect(x, y, 3, 1, '#8ad88a');
    p.rect(x, y + 1, 4, 1, '#2f7f64');
  }
  /* sea in bands, foam at the edge */
  for (let y = 60; y < 86; y++)
    for (let x = L; x < R; x++) {
      const v = (y - 60) / 24 + (th(x, y) - 0.5) * 0.12,
        l = hash(Math.floor((x + y * 9) / 7) + y * 19);
      p.put(
        x,
        y,
        y === 60
          ? '#1f74b8'
          : l > 0.86
            ? v > 0.55
              ? '#c4f6ee'
              : '#7fd0ee'
            : v < 0.2
              ? '#2784c8'
              : v < 0.45
                ? '#2fa0d4'
                : v < 0.7
                  ? '#45bfd6'
                  : '#74dcd4',
      );
    }
  /* a sailing boat */
  p.ox += 36;
  p.part(t => {
    t.poly(
      [
        [75, 62],
        [90, 62],
        [87, 66],
        [78, 66],
      ],
      '#e8553f',
    );
    t.rect(82, 44, 1, 18, '#7a4a34');
    for (let j = 0; j < 15; j++) {
      t.rect(84, 45 + j, 1 + j * 0.6, 1, '#ffffff');
      if (j > 3) t.rect(81 - j * 0.42, 45 + j, j * 0.42, 1, '#ffd9b8');
    }
  });
  p.rect(76, 62, 14, 1, '#ffd0a8');
  p.rect(78, 64, 10, 1, '#b83c30');
  for (const j of [5, 10]) p.rect(84, 45 + j, 1 + j * 0.6, 1, '#c8dcec');
  p.rect(82, 41, 3, 2, '#ffd45e');
  p.rect(74, 67, 18, 1, '#e8fbff');
  p.ox -= 36;
  const shore = x => 81 + Math.sin(x / 21) * 2 + rough(x, 4, 13) * 3;
  for (let x = L; x < R; x++) {
    const s = Math.round(shore(x));
    p.rect(x, s - 2, 1, 1, '#d8fbf4');
    p.rect(x, s - 1, 1, 2, '#ffffff');
    p.rect(x, s + 1, 1, 3, '#d3a868');
    for (let y = s + 4; y < B; y++) {
      const v = (y - s) / 22 + (th(x, y) - 0.5) * 0.2;
      p.put(x, y, v < 0.42 ? '#ecc684' : v < 0.8 ? '#f6d898' : '#fbe3aa');
      if (hash(x * 5.1 + y * 3.7) > 0.965) p.put(x, y, '#d9ae6c');
    }
  }
  ripples(p, 22, 89, B - 2, '#fff2c8', '#dcb270', { seed: 6 });
  for (let i = 0; i < across(7); i++) {
    /* shells */
    const x = along(hash(i + 81)),
      y = 90 + hash(i + 86) * 11;
    p.rect(x, y, 3, 1, i % 2 ? '#ffc4b8' : '#fff8ec');
    p.put(x + 1, y - 1, i % 2 ? '#ffe4dc' : '#ffffff');
    p.rect(x, y + 1, 3, 1, '#c8965c');
  }
  pebbles(p, 9, 90, B - 2, '#d0a878', { seed: 14 });
  /* palms; the one in front is as tall as there is sky for */
  const palm = (x, y, tall, k, way) => {
    const lean = j => x + way * 13 * (j / tall) ** 1.7;
    shadow(p, x, y, 26 * k);
    p.part(t => {
      for (let j = 0; j < tall; j++) {
        const h = (3.6 - (j / tall) * 1.5) * k + Math.max(0, 4 - j) * 0.3;
        for (let i = -h; i <= h; i++)
          t.put(lean(j) + i, y - j, j % 5 === 0 ? '#6e4630' : i < -h * 0.3 ? '#d8a468' : i < h * 0.5 ? '#b07c4a' : '#855637');
      }
    });
    const px = lean(tall - 1),
      py = y - tall + 1,
      leaf = (dx, dy, bend, c) =>
        p.part(t => {
          const [a, b, d, e] = tones(c),
            n = Math.round(34 * k);
          for (let q = 0; q <= n; q++) {
            const u = q / n,
              m = px + dx * k * u,
              v = py + (dy * u + bend * u * u) * k,
              h = Math.sin(Math.min(1, u * 1.05) * Math.PI) ** 0.7 * 5 * k;
            t.rect(m, v - h * 0.35, 1, h * 0.35 + 1, d);
            t.rect(m, v + 1, 1, h * (q % 3 === 2 ? 0.35 : 0.9), q % 3 ? b : a);
            t.put(m, v, e);
          }
        }, '#1d4038');
    leaf(-30, -7, 24, '#3f9a58');
    leaf(31, -8, 26, '#3f9a58');
    leaf(-22, -14, 14, '#54b464');
    leaf(24, -15, 15, '#54b464');
    leaf(-15, 4, 20, '#358a50');
    leaf(17, 3, 22, '#4aa860');
    for (const [i, j] of [
      [-3, 3],
      [3, 4],
      [0, 6],
    ])
      p.part(t => {
        t.ell(px + i * k, py + j * k, 2.6 * k, 2.6 * k, '#8a5634');
        t.put(px + i * k - 1, py + j * k - 1, '#d8a070');
      });
  };
  if (more > 24) {
    /* further along: a hut where they lend boards, and more palms */
    palm(-62, 91, 46 - T * 0.3, 0.8, -1);
    palm(268, 91, 50 - T * 0.3, 0.8, 1);
    for (const x of [214, 246]) p.block(x, 58, 2, 35, '#a87848');
    p.wood(213, 74, 36, 18, '#c8925c', 5);
    p.wood(210, 72, 42, 3, '#e8b878');
    p.part(t => {
      const [a, b, d] = tones('#d8b060');
      for (let j = 0; j < 13; j++)
        for (let i = -9 - j * 1.1; i <= 9 + j * 1.1; i++)
          t.put(
            231 + i,
            47 + j,
            j > 10 && Math.round(i) % 3 === 0 ? a : hash(Math.round(i) * 3 + (j >> 2)) > 0.6 ? d : j % 4 === 3 ? a : b,
          );
    });
    for (const [x, c] of [
      [-22, '#ff7a5a'],
      [-12, '#4ac0c8'],
    ])
      p.part(t => {
        const [a, b, d] = tones(c);
        for (let j = 0; j < 36; j++) {
          const h = Math.sin(((j + 2) / 40) * Math.PI) ** 0.6 * 4;
          for (let i = -h; i <= h; i++)
            t.put(
              x + i,
              59 + j,
              Math.abs(i) < 0.6 ? '#fff6e4' : j > 14 && j < 18 ? '#fff6e4' : i < -h * 0.4 ? d : i > h * 0.5 ? a : b,
            );
        }
      });
  }
  palm(22, 95, 58 - Math.round(T * 0.42), 1, 1);
  /* parasol with a towel */
  shadow(p, 160, 98, 44);
  p.part(t => {
    t.poly(
      [
        [136, 95],
        [172, 95],
        [178, 101],
        [138, 101],
      ],
      '#4fb0d8',
    );
    for (let i = 0; i < 5; i++)
      t.poly(
        [
          [139 + i * 7, 95],
          [142 + i * 7, 95],
          [145 + i * 7.4, 101],
          [142 + i * 7.4, 101],
        ],
        '#ffffff',
      );
  }, '#1c4a68');
  p.block(163, 58, 2, 38, '#f4ead8');
  p.part(t => {
    for (let j = 0; j < 17; j++) {
      const h = 27 * Math.sqrt(1 - (1 - (j + 1) / 17) ** 2);
      for (let i = -h; i <= h; i++) {
        const k = Math.floor((i / h + 1) * 3.5);
        t.put(
          164 + i,
          49 + j,
          k % 2 ? (i > h * 0.5 ? '#ecdcc8' : '#fffaf0') : i > h * 0.5 ? '#c8382f' : i < -h * 0.55 ? '#ff8a6a' : '#ec5342',
        );
      }
    }
    for (let i = -27; i < 27; i += 8) t.rect(164 + i, 66, 7, 2, '#d8453a');
  });
  p.block(163, 45, 3, 3, '#ffd45e');
  /* sandcastle */
  shadow(p, 57, 97, 30);
  const S = '#e2b468';
  p.block(45, 88, 24, 9, S);
  for (const x of [43, 65]) {
    p.block(x, 81, 7, 16, S);
    for (let i = 0; i < 3; i++) p.rect(x + i * 3, 79, 1, 2, INK);
    p.rect(x, 80, 2, 1, tones(S)[3]);
    p.rect(x + 5, 80, 2, 1, S);
  }
  p.block(53, 77, 9, 12, S);
  for (const [x, y, w, h] of [
    [45, 88, 24, 9],
    [43, 81, 7, 16],
    [65, 81, 7, 16],
    [53, 77, 9, 12],
  ])
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        const k = hash((x + i) * 3.1 + (y + j) * 5.3);
        if (j % 4 === 3 || mod(x + i + ((y + j) >> 2) * 3, 6) === 0) p.put(x + i, y + j, i > w * 0.7 ? '#a87c40' : '#c89850');
        else if (k > 0.9) p.put(x + i, y + j, '#ffe4a4');
        else if (i > w * 0.7) p.put(x + i, y + j, '#cc9c54');
      }
  p.part(t => t.rect(55, 91, 5, 6, '#8a5c34'));
  p.rect(57, 80, 2, 3, '#8a5c34');
  p.rect(57, 66, 1, 10, INK);
  p.part(t =>
    t.poly(
      [
        [58, 66],
        [65, 68],
        [58, 71],
      ],
      '#ff6a5a',
    ),
  );
  for (const x of [49, 63]) p.put(x, 92, '#ff9ab8');
  p.part(
    t => t.art(119, 96, ['...r...', '...r...', 'rrryrrr', '.ryyyr.', '..rrr..', '.rr.rr.'], { r: '#ff7a5a', y: '#ffb48a' }),
    '#8a3a34',
  );
  return p;
}

/* ---- on the moon ---- */
export function moon(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#07071c', '#0a0a26', '#0f0e31', '#16143e'], 84);
  stars(p, 130, 80, ['#ffffff', '#a8b0ee', '#565aa0'], 20);
  for (let i = 0; i < across(420); i++) {
    const x = along(hash(i + 5)),
      y = 60 - x * 0.24 + (hash(i + 9) + hash(i + 29) - 1) * 26;
    if (y < 80) p.put(x, y, i % 5 ? '#2b2560' : '#5a4a9a');
  }
  /* the earth, with the sun on its right side */
  const er = 23 + Math.round(Math.min(9, -T * 0.13)),
    ex = 78,
    ey = 32 + Math.round(T * 0.42);
  p.ell(ex, ey, er + 6, er + 6, '#3f78e01c');
  p.ell(ex, ey, er + 3, er + 3, '#5fa0ff30');
  p.ell(ex, ey, er + 1, er + 1, '#9fd0ff50');
  for (let y = -er; y <= er; y++)
    for (let x = -er; x <= er; x++) {
      if (x * x + y * y > er * er + er * 0.4) continue;
      /* the ball: towards its edge everything is seen from the side */
      const z = Math.sqrt(Math.max(0.04, 1 - (x * x + y * y) / (er * er + er))),
        u = (Math.atan2(x / er, z) * 20 + 60) * 1.1,
        w = Math.asin(Math.max(-1, Math.min(1, y / (er + 0.5)))) * 20 + 80,
        land = field(u, w, 5, 15) * 0.72 + field(u, w, 9, 6) * 0.28,
        cloud = field(u * 0.55 + w * 0.2, w * 1.5, 21, 8) * 0.7 + field(u, w * 2, 33, 4) * 0.3,
        v = (x * 0.8 - y * 0.35) / er + (th(ex + x, ey + y - T) - 0.5) * 0.12;
      let c = land > 0.56 ? (land > 0.72 ? '#d8bc7c' : land > 0.64 ? '#8cc068' : '#56a862') : land > 0.52 ? '#5cb8e4' : '#2c78d0';
      if (Math.abs(y) > er - 3 + field(u, 0, 3, 5) * 2) c = '#f4fbff';
      if (cloud > 0.6) c = cloud > 0.66 ? '#ffffff' : mix(c, '#ffffff', 0.55);
      p.put(
        ex + x,
        ey + y,
        v < -0.6
          ? mix(c, '#080824', 0.86)
          : v < -0.36
            ? mix(c, '#0a0a34', 0.62)
            : v < -0.14
              ? mix(c, '#0a0a40', 0.3)
              : v > 0.62
                ? mix(c, '#d8f4ff', 0.3)
                : c,
      );
    }
  /* hills and ground */
  const hill = (base, up, seed, long, c) => {
    for (let x = L; x < R; x++) {
      const y0 = Math.round(base - rough(x, seed, long) * up),
        s = rough(x + 1, seed, long) - rough(x - 1, seed, long);
      for (let y = y0; y < B; y++) {
        /* gullies run down from the top, each with a lit and a dark side */
        const d = y - y0,
          q = x + d * 0.7 + rough(d, seed, 9) * 6,
          v = bump(q - 1.4, seed + 6, 6) - bump(q + 1.4, seed + 6, 6) + s * 1.2 + (th(x, y) - 0.5) * 0.1;
        p.put(
          x,
          y,
          d < 1
            ? mix(c, '#ffffff', 0.5)
            : v > 0.2
              ? mix(c, '#ffffff', 0.26)
              : v < -0.2
                ? mix(c, '#14143a', 0.3)
                : d < 4
                  ? mix(c, '#ffffff', 0.12)
                  : c,
        );
      }
    }
  };
  hill(82, 24, 5, 44, '#5a5a86');
  hill(88, 13, 11, 34, '#7c7ca6');
  for (let y = 86; y < B; y++)
    for (let x = L; x < R; x++) {
      const v = (y - 86) / 18 + (th(x, y) - 0.5) * 0.16 + (rough(x, 6, 40) - 0.5) * 0.3;
      if (y > 86 + rough(x, 9, 20) * 3) p.put(x, y, v < 0.32 ? '#c2c2de' : v < 0.72 ? '#adadcd' : '#9797bc');
      if (y > 90 && hash(x * 2.3 + y * 11) > 0.975) p.put(x, y, '#8080a8');
    }
  /* a hole with a raised rim: the light comes from the right and falls on its left wall */
  const crater = (x, y, w, h) => {
    p.ell(x, y + 0.8, w + 1.4, h + 0.9, '#8a8ab2');
    p.ell(x, y, w + 1, h + 0.6, '#e8e8f8');
    for (let j = -Math.ceil(h); j <= h; j++)
      for (let i = -Math.ceil(w); i <= w; i++) {
        const far = (i / w) ** 2 + (j / h) ** 2;
        if (far > 1) continue;
        const v = -i / w - (j / h) * 0.5 + (th(x + i, y + j) - 0.5) * 0.3;
        p.put(x + i, y + j, far > 0.72 && j < 0 ? '#54547e' : v > 0.4 ? '#b4b4d4' : v > -0.2 ? '#8484ac' : '#64648e');
      }
  };
  ripples(p, 12, 90, B - 2, '#d0d0e8', '#9696bc', { seed: 8, long: 7 });
  for (let i = 0; i < across(11); i++)
    crater(along(hash(i + 71)), 90 + hash(i + 77) * 12, 1.6 + hash(i) * 2, 0.8 + hash(i) * 0.6);
  pebbles(p, 14, 89, B - 2, '#a4a4c6', { seed: 5 });
  crater(74, 98, 11, 3);
  crater(132, 93, 7, 2);
  crater(20, 97, 10, 3);
  crater(116, 101, 6, 1.6);
  crater(182, 101, 9, 2.4);
  /* stones lie about, some of them big */
  for (const [x, y, w, h] of [
    [104, 90, 9, 5],
    [112, 91, 5, 3],
    [40, 91, 7, 4],
    [186, 91, 12, 8],
    [-20, 92, 16, 9],
    [-7, 93, 8, 4],
    [212, 99, 10, 5],
  ])
    stone(p, x, y, w, h, '#9a9abc');
  /* a car for the moon, out for a drive */
  if (more > 24) {
    const m = -46;
    shadow(p, m, 97, 40);
    p.block(m - 14, 83, 29, 4, '#d8d8ea');
    p.block(m - 12, 77, 9, 6, '#e8b23e');
    p.block(m + 3, 76, 2, 7, '#ec5f4e');
    p.block(m + 3, 81, 7, 2, '#ec5f4e');
    p.block(m - 8, 62, 1, 15, '#c8c8de');
    p.part(t => {
      for (let j = 0; j < 4; j++) t.rect(m - 14 + j, 58 + j, 13 - j * 2, 1, j ? '#d8d8ea' : '#ffffff');
    });
    for (const x of [m - 11, m + 12])
      p.part(t => {
        t.ell(x, 92, 5.4, 5.4, '#6a6a90');
        t.ell(x, 92, 3.4, 3.4, '#b8b8d4');
        t.ell(x, 92, 1, 1, '#4a4a6c');
      });
    for (let x = m - 22; x > L; x -= 4) p.rect(x, 97, 2, 1, '#8080a8');
    crater(240, 96, 24, 4);
  }
  /* the lander */
  const x = 154;
  shadow(p, x, 96, 42);
  for (const s of [-1, 1]) {
    p.line(
      [
        [x + s * 9, 77],
        [x + s * 18, 94],
      ],
      '#e8b64a',
    );
    p.line(
      [
        [x + s * 9 + 1, 77],
        [x + s * 18 + 1, 94],
      ],
      '#8a5a24',
    );
    p.line(
      [
        [x + s * 8, 85],
        [x + s * 15, 88],
      ],
      '#8a5a24',
    );
    p.block(x + s * 18 - 3, 94, 7, 2, '#c8c8de');
  }
  p.block(x - 13, 74, 27, 11, '#e8b23e');
  for (let i = 0; i < 27; i++)
    for (let j = 1; j < 10; j++) if (hash(i * 3 + j * 9) > 0.72) p.put(x - 13 + i, 74 + j, i % 2 ? '#fff0a0' : '#b87a24');
  p.block(x - 4, 85, 9, 4, '#5a5a78');
  p.block(x - 1, 75, 3, 19, '#c8c8de');
  for (let y = 77; y < 94; y += 3) p.rect(x - 1, y, 3, 1, '#5a5a78');
  p.part(t => {
    t.poly(
      [
        [x - 9, 73],
        [x - 12, 65],
        [x - 8, 56],
        [x + 8, 56],
        [x + 12, 65],
        [x + 9, 73],
      ],
      '#d4d4e8',
    );
    t.poly(
      [
        [x - 9, 73],
        [x - 12, 65],
        [x - 8, 56],
        [x - 4, 56],
        [x - 6, 73],
      ],
      '#f6f6ff',
    );
    t.poly(
      [
        [x + 9, 73],
        [x + 12, 65],
        [x + 8, 56],
        [x + 6, 56],
        [x + 6, 73],
      ],
      '#9a9abc',
    );
  });
  /* its plates, with rivets, and the folds of the foil */
  for (const [i, y0, y1] of [
    [-6, 57, 72],
    [6, 57, 72],
  ])
    p.rect(x + i, y0, 1, y1 - y0, '#8c8cb0');
  p.rect(x - 10, 69, 21, 1, '#a8a8c8');
  p.rect(x - 7, 59, 15, 1, '#b8b8d4');
  for (const [i, y] of [
    [-9, 66],
    [-9, 63],
    [9, 63],
    [9, 66],
    [-4, 71],
    [0, 71],
    [4, 71],
  ])
    p.put(x + i, y, '#6a6a92');
  for (let i = -12; i < 13; i += 4) p.rect(x + i, 75, 1, 9, '#9c6420');
  for (let i = -11; i < 13; i += 4) p.rect(x + i, 76, 1, 6, '#ffe894');
  p.part(t => t.ell(x, 64, 5, 5, '#ffd45e'));
  p.ell(x, 64, 3.4, 3.4, '#4a9ad8');
  p.rect(x - 2, 62, 2, 2, '#d8f4ff');
  p.rect(x + 5, 45, 1, 11, '#c8c8de');
  disc(p, x + 5, 44, 1, '#ff5a6e');
  p.rect(x - 6, 53, 1, 3, '#c8c8de');
  p.part(t => {
    t.rect(x - 10, 49, 9, 1, '#9a9abc');
    t.rect(x - 10, 50, 9, 1, '#f0f0ff');
    t.rect(x - 8, 51, 5, 1, '#c8c8de');
  });
  p.glow(x + 5, 44, 12, 12, '#ff5a6e', 0.8);
  /* flag with a paw */
  p.ox -= 23;
  shadow(p, 44, 97, 10);
  p.block(43, 66, 1, 31, '#e8e8f6');
  p.part(t => {
    for (let i = 0; i < 22; i++) {
      const y = 66 + Math.round(Math.sin(i / 3.4));
      t.rect(45 + i, y, 1, 14, i % 7 === 5 ? '#c8443c' : '#ec5f4e');
    }
  });
  p.art(51, 69, ['..w..w..', '..w..w..', 'w......w', 'w.wwww.w', '..wwww..', '..wwww..'], { w: '#ffffff' });
  p.ox += 23;
  for (let i = 0; i < 6; i++) {
    p.rect(80 + i * 8, 96 + (i % 2) * 2 + i * 0.4, 3, 1, '#7a7aa4');
  }
  return p;
}

/* ---- the desert before the sun is gone ---- */
export function desert(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  const dusk = ['#4a5cb0', '#7a6cba', '#ae7cb8', '#de8ea0', '#f8a884', '#ffc884', '#ffe29c'];
  sky(p, T < -20 ? ['#28316f', '#323e84', '#3e4d9a', ...dusk] : dusk, 85);
  stars(p, 26, 22, ['#fff4e4', '#c8b8f0', '#8f8cd8'], 5);
  high(p, ['#ffc8b0', '#e89cb0', '#b480b8', '#8a6cb4']);
  disc(p, 118, 58, 15, '#ffeaa8');
  disc(p, 118, 58, 12, '#fff8d8');
  for (const [x, y, w] of [
    [74, 40, 34],
    [30, 32, 26],
    [130, 34, 38],
    [104, 60, 40],
  ]) {
    p.rect(x, y, w, 1, '#ffd8b0');
    p.rect(x + 5, y + 1, w * 0.7, 1, '#f0a0a0');
  }
  /* table mountains: a steep face with grooves that the rain made, bands of other stone, and rubble at the foot of it */
  const mesa = (x, w, top, c, seed) => {
    top += Math.round(T * (0.1 + w * 0.0045));
    const face = top + (82 - top) * 0.56,
      [a, , d, e] = tones(c);
    for (let y = top; y < 84; y++) {
      const steep = y < face,
        half = w / 2 + (steep ? (y - top) * 0.07 + (y > top + 5 ? 1 : 0) : (face - top) * 0.07 + 2 + (y - face) * 0.95);
      for (let i = Math.round(-half - rough(y, seed, 5) * 1.6); i <= half + rough(y, seed + 4, 5) * 1.6; i++) {
        const u = i / half,
          band = bump(y + rough(x + i, seed, 30) * 3, seed, 4),
          groove = hash(Math.floor((x + i + rough(y, seed + 2, 14) * 2) / 3) + seed);
        let q = mix(c, band > 0.62 ? '#ffc090' : band < 0.3 ? '#7a3458' : c, band > 0.62 ? 0.3 : 0.24);
        if (y === top) q = mix(e, '#ffe8c0', 0.5);
        else if (y < top + 2) q = d;
        else if (steep && groove > 0.74) q = mix(q, a, 0.6);
        else if (steep && groove < 0.2) q = mix(q, d, 0.5);
        else if (!steep && hash(x + i * 3.1 + y * 7) > 0.9) q = mix(q, a, 0.5);
        /* the sun stands in the middle of the picture: the side towards it is lit */
        const lit = x < 118 ? u : -u;
        q = lit > 0.62 ? mix(q, '#ffd8a0', 0.34) : lit < -0.2 ? mix(q, '#4a2a5c', 0.36) : q;
        p.put(x + i, y, q);
      }
    }
  };
  mesa(74, 30, 52, '#b8688a', 3);
  mesa(166, 38, 42, '#c06a78', 6);
  mesa(12, 34, 47, '#c06a78', 9);
  mesa(143, 8, 48, '#cc7468', 5);
  if (more > 20) {
    mesa(R - 12, 30, 50, '#b8688a', 11);
    mesa(L + 14, 26, 53, '#b8688a', 13);
  }
  /* dunes: lit from the right, dark on the left of each crest */
  const dune = (seed, base, up, long, c) => {
    const [a, b, d, e] = tones(c);
    for (let x = L; x < R; x++) {
      const y0 = Math.round(base - bump(x, seed, long) * up);
      for (let y = y0; y < B; y++) {
        const q = x + (y - y0) * 1.7, // the shadow's edge runs down from the crest
          s = bump(q + 2, seed, long) - bump(q - 2, seed, long) + (th(x, y) - 0.5) * 0.02,
          w = mod(y + Math.sin(x / 8 + y / 3) * 1.6, 5) < 1;
        p.put(x, y, y === y0 ? e : s > 0.012 ? (w ? b : mix(a, b, 0.55)) : w ? mix(b, a, 0.25) : y - y0 < 4 ? d : b);
      }
    }
  };
  dune(4, 82, 13, 40, '#e0935c');
  dune(9, 90, 10, 52, '#eca864');
  for (let y = 90; y < B; y++)
    for (let x = L; x < R; x++) {
      const w = mod(y * 1.0 + Math.sin(x / 9 + y / 4) * 1.8, 4.5) < 1;
      if (y > 91 + rough(x, 2, 30) * 2) p.put(x, y, w ? '#e0a060' : y < 97 ? '#f6c47c' : '#eeb46c');
      if (y > 93 && hash(x * 3.7 + y * 9) > 0.985) p.put(x, y, '#fff0c0');
    }
  /* cacti */
  const cactus = (x, y, h, arms) => {
    shadow(p, x + 2, y + 1, 20);
    p.part(t => {
      const [a, b, d, e] = tones('#4f9a5a'),
        tube = (cx, y0, y1, w) => {
          for (let j = y1; j <= y0; j++) {
            const r = j < y1 + 2 ? w - 2 + (j - y1) : w;
            for (let i = -r; i <= r; i++) t.put(cx + i, j, i === r ? e : i === r - 1 ? d : (i + w) % 2 === 0 ? a : b);
          }
        };
      for (const [side, at, up] of arms) {
        const ax = x + side * 10;
        for (let i = 0; i <= 10; i++) t.rect(x + side * i, y - at, 1, 4, i % 2 ? b : a);
        tube(ax, y - at + 3, y - at - up, 2);
      }
      tube(x, y, y - h, 4);
    });
    p.part(t => {
      t.rect(x - 1, y - h - 2, 3, 2, '#ff7ab0');
      t.put(x, y - h - 2, '#ffe27a');
    });
  };
  const grown = Math.round(-T * 0.3);
  cactus(28, 97, 46 + grown, [
    [-1, 22 + (grown >> 1), 12 + (grown >> 2)],
    [1, 28 + (grown >> 1), 9 + (grown >> 2)],
  ]);
  if (more > 24) {
    cactus(-44, 95, 36 + (grown >> 1), [[1, 16, 9]]);
    cactus(238, 96, 42 + (grown >> 1), [
      [-1, 18, 10],
      [1, 25, 6],
    ]);
    stone(p, -18, 94, 14, 7, '#c0745c');
    stone(p, 262, 99, 20, 11, '#b86c5c');
  }
  cactus(174, 98, 30, [[1, 14, 8]]);
  /* small round ones, a skull, a tumbleweed */
  for (const [x, y, r] of [
    [50, 97, 6],
    [152, 96, 5],
  ]) {
    shadow(p, x, y + 1, r * 2 + 4);
    p.part(t => {
      const [a, b, d, e] = tones('#6aa85a');
      for (let j = 0; j < r * 1.7; j++) {
        const h = Math.sqrt(Math.max(0, 1 - ((j - r * 0.85) / (r * 0.95)) ** 2)) * r;
        for (let i = -h; i <= h; i++) t.put(x + i, y - j, Math.round(i) % 3 === 0 ? a : i > h * 0.5 ? e : i > 0 ? d : b);
      }
    });
    p.rect(x - 1, y - r * 1.7, 3, 1, '#ffd45e');
  }
  stone(p, 7, 99, 18, 10, '#c0745c');
  stone(p, 188, 100, 18, 9, '#b86c5c');
  shadow(p, 136, 99, 18);
  p.part(t =>
    t.art(
      128,
      89,
      [
        'h............h',
        'hh..........hh',
        '.hhwwwwwwwwhh.',
        '...wwwwwwww...',
        '...wkkwwkkw...',
        '...wkkwwkkw...',
        '....wwwwwws...',
        '....wwwwss....',
        '.....wkkw.....',
        '.....wwss.....',
      ],
      { h: '#fff0d8', w: '#fff8e8', s: '#dcc4a8', k: '#4a3040' },
    ),
  );
  return p;
}

/* ---- the magic forest ---- */
export function woods(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#141a4a', '#1a2660', '#223a78', '#2a568c', '#34789a', '#4a9ca4'], 88, T);
  stars(p, 40, 40, ['#ffffff', '#b0d4f4', '#5a80b8'], 44);
  const my = 40 + Math.round(T * 0.42);
  p.ell(104, my, 15, 15, '#c8f4ff30');
  disc(p, 104, my, 11, '#dffaff');
  disc(p, 103, my - 1, 9, '#f8ffff');
  for (const [x, y, r] of [
    [100, -4, 2],
    [108, 3, 2],
    [105, -5, 1],
    [99, 4, 1],
  ])
    disc(p, x, my + y, r, '#c4e8f0');
  const wood = (seed, gap, w, c, low) => {
    for (let x = L - 10 - mod(L, gap); x < R + 10; x += gap * (0.6 + hash(x + seed) * 0.8)) {
      if (Math.abs(x - 104) < low) continue;
      const k = w * (0.7 + hash(x * 2 + seed) * 0.6),
        lean = (hash(x * 3 + seed) - 0.5) * 9;
      for (let y = T; y < 92; y++) {
        const m = x + Math.sin(y / 17 + x) * 1.8 + lean * (1 - y / 92),
          h = k + Math.max(0, y - 72) ** 1.6 * 0.05;
        p.rect(m - h, y, h * 2, 1, c);
        p.put(m + (x < 104 ? h : -h), y, mix(c, '#a8f4f0', 0.35));
        /* bark, on the ones close by */
        if (w > 2)
          for (let i = -Math.floor(h) + 1; i < h - 1; i++) {
            const k = hash(Math.round(i) * 7 + Math.floor((y + hash(i + x) * 9) / 7) * 3 + x);
            if (k > 0.78) p.put(m + i, y, mix(c, k > 0.9 ? '#7ad0e0' : '#0c1c40', k > 0.9 ? 0.22 : 0.4));
          }
      }
      for (const [at, side] of [
        [22 + hash(x) * 12, 1],
        [34 + hash(x + 1) * 12, -1],
      ])
        for (let i = 0; i < (Math.abs(x + side * 14 - 104) < 20 ? 0 : 13); i++)
          p.rect(x + lean * (1 - at / 92) + side * (k + i), at - i * 0.7, 1, Math.max(1, 3 - i * 0.2), c);
    }
  };
  wood(3, 16, 1.5, '#2c6088', 10);
  wood(7, 25, 2.8, '#1f4470', 21);
  /* leaves overhead */
  full(p, T, 14, '#1c4c74');
  for (let x = L - 4; x < R + 8; x += 9) crown(p, x, T + 5, 8, '#1c4c74', x + 9);
  for (let x = L - 4; x < R + 8; x += 8) crown(p, x, T + 14 + rough(x, 5, 20) * 9 + Math.abs(x - 104) * -0.02, 8, '#24608a', x);
  for (let x = L - 4; x < R + 8; x += 10)
    if (Math.abs(x - 104) > 24) crown(p, x, T + 19 + rough(x, 9, 20) * 14, 8, '#2f8088', x + 5);
  /* ground of moss, a path that shines */
  for (let x = L; x < R; x++) {
    const top = Math.round(86 + rough(x, 7, 18) * 3);
    for (let y = top; y < B; y++) {
      const v = (y - top) / 17 + (th(x, y) - 0.5) * 0.3;
      p.put(x, y, y === top ? '#84ecc0' : v < 0.3 ? '#38967e' : v < 0.65 ? '#2c7870' : '#225c64');
      if (hash(x * 2.7 + y * 11) > 0.975) p.rect(x, y - 1, 1, 2, '#58c49c');
    }
  }
  tufts(p, 44, 89, B - 1, ['#1f5a5c', '#38967e', '#84ecc0'], { seed: 4 });
  for (const [x, y, w] of [
    [98, 89, 10],
    [86, 92, 13],
    [106, 95, 15],
    [84, 100, 18],
    [118, 101, 14],
  ]) {
    p.ell(x, y, w / 2, 1.6, '#6f8ab4');
    p.rect(x - w / 2 + 2, y - 1, w - 5, 1, '#b4d4ec');
  }
  /* mushrooms as big as houses, and one that is a house */
  const shroom = (x, y, h, w, c, home) => {
    const [a, b, d, e] = tones(c);
    shadow(p, x, y + 1, w * 1.1);
    const n = Math.round(w * 0.42),
      stem = j => (home ? 9 : w * 0.13) + Math.max(0, 5 - j) * 0.6 + (home ? 0 : Math.max(0, j - h + 7) * 0.3);
    p.part(t => {
      for (let j = 0; j < h; j++) {
        const k = stem(j);
        for (let i = -k; i <= k; i++) {
          const fibre = hash(Math.round(i) * 7 + Math.floor((j + hash(Math.round(i)) * 6) / 6) + x);
          t.put(
            x + i,
            y - j,
            fibre > 0.76 ? (i < 0 ? '#dcc8c4' : '#a490ac') : i < -k * 0.4 ? '#fff6ea' : i < k * 0.45 ? '#eedcd4' : '#b8a4b8',
          );
        }
      }
      /* moss at its foot */
      for (let i = -stem(0); i <= stem(0); i++)
        for (let j = 0; j < 1 + hash(i * 3 + x) * 3; j++) t.put(x + i, y - j, j ? '#58c49c' : '#38967e');
    });
    if (!home && h > 16)
      p.part(t => {
        /* its ring */
        const k = stem(h - 8) + 2;
        t.rect(x - k, y - h + 8, k * 2 + 1, 2, '#f8ece0');
        t.rect(x - k + 1, y - h + 10, k * 2 - 1, 1, '#cdb8bc');
        t.rect(x + k * 0.4, y - h + 8, k * 0.6, 2, '#d8c4c8');
      });
    p.part(t => {
      for (let j = 0; j < n; j++) {
        const k = (w / 2) * Math.sqrt(1 - (1 - (j + 1) / n) ** 2);
        for (let i = -k; i <= k; i++) {
          const v =
            -(i / (w / 2)) * 0.62 -
            (j / n) * 0.8 +
            0.42 +
            (th(x + i, y + j) - 0.5) * 0.24 +
            (hash((x + i) * 1.9 + j * 4.7) - 0.5) * 0.16;
          t.put(x + i, y - h - n + j + 3, v > 0.62 ? e : v > 0.2 ? d : v > -0.42 ? b : a);
        }
      }
      /* gills below the brim */
      const k = w / 2 - 1;
      for (let i = -k; i <= k; i++) {
        t.put(x + i, y - h + 3, mix(a, INK, 0.3));
        if (Math.abs(i) < k - 2) t.put(x + i, y - h + 4, mod(Math.round(i), 3) ? '#d8c0c8' : '#8c7490');
        if (Math.abs(i) < k - 5) t.put(x + i, y - h + 5, mod(Math.round(i), 3) ? '#b8a0b4' : '#74607c');
      }
      /* spots: large ones in the middle, small ones at the brim, each a little raised */
      const spots = [];
      for (let i = 0; i < 60 && spots.length < w / 4.5; i++) {
        const u = (hash(i * 2.7 + x) - 0.5) * w * 0.84,
          v = 2 + hash(i * 3 + x + 5) * (n - 5),
          edge = (w / 2) * Math.sqrt(1 - (1 - (v + 1) / n) ** 2),
          size = Math.min(2.6, (1 - Math.abs(u) / (w / 2)) * w * 0.07 + 0.5);
        if (Math.abs(u) > edge - 2 - size || v > n - 2.5 - size) continue;
        if (spots.some(([a, b, r]) => Math.hypot(a - u, (b - v) * 1.2) < r + size + 2.4)) continue;
        spots.push([u, v, size]);
        t.ell(x + u, y - h - n + v + 4, size + 0.5, size * 0.8 + 0.4, a);
        t.ell(x + u, y - h - n + v + 3, size + 0.5, size * 0.8 + 0.4, '#fff6ea');
        if (size > 1.2) t.put(x + u + 1, y - h - n + v + 4, '#e0c8cc');
      }
    });
    p.glow(x, y - h + 6, w * 0.7, 18, mix(c, '#ffffff', 0.3), 0.4);
  };
  shroom(166, 97, 20, 46, '#e0508a', true);
  p.part(t => {
    t.rect(161, 85, 7, 13, '#8a5438');
    t.rect(162, 84, 5, 1, '#8a5438');
    t.rect(161, 85, 2, 13, '#c08050');
  });
  p.put(166, 91, '#ffe27a');
  p.block(170, 82, 4, 5, '#ffd874');
  p.rect(170, 82, 4, 2, '#fff4c0');
  p.glow(171, 85, 20, 16, '#ffc060', 0.55);
  shroom(24, 97, 24, 34, '#4ac0e8', false);
  shroom(44, 98, 12, 20, '#8a6af0', false);
  shroom(8, 99, 10, 16, '#b05ae8', false);
  if (more > 24) {
    shroom(-46, 96, 34, 40, '#f0904a', false);
    shroom(-20, 98, 14, 22, '#4ac0e8', false);
    shroom(224, 97, 28, 32, '#8a6af0', false);
    shroom(246, 99, 12, 20, '#e0508a', false);
  }
  for (const [x, y] of [
    [140, 97],
    [146, 99],
    [57, 100],
    [188, 99],
  ])
    p.part(t => {
      t.rect(x, y - 4, 1, 4, '#eedcd4');
      t.rect(x - 1, y - 6, 3, 2, '#7af0d0');
    });
  return p;
}

/* ---- a cabin in the snow under northern lights ---- */
/* how high the northern lights hang */
export const aurora = () => 27 + Math.round(T * 0.42);
export function cabin(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#0c1238', '#101a48', '#162658', '#1e3668', '#2a4c7c', '#3c688e'], 78);
  stars(p, 90, 60, ['#ffffff', '#b4c4f0', '#5a70b0'], 52);
  /* the lights: curtains that hang from a line that winds */
  for (const [seed, base, tall, a, b] of [
    [3, aurora(), 30 - T * 0.4, '#4af0a0', '#3a90d0'],
    [8, aurora() + 11 - T * 0.12, 22 - T * 0.2, '#7af0c0', '#8a6ae8'],
  ])
    for (let x = L; x < R; x++) {
      const y0 = base + Math.sin(x / 26 + seed) * 7 + rough(x, seed, 20) * 7,
        k = tall * (0.55 + rough(x, seed + 4, 9) * 0.7);
      for (let j = 0; j < k; j++) {
        const u = j / k;
        p.put(x, y0 - j, mix(a, b, u) + (u < 0.12 ? 'b0' : u < 0.35 ? '84' : u < 0.65 ? '52' : '28'));
      }
    }
  /* mountains, blue in the night and lit by what is above them */
  const night = { c: '#5272a4', cool: '#101c4c', snow: '#d4ecf8', haze: ['#5c88b0', 66], to: 90 };
  mountains(p, { ...night, tops: chain(4, 38 - T * 0.22, 52, 0.95), base: 84, seed: 4, cap: 0.55 });
  mountains(p, { ...night, tops: chain(12, 20, 37, 1), base: 87, seed: 9, c: '#5f80b0', cap: 0.6 });
  /* firs with snow on them */
  const fir = (x, y, h) => {
    p.rect(x - 1, y - 3, 3, 4, '#4a3440');
    p.part(t => {
      for (let j = 0; j < h; j++) {
        const u = j / h,
          v = (j % 6) * 0.55 + u * h * 0.26;
        for (let i = -v; i <= v; i++)
          t.put(
            x + i,
            y - 3 - h + j,
            j % 6 < 2 || (i < 0 && j % 6 < 3)
              ? i < v * 0.4
                ? '#f4fbff'
                : '#b0cce4'
              : i < -v * 0.3
                ? '#3a7a74'
                : i < v * 0.4
                  ? '#2c6068'
                  : '#204858',
          );
      }
    });
  };
  for (let x = L - mod(L, 9); x < R; x += 7 + hash(x + 3) * 6) if (x < 70 || x > 112) fir(x, 85, 13 + hash(x) * 9);
  /* snow */
  for (let x = L; x < R; x++) {
    const top = Math.round(86 - rough(x, 7, 40) * 5);
    for (let y = top; y < B; y++) {
      const v = (y - top) / 20 + (th(x, y) - 0.5) * 0.2 + (rough(x, 11, 26) - 0.5) * 0.3;
      p.put(x, y, y === top ? '#ffffff' : v < 0.3 ? '#dceefa' : v < 0.7 ? '#c4dcf0' : '#accae4');
      if (hash(x * 3.9 + y * 7) > 0.985) p.put(x, y, '#ffffff');
    }
  }
  ripples(p, 20, 89, B - 2, '#ffffff', '#9cbcdc', { seed: 5, long: 11 });
  /* somebody walked from the snowman to the door */
  for (let i = 0; i < 14; i++) {
    const x = 68 + i * 5,
      y = 97 + Math.round(Math.sin(i / 3) * 1.4) + (i % 2) * 2;
    p.rect(x, y, 2, 1, '#8aaccf');
    p.rect(x, y + 1, 2, 1, '#f4fbff');
  }
  fir(12, 97, 40 - Math.round(T * 0.45));
  fir(32, 95, 26 - Math.round(T * 0.2));
  if (more > 24) {
    fir(-42, 97, 44 - Math.round(T * 0.45));
    fir(-20, 94, 24);
    fir(222, 96, 36 - Math.round(T * 0.4));
    fir(246, 98, 46 - Math.round(T * 0.4));
  }
  /* the cabin */
  shadow(p, 164, 97, 58);
  p.block(176, 46, 7, 16, '#7a6a78');
  p.part(t => t.rect(175, 43, 9, 3, '#f4fbff'));
  for (let j = 0; j < 6; j++) {
    p.part(t => {
      t.rect(140, 68 + j * 5, 50, 4, '#9a6440');
      t.rect(140, 68 + j * 5, 50, 1, '#cc925c');
      t.rect(140, 71 + j * 5, 50, 1, '#6c4434');
    });
    for (const x of [138, 187])
      p.part(t => {
        t.rect(x, 68 + j * 5, 5, 4, '#e0ac74');
        t.rect(x + 1, 69 + j * 5, 3, 2, '#b87c4c');
      });
  }
  p.part(t => {
    for (let j = 0; j < 17; j++)
      t.rect(156 - j * 1.35, 52 + j, 17 + j * 2.7, 1, j < 13 ? (j < 2 ? '#ffffff' : '#ecf6fd') : '#b8d2e8');
    for (let j = 2; j < 14; j++)
      for (let i = -10 - j * 1.35; i < 10 + j * 1.35; i++) {
        const v = field(i * 0.7 + j, j * 2.2, 5, 6) + (i / 40) * 0.5 + (th(i + 80, j) - 0.5) * 0.16;
        if (v > 0.6) t.put(164 + i, 52 + j, v > 0.8 ? '#b4cee6' : '#d2e4f2');
        else if (v < 0.3) t.put(164 + i, 52 + j, '#ffffff');
      }
    for (let i = 0; i < 60; i++) if (hash(i + 4) > 0.45) t.rect(134 + i, 69, 1, 1 + hash(i) * 3, '#d8eaf8');
  });
  p.block(147, 78, 11, 19, '#7a3c3c');
  p.rect(148, 79, 1, 17, '#b0605a');
  p.rect(152, 79, 1, 17, '#5c2c34');
  p.put(156, 88, '#ffe27a');
  p.part(t => t.ell(152, 82, 3, 3, '#3f8a5a'));
  p.ell(152, 82, 1, 1, '#7a3c3c');
  p.rect(151, 84, 3, 1, '#f04a4a');
  p.block(166, 77, 14, 10, '#ffcc6a');
  p.rect(166, 77, 14, 3, '#fff0b4');
  p.rect(172, 77, 2, 10, '#7a4a34');
  p.rect(166, 81, 14, 1, '#7a4a34');
  p.rect(165, 88, 16, 2, '#ffffff');
  p.glow(173, 82, 32, 24, '#ffb450', 0.6);
  p.glow(170, 98, 34, 6, '#ffb450', 0.5);
  /* a snowman and a sledge */
  shadow(p, 54, 98, 24);
  p.part(t => {
    for (const [y, r] of [
      [91, 7],
      [80, 5.4],
      [71, 4.4],
    ])
      for (let j = -r; j <= r; j++)
        for (let i = -r; i <= r; i++)
          if (i * i + j * j <= r * r + 2)
            t.put(54 + i, y + j, i + j < -r * 0.3 ? '#ffffff' : i + j < r * 0.6 ? '#e4f0fa' : '#b4cce4');
    t.rect(49, 66, 11, 1, '#3a3450');
    t.rect(51, 60, 7, 6, '#3a3450');
    t.rect(51, 64, 7, 1, '#e0483f');
    t.rect(49, 75, 11, 2, '#e0483f');
    t.rect(57, 77, 2, 5, '#e0483f');
  });
  p.put(52, 70, INK);
  p.put(56, 70, INK);
  p.rect(54, 72, 4, 1, '#ff8a34');
  for (const y of [81, 84, 90]) p.put(54, y, INK);
  p.line(
    [
      [49, 80],
      [42, 75],
    ],
    '#6a4a40',
  );
  p.line(
    [
      [59, 80],
      [65, 77],
    ],
    '#6a4a40',
  );
  shadow(p, 134, 99, 26);
  p.part(t => {
    t.rect(122, 91, 22, 2, '#d8503f');
    t.rect(122, 91, 22, 1, '#ff8a70');
    for (const x of [126, 138]) t.rect(x, 93, 2, 4, '#a86a44');
    t.rect(120, 97, 26, 1, '#c8d4e4');
    t.rect(119, 94, 1, 3, '#c8d4e4');
    t.rect(120, 93, 1, 1, '#c8d4e4');
  });
  return p;
}
