/* The pictures for a list of animations. Drawing one takes far longer than showing it, and a screen full of them kept a phone
   so busy that it hardly scrolled. So they are drawn in a worker. Whoever asks gets a picture as soon as there is one, and
   when that takes a while the animation leaves out a few in between. */
const MOST = 40e6, // bytes, the ones nobody asked for longest go first
  kept = new Map(),
  waiting = new Map();
let bytes = 0,
  n = 0,
  worker = null,
  here = null; // the same on the page itself, when there is no worker

function alone() {
  worker?.terminate();
  worker = null;
  here ||= import('./film-draw.mjs?v=137');
  for (const [k, { of, done }] of waiting) {
    waiting.delete(k);
    onPage(of).then(done);
  }
}
const onPage = of => here.then(({ drawn }) => drawn(of)).catch(() => null);
function ask(of) {
  if (!worker && !here)
    try {
      worker = new Worker(new URL('./film-worker.mjs?v=137', import.meta.url), { type: 'module' });
      let ready = false;
      worker.onmessage = ({ data }) => {
        ready ||= !!data.ready;
        waiting.get(data.n)?.done(data.answer);
        waiting.delete(data.n);
      };
      /* an old browser, or the file didn't come */
      worker.onerror = () => ready || alone();
    } catch {
      alone();
    }
  if (here) return onPage(of);
  return new Promise(done => {
    waiting.set(++n, { of, done });
    worker.postMessage({ n, of });
  });
}

/* of: { id, k, f, wear, colour }. Gives { x, y, canvas }, canvas is null when nothing is there; or null when it didn't work */
export async function picture(of) {
  const key = [of.id, of.k, of.f, of.wear, of.colour].join(' ');
  let p = kept.get(key);
  if (p) {
    kept.delete(key);
    kept.set(key, p);
    return p;
  }
  const a = await ask(of);
  if (!a) return null;
  p = { x: a.x, y: a.y, canvas: null, bytes: 200 };
  if (a.w) {
    p.canvas = Object.assign(document.createElement('canvas'), { width: a.w, height: a.h });
    p.canvas.getContext('2d').putImageData(new ImageData(a.dots, a.w, a.h), 0, 0);
    p.bytes += a.w * a.h * 4;
  }
  bytes += p.bytes - (kept.get(key)?.bytes || 0);
  kept.set(key, p);
  for (const [old, q] of kept) {
    if (bytes <= MOST) break;
    kept.delete(old);
    bytes -= q.bytes;
  }
  return p;
}
/* of: { id, k, wear }. The room it takes all in all: [x0, y0, x1, y1] */
export const roomOf = of => ask({ ...of, room: true });
