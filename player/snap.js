/* Somebody takes a picture of what goes on: the camera is put up beside it, and whoever stands behind it presses the button in a
   way of its own. The light stays at the camera: nothing flashes over the page. Whoever keeps pictures of the stage leaves out
   what has the class `pxm-snap`, and whoever holds the camera. */
import { lerp } from './util.js';
import { holds, lend } from './hands.js';
import { release } from './mischief.js';
import { flash, sketch, until } from './plays.js';
import { middle } from './order.js';

const KEY = {
    k: '#2a1a22',
    a: '#4a4560',
    b: '#6b6588',
    c: '#8d87ab',
    l: '#9fdcff',
    w: '#ffffff',
    r: '#ff5f6d',
    o: '#a06a3a',
    p: '#c08a4e',
  },
  /* from the side: the button on top, the glass in front */
  BODY = [
    '..krrk..kkk....',
    '.kkkkkkkkwwk...',
    'kccccccckkkkk..',
    'kbbbbbbbkaaakk.',
    'kbbkkbbbkaaklk.',
    'kbbkkbbbkaakwk.',
    'kbbbbbbbkaaklk.',
    'kaaaaaaakaaakk.',
    'kkkkkkkkkkkkk..',
  ],
  LEGS = [
    '.....kok.......',
    '.....kok.......',
    '....kopok......',
    '....kokok......',
    '...kok.kok.....',
    '...kok.kok.....',
    '..kok...kok....',
    '..kok...kok....',
    '.kok.....kok...',
    '.kok.....kok...',
    'kok.......kok..',
    'kkk.......kkk..',
  ],
  BRICK = ['kkkkkkkkkkkkkkk', 'keeeeeekeeeeeek', 'kdddddekdddddek', 'kfffffdkfffffdk', 'kkkkkkkkkkkkkkk'],
  CLAY = { k: '#3a1c1c', e: '#e08a6a', d: '#c76a4c', f: '#a65238' };
const CAMERA = sketch(KEY, ...BODY, ...LEGS),
  BOX = sketch(KEY, ...BODY),
  ROW = sketch(CLAY, ...BRICK);
const STONE = sketch(CLAY, '.kkk.', 'keeek', 'kdddk', 'kkkkk'),
  SPARK = sketch({ w: '#ffffff', y: '#ffe168' }, '..y..', '..w..', 'ywwwy', '..w..', '..y..');
const PHONE = sketch({ k: '#17131c', g: '#4a4560', s: '#9fdcff', w: '#ffffff' }, '.kkkk.', 'kggwgk', 'kggggk', 'kggggk', 'kggggk', 'kggggk', '.kkkk.'); // prettier-ignore
const turned = (pic, d) =>
  d > 0 ? pic : { ...pic, px: pic.px.map((_, i) => pic.px[Math.floor(i / pic.w) * pic.w + pic.w - 1 - (i % pic.w)]) };

/* what it plays while it presses, and in which picture of that it does: [animation, picture] */
const PLAYED = {
  gus: ['honk', 9], // so loud that the camera goes off by itself
  moby: ['squirt', 22], // right on the button
  nimbo: ['photo', 39], // he has one himself
};
/* how far behind the camera it stands, in drawn pixels in front of its feet. side: the only one it can turn to */
const GAPS = { gus: 44, moby: 48, cobble: 46, bruno: 46, nook: 36, nimbo: 0, rollo: 50, brick: 34 },
  SIDES = { cobble: -1 },
  OWN = 34, // how far off somebody with a camera of his own stays
  HELD = [34, 15]; // where he holds it then: how far in front of him and how high

