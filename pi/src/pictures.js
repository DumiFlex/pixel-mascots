/* The mascots as real pictures, in a terminal that can show them: Kitty's graphics or Sixel. What isn't painted in a picture
   is clear, so the text shows right up to their outline.

   Pi knows nothing of it. A picture lies over the cells, and is gone where a cell is written again. So after everything Pi
   writes they are put there once more, in the same go, and the lines they were on before are written as Pi had them.

   createPictures({ tui })
     ready          whether this terminal can, once it has said so
     told           whether it has Kitty's graphics and nobody would have known without asking
     cell()         how large a cell is, in pixels
     hear(data)     what the terminal answers comes in like a key. true: it was meant for us
     cut(sheet, k)  a painted sheet as pieces, k times as large
     tiles, show    for the panel (terminal-panel.js): show() leaves them with the grid they are drawn on
     put(pieces)    what is to be seen now, each { x, y, w, h, wide, high, px, key }; true: something changed
     latest()       the same, asked for whenever Pi writes
     scrolled()     called when Pi has written so many rows that the text will have moved
     at(x, y)       whether something is painted in that cell
     stop() */
import { deflateSync } from 'node:zlib';

const MANY = 4, // rows written anew at once: the text has moved
  KEPT = 300, // pictures the terminal keeps for being shown again, or we as Sixel
  BEGIN = '\x1b[?2026h',
  END = '\x1b[?2026l',
  MINE = 7513, // the number of the one pixel that is asked about
  TRY = `\x1b_Ga=q,t=d,f=32,o=z,s=1,v=1,i=${MINE};${deflateSync(new Uint8Array(4)).toString('base64')}\x1b\\`, // could you show this
  ASK = '\x1b[16t\x1b[c'; // how large is a cell, and what can you do

const step = (sum, v) => Math.imul(sum ^ v, 16777619);
const sign = (px, wide, high) => {
  let sum = step(step(2166136261, wide), high),
    more = 5381;
  for (let i = 0; i < px.length; i++) {
    sum = step(sum, px[i]);
    more = (Math.imul(more, 33) + px[i]) | 0;
  }
  return `${wide} ${high} ${sum} ${more}`;
};
const forget = i => `\x1b_Ga=d,d=I,i=${i},q=2\x1b\\`,
  row = y => `\x1b[${y + 1};1H`,
  go = q => `\x1b[${q.y + 1};${q.x + 1}H`;

/* what of a picture lies between these cells: the picture itself if all of it does, or null */
export function crop(q, x0, y0, x1, y1) {
  const [a, b, c, d] = [Math.max(x0, q.x), Math.max(y0, q.y), Math.min(x1, q.x + q.w), Math.min(y1, q.y + q.h)];
  if (a >= c || b >= d) return null;
  if (a === q.x && b === q.y && c === q.x + q.w && d === q.y + q.h) return q;
  const [cw, ch] = [q.wide / q.w, q.high / q.h],
    wide = (c - a) * cw,
    high = (d - b) * ch,
    px = new Uint32Array(wide * high);
  for (let y = 0; y < high; y++) {
    const at = ((b - q.y) * ch + y) * q.wide + (a - q.x) * cw;
    px.set(q.px.subarray(at, at + wide), y * wide);
  }
  return { ...q, x: a, y: b, w: c - a, h: d - b, wide, high, px, key: `${q.key} ${a - q.x} ${b - q.y} ${c - a} ${d - b}` };
}

