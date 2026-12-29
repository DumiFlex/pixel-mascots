/* Moby's secrets that need more than one animation. Each gets the stage described in player/scene.js; u is one drawn pixel. */
const rnd = n => Math.random() * n, smooth = t => t * t * (3 - 2 * t);
const HIGH = 36;                                                                     // from the middle of a picture down to his belly
const DROPS = ['#8fd6ff', '#5b9bec', '#fff'];
const HIT = 27000 / 16;                                                               // when he comes down in 'smash'

const SCENES = {
  /* he sings every night, and nobody ever answers. Tonight somebody does */
  lonely: async s => {
    const p = s.pet, u = s.u, on = s.ground, note = (x, y, big) => s.bit(x, y, { text: '♪', color: big ? '#b9c6ff' : '#8fd6ff', size: big ? 30 : 15, to: [[-10, -26, 1], [6, -60, 0]], ms: 1500 });
    await s.walk(s.inside(p.x, 60)); s.shade(.35); await s.play('song'); s.set('stare'); await s.wait(700); s.set('sink'); await s.wait(1500);
    const T = 7000, y = Math.max(s.screen.y0 + 30 * u, on.y - 158 * u), v = s.sky(y, 75 * u), big = s.actor('song', T, t => ({ x: lerp(v.x1 + 210 * u, v.x0 - 210 * u, t), y: y + 8 * Math.sin(t * 9), fade: .5 * Math.min(1, t * 6, (1 - t) * 6), cut: [v.x0, v.x1] }), { colour: 'abyss', outfit: 'plain' }, 3.4);
    await s.wait(T * .34); s.shake(4); for (let i = 0; i < 4; i++) { note(lerp(v.x0, v.x1, .62 - i * .1), y + 20 * u, true); await s.wait(260); } s.set('knock'); await s.wait(900); const mine = s.play('song'); for (let i = 0; i < 3; i++) { note(p.x + p.dir * 24 * u, on.y - 26 * u); await s.wait(420); } await mine; await big; s.shade(0); await s.play('hearts');
  },
  /* he does not get angry often, and he is sorry afterwards */
  angry: async s => {
    const p = s.pet, u = s.u, cloud = () => { for (let i = 0; i < 12; i++) s.bit(p.x + (rnd(2) - 1) * 22 * u, p.y - rnd(30 * u), { color: ['#8fd873', '#58b947', '#ffffff'][i % 3], size: 4 + rnd(4) * u, to: [[(rnd(2) - 1) * 14 * u, -4 - rnd(12) * u, 0]], ms: 350 + rnd(300) }); };
    const smash = async () => { const done = s.play('smash'); await s.wait(HIT); s.shake(9); await done; };
    s.set('stare'); await s.wait(400); s.say('Somebody ate my last shrimp.', 2600); await s.wait(1800); await s.play('tantrum'); cloud(); p.costume('giant'); s.set('stare'); await s.wait(500);
    s.say('MOBY SMASH.', 2200); await smash(); await smash(); s.set('stare'); await s.wait(700); cloud(); p.costume(); await s.wait(900); s.say('It was me. I ate it.', 4000); await s.play('sink');
  },
  /* something is parked up there, and it does not leave before it has heard a song */
  probe: async s => {
    const p = s.pet, u = s.u, on = s.ground, back = p.x; await s.walk(s.inside(p.x, 110)); s.shade(.45); s.set('stare'); await s.wait(500); const k = 1.7, x = p.x, top = s.screen.y0, y = Math.max(top + 34 * u, on.y - 92 * u), T = 11500;
    const ship = s.actor('probe', T, t => ({ x, y: lerp(top - 60 * u, y, smooth(Math.min(1, t * 6))) - (y - top + 80 * u) * smooth(Math.max(0, (t - .85) / .15)) + 2 * u * Math.sin(t * 40) }), {}, k);
    const beam = (c, up) => { for (let i = 0; i < 5; i++) s.bit(x + (i % 2 ? 3 : -3) * u, up ? on.y - 30 * u : y + 16 * u, { color: c, size: 2.4 * u, to: [[0, (up ? -1 : 1) * (on.y - y - 46 * u), .2]], ms: 700, delay: i * 90 }); };
    await s.wait(2200); beam('#6cc4ec'); await s.wait(900); s.set('ponder'); beam('#ff9d4d'); await s.wait(900);
    const mine = s.play('song'); for (let i = 0; i < 6; i++) { s.bit(x + (i % 2 ? 9 : -9) * u, on.y - 32 * u, { text: '♪', color: ['#ffd166', '#a9e0ff', '#ff9db0'][i % 3], size: 18, to: [[(i % 2 ? 6 : -6) * u, -34 * u, .2]], ms: 1200 }); await s.wait(420); }
    await mine; beam('#8fdc95'); await ship; s.shade(0); s.say('It only wanted to hear the song.', 4000); await s.play('proud'); await s.walk(back);
  },
  /* once a year they do it when nobody looks */
  sky: async s => {
    const p = s.pet, u = s.u, on = s.ground, back = p.x, tall = on.y - s.screen.y0, y = Math.max(s.screen.y0 + 46 * u, s.down(.42)), v = s.sky(y); p.dir = -1; s.shade(.55); s.set('stare'); for (let i = 0; i < 26; i++) { const q = s.above(); s.bit(q.x, lerp(q.y, on.y, rnd(.8)), { color: ['#ffffff', '#ffe9a0', '#a9e0ff'][i % 3], size: 2 + rnd(3), to: [[0, 0, .2], [0, 0, 1], [0, 0, 0]], ms: 9000 + rnd(4000), delay: rnd(1500) }); }
    [['abyss', 1.5, -.05, 0], ['beluga', .8, .42, 300], ['orca', 1, -.28, 1500], ['mint', .55, .42, 3600], ['coral', .5, .56, 5200], ['narwhal', .9, -.16, 3900]].forEach(([colour, z, h, late], i) => { const w = 60 * z * u, T = 8500 + late; s.actor('fly', T, t => { const q = Math.max(0, (t * T - late) / (T - late)); return { x: lerp(v.x1 + w, v.x0 - w, q), y: y + (h - .1) * tall * .8 + 6 * u * Math.sin(q * 9 + i), fade: .95 }; }, { colour, outfit: 'plain' }, z); });
    await s.wait(2300); await s.play('takeoff'); const x0 = p.x, y0 = p.y; s.show(x0, y0); s.set('fly'); await s.carry(Math.max(2600, (x0 - v.x0) * 5), t => { p.x = lerp(x0, v.x0 - 60 * u, t); p.y = lerp(y0, y + tall * .14, smooth(Math.min(1, t * 1.6))); }); s.hide(); await s.wait(1900); s.shade(.25);
    s.show(v.x1 + 60 * u, y); p.dir = -1; s.set('fly'); await s.carry(Math.max(2600, (v.x1 - back) * 5), t => { p.x = lerp(v.x1 + 60 * u, back, t); p.y = lerp(y, on.y, smooth(Math.max(0, t * 1.5 - .5))); }); s.land(on, back); await s.play('touchdown'); s.shade(0); s.say('Do not tell the goose.', 4000); await s.play('proud');
  },
  /* pop every bubble before they get away */
  pop: async s => {
    const p = s.pet, u = s.u, on = s.ground, n = 6; let hits = 0; await s.walk(s.inside(p.x, 110)); const x0 = p.x + p.dir * 24 * u, all = [], top = s.screen.y0, air = s.play('bubbles');
    for (let i = 0; i < n; i++) { await s.wait(420); const dx = (rnd(2) - 1) * 130, r = i % 3; all.push(s.actor('bubble' + r, 7500, t => ({ x: s.inside(x0 + dx * smooth(t) + 12 * Math.sin(t * 14 + i), 24), y: on.y - 14 * u - (on.y - top + 20) * t * .96, fade: Math.min(1, t * 14, (1 - t) * 10) }), { onclick: at => { hits++; s.burst(at.x, at.y, DROPS, 9, 34, 4); return true; } })); }
    await air; s.set('stare'); await s.all(all); if (hits < n) { s.say(hits ? `${hits} of ${n}. The rest got away.` : 'Those were my best bubbles.', 3500); await s.play('sink'); return; }
    s.found(); s.say('All of them. I am a little bit proud.', 4000); await s.play('proud');
  },
  wall: async s => { s.pet.dir = s.wall; await s.play('dizzy'); s.say('There is glass here. There is always glass.', 3500); await s.play('knock'); },
  space: async s => { s.say('It is just like the sea. But nobody has shrimp.', 4000); await s.play('starry'); await s.play('balloon'); },
};
/* When he takes to the air and it goes wrong, see `mishap` in ../README.md */
const MISHAP = async s => {
  const p = s.pet, u = s.u;
  await s.play('takeoff'); await s.soar('fly', { up: 90, big: 'leak' }); await s.play('leak');
  /* round the room until he is empty: three rounds, each a smaller one */
  const { x: x0, y: y0 } = p, { x0: a, x1: b, y0: top } = p.view, low = s.ground.y - 26 * u, high = Math.min(y0, top + 70 * u), r = 40 * u, wide = Math.max(0, Math.min(150 * u, (b - a) / 2 - r)), mid = Math.max(a + r + wide, Math.min(b - r - wide, x0)), my = (low + high) / 2, tall = Math.min(70 * u, Math.max(0, (low - high) / 2)), k0 = -p.dir;
  p.play('whizz', { stay: [83, 83] });
  await s.carry(5250, t => { const k = smooth(Math.min(1, t * 5)), w = 1 - .45 * t, q = t * Math.PI * 6.5; p.x = x0 + (mid + k0 * wide * w * Math.sin(q) - x0) * k; p.y = y0 + (my - tall * w * Math.sin(q * .73 + 1) - y0) * k; });
  await s.descend('flop', { stay: [40, 47], fast: 110 });
  s.sound('splat'); await s.play('refill');
};
