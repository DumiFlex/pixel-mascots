/* Fit: where the hat, the scarf, the stick and the food go, and where it stands. Each of them is lying there already: drag it.
   Below that its eyes. */
import { ART } from './workshop-ideas.mjs?v=137';
import { bounds } from './workshop-sheet.mjs?v=137';
import { titleOf } from './workshop-draw.js?v=137';
import { lookLab } from './look-lab.js?v=137';

const SPOTS = {
    head: ['Hats', ART['top-hat'], [7, 10], 1],
    neck: ['Scarves and ties', ART.bow, [5, 2], 0.7],
    hand: ['What it holds', ART.wand, [3, 10], 0.4],
    mouth: ['Food', ART.carrot, [1, 8], 0.9],
  },
  /* the middle of the topmost rows, as player/custom.js finds it */
  crown = p => {
    const b = bounds(p);
    if (!b) return [0, 0];
    let [n, sum] = [0, 0];
    for (let y = b[1]; y < Math.min(p.h, b[1] + 5); y++)
      for (let x = 0; x < p.w; x++) if (p.data[(y * p.w + x) * 4 + 3]) (n++, (sum += x));
    return [sum / n, b[1]];
  };

export function fit({ make, press, show, text, state, change, own }) {
  let name = 'idle',
    at = 0,
    held = 'head';
  const work = () => state().work,
    raw = () => work().raw,
    first = () => name === 'idle' && at === 0,
    stage = make('div', { className: 'fitting' }),
    strip = make('ol', { className: 'film small' }),
    pick = make('select', { ariaLabel: 'Animation' }),
    says = make('p', { className: 'hint', role: 'status' }),
    each = make('div', { className: 'do tight' }),
    looking = lookLab({ make, text, change: fn => change(fn), own }),
    eyes = make('div', { className: 'labs' }),
    el = make(
      'div',
      { className: 'fit' },
      make('p', { className: 'lead' }, 'Drag the things to where they belong on your mascot. Whatever it wears or eats later goes there too, and moves along with it.'), // prettier-ignore
      make(
        'div',
        { className: 'two' },
        stage,
        make('div', {}, make('h3', { textContent: 'In which picture' }), make('div', { className: 'row' }, pick), strip, says, each),
      ),
      eyes,
    );
  pick.onchange = () => ((name = pick.value), (at = 0), fill());

  /* where things are when the file doesn't say */
  const given = () => {
    const p = work().picture('idle', 0),
      [l, t, r, b] = bounds(p) || [0, 0, p.w, p.h],
      f = raw().feet || [Math.round((l + r + 1) / 2), b + 1],
      side = raw().faces === 'left' ? -1 : 1,
      [w, h] = [r - l + 1, b - t + 1],
      [cx, cy] = crown(p);
    return { feet: f, head: [Math.round(cx), cy], neck: [f[0], Math.round(f[1] - h * 0.5)], hand: [Math.round(f[0] + side * (w * 0.5 + 3)), Math.round(f[1] - h * 0.36)], mouth: [Math.round(f[0] + side * w * 0.34), Math.round(f[1] - h * 0.55)], ...raw().points }; // prettier-ignore
  };
  const spot = (k, i = at) => {
    const all = given(),
      a = raw().animations[name][k];
    if (a === false) return null;
    if (a) return a[Math.min(i, a.length - 1)];
    const [x0, y0] = crown(work().picture('idle', 0)),
      [x, y] = crown(work().picture(name, i)),
      share = SPOTS[k][3];
    return [all[k][0] + Math.round((x - x0) * share), all[k][1] + Math.round((y - y0) * share)];
  };
  const put = (k, to) =>
    change(r => {
      if (k === 'feet') r.feet = to;
      else if (first() && !r.animations.idle[k]) r.points = { ...pickOf(given()), [k]: to };
      else if (k === 'mouth') return; // it has one place only
      else {
        const l = Array.from({ length: work().count(name) }, (_, i) => spot(k, i) || given()[k]);
        l[at] = to;
        r.animations[name][k] = l;
      }
    }, `spot-${k}-${name}-${at}`);
  const pickOf = ({ head, neck, hand, mouth }) => ({ head, neck, hand, mouth });

  function fill() {
    if (!work().names.includes(name)) [name, at] = ['idle', 0];
    pick.replaceChildren(...work().names.map(n => make('option', { value: n, textContent: titleOf(n, raw().animations[n]) })));
    pick.value = name;
    strip.replaceChildren(...work().all(name).map((q, i) => make('li', {}, press(show(q), () => ((at = i), fill()), { ariaPressed: String(i === at), ariaLabel: `Picture ${i + 1}` })))); // prettier-ignore
    const p = work().picture(name, at),
      b = bounds(p) || [0, 0, p.w - 1, p.h - 1],
      [l, t, r, d] = [Math.min(0, b[0] - 8), Math.min(0, b[1] - 12), Math.max(p.w, b[2] + 9), Math.max(p.h, b[3] + 5)],
      [w, h] = [r - l, d - t],
      pct = (x, y, a, c) => ({ left: `${((x - l) / w) * 100}%`, top: `${((y - t) / h) * 100}%`, width: `${(a / w) * 100}%`, height: `${(c / h) * 100}%` }); // prettier-ignore
    stage.style.aspectRatio = `${w} / ${h}`;
    const body = show(p);
    Object.assign(body.style, pct(0, 0, p.w, p.h));
    const drag = (e, el2, from, move, end) => {
      if (e.button) return;
      e.preventDefault();
      el2.setPointerCapture(e.pointerId);
      el2.focus({ preventScroll: true });
      const box = stage.getBoundingClientRect(),
        [sx, sy] = [e.clientX, e.clientY];
      let to = from;
      el2.onpointermove = m => move((to = [from[0] + Math.round(((m.clientX - sx) / box.width) * w), from[1] + Math.round(((m.clientY - sy) / box.height) * h)])); // prettier-ignore
      el2.onpointerup = el2.onpointercancel = () => {
        el2.onpointermove = el2.onpointerup = el2.onpointercancel = null;
        if (String(to) !== String(from)) end(to);
      };
    };
    const keys = (b2, k, from) => {
      b2.onkeydown = e => {
        const by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
        if (!by) return;
        e.preventDefault();
        held = k;
        put(k, [from[0] + by[0], from[1] + by[1]]);
        fill();
      };
    };
    const items = Object.entries(SPOTS).flatMap(([k, [label, art, pin]]) => {
      const s = spot(k);
      if (!s || (k === 'mouth' && !first())) return [];
      const b2 = press(show(art), () => {}, { className: `spot ${k}`, title: label, ariaLabel: `${label}. Arrow keys move it` }),
        go = ([x, y]) => Object.assign(b2.style, pct(x - pin[0], y - pin[1], art.w, art.h));
      go(s);
      b2.dataset.spot = k;
      b2.onpointerdown = e => drag(e, b2, s, go, to => ((held = k), put(k, to), fill()));
      keys(b2, k, s);
      return [b2];
    });
    const feet = given().feet,
      ground = press('', () => {}, { className: 'ground', title: 'The ground', ariaLabel: 'Where it stands. Arrow keys move it' }),
      set = ([x, y]) => {
        ground.style.top = `${((y - t) / h) * 100}%`;
        ground.style.setProperty('--x', `${((x - l) / w) * 100}%`);
      };
    set(feet);
    ground.dataset.spot = 'feet';
    ground.onpointerdown = e => drag(e, ground, feet, set, to => ((held = 'feet'), put('feet', to), fill()));
    keys(ground, 'feet', feet);
    ground.hidden = !first();
    const had = stage.contains(document.activeElement);
    stage.replaceChildren(ground, body, ...items);
    if (had) stage.querySelector(`[data-spot='${held}']`)?.focus({ preventScroll: true });

    const a = raw().animations[name],
      own2 = ['head', 'neck', 'hand'].filter(k => a[k]);
    says.textContent = first()
      ? 'This is the picture everything is measured from. In all others the things move along by themselves.'
      : own2.length
        ? 'In this animation you have said yourself where something goes.'
        : 'They followed by themselves. Only drag one when it is wrong here.';
    each.replaceChildren(
      ...(first() ? [] : ['head', 'neck', 'hand'].map(k => press(a[k] === false ? `${SPOTS[k][0]}: show again` : `${SPOTS[k][0]}: not here`, () => (change(r => (a[k] === false ? delete r.animations[name][k] : (r.animations[name][k] = false))), fill()), { className: 'plain' }))), // prettier-ignore
      ...(own2.length ? [press('Let them follow by themselves', () => (change(r => own2.forEach(k => delete r.animations[name][k])), fill()), { className: 'plain' })] : []), // prettier-ignore
    );
  }
  return {
    el,
    open: async () => {
      fill();
      const now = await state().ready();
      if (now) eyes.replaceChildren(looking.build(now));
    },
  };
}
