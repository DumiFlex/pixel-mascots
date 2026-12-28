/* A trip to the sea floor, where a ship lies that did not make it */
import { B, HIGH, INK, L, R, T, hash, mix, mod, rough, shadow, sheet, sky, tones } from './brushes.js';
import { pebbles } from './nature.js';

/* The ship: its front half with the bow to the left, its ribs where it broke in two, and, when there is room, the other half.
   deck(x) is its upper edge there, stem(y) where the bow begins at that row */
const deck = x => 60 - Math.max(0, 152 - x) ** 1.7 * 0.034 - Math.max(0, x - 166) * 0.03,
  stem = y => 120 + Math.max(0, y - 50) ** 1.5 * 0.085,
  WOOD = ['#a88460', '#8c6c52', '#7a5c4a', '#664c42'];
const hull = (t, from, to, left, right) => {
  for (let x = from; x <= to; x++) {
    const top = Math.round(deck(x));
    for (let y = top; y < 96; y++) {
      if (x < left(y) || x > right(y)) continue;
      const j = y - top,
        band = Math.floor(j / 4),
        k = hash(band * 7 + Math.floor((x + band * 9) / 17)),
        seam = j % 4 === 3 || mod(x + band * 9, 17) === 0;
      let c = j < 2 ? '#d0aa7c' : seam ? '#4a3838' : WOOD[Math.min(3, Math.floor(k * 1.6 + j / 15))];
      if (j > 9 && j < 13) c = j === 12 ? '#4a3838' : j === 10 ? '#c89a5c' : '#a87a48'; // the strake round the ship
      if (!seam && j % 4 === 0 && j > 2 && (j < 9 || j > 13)) c = mix(c, '#e0c498', 0.22);
      if (j > 26 && hash(x * 1.7 + y * 3) > 0.72) c = '#5a7a58';
      t.put(x, y, mix(c, '#2a6a9c', 0.12));
    }
  }
};
/* threads of green that hang over an edge */
const weedy = (t, x, y, n) => {
  for (let i = 0; i < n; i++) {
    const long = hash(x * 3 + i) ** 2 * 9 + 1;
    for (let j = 0; j < long; j++) t.put(x + i + (j > 4 ? 1 : 0), y + j, j < 1 ? '#8ac86a' : i % 2 ? '#3f8a58' : '#5aa860');
  }
};
function wreck(p, more) {
  const shade = c => mix(c, '#2a6a9c', 0.12),
    [ma, mb, md, me] = tones(shade('#8a6a50')),
    up = Math.min(6, 6 + Math.round(T * 0.4)), // the mast gets longer with the picture
    lean = y => 163 + Math.round((60 - y) / 7),
    pole = (t, y0, y1, w) => {
      for (let y = y0; y < y1; y++) {
        const x = lean(y);
        t.rect(x, y, w, 1, mb);
        t.put(x, y, me);
        t.put(x + 1, y, md);
        t.put(x + w - 1, y, ma);
      }
    };
  /* ropes to climb up the mast */
  for (let k = 0; k < 4; k++)
    p.line(
      [
        [146 + k * 4, deck(146 + k * 4)],
        [lean(up + 16) + 1, up + 16],
      ],
      '#4c5c74',
    );
  for (let y = up + 24; y < 57; y += 5) {
    const u = (y - up - 16) / (58 - up - 16),
      x = lean(up + 16) + 1;
    p.rect(x + (146 - x) * u, y, Math.max(1, 12 * u), 1, '#4c5c74');
  }
  /* what is left of a sail, below its yard */
  const yard = up + 9;
  p.part(t => {
    for (let i = -13; i < 15; i++) {
      const long = 15 + rough(i + 40, 6, 6) * 17 - (i > 4 ? (i - 4) * 1.4 : 0);
      for (let j = 0; j < long; j++) {
        if (hash(Math.floor((i + 40) / 3) * 3 + Math.floor(j / 4) * 7) > 0.9 && j > 5) continue;
        t.put(lean(yard) + 1 + i, yard + 2 + j, mod(i + 40, 7) === 0 ? '#8cb0c4' : mod(i + 40, 7) < 3 ? '#cfe2e6' : '#b0ccd6');
      }
    }
  }, '#2c4a68');
  p.part(t => pole(t, up, 62, 4));
  p.part(t => {
    t.rect(lean(yard) - 15, yard, 34, 2, mb);
    t.rect(lean(yard) - 15, yard, 34, 1, me);
  });
  /* the basket for the look-out, and the end where the mast broke */
  for (const [i, j] of [
    [0, 2],
    [2, 3],
    [3, 1],
  ])
    p.rect(lean(up) + i, up - j, 1, j, me);
  /* the bowsprit */
  p.part(t => {
    for (let i = 0; i < 27; i++)
      (t.rect(124 - i, 50 - Math.round(i / 3), 1, 3, i > 24 ? me : mb), t.put(124 - i, 50 - Math.round(i / 3), me));
  });
  /* the other half, a little lower */
  if (more > 16)
    p.part(t => {
      /* the stern: decks that rise to the captain's cabin. high(x) is its upper edge, back(y) where it ends */
      const high = x => Math.round(x < 238 ? 63 + (x - 216) * 0.05 : x < 252 ? 52 - (x - 238) * 0.12 : 41 - (x - 252) * 0.16),
        back = y => 276 - Math.max(0, y - 58) ** 1.5 * 0.06;
      for (let x = 216; x < 280; x++) {
        const top = high(x);
        for (let y = top; y < 96; y++) {
          if (x < 217 + rough(y, 7, 4) * 15 - (y < 70 ? 2 : 0) || x > back(y)) continue;
          const j = y - 60 - Math.round((x - 216) * -0.07), // the planks bend up towards the end
            band = Math.floor(j / 4),
            k = hash(band * 7 + Math.floor((x + band * 9) / 17)),
            seam = mod(j, 4) === 3 || mod(x + band * 9, 17) === 0;
          let c = y - top < 2 ? '#d0aa7c' : seam ? '#4a3838' : WOOD[Math.min(3, Math.floor(k * 1.6 + Math.max(0, j) / 15))];
          if (j > 9 && j < 13) c = j === 12 ? '#4a3838' : j === 10 ? '#c89a5c' : '#a87a48';
          else if (!seam && mod(j, 4) === 0 && y - top > 2) c = mix(c, '#e0c498', 0.22);
          if (!seam && hash(x * 2.1 + y * 5) > 0.94) c = '#5c4640'; // knots and nail holes
          if (y > 86 && hash(x * 1.7 + y * 3) > 0.72) c = '#5a7a58';
          if (x > back(y) - 2) c = '#c89a5c';
          t.put(x, y, shade(c));
        }
      }
    });
  if (more > 16) {
    /* rails with turned posts on each deck, broken here and there */
    for (const [from, to, y0] of [
      [224, 238, 62],
      [240, 252, 51],
      [254, 274, 39],
    ]) {
      for (let x = from; x < to; x += 4) if (hash(x + 2) > 0.2) p.block(x, y0 - 5 - (x - from) * 0.12, 1, 5, shade('#a88460'));
      for (let x = from; x < to; x++)
        if (hash(Math.floor(x / 5)) > 0.18) p.rect(x, y0 - 6 - Math.round((x - from) * 0.12), 1, 2, shade('#c89a5c'));
    }
    /* the cabin: windows with small panes in a carved frame, one of them is broken */
    p.block(253, 48, 21, 2, shade('#d8a860'));
    p.block(253, 61, 21, 2, shade('#d8a860'));
    for (const x of [255, 262, 269]) {
      p.block(x, 51, 5, 9, shade('#e0b870'));
      p.rect(x + 1, 52, 3, 7, '#16304c');
      if (x !== 262) {
        p.rect(x + 2, 52, 1, 7, shade('#e0b870'));
        p.rect(x + 1, 55, 3, 1, shade('#e0b870'));
        p.put(x + 1, 53, '#6ab4d8');
      } else p.rect(x + 1, 57, 1, 2, '#6ab4d8');
    }
    /* gun ports, one closed, and a hole with ribs behind it */
    for (const x of [241, 256]) {
      p.block(x, 76, 7, 6, shade('#b08a5c'));
      p.rect(x + 1, 77, 5, 4, x > 250 ? shade('#7a5c4a') : '#142640');
      if (x > 250) p.rect(x + 3, 77, 1, 4, shade('#4a3838'));
    }
    for (let y = 80; y < 94; y++)
      for (let x = 224; x < 240; x++) {
        const far = Math.hypot((x - 232) / 7, (y - 87) / 6) + (hash(Math.floor(y / 2) * 3 + (x > 232 ? 9 : 0)) - 0.5) * 0.36;
        if (far <= 1) p.put(x, y, far > 0.82 ? '#3a2c34' : mod(x, 5) < 2 ? '#3c4a5c' : '#122238');
      }
    /* the lantern it was found by, and the rudder */
    p.block(276, 38, 2, 8, shade('#8c6c52'));
    p.block(275, 32, 5, 6, shade('#e8c46a'));
    p.rect(276, 33, 3, 4, '#2c5878');
    p.block(272, 76, 6, 19, shade('#7a5c4a'));
    p.rect(272, 76, 2, 19, shade('#a88460'));
    for (const y of [80, 88]) p.rect(270, y, 7, 2, shade('#5a6474'));
    weedy(p, 240, 53, 9);
    weedy(p, 258, 64, 11);
    weedy(p, 226, 64, 8);
    for (let x = 214; x < 288; x++) {
      const h = 3 + rough(x, 9, 12) * 6 * Math.min(1, (x - 213) / 14, (288 - x) / 14);
      for (let y = Math.round(96 - h); y < 97; y++)
        p.put(x, y, y < 97 - h ? '#f4ecc0' : hash(x * 3 + y * 5) > 0.8 ? '#ecdca8' : '#d2c498');
    }
  }
  /* ribs where it broke: they stand in the sand behind the last planks */
  for (let k = 0; k < 4; k++) {
    const x = 182 + k * 7,
      top = 64 + k * 5 + Math.round(hash(k + 3) * 5);
    p.part(t => {
      for (let y = top; y < 96; y++) {
        const m = x + Math.round(((96 - y) / 34) ** 2 * 5);
        t.rect(m, y, 3, 1, shade('#8c6c52'));
        t.put(m, y, shade('#c8a47a'));
        t.put(m + 2, y, shade('#5c4640'));
      }
    });
  }
  /* the front half */
  p.part(t => {
    hull(t, 118, 188, stem, y => 176 + rough(y, 11, 5) * 13 - (y < 66 ? 2 : 0) - (y > 84 ? 3 : 0));
    /* the wood that cuts the water */
    for (let y = 47; y < 95; y++) {
      const x = Math.floor(stem(y));
      t.rect(x - 1, y, 3, 1, shade('#5c4640'));
      t.put(x - 1, y, shade('#c8a47a'));
    }
  });
  /* a rail on deck */
  for (let x = 128; x < 176; x += 6) {
    const y = Math.round(deck(x));
    if (x === 158 || x === 164) continue;
    p.block(x, y - 5, 1, 4, shade('#a88460'));
  }
  for (let x = 127; x < 156; x++) p.rect(x, Math.round(deck(x)) - 7, 1, 2, shade(x % 9 ? '#c09a70' : '#8c6c52'));
  /* ports for the guns, one still has its lid */
  for (const x of [134, 148]) {
    const y = Math.round(deck(x + 3)) + 16;
    p.block(x, y, 7, 6, shade('#b08a5c'));
    p.rect(x + 1, y + 1, 5, 4, '#142640');
  }
  p.block(133, Math.round(deck(137)) + 11, 9, 3, shade('#8c6c52'));
  /* the hole, with ribs behind it */
  for (let y = 74; y < 90; y++)
    for (let x = 158; x < 176; x++) {
      const far = Math.hypot((x - 167) / 8.5, (y - 82) / 7.5) + (hash(Math.floor(y / 2) * 3 + (x > 167 ? 9 : 0)) - 0.5) * 0.34;
      if (far > 1) continue;
      p.put(x, y, far > 0.84 ? '#3a2c34' : mod(x, 6) < 2 && y > 75 ? '#3c4a5c' : '#122238');
    }
  /* a golden fish leads the way */
  p.part(t =>
    t.art(112, 50, ['..yyy..y', '.ywyyyyy', 'ykyyyoyo', '.yyyooyy', '..ooo..o'], {
      y: '#ffd45e',
      w: '#fff2b8',
      o: '#d8922a',
      k: INK,
    }),
  );
  /* what has grown on it since */
  weedy(p, 139, 57, 11);
  weedy(p, 165, 60, 14);
  weedy(p, lean(yard) - 13, yard, 9);
  /* sand that has drifted against it */
  for (let x = 134; x < 214; x++) {
    const h = 3 + rough(x, 9, 12) * 6 * Math.min(1, (x - 133) / 14, (214 - x) / 14);
    for (let y = Math.round(96 - h); y < 97; y++)
      p.put(x, y, y < 97 - h ? '#f4ecc0' : hash(x * 3 + y * 5) > 0.8 ? '#ecdca8' : '#d2c498');
  }
}
export function seafloor(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#5fd0e0', '#45b8d8', '#339dcc', '#2a82bc', '#256aa8', '#205694', '#1c4680'], 92, T);
  /* light from above */
  for (let k = Math.floor((L - 40) / 38); k < R / 38 + 2; k++) {
    const x = 24 + k * 38 + hash(k + 2) * 9,
      w = 4 + hash(k + 5) * 8;
    for (let y = T; y < 86; y++)
      for (let i = 0; i < w + (y - T) * 0.06; i++)
        p.put(x + i - Math.round(y * 0.22), y, y < 30 + T * 0.4 ? '#d8fff440' : y < 60 ? '#d8fff42a' : '#d8fff414');
  }
  /* a forest of kelp in the distance; it goes up as far as there is water */
  for (let k = 0; k < (R - L) / 9; k++) {
    const x = L + k * 9 + hash(k + 2) * 7,
      near = hash(k + 9) > 0.6;
    if (hash(Math.floor(k / 4) + 5) > 0.62) continue;
    const top = 24 + hash(k + 4) * 26 + T * (0.35 + hash(k + 7) * 0.55),
      c = near ? '#2a7c92' : '#2f86a8';
    for (let y = Math.round(top); y < 92; y++) {
      const m = x + Math.sin(y / 13 + k) * 2.2;
      p.put(m, y, c);
      if (near) p.put(m + 1, y, mix(c, '#205694', 0.4));
      if (mod(y + k, 7) < 3)
        p.rect(
          mod(y + k, 14) < 7 ? m + 1 : m - 3 + (mod(y + k, 7) === 0 ? 1 : 0),
          y,
          mod(y + k, 7) === 1 ? 4 : 3,
          1,
          near ? '#38949c' : c,
        );
    }
  }
  /* rocks far away */
  const reef = (seed, base, up, long, c) => {
    for (let x = L; x < R; x++) {
      const top = Math.round(base - rough(x, seed, long) * up);
      const lean = rough(x + 3, seed, long) - rough(x - 3, seed, long);
      for (let y = top; y < B; y++) {
        /* ledges and clefts, lighter towards the surface, and growth on the upper edge */
        const d = y - top,
          v =
            lean * 2.2 +
            (rough(x + d * 0.5, seed + 3, 7) - 0.5) * 1.5 +
            (rough(d - x * 0.2, seed + 6, 5) - 0.5) * 0.8 -
            d * 0.012;
        p.put(x, y, d < 1 ? mix(c, '#9fe8f0', 0.36) : v > 0.42 ? mix(c, '#7fd0e8', 0.2) : v < -0.4 ? mix(c, '#0c2c60', 0.34) : c);
      }
      if (hash(x * 2.3 + seed) > 0.72)
        for (let j = 1; j < 2 + hash(x + seed) * 5; j++) p.put(x + (j > 3 ? 1 : 0), top - j, mix(c, '#3fae9c', 0.4));
    }
  };
  reef(5, 84, 34, 24, '#24629e');
  reef(12, 90, 26, 17, '#1f528c');
  /* sand in ripples */
  for (let x = L; x < R; x++) {
    const top = Math.round(87 + rough(x, 8, 26) * 4);
    for (let y = top; y < B; y++) {
      const w = Math.sin(x / 7 + (y - top) * 1.7 + rough(x, 3, 20) * 5),
        v = (y - top) / 17;
      p.put(x, y, y === top ? '#f4ecc0' : w > 0.72 ? '#ecdca8' : w < -0.8 ? '#a89c88' : v < 0.4 ? '#d2c498' : '#c0b48e');
      if (hash(x * 4.1 + y * 5.3) > 0.985) p.put(x, y, '#fff8dc');
    }
  }
  pebbles(p, 26, 90, B - 2, '#a89a88', { seed: 3 });
  wreck(p, more);
  /* the chest */
  shadow(p, 158, 100, 30);
  p.part(t => {
    t.rect(147, 82, 21, 7, '#8a5434');
    t.rect(147, 82, 21, 1, '#c88a54');
    t.rect(148, 83, 19, 5, '#3a2430');
    for (const x of [147, 157, 167]) t.rect(x, 82, 1, 7, '#e8c46a');
  });
  p.part(t => {
    for (let i = 0; i < 17; i++)
      for (let j = 0; j < 3 + Math.sin((i / 16) * Math.PI) * 3; j++)
        t.put(149 + i, 91 - j, hash(i * 3 + j * 5) > 0.6 ? '#fff0a8' : hash(i + j * 7) > 0.4 ? '#ffc93c' : '#d8922a');
  });
  p.wood(147, 91, 21, 9, '#a5683f', 4);
  for (const x of [148, 166]) p.rect(x, 91, 2, 9, '#e8c46a');
  p.block(156, 92, 3, 4, '#ffe27a');
  p.put(157, 94, INK);
  /* corals */
  const coral = (x, y, h, c) => {
    const [a, b, d, e] = tones(c),
      /* an arm: out to the side in a bow, and then up */
      arm = (t, x0, y0, out, long, w) => {
        const n = Math.abs(out),
          s = Math.sign(out);
        let m = x0,
          top = y0;
        for (let k = 0; k < n; k++) {
          m = x0 + s * k;
          top = y0 - Math.round((k / n) ** 2 * n * 0.7);
          t.rect(m, top - 1, 1, w + 1, b);
          t.put(m, top - 1, d);
          t.put(m, top + w - 1, a);
        }
        for (let j = 0; j < long; j++) {
          const i = m - (w >> 1);
          if (j < long - 1) (t.rect(i, top - j, w, 1, b), t.put(i, top - j, d), t.put(i + w - 1, top - j, a));
          else t.rect(i + (w > 2 ? 1 : 0), top - j, w > 2 ? w - 2 : w, 1, e);
          if (j === long - 2) t.rect(i, top - j, w, 1, d);
        }
      };
    p.part(t => {
      arm(t, x, y - h * 0.5, -h * 0.34, h * 0.26, 3);
      arm(t, x, y - h * 0.3, h * 0.42, h * 0.3, 3);
      arm(t, x, y - h * 0.66, h * 0.2, h * 0.3, 3);
      arm(t, x - h * 0.2, y - h * 0.56, -h * 0.24, h * 0.1, 2);
      arm(t, x, y, 0, h, 4);
      for (let j = 0; j < 3; j++) t.rect(x - 2 - (j >> 1), y - 2 + j, 5 + j, 1, b);
      for (let j = 4; j < h - 3; j += 5) t.put(x - 1 + (j % 2), y - j, e);
    });
  };
  shadow(p, 26, 98, 46);
  coral(15, 97, 36, '#f0648c');
  coral(42, 97, 23, '#ff9a4a');
  p.part(t => {
    const [a, b, d, e] = tones('#b45ae0');
    for (let j = 0; j < 12; j++) {
      const h = Math.sqrt(1 - (1 - (j + 1) / 12) ** 2) * 10;
      for (let i = -h; i <= h; i++)
        t.put(29 + i, 86 + j, (Math.round(i) + (j % 3)) % 4 === 0 ? a : i < -h * 0.5 ? e : i < 0 ? d : b);
    }
  });
  if (more > 16) {
    /* further out: sponges like chimneys, and one more coral */
    shadow(p, -36, 98, 34);
    coral(-52, 97, 28, '#f0b848');
    for (const [x, h, w] of [
      [-38, 26, 7],
      [-29, 18, 7],
      [-45, 13, 6],
    ])
      p.part(t => {
        const [a, b, d] = tones('#8a6ae0');
        for (let j = 0; j < h; j++)
          for (let i = 0; i < w; i++) t.put(x + i, 97 - j, i < 2 ? d : i > w - 3 ? a : j % 4 ? b : mix(a, b, 0.5));
        t.rect(x, 97 - h, w, 1, '#c8b0ff');
        t.rect(x + 1, 98 - h, w - 2, 1, '#3a2470');
      });
  }
  /* anemone with somebody living in it */
  shadow(p, 59, 98, 18);
  p.part(t => {
    for (let k = 0; k < 8; k++)
      for (let j = 0; j < 10 - Math.abs(k - 3.5); j++)
        t.rect(
          51 + k * 2.2 + Math.sin(j / 2 + k) * 0.8,
          96 - j,
          2,
          1,
          j > 6 - Math.abs(k - 3.5) ? '#ffe0f0' : k % 2 ? '#f07ab8' : '#c8509c',
        );
  }, '#4a1c48');
  p.part(
    t => t.art(118, 98, ['...r...', '...r...', 'rrryrrr', '.ryyyr.', '..rrr..', '.rr.rr.'], { r: '#ff7a5a', y: '#ffb48a' }),
    '#8a3a34',
  );
  return p;
}
