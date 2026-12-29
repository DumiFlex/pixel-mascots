/* dress.html: a hat, something for the neck or colours for the mascots that are there already. You draw it on one of them, the
   others get theirs from that (dress-work.mjs), and every size can be touched up. All of it is worn at once on the stage. */
import { createMascots, css, lined, lookAtClothes, open, packs, pixels, wornAs, written as pretty, zip } from '../dist/parts/all.mjs';
import { REPO, bytes as fetched, clothes as hanging } from './board-list.mjs?v=137';
import { FOR, IDEAS } from './dress-ideas.mjs?v=137';
import { FRAME, closest, drawn, empty, picture, read, troubles, written } from './dress-work.mjs?v=137';
import { outside } from './outside.js?v=137';
import { mix } from './pixels.mjs?v=137';
import { sameLevel, sounds } from './sounds.js?v=137';
import { portrait } from './wardrobe.js?v=137';
import { backOf, clearBack, enlarged, fewer, fit, trim } from './workshop-cut.mjs?v=137';
import { INKS, TOOLS, pad } from './workshop-pad.js?v=137';
import { blank, bounds, cut, hex, isEmpty, lay } from './workshop-sheet.mjs?v=137';

const $ = id => document.getElementById(id),
  make = (tag, props = {}, ...kids) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids);
    return e;
  },
  press = (label, onclick, props = {}) => {
    const b = make('button', { type: 'button', className: 'plain', ...props }, ...(label ? [label] : []));
    b.onclick = onclick;
    return b;
  },
  show = p => {
    const c = make('canvas', { width: p.w, height: p.h, ariaHidden: 'true' });
    c.getContext('2d').putImageData(new ImageData(p.data, p.w, p.h), 0, 0);
    return c;
  };
let quiet = 0;
const say = words => {
  $('said').textContent = words;
  clearTimeout(quiet);
  quiet = setTimeout(() => ($('said').textContent = ''), 7000);
};
document.head.append(make('style', { textContent: css }));

/* ---- the stage ---- */
const who = packs.map(p => p.id),
  stage = $('stage'),
  dpr = devicePixelRatio || 1,
  u = Math.round(2 * dpr) / dpr;
let size = '';
const scene = () => {
  const w = Math.ceil(stage.clientWidth / u),
    h = Math.ceil(stage.clientHeight / u);
  if (size === `${w} ${h}`) return;
  size = `${w} ${h}`;
  outside(w, h, w / 2, w * 0.2).onto($('scene'));
  Object.assign($('scene').style, { width: `${w * u}px`, height: `${h * u}px` });
};
new ResizeObserver(scene).observe(stage);
scene();
const mascots = createMascots({
  packs: [...packs],
  key: sameLevel('pixel-mascots-page-dress'),
  defaults: { pets: [], places: ['floor'], side: 'middle', wander: 'little', surprises: 'never', snacks: false, season: false, unlocked: true, things: 3 }, // prettier-ignore
  places: [{ id: 'floor', elements: () => [$('floor')] }],
  quakes: () => stage,
  t: () => '',
});
mascots.subscribe(() => mascots.world && (mascots.world.unit = u));
mascots.mount($('layer'));
mascots.world.unit = u;
sounds(stage, mascots);
const nameOf = id => mascots.pack(id)?.name || id;

/* ---- what is on the bench ---- */
const NOTHING = { id: 'my-clothes', name: 'My clothes', by: '', about: '', head: null, neck: null, tones: null, left: [] },
  WORDS = { head: 'On the head', neck: 'Round the neck', tones: 'Body colours' },
  slug = s => s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^[-0-9]+|-+$/g, '').slice(0, 24).replace(/-$/, ''); // prettier-ignore
let it = { ...NOTHING },
  key = '',
  past = [],
  future = [],
  word = '',
  on = 'head',
  me = FOR,
  worn = null, // { remove, kind, id }
  timer = 0;
