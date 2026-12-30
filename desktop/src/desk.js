/* The desktop as the player sees it: an element for every edge somebody can stand on or hang from, moved along with the
   real windows. Positions come from the main process, in pixels of the layer. What we put on the desktop ourselves, the picture
   frame and the panel, says where it is by itself: see `stand`. */
const ON = 600, // px a second: less than this isn't the rest of a quick move
  TOP = 40; // so close to the top of a screen there is no room for anybody, as in main/places.js
export function createDesk({ layer, marks, over = [] }) {
  const lines = new Map(), // key: { el, kind, ...edge }
    byEl = new WeakMap(),
    ours = new Set(); // the keys of our own things
  let desk = null,
    since = 0, // ms between the last two looks at the windows
    panel = null; // where the panel is: nobody stands behind it
  /* gap: ms since the look before, when that was no look at the windows */
  const line = (key, kind, e, gap = since) => {
    let l = lines.get(key);
    if (!l) {
      l = { key, kind, el: marks.appendChild(document.createElement('i')), vx: 0, vy: 0, at: 0, born: performance.now() };
      lines.set(key, l);
      byEl.set(l.el, l);
    }
    const t = performance.now(),
      dt = Math.max(8, t - l.at) / 1000;
    if (l.y !== undefined) {
      /* How fast it goes, over the last few looks: all of the window, the part you see changes when it slides behind
         another. One that got another size doesn't move */
      const [a, b] = e.all || [e.x0, e.x1],
        [c, d] = l.all || [l.x0, l.x1],
        fresh = t - l.at < 200,
        same = Math.abs(b - a - (d - c)) < 2,
        /* it stood still until the look before this one, so it is at least this fast. A window that only jumps somewhere else
           doesn't go on, and that is no speed: it counts from the second look on */
        s = fresh ? dt : Math.max(8, Math.min(200, gap || 200)) / 1000,
        vx = same ? (a - c) / s : 0,
        vy = (e.y - l.y) / s;
      if (fresh) {
        const [x, y] = !l.began ? [l.vx, l.vy] : Math.hypot(vx, vy) > ON ? l.began : [0, 0];
        l.vx = (x + vx) / 2;
        l.vy = (y + vy) / 2;
        l.began = null;
      } else {
        l.vx = l.vy = 0;
        l.began = [vx, vy];
      }
      l.moved = a !== c || e.y !== l.y;
    }
    Object.assign(l, e, { at: t });
    Object.assign(l.el.style, { left: `${e.x0}px`, top: `${e.y}px`, width: `${e.x1 - e.x0}px` });
    return key;
  };
  const of = kind => [...lines.values()].filter(l => l.kind === kind).map(l => l.el);
  /* all of it, with the part something lies in front of */
  const whole = e => {
    const l = byEl.get(e),
      { left } = layer.getBoundingClientRect();
    return { x0: l.all[0] + left, x1: l.all[1] + left };
  };
  return {
    get now() {
      return desk;
    },
    /* something has a screen to itself, whether they are in front of it or not: then nothing is heard, and nobody asks for anything */
    get quiet() {
      return !!desk?.full || !!desk?.over?.length;
    },
    /* is this point on a screen with a program in full screen behind them? There they are only to be looked at */
    over: (x, y) =>
      !!desk?.over?.length && desk.screens.some(s => desk.over.includes(s.id) && x >= s.x0 && x < s.x1 && y >= s.y0 && y < s.y1),
    /* gives the edges that moved, and the windows that weren't there before */
    take(d) {
      const first = !desk,
        wins = new Set((desk?.edges || []).map(e => e.win));
      desk = d;
      since = d.since;
      const [x, y] = d.at || [0, 0];
      for (const e of [layer, marks, ...over])
        Object.assign(e.style, { left: `${-x}px`, top: `${-y}px`, width: `${d.w}px`, height: `${d.h}px` });
      const keys = new Set([
        ...d.floors.flatMap(f => {
          f = { ...f, all: [f.x0, f.x1] };
          if (!panel || panel.y1 < f.y - 40 || panel.y0 > f.y || panel.x1 < f.x0 || panel.x0 > f.x1)
            return [line(f.key, 'floor', f)];
          const parts = [
            { ...f, x1: Math.min(f.x1, panel.x0) },
            { ...f, x0: Math.max(f.x0, panel.x1) },
          ];
          const l = parts.map((p, n) => p.x1 - p.x0 > 120 && line(`${f.key}${n ? 'b' : ''}`, 'floor', p)).filter(Boolean);
          return l.length ? l : [line(f.key, 'floor', f)];
        }),
        ...d.ceilings.map(f => line(f.key, 'ceiling', f)),
        ...d.edges.map(e => line(e.key, 'windows', e)),
        ...ours,
      ]);
      for (const [k, l] of lines)
        if (!keys.has(k)) {
          l.el.remove();
          lines.delete(k);
        }
      return {
        moved: [...lines.values()].filter(l => l.kind === 'windows' && l.moved),
        fresh: first ? [] : d.edges.filter(e => !wins.has(e.win)),
      };
    },
    /* the floor ends at the panel while it is open */
    aside(rect) {
      panel = rect;
      if (desk) this.take(desk);
    },
    /* Something of ours they can stand on: { x0, x1, y } of its upper edge, or nothing when it isn't there any more. Gives the
       edge, to see whether it moved */
    stand(key, e) {
      const s = e && this.screenAt((e.x0 + e.x1) / 2, e.y);
      if (s && e.y - s.y0 >= TOP) {
        const l = lines.get(key);
        if (l && l.x0 === e.x0 && l.x1 === e.x1 && l.y === e.y) return Object.assign(l, { moved: false });
        ours.add(key);
        line(key, 'things', { ...e, all: [e.x0, e.x1] }, 16);
        return lines.get(key);
      }
      ours.delete(key);
      lines.get(key)?.el.remove();
      lines.delete(key);
      return null;
    },
    screens: () => desk?.screens || [],
    /* the screen this point is on, or the nearest */
    screenAt(x, y) {
      const off = s => Math.hypot(Math.max(s.x0 - x, x - s.x1, 0), Math.max(s.y0 - y, y - s.y1, 0));
      return this.screens().reduce((a, s) => (!a || off(s) < off(a) ? s : a), null);
    },
    /* what this mascot stands on, when that is a window or something of ours: it can move */
    under(pet) {
      const l = byEl.get(pet.world.surface(pet.on)?.el);
      return ['windows', 'things'].includes(l?.kind) ? l : null;
    },
    lineOf: el => byEl.get(el),
    places: [
      { id: 'floor', elements: () => of('floor'), of: whole, shut: e => byEl.get(e)?.shut },
      {
        id: 'windows',
        apart: true,
        elements: () => of('windows'),
        of: whole,
      },
      { id: 'things', apart: true, elements: () => of('things') },
      { id: 'ceiling', hang: true, elements: () => of('ceiling') },
    ],
  };
}
