/* What a picture shows: everybody and everything it needs to tell what happened, with their feet on the ground and the lights on. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { looks } from '../desktop/src/boxes.js';
import { goings, under } from '../desktop/src/moments.js';
import { SHOTS } from '../desktop/src/photographer.js';
import { cast, frame, moveUp, pick, worth } from '../desktop/src/pick.js';
import { ground, round } from '../desktop/src/pictures/cut.js';
import { recordOf } from '../desktop/src/pictures/facts.js';
import { cleanFilm } from '../desktop/main/journal.js';

const PNG = 'data:image/png;base64,iVBORw0KGgo=';
const RUN = {};
/* somebody 40 wide and 30 high, drawn as a plain spot */
const PX = new Uint32Array(1200).fill(9);
const body = (id, x, y = 100) => ({ pet: id, px: PX, w: 40, h: 30, m: [1, 0, 0, 1, x - 20, y - 30], z: 2 });
const who = (id, x, more) => ({ id, x, y: 100, floor: 100, half: 20, high: 30, anim: 'wave', f: 3, good: true, ...more });
const thing = (x, more) => ({ colour: 'blue', wide: 20, tall: 20, m: [1, 0, 0, 1, x - 10, 80], z: 2, ...more });
const at = (t, xs, on, things = []) => ({
  t,
  on: on && { kind: 'group', id: 'goal', by: 'gus', run: RUN, with: Object.keys(xs).filter(id => id !== 'gus'), ...on },
  crew: Object.entries(xs).map(([id, x]) => who(id, x)),
  parts: [...Object.entries(xs).map(([id, x]) => body(id, x)), ...things],
});

test('whoever is in the air over a window still belongs to it, and not to the taskbar far below', () => {
  const lines = [
      { key: 'floor', x0: 0, x1: 1000, y: 900 },
      { key: 'win', x0: 100, x1: 600, y: 400 },
      { key: 'roof', x0: 0, x1: 1000, y: 0, hang: true },
    ],
    w = { surfaces: () => lines, surface: k => lines.find(s => s.key === k) };
  assert.equal(under(w, { on: 'win', x: 300, y: 400 }), 400);
  assert.equal(under(w, { on: '', x: 300, y: 340 }), 400, 'in the middle of a hop');
  assert.equal(under(w, { on: '', x: 800, y: 340 }), 900);
  assert.equal(under(w, { on: '', x: 300, y: 1200 }), 1200, 'below everything');
});

test('the ground in a picture is where they stand, whoever else is falling somewhere', () => {
  assert.equal(ground([who('gus', 0), who('bruno', 0, { y: 60, floor: 400 })]), 100);
  assert.equal(ground([who('gus', 0, { y: 20, floor: 100 }), who('bruno', 0, { y: 60, floor: 400 })]), 100, 'nobody stands');
  assert.equal(ground([]), null);
});

test('the one who kicks, the goal and the ball are in one picture, however far apart they are', () => {
  const things = [thing(900, { key: RUN }), thing(915, { key: RUN })],
    m = at(0, { gus: 100, bruno: 860 }, { key: ['gus', 'bruno'] }, things),
    [near] = moveUp([m], 0),
    x = frame(near);
  assert.deepEqual(x.who.map(c => c.id).sort(), ['bruno', 'gus']);
  assert.ok(x.box[2] - x.box[0] <= 254, `${x.box}`);
  const [a, b] = near.parts.filter(p => p.key).map(p => p.m[4]);
  assert.equal(b - a, 15, 'the ball stays in the net');
  assert.ok(near.crew[0].x < near.crew[1].x, 'and nobody changes places');
});

test('whoever takes part comes along as long as there is room, and is left out when there is none', () => {
  const some = moveUp([at(0, { gus: 100, bruno: 700 }, { key: ['gus'] })], 0);
  assert.equal(frame(some[0]).who.length, 2);
  const many = Object.fromEntries('gus bruno rollo moby brick nook nimbo cobble'.split(' ').map((id, i) => [id, 100 + i * 200])),
    all = frame(moveUp([at(0, many, { key: ['gus'] })], 0)[0]);
  assert.ok(all.who.length >= 5 && all.who.length < 8 && all.who.some(c => c.id === 'gus'), `${all.who.length}`);
  assert.ok(all.box[2] - all.box[0] <= 254);
  /* the words name all of them */
  const pack = id => id in many && { wear: [{ id: 'none' }], secrets: [] },
    store = { pack, nameOf: id => id, scene: () => ({ scene: 'pond' }), world: { together: { nameOf: () => '' } } },
    r = recordOf({ m: at(0, many, {}), at: { who: all.who.map(c => c.id) }, store });
  assert.deepEqual([r.names.length, r.who.length, r.kind], [8, 8, 'together']);
});

test('what a scene says is its picture wins, and its high point wins over that', () => {
  const on = { key: ['gus'] },
    list = [
      at(0, { gus: 100 }, {}),
      at(100, { gus: 100 }, on),
      at(200, { gus: 100 }, { ...on, best: true }),
      at(300, { gus: 100 }, on),
    ];
  assert.equal(pick(list).at, 2);
  assert.equal(pick(list.toSpliced(2, 1)).at, 1);
  assert.ok(worth(list[2]) > worth(list[1]) * 50);
});

