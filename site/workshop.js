/* The workshop on make.html: a mascot lies on the bench, and everything here changes it. site/workshop-*.js have a step each;
   this file holds the mascot, keeps it, undoes, and shows it alive on the stage beside the bench. */
import { PICS, createMascots, css, open, packs, tables } from '../dist/pixel-mascots.mjs';
import { outside } from './outside.js?v=133';
import { sameLevel, sounds } from './sounds.js?v=133';
import { soundLab } from './sound-lab.js?v=133';
import { portrait } from './wardrobe.js?v=133';
import { bytes, list } from './board-list.mjs?v=133';
import { begin } from './workshop-begin.js?v=133';
import { draw } from './workshop-draw.js?v=133';
import { fit } from './workshop-fit.js?v=133';
import { home, idOf } from './workshop-home.js?v=133';
import { ART } from './workshop-ideas.mjs?v=133';
import { fresh, forget, keep, kept } from './workshop-keep.mjs?v=133';
import { FIRST, parts } from './workshop-parts.mjs?v=133';
import { Work, bounds, cut } from './workshop-sheet.mjs?v=133';
import { teach } from './workshop-teach.js?v=133';

const $ = id => document.getElementById(id),
  make = (tag, props = {}, ...kids) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids);
    return e;
  },
  text = s => s.split('`').map((x, i) => (i % 2 ? make('code', { textContent: x }) : x)),
  press = (label, onclick, props = {}) => {
    const b = make('button', { type: 'button', ...props }, ...(label ? [label] : []));
    b.onclick = onclick;
    return b;
  };
document.head.append(make('style', { textContent: css }));

/* ---- pictures on the page ---- */
const show = (p, className = '') => {
  const c = make('canvas', { width: p.w, height: p.h, className, ariaHidden: 'true' });
  c.getContext('2d').putImageData(new ImageData(p.data, p.w, p.h), 0, 0);
  c.style.setProperty('--w', p.w);
  c.style.setProperty('--h', p.h);
  return c;
};
let quiet = 0;
show.say = words => {
  $('said').textContent = words;
  clearTimeout(quiet);
  quiet = setTimeout(() => ($('said').textContent = ''), 7000);
};
const shared = new Map();
/* a small picture by its name: its own, one of the ideas, or one that every mascot has */
show.small = name => state.work?.getSmall(name) || shared.get(name) || ART[name] || null;
for (const [name, { w, h, px }] of Object.entries(PICS)) {
  const data = new Uint8ClampedArray(w * h * 4);
  px.forEach((c, i) => c && data.set([1, 3, 5].map(k => parseInt(c.slice(k, k + 2), 16)).concat(255), i * 4));
  shared.set(name, { w, h, data });
}

/* one that moves. They all go by one clock, and stop when nobody sees them */
const live = new Set(),
  still = matchMedia('(prefers-reduced-motion: reduce)');
function moving(l, fps = 8, times = null) {
  const c = show(l[0]),
    g = c.getContext('2d'),
    ms = l.map((_, i) => times?.[Math.min(i, times.length - 1)] || 1000 / (fps || 8)),
    all = ms.reduce((a, b) => a + b, 0);
  let was = 0,
    seen = false;
  if (l.length > 1 && !still.matches)
    live.add(t => {
      if (!c.isConnected) return seen ? 'gone' : null;
      seen = true;
      let at = t % all,
        i = 0;
      while (i < l.length - 1 && at >= ms[i]) at -= ms[i++];
      if (i !== was) g.putImageData(new ImageData(l[(was = i)].data, l[i].w, l[i].h), 0, 0);
      return null;
    });
  return c;
}
setInterval(() => {
  if (document.hidden) return;
  const t = performance.now();
  for (const f of live) if (f(t) === 'gone') live.delete(f);
}, 50);

/* ---- the mascot on the bench ---- */
const built = packs.map(p => p.id),
  choices = new WeakMap(); // the sheet that came out of the parts → the parts
let now = null, // what open() gave for the one on the stage
  dirty = false,
  timer = 0,
  busy = Promise.resolve();
