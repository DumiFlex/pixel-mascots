/* Writes a moving picture as a GIF: one set of colours for all of it, and of every picture only the part that changed */

/* up to `most` colours that stand for all of them: the box of colours that is in the way most is cut in two, again and again */
export function palette(counts, most = 255) {
  const at = c => [(c >> 16) & 255, (c >> 8) & 255, c & 255],
    span = l => {
      let best = [0, 0];
      for (let k = 0; k < 3; k++) {
        let [a, b] = [255, 0];
        for (const [c] of l) {
          const v = at(c)[k];
          if (v < a) a = v;
          if (v > b) b = v;
        }
        if (b - a > best[0]) best = [b - a, k];
      }
      return { l, long: best[0], k: best[1], n: l.reduce((n, x) => n + x[1], 0) };
    };
  const boxes = [span([...counts])];
  while (boxes.length < most) {
    let i = -1,
      top = 0;
    boxes.forEach((b, q) => {
      const v = b.long * Math.sqrt(b.n);
      if (b.l.length > 1 && v > top) [top, i] = [v, q];
    });
    if (i < 0) break;
    const { l, k, n } = boxes[i];
    l.sort((a, b) => at(a[0])[k] - at(b[0])[k]);
    let half = 0,
      cut = 0;
    while (cut < l.length - 1 && half < n / 2) half += l[cut++][1];
    cut = Math.max(1, cut);
    boxes.splice(i, 1, span(l.slice(0, cut)), span(l.slice(cut)));
  }
  return boxes.map(({ l, n }) => [0, 1, 2].map(k => Math.round(l.reduce((s, [c, q]) => s + at(c)[k] * q, 0) / n)));
}
/* the packing of GIF: what came before gets a number of its own */
export function pack(px, bits) {
  const out = [],
    clear = 1 << bits,
    LEAST = bits + 1;
  let size = LEAST,
    next = clear + 2,
    hold = 0,
    held = 0,
    codes = new Map();
  const put = code => {
    hold |= code << held;
    held += size;
    while (held >= 8) {
      out.push(hold & 255);
      hold >>>= 8;
      held -= 8;
    }
  };
  put(clear);
  let now = px[0];
  for (let i = 1; i < px.length; i++) {
    const key = (now << 8) | px[i],
      got = codes.get(key);
    if (got !== undefined) {
      now = got;
      continue;
    }
    put(now);
    if (next < 4096) {
      if (next === 1 << size && size < 12) size++;
      codes.set(key, next++);
    } else {
      put(clear);
      codes = new Map();
      size = LEAST;
      next = clear + 2;
    }
    now = px[i];
  }
  put(now);
  if (next === 1 << size && size < 12) size++;
  put(clear + 1);
  if (held) out.push(hold & 255);
  return out;
}
const word = n => [n & 255, (n >> 8) & 255];

const breathe = () => new Promise(r => setTimeout(r)); // the mascots walk on meanwhile
/* w, h   next(i): the pixels of picture i as RGBA, or null after the last one   ms: how long each is shown */
export async function gif(w, h, next, ms, rest = breathe) {
  const views = [],
    counts = new Map();
  for (let i = 0; ; i++) {
    const data = await next(i);
    if (!data) break;
    await rest();
    const px = new Uint32Array(w * h);
    let was = -1,
      n = 0;
    for (let q = 0, o = 0; q < px.length; q++, o += 4) {
      const c = (data[o] << 16) | (data[o + 1] << 8) | data[o + 2];
      px[q] = c;
      if (c === was) n++;
      else {
        if (n) counts.set(was, (counts.get(was) || 0) + n);
        was = c;
        n = 1;
      }
    }
    counts.set(was, (counts.get(was) || 0) + n);
    views.push(px);
  }
  const colours = palette(counts),
    CLEAR = colours.length, // stands for "as it was"
    bits = Math.max(2, Math.ceil(Math.log2(CLEAR + 1))),
    nearest = new Map(),
    of = c => {
      let k = nearest.get(c);
      if (k !== undefined) return k;
      const [r, g, b] = [(c >> 16) & 255, (c >> 8) & 255, c & 255];
      let best = Infinity;
      colours.forEach((q, i) => {
        const d = 2 * (q[0] - r) ** 2 + 4 * (q[1] - g) ** 2 + 3 * (q[2] - b) ** 2;
        if (d < best) [best, k] = [d, i];
      });
      nearest.set(c, k);
      return k;
    };
  const chunks = [
    Uint8Array.from([
      ...'GIF89a'.split('').map(c => c.charCodeAt(0)),
      ...word(w),
      ...word(h),
      0xf0 | (bits - 1),
      0,
      0,
      ...Array.from({ length: 1 << bits }, (_, i) => colours[i] || [0, 0, 0]).flat(),
      ...[0x21, 0xff, 11],
      ...'NETSCAPE2.0'.split('').map(c => c.charCodeAt(0)),
      ...[3, 1, 0, 0, 0],
    ]),
  ];
  for (let i = 0; i < views.length; i++) {
    const px = views[i],
      old = views[i - 1];
    let [a, b, c, d] = [0, 0, w - 1, h - 1];
    if (old) {
      [a, b, c, d] = [w, h, -1, -1];
      for (let y = 0, q = 0; y < h; y++)
        for (let x = 0; x < w; x++, q++)
          if (px[q] !== old[q]) {
            if (x < a) a = x;
            if (x > c) c = x;
            if (y < b) b = y;
            d = y;
          }
      if (c < 0) [a, b, c, d] = [0, 0, 0, 0];
    }
    const wide = c - a + 1,
      tall = d - b + 1,
      l = new Uint8Array(wide * tall);
    for (let y = 0, o = 0; y < tall; y++)
      for (let x = 0; x < wide; x++, o++) {
        const q = (y + b) * w + x + a;
        l[o] = old && px[q] === old[q] ? CLEAR : of(px[q]);
      }
    const body = pack(l, bits),
      out = [0x21, 0xf9, 4, old ? 5 : 4, ...word(Math.max(2, Math.round(ms[i] / 10))), CLEAR, 0];
    out.push(0x2c, ...word(a), ...word(b), ...word(wide), ...word(tall), 0, bits);
    for (let q = 0; q < body.length; q += 255) {
      const part = body.slice(q, q + 255);
      out.push(part.length, ...part);
    }
    out.push(0);
    chunks.push(Uint8Array.from(out));
    await rest();
  }
  chunks.push(Uint8Array.of(0x3b));
  const all = new Uint8Array(chunks.reduce((n, c) => n + c.length, 0));
  let o = 0;
  for (const c of chunks) {
    all.set(c, o);
    o += c.length;
  }
  return all;
}
