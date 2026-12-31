/* What Noodle sounds like: a fennec, so it is all very high, very short and a little sleepy: yips, squeaks, a purr, and yawns
   that start at the top and take the stairs. Frames are those of the animation itself, see player/sound.js. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  /* a small throat: everything sits high up, and the lowest note does most of it */
  const SMALL = [[820, 260, 1], [1900, 420, 0.4], [3300, 700, 0.14]]; // prettier-ignore
  const WIDE = [[1150, 380, 1], [2300, 520, 0.6], [3900, 800, 0.2]]; // prettier-ignore
  const mew = (k, at, d, lo, hi, end = lo, { mouth = SMALL, g = 1, air = 0.05 } = {}) => [
    k.chip(at, d, [[0, lo], [0.35, hi], [1, end]], { w: k.throat(hi, mouth, 0.3), vib: d > 0.3 ? [6.5, 0.25] : [0, 0], env: [[0, 0.25], [0.18, 1], [0.7, 0.75], [1, 0]], g }), // prettier-ignore
    k.chip(at, d, 4200, { w: 'noise', env: k.FADE, g: air }),
  ];
  const words = (k, l, loud = 0.55) => k.mix(l.map(([at, d, ...f]) => mew(k, at, d, ...f)), { loud, echo: [0.08, 0.12] });
  const breath = (k, at, d, a, b, g = 1) => k.chip(at, d, [[0, a], [1, b]], { w: 'noise', env: k.SWELL, g });
  /* everything is somewhere in the tail: the nose goes in, and comes out with it */
  const tail = { 6: 'nose', 12: 'rustle' };
  const meal = { 8: 'munch', 16: 'chew', 36: 'munch', 44: 'chew', 64: 'munch', 72: 'chew', 90: 'glad' };
  PIXEL_MASCOTS.noodle.sounds = {
    hello: 'hello',
    calls: ['oh', 'squeal'], // his mouth opens for these, so whenever you see that you hear it
    little: 'yap',
    /* when his mouth is open for what comes out of it: [from, for how long, how far] in seconds */
    mouth: {
      oh: [[0, 0.2, 0.6]],
      squeal: [[0, 0.5, 0.9]],
      yawn: [[0, 1.05, 1]],
      howl: [[0, 0.9, 0.7]],
    }, // prettier-ignore
    tone: 71,
    sing: (k, n, d) => k.chip(0, d, [[0, k.note(n) * 0.96], [Math.min(0.4, 0.06 / d), k.note(n)], [1, k.note(n)]], { w: k.throat(k.note(n), SMALL, 0.35), vib: [5.6, 0.25], env: k.sung(d) }), // prettier-ignore
    make: {
      /* "mrrp?", still half asleep */
      hello: k => words(k, [[0, 0.1, 440, 494], [0.12, 0.24, 587, 880, 784]], 0.6), // prettier-ignore
      hm: k => words(k, [[0, 0.22, 494, 554, 466]], 0.4), // prettier-ignore
      what: k => words(k, [[0, 0.26, 523, 587, 988]], 0.5), // prettier-ignore
      glad: k => words(k, [[0, 0.09, 659, 784], [0.12, 0.09, 784, 988], [0.25, 0.22, 988, 1319, 1047]], 0.5), // prettier-ignore
      sorry: k => words(k, [[0, 0.22, 784, 740, 587], [0.27, 0.4, 622, 587, 392]], 0.45), // prettier-ignore
      oh: k => k.mix(mew(k, 0, 0.2, 659, 1175, 784, { mouth: WIDE }), { loud: 0.55, echo: [0.07, 0.12] }), // prettier-ignore
      /* fennecs do this when they are very pleased, and when they are not. Nobody can tell which */
      squeal: k => k.mix([mew(k, 0, 0.5, 988, 1760, 1175, { mouth: WIDE, air: 0.1 }), k.chip(0.05, 0.4, [[0, 1976], [0.4, 2349], [1, 1568]], { w: k.TRI, vib: [11, 0.6], env: k.SWELL, g: 0.3 })], { loud: 0.5, echo: [0.09, 0.15] }), // prettier-ignore
      /* from the top, all the way down, and a little squeak at the end */
      yawn: k => k.mix([mew(k, 0, 0.95, 587, 1047, 330, { mouth: WIDE, air: 0.12 }), mew(k, 0.93, 0.12, 659, 988, 880, { g: 0.6 })], { loud: 0.48, echo: [0.1, 0.15] }), // prettier-ignore
      howl: k => k.mix(mew(k, 0, 0.9, 523, 880, 698, { mouth: WIDE }), { loud: 0.5, echo: [0.16, 0.3] }), // prettier-ignore
      purr: k => k.mix(Array.from({ length: 13 }, (_, i) => k.chip(i * 0.062, 0.045, 210 + 26 * Math.sin(i / 2), { w: k.throat(220, SMALL, 0.5), env: k.SWELL, g: 0.6 + 0.4 * Math.sin((i / 12) * Math.PI) })), { loud: 0.4 }), // prettier-ignore
      sigh: k => k.mix([breath(k, 0, 0.4, 3200, 1100), k.chip(0.04, 0.3, [[0, 523], [1, 330]], { w: k.TRI, env: k.SWELL, g: 0.3 })], { loud: 0.35 }), // prettier-ignore
      nose: k => k.mix([breath(k, 0, 0.06, 3400, 5200), breath(k, 0.1, 0.06, 3600, 5600)], { loud: 0.3 }), // prettier-ignore
      fluff: k => k.mix([breath(k, 0, 0.12, 900, 2300), breath(k, 0.08, 0.14, 2100, 1300, 0.6)], { loud: 0.4 }), // prettier-ignore
      /* a dice, in two paws */
      roll: k => k.mix(Array.from({ length: 8 }, (_, i) => k.chip(i * 0.07 + (i % 3) * 0.012, 0.03, 1500 + (i % 3) * 420, { w: k.TRI, env: k.DOWN, g: 0.8 })), { loud: 0.4 }), // prettier-ignore
      sneeze: k => k.mix([mew(k, 0, 0.16, 784, 1175), k.chip(0.2, 0.16, [[0, 7200], [1, 2100]], { w: 'noise', env: k.DOWN, g: 1.1 }), mew(k, 0.2, 0.12, 1397, 1760, 988)], { loud: 0.55 }), // prettier-ignore
      chew: k => k.mix([0, 0.13, 0.26].map((t, i) => k.chip(t, 0.05, 1900 - i * 260, { w: 'noise', env: k.SWELL, g: 0.8 })), { loud: 0.32 }), // prettier-ignore
      munch: k => k.mix([k.chip(0, 0.04, 3600, { w: 'noise', env: k.DOWN }), k.chip(0.05, 0.05, 2300, { w: 'noise', env: k.DOWN, g: 0.7 }), k.chip(0, 0.05, 330, { w: k.TRI, env: k.DOWN, g: 0.8 })], { loud: 0.42 }), // prettier-ignore
      /* one noodle, and it is a long one */
      noodle: k => k.mix([k.chip(0, 0.5, [[0, 700], [0.8, 2100], [1, 3000]], { w: 'noise', env: k.SWELL }), k.chip(0, 0.5, [[0, 330], [0.85, 740], [1, 1175]], { w: k.TRI, vib: [11, 0.7], env: k.SWELL, g: 0.55 }), k.chip(0.5, 0.04, 1900, { w: k.TRI, env: k.DOWN, g: 0.8 })], { loud: 0.45 }), // prettier-ignore
      /* what the unfinished end of him sounds like */
      noise: k => k.mix(Array.from({ length: 9 }, (_, i) => k.chip(i * 0.05, 0.035, 1200 + ((i * 7) % 5) * 1100, { w: 'noise', env: k.DOWN, g: 0.7 })), { loud: 0.3 }), // prettier-ignore
      /* a very small one, and there are a lot of them */
      yap: k => k.mix(mew(k, 0, 0.09, 1175, 1568, 1319), { loud: 0.4 }), // prettier-ignore
      harp: k => k.mix([0, 4, 7, 12, 16, 19].map((n, i) => k.chip(i * 0.07, 0.6, k.note(64 + n), { w: k.TRI, env: k.FADE, g: 1 - i * 0.08 })), { loud: 0.42, echo: [0.12, 0.2] }), // prettier-ignore
      plug: k => k.mix([k.chip(0, 0.04, 2400, { w: 'noise', env: k.DOWN }), k.chip(0.02, 0.07, [[0, 330], [1, 196]], { w: k.TRI, env: k.DOWN })], { loud: 0.45 }), // prettier-ignore
      ring: k => k.mix(Array.from({ length: 10 }, (_, i) => k.chip(i * 0.05, 0.06, i % 2 ? 1568 : 1976, { duty: 0.5, env: k.DOWN, g: 0.7 })), { loud: 0.4 }), // prettier-ignore
      burp: k => k.mix([k.chip(0, 0.22, [[0, 220], [0.4, 294], [1, 165]], { w: k.throat(262, SMALL, 0.5), vib: [13, 0.35], env: k.SWELL }), k.chip(0, 0.2, 1500, { w: 'noise', env: k.SWELL, g: 0.15 })], { loud: 0.45 }), // prettier-ignore
      /* a pin. You were told */
      pin: k => k.mix([[0, 3136], [0, 4699], [0.09, 3136], [0.15, 3136]].map(([t, f], i) => k.chip(t, i > 1 ? 0.12 : 0.5, f, { w: k.TRI, env: k.FADE, g: i > 1 ? 0.4 : 1 })), { loud: 0.4, echo: [0.11, 0.3] }), // prettier-ignore
      /* nobody touches it */
      theremin: k => k.mix([k.chip(0, 2.4, [[0, 440], [0.2, 659], [0.45, 523], [0.7, 880], [0.85, 740], [1, 659]], { w: k.TRI, vib: [6, 0.5], env: k.SWELL })], { loud: 0.4, echo: [0.18, 0.3] }), // prettier-ignore
    },
    cues: {
      shake: { 8: 'rustle', 16: 'flap', 24: 'flap', 40: 'rustle' },
      yawn: { 12: 'yawn' },
      unfinished: { 16: 'noise', 44: 'what', 88: 'noise', 104: 'glad' },
      wire: { 12: 'nose', 38: 'hop', 53: 'thump', 66: 'glad', 105: 'whoosh', 110: 'what' },
      gaveup: { 10: 'slide', 54: 'sigh', 60: 'hop', 88: 'sigh', 98: 'glad' },
      chase: { 4: 'what', 14: 'glad', 28: 'glad', 42: 'glad', 64: 'munch', 76: 'what' },
      scratch: { 14: 'rustle', 26: 'rustle', 38: 'rustle', 50: 'rustle', 62: 'purr' },
      fly: { 4: 'buzz', 44: 'flap', 80: 'flap', 122: 'munch', 133: 'hm' },
      plump: { 26: 'fluff', 38: 'fluff', 50: 'fluff', 62: 'fluff', 88: 'sigh' },
      listen: { 48: 'hm', 88: 'what', 98: 'glad' },
      sneeze: { 6: 'nose', 14: 'nose', 27: 'sneeze', 48: 'what' },
      harp: { 0: 'part' },
      nest: { 4: 'crumble', 18: 'crumble', 32: 'crumble', 46: 'crumble', 60: 'crumble', 74: 'crumble', 90: 'glad' },
      unnest: { 96: 'glad' },
      dig: { 10: 'crumble', 24: 'crumble', 38: 'crumble', 52: 'crumble', 66: 'crumble', 86: 'glad' },
      castle: { 15: 'knock', 35: 'knock', 55: 'knock', 72: 'rustle', 102: 'glad' },
      stack: { 12: 'knock', 38: 'knock', 64: 'knock', 94: 'oh', 124: 'clatter', 150: 'sigh' },
      lullaby: { 0: 'musicbox' },
      seed: { 20: 'roll', 48: 'knock', 68: 'glad' },
      tunes: { 0: 'lofi' },
      well: { 4: 'hm' },
      call: { 14: 'horn', 56: 'yap', 64: 'yap', 72: 'yap' },
      thanks: { 14: 'yap', 24: 'yap', 40: 'purr', 80: 'glad' },
      wave: { 6: 'hello' },
      ask: { 10: 'what', 58: 'hm' },
      knock: again([8, 16, 24], 'knock'),
      ring: { 0: 'bell', 8: 'bell', 32: 'bell', 40: 'bell', 52: 'hm' },
      sign: { 6: 'rustle', 44: 'sigh' },
      party: { 5: 'hop', 20: 'thump', 37: 'hop', 40: 'glad', 52: 'thump' },
      dance: { 2: 'bossa' },
      cheer: { 33: 'hop', 36: 'glad', 45: 'thump' },
      proud: { 6: 'glad', 40: 'camera' },
      drop: { 3: 'glad', 21: 'fluff', 36: 'snooze' },
      red: { 16: 'buzz', 20: 'oh', 44: 'hm' },
      sorry: { 10: 'sorry', 58: 'sorry' },
      dizzy: { 0: 'what' },
      faint: { 6: 'oh', 23: 'fluff', 88: 'what' },
      tangle: { 22: 'creak', 34: 'creak', 52: 'sorry' },
      wake: { 8: 'hm', 34: 'sigh', 46: 'yawn' },
      stretch: { 10: 'creak', 18: 'yawn', 46: 'creak' },
      snooze: { 5: 'ring', 18: 'ring', 34: 'knock', 48: 'snooze', 98: 'sigh' },
      hearts: { 6: 'purr', 26: 'glad' },
      nuzzle: { 12: 'purr', 34: 'purr' },
      paw: { 14: 'glad', 46: 'purr' },
      tickle: { 2: 'giggle', 26: 'giggle' },
      hide: { 6: 'rustle', 50: 'what', 70: 'rustle', 100: 'glad' },
      drag: { 10: 'hm' },
      fall: { 0: 'squeal' },
      land: { 1: 'thump', 10: 'flap', 32: 'hm' },
      shaken: again([0, 12], 'flap'),
      woozy: { 6: 'sorry', 56: 'sigh' },
      run: { 2: 'oh' },
      flee: { 2: 'squeal' },
      jump: { 8: 'hop', 26: 'thump', 38: 'glad' },
      leap: { 6: 'hop', 10: 'whoosh' },
      skid: { 0: 'slide', 18: 'flap', 42: 'sigh' },
      give: { 17: 'thump', 34: 'glad' },
      take: { 16: 'nose', 34: 'glad' },
      coin: { 7: 'fluff', 15: 'fluff', 30: 'coin', 38: 'what', 66: 'nose', 78: 'glad' },
      ...Object.fromEntries(['eat', 'eat-pancake', 'eat-melon', 'eat-popcorn'].map(a => [a, meal])),
      'eat-noodles': { 9: 'noodle', 30: 'chew', 45: 'noodle', 66: 'chew', 81: 'noodle', 104: 'chew', 118: 'glad' },
      'eat-cricket': { 12: 'nose', 26: 'cricket', 54: 'hop', 62: 'munch', 72: 'chew', 84: 'chew', 94: 'glad' },
      'eat-pear': { 6: 'nose', 12: 'squeal', 29: 'flap', 37: 'flap', 53: 'whoosh', 82: 'munch', 88: 'chew', 106: 'munch', 114: 'chew', 128: 'glad' },
      drink: { 12: 'slurp', 28: 'slurp', 44: 'slurp', 60: 'slurp', 80: 'drip', 88: 'glad' },
      tummy: { 8: 'tummy', 38: 'what' },
      hungry: { 24: 'nose', 38: 'nose', 52: 'nose', 66: 'sorry' },
      plate: { 10: 'slurp', 26: 'slurp', 42: 'slurp', 60: 'sorry' },
      beg: { 8: 'sorry', 56: 'what' },
      full: { 2: 'glad', 27: 'burp', 48: 'purr' },
      ball: { 26: 'flap', 50: 'flap', 74: 'flap', 96: 'glad' },
      grow: { 6: 'levelup', 24: 'glad' },
      sing: again([1, 33], 'howl'),
      scared: { 1: 'squeal' },
      ko: { 1: 'oh', 11: 'thump', 26: 'sigh' },
      getup: { 12: 'hop', 22: 'thump', 30: 'flap' },
      hero: { 4: 'fanfare', 24: 'heroic' },
      slip: { 0: 'oh', 4: 'slide', 16: 'thump', 31: 'sigh' },
      homage: { 14: 'hello' },
      dine: { 7: 'munch', 14: 'chew', 27: 'munch', 34: 'chew', 46: 'purr' },
      greet: { 8: 'hello', 34: 'glad' },
      who: { 10: 'nose', 20: 'nose', 30: 'nose', 54: 'glad' },
      spat: { 8: 'hm', 14: 'flap', 24: 'flap', 40: 'what' },
      bonk: { 1: 'knock', 12: 'what' },
      flakes: { 14: 'snow', 58: 'snow', 92: 'what', 120: 'flap', 132: 'splat', 146: 'glad' },
      snowfox: { 10: 'snow', 28: 'snow', 46: 'snow', 64: 'snow', 104: 'glad' },
      skate: { 1: 'waltz', 2: 'ice', 32: 'ice' },
      muff: { 8: 'whine', 34: 'whine', 54: 'fluff', 72: 'purr' },
      off: { 14: 'tick', 22: 'yawn' },
      prince: { 14: 'twinkle', 46: 'yap', 96: 'purr', 116: 'glad' },
      grapes: { ...again([31, 59, 87], 'hop'), 44: 'thump', 72: 'thump', 101: 'thump', 112: 'hm', 142: 'splat', 148: 'what' },
      spindle: { 6: 'creak', 20: 'creak', 34: 'creak', 45: 'boing', 98: 'snore', 124: 'rustle', 150: 'snore', 180: 'rustle', 216: 'whine', 262: 'snore', 270: 'rustle' }, // prettier-ignore
      genie: { 14: 'rustle', 26: 'rustle', 38: 'harp', 60: 'hello', 88: 'hello', 104: 'fluff', 128: 'fluff', 146: 'snooze' },
      feather: { 24: 'hop', 40: 'whoosh', 74: 'desert', 102: 'sneeze', 122: 'oh', 160: 'thump' },
      signal: { 24: 'noise', 46: 'noise', 74: 'ufo', 86: 'noise', 126: 'howl', 152: 'hm' },
      mirage: { 16: 'waves', 44: 'wind', 88: 'splash', 116: 'gulp', 126: 'bubbles', 150: 'what' },
      harvest: { 4: 'savanna', 36: 'noodle', 64: 'noodle', 92: 'noodle', 124: 'glad' },
      count: { 28: 'pop', 50: 'hm', 70: 'pop', 80: 'oh', 96: 'hm', 114: 'pop', 136: 'sigh' },
      plug: { 12: 'nose', 24: 'creak', 42: 'creak', 60: 'pop', 64: 'powerdown', 86: 'what', 127: 'plug', 134: 'glad' },
      armchair: { 14: 'whirr', 34: 'hop', 48: 'fluff', 54: 'glad', 84: 'snooze', 146: 'hop' },
      horse: { 18: 'magic', 34: 'west', 104: 'what', 152: 'pop' },
      sandman: { 20: 'twinkle', 28: 'what', 48: 'yawn', 84: 'fluff', 108: 'snooze', 136: 'snore' },
      dream: { 16: 'snooze', 34: 'twinkle', 60: 'twinkle', 86: 'twinkle', 136: 'pop', 146: 'pop', 156: 'oh' },
      nine: { 20: 'temple', 40: 'fluff', 60: 'fire', 142: 'creak', 150: 'sigh' },
      twin: { 24: 'whirr', 52: 'coin', 68: 'coin', 84: 'coin', 100: 'coin', 109: 'oh', 111: 'clatter', 128: 'sorry' },
      globe: { 24: 'space', 88: 'pant', 120: 'sigh' },
      say: { 18: 'moo', 40: 'baa', 62: 'woof', 100: 'hm', 112: 'yip', 122: 'yip', 130: 'howl', 156: 'crowd' },
      tomb: { 36: 'creak', 62: 'squeal', 84: 'desert', 114: 'nose', 134: 'glad' },
      alarm: { 20: 'ring', 28: 'ring', 34: 'knock', 60: 'ring', 68: 'ring', 74: 'knock', 104: 'ring', 112: 'fluff', 130: 'clatter', 142: 'what' },
      pin: { 28: 'hm', 72: 'pin', 76: 'squeal', 120: 'sigh' },
      theremin: { 24: 'theremin', 66: 'theremin', 108: 'theremin', 158: 'glad' },
      hourglass: { 24: 'crumble', 50: 'tick', 62: 'tick', 84: 'snooze', 110: 'crumble', 148: 'what', 160: 'glad' },
      anubis: { 16: 'magic', 30: 'desert', 118: 'nose', 125: 'sneeze', 144: 'hello', 162: 'pop' },
      flake: { 4: 'snow', 48: 'twinkle', 60: 'what', 98: 'flap', 124: 'glad' },
      snowglobe: { 12: 'snowtune', 66: 'boom', 112: 'glad' },
      telemark: { 22: 'slide', 44: 'whoosh', 58: 'wind', 117: 'snow', 126: 'crowd', 142: 'glad' },
      'steal-rocket': { 40: 'tick', 55: 'tick', 70: 'tick', 88: 'engine', 100: 'engine', 117: 'powerdown', 130: 'snooze' },
      'steal-zen': { 8: 'gong', 40: 'hm', 84: 'snooze', 104: 'thump', 120: 'snore' },
      'steal-orchestra': { 14: 'tick', 20: 'tick', 26: 'opera', 118: 'boom', 152: 'crowd' },
      'steal-qblock': { 30: 'hop', 37: 'knock', 40: 'coin', 48: 'what', 66: 'splat', 76: 'noodle', 100: 'chew', 130: 'glad' },
      'steal-wire': { ...again([24, 40, 56], 'knock'), 66: 'glad' },
    },
    bag: { first: tail, last: { 12: 'rustle', 5: 'rustle' } }, // out of the tail, and back in
    soft: {
      idle: { 96: 'nose', 187: 'yawn' },
      doze: { 40: 'purr', 116: 'what' },
      ears: { 30: 'hm' },
      tailrest: { 20: 'purr', 84: 'sigh' },
      queue: { 48: 'sigh', 92: 'yawn' },
      story: { 10: 'page', 40: 'page', 76: 'snooze', 120: 'snore' },
      knit: { 4: 'clink', 20: 'clink', 36: 'clink', 52: 'clink', 68: 'clink', 84: 'clink', 112: 'glad' },
      puzzle: { 14: 'hm', 66: 'what', 104: 'plug', 116: 'glad' },
      develop: { 6: 'slurp', 30: 'slurp', 54: 'slurp', 78: 'slurp', 108: 'glad' },
      sunbath: { 24: 'purr', 88: 'purr', 130: 'sigh' },
      shadows: { 8: 'hm', 56: 'hm', 104: 'glad' },
      nod: { 8: 'purr', 42: 'glad' },
      types: { 0: 'fluff', 8: 'fluff', 16: 'fluff', 24: 'fluff', 32: 'fluff', 40: 'fluff', 52: 'sigh' },
      load: { 2: 'whirr', 40: 'whirr', 86: 'snooze', 128: 'what', 138: 'glad' },
      pack: again([20, 52, 84, 116], 'rustle'),
      think: { 8: 'noise', 38: 'hm', 56: 'noise', 104: 'noise', 134: 'glad' },
      ponder: { 8: 'roll', 34: 'knock', 72: 'roll', 98: 'knock', 108: 'hm' },
      read: { 4: 'page', 46: 'what', 52: 'page', 110: 'hm', 116: 'page' },
      connect: { 26: 'nose', 70: 'plug', 80: 'twinkle', 90: 'glad' },
      mend: { 8: 'plug', 40: 'plug', 72: 'plug', 97: 'bleeps', 106: 'glad' },
      sift: { 6: 'crumble', 22: 'crumble', 46: 'what', 70: 'crumble', 86: 'crumble', 110: 'what' },
      work: { ...again([0, 8, 16, 24, 32, 40, 48, 56, 64], 'key'), 76: 'sigh' },
      rush: again([0, 12, 24, 36], 'keys'),
      scribe: { 8: 'scribble', 44: 'scribble', 80: 'scribble', 116: 'page' },
      boxes: { 12: 'plug', 48: 'plug', 84: 'plug', 118: 'glad' },
      crew: { 10: 'yap', 42: 'yap', 74: 'yap' },
      teach: { 6: 'hm', 40: 'snooze', 68: 'yap', 84: 'what' },
      sleep: { 13: 'snore', 65: 'snore', 117: 'snore', 169: 'snore' },
      sit: { 12: 'snore', 60: 'snore', 121: 'what', 156: 'snore' },
      belly: { 13: 'snore', 65: 'snore', 117: 'snore', 169: 'snore' },
      chew: { 13: 'snore', 70: 'chew', 94: 'noodle', 126: 'chew', 169: 'snore' },
      sneak: { 0: 'step', 12: 'step', 24: 'step', 36: 'step' },
      sleepwalk: { 10: 'snore', 58: 'snore' },
      glide: { 0: 'wind' },
      roof: { 44: 'purr', 124: 'hm' },
      peek: { 36: 'nose', 64: 'what' },
      barrier: { 12: 'purr', 60: 'purr' },
    },
  };
}
