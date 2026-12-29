/* Makes a mascot's drawing out of whatever picture people have: takes the background away, makes it small, and finds the
   pictures on a sheet. A picture is { w, h, data }, see workshop-sheet.mjs. */
import { MOST, blank, bounds, copy, cut, isEmpty } from './workshop-sheet.mjs?v=137';

const near = (d, i, c, by) => Math.abs(d[i] - c[0]) + Math.abs(d[i + 1] - c[1]) + Math.abs(d[i + 2] - c[2]) <= by;
/* is there a background to take away? Its colour, or null */
export function backOf({ w, h, data }) {
  const at = [0, w - 1, (h - 1) * w, h * w - 1].map(i => [...data.subarray(i * 4, i * 4 + 4)]);
  if (at.some(c => c[3] < 250)) return null;
  const c = at.find(a => at.filter(b => near(b, 0, a, 40)).length > 2);
  return c ? c.slice(0, 3) : at[0].slice(0, 3);
}
/* everything of that colour that hangs together with the edge. by: 0 to 1, how much it may differ */
export function clearBack(p, c, by = 0.12) {
  const { w, h } = p,
    out = copy(p),
    d = out.data,
    far = by * 765,
    todo = [],
    seen = new Uint8Array(w * h),
    look = i => {
      if (seen[i]) return;
      seen[i] = 1;
      if (!d[i * 4 + 3] || near(d, i * 4, c, far)) todo.push(i);
    };
  for (let x = 0; x < w; x++) (look(x), look((h - 1) * w + x));
  for (let y = 0; y < h; y++) (look(y * w), look(y * w + w - 1));
  while (todo.length) {
    const i = todo.pop(),
      x = i % w;
    d.fill(0, i * 4, i * 4 + 4);
    if (x) look(i - 1);
    if (x < w - 1) look(i + 1);
    if (i >= w) look(i - w);
    if (i < w * (h - 1)) look(i + w);
  }
  return out;
}
export function trim(p) {
  const b = bounds(p);
  return b ? cut(p, b[0], b[1], b[2] - b[0] + 1, b[3] - b[1] + 1) : p;
}
/* pixel art that was enlarged: how many pixels one of it has now. 1 when it wasn't */
export function enlarged({ w, h, data }) {
  const runs = new Map();
  let all = 0;
  for (let y = 0; y < h; y += Math.max(1, Math.floor(h / 60))) {
    let from = 0;
    for (let x = 1; x <= w; x++) {
      const a = (y * w + x) * 4,
        b = a - 4;
      if (x < w && data[a + 3] === data[b + 3] && (!data[a + 3] || near(data, a, data.subarray(b, b + 3), 12))) continue;
      if (from && x < w) {
        runs.set(x - from, (runs.get(x - from) || 0) + 1);
        all++;
      }
      from = x;
    }
  }
  if (all < 8) return 1;
  for (let k = Math.min(32, Math.floor(w / 8)); k > 1; k--) {
    let fit = 0;
    for (const [n, c] of runs) if (n % k === 0) fit += c;
    if (fit / all > 0.93) return k;
  }
  return 1;
}
/* to a height of `high` pixels. Pixel art keeps its pixels when it only has to be cut down to what it was */
export function fit(p, high) {
  const k = p.h / high,
    w = Math.max(1, Math.round(p.w / k)),
    out = blank(w, high),
    sharp = k < 1.5;
  for (let y = 0; y < high; y++)
    for (let x = 0; x < w; x++) {
      const at = (y * w + x) * 4;
      if (sharp) {
        const i = (Math.min(p.h - 1, Math.floor((y + 0.5) * k)) * p.w + Math.min(p.w - 1, Math.floor((x + 0.5) * k))) * 4;
        out.data.set(p.data.subarray(i, i + 4), at);
        continue;
      }
      const s = [0, 0, 0, 0];
      let n = 0;
      for (let j = Math.floor(y * k); j < Math.min(p.h, Math.max(Math.floor(y * k) + 1, (y + 1) * k)); j++)
        for (let i = Math.floor(x * k); i < Math.min(p.w, Math.max(Math.floor(x * k) + 1, (x + 1) * k)); i++) {
          const q = (j * p.w + i) * 4,
            a = p.data[q + 3];
          for (let c = 0; c < 3; c++) s[c] += p.data[q + c] * a;
          s[3] += a;
          n++;
        }
      if (s[3] / n >= 110) out.data.set([s[0] / s[3], s[1] / s[3], s[2] / s[3], 255], at);
    }
  return out;
}
/* down to n colours: the box with the widest range is halved until there are enough */
export function fewer(p, n) {
  const seen = new Map(),
    d = p.data;
  for (let i = 0; i < d.length; i += 4)
    if (d[i + 3]) {
      const k = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2];
      seen.set(k, (seen.get(k) || 0) + 1);
    }
  if (seen.size <= n) return p;
  const rgb = k => [k >> 16, (k >> 8) & 255, k & 255],
    boxes = [[...seen].map(([k, c]) => ({ c, v: rgb(k), k }))];
  while (boxes.length < n) {
    let [best, at, ch] = [-1, 0, 0];
    boxes.forEach((b, i) => {
      if (b.length < 2) return;
      const many = b.reduce((s, x) => s + x.c, 0);
      for (let c = 0; c < 3; c++) {
        const l = b.map(x => x.v[c]),
          wide = (Math.max(...l) - Math.min(...l)) * Math.sqrt(many);
        if (wide > best) [best, at, ch] = [wide, i, c];
      }
    });
    if (best <= 0) break;
    const b = boxes[at].sort((a, c) => a.v[ch] - c.v[ch]),
      half = b.reduce((s, x) => s + x.c, 0) / 2;
    let sum = 0,
      i = 0;
    while (i < b.length - 2 && (sum += b[i].c) < half) i++;
    boxes.splice(at, 1, b.slice(0, i + 1), b.slice(i + 1));
  }
  const to = new Map();
  for (const b of boxes) {
    const many = b.reduce((s, x) => s + x.c, 0),
      mean = [0, 1, 2].map(c => Math.round(b.reduce((s, x) => s + x.v[c] * x.c, 0) / many));
    for (const x of b) to.set(x.k, mean);
  }
  const out = copy(p);
  for (let i = 0; i < d.length; i += 4) if (d[i + 3]) out.data.set(to.get((d[i] << 16) | (d[i + 1] << 8) | d[i + 2]), i);
  return out;
}
/* a dark line round it. The picture grows by one pixel on every side */
export function lined(p, c = [43, 32, 48]) {
  const out = cut(p, -1, -1, p.w + 2, p.h + 2),
    q = copy(out),
    on = (x, y) => x >= 0 && y >= 0 && x < out.w && y < out.h && out.data[(y * out.w + x) * 4 + 3];
  for (let y = 0; y < out.h; y++)
    for (let x = 0; x < out.w; x++)
      if (!on(x, y) && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1))) q.data.set([...c, 255], (y * out.w + x) * 4);
  return q;
}
/* in the middle of a picture with room round it: above for jumping, at the sides for leaning */
export function roomy(p) {
  const side = Math.max(4, Math.round(p.w * 0.14)),
    top = Math.max(5, Math.round(p.h * 0.18)),
    w = Math.min(MOST, p.w + side * 2),
    h = Math.min(MOST, p.h + top + 2);
  return cut(p, -Math.floor((w - p.w) / 2), -(h - p.h - 2), w, h);
}

