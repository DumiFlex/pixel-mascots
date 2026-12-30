/* Where the panel is: you drag it by its picture, and it opens there from then on. Kept as a part of the room there is, 0 at the
   left and the top and 1 at the right and the bottom, so it is the same corner on another screen, too */
export const CORNER = [1, 1];
const near = 0.03; // so close to a side it is meant to be at it

export const placeIn = raw =>
  Array.isArray(raw) && raw.length === 2 && raw.every(n => Number.isFinite(n) && n >= 0 && n <= 1) ? raw : CORNER;
const LEFT = 12, // px that stay free beside it
  ABOVE = 68; // and above it, where the book looks out
/* corner: [x, y] of the panel in the room it is in, size: [width, height] of it, all: of the room */
export const placeOf = (corner, size, all) =>
  [LEFT, ABOVE].map((edge, i) => {
    const room = all[i] - edge - 12 - size[i],
      at = room > 0 ? (corner[i] - edge) / room : 1;
    return at < near ? 0 : at > 1 - near ? 1 : Math.round(at * 1000) / 1000;
  });
/* Whoever stands in its way runs out on the side it is closer to, unless there is no room to stand.   at: { x0, x1 } of the panel,
   s: { x0, x1 } of the screen, need: px somebody needs */
export function wayOut(x, at, s, need) {
  const left = at.x0 - s.x0 >= need,
    right = s.x1 - at.x1 >= need;
  return left && (!right || x < (at.x0 + at.x1) / 2) ? -1 : right ? 1 : 0;
}

/* root: what the panel is in, as large as the screen it is on.   to(x, y): the pointer is there, maybe on another screen.
   moves(): it is somewhere else.   end(place): you let go */
export function createMoving({ root, to, moves, end, slack = 5 }) {
  let go = null;
  const show = place => {
    root.style.setProperty('--at-x', place[0]);
    root.style.setProperty('--at-y', place[1]);
  };
  const stop = keep => {
    if (!go) return;
    const { on, now } = go;
    go = null;
    root.classList.remove('pxm-moves');
    if (on && keep) end(now);
  };
  root.addEventListener('pointerdown', e => {
    const stage = e.target.closest?.('.pxm-stage');
    /* the mascot in the middle is a button too, and may be what you take hold of. Its click stays a click */
    if (!stage || e.button || (e.target.closest('button, input, label') && !e.target.closest('.pxm-poke'))) return;
    const panel = stage.closest('.pxm-panel');
    if (!panel || panel.matches('.pxm-first')) return;
    const r = panel.getBoundingClientRect();
    go = { panel, id: e.pointerId, x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top };
  });
  addEventListener('pointermove', e => {
    if (!go || !e.isTrusted || e.pointerId !== go.id) return;
    if (!e.buttons) return stop(true);
    if (!go.on) {
      if (Math.hypot(e.clientX - go.x, e.clientY - go.y) < slack) return;
      go.on = true;
      go.panel.setPointerCapture(go.id);
      root.classList.add('pxm-moves');
    }
    /* another screen first, and then where on it */
    to(e.clientX, e.clientY);
    const { offsetWidth: w, offsetHeight: h } = go.panel,
      r = root.getBoundingClientRect();
    go.now = placeOf([e.clientX - go.dx - r.left, e.clientY - go.dy - r.top], [w, h], [r.width, r.height]);
    show(go.now);
    moves();
  });
  addEventListener('pointerup', e => {
    if (go?.on) {
      /* it was no click on the mascot */
      const no = x => (x.stopPropagation(), x.preventDefault());
      addEventListener('click', no, { capture: true, once: true });
      setTimeout(() => removeEventListener('click', no, true), 50);
    }
    if (go?.id === e.pointerId) stop(true);
  });
  addEventListener('pointercancel', () => stop(true));
  root.addEventListener('dblclick', e => {
    if (!e.target.closest('.pxm-stage') || e.target.closest('button, input, label')) return;
    show(CORNER);
    end(CORNER);
  });
  return { show, busy: () => !!go?.on };
}
