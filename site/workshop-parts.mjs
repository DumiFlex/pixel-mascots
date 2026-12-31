/* A mascot put together from parts: a body, ears, a face, arms, feet, a tail and three colours. It is drawn anew for every
   pose, so each animation has pictures of its own. draw(choice, pose) gives one picture, parts(choice) all that a mascot needs. */
import { Picture, mix } from './pixels.mjs?v=139';

export const CELL = [72, 72];
const MID = 36,
  FLOOR = 68,
  DARK = '#1c1230';

export const PARTS = {
  body: { name: 'Body', of: { round: 'Round', egg: 'Egg', pear: 'Pear', box: 'Robot', tall: 'Tall', ghost: 'Ghost', slime: 'Slime' } },
  top: { name: 'On top', of: { cat: 'Cat ears', bear: 'Bear ears', bunny: 'Long ears', horns: 'Horns', sprout: 'Leaves', antenna: 'Antenna', tuft: 'Tuft', none: 'Nothing' } }, // prettier-ignore
  eyes: { name: 'Eyes', of: { shiny: 'Shiny', dots: 'Dots', big: 'Big', one: 'Only one', visor: 'Screen' } },
  mouth: { name: 'Mouth', of: { smile: 'Smile', cat: 'Cat', fang: 'Fang', beak: 'Beak', none: 'None' } },
  arms: { name: 'Arms', of: { arms: 'Arms', wings: 'Wings', none: 'None' } },
  feet: { name: 'Feet', of: { feet: 'Feet', legs: 'Legs', none: 'None' } },
  tail: { name: 'Tail', of: { none: 'None', cat: 'Long', fluffy: 'Fluffy', spikes: 'Dragon', stub: 'Short' } },
  skin: { name: 'Pattern', of: { belly: 'Light belly', spots: 'Spots', stripes: 'Stripes', plain: 'Plain' } },
};
/* main, second, and the light one */
export const COLOURS = {
  peach: ['#f59a6b', '#c65a48', '#ffe9c9'],
  mint: ['#63c79a', '#2f8674', '#eafbd8'],
  sky: ['#62aee6', '#3567b0', '#e6f6ff'],
  plum: ['#9a78d6', '#5f479f', '#f3e4ff'],
  sun: ['#f7c948', '#d5862b', '#fff6d3'],
  rose: ['#ee7f9d', '#b34470', '#ffe6ea'],
  coal: ['#565a73', '#33364d', '#d8dcec'],
  snow: ['#eceaf2', '#a9a8c4', '#ffffff'],
};
export const FIRST = { body: 'egg', top: 'cat', eyes: 'shiny', mouth: 'cat', arms: 'arms', feet: 'feet', tail: 'cat', skin: 'belly', colours: COLOURS.peach, cheeks: true }; // prettier-ignore

/* half as wide and as high as it is, and the width at a height from -1 (its top) to 1 */
const BODY = {
  round: [15, 14, y => (1 - Math.abs(y) ** 2.3) ** (1 / 2.3)],
  egg: [14, 16, y => (1 - Math.abs(y) ** 2.4) ** (1 / 2.4) * (0.93 + y * 0.09)],
  pear: [16, 16.5, y => (1 - Math.abs(y) ** 2.6) ** (1 / 2.6) * (0.82 + 0.2 / (1 + Math.exp(-7 * (y - 0.05))))],
  box: [14.5, 13.5, y => (1 - Math.abs(y) ** 9) ** (1 / 9)],
  tall: [11.5, 18, y => (1 - Math.abs(y) ** 4) ** (1 / 4)],
  ghost: [14, 16.5, y => (y < -0.1 ? (1 - Math.abs((y + 0.1) / 0.9) ** 2.2) ** (1 / 2.2) : 1 + (y + 0.1) * 0.06)],
  slime: [17, 12, y => (y < 0.7 ? (1 - Math.abs((y - 0.7) / 1.7) ** 2) ** 0.55 : 1 - ((y - 0.7) / 0.3) ** 3 * 0.12)],
};
const bottomless = c => c.body === 'ghost' || c.body === 'slime';
const STAND = { up: 0, tall: 1, wide: 1, lean: 0, eyes: 'open', mouth: 'shut', arms: [[-3, 8], [3, 8]], feet: [[0, 0], [0, 0]], tail: 0, wave: 0 }; // prettier-ignore