/* ---- sheets ---- */
/* Guesses how large one picture of a sheet is: lines between them that cut through as little as possible. null: it seems to
   be a single drawing */
export function cellOf(p) {
  const way = (long, across, solid) => {
    /* how much is cut by a line before each column or row */
    const cuts = new Array(long + 1).fill(0),
      full = new Array(long).fill(0);
    for (let a = 0; a < long; a++)
      for (let b = 0; b < across; b++) {
        if (!solid(a, b)) continue;
        full[a]++;
        if (a && solid(a - 1, b)) cuts[a]++;
      }
    const good = [];
    for (let n = 8; n <= long / 2; n++) {
      if (long % n) continue;
      let [bad, used] = [0, 0];
      for (let a = 0; a < long; a += n) {
        if (a) bad += cuts[a];
        if (full.slice(a, a + n).some(Boolean)) used++;
      }
      if (bad <= across * 0.004 && used > 1) good.push(n);
    }
    return good;
  };
  const on = (x, y) => p.data[(y * p.w + x) * 4 + 3] > 40,
    wide = way(p.w, p.h, on),
    high = way(p.h, p.w, (y, x) => on(x, y));
  if (!wide.length && !high.length) return null;
  /* most sheets have square cells; else the smallest that holds whole pictures */
  let best = null;
  for (const w of [...wide, p.w])
    for (const h of [...high, p.h]) {
      const cols = p.w / w,
        rows = p.h / h;
      if (cols * rows < 2) continue;
      let [parts, full] = [0, 0];
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          const b = bounds(cut(p, x * w, y * h, w, h));
          if (!b) continue;
          full++;
          /* a cell with only a scrap in it was cut too small */
          if ((b[2] - b[0]) * (b[3] - b[1]) < w * h * 0.08) parts++;
        }
      const lean = Math.abs(Math.log(w / h)),
        score = lean * 2 + (parts / Math.max(1, full)) * 4 + Math.log2(w * h) * 0.16;
      if (!best || score < best.score) best = { score, cell: [w, h] };
    }
  return best?.cell || null;
}
/* the rows of a sheet: [{ row, count }], the clear ones left out */
export function rowsOf(p, [w, h]) {
  const out = [];
  for (let y = 0; (y + 1) * h <= p.h; y++) {
    let n = Math.floor(p.w / w);
    while (n && isEmpty(cut(p, (n - 1) * w, y * h, w, h))) n--;
    if (n) out.push({ row: y, count: n });
  }
  return out;
}
/* what the rows of a sheet are likely to be */
export const LIKELY = ['idle', 'walk', 'run', 'happy', 'sad', 'sleep', 'wave', 'eat', 'work', 'fall'];
