/* The gallery: everybody who left a tip and chose a name, in the order they came. Who that is comes from player/gallery/list.js,
   and the rooms from draw.js beside it. A few mascots have come to look at the pictures. */
import { HIGH, STAND, plan, room } from '../player/gallery/draw.js?v=133';
import { LIST, clean, dayOf } from '../player/gallery/list.js?v=133';
import { Visit, company } from '../player/gallery/visit.js?v=133';

const $ = id => document.getElementById(id),
  make = (tag, props = {}, ...kids) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids);
    return e;
  },
  dpr = devicePixelRatio || 1,
  /* a little smaller on a phone, so three pictures hang beside each other */
  phone = matchMedia('(max-width: 459px)').matches && dpr > 1,
  u = phone ? Math.floor(1.5 * dpr) / dpr : Math.round(2 * dpr) / dpr,
  hall = $('hall');
hall.style.setProperty('--u', `${u}px`);
hall.style.setProperty('--high', HIGH);
hall.style.setProperty('--stand', STAND);

let donors = null,
  packs = null,
  wide = 0,
  rooms = [];
const floors = [], // one in each room, to walk on
  visitors = make('div', { id: 'visitors' });
/* The words on a plate. Long ones get smaller letters, and only what still doesn't fit is cut off */
const fit = b => {
  b.style.fontSize = '';
  const k = b.clientWidth / b.scrollWidth;
  if (k < 1) b.style.fontSize = `${Math.max(phone ? 13 : 15, Math.floor(parseFloat(getComputedStyle(b).fontSize) * k * 0.98))}px`;
};
const box = (e, { x, y, w, h }) => Object.assign(e.style, { left: `${x * u}px`, top: `${y * u}px`, width: `${w * u}px`, height: `${h * u}px` }); // prettier-ignore
function spot(s, d, nr) {
  const day = d?.on && dayOf(d.on),
    name = d ? d.name || 'Somebody' : s.large ? 'Still free' : 'You?',
    under = s.large ? (d ? `The very first${day ? ` · ${day}` : ''}` : 'For the very first') : '',
    b = make('b', { textContent: name }),
    words = make('span', { className: 'plate' }, b, ...(under ? [make('small', { textContent: under })] : [])),
    e = make(!d || d.link ? 'a' : 'span', { className: 'on' }, words);
  if (!d) e.href = 'support.html';
  else if (d.link) Object.assign(e, { href: d.link, rel: 'nofollow noopener' });
  e.title = d
    ? [name, `number ${nr}`, day, d.link && 'on GitHub'].filter(Boolean).join(', ')
    : 'Leave a tip, and your picture hangs here';
  /* the whole picture can be pressed, not only the plate */
  const b0 = s.large ? 9 : 4,
    all = {
      x: Math.min(s.x - b0, s.plate.x),
      y: s.y - b0,
      w: Math.max(s.w + 2 * b0, s.plate.w),
      h: s.plate.y + s.plate.h - s.y + b0,
    };
  box(e, all);
  box(words, { ...s.plate, x: s.plate.x - all.x, y: s.plate.y - all.y });
  return make('li', { className: s.large ? 'large' : '', value: nr }, e);
}
/* The words come at once, and the drawings one room after the other. once more: with the mascots, or when the window got wider */
let turn = 0,
  around = null; // who is where has to be seen to again
async function draw() {
  if (!donors) return;
  const w = Math.ceil(hall.clientWidth / u),
    mine = ++turn;
  rooms = plan(w, donors.length ? donors.length + 1 : 1); // there is always one frame left
  if (w !== wide || !hall.children.length) {
    wide = w;
    let n = 0;
    const had = hall.contains(document.activeElement);
    hall.replaceChildren(
      ...rooms.map((spots, i) =>
        make(
          'section',
          { className: 'room', ariaLabel: `Room ${i + 1}` },
          make('canvas', { ariaHidden: 'true' }),
          (floors[i] ??= make('div', { className: 'floor' })),
          make('ol', { start: n + 1 }, ...spots.map(s => spot(s, donors[n++], n))),
        ),
      ),
      visitors,
    );
    if (had) hall.querySelector('a')?.focus({ preventScroll: true });
    hall.querySelectorAll('.plate b').forEach(fit);
    around?.();
  }
  let from = 0;
  for (const [i, spots] of rooms.entries()) {
    const p = room(w, i, spots, donors.slice(from, from + spots.length), packs),
      c = hall.children[i].querySelector('canvas');
    from += spots.length;
    p.onto(c);
    hall.children[i].classList.add('lit'); // the dots that wait for it go
    Object.assign(c.style, { width: `${p.w * u}px`, height: `${p.h * u}px` });
    await new Promise(r => setTimeout(r));
    if (mine !== turn) return;
  }
}

