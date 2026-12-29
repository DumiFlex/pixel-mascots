/* The things that came with other plugins (Hardware Monitor, Comfy Chat, Clean Paste), drawn once for each mascot: as wide as
   the head it sits on, hung where that body has room for it, and with something of its own for everybody.

   fitted('hwmon:propeller', 'moby') gives { w, h, px, pin, front } ({ w, h, px } for a snack), or nothing when a thing or a mascot isn't here. `pin` is the
   spot that sits on the mascot (docs/other-plugins.md), `front` the same thing for when it looks at you, where that differs.
   They are drawn looking to the left, as the mascots are. What they wear has no outline: every mascot draws its own round what it wears. */

/* ---- a small canvas ---- */
const { round, abs, sqrt, atan2, asin, PI } = Math;
const sheet = (w, h) => {
  const px = new Array(w * h).fill(null),
    put = (x, y, c) => {
      x = round(x);
      y = round(y);
      if (c !== undefined && x >= 0 && y >= 0 && x < w && y < h) px[y * w + x] = c;
    },
    /* what fn says for every spot of a box; nothing said leaves what is there */
    fill = (x, y, a, b, fn) => {
      for (let j = 0; j < b; j++)
        for (let i = 0; i < a; i++) {
          const c = typeof fn === 'function' ? fn(i, j) : fn;
          if (c) put(x + i, y + j, c);
        }
    },
    line = (x0, y0, x1, y1, c, thick = 1) => {
      const n = Math.max(abs(x1 - x0), abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) for (let k = 0; k < thick; k++) put(x0 + ((x1 - x0) * i) / n + k, y0 + ((y1 - y0) * i) / n, c);
    };
  return { w, h, px, put, fill, line };
};
/* the empty rows and columns off, so the largest size a thing may have is about what you see */
const done = ({ w, h, px }, pin) => {
  let [x0, y0, x1, y1] = [w, h, 0, 0];
  px.forEach((c, i) => {
    if (!c) return;
    const x = i % w,
      y = (i / w) | 0;
    [x0, y0, x1, y1] = [Math.min(x0, x), Math.min(y0, y), Math.max(x1, x), Math.max(y1, y)];
  });
  const out = [];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) out.push(px[y * w + x]);
  return { w: x1 - x0 + 1, h: y1 - y0 + 1, px: out, pin: [pin[0] - x0, pin[1] - y0] };
};
/* the same thing on a head that slopes: every column goes down by `by` for each step to the right */
const sloped = (p, by) => {
  const s = sheet(p.w, p.h + 12);
  p.px.forEach((c, i) => c && s.put(i % p.w, ((i / p.w) | 0) + 6 + round(((i % p.w) - p.pin[0]) * by), c));
  return done(s, [p.pin[0], p.pin[1] + 6]);
};

/* ---- for the head: w is how wide the head is there, the pin is the middle of the lowest row ---- */
const REDS = { light: '#ff8f9c', mid: '#e2495b', dark: '#a82c47', band: '#7d2038' };
/* a beret: a soft disc wider than the head that hangs over to one side, on a narrow band */
const beret = ({ w, deep = 0, h = round(w * 0.42), hang = 1, aside = 0, c = REDS, badge }) => {
  const a = w / 2 + 1.6,
    W = round(2 * a) + 6,
    m = (W - 1) / 2,
    s = sheet(W, h + 6),
    top = 3;
  s.fill(m - (w - 5) / 2, top + h - 2, w - 4, 3, (i, j) => (i > w * 0.7 || j > 1 ? c.band : c.dark));
  for (let y = 0; y < h; y++)
    for (let x = 0; x < W; x++) {
      const u = (x - m) / a,
        v = (y + 0.5 - h * 0.52 - u * hang) / (h * 0.52);
      if (abs(u) ** 2.3 + abs(v) ** 2.3 > 1) continue;
      const lit = ((u + 0.42) / 0.36) ** 2 + ((v + 0.42) / 0.3) ** 2 < 1;
      s.put(x, top + y, v > 0.5 || (u > 0.55 && v > -0.1) ? c.dark : lit ? c.light : c.mid);
    }
  s.fill(m - 1, top - 2, 2, 3, (i, j) => (i || j > 1 ? c.dark : c.mid));
  if (badge) {
    const x = m - w * 0.26;
    s.fill(x, top + h - 4, 3, 3, (i, j) => (i === 1 || j === 1 ? badge : null));
    s.put(x + 1, top + h - 3, '#ffffff');
  }
  return done(s, [m - aside, top + h - deep]);
};

const PRINT = { light: '#ffffff', mid: '#eef1f6', dark: '#c3cad6', fold: '#9aa3b5', ink: '#a9b2c2' };
/* a hat folded from a newspaper: a peak, and a brim turned up whose corners stand out */
const paper = ({ w, deep = 0, h = round(w * 0.55), brim = 3, out = 2, c = PRINT, boat, news }) => {
  const W = w + 2 * out + (boat ? 8 : 2),
    m = (W - 1) / 2,
    s = sheet(W, h + brim + 8),
    top = 6,
    half = w / 2 - 0.5;
  /* the peak, one side in the shade of the other */
  for (let y = 0; y < h; y++) {
    const r = (half * (y + 0.6)) / h;
    for (let x = 0; x < W; x++) {
      const u = x - m;
      if (abs(u) > r) continue;
      const print = y > 3 && y % 2 && abs(u) < r - 1.5 && (round(u) * 5 + y * 3 + 60) % 7 > 1;
      s.put(x, top + y, u > 0.4 ? (print ? c.fold : c.dark) : print ? c.ink : c.light);
    }
    if (y > 1) s.put(m + 0.4, top + y, c.fold);
  }
  /* the brim: higher at both ends, with a headline on it */
  for (let x = 0; x < W; x++) {
    const u = (x - m) / (half + out),
      rise = round(abs(u) ** 2 * (boat ? 4 : 2));
    if (abs(u) > 1) continue;
    const low = top + h + brim - 1 - (abs(u) > 0.86 ? 1 : 0) - (boat && abs(u) > 0.7 ? 1 : 0);
    for (let y = top + h - 1 - rise; y <= low; y++)
      s.put(x, y, y === top + h - 1 - rise ? c.light : y === low ? c.dark : u > 0.62 ? c.dark : c.mid);
    if (news && abs(u) < 0.66 && (x + 40) % 4) s.put(x, top + h + (brim > 3 ? 1 : 0), news);
  }
  if (boat) {
    s.fill(m, top - 6, 1, 7, '#8a6236');
    s.fill(m + 1, top - 6, 5, 3, (i, j) => (i + abs(j - 1) < 5 ? boat : null));
  }
  return done(s, [m, top + h + brim - 1 - deep]);
};

