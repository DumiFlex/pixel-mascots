/* The hats out of the treasures of the four islands: a fur hat, a pharaoh's cloth, a small octopus and a flying cap.
   Each is drawn as it looks from the front and from the side (docs/MASCOTS.md, "A hat has a front and a side"). The side looks
   to the left, and whoever looks back over his shoulder wears it the other way round.
   x is counted from the middle of the head, y upwards from the lower edge of the hat; what hangs down is under 0.
   w is how wide the head is there. No outlines: every mascot draws its own round what it wears. */

const { round, abs, max, min, hypot, floor, sin, atan2, PI } = Math;
const clamp = (v, a, b) => max(a, min(b, v));
const R = 34; // from the middle to every side

/* a sheet that keeps the light in mind: whatever is put on it has a light edge at the top left and a dark one at the bottom right */
const easel = () => {
  const N = 2 * R + 1,
    px = new Array(N * N).fill(null),
    at = (x, y) => (R - round(y)) * N + R + round(x),
    dot = (x, y, c) => c && (px[at(x, y)] = c);
  /* is(x, y) says what belongs to it. c: light, itself, dark. seam: the line between it and what is behind it */
  const part = (is, c, { seam, look, soft } = {}) => {
    for (let y = R; y >= -R; y--)
      for (let x = -R; x <= R; x++) {
        if (!is(x, y)) {
          if (seam && px[at(x, y)] && (is(x - 1, y) || is(x + 1, y) || is(x, y + 1) || is(x, y - 1))) dot(x, y, seam);
          continue;
        }
        const own = look?.(x, y);
        dot(
          x,
          y,
          own ||
            (!is(x + 1, y) || !is(x, y - 1) || (!soft && !is(x + 2, y - 1))
              ? c[2]
              : !is(x - 1, y) || !is(x, y + 1)
                ? c[0]
                : c[1]),
        );
      }
  };
  /* rows of letters, x and y the lower left corner */
  const rows = (l, c, x, y) => l.forEach((r, j) => [...r].forEach((k, i) => dot(x + i, y + l.length - 1 - j, c[k])));
  /* cut out, with the pin in the middle of the lower edge, or as far beside and under it as aside and deep say */
  const done = (deep = 0, aside = 0) => {
    let [x0, y0, x1, y1] = [N, N, 0, 0];
    px.forEach((c, i) => {
      if (!c) return;
      const [x, y] = [i % N, floor(i / N)];
      [x0, y0, x1, y1] = [min(x0, x), min(y0, y), max(x1, x), max(y1, y)];
    });
    const out = [];
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) out.push(px[y * N + x]);
    return { w: x1 - x0 + 1, h: y1 - y0 + 1, px: out, pin: [R - x0 + aside, R - y0 - deep] };
  };
  return { part, dot, rows, done };
};
/* a dome over the lower edge: half as wide as it is, h high, the larger n the boxier */
const dome =
  (half, h, n = 2.4, from = 0) =>
  (x, y) =>
    y >= from && (abs(x) / (half + 0.4)) ** n + (max(0, y) / (h + 0.4)) ** n <= 1;
/* a flap with a round end: from its middle m, half as wide as it is, down to low */
const flap = (m, half, high, low) => (x, y) =>
  y <= high &&
  y >= low &&
  abs(x - m) <= half - (y < low + half ? half - Math.sqrt(max(0, half ** 2 - (low + half - y) ** 2)) : 0) + 0.3;

/* ---- the fur hat ---- */
const SKIN = ['#b57a50', '#8f5a39', '#6b412b'],
  FUR = ['#fff6e2', '#f0dcb6', '#cda878'],
  CUT = '#4a2c20';