/* npm start can show a list of this computer: gallery.html?list=/folder/gallery.json */
const own = ['localhost', '127.0.0.1'].includes(location.hostname) && new URLSearchParams(location.search).get('list');
async function names() {
  const r = await fetch(own || LIST, { cache: 'no-cache', signal: AbortSignal.timeout(15000) });
  if (r.status === 404) return []; // nobody has been put on it yet
  if (!r.ok) throw new Error(`the list answered ${r.status}`);
  return clean(await r.json());
}
const count = () => {
  const n = donors.length;
  $('count').textContent = n
    ? `${n}\u00a0${n === 1 ? 'picture' : 'pictures'}, in the order they came.`
    : 'The first picture is still free.';
};
try {
  donors = await names();
  count();
} catch (e) {
  console.error(e);
  donors = [];
  $('off').hidden = false;
}
await document.fonts.load("22px 'Jersey 10'").catch(() => {});
draw();
new ResizeObserver(() => Math.ceil(hall.clientWidth / u) !== wide && draw()).observe(hall);

/* ---- who is in the pictures, and who looks at them ---- */
const player = await import('../dist/pixel-mascots.mjs');
packs = player.packs;
import('./wish.js?v=133').then(m => m.wish(packs, player.backgrounds.NAMES, u));
await draw();
const { sameLevel, sounds } = await import('./sounds.js?v=133');
document.head.append(make('style', { textContent: player.css }));
/* Every room is a place of its own, and only the ones you can see have somebody in them */
const ROOMS = Array.from({ length: 501 }, (_, i) => `room${i}`),
  lit = new Set(), // where somebody is, or is just leaving
  settings = { pets: [], places: ROOMS, side: 'middle', wander: 'none', surprises: 'never', sleep: 0, snacks: false, hunger: false, season: false, company: false, snail: false, updates: false, unlocked: true, things: 0, helpers: 0 }, // prettier-ignore
  mascots = player.createMascots({
    packs,
    key: sameLevel('pixel-mascots-page-gallery'),
    defaults: settings,
    places: ROOMS.map((id, i) => ({ id, elements: () => (lit.has(i) && i < rooms.length ? [floors[i]] : []) })),
    t: () => '',
  });
mascots.subscribe(() => mascots.world && (mascots.world.unit = u));
mascots.mount(visitors);
mascots.world.unit = u;
mascots.set(settings);
sounds($('loud'), mascots);
const { world } = mascots,
  inside = new Map(); // room: the ids of who is in it
/* the middle of each picture, where they look */
const pictures = () =>
  Object.fromEntries(
    rooms.map((l, i) => [
      ROOMS[i],
      l.map(s => ({
        x: (s.x + s.w / 2) * u,
        y: (hall.children[i]?.offsetTop || 0) + (s.y + s.h / 2) * u,
        king: !!s.large && !!donors.length,
      })),
    ]),
  );
const visit = new Visit(world, pictures, player);
if (own) globalThis.gallery = { world, visit }; // for trying it out
function enter(i) {
  if (inside.has(i) || !rooms[i]) return;
  const from = rooms.slice(0, i).reduce((n, l) => n + l.length, 0),
    l = company({
      here: donors.slice(from, from + rooms[i].length),
      all: donors,
      packs,
      most: wide < 300 ? 2 : wide < 440 ? 3 : wide < 900 ? 5 : 6,
      out: new Set([...inside.values()].flat()),
    });
  inside.set(
    i,
    l.map(g => g.id),
  );
  lit.add(i);
  l.forEach((g, k) => world.welcome(g.id, g.pack, { ...g, place: ROOMS[i], at: (k + 0.2 + Math.random() * 0.6) / l.length }));
}
function leave(i) {
  for (const id of inside.get(i) || []) world.farewell(id);
  inside.delete(i);
  setTimeout(() => inside.has(i) || lit.delete(i), 9000);
}
const seen = new IntersectionObserver(
  l => l.forEach(e => (e.isIntersecting ? enter : leave)([...hall.children].indexOf(e.target))),
  { rootMargin: '240px 0px' },
);
around = () => {
  seen.disconnect();
  for (const i of [...inside.keys()]) if (i >= rooms.length) leave(i);
  hall.querySelectorAll('.room').forEach(e => seen.observe(e));
};
around();
