/* The pinboard: a photo of every mascot people sent in, and a page for each, board.html#name, where it lives and does
   everything it can. What is on it comes from board-list.mjs. */
import { createMascots, css, open, packs } from '../dist/pixel-mascots.mjs';
import { FEET, HIGH, SPEED, cut } from '../player/backgrounds/index.js?v=133';
import { KINDS, REPO, bytes, list } from './board-list.mjs?v=133';
import { INK, Picture, hash, mix } from './pixels.mjs?v=133';
import { sameLevel, sounds } from './sounds.js?v=133';
import { portrait } from './wardrobe.js?v=133';

const $ = id => document.getElementById(id),
  make = (tag, props = {}, ...kids) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids);
    return e;
  },
  still = matchMedia('(prefers-reduced-motion: reduce)').matches,
  dpr = devicePixelRatio || 1,
  /* on a phone everything on the board is a little smaller, so two photos hang side by side */
  phone = matchMedia('(max-width: 459px)').matches && dpr > 1,
  whole = Math.round(2 * dpr) / dpr,
  u = phone ? Math.floor(1.5 * dpr) / dpr : whole;
document.head.append(make('style', { textContent: css }));

/* ---- the cork and the wood round it, as pieces that repeat ---- */
function board() {
  const s = 128,
    cork = new Picture(s, s),
    across = new Picture(192, 9),
    down = new Picture(9, 192),
    url = p => `url(${p.onto(document.createElement('canvas')).toDataURL()})`;
  cork.rect(0, 0, s, s, '#c8965a');
  for (let i = 0; i < 420; i++)
    cork.rect(hash(i) * (s - 3), hash(i + 7000) * s, 1 + hash(i + 3) * 2, 1, ['#b07f46', '#dcae74', '#a87238', '#e6bd86'][i % 4]);
  for (const [p, w, h] of [
    [across, 192, 9],
    [down, 9, 192],
  ]) {
    p.rect(0, 0, w, h, '#7a4c2c');
    for (let i = 0; i < 44; i++) {
      const long = 4 + hash(i + 5) * 18,
        c = i % 2 ? '#683e24' : '#8f5c38';
      if (w > h) p.rect(hash(i) * (w - long), 2 + hash(i + 50) * (h - 4), long, 1, c);
      else p.rect(2 + hash(i + 50) * (w - 4), hash(i) * (h - long), 1, long, c);
    }
    if (w > h) (p.rect(0, 0, w, 1, INK), p.rect(0, 1, w, 1, '#b98050'), p.rect(0, h - 1, w, 1, INK));
    else (p.rect(0, 0, 1, h, INK), p.rect(1, 0, 1, h, '#b98050'), p.rect(w - 1, 0, 1, h, INK));
  }
  const e = $('board').style;
  e.setProperty('--u', `${u}px`);
  e.setProperty('--cork', url(cork));
  e.setProperty('--across', url(across));
  e.setProperty('--down', url(down));
}
board();

/* ---- photos ---- */
const PLACES = ['meadow', 'beach', 'woods', 'city', 'cabin', 'moon', 'pond', 'desert', 'harbour', 'street', 'rainforest'],
  sum = s => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7),
  /* always the same one, so everybody knows where theirs hangs */
  placeOf = id => PLACES[sum(id) % PLACES.length],
  FLOOR = HIGH - FEET,
  PHOTO = { w: 90, h: 68 };
const onto = (c, p, by = 1, px = u) => {
  Object.assign(c, { width: p.w, height: p.h });
  Object.assign(c.style, { width: `${(p.w * px) / by}px`, height: `${(p.h * px) / by}px` });
  c.getContext('2d').putImageData(new ImageData(p.data, p.w, p.h), 0, 0);
};
const seen = new Set(),
  io = new IntersectionObserver(l => l.forEach(e => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))));
