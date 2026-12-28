/* The meadow they all share: it follows the year and the time of day. It is also home to whoever has no place of their own. */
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
  sheet,
  sky,
  stars,
  th,
} from './brushes.js';

const LAND = {
  spring: { far: '#a4cfd0', near: '#8fd08c', leaf: '#f2a4c0', top: '#93d66c', dots: ['#ffffff', '#fff3a8', '#ffb0cc'] },
  summer: { far: '#93c8d0', near: '#74c27c', leaf: '#4aa45c', top: '#8ed262', dots: ['#ffe06b', '#ffffff', '#ff8a7a'] },
  autumn: { far: '#cdb3a6', near: '#d9a35d', leaf: '#e07b35', top: '#e0b863', dots: ['#c4532f', '#e8902f', '#a8432c'] },
  winter: { far: '#9dc1e2', near: '#b4d2e6', leaf: '#3a8274', top: '#f2f9ff', dots: ['#ffffff', '#b3cfe8', '#ffffff'] },
};
const NIGHT = '#1c1e52';
export function meadow(more, { season = 'summer', dark = false, up, down } = {}) {
  const p = sheet(more, up, down),
    at = (c, t = 0.6) => (dark ? mix(c, NIGHT, t) : c),
    land = LAND[season],
    snow = season === 'winter';
  sky(
    p,
    dark
      ? ['#101238', '#181a48', '#242760', '#353a78', '#4b5090']
      : snow
        ? ['#8fbde6', '#a8cfee', '#c2dff4', '#dcedf8', '#eff6fa']
        : ['#5fb0ec', '#7fc2f1', '#a2d4f5', '#c6e6f9', '#e4f3f8'],
    76,
  );
  if (dark) {
    stars(p, 60, 56, ['#ffffff', '#a9adea', '#6d71b8'], 61);
    for (let y = -7; y <= 7; y++)
      for (let x = -7; x <= 7; x++)
        if (x * x + y * y <= 54 && (x - 4) ** 2 + (y + 3) ** 2 > 38) p.put(144 + x, 38 + y, '#fff0c2');
  } else {
    disc(p, 146, 36, 7, '#fff3b5');
    disc(p, 145, 35, 5, '#fffce4');
  }
  const cl = dark ? ['#5a5e9c', '#4c508e', '#40447e', '#363a70'] : ['#ffffff', '#ffffff', '#e6f1fa', '#c6def2'];
  high(p, cl);
  puff(
    p,
    [
      [34, 40, 5],
      [43, 36, 7],
      [53, 38, 6],
      [62, 41, 4],
      [26, 42, 3],
    ],
    cl,
    44,
  );
  puff(
    p,
    [
      [96, 30, 3],
      [103, 28, 5],
      [111, 30, 4],
    ],
    cl,
    33,
  );
  puff(
    p,
    [
      [172, 48, 4],
      [180, 45, 6],
      [189, 47, 5],
    ],
    cl,
    51,
  );
  /* mountains, then hills */
  for (let x = L; x < R; x++) {
    const k = mod(x + 14, 52) / 52,
      n = Math.floor((x + 14) / 52),
      top = 72 - (1 - Math.abs(k - 0.5) * 2) * (18 + hash(n + 4) * 13) - rough(x, 5, 7) * 3;
    for (let y = Math.round(top); y < 80; y++) {
      const cap = y - top < 6 + bump(x, 8, 4) * 5,
        shade = k > 0.5 + (bump(y, 3, 5) - 0.5) * 0.1;
      p.put(
        x,
        y,
        at(
          cap && season !== 'summer'
            ? shade
              ? mix('#ffffff', land.far, 0.45)
              : '#ffffff'
            : shade
              ? mix(land.far, '#5a6a9a', 0.24)
              : land.far,
          0.66,
        ),
      );
    }
  }
  const hill = (seed, base, up, long, c) => {
    for (let x = L; x < R; x++) {
      const top = Math.round(base - rough(x, seed, long) * up);
      for (let y = top; y < B; y++) p.put(x, y, y === top ? mix(c, '#ffffff', dark ? 0.16 : 0.4) : c);
    }
  };
  hill(4, 80, 16, 40, at(mix(land.near, land.far, 0.45)));
  hill(9, 84, 11, 34, at(land.near));
  /* a fence follows the hill */
  for (let x = L - mod(L, 11); x < R; x += 11) {
    const y = Math.round(85 - rough(x, 9, 34) * 8);
    p.rect(x, y - 7, 2, 8, at('#a47c58'));
    p.rect(x, y - 7, 1, 8, at('#d0a87c'));
    if (snow) p.rect(x, y - 8, 2, 1, at('#ffffff'));
    const z = Math.round(85 - rough(x + 11, 9, 34) * 8);
    for (const d of [5, 2])
      p.line(
        [
          [x + 2, y - d],
          [x + 11, z - d],
        ],
        at('#bc926a'),
      );
  }
  /* trees: round ones, and firs in winter */
  const tree = (x, y, r, seed) => {
    if (snow) {
      p.rect(x - 1, y - 4, 3, 5, at('#5f4436'));
      p.part(
        t => {
          const h = Math.round(r * 2.5);
          for (let j = 0; j < h; j++) {
            const v = (j % 7) * 0.55 + (j / h) * r * 0.72;
            for (let i = -v; i <= v; i++)
              t.put(
                x + i,
                y - 3 - h + j,
                at(j % 7 < 2 ? (i < v * 0.4 ? '#ffffff' : '#c8dcee') : i < 0 ? land.leaf : mix(land.leaf, '#17334a', 0.4)),
              );
          }
        },
        at(INK, 0.1),
      );
    } else {
      p.part(t => {
        t.rect(x - 1, y - r * 1.1, 4, r * 1.1, at('#8a5c40'));
        t.rect(x - 1, y - r * 1.1, 1, r * 1.1, at('#b88460'));
      });
      p.part(t => crown(t, x + 0.5, y - r * 1.6, r, at(land.leaf), seed), at(mix(land.leaf, INK, 0.75), 0.4));
    }
  };
  tree(14, 88, 11, 3);
  tree(36, 86, 7, 8);
  tree(178, 88, 12, 5);
  tree(157, 86, 7, 11);
  for (let x = L - mod(L, 47) + 8; x < R; x += 47) if (x < -4 || x > 198) tree(x, 87, 8 + hash(x) * 4, x);
  /* the ground they stand on */
  for (let x = L; x < R; x++) {
    const top = Math.round(88 + rough(x, 15, 30) * 2);
    for (let y = top; y < B; y++) {
      const v = (y - top) / 16 + (th(x, y) - 0.5) * 0.2,
        c = snow
          ? v < 0.35
            ? '#ffffff'
            : v < 0.75
              ? '#e6f1fa'
              : '#cfe2f2'
          : v < 0.3
            ? land.top
            : mix(land.top, '#2f7a3c', v < 0.72 ? 0.16 : 0.3);
      p.put(
        x,
        y,
        at(
          y === top
            ? mix(land.top, '#ffffff', 0.45)
            : season === 'autumn' && v >= 0.3
              ? mix(land.top, '#9a6a34', v < 0.72 ? 0.2 : 0.36)
              : c,
        ),
      );
      if (!snow && hash(x * 2.7 + y * 19) > 0.97) p.rect(x, y - 1, 1, 2, at(mix(land.top, '#2f6a34', 0.45)));
    }
  }
  for (let i = 0; i < across(24); i++) {
    const x = along(hash(i + 21)),
      y = 93 + hash(i + 31) * 10,
      c = at(land.dots[i % 3], 0.4);
    if (snow || season === 'autumn') p.rect(x, y, 2 + (i % 2), 1, c);
    else {
      p.rect(x - 1, y, 3, 1, c);
      p.rect(x, y - 1, 1, 3, c);
      p.put(x, y, at('#f0a030', 0.4));
    }
  }
  if (!dark && !snow) full(p, B - 1, 1, mix(land.top, '#2f6a34', 0.4));
  return p;
}