/* fur ends in tufts, not in a line */
const tufts = (x, n = 4) => [0, 1, 1, 0][((round(x) % n) + n) % n];
const strand = (x, y) => ((((x + y * 2) % 7) + 7) % 7 === 0 && ((y % 3) + 3) % 3 === 1 ? FUR[2] : null);
const furHat = ({
  w,
  side,
  h = round(w * 0.42),
  band = clamp(round(w * 0.24), 3, 7),
  long = clamp(round(w * 0.32), 4, 8),
  ear = 0.24,
  out = 0,
}) => {
  const s = easel(),
    half = (w - 1) / 2,
    wide = clamp(w * 0.13, 1.6, 2.6);
  const ears = side ? [half * ear * 2] : [-(half + wide - 0.6 + out), half + wide - 0.6 + out];
  const hang = m => {
    const f = wide + (side ? 1.2 : 0);
    s.part((x, y) => flap(m, f, 1, -long)(x, y + (y < -long + 2 ? 0 : 0)), FUR, { seam: CUT, look: strand });
    if (f > 2) s.part(flap(m, f - 1.4, 0, -long + 2), SKIN, { soft: true });
  };
  if (!side) ears.forEach(hang);
  s.part(dome(half - 0.6, h, 2.6), SKIN);
  /* sewn together over the top */
  if (w > 16)
    for (let y = band; y < h; y++)
      s.dot(round((side ? -0.12 : 0) * w + (side ? 1 : 0) * sin((y / h) * 2) * 1.5), y, y % 2 ? SKIN[2] : CUT);
  if (side) {
    /* it goes down further at the neck */
    s.part((x, y) => x > half * 0.55 && x <= half + 1 && y >= -2 + tufts(x) && y < band, FUR, { look: strand });
    ears.forEach(hang);
  }
  s.part(
    (x, y) =>
      abs(x) <= half + 1 - (y < 1 || y > band - 1 ? 0.6 : 0) && y >= (abs(x) > half - 1 ? 1 : 0) && y < band + tufts(x + 1),
    FUR,
    { seam: CUT, look: strand },
  );
  return s;
};

/* ---- the cloth of a pharaoh ---- */
const GOLD = ['#fff0a0', '#ffcb45', '#d9952a'],
  LAPIS = ['#5a96e8', '#2f6fc4', '#1f4a8f'];
const cloth = ({
  w,
  side,
  h = round(w * 0.36),
  long = clamp(round(w * 0.42), 5, 12),
  out = 0,
  back = 0,
  e = clamp(w * 0.1, 1, 2.6),
}) => {
  const s = easel(),
    half = (w - 1) / 2,
    big = w > 19,
    stripe = big ? 4 : 3;
  /* pleats: they fan out over the head, and lie across where it hangs down */
  const pleat = (k, dim) => {
    const gold = ((floor(k) % stripe) + stripe) % stripe < stripe / 2;
    return (gold ? GOLD : LAPIS)[dim ? 2 : 1];
  };
  const fan = (x, y) => pleat((atan2(x + (side ? half * 0.8 : 0), y + w * 0.55) * (w * 0.55 + h)) / 1 + 40.5, x > half - 1.6),
    fall = m => (x, y) => pleat(y + 80 + round(abs(x - m) * 0.3), x > m + 0.6);
  const wing = (m, a, b) => {
    const is = (x, y) => {
      const t = clamp((3 - y) / (long + 3), 0, 1);
      return y <= 3 && y >= -long && x >= m - a - t * 0.8 && x <= m + b + t * 1.6;
    };
    s.part(is, GOLD, { seam: LAPIS[2], look: (x, y) => (y === -long ? GOLD[2] : y === 1 - long ? GOLD[1] : fall(m)(x, y)) });
  };
  if (!side) {
    s.part((x, y) => wingless(x, y), GOLD, {});
    wing(half + 0.4 + out + e / 2, e, e);
    const m = -(half + 0.4 + out + e / 2);
    const is = (x, y) => {
      const t = clamp((3 - y) / (long + 3), 0, 1);
      return y <= 3 && y >= -long && x <= m + e + t * 0.8 && x >= m - e - t * 1.6;
    };
    s.part(is, GOLD, { seam: LAPIS[2], look: (x, y) => (y === -long ? GOLD[2] : y === 1 - long ? GOLD[1] : fall(m)(x, y)) });
  } else {
    /* behind the head, and the end that lies in front of the shoulder */
    wing(half * 0.62 + back, half * 0.2, half * 0.42);
  }
  function wingless() {
    return false;
  }
  s.part(dome(half + 0.6, h, 2.8), GOLD, { look: fan });
  const b = big ? 3 : 2;
  s.part((x, y) => y >= 0 && y < b && abs(x) <= half + 0.6, GOLD, {
    seam: LAPIS[2],
    look: (x, y) => GOLD[y === b - 1 ? 0 : y ? 1 : 2],
  });
  /* the snake that looks out for him */
  const C = { g: GOLD[1], l: GOLD[0], d: GOLD[2], r: '#e2495b', b: LAPIS[1] };
  if (side)
    s.rows(
      big ? ['.gg.', 'grgd', 'ggdd', '.lgd', 'lgbd', '.gdd', '..gd'] : ['gg.', 'rgd', '.gd', 'lgd', '.gd'],
      C,
      round(-half - 1),
      b - 1,
    );
  else
    s.rows(big ? ['..g..', '.rgr.', 'lgggd', 'lgbgd', '.gbd.', '..g..'] : ['.g.', 'rgr', 'lgd', '.g.'], C, big ? -2 : -1, b - 1);
  return s;
};