test('whoever walks into an easter egg belongs to it, and whoever only watches doesn’t', () => {
  const [gus, bruno, moby] = ['gus', 'bruno', 'moby'].map(id => ({ id })),
    scene = {
      open: true,
      secret: { id: 'bridge' },
      pet: gus,
      guests: [
        { pet: bruno, here: true },
        { pet: moby, here: true },
      ],
      crowd: new Set([moby]),
    };
  gus.scene = scene;
  const [on] = goings({ pets: [gus, bruno, moby] });
  assert.deepEqual(on.with, ['bruno']);
  assert.deepEqual(
    cast({ on, crew: [who('gus', 0), who('bruno', 0), who('moby', 0)] }).map(c => c.id),
    ['gus', 'bruno'],
  );
});

test('a film has all of a scene, from its beginning to its end, and never too many pictures', () => {
  const film = n => [at(-100, { gus: 1 }, null), ...Array.from({ length: n }, (_, i) => at(i * 100, { gus: 1 }, {}))],
    short = round(film(120), 90);
  assert.equal(short.l.length, 120);
  assert.equal(short.l[short.still].t, 8900);
  const long = round(film(900), 400);
  assert.ok(long.l.length <= 240 && long.l.length > 200, `${long.l.length}`);
  assert.equal(long.l[long.still].t, 39900);
  assert.ok(long.l[0].t === 0 && long.l.at(-1).t > 89000);
  const plain = Array.from({ length: 100 }, (_, i) => at(i * 100, { gus: 1 }, null));
  const late = round(film(900), 400, film(900)[600].t).l,
    before = late.filter(m => m.t < film(900)[600].t).length;
  assert.ok(
    late.length <= 240 && before <= 40 && late.length - before > 190,
    'most pictures are of what comes after the music began',
  );
  assert.equal(round(plain, 50).l.length, 51, 'a few seconds when nothing special goes on');
});

test('lights and boxes are read off the page as they look', () => {
  const css = more => ({
    backgroundColor: 'rgba(0, 0, 0, 0)',
    backgroundImage: 'none',
    borderTopWidth: '0px',
    boxShadow: 'none',
    ...more,
  });
  assert.equal(looks(css(), 2), null, 'nothing to see');
  assert.deepEqual(looks(css({ backgroundColor: 'rgb(1, 2, 3)' }), 2), { colour: 'rgb(1, 2, 3)' });
  assert.deepEqual(
    looks(
      css({
        backgroundImage: 'linear-gradient(90deg, rgb(255, 0, 0) 10%, rgba(0, 0, 0, 0) 20px)',
        clipPath: 'polygon(42% 0px, 100% 96%)',
      }),
      2,
    ),
    {
      shade: { kind: 'linear', head: '90deg', stops: [['rgb(255, 0, 0)', '10%'], ['rgba(0, 0, 0, 0)', 10]] }, // prettier-ignore
      cut: [['42%', 0], ['100%', '96%']], // prettier-ignore
    },
  );
  const glow = looks(css({ backgroundImage: 'radial-gradient(50% 95% at 50% 96%, rgb(1, 1, 1), rgb(2, 2, 2) 45%)' }), 2);
  assert.deepEqual([glow.shade.kind, glow.shade.head, glow.shade.stops[0]], ['radial', '50% 95% at 50% 96%', ['rgb(1, 1, 1)']]);
  const bar = looks(
    css({
      borderTopWidth: '4px',
      borderTopStyle: 'solid',
      borderTopColor: 'red',
      boxShadow: 'rgb(0, 0, 0) 0px 0px 0px 2px inset',
    }),
    2,
  );
  assert.deepEqual(bar, { edge: [2, 'red'], shadows: [{ colour: 'rgb(0, 0, 0)', inside: true, at: [0, 0, 0, 1] }] });
});

test('the book keeps how dark it was and what the lights looked like, and nothing that only pretends to be one', () => {
  const look = { shade: { kind: 'linear', stops: [['red', 0], ['blue']] }, cut: [[0, 0], [1, 1]] }, // prettier-ignore
    film = (part, more) => ({
      cuts: [PNG],
      ms: [100],
      still: 0,
      poses: { things: [], frames: [[{ wide: 700, tall: 9.5, m: [1, 0, 0, 1, 0, 0], ...part }]] },
      ...more,
    });
  const good = cleanFilm(film({ look }, { dark: [0.4] }));
  assert.deepEqual([good.dark, good.poses.frames[0][0].look, good.poses.frames[0][0].wide], [[0.4], look, 700]);
  assert.deepEqual(cleanFilm(film({ look }, { dark: ['x', 3] })).dark, [0]);
  for (const bad of [
    { shade: { kind: 'linear' } },
    { shade: { kind: 'url', stops: [['a']] } },
    { cut: 'x' },
    { colour: 'x'.repeat(200) },
  ])
    assert.equal('poses' in cleanFilm(film({ look: bad })), false, JSON.stringify(bad));
});

test('nobody presses the button too early in a scene that says what its picture is', () => {
  const dir = new URL('../player/', import.meta.url),
    says = new Set();
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js'))) {
    let name = '';
    for (const line of fs.readFileSync(new URL(f, dir), 'utf8').split('\n')) {
      name = /^ {2}(\w+): (?:\{|async)/.exec(line)?.[1] || name;
      if (/\bs\.(shot|best|shotWhile)\(/.test(line)) says.add(name);
    }
  }
  const here = SHOTS.filter(id => says.has(id));
  assert.deepEqual(
    SHOTS.filter(id => !here.includes(id)),
    ['chase', 'bird', 'housecall', 'court', 'dragon'], // those say it in a function of their own
  );
});