/* Sixel: six rows of pixels at a time, one colour after the other. Clear stays clear */
export function sixel(px, wide, high) {
  /* a terminal has 256 colours for a picture: when there are more, those that are nearly the same become one */
  let numbers,
    mask = 0xffffffff;
  for (const m of [0xffffffff, 0xfffcfcfc, 0xfff8f8f8, 0xfff0f0f0, 0xffe0e0e0]) {
    mask = m;
    numbers = new Map();
    for (let i = 0; i < px.length && numbers.size <= 256; i++) {
      const v = (px[i] & m) >>> 0;
      if (px[i] && !numbers.has(v)) numbers.set(v, numbers.size);
    }
    if (numbers.size <= 256) break;
  }
  let out = `\x1bP0;1;0q"1;1;${wide};${high}`;
  const part = v => Math.round((v & 255) / 2.55);
  for (const [v, n] of numbers) out += `#${n};2;${part(v)};${part(v >>> 8)};${part(v >>> 16)}`;
  for (let y = 0; y < high; y += 6) {
    const rows = new Map();
    for (let j = 0; j < 6 && y + j < high; j++)
      for (let x = 0; x < wide; x++) {
        const v = px[(y + j) * wide + x];
        if (!v) continue;
        const n = numbers.get((v & mask) >>> 0);
        if (!rows.has(n)) rows.set(n, new Uint8Array(wide));
        rows.get(n)[x] |= 1 << j;
      }
    let first = true;
    for (const [n, bits] of rows) {
      out += `${first ? '' : '$'}#${n}`;
      first = false;
      let end = wide;
      while (end && !bits[end - 1]) end--;
      for (let x = 0; x < end;) {
        let many = 1;
        while (x + many < end && bits[x + many] === bits[x]) many++;
        const c = String.fromCharCode(63 + bits[x]);
        out += many > 3 ? `!${many}${c}` : c.repeat(many);
        x += many;
      }
    }
    if (y + 6 < high) out += '-';
  }
  return `${out}\x1b\\`;
}
const kitty = (px, wide, high, id) => {
  const data = deflateSync(new Uint8Array(px.buffer, px.byteOffset, px.byteLength), { level: 1 }).toString('base64');
  let out = '';
  for (let i = 0; i < data.length; i += 4096)
    out += `\x1b_G${i ? '' : `a=t,f=32,o=z,t=d,s=${wide},v=${high},i=${id},`}q=2,m=${+(i + 4096 < data.length)};${data.slice(i, i + 4096)}\x1b\\`;
  return out;
};

/* These have Kitty's graphics for sure. Others are asked with a picture like ours, and a terminal that has Sixel too is given that */
const KITTY = () => !!(process.env.KITTY_WINDOW_ID || process.env.GHOSTTY_RESOURCES_DIR || /kitty|ghostty/i.test(`${process.env.TERM} ${process.env.TERM_PROGRAM}`)), // prettier-ignore
  INSIDE = () => !!(process.env.TMUX || process.env.STY),
  /* and these two would print the question */
  SIMPLE = () => process.env.TERM_PROGRAM === 'Apple_Terminal' || process.env.TERM === 'linux';