/* ---- the little octopus that came along ---- */
const CORAL = ['#ffc3ae', '#ff8a72', '#e2604f'],
  DEEP = '#a83a40';
const octopus = ({ w, side, r = clamp(w * 0.27, 4.2, 7), drape = clamp(round(w * 0.16), 2, 4), mid = 0.5 }) => {
  const s = easel(),
    half = (w - 1) / 2,
    fat = clamp(w * 0.055, 0.9, 1.5),
    m = side ? 0.5 : 0;
  /* an arm: out over the head, down over its edge, and the tip curls up again */
  const arm = (to, low, back) => {
    const d = to < 0 ? -1 : 1,
      a = [m + d * r * 0.45, 2.2],
      l = [];
    for (let t = 0; t <= 1; t += 0.04) {
      const x = a[0] + (to - a[0]) * t,
        y = a[1] * (1 - t) + 1.6 * sin(t * PI) - low * t ** 2.2;
      l.push([x, y, fat * (1.15 - t * 0.3)]);
    }
    const c = fat + 0.9;
    for (let t = 0; t <= 1; t += 0.08) {
      const q = -PI / 2 + t * PI * 1.15;
      l.push([to + d * c * Math.cos(q) + 0 * c, -low + c + c * sin(q), fat * (0.85 - t * 0.2)]);
    }
    const is = (x, y) => l.some(([p, q, z]) => hypot(x - p, y - q) <= z);
    s.part(is, back ? [CORAL[1], CORAL[2], CORAL[2]] : CORAL, { seam: DEEP, soft: true });
  };
  arm(-half * 0.98, drape, true);
  arm(half * 0.98, drape, true);
  if (w > 12) {
    arm(m - half * 0.5, drape + mid);
    arm(m + half * 0.5, drape + mid);
  }
  /* the head, a bit wider at the top, and leaning */
  const H = r * 2.05,
    body = (x, y) => {
      const t = (y - 1) / H,
        lean = (t - 0.4) * (side ? 1.8 : 0.8);
      return (
        ((x - m - lean) / (r * (0.9 + 0.16 * sin(clamp(t, 0, 1) * PI)))) ** 2 + ((y - 1 - H / 2) / (H / 2 + 0.3)) ** 2 <= 1.03
      );
    };
  s.part(body, CORAL, { seam: DEEP });
  const big = r > 5.4,
    y = round(big ? 4 : 3),
    q = round(r * 0.48),
    x0 = side ? -round(r * 0.3) : 0;
  for (const d of [-1, 1]) {
    const x = round(m + x0 + d * q - (big && d > 0 ? 1 : 0));
    s.rows(big ? ['wk', 'kk', 'kk'] : ['k', 'k'], { k: '#3a1c30', w: '#ffffff' }, x, y);
    s.dot(x + (d < 0 ? -1 : big ? 2 : 1), y - 1, '#ff6f78');
  }
  s.dot(m + x0, y - 1, DEEP);
  if (big) s.dot(m + x0 - 1, y - 1, DEEP);
  s.dot(round(m - r * 0.35), round(H * 0.82), '#ffe6dc');
  s.dot(round(m - r * 0.35) + 1, round(H * 0.82) + 1, '#ffe6dc');
  return s;
};