/* a pirate's: the brim turned up in front with a skull on it, gold along the edge, and a red cloth under it */
const FELT = {
  light: '#4a4d66',
  mid: '#2b2d3e',
  dark: '#1b1c28',
  gold: '#ffc93f',
  brass: '#d9952a',
  bone: '#fff6e4',
  cloth: '#d8323f',
  shade: '#a3202f',
};
const SKULLS = [
  ['.www.', 'wkwkw', 'wwkww', '.www.', 'w...w', '.www.', 'w...w'],
  ['..www..', '.wwwww.', 'wkkwkkw', 'wkkwkkw', '.wwkww.', '..www..', 'w..w..w', '.wwwww.', 'w.....w'],
];
const pirate = ({ w, deep = 0, h = round(w * 0.6), c = FELT }) => {
  const W = w + 4,
    m = (W - 1) / 2,
    half = m - 0.5,
    big = h > 12 ? 1 : 0,
    skull = SKULLS[big],
    band = big ? 3 : 2,
    s = sheet(W, h + band + 2);
  for (let x = 0; x < W; x++) {
    const a = abs(x - m) / half;
    if (a > 1) continue;
    /* high in the middle, and drawn out to a point at both ends */
    const top = round((h - 3) * a ** 1.7),
      low = h - 1 - round(a ** 2 * (h * 0.16));
    for (let y = top; y <= low; y++)
      s.put(
        x,
        y,
        y === top || y === low
          ? x < m + half * 0.3
            ? c.gold
            : c.brass
          : x > m + half * 0.5
            ? c.dark
            : x < m - half * 0.4 && y < top + 4
              ? c.light
              : c.mid,
      );
    if (a < 0.84)
      for (let y = low + 1; y <= h - 1 + band - round(a ** 2); y++)
        s.put(x, y, x > m + half * 0.45 || y === h - 1 + band ? c.shade : c.cloth);
  }
  const x0 = round(m - skull[0].length / 2),
    y0 = round((h - skull.length) / 2) + (big ? 0 : 1);
  skull.forEach((l, y) => [...l].forEach((k, x) => k !== '.' && s.put(x0 + x, y0 + y, k === 'w' ? c.bone : c.dark)));
  return done(s, [m, h - 1 + band - deep]);
};