function draw(c, pose = {}) {
  const p = { ...STAND, ...pose },
    [main, second, light] = c.colours,
    g = new Picture(...CELL),
    ink = mix(main, DARK, 0.76),
    ink2 = mix(second, DARK, 0.7),
    three = k => [mix(k, '#3a1f58', 0.26), k, mix(k, '#fff4d6', 0.34)],
    [m0, m1, m2] = three(main),
    [s0, s1, s2] = three(second),
    [rx0, ry0, wide] = BODY[c.body],
    rx = rx0 * p.wide,
    ry = ry0 * p.tall,
    foot = bottomless(c) ? 0 : { feet: 3, legs: 7, none: 0 }[c.feet],
    leg = Math.round(foot * (p.tall < 0.85 ? 0.45 : 1)),
    floor = FLOOR - p.up,
    cy = floor - leg - ry,
    cx = MID + p.lean * 0.4,
    /* the higher up, the further it leans */
    off = y => Math.round(p.lean * Math.max(0, (cy + ry * 0.4 - y) / (ry * 1.4))),
    inside = (x, y, less = 0) => {
      const ny = (y + 0.5 - cy) / (ry - less);
      if (Math.abs(ny) > 1) return false;
      let half = wide(ny) * rx - less;
      if (c.body === 'ghost' && ny > 0.76) {
        const k = Math.sin((x - cx) * 0.72 + p.wave) * 0.5 + 0.5;
        if (y + 0.5 > floor - k * 4) return false;
      }
      return Math.abs(x + 0.5 - cx - off(y)) <= half;
    },
    /* a round blob with light from the upper left */
    blob = (x, y, a, b, [d, e, f]) => t => {
      for (let j = Math.floor(y - b); j <= y + b; j++)
        for (let i = Math.floor(x - a); i <= x + a; i++) {
          const u = (i + 0.5 - x) / a,
            v = (j + 0.5 - y) / b;
          if (u * u + v * v <= 1) t.put(i, j, u * 0.5 + v * 0.8 > 0.5 ? d : u * 0.6 + v * 0.8 < -0.55 ? f : e);
        }
    },
    rows = (x, y, art, pal) => t => t.art(Math.round(x), Math.round(y), art, pal),
    flip = art => art.map(r => [...r].reverse().join('')),
    topY = cy - ry,
    hx = cx + off(topY);

  /* ---- the tail, behind everything ---- */
  if (c.tail !== 'none' && !(c.body === 'ghost')) {
    const x = cx - rx + 2,
      y = floor - leg - 5,
      w = Math.round(p.tail);
    if (c.tail === 'cat')
      g.part(t => {
        for (let k = 0; k <= 14; k++) {
          const u = k / 14,
            a = x - Math.sin(u * 2.2) * 9 - u * w * 0.6,
            b = y - u * 15 + Math.sin(u * Math.PI) * 4;
          t.rect(a - 1, b - 1, 4, 4, k > 10 ? s1 : m1);
          t.rect(a - 1, b - 1, 1, 3, k > 10 ? s2 : m2);
        }
      }, ink);
    if (c.tail === 'fluffy') {
      g.part(blob(x - 5 - w * 0.4, y - 5, 7, 9, [m0, m1, m2]), ink);
      blob(x - 6 - w * 0.6, y - 9, 4.6, 4.6, [mix(light, second, 0.3), light, light])(g);
    }
    if (c.tail === 'stub') g.part(blob(x - 1 - w * 0.3, y - 2, 4.5, 4.5, three(light)), ink);
    if (c.tail === 'spikes')
      g.part(t => {
        for (let k = 0; k <= 12; k++) {
          const u = k / 12,
            r = 5 - u * 3.6;
          t.ell(x - u * 12, y + 1 - u * u * (6 + w), r, r, u > 0.5 ? m2 : m1);
        }
        t.poly([[x - 11, y - 5 - w], [x - 17, y - 9 - w], [x - 15, y - 2 - w]], s1); // prettier-ignore
      }, ink);
  }
  if (c.tail === 'spikes' && c.body !== 'ghost')
    for (let k = 0; k < 3; k++) {
      const y = Math.round(cy - ry * 0.45 + k * ry * 0.45),
        x = cx + off(y) - wide((y - cy) / ry) * rx;
      g.part(t => t.poly([[x + 2, y - 3], [x - 4, y], [x + 2, y + 3]], s1), ink2); // prettier-ignore
    }

  /* ---- what is on its head, the far one first ---- */
  const E = {
      cat: ['.a.......', '.aa......', '.aab.....', '.aabb....', '.asbbb...', 'aassbbb..', 'aassbbbb.', 'aasssbbbb', 'abssbbbbb', 'abbbbbbbb', 'bbbbbbbbb'],
      bear: ['..aaaa..', '.aabbbb.', 'aabssbbb', 'abssssbc', 'abssssbc', 'bbssssbc', 'bbbssbbc', 'bbbbbbbc'],
      bunny: ['...aab.', '..aabbb', '.aabsbb', '.aabsbb', '.absssb', '.absssb', '.absssb', '.absssb', '.absssb', '.absssb', '.absssb', '.absssb', '.abbssb', '.abbsbb', '.abbbbb', '.bbbbbb', '..bbbbb'], // prettier-ignore
      horns: ['w......', 'ww.....', 'wwx....', '.wwx...', '.wwxx..', '.wwwxx.', '..wwwxx', '..wwwxx', '...wwxx'],
    }[c.top],
    pal = { a: m2, b: m1, c: m0, s: mix(second, light, 0.35), w: '#fff6e0', x: '#dcc6a6' },
    droop = { sad: 3, sleep: 3, fall: -1 }[p.mood] || 0;
  if (E) {
    const w = E[0].length,
      sp = { cat: 0.66, bear: 0.8, bunny: 0.42, horns: 0.66 }[c.top] * rx,
      deep = { cat: 6, bear: 5, bunny: 5, horns: 4 }[c.top] + (c.body === 'box' ? -2 : c.body === 'pear' ? 2 : c.body === 'slime' ? 2 : 0),
      y = topY + deep - E.length + droop;
    g.part(rows(hx - sp - w / 2, y, E, pal), c.top === 'horns' ? ink2 : ink);
    g.part(rows(hx + sp - w / 2, y, flip(E), pal), c.top === 'horns' ? ink2 : ink);
  }
  if (c.top === 'sprout')
    g.part(
      rows(hx - 7, topY - 8 + droop, ['.lll......LL..', 'lllll...LLLLL.', 'lllLll.LLLLLd.', '.llLLl.LLLddd.', '..lLLLdLddd...', '......d.......', '......d.......', '......d.......', '......dd......'], { l: '#a9e07a', L: '#6fbf5a', d: '#3f8449' }),
      '#24492f',
    ); // prettier-ignore
  if (c.top === 'antenna') {
    const x = Math.round(hx + (p.tail || 0) * 0.5);
    g.part(t => t.line([[hx, topY + 2], [x, topY - 6 + droop]], '#b9bfd2'), ink); // prettier-ignore
    g.part(blob(x + 0.5, topY - 8 + droop, 3, 3, three(p.mood === 'sleep' ? '#8f93a8' : light)), ink2);
  }
  if (c.top === 'tuft')
    g.part(rows(hx - 6, topY - 6 + droop, ['...a.....', '...ab..a.', '.a.abb.ab', '.aabbbabb', '..abbbbbb', '...bbbbbb', '....bbbb.', '....bbbb.'], { a: s2, b: s1 }), ink2); // prettier-ignore

  /* ---- arms: a line from the shoulder to the hand ---- */
  const shoulder = side => {
      const y = cy + ry * (c.body === 'tall' ? 0 : 0.12);
      return [cx + off(y) + side * (wide((y - cy) / ry) * rx - (side > 0 ? 1.5 : 2.5)), y];
    },
    hand = i => {
      const [x, y] = shoulder(i ? 1 : -1);
      return [x + p.arms[i][0], Math.min(floor - 2, y + p.arms[i][1])];
    },
    arm = i => {
      const [x, y] = shoulder(i ? 1 : -1),
        [a, b] = hand(i);
      if (c.arms === 'arms')
        g.part(t => {
          for (let k = 0; k <= 12; k++) t.ell(x + ((a - x) * k) / 12, y + ((b - y) * k) / 12, 2.1, 2.1, i ? m1 : m0);
          blob(a, b, 2.6, 2.6, i ? [m0, m1, m2] : [m0, m0, m1])(t);
        }, ink);
      if (c.arms === 'wings') {
        const side = i ? 1 : -1,
          lift = Math.max(-12, Math.min(8, p.arms[i][1] - 2));
        g.part(t => {
          t.poly([[x - side, y - 4], [x + side * 9, y - 4 + lift], [x + side * 10, y + 1 + lift], [x + side * 7, y + 3 + lift * 0.6], [x + side * 5, y + 6 + lift * 0.4], [x - side, y + 5]], i ? s1 : s0); // prettier-ignore
          t.line([[x, y - 3], [x + side * 8, y - 3 + lift]], i ? s2 : s1); // prettier-ignore
        }, ink2);
      }
    },
    step = i => {
      if (!foot || c.feet === 'none') return;
      const x = cx + (i ? rx * 0.42 : -rx * 0.5) + p.feet[i][0],
        y = floor - p.feet[i][1];
      if (c.feet === 'legs')
        g.part(t => t.rect(x - 2, Math.min(y - 4, floor - leg - 3), 4, Math.max(2, y - 2 - Math.min(y - 4, floor - leg - 3)), i ? m1 : m0), ink); // prettier-ignore
      g.part(t => {
        t.rect(x - 3, y - 4, 7, 4, i ? s1 : s0);
        t.rect(x - 2, y - 5, 4, 1, i ? s1 : s0);
        t.rect(x - 2, y - 4, 4, 1, i ? s2 : s1);
        t.rect(x - 3, y - 1, 7, 1, s0);
      }, ink2);
    };
  arm(0);
  step(0);
  step(1);

  /* ---- the body ---- */
  g.part(t => {
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
      for (let x = Math.floor(cx - rx - 14); x <= cx + rx + 14; x++) {
        if (!inside(x, y)) continue;
        const u = (x + 0.5 - cx - off(y)) / rx,
          v = (y + 0.5 - cy) / ry,
          sum = u * 0.55 + v * 0.75;
        t.put(x, y, !inside(x + 2, y + 2) || sum > 0.86 ? m0 : !inside(x - 2, y - 2) && sum < -0.3 ? m2 : m1);
      }
  }, ink);
  const on = (x, y, k) => inside(x, y, 1) && g.put(x, y, k);
  if (c.skin === 'belly') {
    const [bx, by, a, b] = [cx + 1.5, cy + ry * 0.62, rx * 0.62, ry * 0.5];
    for (let y = Math.floor(by - b); y <= by + b; y++)
      for (let x = Math.floor(bx - a); x <= bx + a; x++) {
        const u = (x + 0.5 - bx) / a,
          v = (y + 0.5 - by) / b;
        if (u * u + v * v <= 1) on(x, y, u * 0.5 + v * 0.6 > 0.55 ? mix(light, main, 0.42) : light);
      }
  }
  if (c.skin === 'spots')
    for (const [u, v, r] of [[-0.62, -0.42, 2.6], [-0.5, 0.42, 3.2], [0.62, 0.6, 2.6], [-0.12, 0.72, 1.8], [-0.12, -0.78, 1.9]]) // prettier-ignore
      for (let y = -4; y <= 4; y++)
        for (let x = -4; x <= 4; x++)
          if (x * x + y * y <= r * r) on(Math.round(cx + u * rx + x), Math.round(cy + v * ry + y), x + y > r ? s0 : s1);
  if (c.skin === 'stripes')
    for (const v of [-0.55, -0.15, 0.25, 0.62])
      for (let k = 0; k < rx * 0.62; k++) {
        const y = Math.round(cy + v * ry + k * 0.22),
          x = Math.round(cx + off(y) - wide(v) * rx + 1 + k);
        on(x, y, s1);
        if (k < rx * 0.42) on(x, y + 1, s1);
      }

  /* ---- the face. It looks to the right ---- */
  const fy = Math.round(cy - ry * { round: 0.12, egg: 0.24, pear: 0.36, box: 0.14, tall: 0.44, ghost: 0.26, slime: -0.02 }[c.body]),
    fx = Math.round(cx + off(fy) + 3),
    near = c.body === 'tall' ? 4 : 5,
    black = '#231733',
    line = mix(main, DARK, 0.8),
    at = [fx - near, fx + near - 1],
    shut = (x, y, w = 4) => {
      if (p.eyes === 'happy') {
        g.rect(x - 1, y + 1, 1, 1, line);
        g.rect(x, y, w - 2, 1, line);
        g.rect(x + w - 2, y + 1, 1, 1, line);
      } else {
        g.rect(x - 1, y, 1, 1, line);
        g.rect(x, y + 1, w - 2, 1, line);
        g.rect(x + w - 2, y, 1, 1, line);
      }
    },
    closed = p.eyes === 'shut' || p.eyes === 'happy',
    down = p.eyes === 'down' ? 1 : 0;
  let boxes = [];
  if (c.eyes === 'visor') {
    g.part(t => t.rect(fx - 9, fy - 4, 17, 9, '#1f2440'), ink);
    g.rect(fx - 8, fy - 4, 15, 1, '#343c66');
    const glow = '#7df3e1';
    for (const x of at)
      if (p.eyes === 'happy') g.art(x - 2, fy - 1, ['.gg.', 'g..g'], { g: glow });
      else if (p.eyes === 'shut') g.rect(x - 2, fy + 1, 4, 1, glow);
      else if (p.eyes === 'sad') g.art(x - 2, fy - 1, x < fx ? ['..gg', 'gggg', 'gggg'] : ['gg..', 'gggg', 'gggg'], { g: glow });
      else g.rect(x - 1, fy - 2 + down, 3, p.eyes === 'wide' ? 5 : 4, glow);
    boxes = at.map(x => [x - 2, fy - 3, 5, 6]);
  } else if (c.eyes === 'one') {
    if (closed) shut(fx - 3, fy, 9);
    else {
      g.part(t => t.ell(fx, fy, 5.4, 5, '#ffffff'), line);
      g.ell(fx + 1, fy + down, 2.6, 2.8, second);
      g.rect(fx + 1, fy - 1 + down, 2, 3, black);
      g.rect(fx, fy - 2 + down, 1, 2, '#ffffff');
      if (p.eyes === 'sad') g.rect(fx - 5, fy - 6, 11, 3, m1), g.rect(fx - 4, fy - 4, 9, 1, line);
    }
    boxes = [[fx - 4, fy - 4, 9, 9]];
  } else
    for (const x of at) {
      if (closed) {
        shut(x - 1, fy, 5);
        continue;
      }
      const sad = p.eyes === 'sad',
        big = p.eyes === 'wide' ? 1 : 0;
      if (c.eyes === 'dots') {
        g.rect(x, fy - 1 - big + down, 2, 3 + big, black);
        g.put(x, fy - 1 - big + down, '#ffffff');
        boxes.push([x - 1, fy - 2, 4, 5]);
      } else if (c.eyes === 'shiny') {
        g.art(x - 1, fy - 3 - big + down, big ? ['.kk.', 'kwwk', 'kwwk', 'kkkk', 'kkkk', 'kkvk', '.vv.'] : ['.kk.', 'kwwk', 'kwkk', 'kkkk', 'kkvk', '.vv.'], { k: black, w: '#ffffff', v: mix(second, black, 0.35) }); // prettier-ignore
        boxes.push([x - 2, fy - 4, 6, 8]);
      } else {
        g.part(t => t.ell(x + 0.5, fy - big, 2.9, 3.4 + big, '#ffffff'), line);
        g.rect(x + 1, fy - 1 + down, 2, 3, black);
        boxes.push([x - 2, fy - 3, 6, 7]);
      }
      if (sad) {
        const l = x < fx;
        g.rect(x - 2, fy - 5, 6, 1, l ? m1 : m1);
        g.art(x - 2, fy - 5, l ? ['...kk', '.kk..', 'k....'] : ['kk...', '..kk.', '....k'], { k: line });
      }
    }
  if (c.cheeks && c.eyes !== 'visor') {
    const pink = mix(main, '#ff5f7e', 0.42);
    for (const x of [fx - near - 4, fx + near + 2]) for (const [i, j] of [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]) on(x + i, fy + 4 + j, pink); // prettier-ignore
  }
  const my = fy + (c.eyes === 'visor' ? 7 : 5),
    open = p.mouth === 'open' || p.mouth === 'wide',
    tongue = '#f0728a';
  if (c.mouth === 'beak')
    open
      ? g.part(t => t.art(fx - 1, my - 2, ['yyyyy..', 'yyyyyyy', '.rrrr..', '.yyyy..'], { y: '#f7b63e', r: '#a8324a' }), line)
      : g.part(t => t.art(fx - 1, my - 1, ['yyyyy..', 'yyyyyyy', 'YYYY...'], { y: '#f7b63e', Y: '#d98a26' }), line);
  else if (c.mouth !== 'none' || open) {
    if (open)
      p.mouth === 'wide'
        ? g.art(fx - 3, my - 1, ['kkkkkk', 'krrrrk', 'krrrrk', 'kttttk', '.kkkk.'], { k: line, r: '#8f2740', t: tongue })
        : g.art(fx - 2, my, ['kkkk', 'krrk', 'kttk', '.kk.'], { k: line, r: '#8f2740', t: tongue });
    else if (p.mouth === 'sad') g.art(fx - 2, my + 1, ['.kk.', 'k..k'], { k: line });
    else if (c.mouth === 'cat') g.art(fx - 3, my - 1, ['..kk..', 'k.kk.k', '.k..k.'], { k: line });
    else g.art(fx - 2, my, ['k..k', '.kk.'], { k: line });
    if (c.mouth === 'fang' && p.mouth !== 'sad') g.rect(fx + 1, my + (open ? 1 : 1), 1, 2, '#ffffff');
  }

  /* ---- what it is busy with, then the near arm ---- */
  const [ax, ay] = hand(1);
  if (p.holds === 'laptop') {
    g.part(t => {
      t.poly([[cx + rx + 3, floor - 13], [cx + rx + 7, floor - 13], [cx + rx + 4, floor - 3], [cx + rx, floor - 3]], '#8f98b8'); // prettier-ignore
      t.rect(cx + 2, floor - 3, rx + 1, 3, '#cdd4e8');
    }, DARK);
    g.rect(cx + 3, floor - 3, rx - 1, 1, '#eef2ff');
  }
  arm(1);
  if (p.holds === 'book')
    g.part(t => {
      t.poly([[ax - 5, ay - 6], [ax, ay - 4], [ax, ay + 4], [ax - 5, ay + 2]], '#fff6e0'); // prettier-ignore
      t.poly([[ax, ay - 4], [ax + 7, ay - 6], [ax + 7, ay + 2], [ax, ay + 4]], '#e9d8b8'); // prettier-ignore
      t.line([[ax - 5, ay + 3], [ax, ay + 5], [ax + 7, ay + 3]], second); // prettier-ignore
    }, DARK);
  const spots = {
    head: [Math.round(hx), Math.round(topY + (c.body === 'round' || c.body === 'pear' ? 2 : 1) + droop / 2)],
    neck: [Math.round(cx + off(cy)), Math.min(FLOOR - 4, Math.round(my + 6))],
    hand: [ax, ay].map(Math.round),
    mouth: [fx + 1, my + 1],
  };
  return { picture: { w: g.w, h: g.h, data: g.data }, spots, eyes: boxes };
}