/* ---- the flying cap ---- */
const HIDE = ['#cf9460', '#a5683c', '#784527'],
  STITCH = '#56301d',
  WOOL = ['#fff4da', '#ecd9b0', '#c9ad7c'],
  RIM = { b: '#e8c26a', B: '#a87a34', g: '#8fdcf5', w: '#f2fdff', d: '#4a9fc9' };
const LENS = {
  5: ['.bbb.', 'bwggB', 'bggdB', 'bgddB', '.BBB.'],
  6: ['.bbbb.', 'bwwggB', 'bwgggB', 'bgggdB', 'bggddB', '.BBBB.'],
  7: ['..bbb..', '.bwwgB.', 'bwwgggB', 'bwgggdB', 'bggggdB', '.bgddB.', '..BBB..'],
  4: ['bbbB', 'bwgB', 'bgdB', 'bBBB'],
};
const flying = ({
  w,
  side,
  h = round(w * 0.36),
  long = clamp(round(w * 0.3), 4, 7),
  ear = 0.24,
  out = 0,
  lens = clamp(round(w * 0.25), 4, 7),
}) => {
  const s = easel(),
    half = (w - 1) / 2,
    wide = clamp(w * 0.11, 1.4, 2.4),
    ears = side ? [half * ear * 2] : [-(half + wide - 0.9 + out), half + wide - 0.9 + out],
    L = LENS[lens],
    y0 = 2;
  const hang = m => {
    const f = wide + (side ? 1 : 0);
    s.part(flap(m, f, 2, -long), HIDE, { seam: STITCH });
    /* the strap, with its buckle */
    s.dot(round(m), -long - 1, STITCH);
    s.dot(round(m), -long - 2, HIDE[2]);
    s.dot(round(m), -long + 1, RIM.b);
  };
  if (!side) ears.forEach(hang);
  s.part(dome(half, h, 2.5), HIDE);
  if (w > 16)
    for (const d of side ? [0.1] : [-0.34, 0.34])
      for (let y = 1; y < h; y++) {
        const x = round(half * d * 1.6 * Math.sqrt(max(0, 1 - (y / h) ** 2)));
        if (dome(half - 1.5, h - 1, 2.5)(x, y)) s.dot(x, y, y % 2 ? STITCH : HIDE[2]);
      }
  /* lined with wool, which looks out at the edge */
  s.part((x, y) => y >= 0 && y < (w > 19 ? 2 : 1) && abs(x) <= half + 0.4, WOOL, {
    look: (x, y) => WOOL[y ? 0 : ((x % 3) + 3) % 3 ? 1 : 2],
  });
  if (side) ears.forEach(hang);
  /* goggles, pushed up */
  const y = y0 + floor(lens / 2);
  for (let x = -round(half); x <= half; x++)
    if (dome(half, h, 2.5)(x, y)) (s.dot(x, y, STITCH), lens > 5 && s.dot(x, y - 1, STITCH));
  if (side) {
    const x = round(-half * 0.62 - lens / 2 + 1);
    s.rows(
      L.map(r => r.slice(lens >> 1)),
      RIM,
      x - 1,
      y0,
    );
    s.rows(L, RIM, x + 2, y0);
    ears.forEach(m => s.dot(round(m), 1, RIM.b));
  } else {
    s.rows(L, RIM, -lens, y0);
    s.rows(L, RIM, 1, y0);
    s.dot(0, y, RIM.B);
  }
  return s;
};