/* ---- from the other maps ---- */
const FUR = { light: '#f7e6c8', mid: '#e2c59a', dark: '#b8936a', skin: '#8a5638', deep: '#66402c', shine: '#a86f4a' };
/* a fur hat: a skin cap with a thick brim of fur, and flaps over the ears */
/* side: whoever is seen from the side has only the one behind, or it would hang in front of his face */
const furry = ({ w, deep = 0, h = round(w * 0.5), flap = round(w * 0.4), side }) => {
  const W = w + 8,
    m = (W - 1) / 2,
    band = Math.max(4, round(w * 0.24)),
    s = sheet(W, h + band + flap + 4),
    half = w / 2 + 1.4,
    woolly = (x, y, u) => ((x * 5 + y * 3) % 7 === 0 ? FUR.dark : u < -0.25 ? FUR.light : u > 0.6 ? FUR.dark : FUR.mid);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < W; x++) {
      const u = (x - m) / (half - 1.2),
        v = 1 - y / h;
      if (abs(u) ** 2.4 + v ** 2.4 <= 1) s.put(x, y + 1, u < -0.35 && v > 0.3 ? FUR.shine : u > 0.5 ? FUR.deep : FUR.skin);
    }
  for (const d of side ? [1] : [-1, 1])
    for (let y = 0; y < flap; y++)
      for (let q = 0; q < Math.max(3, round(w * 0.16)); q++)
        if (y < flap - 1 || q)
          s.put(m + d * (half + 0.6 - q), h + band - 2 + y, y === flap - 1 || !q ? FUR.light : q === 1 ? FUR.mid : FUR.skin);
  for (let y = 0; y < band; y++)
    for (let x = 0; x < W; x++) {
      const u = (x - m) / (half + 0.8);
      if (abs(u) <= 1 - (y === 0 || y === band - 1 ? 1.6 / half : 0) + ((x + y) % 3 ? 0 : 0.02))
        s.put(x, h + y - 1, woolly(x, y, u));
    }
  return done(s, [m, h + band - 2 - deep]);
};
const NILE = { gold: '#ffc93f', brass: '#d9952a', shine: '#fff0ab', blue: '#2f6fc4', navy: '#1f4a8f', red: '#e2495b' };
/* a pharaoh's cloth, striped, with a snake at the front */
const cloth = ({ w, deep = 0, h = round(w * 0.42), fall = round(w * 0.55), side }) => {
  const W = w + 10,
    m = (W - 1) / 2,
    s = sheet(W, h + fall + 8),
    half = w / 2 + 1,
    top = 5,
    stripe = (k, u) => (((k % 4) + 4) % 4 < 2 ? (u > 0.5 ? NILE.brass : NILE.gold) : u > 0.5 ? NILE.navy : NILE.blue);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < W; x++) {
      const u = (x - m) / half,
        v = 1 - (y + 0.5) / h;
      if (abs(u) ** 2.6 + v ** 2.6 <= 1) s.put(x, top + y, stripe(round(y - abs(u) ** 2 * 3), u));
    }
  for (const d of side ? [1] : [-1, 1])
    for (let y = 0; y < fall; y++) {
      const wide = Math.max(3, round(w * 0.13)) + round((y / fall) * 1.4);
      for (let q = 0; q < wide; q++)
        s.put(m + d * (half + 1.4 + (y / fall) * 1.2 - q), top + h - 1 + y, y === fall - 1 ? NILE.brass : stripe(y + 1, d));
    }
  for (let x = 0; x < W; x++)
    if (abs(x - m) <= half)
      for (let y = 0; y < 2; y++) s.put(x, top + h - 1 + y, y ? NILE.brass : x < m ? NILE.shine : NILE.gold);
  const n = w > 20 ? 1 : 0;
  s.fill(m - n, top + h - 5 - n, 2 + n, 5 + n, NILE.gold);
  s.fill(m - 1 - n, top + h - 7 - n, 3 + n * 2, 3, NILE.gold);
  s.put(m - n, top + h - 6 - n, NILE.red);
  s.put(m + 1, top + h - 6 - n, NILE.red);
  return done(s, [m, top + h - deep]);
};
const CORAL = { light: '#ffc0a6', mid: '#ff8f74', dark: '#e0584c', cup: '#ffdccb', eye: '#2a1a30' };
/* a very small octopus that holds on */
const octo = ({ w, deep = 0, h = round(w * 0.56) }) => {
  const W = w + 8,
    m = (W - 1) / 2,
    s = sheet(W, h + 12),
    rx = Math.max(5, w * 0.34),
    arms = w > 20 ? 6 : 4,
    thick = w > 20 ? 3 : 2;
  for (let n = 0; n < arms; n++) {
    const to = ((n + 0.5) / arms) * 2 - 1,
      end = to * (w / 2 + 1.5);
    for (let t = 0; t <= 1; t += 0.02) {
      const x = to * rx * 0.7 + (end - to * rx * 0.7) * t ** 0.8,
        y = h - 3 + sqrt(t) * 2 + abs(to) ** 2 * t * t * 4 - (t > 0.8 ? (t - 0.8) * 9 : 0);
      s.fill(m + x - thick / 2 + 0.5, y, thick, thick, (i, j) =>
        j === thick - 1 ? (round(x) % 2 ? CORAL.cup : CORAL.dark) : n % 2 ? CORAL.dark : CORAL.mid,
      );
    }
  }
  for (let y = 0; y < h; y++)
    for (let x = 0; x < W; x++) {
      const u = (x - m) / rx,
        v = (y - h * 0.5) / (h * 0.5);
      if (abs(u) ** 2.3 + abs(v) ** 2.3 <= 1)
        s.put(x, y, u < -0.3 && v < -0.15 ? CORAL.light : u > 0.55 || v > 0.75 ? CORAL.dark : CORAL.mid);
    }
  const e = w > 20 ? 2 : 1,
    y = round(h * 0.52),
    q = round(rx * 0.45);
  for (const d of [-1, 1]) {
    s.fill(m + d * q - (e - 1) / 2, y, e, e + 1, CORAL.eye);
    if (e > 1) s.put(m + d * q - (e - 1) / 2, y, '#ffffff');
  }
  s.fill(m - 0.5, y + e + 1, 2, 1, CORAL.dark);
  return done(s, [m, h + 1 - deep]);
};
const HIDE = {
  light: '#c58a56',
  mid: '#96603a',
  dark: '#6e4229',
  seam: '#56321f',
  rim: '#e9d9a6',
  brass: '#b98a3c',
  glass: '#8fdcf5',
  sky: '#e6fbff',
  deep: '#4a9fc9',
};
/* who flies wears a leather cap, with the goggles pushed up */
const flyer = ({ w, deep = 0, h = round(w * 0.5), flap = round(w * 0.36), side }) => {
  const W = w + 6,
    m = (W - 1) / 2,
    s = sheet(W, h + flap + 6),
    half = w / 2 + 0.8;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < W; x++) {
      const u = (x - m) / half,
        v = 1 - (y + 0.5) / h;
      if (abs(u) ** 2.4 + v ** 2.4 <= 1)
        s.put(x, y, abs(x - m) < 0.6 ? HIDE.seam : u < -0.35 && v > 0.35 ? HIDE.light : u > 0.5 ? HIDE.dark : HIDE.mid);
    }
  for (const d of side ? [1] : [-1, 1])
    for (let y = 0; y < flap; y++)
      for (let q = 0; q < Math.max(3, round(w * 0.14)); q++)
        if (y < flap - 1 || q)
          s.put(
            m + d * (half + 0.4 - q),
            h - 1 + y,
            y === round(flap * 0.6) && q === 1 ? HIDE.rim : d > 0 ? HIDE.dark : HIDE.mid,
          );
  const r = Math.max(2.4, w * 0.17),
    y0 = h - r - 0.5,
    q = r + (w > 20 ? 1 : 0.4);
  for (let x = 0; x < W; x++) if (abs(x - m) < half - 0.2) s.fill(x, round(y0), 1, w > 20 ? 2 : 1, HIDE.seam);
  for (const d of [-1, 1])
    for (let y = -4 - r; y <= r + 4; y++)
      for (let x = 0; x < W; x++) {
        const Y = round(y0 + y),
          u = x - (m + d * q),
          v = Y - y0,
          k = sqrt(u * u + v * v);
        if (k <= r + 0.5)
          s.put(
            x,
            Y,
            k > r - 0.7
              ? u + v < 0
                ? HIDE.rim
                : HIDE.brass
              : u + v < -r * 0.35
                ? HIDE.sky
                : u + v > r * 0.6
                  ? HIDE.deep
                  : HIDE.glass,
          );
      }
  return done(s, [m, h - deep]);
};

