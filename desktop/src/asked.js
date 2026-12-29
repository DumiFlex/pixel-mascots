/* Somebody took a picture and asks whether you want it: the picture comes up over its head, with three buttons. It never takes the
   keyboard, and when you do nothing it goes by itself. The picture then waits in the book for a week. */
const LONG = 20000, // ms until it goes
  GAP = 8; // px that stay free at the edge of the screen

/* root: where it goes, as large as the layer   desk: desk.js   closed(): nothing else is open
   asks(): may it come up at all */
export function createAsked({ root, desk, store, album, closed, asks = () => true, clock = () => performance.now() }) {
  let now = null, // { m, by, card, left, last }
    pending = false,
    missed = 0; // how many in a row you didn't answer
  const hide = () => {
    if (!now) return;
    const { card } = now;
    now = null;
    card.classList.add('pxm-going');
    setTimeout(() => card.remove(), 160);
  };
  /* over whoever asks, but never beyond the screen */
  const seat = () => {
    const p = now.who?.() || store.world?.pets.find(q => q.id === now.by && !q.gone),
      { card } = now,
      at = p ? { x: p.x, y: p.y, top: p.y - p.high } : now.at,
      s = at && desk.screenAt(at.x, at.y);
    if (!s) return false;
    now.at = at;
    const w = card.offsetWidth,
      h = card.offsetHeight,
      x = Math.max(s.work.x0 + GAP, Math.min(s.work.x1 - w - GAP, at.x - w / 2)),
      /* nobody's head is behind it */
      tops = store.world.pets.filter(q => !q.gone && q.y > at.y - 40 && Math.abs(q.x - x - w / 2) < w / 2 + q.half),
      top = Math.min(at.top, ...tops.map(q => q.y - q.high)) - 14,
      y = Math.max(s.work.y0 + GAP, top - h);
    card.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
    card.style.setProperty('--at', `${Math.round(Math.max(20, Math.min(w - 20, at.x - x)))}px`);
    return true;
  };
  const step = () => {
    if (!now) return;
    const t = clock();
    if (!now.card.matches(':hover, :focus-within')) now.left -= t - now.last;
    now.last = t;
    if (now.left <= 0) missed++;
    if (now.left <= 0 || !closed() || !seat()) return hide();
    requestAnimationFrame(step);
  };
  return {
    get busy() {
      return pending || !!now;
    },
    get missed() {
      return missed;
    },
    hide,
    /* x: { by, shots, on, last, who, first, quiet } from photographer.js. who(): where it stands, when it is none of them.
       quiet: it only goes into the book. Gives the picture, or null when there was nothing to see */
    async show(x) {
      if (!x.quiet) pending = true;
      let m = null;
      try {
        m = await album.shoot(x);
        if (!m || x.quiet || !asks() || !closed()) return m;
        hide();
        const card = await album.card(m, x.by, Math.max(1, Math.round(store.world.unit)), what => {
          missed = 0;
          hide();
          album.answer(m.id, what);
        });
        root.append(card);
        now = { m, by: x.by, who: x.who, card, left: LONG, last: clock() };
        step();
      } catch (e) {
        console.error(e); // no picture this time
      } finally {
        if (!x.quiet) pending = false;
      }
      return m;
    },
  };
}
