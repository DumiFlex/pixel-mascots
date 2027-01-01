/* Where the mascots are on their own pages: at home between the neighbours, in a place of their own, or on a trip. It is drawn
   before the player is there, because that is a big file. */
import { FEET, HIGH, NAMES, OWN, SPEED, TRIPS, cut } from '../dist/parts/backgrounds.mjs';
import { scene as columns } from './columns.js?v=140';
import { branch, landing, outside } from './outside.js?v=140';

const $ = id => document.getElementById(id),
  id = document.body.dataset.mascot,
  all = id === 'together',
  still = matchMedia('(prefers-reduced-motion: reduce)').matches,
  dpr = devicePixelRatio || 1,
  /* how many pixels of the page a drawn one is: two, or as near as a whole number of pixels of the screen comes to it */
  u = Math.round(2 * dpr) / dpr,
  stage = $('stage'),
  home = $('home'),
  /* under their feet there is this much floor */
  FLOOR = HIGH - FEET;

/* ---- the places there are: the first is where you find them ---- */
const PLACES = [
  ...(all
    ? [['meadow', NAMES.meadow]]
    : [
        [`room:${id}`, id === 'lump' ? "Lump's room" : 'His room'],
        ...(id === 'cobble' ? [['columns', 'Under the stars']] : []),
        [OWN[id], NAMES[OWN[id]]],
        ['meadow', NAMES.meadow],
      ]),
  ...TRIPS.map(t => [t.id, NAMES[t.id]]),
  ...(all ? Object.values(OWN).map(k => [k, NAMES[k]]) : []),
];
let where = PLACES[0][0],
  f = 0;
export const place = () => where;

const put = (canvas, p) => {
  if (!p.w || !p.h) return;
  if (canvas.width !== p.w || canvas.height !== p.h) {
    Object.assign(canvas, { width: p.w, height: p.h });
    Object.assign(canvas.style, { width: `${p.w * u}px`, height: `${p.h * u}px` });
  }
  canvas.getContext('2d').putImageData(new ImageData(p.data, p.w, p.h), 0, 0);
};
const size = e => [Math.ceil(e.clientWidth / u), Math.ceil(e.clientHeight / u)];
let beam = null;
function scene() {
  const [w, h] = size(stage),
    c = $('scene');
  if (where === 'columns') {
    Object.assign(c, { width: w, height: h });
    Object.assign(c.style, { width: `${w * u}px`, height: `${h * u}px` });
    const x = c.getContext('2d');
    columns({
      w,
      h,
      base: h - FLOOR,
      box: (colour, a, b, cw, ch) => {
        x.fillStyle = colour;
        x.fillRect(Math.round(a), Math.round(b), cw, ch);
      },
    });
    return;
  }
  const p = cut(where, w, h, { f });
  if ($('branch') && !all) {
    if (beam?.w !== w) beam = branch(w);
    for (let i = 0; i < beam.data.length; i += 4) if (beam.data[i + 3]) p.data.set(beam.data.subarray(i, i + 4), i);
  }
  put(c, p);
}
export const redraw = scene;

/* ---- next door on both sides, in the order of the row of faces ---- */
const next = [...document.querySelectorAll('.next')],
  row = [...document.querySelectorAll('.who [data-id]')],
  me = row.findIndex(a => a.dataset.id === id);
next.forEach((a, i) => {
  const to = row.at((me + (i ? 1 : -1)) % row.length),
    name = to.textContent;
  a.href = to.href;
  a.dataset.id = to.dataset.id;
  a.lastChild.textContent = i ? `${name} →` : `← ${name}`;
  a.ariaLabel = `Next door: ${name}`;
});
export const doorsTo = next.map(a => a.dataset.id);
let cast = null;
function doors() {
  for (const a of next) {
    const [w, h] = size(a),
      c = a.firstChild;
    if (!w) continue;
    put(c, cut(`room:${a.dataset.id}`, w, h, { f }));
    if (!cast) continue;
    const pack = cast.packs.find(p => p.id === a.dataset.id),
      kind = pack.states.idle[0],
      now = Math.floor((f / SPEED) * pack.fps(kind)) % pack.total(kind);
    a.pet ||= document.createElement('canvas');
    cast.paint(a.pet, pack.W, pack.H, pack.draw(kind, now, pack.dress(pack.wear[0].id, pack.colours?.[0]?.id)));
    c.getContext('2d').drawImage(a.pet, Math.round(w / 2 - pack.feet.x), h - FLOOR - pack.feet.y);
  }
}
/* the neighbours are at home as soon as the player is there, and they are */
export const neighbours = (packs, paint) => {
  cast = { packs, paint };
  doors();
  next.forEach(a => a.classList.add('lit'));
};

/* ---- the wall round all of it ---- */
function front() {
  const r = home.getBoundingClientRect(),
    box = e => {
      const b = e.getBoundingClientRect();
      return [b.left - r.left, b.top - r.top, b.width, b.height].map(v => Math.round(v / u));
    },
    [, y, , h] = box(document.querySelector('.ledge')),
    holes = [...next, stage, ...document.querySelectorAll('.who img')].map(box).filter(b => b[2]);
  put($('front'), landing(Math.round(r.width / u), Math.round(r.height / u), holes, [[0, 9], [y, h]])); // prettier-ignore
}

let was = '';
new ResizeObserver(() => {
  const now = [home.clientWidth, home.clientHeight].join();
  if (was === now) return;
  was = now;
  front();
  scene();
  doors();
}).observe(home);
document.fonts?.ready.then(front);

/* what moves in there moves while somebody can see it */
let seen = true;
new IntersectionObserver(l => (seen = l.at(-1).isIntersecting)).observe(home);
if (!still)
  setInterval(() => {
    if (!seen || document.hidden) return;
    f++;
    if (where !== 'columns') scene();
    doors();
  }, 1000 / SPEED);

/* ---- the buttons for the places ---- */
const KEY = `pixel-mascots-page-${id}.place`,
  buttons = PLACES.map(([to, name]) => {
    const b = Object.assign(document.createElement('button'), { type: 'button', textContent: name });
    b.onclick = () => go(to, true);
    return b;
  });
function go(to, keep) {
  where = to;
  buttons.forEach((b, i) => (b.ariaPressed = String(PLACES[i][0] === to)));
  scene();
  if (!keep) return;
  try {
    localStorage.setItem(KEY, to);
  } catch {
    /* full or blocked: then only until you leave */
  }
}
$('go').append(...buttons);
let last = null;
try {
  last = localStorage.getItem(KEY);
} catch {
  /* blocked */
}
go(PLACES.some(([k]) => k === last) ? last : where);

/* ---- the sky above the house ---- */
const view = document.querySelector('.view');
new ResizeObserver(() => {
  const [w, h] = size(view.parentElement);
  if (view.width !== w || view.height !== h) put(view, outside(w, h, w / 2, home.clientWidth / u / 2 + 6));
}).observe(view.parentElement);