const BEANIE = ['#2fb457', '#eef3f6'];
/* a cap with panels, a button and a propeller on a pin */
const propeller = ({
  w,
  deep = 0,
  h = round(w * 0.45),
  blade = round(w * 0.42),
  panels = BEANIE,
  blades = ['#ffd45e', '#e2495b'],
  peak = 0,
  band,
}) => {
  const W = Math.max(w + 2 * peak, 2 * blade + 3) + 4,
    m = (W - 1) / 2,
    s = sheet(W, h + 10),
    top = 7,
    half = w / 2;
  const dim = c =>
    c.replace(/[0-9a-f]{2}/gi, x =>
      round(parseInt(x, 16) * 0.74)
        .toString(16)
        .padStart(2, '0'),
    );
  for (let y = 0; y < h; y++) {
    const r = half * sqrt(1 - (1 - (y + 0.7) / h) ** 2);
    for (let x = 0; x < W; x++) {
      const u = x - m;
      if (abs(u) > r) continue;
      const turn = asin(Math.max(-1, Math.min(1, u / (r + 0.4)))) / PI + 0.5,
        n = Math.min(4, (turn * 5) | 0),
        tone = panels[n % panels.length];
      s.put(x, top + y, turn > 0.84 || (y === h - 1 && turn > 0.6) ? dim(tone) : tone);
    }
  }
  if (band) s.fill(m - half + 0.5, top + h - 2, w, 2, (i, j) => (j || i > w * 0.8 ? dim(band) : band));
  /* a peak in front, for those who look to the side */
  if (peak)
    s.fill(m - half - peak + 0.5, top + h - 1, peak + 3, 2, (i, j) =>
      j && !i ? null : j ? dim(band || panels[0]) : band || panels[0],
    );
  s.fill(m - 0.5, top - 2, 2, 2, '#c3ced8');
  for (const [i, c] of blades.entries()) {
    const side = i ? 1 : -1;
    for (let x = 1; x <= blade; x++) {
      const thick = x < 3 ? 1 : x === blade ? 2 : 3;
      for (let y = 0; y < thick; y++)
        s.put(
          m + side * (x + 0.5),
          top - 3 - y + (side < 0 && x > 2 ? 1 : 0) - (thick === 2 ? 0 : 0),
          y || thick === 1 ? c : dim(c),
        );
    }
  }
  s.fill(m - 0.5, top - 4, 2, 2, (i, j) => (i || j ? '#c3ced8' : '#ffffff'));
  return done(s, [m, top + h - 1 - deep]);
};

/* ---- for the neck: the pin is where the tailor of the mascot hangs things, see its art.js ---- */
/* a band from both sides down to what hangs on it: [[x, y] from, [x, y] to] measured from the middle of the thing */
const straps = (s, x, y, l, [light, dark]) => {
  /* a number: a collar that wide, right above the thing */
  if (typeof l === 'number')
    return s.fill(x - (l >> 1) + 1, y - 4, l, 3, (i, j) =>
      !j && (!i || i === l - 1) ? null : j > 1 || i > l * 0.7 ? dark : light,
    );
  for (const [i, [[a, b], [c, e]]] of l.entries()) s.line(x + a, y + b, x + c, y + e, i ? dark : light, 2);
};
const BODY = { light: '#8b94aa', mid: '#5a6274', dark: '#3b4152', metal: '#dfe6ee', shade: '#a9b4c2' };
/* a camera with its lens in the middle */
const camera = ({
  w,
  h,
  c = BODY,
  lens = 3,
  glass = ['#1f3f6b', '#4fa8e8', '#c9ecff'],
  strap = [],
  band = ['#c98a4a', '#8f5a2c'],
  pin = [0, 0],
}) => {
  const s = sheet(48, 40),
    x = 24 - (w >> 1),
    y = 16;
  straps(s, 24, y, strap, band);
  s.fill(x, y, w, h, (i, j) => {
    if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1)) return null;
    return j < 2 ? (i > w - 3 ? c.shade : c.metal) : i === 0 ? c.light : j === h - 1 || i === w - 1 ? c.dark : c.mid;
  });
  const hump = Math.max(4, w >> 1) - ((w ^ (w >> 1)) & 1);
  s.fill(24 - (hump >> 1), y - 2, hump, 2, (i, j) =>
    !j && (i === 0 || i === hump - 1) ? null : i > hump - 2 ? c.shade : c.metal,
  );
  s.fill(x + w - 3, y - 1, 2, 1, '#e2495b');
  const mx = x + (w >> 1),
    my = y + ((h + 1) >> 1);
  for (let v = -lens; v <= lens; v++)
    for (let u = -lens; u <= lens; u++) {
      const r = sqrt(u * u + v * v);
      if (r > lens + 0.4 || my + v < y || my + v > y + h - 1) continue;
      s.put(mx + u, my + v, r > lens - 0.6 ? (u + v > 1 ? c.shade : c.metal) : r > lens - 1.5 ? glass[0] : glass[1]);
    }
  s.put(mx - (lens > 2 ? 1 : 0), my - (lens > 2 ? 1 : 0), glass[2]);
  return done(s, [24 + pin[0], y + pin[1]]);
};
const GLOW = ['#1b7f9f', '#4fd0e8', '#c8f7ff'];
/* a fan out of a computer: a frame, a ring of light, and three broad blades */
const fan = ({
  size,
  frame = ['#c3ced8', '#7f8b99'],
  c = GLOW,
  blade = ['#e6edf4', '#97a5b5'],
  strap = [],
  band = ['#e2495b', '#a82c47'],
  pin = [0, 0],
  bare,
  back = '#232838',
}) => {
  const s = sheet(48, 44),
    x = 24 - (size >> 1),
    y = 16,
    m = (size - 1) / 2,
    R = bare ? m : m - 0.6;
  straps(s, 24, y, strap, band);
  s.fill(x, y, size, size, (i, j) => {
    const u = i - m,
      v = j - m,
      r = sqrt(u * u + v * v),
      far = i === size - 1 || j === size - 1;
    if (r > R + 0.3) return bare || ((i === 0 || i === size - 1) && (j === 0 || j === size - 1)) ? null : frame[far ? 1 : 0];
    if (r > R - 0.8) return u + v < -R * 0.7 ? c[2] : u + v > R * 0.7 ? c[0] : c[1];
    if (r < 1.5) return u + v > 0.5 ? '#a82c47' : '#e2495b';
    /* one blade points down and the others up to both sides: the other way round it looks like a face */
    const t = ((atan2(v, u) / (2 * PI)) * 3 + 4.75) % 1;
    return t > 0.24 && t < 0.76 ? blade[t > 0.56 ? 1 : 0] : back;
  });
  return done(s, [24 + pin[0], y + pin[1]]);
};
const SLIP = { page: '#ffffff', shade: '#d3dbe8', ink: '#a9b4c6', wire: '#2f7fd8', lit: '#8cc6ff' };
/* a paper clip, large enough to be seen, with the sheet it holds */
const clip = ({
  w,
  h,
  c = SLIP,
  wide = 5,
  long = 8,
  at = 1,
  curl = 2,
  strap = [],
  band = ['#6cb4f0', '#2f6fb0'],
  pin = [0, 0],
  lines = true,
  drawn,
}) => {
  const s = sheet(48, 44),
    x = 24 - (w >> 1),
    y = 16;
  straps(s, 24, y, strap, band);
  s.fill(x, y, w, h, (i, j) => {
    if (i + j > w + h - 2 - curl) return null;
    if (i + j > w + h - 3 - curl || i === w - 1) return c.shade;
    return lines && j > 2 && j % 2 && i > 0 && i < w - 2 - (j % 4 === 1 ? 2 : 0) ? c.ink : c.page;
  });
  if (drawn) drawn(s, x, y);
  /* the wire: an outer bend, and an inner one that ends on the sheet */
  const a = x + at,
    b = y - 3,
    wire = (u, v, k = c.wire) => s.put(a + u, b + v, k);
  for (let v = 0; v < long; v++)
    for (let u = 0; u < wide; u++) {
      const side = u === 0 || u === wide - 1,
        end = v === 0 || v === long - 1,
        inner = (u === 2 && v > 1 && v < long - 2) || (v === 2 && u > 1 && u < wide - 1);
      if ((side && !end) || (end && !side)) wire(u, v, u === 0 || v === 0 ? c.lit : c.wire);
      else if (inner && wide > 4) wire(u, v);
      else if (!side && v < 3) wire(u, v, c.shade);
    }
  return done(s, [24 + pin[0], y + pin[1]]);
};

