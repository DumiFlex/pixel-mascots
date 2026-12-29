/* The gallery: everybody who left a tip and chose a name, in the order they came. Who that is comes from player/gallery/list.js,
   and the rooms from draw.js beside it. A few mascots have come to look at the pictures. */
import { HIGH, STAND, plan, room } from '../player/gallery/draw.js?v=133';
import { LIST, clean, dayOf } from '../player/gallery/list.js?v=133';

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
  floor = null;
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
  e.title = d ? [name, `number ${nr}`, day, d.link && 'on GitHub'].filter(Boolean).join(', ') : 'Leave a tip, and your picture hangs here';
  /* the whole picture can be pressed, not only the plate */
  const b0 = s.large ? 9 : 4,
    all = { x: Math.min(s.x - b0, s.plate.x), y: s.y - b0, w: Math.max(s.w + 2 * b0, s.plate.w), h: s.plate.y + s.plate.h - s.y + b0 };
  box(e, all);
  box(words, { ...s.plate, x: s.plate.x - all.x, y: s.plate.y - all.y });
  return make('li', { className: s.large ? 'large' : '', value: nr }, e);
}
/* The words come at once, and the drawings one room after the other. once more: with the mascots, or when the window got wider */
let turn = 0;
async function draw() {
  if (!donors) return;
  const w = Math.ceil(hall.clientWidth / u),
    mine = ++turn,
    /* there is always one frame left */
    rooms = plan(w, donors.length ? donors.length + 1 : 1);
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
          ...(i ? [] : [floor || (floor = make('div', { className: 'floor' })), $('visitors') || make('div', { id: 'visitors' })]),
          make('ol', { start: n + 1 }, ...spots.map(s => spot(s, donors[n++], n))),
        ),
      ),
    );
    if (had) hall.querySelector('a')?.focus({ preventScroll: true });
    hall.querySelectorAll('.plate b').forEach(fit);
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
  $('count').textContent = n ? `${n}\u00a0${n === 1 ? 'picture' : 'pictures'}, in the order they came.` : 'The first picture is still free.';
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
await draw();
const { sameLevel, sounds } = await import('./sounds.js?v=133');
document.head.append(make('style', { textContent: player.css }));
const visitors = ['brick', 'cobble', 'nimbo', 'moby'].slice(0, wide < 300 ? 2 : wide < 440 ? 3 : 4),
  mascots = player.createMascots({
    packs,
    key: sameLevel('pixel-mascots-page-gallery'),
    defaults: { pets: visitors, places: ['floor'], side: 'middle', wander: 'little', surprises: 'never', snacks: false, season: false, unlocked: true, things: 1 }, // prettier-ignore
    places: [{ id: 'floor', elements: () => [floor] }],
    t: (key, v = {}) => ({ found: `Secret: ${v.name}`, badge: `Achievement: ${v.name}`, ball: 'A ball. Throw it', thingTip: `Brought by ${v.name}\nClick to use, right-click to remove` })[key] || '', // prettier-ignore
  });
mascots.subscribe(() => mascots.world && (mascots.world.unit = u));
mascots.mount($('visitors'));
mascots.world.unit = u;
mascots.set({ pets: visitors });
sounds($('loud'), mascots);
