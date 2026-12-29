/* The front page: a house with somebody in each room. Everything is drawn in the pixels the mascots are drawn in, and each
   of those is a whole number of pixels of the screen. */
import { room, workshop } from './rooms.js?v=137';
import { OVER, cloud, earth, kerb, outside, plan, roof, shop, street, walls } from './outside.js?v=137';
import { INK, Picture, hash, tones } from './pixels.mjs?v=137';

const $ = id => document.getElementById(id),
  all = q => [...document.querySelectorAll(q)],
  main = document.querySelector('main'),
  root = document.documentElement;

/* ---- how large a pixel is, and how many rooms go beside each other: size.js knows ---- */
let u = 2,
  cols = 0,
  seen = '';
const worlds = new Map();
const put = (canvas, picture) => {
  picture.onto(canvas);
  canvas.style.width = `${picture.w * u}px`;
  canvas.style.height = `${picture.h * u}px`;
  return picture;
};
const once = new Map(),
  kept = (key, make) => once.get(key) || (once.set(key, make()), once.get(key));

function draw() {
  let left;
  ({ u, cols, left } = window.houseSize());
  const f = plan(cols),
    key = [cols, u].join();
  if (key !== seen) {
    seen = key;
    const top = put(
      $('roof'),
      kept(`roof${cols}`, () => roof(cols)),
    );
    $('smoke').style.left = `${(top.smoke.x - OVER) * u}px`;
    put(
      $('walls'),
      kept(`walls${cols}`, () => walls(cols)),
    );
    all('.room').forEach(e =>
      put(
        e.querySelector('canvas'),
        kept(e.dataset.id, () => room(e.dataset.id)),
      ),
    );
    all('.shop').forEach(e =>
      put(
        e.querySelector('canvas'),
        kept(e.dataset.id, () => shop(e.dataset.id, e.dataset.colour)),
      ),
    );
    put($('workshop'), kept('workshop', workshop));
    all('.cloud').forEach((e, i) => put(e, cloud(i * 7 + 1)));
    const soil = kept('earth', () => earth().onto(document.createElement('canvas')).toDataURL());
    root.style.setProperty('--earth', `url(${soil})`);
    for (const w of worlds.values()) if (w.world) w.world.unit = u;
  }
  /* what depends on how long the words are */
  const from = main.getBoundingClientRect().top,
    at = e => e.getBoundingClientRect(),
    wall = at($('street')),
    shops = at($('shops')),
    foot = cols === 4 ? at(document.querySelector('.shop canvas')).bottom : shops.bottom,
    ground = foot - from,
    wide = Math.ceil(main.clientWidth / u);
  const size = [wide, Math.round(ground / u), Math.round((foot - wall.top) / u)].join();
  if (draw.size === size + key) return;
  draw.size = size + key;
  put($('front'), street(f.w, Math.round((foot - wall.top) / u)));
  put($('sky'), outside(wide, Math.round(ground / u), (left + (f.w * u) / 2) / u, f.w / 2));
  put($('kerb'), kerb(wide));
  $('pave').style.top = `${ground}px`;
  $('pave').style.height = `${at($('street')).bottom - foot}px`;
}
draw();
new ResizeObserver(draw).observe(main);
document.fonts?.ready.then(draw);

/* ---- somebody in each room ---- */
const FIRST = {
    cobble: 'marshmallow',
    rollo: 'tap-blep',
    bruno: 'bath',
    gus: 'honk',
    moby: 'spout',
    brick: 'click',
    nimbo: 'wave',
    nook: 'wave',
    dunk: 'bow',
    mop: 'greet',
    lump: 'yawn',
    noodle: 'yawn',
  },
  pets = () => [...worlds.values()].map(w => w.world?.pets[0]).filter(Boolean);
/* who has moved in so far. In some scenes one of the others drops by */
const cast = [];
function moveIn(e, { createMascots }, pack) {
  const id = e.dataset.id,
    floor = e.querySelector('.floor');
  const mascots = createMascots({
    packs: [pack],
    cast,
    key: `pixel-mascots-house-${id}`,
    defaults: {
      pets: [id],
      places: ['room'],
      side: 'middle',
      wander: 'some',
      surprises: 'sometimes',
      season: false,
      snacks: false,
      unlocked: true,
      things: 1,
    },
    places: [{ id: 'room', elements: () => [floor] }],
    t: (key, v = {}) =>
      ({ found: `You found a secret: ${v.name}`, badge: `Achievement: ${v.name}`, ball: 'A ball. Throw it', open: v.name })[
        key
      ] || '',
  });
  /* a setting that changes measures them again, and they have the size of the house */
  mascots.subscribe(() => mascots.world && (mascots.world.unit = u));
  return mascots;
}
/* The player and each of them are files of their own. A room is dark until its file is there, and those further down come
   when you get there */