/* everything that changes it goes through here. what: strokes of the same kind are undone in one go */
function change(next, what = '') {
  if (!what || what !== word) past = [...past.slice(-79), it];
  word = what;
  future = [];
  it = { ...it, ...next };
  touched();
}
const touched = () => {
  $('safe').textContent = 'Keeping…';
  marks();
  clearTimeout(timer);
  timer = setTimeout(wear, 160);
};
const step = (from, to) => {
  if (!from.length) return;
  to.push(it);
  it = from.pop();
  word = '';
  touched();
  fill();
};
$('back').onclick = () => step(past, future);
$('again').onclick = () => step(future, past);
addEventListener('keydown', e => {
  if (!(e.ctrlKey || e.metaKey) || e.altKey || e.target.matches?.('input[type=text], textarea')) return;
  const k = e.key.toLowerCase();
  if (k !== 'z' && k !== 'y') return;
  e.preventDefault();
  if (k === 'y' || e.shiftKey) step(future, past);
  else step(past, future);
});

/* everybody puts it on, as it is right now */
const file = () => written(it, who);
function wear() {
  clearTimeout(timer);
  timer = 0;
  const { clothes } = lookAtClothes(file());
  worn?.remove();
  worn = null;
  if (clothes) {
    worn = { ...wornAs(clothes), remove: mascots.dress(clothes).remove };
    for (const p of mascots.packs) {
      const has = p[worn.kind].some(x => x.id === worn.id);
      if (worn.kind === 'wear') mascots.wear(p.id, has ? worn.id : p.wear[0].id);
      else mascots.colour(p.id, has ? worn.id : p.colours[0].id);
    }
  }
  keep();
  everybody();
  mending();
  home.fill();
}
const lookOf = id => {
  const p = mascots.pack(id),
    has = worn && p[worn.kind].some(x => x.id === worn.id);
  return has && worn.kind === 'wear' ? portrait(p, worn.id) : portrait(p, p.wear[0].id, has ? worn.id : undefined);
};