/* ---- everybody's own ---- */
const V = (w, up, n, low = 0) => [
  [
    [-w - 1, -up],
    [-n - 1, low],
  ],
  [
    [w, -up],
    [n, low],
  ],
];
/* drawn by hand, in the colours of the beret */
const own = (l, pin, more) => ({
  w: l[0].length,
  h: l.length,
  px: l.flatMap(r => [...r].map(k => ({ m: REDS.mid, l: REDS.light, d: REDS.dark, b: REDS.band })[k] || null)),
  pin,
  ...more,
});
const PIECES = {
  'hwmon:propeller': {
    /* green would be lost on him */
    rollo: () => propeller({ w: 13, h: 6, blade: 6, panels: ['#ff8a3d', '#fff3d6'], blades: ['#4fd0e8', '#e2495b'] }),
    cobble: () => propeller({ w: 25, h: 10, blade: 9, band: '#1f8a40', deep: 3 }),
    bruno: () => propeller({ w: 18, h: 8, blade: 8, band: '#1f8a40', peak: 4, deep: 1 }),
    gus: () => propeller({ w: 11, h: 5, blade: 6, peak: 3, deep: 1 }),
    moby: () =>
      propeller({
        w: 21,
        h: 9,
        blade: 9,
        panels: ['#ffb02e', '#fff3d6'],
        blades: ['#e2495b', '#35c26a'],
        band: '#e2495b',
        deep: 3,
      }),
    brick: () =>
      propeller({
        w: 27,
        h: 10,
        blade: 11,
        panels: ['#2f9a9a', '#eef3f6'],
        blades: ['#ffd45e', '#5b8cff'],
        band: '#20757a',
        deep: 3,
      }),
    /* he has a cap like this of his own, so this one is the racing kind */
    nimbo: () =>
      propeller({
        w: 27,
        h: 10,
        blade: 11,
        panels: ['#2fb457', '#2fb457', '#ffd45e'],
        blades: ['#ffffff', '#e2495b'],
        band: '#1f8a40',
        deep: 6,
      }),
    nook: () => propeller({ w: 23, h: 9, blade: 10, band: '#1f8a40', deep: 2 }),
    /* green would be lost on him as well */
    dunk: () => propeller({ w: 15, h: 7, blade: 7, panels: ['#e2495b', '#fff3d6'], blades: ['#5b8cff', '#ffd45e'], deep: 2 }),
    mop: () =>
      propeller({
        w: 19,
        h: 10,
        blade: 9,
        panels: ['#2f9a9a', '#fff3d6'],
        blades: ['#e2495b', '#ffd45e'],
        band: '#20757a',
        deep: 6,
      }),
    lump: () =>
      propeller({
        w: 21,
        h: 8,
        blade: 9,
        panels: ['#4fa8e8', '#fff3d6'],
        blades: ['#e2495b', '#ffd45e'],
        band: '#2f6fb0',
        deep: 2,
      }),
    /* it nearly lifts him, with the ears */
    noodle: () => propeller({ w: 12, h: 6, blade: 7, panels: ['#e2495b', '#fff3d6'], blades: ['#4fd0e8', '#ffd45e'], band: '#a82c47', deep: 3 }), // prettier-ignore
  },
  'comfy-chat:beret': {
    /* flat and wide, and slipping down behind his eye. From the front it stays between his eyes */
    rollo: () =>
      own(
        [
          '.......dm...........',
          '....mmmmmmmm........',
          '..mlllmmmmmmmmm.....',
          '.mllmmmmmmmmmmmmm...',
          '.mmmmmmmmmmmmmmmmmd.',
          '..dmmmmmmmmmmmmmmddd',
          '...bbbbbbbbbmmmddddd',
          '...........dddddddd.',
          '.............dddd...',
        ],
        [9, 6],
        {
          flat: true,
          front: own(
            [
              '.........d.........',
              '........mm.........',
              '.....mmmmmmmmmm....',
              '..mmmllmmmmmmmmmm..',
              'mmmllmmmmmmmmmmmmm.',
              'mmmmmmmmmmmmmmmmmd.',
              'mmmmmmmmmmmmmmdddd.',
              '.ddddmmmmmdddddd...',
              '....bbbbbbbbbb.....',
            ],
            [8, 6],
          ),
        },
      ),
    cobble: () => beret({ w: 25, h: 10, hang: 1.5, deep: 3 }),
    bruno: () => beret({ w: 18, h: 8, deep: 1 }),
    /* flat on his narrow head, and hanging down behind */
    gus: () =>
      own(
        ['......dm.....', '..mmmmmmmmm..', '.mllmmmmmmmm.', 'mllmmmmmmmmmd', 'mmmmmmmmmmmdd', '.bbbbbbbbdddd', '..........dd.'],
        [6, 5 - 3],
      ),
    moby: () => beret({ w: 21, h: 9, aside: 2, badge: '#ffd45e', deep: 3 }),
    /* red on red clay would not show */
    brick: () =>
      beret({
        w: 27,
        h: 10,

        hang: 1.5,
        c: { light: '#7f9bff', mid: '#3f5fd0', dark: '#2a3f96', band: '#1d2c6b' },
        deep: 3,
      }),
    nimbo: () => beret({ w: 27, h: 11, hang: 1.5, deep: 6 }),
    nook: () => beret({ w: 23, h: 9, deep: 2 }),
    /* straight, as one wears it */
    dunk: () => beret({ w: 15, h: 7, deep: 2 }),
    mop: () => beret({ w: 21, h: 9, hang: 1.5, deep: 5 }),
    lump: () => beret({ w: 21, h: 8, hang: 1.5, deep: 2 }),
    noodle: () => beret({ w: 12, h: 6, hang: 1, deep: 3 }),
  },
  'clean-paste:hat': {
    rollo: () => paper({ w: 14, h: 8, out: 1 }),
    cobble: () => paper({ w: 26, h: 13, brim: 5, news: '#e2495b', deep: 3 }),
    bruno: () => paper({ w: 19, h: 10, brim: 4, news: '#6b7690', deep: 1 }),
    gus: () => paper({ w: 11, h: 7, out: 1, deep: 1 }),
    /* a whale gets a boat */
    moby: () => paper({ w: 20, h: 8, out: 4, brim: 5, boat: '#e2495b', deep: 3 }),
    brick: () => paper({ w: 28, h: 13, brim: 5, news: '#6b7690', deep: 3 }),
    nimbo: () => paper({ w: 27, h: 12, brim: 5, news: '#e2495b', deep: 6 }),
    nook: () => paper({ w: 26, h: 11, out: 1, brim: 4, news: '#6b7690', deep: 2 }),
    dunk: () => paper({ w: 15, h: 7, out: 1, deep: 2 }),
    mop: () => paper({ w: 19, h: 12, out: 1, brim: 4, news: '#6b7690', deep: 6 }),
    lump: () => paper({ w: 22, h: 10, brim: 4, news: '#6b7690', deep: 2 }),
    noodle: () => paper({ w: 11, h: 8, out: 0, brim: 3, news: '#6b7690', deep: 3 }),
  },
  /* what the chest in the story has for everybody (story.js); Moby has one of his own */
  'story:pirate': {
    rollo: () => pirate({ w: 17, h: 11 }),
    cobble: () => pirate({ w: 30, h: 18, deep: 3 }),
    bruno: () => pirate({ w: 23, h: 14, deep: 1 }),
    gus: () => pirate({ w: 14, h: 10, deep: 1 }),
    brick: () => pirate({ w: 32, h: 18, deep: 3 }),
    nimbo: () => pirate({ w: 31, h: 18, deep: 6 }),
    nook: () => pirate({ w: 30, h: 17, deep: 2 }),
    noodle: () => pirate({ w: 13, h: 10, deep: 3 }),
    mop: () => pirate({ w: 21, h: 14, deep: 5 }),
    dunk: () => pirate({ w: 16, h: 10, deep: 2 }),
    lump: () => pirate({ w: 23, h: 14, deep: -1 }),
  },
  'story:fur': {
    moby: () => furry({ w: 20, side: true }),
    rollo: () => furry({ w: 17, side: true }),
    cobble: () => furry({ w: 30, deep: 3 }),
    bruno: () => furry({ w: 23, deep: 1, side: true }),
    gus: () => furry({ w: 14, deep: 0, side: true }),
    brick: () => furry({ w: 32, deep: 3 }),
    nimbo: () => furry({ w: 31, deep: 6 }),
    nook: () => furry({ w: 30, deep: 2 }),
    noodle: () => furry({ w: 13, deep: 1 }),
    mop: () => furry({ w: 21, deep: 5, side: true }),
    dunk: () => furry({ w: 16, deep: 2, side: true }),
    lump: () => furry({ w: 23, deep: -1 }),
  },
  'story:cloth': {
    moby: () => cloth({ w: 20, side: true }),
    rollo: () => cloth({ w: 17, side: true }),
    cobble: () => cloth({ w: 30, deep: 3 }),
    bruno: () => cloth({ w: 21, deep: 1, fall: 8, side: true }),
    gus: () => cloth({ w: 14, deep: 0, side: true }),
    brick: () => cloth({ w: 32, deep: 3 }),
    nimbo: () => cloth({ w: 31, deep: 6 }),
    nook: () => cloth({ w: 30, deep: 2 }),
    noodle: () => cloth({ w: 13, deep: 1 }),
    mop: () => cloth({ w: 21, deep: 5, side: true }),
    dunk: () => cloth({ w: 16, deep: 2, side: true }),
    lump: () => cloth({ w: 23, deep: -1 }),
  },
  'story:octo': {
    moby: () => octo({ w: 22 }),
    rollo: () => octo({ w: 17 }),
    cobble: () => octo({ w: 30, deep: 3 }),
    bruno: () => octo({ w: 23, deep: 1 }),
    gus: () => octo({ w: 14, deep: 1 }),
    brick: () => octo({ w: 32, deep: 3 }),
    nimbo: () => octo({ w: 31, deep: 6 }),
    nook: () => octo({ w: 30, deep: 2 }),
    noodle: () => octo({ w: 13, deep: 3 }),
    mop: () => octo({ w: 21, deep: 5 }),
    dunk: () => octo({ w: 16, deep: 2 }),
    lump: () => octo({ w: 23, deep: 0 }),
  },
  'story:flyer': {
    moby: () => flyer({ w: 20, side: true }),
    rollo: () => flyer({ w: 17, side: true }),
    cobble: () => flyer({ w: 30, deep: 3 }),
    bruno: () => flyer({ w: 23, deep: 1, side: true }),
    gus: () => flyer({ w: 14, deep: 0, side: true }),
    brick: () => flyer({ w: 32, deep: 3 }),
    nimbo: () => flyer({ w: 31, deep: 6 }),
    nook: () => flyer({ w: 30, deep: 2 }),
    noodle: () => flyer({ w: 13, deep: 3 }),
    mop: () => flyer({ w: 21, deep: 5, side: true }),
    dunk: () => flyer({ w: 16, deep: 2, side: true }),
    lump: () => flyer({ w: 23, deep: -1 }),
  },
  'comfy-chat:camera': {
    rollo: () =>
      camera({
        w: 11,
        h: 7,
        lens: 2,
        strap: [
          [
            [9, -9],
            [4, -1],
          ],
        ],
        pin: [1, 1],
      }),
    cobble: () => camera({ w: 15, h: 8, strap: V(14, 3, 7, 1), pin: [0, 1] }),
    bruno: () => ({ ...camera({ w: 13, h: 8 }), cord: { colours: ['#35b5ac', '#1f7f7a'] } }),
    gus: () => ({ ...camera({ w: 13, h: 8 }), cord: { colours: ['#35b5ac', '#1f7f7a'] } }),
    /* for under water */
    moby: () => ({
      ...camera({
        w: 13,
        h: 8,
        c: { light: '#ffe58a', mid: '#ffc62e', dark: '#c98a12', metal: '#fff1b8', shade: '#e0a52a' },
        pin: [0, 4],
      }),
      back: { x: 48, y: 40, strap: '#ff8a3d' },
    }),
    brick: () => ({ ...camera({ w: 13, h: 9 }), cord: { at: [5, 4.4], colours: ['#ffd45e', '#d99526'] } }),
    nimbo: () => camera({ w: 15, h: 8, strap: V(16, 2, 7, 1), pin: [0, 3] }),
    /* one that watches the street */
    nook: () => camera({ w: 11, h: 7, lens: 2, pin: [0, -1] }),
    dunk: () => ({ ...camera({ w: 11, h: 8 }), cord: { colours: ['#ffd45e', '#d99526'] } }),
    mop: () => ({ ...camera({ w: 13, h: 8 }), cord: { colours: ['#5fc0c8', '#2c7f8a'] } }),
    lump: () => ({ ...camera({ w: 13, h: 8 }), cord: { colours: ['#35b5ac', '#1f7f7a'] } }),
    noodle: () => ({ ...camera({ w: 13, h: 8 }), cord: { colours: ['#ffd45e', '#d99526'] } }),
  },
  'hwmon:fan': {
    rollo: () =>
      fan({
        size: 9,
        strap: [
          [
            [9, -9],
            [3, 0],
          ],
        ],
        pin: [1, 1],
      }),
    cobble: () => fan({ size: 11, strap: V(14, 3, 5, 1), pin: [0, 3] }),
    bruno: () => ({ ...fan({ size: 11 }), cord: { colours: ['#e2495b', '#a82c47'] } }),
    gus: () => ({ ...fan({ size: 11, pin: [0, 2] }), cord: { colours: ['#e2495b', '#a82c47'] } }),
    /* it drives him along */
    moby: () => fan({ size: 15, bare: true, c: ['#a82c47', '#e2495b', '#ff8f9c'], back: '#1f5f9e', pin: [0, 4] }),
    brick: () => ({ ...fan({ size: 11 }), cord: { at: [5, 3], colours: ['#e2495b', '#a82c47'] } }),
    nimbo: () => fan({ size: 11, strap: V(16, 2, 5, 1), pin: [0, 4], c: ['#8a3fc4', '#c77dff', '#f0d6ff'] }),
    /* air conditioning */
    nook: () => fan({ size: 11, pin: [-14, 7] }),
    dunk: () => ({ ...fan({ size: 11, pin: [0, 2] }), cord: { colours: ['#e2495b', '#a82c47'] } }),
    /* he has two of these at home, and they are never off */
    mop: () => ({ ...fan({ size: 11 }), cord: { colours: ['#5fc0c8', '#2c7f8a'] } }),
    lump: () => ({ ...fan({ size: 11 }), cord: { colours: ['#4fa8e8', '#2f6fb0'] } }),
    /* for hot ears */
    noodle: () => ({ ...fan({ size: 11 }), cord: { colours: ['#6cb4f0', '#2f6fb0'] } }),
  },
  'clean-paste:clip': {
    rollo: () =>
      clip({
        w: 8,
        h: 9,
        wide: 4,
        long: 6,
        strap: [
          [
            [9, -9],
            [3, 0],
          ],
        ],
        pin: [1, 1],
      }),
    cobble: () => clip({ w: 12, h: 9, long: 7, strap: V(14, 3, 5, 1), pin: [0, 1] }),
    bruno: () => ({ ...clip({ w: 10, h: 11 }), cord: { colours: ['#6cb4f0', '#2f6fb0'] } }),
    /* white on white would not show */
    gus: () => ({
      ...clip({ w: 9, h: 9, c: { ...SLIP, page: '#ffe98a', shade: '#e0b83e', ink: '#c49a2c' }, at: 2 }),
      cord: { colours: ['#6cb4f0', '#2f6fb0'] },
    }),
    moby: () => ({ ...clip({ w: 11, h: 10 }), back: { x: 50, y: 37 } }),
    brick: () => ({ ...clip({ w: 9, h: 8, long: 6, pin: [1, 0] }), cord: { at: [5, 3], colours: ['#7ddb8f', '#2f9a55'] } }),
    nimbo: () => clip({ w: 12, h: 10, long: 7, strap: V(16, 2, 5, 1), pin: [0, 3] }),
    nook: () => clip({ w: 10, h: 8, long: 6, pin: [0, -2] }),
    dunk: () => ({ ...clip({ w: 8, h: 8, wide: 4, long: 6, at: 2 }), cord: { colours: ['#6cb4f0', '#2f6fb0'] } }),
    mop: () => ({ ...clip({ w: 10, h: 10 }), cord: { colours: ['#6cb4f0', '#2f6fb0'] } }),
    lump: () => ({ ...clip({ w: 11, h: 9, long: 7 }), cord: { colours: ['#e2495b', '#a82c47'] } }),
    noodle: () => ({ ...clip({ w: 10, h: 9, at: 2 }), cord: { colours: ['#6cb4f0', '#2f6fb0'] } }),
  },
};