/* ---- the poses of each animation ---- */
const TAU = Math.PI * 2,
  round = (n, fn) => Array.from({ length: n }, (_, i) => fn(i / n, i)),
  stepping = (n, wide, high, more = {}) =>
    round(n, t => {
      const foot = q => [Math.cos(q * TAU) * wide, Math.max(0, Math.sin(q * TAU)) * high],
        s = Math.sin(t * TAU);
      return { feet: [foot(t), foot(t + 0.5)].map(([x, y]) => [Math.round(x), Math.round(y)]), up: Math.abs(Math.cos(t * TAU)) > 0.7 ? 0 : 1, arms: [[-2 + s * 4, 7], [2 - s * 4, 7]], tail: s * 3, wave: t * TAU, ...more }; // prettier-ignore
    });
const POSES = {
  idle: [{ times: [900, 420, 900, 120, 420] }, () => [{}, { tall: 0.965, wide: 1.02, tail: 2 }, { tail: 1 }, { eyes: 'shut' }, { tall: 0.965, wide: 1.02, tail: -1 }]], // prettier-ignore
  walk: [{ fps: 10, speed: 1.4 }, () => stepping(8, 4, 3)],
  run: [{ fps: 15, speed: 2.6 }, () => stepping(6, 6, 5, { lean: 4 }).map((x, i) => ({ ...x, up: i % 3 === 1 ? 3 : 1 }))],
  work: [{ fps: 8 }, () => round(6, (t, i) => ({ eyes: i === 4 ? 'shut' : 'down', holds: 'laptop', lean: 1, arms: [[4, 9], [3 + (i % 2) * 2, 8 + (i % 3 === 0 ? 2 : 0)]] }))], // prettier-ignore
  read: [{ times: [700, 700, 700, 160] }, () => [0, 1, 1, 0].map((d, i) => ({ eyes: i === 3 ? 'shut' : 'down', holds: 'book', arms: [[5, 6], [-1, 5 - d]] }))], // prettier-ignore
  happy: [
    { fps: 11 },
    () =>
      round(8, t => {
        const j = Math.sin(t * Math.PI);
        return t === 0
          ? { tall: 0.86, wide: 1.1, eyes: 'happy', mouth: 'open', arms: [[-4, 5], [4, 5]] } // prettier-ignore
          : { up: Math.round(j * 7), tall: 1 + j * 0.04, eyes: 'happy', mouth: 'open', arms: [[-6, 4 - j * 12], [6, 4 - j * 12]], tail: j * 4, feet: [[-1, 0], [1, 0]] }; // prettier-ignore
      }),
  ],
  sad: [{ fps: 3 }, () => [0.9, 0.9, 0.87, 0.87].map((tall, i) => ({ tall, wide: 1.04, lean: 1, eyes: 'sad', mouth: 'sad', mood: 'sad', arms: [[-1, 9], [1, 9]], tail: -3 + (i > 1) }))], // prettier-ignore
  sleep: [{ fps: 3 }, () => [0.72, 0.72, 0.75, 0.77, 0.77, 0.75].map(tall => ({ tall, wide: 1.16 - (tall - 0.72), eyes: 'shut', mood: 'sleep', arms: [[-1, 6], [1, 6]], tail: -4 }))], // prettier-ignore
  wave: [{ fps: 8 }, () => [0, 3, 5, 3].map(d => ({ mouth: 'open', eyes: 'open', lean: -1, arms: [[-3, 8], [5 + d, -9 + d * 0.5]], tail: d }))], // prettier-ignore
  eat: [{ fps: 7 }, () => ['wide', 'wide', 'shut', 'open', 'shut', 'open'].map((mouth, i) => ({ mouth, eyes: i > 1 ? 'happy' : 'open', arms: [[-3, 8], i < 2 ? [2, -1] : [3, 7]] }))], // prettier-ignore
  fall: [{ fps: 9, for: ['scared', 'shaken'] }, () => [0, 1].map(i => ({ up: 2, eyes: 'wide', mouth: 'wide', mood: 'fall', arms: [[-7, -7 + i * 3], [7, -4 - i * 3]], feet: [[-2, i], [2, 1 - i]], tail: i * 4 }))], // prettier-ignore
};
export const NAMES = Object.keys(POSES);
export const look = (choice, name = 'idle', i = 0) => draw(choice, POSES[name][1]()[i]).picture;