/* who wears it how: the head from the front and from the side. Who has only one of them always shows it */
const HEADS = {
  moby: { side: { w: 21, deep: 2 }, front: { w: 21, deep: 2 } },
  rollo: { side: { w: 17 }, front: { w: 17 } },
  cobble: { front: { w: 27, deep: 3 } },
  bruno: { side: { w: 21, deep: 1 }, front: { w: 21, deep: 1 } },
  gus: { side: { w: 11, deep: 0 }, front: { w: 11, deep: 0 } },
  brick: { front: { w: 33, deep: 3 } },
  nimbo: { front: { w: 29, deep: 6 } },
  nook: { front: { w: 31, deep: 2 } },
  noodle: { front: { w: 15, deep: 1 } },
  mop: { side: { w: 19, deep: 5 }, front: { w: 19, deep: 5 } },
  dunk: { side: { w: 14, deep: 2 }, front: { w: 14, deep: 2 } },
  lump: { front: { w: 23, deep: -1 } },
};
/* what one of them needs differently for one of the hats, so that both eyes stay free wherever he looks */
const OWN = {
  fur: {
    bruno: { side: { w: 22, ear: 0.42 } },
    moby: { side: { ear: 0.38, long: 5 }, front: { long: 4 } },
    rollo: { side: { ear: 0.4, deep: 1 } },
    brick: { front: { w: 32, out: 1.5, wide: 2, long: 6 } },
    dunk: { side: { ear: 0.34 }, front: { deep: 0 } },
    gus: { side: { ear: 0.44, deep: 1 }, front: { deep: 1 } },
  },
  cloth: {
    gus: { side: { deep: 1, back: 1 }, front: { deep: 1, out: 1, long: 3 } },
    bruno: { side: { back: 2, long: 7 }, front: { out: 1, long: 5 } },
    moby: { side: { back: 2, long: 5 }, front: { long: 4 } },
    brick: { front: { w: 32, out: 2, long: 8, e: 1.6 } },
    nimbo: { front: { out: 2, long: 9 } },
    noodle: { front: { out: 1, long: 4 } },
    dunk: { front: { deep: 0 } },
    mop: { front: { out: 1 } },
  },
  octo: {
    rollo: { side: { deep: 0, mid: -1.5, drape: 1 }, front: { deep: 0, mid: -1.5, drape: 1 } },
    brick: { front: { deep: 0, mid: -2 } },
    lump: { front: { deep: -3, mid: -2 } },
    dunk: { side: { deep: 0, mid: -1.5, drape: 1 }, front: { deep: 0, mid: -1.5, drape: 1 } },
    gus: { side: { deep: 1, mid: -1.5, drape: 1 }, front: { deep: 1, mid: -1.5, drape: 1 } },
  },
  flyer: {
    bruno: { side: { w: 22, ear: 0.42 } },
    moby: { side: { ear: 0.36, long: 4 }, front: { long: 3 } },
    rollo: { side: { ear: 0.4, deep: 1 } },
    brick: { front: { w: 32, out: 1.5, wide: 2, long: 6 } },
    nimbo: { front: { out: 1 } },
    noodle: { front: { out: 1, long: 3 } },
    dunk: { side: { ear: 0.34 }, front: { deep: 0 } },
    gus: { side: { ear: 0.44, deep: 1 }, front: { deep: 1, out: 1, long: 2 } },
  },
};
const DRAW = { fur: furHat, cloth, octo: octopus, flyer: flying };
export function storyHat(hat, who) {
  const views = HEADS[who],
    sew = view => {
      if (!views[view]) return null;
      const o = { ...views[view], ...OWN[hat]?.[who]?.[view] };
      return DRAW[hat]({ ...o, side: view === 'side' }).done(o.deep, o.aside);
    },
    [side, front] = [sew('side'), sew('front')];
  return side && front ? { ...side, front } : side || front;
}
export const STORY_HATS = Object.fromEntries(
  Object.keys(DRAW).map(hat => [
    `story:${hat}`,
    Object.fromEntries(Object.keys(HEADS).map(who => [who, () => storyHat(hat, who)])),
  ]),
);
