/* How long ago you last did something, from a desktop that runs on Wayland itself. KDE answers the older question over D-Bus
   (bus.js) with 0 every time. This speaks a few words of Wayland and asks for one thing: tell me when nothing was done for a
   second, and when something is done again. What was done, it never says. */
import net from 'node:net';
import path from 'node:path';

const NOTIFIER = 'ext_idle_notifier_v1',
  REGISTRY = 2,
  SEAT = 3,
  IDLE = 4,
  NOTE = 5,
  AFTER = 1000;

/* a message: whose it is, which of its words, and what goes with it. Numbers and text, that is all we need */
export function pack(id, word, ...what) {
  const parts = what.map(v => {
    if (typeof v === 'number') return Buffer.from(Uint32Array.of(v).buffer);
    const text = Buffer.from(`${v}\0`),
      b = Buffer.alloc(4 + Math.ceil(text.length / 4) * 4);
    b.writeUInt32LE(text.length);
    text.copy(b, 4);
    return b;
  });
  const size = parts.reduce((n, b) => n + b.length, 8);
  return Buffer.concat([Buffer.from(Uint32Array.of(id, ((size << 16) | word) >>> 0).buffer), ...parts]);
}
/* every whole message in there, and what is left over */
export function unpack(b) {
  const out = [];
  while (b.length >= 8) {
    const size = b.readUInt16LE(6);
    if (size < 8) throw new Error('that is no Wayland');
    if (b.length < size) break;
    out.push({ id: b.readUInt32LE(0), word: b.readUInt16LE(4), body: b.subarray(8, size) });
    b = b.subarray(size);
  }
  return [out, b];
}

const where = () => {
  const name = process.env.WAYLAND_DISPLAY || 'wayland-0';
  return path.isAbsolute(name) ? name : path.join(process.env.XDG_RUNTIME_DIR || '', name);
};

/* a function that says the seconds, or null where the desktop can't tell */
export function idler(at = where()) {
  let since = 0, // when it began to be quiet, 0 while something is being done
    known = false;
  const join = () =>
    new Promise(ok => {
      const s = net.connect(at);
      let rest = Buffer.alloc(0),
        seat = null,
        idle = null;
      const on = {
        /* what there is: its number, its name, its version */
        [REGISTRY]: (word, b) => {
          if (word !== 0) return;
          const n = b.readUInt32LE(4),
            name = b.toString('utf8', 8, 8 + n - 1);
          if (name === 'wl_seat') seat ??= b.readUInt32LE(0);
          /* the first version goes quiet while a film plays, as if you were at it all the time */
          if (name === NOTIFIER && b.readUInt32LE(8 + Math.ceil(n / 4) * 4) >= 2) idle = b.readUInt32LE(0);
          if (seat === null || idle === null || known) return;
          known = true;
          s.write(
            Buffer.concat([
              pack(REGISTRY, 0, seat, 'wl_seat', 1, SEAT),
              pack(REGISTRY, 0, idle, NOTIFIER, 2, IDLE),
              pack(IDLE, 2, NOTE, AFTER, SEAT),
            ]),
          );
          ok(true);
        },
        [NOTE]: word => {
          since = word === 0 ? Date.now() - AFTER : 0;
        },
        1: word => word === 0 && s.destroy(), // something we said was wrong
      };
      s.on('connect', () => s.write(pack(1, 1, REGISTRY)));
      s.on('data', b => {
        try {
          const [l, left] = unpack(Buffer.concat([rest, b]));
          rest = left;
          for (const m of l) on[m.id]?.(m.word, m.body);
        } catch {
          s.destroy();
        }
      });
      s.on('error', () => {});
      s.on('close', () => {
        ok(false);
        if (known) setTimeout(() => ((known = false), join()), 3000).unref(); // the desktop began anew
      });
      setTimeout(() => (known ? 0 : s.destroy()), 3000).unref();
    });
  return join().then(ok => (ok ? () => (since ? (Date.now() - since) / 1000 : 0) : null));
}