const played = async (s, id, f, press) => {
  const p = s.pet,
    done = s.play(id);
  await s._(until(p, () => p.player.id === id && p.player.f >= f, 6000));
  press();
  await done;
};
const WAYS = {
  /* the bird does it */
  async bruno(s, at, press) {
    const u = s.u,
      bird = release(s, s.pet);
    await bird.to([at.x, at.y - 9 * u], 600, 16);
    await s.wait(120);
    await bird.to([at.x, at.y + u], 90, 0);
    press();
    await s.wait(450);
    await bird.back();
  },
  /* one of his stars comes down on the button */
  async cobble(s, at, press) {
    const p = s.pet,
      u = s.u,
      done = s.play('cast');
    await s._(until(p, () => p.player.id === 'cast' && p.player.f >= 25, 6000));
    const x = p.x + p.dir * 58 * p.cell,
      y = p.y - 46 * p.cell,
      star = s.prop(SPARK, x, y, 'pxm-front');
    await s.carry(260, t => star.at(lerp(x, at.x, t), lerp(y, at.y + 2 * u, t * t)));
    star.away(0);
    press();
    await done;
  },
  /* he switches on his own light for it */
  async nook(s, at, press) {
    const p = s.pet;
    s.play('switch');
    await s._(until(p, () => p.player.id === 'switch' && p.player.f >= 10, 6000));
    press();
    await s._(until(p, () => p.player.id !== 'switch' || p.player.f >= 23, 3000));
  },
  /* the last stone lands on the button */
  async brick(s, at, press) {
    const p = s.pet,
      u = s.u,
      [x, y] = [at.x - p.dir * 14 * u, p.y - 6 * u], // out of his hand
      stone = s.prop(STONE, x, y, 'pxm-front');
    p.act('give', { rate: 1.6, item: lend(p.pack, 'nothing') });
    await s.carry(420, t => stone.at(lerp(x, at.x, t), lerp(y, at.y + u, t) - 22 * u * Math.sin(Math.PI * t)));
    press();
    await s.wait(500);
    await s.carry(260, t => stone.at(at.x - p.dir * 8 * u * t, lerp(at.y + u, s.ground.y + u, t * t)));
    stone.down(200);
  },
  /* the tongue is long enough */
  async rollo(s, at, press) {
    const p = s.pet,
      T = p.pack.tongue;
    p.loop(T.open);
    await s.wait(420);
    let out = 0;
    s.line(
      T.colour,
      3 * s.u,
      () => {
        if (out < 0) return null;
        const x = p.x + p.dir * T.at[0] * p.cell,
          y = p.y - T.at[1] * p.cell;
        return [x, y, lerp(x, at.x, out), lerp(y, at.y, out)];
      },
      p,
    );
    await s.carry(150, t => (out = t));
    press();
    await s.wait(90);
    await s.carry(260, t => (out = 1 - t));
    out = -1;
  },
};
const pressed = async (s, at, press) => {
  const p = s.pet;
  setTimeout(() => s.open && press(), 420);
  await s._(p.act('take', { rate: 1.3, item: p.pack.hands && lend(p.pack, 'nothing') }));
};