/* everything Work.make needs: { cell, drawn, raw } */
export function parts(choice, name = 'Pip') {
  const drawn = {};
  let first;
  for (const [n, [fields, poses]] of Object.entries(POSES)) {
    const l = poses().map(p => draw(choice, p));
    if (n === 'idle') first = l[0];
    drawn[n] = {
      ...fields,
      pictures: l.map(x => x.picture),
      ...(n !== 'idle' && { head: l.map(x => x.spots.head), neck: l.map(x => x.spots.neck), hand: l.map(x => x.spots.hand) }),
    };
  }
  return {
    cell: [...CELL],
    drawn,
    raw: {
      id: 'my-mascot',
      name,
      feet: [MID, FLOOR],
      points: first.spots,
      looks: { eyes: first.eyes },
      ...(choice.arms === 'wings' && { nature: { weight: 'light' } }),
    },
  };
}
export function chance(rnd = Math.random) {
  const one = l => l[Math.floor(rnd() * l.length)],
    c = Object.fromEntries(Object.entries(PARTS).map(([k, p]) => [k, one(Object.keys(p.of))]));
  if (c.body === 'ghost' || c.body === 'slime') c.feet = 'none';
  return { ...c, colours: one(Object.values(COLOURS)), cheeks: rnd() > 0.4 };
}