/* a large one is taken from further away, so all of it is in the picture */
function photo(x) {
  const { w, h, frames, feet, ms } = x.picture,
    by = h > PHOTO.h - FLOOR - 2 || w > PHOTO.w ? 2 : 1,
    [W, H] = [PHOTO.w * by, PHOTO.h * by],
    c = make('canvas', { ariaHidden: 'true' }),
    back = make('canvas'),
    img = new Image();
  onto(back, cut(placeOf(x.id), W, H));
  Object.assign(c, { width: W, height: H });
  Object.assign(c.style, { width: `${PHOTO.w * u}px`, height: `${PHOTO.h * u}px` });
  const g = c.getContext('2d'),
    left = Math.round(W / 2 - feet[0]),
    top = H - FLOOR - feet[1] + 1;
  g.drawImage(back, 0, 0);
  let was = -1;
  c.draw = t => {
    let i = 0,
      at = t % ms.reduce((a, b) => a + b, 0);
    while (i < frames - 1 && at >= ms[i]) at -= ms[i++];
    if (i === was || !img.naturalWidth) return;
    was = i;
    g.drawImage(back, 0, 0);
    g.fillStyle = '#17131c60';
    g.fillRect(Math.round(W / 2 - w * 0.36), H - FLOOR, Math.round(w * 0.72), 1);
    g.drawImage(img, i * w, 0, w, h, left, top, w, h);
  };
  img.onload = () => c.draw(0);
  img.src = x.src;
  if (!still && frames > 1) io.observe(c);
  return c;
}
if (!still) setInterval(() => !document.hidden && seen.forEach(c => c.draw(performance.now() + c.late)), 60);
const PINS = ['#e8586a', '#5b9dff', '#ffd45e', '#7fd858'];
const pin = i => {
  const p = new Picture(9, 9),
    c = make('canvas', { className: 'pin', ariaHidden: 'true' }),
    ink = PINS[i % 4];
  p.part(t => (t.ell(4, 4, 3, 3, ink), t.rect(2, 6, 5, 1, mix(ink, INK, 0.3))));
  p.rect(3, 2, 2, 1, '#ffffff');
  onto(c, p);
  return c;
};
const card = (x, i) => {
  const c = photo(x);
  c.late = (sum(x.id) % 40) * 90;
  const a = make('a', { className: 'photo', href: `#${x.id}` }, pin(sum(x.id)), c, make('b', { textContent: x.name }), make('span', { textContent: x.by ? `by ${x.by}` : '\u00a0' })); // prettier-ignore
  a.style.setProperty('--x', Math.round((hash(sum(x.id) % 997) - 0.5) * 5));
  a.style.setProperty('--y', Math.round((hash((sum(x.id) % 997) + 40) - 0.5) * 7));
  a.dataset.i = i;
  return a;
};
/* an empty one, to fill */
const yours = () => make('a', { className: 'photo yours', href: 'make.html#home' }, pin(2), make('i', { textContent: '?', ariaHidden: 'true' }), make('b', { textContent: 'Yours' }), make('span', { textContent: 'Put it here' })); // prettier-ignore

/* ---- all of them ---- */
let all = [],
  kind = '',
  most = 60;
const plain = s => s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
function fill() {
  const word = plain($('find').value.trim()),
    l = all.filter(x => (!kind || x.kind === kind) && (!word || plain(`${x.name} ${x.by} ${x.about}`).includes(word)));
  seen.clear();
  io.disconnect();
  $('photos').replaceChildren(...l.slice(0, most).map(card), ...(word ? [] : [yours()]));
  $('count').textContent = word || kind ? `${l.length} of ${all.length}` : `${all.length} ${all.length === 1 ? 'mascot' : 'mascots'}`; // prettier-ignore
  $('none').hidden = !!l.length || !word;
  $('more').hidden = l.length <= most;
  for (const b of $('kinds').children) b.ariaPressed = String(b.value === kind);
}
$('kinds').append(
  ...Object.entries({ '': 'All', ...KINDS }).map(([value, textContent]) => make('button', { type: 'button', value, textContent, onclick: () => ((kind = value), (most = 60), fill()) })), // prettier-ignore
);
$('find').oninput = () => ((most = 60), fill());
$('more').onclick = () => ((most += 60), fill());