/* from where to where they need the ground, with everything they have put up on it */
function room(scene, pets) {
  let [a, b] = middle(scene, pets);
  const { left, bottom } = scene.world.layer.getBoundingClientRect(),
    u = scene.u,
    floor = scene.ground.y + bottom - scene.h;
  for (const e of scene.parts) {
    const r = e.getBoundingClientRect();
    if (
      r.width < 6 * u ||
      r.width > 160 * u ||
      r.bottom < floor - 12 * u ||
      r.right < left + a - 90 * u ||
      r.left > left + b + 90 * u
    )
      continue;
    a = Math.min(a, r.left - left);
    b = Math.max(b, r.right - left);
  }
  return [a, b];
}
/* where somebody would stand to take a picture of this scene: { x, d, at }, at the camera. Nothing when there is no room for it */
export function spotFor(p, scene) {
  const ends = room(scene, p.world.pets);
  return Number.isFinite(ends[0]) ? beside(p, ends) : null;
}
/* the same beside whatever is between these two */
export function beside(p, ends) {
  const u = p.world.unit,
    [x0, x1] = p.range(),
    gap = (GAPS[p.pack.id] ?? 30) * u,
    own = p.pack.id === 'nimbo';
  return (
    [-1, 1]
      .map(side => {
        const edge = side < 0 ? ends[0] : ends[1],
          at = edge + side * (own ? OWN : 17) * u;
        return { x: at + side * gap, d: -side, at };
      })
      .filter(q => q.x >= x0 && q.x <= x1 && (!SIDES[p.pack.id] || SIDES[p.pack.id] === q.d))
      .sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0] || null
  );
}
/* s: the stage of whoever takes it. taken(): the moment the button is pressed */
export async function snap(s, { x, d, at }, taken) {
  const p = s.pet,
    { id } = p.pack,
    u = s.u,
    bricks = id === 'brick',
    own = id === 'nimbo';
  await s.walk(x, 'run');
  p.dir = d;
  p.loop(p.pick('quiet'));
  const parts = [];
  const prop = (pic, low) => {
    const e = s.prop(turned(pic, d), at, s.ground.y + u - low * u, 'pxm-stands pxm-snap');
    parts.push(e);
    return e;
  };
  let high = CAMERA.h;
  if (bricks) {
    /* he builds what it stands on */
    high = ROW.h * 2 + BOX.h;
    for (const [i, pic] of [ROW, ROW, BOX].entries()) {
      const y = s.ground.y + u - i * (ROW.h - 1) * u,
        e = prop(pic, i * (ROW.h - 1)),
        from = 12 * u;
      p.act('give', { rate: 1.6, item: p.pack.hands && lend(p.pack, 'nothing') });
      await s.carry(260, t => {
        e.at(at - d * from * (1 - t), lerp(s.ground.y - 6 * u, y, t) - 9 * u * Math.sin(Math.PI * t));
      });
      e.at(at, y);
      s.sound('tick', { loud: 0.4 });
      await s.wait(140);
    }
  } else if (!own) await prop(CAMERA, 0).up(380);
  const top = { x: at - d * 4 * u, y: s.ground.y + u - (high - 1) * u };
  let done = false;
  const press = () => {
    if (done || !s.open) return;
    done = true;
    s.sound('camera');
    if (own) flash(s, p.x + d * HELD[0] * p.cell, p.y - HELD[1] * p.cell);
    else flash(s, at + d * 8 * u, top.y + 4 * u);
    taken();
  };
  const way = WAYS[id] || (PLAYED[id] ? (z, _, go) => played(z, ...PLAYED[id], go) : pressed);
  await s.wait(200);
  await way(s, top, press);
  press();
  p.loop(p.pick('quiet'));
  await s.wait(300);
  await s.all(parts.reverse().map((e, i) => s.wait(i * 90).then(() => e.down(300))));
}
/* somebody holds a phone out in front, and the others come and stand beside it. taken(): the moment it does. there: they stand there already.
   Gus has a way of his own for it, everybody else holds it up like anything they show around */
export async function selfie(s, l, taken, there = false) {
  const p = s.pet,
    own = p.pack.anims.selfie;
  if (!there) await s.gather(l, 0);
  s.each(l, z => {
    z.dir = Math.sign(p.x - z.x) || 1;
    z.loop(z.pick('party'));
  });
  await s.wait(500);
  if (!own) return holding(s, taken);
  const done = s.play('selfie');
  await s._(until(p, () => p.player.id === 'selfie' && p.player.f >= p.pack.intro('selfie') + 43, 9000));
  taken();
  await done;
}
async function holding(s, taken) {
  const p = s.pet;
  await s._(p.act('take', { rate: 1.6, item: p.pack.hands && lend(p.pack, 'phone for a selfie', PHONE) }));
  await s.wait(500);
  const [x, y] = holds(p);
  s.sound('camera');
  flash(s, x, y - 3 * p.cell);
  taken();
  await s.wait(700);
}