const near = new Set();
async function enter(e) {
  const id = e.dataset.id;
  let pack;
  try {
    pack = await player.packOf(id);
  } catch {
    e.classList.add('lit');
    return;
  }
  if (!cast.includes(pack)) cast.push(pack);
  let w = worlds.get(id);
  if (!near.has(e) || w?.stop) return;
  const fresh = !w;
  if (fresh) worlds.set(id, (w = moveIn(e, player, pack)));
  w.stop = w.mount(e.querySelector('.layer'));
  w.world.unit = u;
  e.classList.add('lit');
  const p = w.world.pets[0];
  if (fresh && rung && !answered()) answer(e, 300 + hash(worlds.size) * 500);
  else if (fresh && p.pack.anims[FIRST[id]]) p.go(() => p.play(FIRST[id]));
}
const doors = new IntersectionObserver(
  l => {
    for (const { target: e, isIntersecting } of l) {
      const w = worlds.get(e.dataset.id);
      if (isIntersecting) {
        near.add(e);
        enter(e);
      } else {
        near.delete(e);
        w?.stop?.();
        if (w) w.stop = null;
      }
    }
  },
  { rootMargin: '60px' },
);
let player;
import('../dist/parts/player.mjs').then(
  everybody => {
    player = everybody;
    document.head.append(Object.assign(document.createElement('style'), { textContent: player.css }));
    all('.room').forEach(e => doors.observe(e));
  },
  () => all('.room').forEach(e => e.classList.add('lit')),
);

/* ---- the bell ---- */
const ANSWERS = {
    cobble: 'Enter, friend!',
    rollo: 'Who is it?',
    bruno: 'Mhm. Come in.',
    gus: 'HONK!',
    moby: 'Ahoy!',
    brick: 'It’s open!',
    nimbo: 'Hello, hello!',
    nook: 'Password?',
    dunk: 'Do come in!',
    mop: 'Who said that?',
    lump: 'Carry yourself in.',
    noodle: 'I heard you.',
  },
  bell = $('bell'),
  calm = matchMedia('(prefers-reduced-motion: reduce)');
{
  const p = new Picture(13, 14),
    [dark, gold, light] = tones('#e0a63a');
  p.rect(5, 0, 3, 3, INK);
  p.poly([[4, 2], [9, 2], [11, 5], [11, 9], [13, 12], [0, 12], [2, 9], [2, 5]], INK); // prettier-ignore
  p.poly([[5, 3], [8, 3], [10, 5], [10, 10], [11, 11], [2, 11], [3, 10], [3, 5]], gold); // prettier-ignore
  p.rect(4, 4, 1, 6, light);
  p.rect(8, 4, 2, 7, dark);
  p.rect(5, 12, 3, 2, INK);
  const c = p.onto(document.createElement('canvas'));
  c.style.cssText = `width:${p.w * 2}px;height:${p.h * 2}px`;
  c.ariaHidden = 'true';
  bell.prepend(c);
}
/* two notes, quietly. You pressed a bell, so it rings without the sound switch of the other pages */
let air;
function ring() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  air ||= new Audio();
  air.resume();
  [659.3, 523.3].forEach((hz, i) => {
    const t = air.currentTime + 0.02 + i * 0.45;
    for (const [times, loud] of [
      [1, 0.09],
      [2, 0.03],
      [3.01, 0.012],
    ]) {
      // prettier-ignore
      const o = air.createOscillator(),
        g = air.createGain();
      o.frequency.value = hz * times;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(loud, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.3 / times);
      o.connect(g).connect(air.destination);
      o.start(t);
      o.stop(t + 1.4);
    }
  });
}
function answer(e, wait) {
  const p = worlds.get(e.dataset.id)?.world?.pets[0];
  if (!p) return;
  setTimeout(() => {
    if (p.dead || !p.world) return;
    e.querySelector('.hi')?.remove();
    const hi = Object.assign(document.createElement('span'), { className: 'hi', textContent: ANSWERS[e.dataset.id] });
    e.append(hi);
    /* whoever was out comes in first, and the words come along */
    const half = hi.offsetWidth / 2 + 4,
      follow = () => {
        if (!hi.isConnected) return;
        hi.style.left = `${Math.max(half, Math.min(e.clientWidth - half, p.x))}px`;
        requestAnimationFrame(follow);
      };
    follow();
    let last = setTimeout(() => hi.remove(), 8000);
    p.go(() => {
      clearTimeout(last);
      last = setTimeout(() => hi.remove(), 2800);
      return p.act('hello');
    });
  }, wait);
}
/* pressed before anybody has moved in, it is answered as soon as they have */
let rung = 0;
const answered = () => performance.now() - rung > 12000;
bell.onclick = () => {
  if ($('house').getBoundingClientRect().top > innerHeight * 0.6)
    $('house').scrollIntoView({ block: 'start', behavior: calm.matches ? 'auto' : 'smooth' });
  rung = worlds.size ? -Infinity : performance.now();
  ring();
  /* once more from the start, also while it still swings */
  for (const [e, name] of [
    [bell, 'rings'],
    [$('ding'), 'rings'],
  ]) {
    e.classList.remove(name);
    void e.offsetWidth;
    e.classList.add(name);
  }
  all('.room').forEach((e, i) => answer(e, 450 + (i % cols) * 160 + hash(i) * 200));
};
window.house = { pets, worlds };