export function createPictures({ tui }) {
  const terminal = tui.terminal,
    write = terminal.write.bind(terminal),
    made = new Map(), // key: as Sixel, or the number Kitty has it under
    from = 1 + Math.floor(Math.random() * 0x7fff) * 0x10000; // another window's pictures have others
  let size = null,
    way = null, // 'kitty' or 'sixel'
    says = false, // that it could show the picture it was asked about
    known = false, // what it is, without asking
    asked = '',
    count = 0,
    now = [], // what is on the screen
    on = false;

  const picture = q => {
    let it = made.get(q.key),
      out = '';
    if (it === undefined) {
      if (way === 'kitty') {
        it = from + (count++ % 0x10000);
        out = kitty(q.px, q.wide, q.high, it);
      } else it = sixel(q.px, q.wide, q.high);
    } else made.delete(q.key);
    made.set(q.key, it);
    return way === 'kitty' ? `${out}${go(q)}\x1b_Ga=p,i=${it},p=${q.n},z=1,C=1,q=2\x1b\\` : go(q) + it;
  };
  /* room for new ones. Kitty throws out every picture that isn't on the screen when it is told to forget one, so they all go at
     once, and before a new one is sent */
  const room = () => {
    if (made.size <= KEPT) return '';
    const there = new Set(now.map(q => q.key));
    let out = '';
    for (const [key, i] of made) {
      if (there.has(key)) continue;
      made.delete(key);
      if (way === 'kitty') out += forget(i);
    }
    return out;
  };
  const gone = q => (way === 'kitty' && made.has(q.key) ? `\x1b_Ga=d,d=i,i=${made.get(q.key)},p=${q.n},q=2\x1b\\` : '');
  /* Pi writes the rows that changed, each from its start, and the panel may have others in the same go. So after those rows come
     the pictures as they are to be now, before any of it is seen */
  const after = data => {
    if (!on || typeof data !== 'string' || !data.endsWith(END) || !/\x1b\[\d+;1H/.test(data)) return data;
    const all = data.includes('\x1b[2J') || data.includes('\x1b_Ga=d');
    if (all) made.clear(); // a cleared screen takes the pictures along
    const rows = new Set([...data.matchAll(/\x1b\[(\d+);1H\x1b\[2K/g)].map(m => m[1] - 1)),
      out = change(it.latest?.() || now, rows, all);
    return out ? `${data.slice(0, -END.length)}\x1b7${out}\x1b8${END}` : data;
  };
  /* what to write so that these are to be seen. rows: those Pi has just written; all: every one of them is gone */
  const change = (l, rows = new Set(), all = false) => {
    const { columns, rows: high } = terminal;
    /* Windows Terminal scrolls everything up a row when a Sixel touches the last one, so that one stays free of them */
    l = l.map(q => crop(q, 0, 0, columns, way === 'kitty' ? high : high - 1)).filter(Boolean);
    const id = q => `${q.x} ${q.y} ${q.key}`,
      was = new Map(now.map(q => [id(q), q])),
      next = new Set(l.map(id)),
      left = now.filter(q => !next.has(id(q))),
      again = new Set(all ? l : [...touched(rows, l), ...l.filter(q => !was.has(id(q)))]);
    if (!left.length && !again.size) return '';
    /* the number a picture has on the screen */
    const taken = new Set();
    for (const q of l) {
      q.n = was.get(id(q))?.n;
      if (q.n) taken.add(q.n);
    }
    let n = 1;
    for (const q of l) {
      if (q.n) continue;
      while (taken.has(n)) n++;
      taken.add((q.n = n));
    }
    let out = room();
    now = l;
    if (way === 'kitty') out += left.map(gone).join('');
    else {
      const lines = new Set();
      /* a cleared screen has none of them left, and a row that a lower window no longer has would land on its last one */
      if (!all) for (const q of left) for (let y = q.y; y < Math.min(q.y + q.h, high); y++) if (!rows.has(y)) lines.add(y);
      for (const y of lines) out += `${row(y)}\x1b[2K${tui.previousScreen[y] ?? ''}`;
      /* those that lost a part to that come again */
      for (const q of touched(lines, l)) again.add(q);
    }
    return (
      out +
      l
        .filter(q => again.has(q))
        .map(picture)
        .join('')
    );
  };
  const touched = (rows, l) => l.filter(q => Array.from({ length: q.h }, (_, i) => q.y + i).some(y => rows.has(y)));
  terminal.write = data => {
    write(after(data));
    if (typeof data === 'string' && data.endsWith(END) && (data.match(/\x1b\[2K/g) || []).length > MANY) it.scrolled?.();
  };

  const it = {
    get ready() {
      return !!(size && way) && tui.mode !== 'regular' && Array.isArray(tui.previousScreen);
    },
    /* whether it is known only by what it answered */
    get told() {
      return it.ready && way === 'kitty' && !known;
    },
    cell: () => size || [8, 16],
    /* asked again when the window changed, for then the letters may have */
    ask() {
      const key = `${terminal.columns} ${terminal.rows}`;
      if (key === asked || INSIDE()) return;
      asked = key;
      write(SIMPLE() ? ASK : TRY + ASK);
    },
    hear(data) {
      const s = /^\x1b\[6;(\d+);(\d+)t$/.exec(data),
        can = /^\x1b\[\?([\d;]+)c$/.exec(data),
        kitty = new RegExp(`^\\x1b_G(?:[^;]*,)?i=${MINE}(?:,[^;]*)?;(.*)\\x1b\\\\$`).exec(data);
      if (s && +s[1] > 3 && +s[2] > 3) size = [+s[2], +s[1]];
      if (kitty) says = kitty[1] === 'OK';
      if (can) known = KITTY();
      if (can) way = known ? 'kitty' : can[1].split(';').includes('4') ? 'sixel' : null;
      if (says) way ||= 'kitty'; // some answer this one last
      return !!(s || can || kitty);
    },
    cut({ w, h, px, rows: [y0, y1] }, k, hide) {
      const [cw, ch] = it.cell(),
        out = [];
      const full = Uint8Array.from({ length: w }, (_, x) => {
        for (let y = y0; y < y1; y++) if (px[y * w + x]) return 1;
        return 0;
      });
      for (let a = 0; a < w; a++) {
        if (!full[a]) continue;
        let b = a;
        while (b < w && full[b]) b++;
        let top = y1,
          low = y0;
        for (let y = y0; y < y1; y++)
          for (let x = a; x < b; x++)
            if (px[y * w + x]) {
              top = Math.min(top, y);
              low = y + 1;
              break;
            }
        const x = Math.floor((a * k) / cw),
          y = Math.floor((top * k) / ch),
          q = { x, y, w: Math.ceil((b * k) / cw) - x, h: Math.ceil((low * k) / ch) - y };
        q.wide = q.w * cw;
        q.high = q.h * ch;
        q.px = new Uint32Array(q.wide * q.high);
        for (let j = 0; j < q.high; j++) {
          const v = Math.floor((y * ch + j + 0.5) / k);
          if (v < top || v >= low) continue;
          for (let i = 0; i < q.wide; i++) {
            const u = Math.floor((x * cw + i + 0.5) / k);
            if (u < a || u >= b || !px[v * w + u]) continue;
            if (hide?.(x + Math.floor(i / cw), y + Math.floor(j / ch))) continue;
            q.px[j * q.wide + i] = px[v * w + u] | 0xff000000;
          }
        }
        q.key = sign(q.px, q.wide, q.high);
        out.push(q);
        a = b;
      }
      return out;
    },
    /* a painted picture of w by h cells, in tiles, so only those that changed are sent again */
    tiles(px, w, h, tile = w) {
      const [cw, ch] = it.cell(),
        high = h * ch,
        out = [];
      for (let x = 0; x < w; x += tile) {
        const n = Math.min(tile, w - x),
          wide = n * cw,
          part = new Uint32Array(wide * high);
        for (let y = 0; y < high; y++) part.set(px.subarray((y * w + x) * cw, (y * w + x) * cw + wide), y * wide);
        out.push({ x, y: 0, w: n, h, wide, high, px: part, key: sign(part, wide, high) });
      }
      return out;
    },
    show(grid, pieces, x, y) {
      for (const q of pieces) grid.drawImage?.({ ...q, x: q.x + x, y: q.y + y });
    },
    latest: null,
    scrolled: null,
    put(l) {
      const out = change(l);
      on = true;
      if (out && tui.mode !== 'regular') write(`${BEGIN}\x1b7${out}\x1b8${END}`);
      return !!out;
    },
    at: (x, y) =>
      now.some(q => {
        if (q.panel || x < q.x || y < q.y || x >= q.x + q.w || y >= q.y + q.h) return false;
        const [cw, ch] = [q.wide / q.w, q.high / q.h];
        for (let j = (y - q.y) * ch; j < (y - q.y + 1) * ch; j += 2)
          for (let i = (x - q.x) * cw; i < (x - q.x + 1) * cw; i += 2) if (q.px[j * q.wide + i]) return true;
        return false;
      }),
    stop() {
      it.put([]);
      if (way === 'kitty') write([...made.values()].map(forget).join(''));
      made.clear();
      on = false;
      delete terminal.write;
    },
  };
  return it;
}