/* ---- one of them ---- */
const stage = $('stage'),
  built = packs.map(p => p.id);
let mascots = null,
  now = null,
  f = 0,
  asked = 0;
const scene = () => {
  if (!now || $('one').hidden) return;
  const w = Math.ceil(stage.clientWidth / whole),
    h = Math.ceil(stage.clientHeight / whole);
  if (w && h) onto($('scene'), cut(placeOf(now.id), w, h, { f }), 1, whole);
};
new ResizeObserver(scene).observe(stage);
if (!still) setInterval(() => !document.hidden && now && !$('one').hidden && (f++, scene()), 1000 / SPEED);
function live() {
  if (mascots) return;
  mascots = createMascots({
    packs,
    key: sameLevel('pixel-mascots-page-board'),
    defaults: { pets: [], places: ['floor'], side: 'middle', wander: 'little', surprises: 'never', snacks: false, season: false, unlocked: true, things: 3 }, // prettier-ignore
    places: [{ id: 'floor', elements: () => [$('floor')] }],
    quakes: () => stage,
    t: (key, v = {}) => ({ found: `Secret: ${v.name}`, badge: `Achievement: ${v.name}`, ball: 'A ball. Throw it', thingTip: `Brought by ${v.name}\nClick to use, right-click to remove`, nestIn: `Click: ${v.name} gets in`, nestOut: `Click: ${v.name} gets out` })[key] || '', // prettier-ignore
  });
  mascots.subscribe(() => mascots.world && (mascots.world.unit = whole));
  mascots.mount($('layer'));
  mascots.world.unit = whole;
  mascots.set({ pets: [] });
  sounds(stage, mascots);
}
const save = (b, name) => {
  const a = make('a', { href: URL.createObjectURL(new Blob([b], { type: 'application/zip' })), download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
};
const things = (n, one, many) => (n ? `${n} ${n === 1 ? one : many}` : '');
function deck(pack) {
  const me = () => mascots.pet(pack.id),
    button = (label, fn, ...before) => make('button', { type: 'button', onclick: () => { mascots.world.touched = performance.now(); if (me() && !me().gone) fn(me()); } }, ...before, label), // prettier-ignore
    play = s => p => p.go(async () => p.play(p.pick(s), { cycles: p.pack.anims[p.pick(s)]?.once ? 1 : 2 })),
    group = (name, l) => (l.length ? [make('fieldset', {}, make('legend', { textContent: name }), ...l)] : []);
  let left = [];
  const secret = p => {
    if (!left.length) left = pack.secrets.filter(s => !s.on).sort(() => Math.random() - 0.5);
    const s = left.pop();
    if (s?.wear && ![s.wear].flat().some(w => mascots.isOn(pack.id, w))) mascots.putOn(pack.id, [s.wear].flat()[0]);
    if (s) p.secret(s.id);
  };
  const wear = pack.wear.filter(w => w.id !== 'plain' && !w.lent && w.id in (now.own || {})),
    clothes = wear.map(w => {
      const b = button(w.name, () => (mascots.isOn(pack.id, w.id) ? mascots.wear(pack.id, 'plain') : mascots.putOn(pack.id, w.id)), portrait(pack, w.id)); // prettier-ignore
      b.mark = () => (b.ariaPressed = String(mascots.isOn(pack.id, w.id)));
      return b;
    });
  $('deck').replaceChildren(
    ...group('It can', [
      button('Say hello', play('hello')),
      button('Walk', p => p.go(async () => { const [a, b] = p.range(); await p.walk(p.x < (a + b) / 2 ? b : a); })), // prettier-ignore
      button('Work', play('tool')),
      button('Be happy', play('done')),
      button('Be sad', play('failed')),
      button('Sleep', play('asleep')),
      ...(pack.acts || []).map(a => button(a.name, p => p.special(a.id))),
      ...(pack.secrets.some(s => !s.on) ? [button('Something secret', secret)] : []),
    ]),
    ...group('It wears', clothes),
  );
  $('deck').marks = clothes;
  clothes.forEach(b => b.mark());
}
async function show(x) {
  const mine = ++asked;
  $('all').hidden = true;
  $('one').hidden = false;
  document.title = `${x.name}, a pixel mascot${x.by ? ` by ${x.by}` : ''}`;
  $('name').textContent = x.name;
  $('by').textContent = x.by ? `Made by ${x.by}` : 'Its maker didn’t leave a name';
  $('about').textContent = x.about;
  $('has').textContent = '';
  $('deck').replaceChildren();
  $('trouble').hidden = true;
  $('take').disabled = true;
  $('open').href = `make.html?from=${x.id}${own}`;
  $('wrong').href = `${REPO}/issues/new?template=report.yml&title=${encodeURIComponent(`About ${x.name} (${x.id})`)}`;
  stage.classList.add('waiting');
  live();
  for (const p of mascots.packs.filter(p => p.custom)) mascots.remove(p.id);
  now = { ...x };
  scene();
  scrollTo({ top: 0, behavior: 'instant' });
  try {
    const b = await bytes(x),
      r = await open([{ name: `${x.id}.mascot`, bytes: b }], { taken: built, known: built });
    if (mine !== asked) return;
    if (!r.pack || r.pack.id !== x.id) throw new Error(r.problems[0]?.text || 'it is somebody else');
    now.own = Object.fromEntries((r.mascot.outfits || []).map(o => [o.id, true]));
    $('take').disabled = false;
    $('take').onclick = () => save(b, `${x.id}.mascot`);
    $('has').textContent = [things(r.mascot.outfits?.length, 'outfit', 'outfits'), things(r.mascot.tricks?.length, 'trick', 'tricks'), things(r.mascot.secrets?.length, 'secret', 'secrets')].filter(Boolean).join(', '); // prettier-ignore
    mascots.add(r.pack, true);
    deck(r.pack);
    stage.classList.remove('waiting');
    const p = mascots.pet(x.id);
    p?.go(() => p.play(p.pick('hello')));
  } catch (e) {
    console.error(e);
    if (mine !== asked) return;
    stage.classList.remove('waiting');
    $('trouble').hidden = false;
    $('trouble').textContent = `${x.name} doesn’t come out right now. Try again in a moment.`;
  }
}
const own = new URLSearchParams(location.search).has('board') ? `&board=${encodeURIComponent(new URLSearchParams(location.search).get('board'))}` : ''; // prettier-ignore

/* ---- which one is in the address ---- */
let place = 0,
  last = '';
const TITLE = document.title;
function route() {
  const x = all.find(y => y.id === location.hash.slice(1));
  if (x) {
    if ($('one').hidden) place = scrollY;
    last = x.id;
    show(x).then(() => {});
    $('back').focus({ preventScroll: true });
    return;
  }
  asked++;
  now = null;
  if (mascots) for (const p of mascots.packs.filter(q => q.custom)) mascots.remove(p.id);
  $('one').hidden = true;
  $('all').hidden = false;
  document.title = TITLE;
  if (last) {
    scrollTo({ top: place, behavior: 'instant' });
    document.querySelector(`.photo[href='#${last}']`)?.focus({ preventScroll: true });
    last = '';
  }
}
addEventListener('hashchange', route);
$('one').addEventListener('click', () => requestAnimationFrame(() => $('deck').marks?.forEach(b => b.mark())));

try {
  all = await list();
} catch (e) {
  console.error(e);
  $('off').hidden = false;
}
$('board').classList.remove('waiting');
fill();
route();