/* ---- kept in this browser ---- */
const KEPT = 'pixel-mascots-dress';
let shelf = [];
try {
  shelf = JSON.parse(localStorage.getItem(KEPT)) || [];
} catch {
  /* nothing there, or nothing may be kept */
}
if (!Array.isArray(shelf)) shelf = [];
const hands = x => ({ own: { head: Object.keys(x.head?.own || {}), neck: Object.keys(x.neck?.own || {}) }, same: x.neck?.same });
function keep() {
  const some = drawn(it.head) || drawn(it.neck) || it.tones;
  if (some) {
    shelf = [{ key, file: file(), ...hands(it) }, ...shelf.filter(x => x.key !== key)].slice(0, 20);
    try {
      localStorage.setItem(KEPT, JSON.stringify(shelf));
      $('safe').textContent = 'Kept in this browser';
    } catch {
      $('safe').textContent = 'Not kept: save it before you go';
    }
  } else $('safe').textContent = '';
}
/* one from the shelf: what was only suggested is suggested again */
function back(x) {
  const { clothes } = lookAtClothes(x.file);
  if (!clothes) return null;
  const out = read(clothes, who);
  for (const k of ['head', 'neck'])
    if (out[k] && x.own?.[k]?.length) {
      const own = Object.fromEntries(Object.entries(out[k].own).filter(([id]) => x.own[k].includes(id)));
      if (Object.keys(own).length) out[k] = { own, ...(k === 'neck' && x.same !== undefined && { same: x.same }) };
    }
  return out;
}
function start(x, k = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`) {
  if (timer) wear();
  [it, key, past, future, word] = [x, k, [], [], ''];
  on = it.head || (!it.neck && !it.tones) ? 'head' : it.neck ? 'neck' : 'tones';
  if (it.left.includes(me)) me = who.find(id => !it.left.includes(id)) || me;
  const first = Object.keys(it[on]?.own || {});
  if (first.length && !first.includes(me)) me = first.find(id => who.includes(id)) || me;
  wear();
  fill();
}

/* ---- the drawing ---- */
const draws = () => on !== 'tones',
  part = () => it[on] || { own: {} };
/* the mascot without what is drawn, seen through it: its spot is where the one in the frame is */
const ghosts = new Map();
function ghost() {
  const id = `${me} ${on}`;
  if (ghosts.has(id)) return ghosts.get(id);
  const p = mascots.pack(me),
    test = rows => mascots.dress({ id: 'a-test', name: 'x', [on]: { colours: { a: '#fe01fe', b: '#01fefe' }, fits: { [me]: { rows, pin: [0, 0] } } } }),
    seen = rows => {
      const t = test(rows),
        px = p.draw(p.states.idle[0], 0, { ...p.dress('made-a-test:it', p.colours[0].id), shadow: false });
      t.remove();
      return px;
    },
    spots = seen(['ab']),
    at = spots.findIndex(c => c?.startsWith('#fe01fe')),
    next = spots.findIndex(c => c?.startsWith('#01fefe')),
    px = seen(['.']),
    { w, h, pin } = FRAME[on],
    out = { ...blank(w, h), alpha: 0.55 },
    [x0, y0] = [at % p.W, Math.floor(at / p.W)],
    /* one that is drawn the other way round looks to the right here, as everybody does */
    dir = next < at ? -1 : 1;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const [a, b] = [x0 + (x - pin[0]) * dir, y0 + y - pin[1]],
        c = a >= 0 && b >= 0 && a < p.W && b < p.H && px[b * p.W + a];
      if (c && !(c.length > 7)) out.data.set([1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)).concat(255), (y * w + x) * 4);
    }
  ghosts.set(id, out);
  return out;
}
const put = (pic, what) => {
  const p = part();
  change({ [on]: { ...p, own: { ...p.own, [me]: pic } } }, `${what}-${on}-${me}`);
};
const p = pad({ make, change: (pic, what) => put(pic, what), picked: c => hold(c), high: 560 }),
  inks = make('div', { className: 'inks' }),
  paint = make('input', { type: 'color', title: 'Another colour', ariaLabel: 'Another colour' }),
  hold = c => {
    paint.value = p.colour(c);
    for (const b of inks.children) b.ariaPressed = String(b.value === c);
    if (['eraser', 'pick', 'move'].includes(p.state.tool)) p.tool('pen');
  };
paint.oninput = () => hold(paint.value);
const icon = rows => {
  const q = blank(11, 9);
  rows.forEach((r, y) => [...r].forEach((k, x) => INKS[k] && q.data.set([1, 3, 5].map(i => parseInt(INKS[k].slice(i, i + 2), 16)).concat(255), (y * 11 + x) * 4))); // prettier-ignore
  return show(q);
};
const toolbar = make('div', { className: 'tools', role: 'toolbar', ariaLabel: 'Tools' }, ...Object.entries(TOOLS).map(([id, [words, k, art]]) => press(icon(art), () => p.tool(id), { className: '', value: id, title: `${words} (${k.toUpperCase()})`, ariaLabel: words }))), // prettier-ignore
  thick = make('div', { className: 'ways small', role: 'group', ariaLabel: 'How thick' }, ...[1, 2, 3].map(n => press(String(n), e => {
    p.state.size = n;
    for (const b of thick.children) b.ariaPressed = String(b === e.currentTarget);
  }, { className: '', ariaPressed: String(n === 1), ariaLabel: `${n} pixels thick` }))), // prettier-ignore
  both = press('Both sides alike', () => {
    p.state.mirror = !p.state.mirror;
    both.ariaPressed = String(p.state.mirror);
    canvas();
  }, { ariaPressed: 'false', title: 'What you draw on one side comes on the other as well' }), // prettier-ignore
  some = make(
    'div',
    { className: 'do tight', hidden: true },
    ...[['All of it', () => p.all()], ['Copy', () => p.grab()], ['Paste', () => p.paste()], ['Delete', () => p.erase()]].map(([w, fn]) => press(w, fn)), // prettier-ignore
  );
p.el.addEventListener('tool', () => {
  for (const b of toolbar.children) b.ariaPressed = String(b.value === p.state.tool);
  some.hidden = p.state.tool !== 'move';
});
const nudge = (x, y) => {
  p.drop();
  const q = picture(part(), on, me);
  if (!isEmpty(q)) put(lay(empty(on), q, x, y), 'nudge');
  canvas();
};
const title = make('h3'),
  hint = make('p', { className: 'hint' }),
  mend = make('div', { className: 'do tight' }),
  tell = make('p', { className: 'trouble', role: 'status', hidden: true }),
  canvas = () => p.show(picture(part(), on, me), { ghost: ghost() });
function palette() {
  const l = new Map();
  for (const q of Object.values(part().own)) for (let i = 0; i < q.data.length; i += 4) if (q.data[i + 3]) { const c = hex(q.data, i); l.set(c, (l.get(c) || 0) + 1); } // prettier-ignore
  const begin = ['#e2495b', '#a82c47', '#ffd45e', '#d99526', '#5b9dff', '#345fb4', '#6fbf5a', '#3f8449', '#ffffff', '#d5dbe6', '#8a5a35', '#4a4668'],
    all = [...new Set([...[...l].sort((a, b) => b[1] - a[1]).map(x => x[0]), ...begin])].slice(0, 40);
  inks.replaceChildren(
    ...all.map(c => {
      const b = press('', () => hold(c), { className: '', value: c, title: c, ariaLabel: `Colour ${c}`, ariaPressed: String(c === p.state.colour) }); // prettier-ignore
      b.style.background = c;
      return b;
    }),
  );
}
const without = q => {
  const out = { ...q, data: q.data.slice() },
    free = (x, y) => x < 0 || y < 0 || x >= q.w || y >= q.h || !q.data[(y * q.w + x) * 4 + 3];
  for (let y = 0; y < q.h; y++)
    for (let x = 0; x < q.w; x++) {
      const i = (y * q.w + x) * 4;
      if (q.data[i] * 0.3 + q.data[i + 1] * 0.59 + q.data[i + 2] * 0.11 < 50 && (free(x - 1, y) || free(x + 1, y) || free(x, y - 1) || free(x, y + 1))) out.data[i + 3] = 0; // prettier-ignore
    }
  return out;
};
const asList = q => {
  const t = trim(q);
  return { w: t.w, h: t.h, px: Array.from({ length: t.w * t.h }, (_, i) => (t.data[i * 4 + 3] ? hex(t.data, i * 4) : null)) };
};
/* what can be done about the size of the one on the pad */
function mending() {
  if (!draws()) return;
  const mine = !!part().own[me],
    left = it.left.includes(me),
    some = drawn(part()),
    from = closest(part(), me);
  title.textContent = `${WORDS[on]}, for ${nameOf(me)}`;
  hint.textContent = left
    ? `${nameOf(me)} doesn’t get this one.`
    : !some
      ? `Draw it here, on ${nameOf(me)}. The others get theirs from that at once, each in its size. Leave out the dark line round it: every mascot puts its own there.`
      : mine
        ? `This one is drawn by hand. ${Object.keys(part().own).length > 1 ? '' : 'All the others are made from it.'}`
        : `Made from what you drew for ${nameOf(from)}. Draw over it, and it stays as you leave it.`;
  mend.replaceChildren(
    ...(mine && Object.keys(part().own).length > 1 ? [press('Suggest it again', () => {
      const { [me]: _, ...own } = part().own;
      p.drop();
      change({ [on]: { ...part(), own } });
      canvas();
    }, { title: 'Throws away what you drew for this one, and makes it from the closest other' })] : []), // prettier-ignore
    press(left ? `${nameOf(me)} gets it after all` : `Not for ${nameOf(me)}`, () => {
      if (!left && it.left.length > who.length - 2) return say('Somebody has to wear it.');
      return change({ left: left ? it.left.filter(x => x !== me) : [...it.left, me] });
    }), // prettier-ignore
    ...(on === 'neck' && some ? [press('As large on everybody', () => {
      change({ neck: { ...part(), same: !same() } });
      canvas();
    }, { ariaPressed: String(same()), title: 'For something small, such as a medal' })] : []), // prettier-ignore
  );
  const doubled = Object.entries(part().own).some(([, q]) => bounds(q) && lined(asList(q)));
  tell.hidden = !doubled;
  if (doubled) tell.replaceChildren('It has a dark line round it, and the mascots draw one too, so it is there twice. ', press('Take mine away', () => change({ [on]: { ...part(), own: Object.fromEntries(Object.entries(part().own).map(([k, q]) => [k, without(q)])) } }) || canvas())); // prettier-ignore
  const wrong = troubles(it, who);
  if (wrong.length) {
    tell.hidden = false;
    tell.textContent = `Not yet: ${wrong[0].who ? `the one for ${nameOf(wrong[0].who)}` : 'it'} ${wrong[0].text}.`;
  }
  palette();
}
const same = () => {
  const b = Object.values(part().own).map(bounds).find(Boolean);
  return part().same ?? (!!b && b[2] - b[0] < 9);
};

/* a picture from somewhere else, as large as a hat for the one on the pad */
async function take(f) {
  let q;
  try {
    q = await pixels(new Uint8Array(await f.arrayBuffer()), f.type);
    q = { w: q.w, h: q.h, data: new Uint8ClampedArray(q.data) };
  } catch {
    return say('That picture can’t be opened.');
  }
  const c = backOf(q);
  q = trim(c ? clearBack(q, c) : q);
  const { w, h, pin } = FRAME[on],
    k = enlarged(q),
    most = Math.min((w - 2) / q.w, (on === 'head' ? 30 : 28) / q.h);
  if (isEmpty(q)) return say('There is nothing to see on that picture.');
  if (k > 1 && q.w / k <= w && q.h / k <= 30) q = fit(q, Math.round(q.h / k));
  else if (most < 1) q = fit(q, Math.max(1, Math.floor(q.h * most)));
  q = trim(fewer(q, 30));
  if (!draws()) turn('head');
  p.drop();
  put(lay(empty(on), q, Math.round(pin[0] + 0.5 - q.w / 2), on === 'head' ? Math.max(0, pin[1] + 2 - q.h) : Math.min(pin[1] - 1, h - q.h)), '');
  canvas();
  return say(`There it is, on ${nameOf(me)}. Move it with the arrows until it sits.`);
}
const pickFile = make('input', { type: 'file', accept: '.mascot,.zip,.json,.png,.webp', hidden: true, onchange: () => (files([...pickFile.files]), (pickFile.value = '')) }); // prettier-ignore

const ideas = make('div', { className: 'gaits' });
function begin() {
  const l = IDEAS.filter(x => x.on === on),
    offer = (pic, words, fn) => {
      const b = press(pic, fn, { className: 'gait' });
      b.append(make('small', { textContent: words }));
      return b;
    };
  ideas.replaceChildren(
    ...l.map(x => {
      const q = read({ id: 'x', name: 'x', [on]: { colours: x.colours, fits: { [FOR]: x } } }, who)[on].own[FOR];
      return offer(show(trim(q)), x.name, () => {
        p.drop();
        change({ [on]: { own: { [FOR]: q } } });
        me = FOR;
        fill();
      });
    }),
  );
}
const drawing = make(
  'div',
  { className: 'drawing' },
  make('details', { id: 'ideas', open: true }, make('summary', { textContent: 'Begin with one of these' }), ideas),
  make(
    'div',
    { className: 'bench' },
    make(
      'div',
      { className: 'tray' },
      toolbar,
      make('div', { className: 'row' }, make('span', { textContent: 'Thick' }), thick),
      both,
      inks,
      make('div', { className: 'row' }, paint, make('span', { className: 'hint', textContent: 'any colour' })),
      press('Use a picture', () => pickFile.click(), { title: 'A PNG or WebP. The background goes, and it is made as small as a hat' }),
    ),
    make(
      'div',
      { className: 'table' },
      title,
      hint,
      p.el,
      some,
      tell,
      make(
        'div',
        { className: 'do tight' },
        make('span', { className: 'nudge' }, ...[['←', -1, 0, 'left'], ['↑', 0, -1, 'up'], ['↓', 0, 1, 'down'], ['→', 1, 0, 'right']].map(([a, x, y, w]) => press(a, () => nudge(x, y), { ariaLabel: `Move it ${w}` }))), // prettier-ignore
        press('Mirror it', () => p.turn()),
        press('Empty it', () => {
          p.drop();
          change({ [on]: null });
          canvas();
        }, { title: 'Takes away the drawings for everybody' }), // prettier-ignore
      ),
      mend,
    ),
  ),
);

/* ---- colours of the body ---- */
const SETS = { Peach: ['#d9734f', '#ffab7d', '#ffd9b8'], Milkshake: ['#d9708f', '#f9a8bd', '#ffe0e6'], Mint: ['#2f8f77', '#6fd0b0', '#c8f5e2'], Night: ['#2b2a55', '#4a4c8c', '#8f95d6'], Lemon: ['#c99526', '#ffd95e', '#fff3b0'], Slate: ['#46505f', '#7c8a9c', '#c4cfda'] }, // prettier-ignore
  colouring = make('div', { className: 'mine' });
function tones() {
  const t = it.tones,
    set = l => {
      change({ tones: l }, 'tones');
      tones();
    };
  colouring.replaceChildren(
    make('h3', { textContent: WORDS.tones }),
    make('p', { className: 'hint', textContent: 'Three of them, from the shade to the light. Bellies, beaks and faces keep their own, and on Salty it is the lava that changes.' }), // prettier-ignore
    make(
      'div',
      { className: 'paints do' },
      ...Object.entries(SETS).map(([name, l]) => {
        const b = press('', () => set([...l]), { className: 'paint', title: name, ariaLabel: name, ariaPressed: String(String(l) === String(t)) }); // prettier-ignore
        b.style.background = `linear-gradient(90deg, ${l[0]} 33%, ${l[1]} 33% 67%, ${l[2]} 67%)`;
        return b;
      }),
    ),
    make(
      'div',
      { className: 'paints do' },
      ...['Shade', 'Body', 'Light'].map((n, i) =>
        make('label', {}, make('input', { type: 'color', value: (t || SETS.Peach)[i], onchange: e => set((t || SETS.Peach).map((c, j) => (j === i ? e.target.value : c))) }), n), // prettier-ignore
      ),
      press('Shade and light from the body', () => {
        const c = (it.tones || SETS.Peach)[1];
        set([mix(c, '#2a1840', 0.32), c, mix(c, '#fff6e0', 0.55)]);
      }), // prettier-ignore
      ...(t ? [press('Leave their own colours', () => (change({ tones: null }), tones()))] : []),
    ),
  );
}

/* ---- the three kinds ---- */
const kinds = make('div', { className: 'ways', role: 'group', ariaLabel: 'What it is' }, ...Object.entries(WORDS).map(([k, w]) => press(w, () => turn(k), { className: '', value: k }))); // prettier-ignore
function turn(k) {
  p.drop();
  on = k;
  fill();
}

/* ---- everybody ---- */
const all = make('div', { className: 'gaits all' });
function everybody() {
  const had = all.contains(document.activeElement) && document.activeElement.value;
  all.replaceChildren(
    ...who.map(id => {
      const left = it.left.includes(id),
        some = draws() && drawn(part()),
        words = left ? 'Not for this one' : !some ? '' : part().own[id] ? 'Drawn by hand' : 'Suggested',
        b = press(lookOf(id), () => pickOne(id), { className: `gait${left ? ' left' : ''}`, value: id, ariaPressed: String(id === me) });
      b.append(make('b', { textContent: nameOf(id) }), make('small', { textContent: words.replace('Not for this one', 'Doesn’t get it') }));
      return b;
    }),
  );
  if (had) all.querySelector(`[value='${had}']`)?.focus({ preventScroll: true });
}
function pickOne(id) {
  p.drop();
  me = id;
  if (!mascots.settings.pets.includes(id)) mascots.set({ pets: [id] });
  if (!draws()) return (everybody(), friends());
  fill();
  return p.view.scrollIntoView({ block: 'nearest' });
}

/* ---- its papers, and off it goes ---- */
const home = (() => {
  const el = make('div', { className: 'home' }),
    note = make('p', { className: 'hint', role: 'status' }),
    papers = make('div', { className: 'papers' }),
    bottom = make('div');
  const field = (label, about, k, most) => {
    const i = make('input', { type: 'text', maxLength: most, onchange: () => {
      const v = i.value.trim();
      if (k !== 'name') return change({ [k]: v });
      if (!v) return (i.value = it.name);
      return change({ name: v, ...(it.id === (slug(it.name) || 'my-clothes') || it.id === 'my-clothes' ? { id: slug(v) || 'my-clothes' } : {}) });
    } }); // prettier-ignore
    papers.append(make('label', { className: 'field' }, make('span', { textContent: label }), i, make('small', { textContent: about })));
    return () => document.activeElement !== i && (i.value = it[k]);
  };
  const fields = [
    field('Name', 'What it is called in the wardrobe.', 'name', 30),
    field('About it', 'One line, such as: Smells of maple syrup.', 'about', 120),
    field('Made by', 'You. It is on the ribbon, so everybody sees who made it.', 'by', 60),
  ];
  el.append(make('h3', { textContent: 'Its papers' }), papers, bottom);
  const bytes = () => zip([{ name: 'clothes.json', bytes: new TextEncoder().encode(`${pretty(file(), '', 110)}\n`) }]),
    save = name => {
      const a = make('a', { href: URL.createObjectURL(new Blob([bytes()], { type: 'application/zip' })), download: name });
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    };
  return {
    el,
    fill() {
      for (const f of fields) f();
      const bad = !lookAtClothes(file()).clothes || troubles(it, who).length > 0;
      bottom.replaceChildren(
        make(
          'div',
          { className: 'do' },
          press(`Save ${it.name}`, () => (save(`${it.id}.mascot`), say(`${it.id}.mascot is in your downloads.`)), { className: 'main', disabled: bad }), // prettier-ignore
          make('span', { className: 'hint', textContent: bad ? 'There is nothing to save yet: draw something first.' : 'One small file. Open it here again any time, or give it to a friend: nothing in it is ever run as a program.' }), // prettier-ignore
        ),
        make('h3', { textContent: 'How to wear it' }),
        make('ol', {}, ...['Open the mascots’ Settings, in DeepSeek Harness, in ComfyUI, or in the app for Windows and Linux.', 'Press Add a mascot or clothes, and choose the file. You see it on your mascots first.', 'It hangs in the wardrobe of everybody it is for. It costs no coins.'].map(textContent => make('li', { textContent }))), // prettier-ignore
        make('h3', { textContent: 'Put it on the pinboard' }),
        make('p', { className: 'hint' }, 'Show it to everybody on ', make('a', { href: 'board.html', textContent: 'the pinboard' }), '. For that it has to be your own drawing, without logos or characters of others. Others may then use and change it, as long as they say it is from you. You need an account at GitHub.'), // prettier-ignore
        ...(bad
          ? []
          : [
              make(
                'div',
                { className: 'do' },
                make('a', { className: 'main', target: '_blank', rel: 'noopener', href: `${REPO}/issues/new?template=clothes.yml&title=${encodeURIComponent(it.name)}`, textContent: 'Send it in', onclick: () => {
                  save(`${it.id}.zip`);
                  note.textContent = `${it.id}.zip is in your downloads. Drop it into the form that opened. It is on the board once it has been looked at.${it.by ? '' : ' It has no maker yet: write your name under Made by first, if you want it on the ribbon.'}`; // prettier-ignore
                } }), // prettier-ignore
                note,
              ),
            ]),
      );
    },
  };
})();

/* ---- what you made before ---- */
const before = make('div', { className: 'do tight' });
function others() {
  const l = shelf.filter(x => x.key !== key && x.file?.name);
  before.replaceChildren(
    press('Something new', () => start({ ...NOTHING, by: it.by })),
    press('Open a file', () => pickFile.click()),
    ...l.map(x => {
      const b = press(x.file.name, () => {
        const y = back(x);
        if (y) start(y, x.key);
        else say('That one can’t be read any more.');
      });
      b.title = 'Go on with this one';
      return b;
    }),
  );
}

/* ---- all of it ---- */
$('bench').append(before, kinds, drawing, colouring, make('h3', { textContent: 'On everybody' }), make('p', { className: 'hint', textContent: 'Press one to see or change the size.' }), all, home.el, pickFile); // prettier-ignore
const marks = () => {
  $('back').disabled = !past.length;
  $('again').disabled = !future.length;
  $('who-name').textContent = it.name;
};
function fill() {
  for (const b of kinds.children) b.ariaPressed = String(b.value === on);
  drawing.hidden = !draws();
  colouring.hidden = draws();
  marks();
  if (draws()) {
    drawing.firstElementChild.open = !drawn(part());
    begin();
    canvas();
    mending();
    p.again();
  } else tones();
  everybody();
  friends();
  others();
  home.fill();
}
const friends = () =>
  $('who').replaceChildren(
    ...mascots.packs.map(q => {
      const here = mascots.settings.pets;
      return press(portrait(q, q.wear[0].id), () => {
        mascots.set({ pets: here.includes(q.id) ? here.filter(x => x !== q.id) : [...here, q.id] });
        friends();
      }, { className: '', title: q.name, ariaLabel: q.name, ariaPressed: String(here.includes(q.id)) }); // prettier-ignore
    }),
  );
const play = s => {
  mascots.world.touched = performance.now();
  for (const x of mascots.world.pets)
    if (!x.gone)
      x.go(async () => {
        const id = s === 'walk' ? 'walk' : x.pick(s);
        if (s !== 'walk') return x.play(id, { cycles: x.pack.anims[id]?.once ? 1 : 2 });
        const [a, b] = x.range();
        return x.walk(x.x < (a + b) / 2 ? b : a);
      });
};
$('try').append(...[['Walk', 'walk'], ['Work', 'tool'], ['Happy', 'done'], ['Sad', 'failed'], ['Sleep', 'asleep']].map(([w, s]) => press(w, () => play(s)))); // prettier-ignore

/* ---- files ---- */
async function files(l) {
  if (!l.length) return null;
  if (l.length === 1 && /^image\//.test(l[0].type)) return take(l[0]);
  const r = await open(await Promise.all(l.slice(0, 5).map(async f => ({ name: f.name, bytes: new Uint8Array(await f.arrayBuffer()) }))), { taken: who, known: who }).catch(() => null); // prettier-ignore
  if (r?.clothes) return (start(read(r.clothes, who)), say(`${r.clothes.name} is on the bench.`));
  if (r?.pack) return say('That is a whole mascot. The workshop for those is under Make your own.');
  return say(`That can’t be opened: ${r?.problems.map(x => `${x.at} ${x.text}`.trim())[0] || 'there are no clothes in it'}`);
}
let over = 0;
const carried = e => [...(e.dataTransfer?.types || [])].includes('Files');
for (const [k, n] of [['dragenter', 1], ['dragleave', -1]]) addEventListener(k, e => {
  if (!carried(e)) return;
  over = Math.max(0, over + n);
  $('drop').hidden = !over;
}); // prettier-ignore
addEventListener('dragover', e => carried(e) && e.preventDefault());
addEventListener('drop', e => {
  if (!carried(e)) return;
  e.preventDefault();
  over = 0;
  $('drop').hidden = true;
  files([...e.dataTransfer.files]);
});
addEventListener('paste', e => {
  const l = [...(e.clipboardData?.files || [])];
  if (!l.length || e.target.matches?.('input, textarea')) return;
  e.preventDefault();
  files(l);
});
drawing.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches('input')) return;
  const t = Object.entries(TOOLS).find(([, x]) => x[1] === e.key.toLowerCase());
  if (!t) return;
  e.preventDefault();
  p.tool(t[0]);
});

/* ---- and off it goes: one from the pinboard, what was on the bench last time, or nothing yet ---- */
const from = new URLSearchParams(location.search).get('from');
let lent = null;
if (from) {
  try {
    const x = (await hanging()).find(y => y.id === from),
      r = x && (await open([{ name: 'x.mascot', bytes: await fetched(x) }], { taken: who, known: who }));
    lent = r?.clothes || null;
  } catch (e) {
    console.error(e);
  }
  history.replaceState(null, '', location.pathname + location.hash);
}
const last = !lent && shelf[0] && back(shelf[0]);
mascots.set({ pets: [me] });
p.tool('pen');
start(lent ? read(lent, who) : last || { ...NOTHING }, last ? shelf[0].key : undefined);
mascots.set({ pets: [me] });
friends();
hold('#e2495b');
if (from) say(lent ? `${lent.name} from the pinboard is on the bench.` : 'That one isn’t on the pinboard, or it can’t be reached.');
$('shop').classList.remove('waiting');
document.body.dataset.ready = 'yes';