const state = {
  key: '',
  work: null,
  problems: [],
  last: '',
  get id() {
    return this.work?.raw.id;
  },
  get name() {
    return this.work?.raw.name;
  },
  /* what it is made of, as long as nobody drew over it */
  get choice() {
    return this.work && choices.get(this.work.sheet);
  },
  /* the one on the stage, once it is as the bench says. null when that doesn't work */
  ready() {
    clearTimeout(timer);
    if (dirty) {
      dirty = false;
      busy = busy.then(update).catch(e => (console.error(e), null));
    }
    return busy;
  },
};
/* the new one stands where the old one stood, at once: you want to see what you changed, not how it walks in */
function swap(old, pet) {
  if (!pet || pet === old) return;
  old.remove();
  const s = pet.fallback();
  Object.assign(pet, { on: s.key, x: pet.free(old.x, s), y: s.y, dir: old.dir, side: 0, sink: 0, air: false, gone: false });
  pet.go(async () => {});
}
async function update() {
  const { work, key } = state,
    bytes = await work.bytes(),
    r = await open([{ name: `${work.raw.id}.mascot`, bytes }], { taken: built, known: built }),
    wrong = r.problems.find(p => p.level === 'error');
  if (key !== state.key || work !== state.work) return now;
  state.problems = r.problems;
  state.last = wrong ? `${wrong.at || ''} ${wrong.text}`.trim() : '';
  $('trouble').hidden = !wrong;
  $('trouble').textContent = wrong ? `Not yet: ${state.last}` : '';
  if (!r.pack) return null;
  const same = now?.key === key && now.pack.id === r.pack.id && now.pack.W === r.pack.W && now.pack.H === r.pack.H;
  if (same) {
    /* in the middle of something the new one can't do: it stops */
    const a = own()?.player;
    if (a?.id && !r.pack.anims[a.id]) a.play('idle');
    for (const k of Object.keys(now.pack)) if (!(k in r.pack)) delete now.pack[k];
    now = { ...r, key, pack: Object.assign(now.pack, r.pack) };
    mascots.tell?.();
  } else {
    const old = own();
    for (const p of mascots.packs.filter(x => x.custom && x.id !== r.pack.id)) mascots.remove(p.id);
    now = { ...r, key };
    mascots.add(r.pack, true);
    if (old) swap(old, own());
  }
  $('who-name').textContent = r.pack.name;
  keep({ key, name: work.raw.name, bytes, choice: state.choice || null }).then(ok => ($('safe').textContent = ok ? 'Kept in this browser' : 'Not kept: save it before you go')); // prettier-ignore
  if (step === 'home') steps.home.fill();
  return now;
}
/* everything that changes it goes through here. quick: after a stroke, when more are likely to follow */
function change(fn, word = '', { quick = false } = {}) {
  state.work.change(fn, word);
  return touched(quick);
}
function touched(quick) {
  dirty = true;
  $('safe').textContent = 'Keeping…';
  history();
  clearTimeout(timer);
  if (quick) {
    steps.draw.after();
    timer = setTimeout(() => state.ready(), 260);
    return null;
  }
  return state.ready();
}
const history = () => {
  $('back').disabled = !state.work?.past.length;
  $('again').disabled = !state.work?.future.length;
};
const undo = again => {
  if (!(again ? state.work.again() : state.work.back())) return;
  touched(false);
  steps[step].open();
};
$('back').onclick = () => undo(false);
$('again').onclick = () => undo(true);
addEventListener('keydown', e => {
  if (!(e.ctrlKey || e.metaKey) || e.altKey || e.target.matches?.('input[type=text], input[type=number], textarea') || document.querySelector('dialog[open]')) return; // prettier-ignore
  const k = e.key.toLowerCase();
  if (k !== 'z' && k !== 'y') return;
  e.preventDefault();
  undo(k === 'y' || e.shiftKey);
});

/* What parts.js made takes the place of what was drawn; clothes, tricks and the rest stay */
const again = fresh2 => raw => {
  const r = fresh2.raw;
  for (const [n, a] of Object.entries(r.animations)) if (raw.animations[n]?.sounds) a.sounds = raw.animations[n].sounds;
  state.work.pictures.set(raw.sheet.file, fresh2.sheet);
  raw.sheet.cell = r.sheet.cell;
  Object.assign(raw, { animations: r.animations, feet: r.feet, points: r.points, looks: { ...raw.looks, ...r.looks } });
  if (r.nature) raw.nature = { ...raw.nature, ...r.nature };
  else if (raw.nature?.weight === 'light') {
    delete raw.nature.weight;
    if (!Object.keys(raw.nature).length) delete raw.nature;
  }
  /* other colours were made for the ones it had */
  const has = new Set(fresh2.colours(99));
  raw.colours = raw.colours?.filter(c => Object.keys(c.swap || {}).some(x => has.has(x)));
  if (!raw.colours?.length) delete raw.colours;
};
/* puts another one on the bench. same: it is still this one, only made of other parts */
async function start(work, { choice = null, same = false, to = '', key = '' } = {}) {
  if (same) {
    choices.set(work.sheet, choice);
    await change(again(work), 'parts');
    return;
  }
  await state.ready();
  state.key = key || fresh();
  state.work = work;
  if (work.raw.id === 'my-mascot') work.raw.id = idOf(work.raw.name) || 'my-mascot';
  if (choice) choices.set(work.sheet, choice);
  await touched(false);
  if (to) go(to);
  else steps[step].open();
  if (key) return;
  own()?.go(() => own().play(own().pick('hello')));
}

