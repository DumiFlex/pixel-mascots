/* Somebody took a picture and asks whether you want it: the picture comes up over its head, with three buttons. It never takes the
   keyboard, and when you do nothing it goes by itself. The picture then waits in the book for a week.
   Where they stay by themselves nobody asks: a small photo comes up and goes into the book, and a click on it opens it there. */
const LONG = 20000, // ms until it goes
  SHORT = 6000, // and until one goes that stays by itself
  INTO = 1500, // of which its photo needs so long to go into the book
  GAP = 8; // px that stay free at the edge of the screen

/* root: where it goes, as large as the layer   desk: desk.js   closed(): nothing else is open
   asks(): may it come up at all   keeps(): do they stay by themselves */
export function createAsked({
  root,
  desk,
  store,
  album,
  closed,
  t = k => k,
  asks = () => true,
  keeps = () => false,
  clock = () => performance.now(),
}) {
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
      s0 = desk.screens()[0]?.work,
      /* whoever took it may just have gone in somewhere: then it comes where the others are */
      q =
        p ||
        (!now.at && (store.world?.pets.find(q => now.m.who.includes(q.id) && !q.gone) || store.world?.pets.find(q => !q.gone))),
      at = q ? { x: q.x, y: q.y, top: q.y - q.high } : now.at || (s0 && { x: (s0.x0 + s0.x1) / 2, y: s0.y1, top: s0.y1 }),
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
    if (now.left < INTO && now.slip) now.card.classList.add('pxm-in');
    if (now.left <= 0 && !now.slip) missed++;
    if (now.left <= 0 || !closed() || !seat()) return hide();
    requestAnimationFrame(step);
  };
  return {
    get busy() {
      return pending || !!now;
    },
    get missed() {
      return keeps() ? 0 : missed; // nobody has asked
    },
    hide,
    /* x: { by, shots, on, last, who, first, quiet } from photographer.js, or asked: you wanted it yourself. who(): where it stands,
       when it is none of them.
       quiet: it only goes into the book. Gives the picture, or null when there was nothing to see */
    async show(x) {
      if (!x.quiet) pending = true;
      let m = null;
      try {
        m = await album.shoot(x);
        if (!m || x.quiet) return m;
        if (m.auto) {
          if (!closed()) return m; // the number on the book says it
          hide();
          const card = await album.slip(m, Math.max(1, Math.round(store.world.unit)), () => {
            hide();
            album.answer(m.id, 'open');
          });
          root.append(card);
          now = { m, by: x.by, who: x.who, card, slip: true, left: SHORT, last: clock() };
          step();
          return m;
        }
        if (!x.asked && !asks()) return m;
        /* with the panel open there is no room for it: it comes when that is closed, if you don't take too long */
        for (const from = clock(); !closed() && clock() - from < LONG * 3;) await new Promise(r => setTimeout(r, 250));
        if (!closed() || (!x.asked && !asks())) return m;
        hide();
        const send = async (what, card) => {
          const r = card.getBoundingClientRect(),
            ok = await album.out(m.id, what, r.left + r.width / 2, r.top + r.height / 2).catch(e => (console.error(e), false)),
            p = store.pet(x.by),
            word = !ok ? (what === 'copy' ? 'copiedNot' : 'shareNot') : what === 'copy' ? 'shot_copied' : '';
          if (what === 'copy' || !ok) hide();
          if (word) p?.say(t(word));
        };
        const card = await album.card(
          m,
          x.by,
          Math.max(1, Math.round(store.world.unit)),
          what => {
            missed = 0;
            if (['copy', 'send'].includes(what)) return send(what, card);
            hide();
            return album.answer(m.id, what);
          },
          x.asked,
        );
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
