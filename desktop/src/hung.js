/* A picture frame on the desktop with your moments in it, one after the other. Only when you switched it on. You put it where you want
   it, and a click opens the book. */
const EACH = 60000, // ms a picture stays
  FAR = 4; // px the pointer may move in a click

/* own(): the app's settings   put([x, y]): where you left it, the middle of its feet in pixels of the desktop */
export function createHung({ root, desk, store, album, own, put, open, t }) {
  let el = null,
    at = null,
    i = -1,
    shown = '',
    since = 0,
    grip = null;
  const place = () => {
    const d = desk.now;
    if (!el || !d?.at) return;
    const first = d.screens[0]?.work,
      [x, y] = at || own().frameAt || [first.x0 + 160, first.y1],
      s = desk.screenAt(x, y - 1)?.work;
    if (!s) return;
    const w = el.offsetWidth,
      h = el.offsetHeight,
      mid = Math.max(s.x0 + w / 2, Math.min(s.x1 - w / 2, x)),
      low = Math.max(s.y0 + h, Math.min(s.y1, y));
    el.style.transform = `translate(${Math.round(mid - w / 2)}px,${Math.round(low - h)}px)`;
    if (grip) at = [mid, low];
  };
  const make = () => {
    el = document.createElement('button');
    el.type = 'button';
    el.className = 'pxm-hung';
    el.title = t('frameTip');
    el.setAttribute('aria-label', t('book_open'));
    el.addEventListener('pointerdown', e => {
      if (e.button) return;
      el.setPointerCapture(e.pointerId);
      const r = el.getBoundingClientRect();
      grip = { x: e.clientX, y: e.clientY, dx: r.left + r.width / 2 - e.clientX, dy: r.bottom - e.clientY, moved: false };
    });
    el.addEventListener('pointermove', e => {
      if (!grip || !(e.buttons & 1)) return;
      grip.moved ||= Math.hypot(e.clientX - grip.x, e.clientY - grip.y) > FAR;
      if (!grip.moved) return;
      at = [e.clientX + grip.dx + desk.now.at[0], e.clientY + grip.dy + desk.now.at[1]];
      place();
    });
    const up = () => {
      if (grip?.moved) put(at.map(Math.round));
      setTimeout(() => (grip = null)); // after the click that comes with it
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('click', () => !grip?.moved && open());
    root.append(el);
  };
  async function step() {
    const l = own().frame ? album.kept : [];
    if (!own().frame || !desk.now?.at || desk.now.full) {
      el?.remove();
      el = null;
      shown = '';
      return;
    }
    if (!el) make();
    /* a new one comes first */
    const newest = l.at(-1)?.id;
    if (newest !== step.newest || (since && Date.now() - since > EACH && !grip)) {
      i = newest !== step.newest ? l.length - 1 : (i - 1 + l.length) % Math.max(1, l.length);
      step.newest = newest;
      since = Date.now();
    }
    const m = l[Math.min(i, l.length - 1)],
      key = m ? [m.id, m.back, m.pic, store.world?.unit].join() : `none ${store.world?.unit}`;
    if (key !== shown) {
      shown = key;
      const c = await album.inFrame(m, Math.max(1, Math.round(store.world?.unit || 2)));
      if (c && el) el.replaceChildren(c);
    }
    place();
  }
  return { step, place };
}