/* ---- snacks: a small one, one for most of them, and one for a large mouth. These do have their outline ---- */
const INK = '#17131f';
const rows = (l, key) => {
  const w = l[0].length,
    of = { k: INK, ...key };
  return { w, h: l.length, px: l.flatMap(r => [...r].map(c => of[c] || null)) };
};
const RAM = { g: '#2fb457', G: '#1f8a40', d: '#2f3440', D: '#4d5566', y: '#ffd45e' },
  PAINTS = { o: '#d9a05f', O: '#b87b3c', l: '#f0c083', r: '#e2495b', y: '#ffd45e', b: '#4fa8e8', g: '#4fb963', w: '#ffffff' },
  COOKIE = { o: '#e8b566', l: '#ffdf9e', O: '#c08a3e', w: '#ffffff', r: '#e2495b' };
const SNACKS = {
  'hwmon:ram': [
    ['kkkkkkkkkkk', 'kgggggggggk', 'kgddgddgddk', 'kgddgddgddk', 'kyykyyyyyyk', '.kkkkkkkkk.'],
    [
      'kkkkkkkkkkkkkk',
      'kggggggggggggk',
      'kgDDdgDDdgDDdk',
      'kgdddgdddgdddk',
      'kgdddgdddgdddk',
      'kGGGGGGGGGGGGk',
      'kyykyyyyyykyyk',
      '.kkkkkkkkkkkk.',
    ],
    [
      'kkkkkkkkkkkkkkk',
      'kgggggggggggggk',
      'kgggggggggggggk',
      'kgDDdgDDdgDDdgk',
      'kgDddgDddgDddgk',
      'kgdddgdddgdddgk',
      'kgdddgdddgdddgk',
      'kGGGGGGGGGGGGGk',
      'kyykyykyykyykyk',
      'kyykyykyykyykyk',
      '.kkkkkkkkkkkkk.',
    ],
    RAM,
  ],
  'comfy-chat:palette': [
    ['..kkkkkk..', '.klooooook', 'klrroyyook', 'korroyyobk', 'koooooobbk', 'kokkoggoOk', '.kkkoggOk.', '...kkkkk..'],
    [
      '...kkkkkkk...',
      '.kklllllookk.',
      'klloyyoorrook',
      'kloyyyyorrrok',
      'koooyyoooooOk',
      'kobbooooggoOk',
      'kobbbookkggOk',
      '.koooookkoOk.',
      '..kkOOOOOkk..',
      '....kkkkk....',
    ],
    [
      '....kkkkkkk....',
      '..kklllllookk..',
      '.kllooyyoooook.',
      'kllooyyyyorrrok',
      'klobboyyoorwrok',
      'kobbbbooooorrOk',
      'kobwbooooooooOk',
      'koobbokkkoggoOk',
      '.koooookkgggOk.',
      '.kkOoooooggOkk.',
      '...kkOOOOOkk...',
      '.....kkkkk.....',
    ],
    PAINTS,
  ],
  'clean-paste:cookie': [
    ['...kkkkk..', '.kklloookk', 'kloooooook', 'kooookoooO', 'kooOkkkoOk', '.kkkwwkkk.', '...kwrwk..', '....kkkk..'],
    [
      '....kkkkk....',
      '..kklllookk..',
      '.kllooooooOk.',
      'klloooooooOOk',
      'koooookoooOOk',
      'kooookkkooOOk',
      'kOOOkwwwkOOk.',
      '.kkkkwrrwkk..',
      '....kwwwwk...',
      '.....kkkk....',
    ],
    [
      '.....kkkkkk....',
      '...kkllllookk..',
      '..kllloooooOOk.',
      '.klloooooooooOk',
      'klloooookoooOOk',
      'klooooookkooOOk',
      'kooooookkkooOOk',
      'koooOkwwwwkOOk.',
      '.kOOkkwrrrwkk..',
      '..kkk.kwwwwwk..',
      '......kwrrwwk..',
      '.......kkkkk...',
    ],
    COOKIE,
  ],
};
const MOUTH = {
  rollo: 0,
  gus: 1,
  cobble: 1,
  bruno: 2,
  moby: 2,
  brick: 2,
  nimbo: 2,
  nook: 1,
  dunk: 1,
  mop: 1,
  lump: 2,
  noodle: 1,
};

/* how much a head slopes when it looks to the side */
const SLOPE = { bruno: -0.14, rollo: 0.12 };

const made = new Map();
export function fitted(thing, mascot) {
  const key = `${thing}/${mascot}`;
  if (!made.has(key)) {
    const own = Object.hasOwn(PIECES, thing) && PIECES[thing][mascot],
      bite = Object.hasOwn(SNACKS, thing) && Object.hasOwn(MOUTH, mascot) && SNACKS[thing],
      p = own ? own() : bite ? rows(bite[MOUTH[mascot]], bite[3]) : null,
      head = /propeller|beret|story:|hat$/.test(thing);
    made.set(key, p && head && !p.flat && SLOPE[mascot] ? { ...sloped(p, SLOPE[mascot]), front: p } : p);
  }
  return made.get(key);
}
export const FITTED = [...Object.keys(PIECES), ...Object.keys(SNACKS)];