/* ---- files ---- */
async function files(list) {
  const l = await Promise.all([...list].slice(0, 60).map(async f => ({ name: f.name, bytes: new Uint8Array(await f.arrayBuffer()) }))); // prettier-ignore
  if (!l.length) return;
  /* a picture alone is a drawing, unless it is the sheet of a Codex pet */
  const r = await open(l, { taken: built, known: built }).catch(() => null);
  if (r?.pack) {
    await start(await Work.from(r.file), { to: 'draw' });
    const tips = r.problems.length;
    return show.say(`${r.pack.name} is on the bench.${tips ? ` ${tips} ${tips > 1 ? 'things' : 'thing'} could be better, see Take it home.` : ''}`); // prettier-ignore
  }
  if (list.length === 1 && /^image\//.test(list[0].type)) {
    go('begin');
    return steps.begin.take(list[0]);
  }
  const errors = (r?.problems || []).filter(p => p.level === 'error');
  $('trouble').hidden = false;
  $('trouble').textContent = `That can’t be opened: ${errors.map(p => `${p.at ? `${p.at} ` : ''}${p.text}`).join('. ') || 'there is no mascot in it'}`; // prettier-ignore
}
let over = 0;
const carried = e => [...(e.dataTransfer?.types || [])].includes('Files');
for (const [k, n] of [
  ['dragenter', 1],
  ['dragleave', -1],
])
  addEventListener(k, e => {
    if (!carried(e)) return;
    over = Math.max(0, over + n);
    $('drop').hidden = !over;
  });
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
const save = (bytes, name) => {
  const a = make('a', { href: URL.createObjectURL(new Blob([bytes], { type: 'application/zip' })), download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
};
const shelf = {
  async list() {
    const l = await kept();
    return Promise.all(
      l.map(async x => {
        const w = await Work.from(x.bytes).catch(() => null),
          p = w?.picture('idle', 0),
          b = p && bounds(p);
        return { ...x, pic: b && cut(p, b[0], b[1], b[2] - b[0] + 1, b[3] - b[1] + 1) };
      }),
    );
  },
  open: async x => start(await Work.from(x.bytes), { key: x.key, choice: x.choice }),
  drop: x => forget(x.key),
  async morel() {
    const r = await fetch('site/morel.mascot');
    if (r.ok) await start(await Work.from(new Uint8Array(await r.arrayBuffer())), { to: 'teach' });
  },
};

/* ---- the stage ---- */
const stage = $('stage'),
  floor = $('floor'),
  dpr = devicePixelRatio || 1,
  u = Math.round(2 * dpr) / dpr;
let size = '';
const scene = () => {
  const w = Math.ceil(stage.clientWidth / u),
    h = Math.ceil(stage.clientHeight / u);
  if (size === `${w} ${h}`) return;
  size = `${w} ${h}`;
  const c = $('scene');
  outside(w, h, w / 2, w * 0.2).onto(c);
  Object.assign(c.style, { width: `${w * u}px`, height: `${h * u}px` });
};
new ResizeObserver(scene).observe(stage);
scene();
const mascots = createMascots({
  packs,
  key: sameLevel('pixel-mascots-page-make'),
  defaults: { pets: [], places: ['floor'], side: 'middle', wander: 'little', surprises: 'never', snacks: false, season: false, unlocked: true, things: 3 }, // prettier-ignore
  places: [{ id: 'floor', elements: () => [floor] }],
  quakes: () => stage,
  t: (key, v = {}) => ({ found: `Secret: ${v.name}`, badge: `Achievement: ${v.name}`, ball: 'A ball. Throw it', thingTip: `Brought by ${v.name}\nClick to use, right-click to remove`, nestIn: `Click: ${v.name} gets in`, nestOut: `Click: ${v.name} gets out`, nestBack: `Click: ${v.name} takes it back`, nestPack: `Right-click: ${v.name} packs it away`, nestDrag: 'Drag: put it somewhere else', open: v.name })[key] || '', // prettier-ignore
});
mascots.subscribe(() => mascots.world && (mascots.world.unit = u));
mascots.mount($('layer'));
mascots.world.unit = u;
/* only the one on the bench is there when the page opens */
mascots.set({ pets: [] });
sounds(stage, mascots);
const world = mascots.world,
  own = () => now && mascots.pet(now.pack.id),
  touch = () => (world.touched = performance.now());

const play = async (id, more) => {
  await state.ready();
  const p = own();
  if (!p || p.gone) return;
  touch();
  p.go(async () => {
    const n = p.pack.total(id) / p.pack.fps(id) < 1.5 ? 3 : 1;
    await p.play(id, { cycles: p.pack.anims[id]?.once ? 1 : n });
    if (more) await p.play(p.pick(more));
  });
};
const shown = s => play(own().pick(s), ['faint', 'slip'].includes(s) && 'revive');
/* how much they like each other, see tie() in player/rules.js */
const TIES = { friends: 6, rivals: -6 };
const act = (kind, x, i) => {
  const { pack } = now || {},
    p = own();
  if (!p) return;
  touch();
  if (kind === 'outfits') return mascots.isOn(pack.id, x.id) ? mascots.wear(pack.id, 'plain') : mascots.putOn(pack.id, x.id);
  if (kind === 'colours') return mascots.colour(pack.id, mascots.save.pets[pack.id].colour === x.id ? 'own' : x.id);
  if (kind === 'tricks') return p.special(x.id);
  if (kind === 'things') return p.fetch(x.id);
  if (kind === 'foods') {
    mascots.save.pets[pack.id].snacks[x.id] = 5;
    return p.feed(x.id);
  }
  if (kind === 'secrets') {
    if (x.wear && !mascots.isOn(pack.id, x.wear)) mascots.putOn(pack.id, x.wear);
    return p.secret(x.id);
  }
  const q = world.pets.find(y => y !== p && !y.gone);
  if (kind === 'when') return p.go(() => p.respond(pack.reacts[i], q));
  if (kind === 'together') {
    if (!q) {
      show.say('It needs somebody for that. Rollo is on his way.');
      join(built.includes(x.with) ? x.with : 'rollo');
      return setTimeout(() => act(kind, x, i), 2600);
    }
    if (x.only) for (const o of world.pets) if (o.id !== pack.id) mascots.save.bonds[[pack.id, o.id].sort().join('|')] = TIES[x.only];
    return world.together.play(`${pack.id}:${x.id}`, x.starts === 'them' ? null : p, true);
  }
  return null;
};
const join = id => {
  const l = mascots.settings.pets;
  mascots.set({ pets: l.includes(id) ? l.filter(x => x !== id) : [...l, id] });
  faces();
};
const faces = () =>
  $('who').replaceChildren(
    ...packs.filter(p => !p.custom).map(p => {
      const b = press(portrait(p, p.wear[0].id), () => join(p.id), { title: p.name, ariaLabel: p.name, ariaPressed: String(mascots.settings.pets.includes(p.id)) }); // prettier-ignore
      return b;
    }),
  );
faces();
/* a few things to try at once, whatever is on the bench */
$('try').append(
  ...[['Walk', 'walk'], ['Work', 'tool'], ['Happy', 'done'], ['Sad', 'failed'], ['Sleep', 'asleep']].map(([words, s]) => press(words, async () => (await state.ready(), s === 'walk' ? play('walk') : shown(s)), { className: 'plain' })), // prettier-ignore
);

/* ---- the steps ---- */
const kit = { make, press, show, moving, text, state: () => state, change, play, own };
const lab = soundLab({ mascots, make, text, change, see: () => {}, shown }),
  sound = make('div', { className: 'labs' });
const steps = {
  begin: begin({ ...kit, start, files, shelf }),
  draw: draw(kit),
  fit: fit(kit),
  teach: teach({ ...kit, act, draw: more => go('draw', more) }),
  sound: {
    el: sound,
    open: async () => {
      const n = await state.ready();
      if (n) sound.replaceChildren(lab.build(n));
    },
  },
  home: home({ ...kit, go: (...a) => go(...a), save }),
};
let step = 'begin';
const links = [...document.querySelectorAll('#steps a')];
$('bench').append(...Object.values(steps).map(s => s.el));
function go(id, more, jump = true) {
  step = id;
  for (const [k, s] of Object.entries(steps)) s.el.hidden = k !== id;
  for (const a of links) {
    if (a.hash === `#${id}`) a.setAttribute('aria-current', 'step');
    else a.removeAttribute('aria-current');
  }
  $('next').hidden = id === 'home';
  const i = links.findIndex(a => a.hash === `#${id}`);
  if (links[i + 1]) $('next').lastElementChild.textContent = `Next: ${links[i + 1].querySelector('b').textContent}`;
  steps[id].open(more);
  if (location.hash !== `#${id}`) globalThis.history.replaceState(null, '', `#${id}`);
  if (jump && $('shop').getBoundingClientRect().top < 0) $('shop').scrollIntoView({ block: 'start' });
}
for (const a of links)
  a.onclick = e => {
    e.preventDefault();
    go(a.hash.slice(1));
  };
$('next').lastElementChild.onclick = () => go(links[links.findIndex(a => a.hash === `#${step}`) + 1].hash.slice(1));

/* ---- below the bench ---- */
$('copy').onclick = async () => {
  await navigator.clipboard.writeText($('ask').textContent);
  $('copy').textContent = 'Copied';
  setTimeout(() => ($('copy').textContent = 'Copy'), 1600);
};
/* the text for an assistant knows the sheet that is on the bench */
const asks = () => {
  const { work } = state,
    [w, h] = work.cell;
  $('ask').textContent = $('ask').dataset.text
    .replace('{size}', `${w} by ${h}`)
    .replace('{file}', work.file)
    .replace('{rows}', [...work.names].sort((a, b) => work.raw.animations[a].row - work.raw.animations[b].row).map(n => `${n} (${work.count(n)} pictures)`).join(', ')); // prettier-ignore
};
$('ask').dataset.text = $('ask').textContent;
new IntersectionObserver(l => l.some(x => x.isIntersecting) && state.work && asks(), { rootMargin: '200px' }).observe($('ask'));

/* the reference, from the same table the check uses */
$('tables').append(
  ...tables().map(t => {
    const two = !t.rows.some(r => r.says),
      head = two ? ['Name', 'What it is'] : ['Field', 'What it holds', 'What it is for'];
    return make(
      'details',
      { id: `f-${t.id || 'file'}` },
      make('summary', {}, ...text(t.title)),
      ...(t.about ? [make('p', {}, ...text(t.about))] : []),
      make(
        'div',
        { className: 'wide' },
        make(
          'table',
          {},
          make('thead', {}, make('tr', {}, ...head.map(x => make('th', { textContent: x })))),
          make(
            'tbody',
            {},
            ...t.rows.map(r =>
              make(
                'tr',
                {},
                make('td', {}, make('code', { textContent: r.name }), ...(r.need ? [make('i', { textContent: ' needed' })] : [])),
                ...(two ? [] : [make('td', {}, ...text(r.says))]),
                make('td', {}, ...text(r.about)),
              ),
            ),
          ),
        ),
      ),
    );
  }),
);

/* ---- and off it goes: what was on the bench last time, or somebody new ---- */
const wanted = location.hash.slice(1),
  from = new URLSearchParams(location.search).get('from'),
  l = await kept(),
  last = l[0] && (await Work.from(l[0].bytes).catch(() => null));
/* one from the pinboard. It is a copy, and what you were working on is still under Begin, Open one */
const lent =
  from &&
  (await list()
    .then(all => all.find(x => x.id === from))
    .then(async x => x && Work.from(await bytes(x)))
    .catch(e => (console.error(e), null)));
if (from) globalThis.history.replaceState(null, '', location.pathname + location.hash);
if (lent) await start(lent);
else if (last) await start(last, { key: l[0].key, choice: l[0].choice });
else {
  const { cell, drawn, raw } = parts(FIRST, 'Pip');
  await start(Work.make(raw, cell, drawn), { choice: { ...FIRST } });
}
go(steps[wanted] ? wanted : lent ? 'draw' : 'begin', undefined, false);
if (from) show.say(lent ? `${lent.raw.name} from the pinboard is on the bench.` : 'That one isn’t on the pinboard, or it can’t be reached.');
if (wanted.startsWith('f-')) {
  const d = $(wanted);
  if (d) {
    d.open = true;
    d.scrollIntoView();
  }
}
$('shop').classList.remove('waiting');
document.body.dataset.ready = 'yes';
