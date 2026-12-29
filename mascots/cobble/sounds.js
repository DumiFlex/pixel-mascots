/* What Salty sounds like: a small voice from inside a rock, gravel when he moves, and bright runs for his magic. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  const ROCK = [
    [430, 190, 1],
    [1000, 280, 0.35],
  ];
  /* One steady round note a word, from a to b. A low note with a lot on top of it, or one that flips between two pitches, is a buzz */
  const word = (k, at, d, a, b, o = {}) =>
    k.chip(
      at,
      d,
      [
        [0, a],
        [1, b],
      ],
      { w: k.throat(Math.max(200, (a + b) / 2), ROCK, 0.9), env: k.DOWN, ...o },
    );
  const gravel = (k, at, n, g = 0.3) =>
    Array.from({ length: n }, (_, i) =>
      k.chip(at + i * 0.042, 0.025, [5200, 3100, 6900, 4100][i % 4], { w: 'metal', env: k.FADE, g: g * (1 - i / n / 1.4) }),
    );
  PIXEL_MASCOTS.cobble.sounds = {
    hello: 'hello',
    little: 'pebble',
    tone: 57,
    sing: (k, n, d) => word(k, 0, d, k.note(n), k.note(n), { w: k.throat(k.note(n), ROCK, 0.8), vib: [4, 0.15], env: k.sung(d) }),
    make: {
      pebble: k => k.mix([word(k, 0, 0.07, 330, 440), word(k, 0.1, 0.11, 392, 294), gravel(k, 0.04, 2, 0.3)], { loud: 0.55 }),
      hello: k => k.mix([word(k, 0, 0.13, 175, 208), word(k, 0.16, 0.24, 262, 175), gravel(k, 0.05, 3, 0.1)], { loud: 0.65 }),
      laugh: k =>
        k.mix([0, 1, 2, 3].map(i => [word(k, i * 0.125, 0.08, 294 - i * 14, 208), gravel(k, i * 0.125 + 0.03, 1, 0.14)]).flat(), {
          loud: 0.65,
        }),
      grunt: k => k.mix([word(k, 0, 0.17, 208, 156), gravel(k, 0.05, 3, 0.14)], { loud: 0.7 }),
      wah: k => k.mix(word(k, 0, 0.3, 440, 220, { vib: [7, 0.5] }), { loud: 0.75 }),
      yawn: k =>
        k.mix(
          [
            k.chip(
              0,
              0.9,
              [
                [0, 156],
                [0.35, 247],
                [1, 123],
              ],
              { w: k.throat(200, ROCK, 0.9), env: k.SWELL },
            ),
            gravel(k, 0.3, 8, 0.07),
          ],
          { loud: 0.75 },
        ),
      thud: k =>
        k.mix(
          [
            k.chip(
              0,
              0.32,
              [
                [0, 175],
                [0.3, 60],
                [1, 30],
              ],
              { w: k.TRI, g: 2, env: k.DOWN },
            ),
            k.chip(
              0,
              0.4,
              [
                [0, 3600],
                [0.2, 1200],
                [1, 260],
              ],
              { w: 'noise', env: k.FADE },
            ),
            gravel(k, 0.2, 7, 0.35),
          ],
          { loud: 1.1 },
        ),
      thump: k =>
        k.mix(
          [
            k.chip(
              0,
              0.16,
              [
                [0, 160],
                [1, 45],
              ],
              { w: k.TRI, g: 1.7, env: k.DOWN },
            ),
            k.chip(0, 0.08, 1500, { w: 'noise', env: k.FADE }),
            gravel(k, 0.06, 4),
          ],
          { loud: 0.9 },
        ),
      magic: k =>
        k.mix(
          [
            k.chip(
              0,
              0.26,
              [
                [0, 196],
                [1, 1568],
              ],
              {
                duty: 0.5,
                env: [
                  [0, 0.2],
                  [1, 0.8],
                ],
              },
            ),
            [84, 88, 91, 96, 100, 103].map((n, i) => k.chip(0.26 + i * 0.05, 0.1, k.note(n), { duty: 0.5, env: k.FADE, g: 0.7 })),
          ],
          { loud: 0.75, echo: [0.14, 0.35] },
        ),
      gem: k =>
        k.mix(
          [91, 98].map((n, i) => k.chip(i * 0.06, 0.16, k.note(n), { duty: 0.25, env: k.FADE })),
          { loud: 0.55, echo: [0.12, 0.3] },
        ),
      chip: k => k.mix(gravel(k, 0, 6, 0.7), { loud: 0.55 }),
      munch: k => k.mix([gravel(k, 0, 3, 0.8), word(k, 0, 0.05, 196, 165, { g: 0.5 })], { loud: 0.6 }),
      steam: k =>
        k.mix(
          k.chip(
            0,
            0.32,
            [
              [0, 7000],
              [1, 11000],
            ],
            { w: 'noise', env: k.FADE },
          ),
          { loud: 0.5 },
        ),
      sneeze: k =>
        k.mix([
          word(k, 0, 0.36, 165, 330, {
            env: [
              [0, 0.1],
              [1, 0.9],
            ],
          }),
          k.chip(
            0.42,
            0.26,
            [
              [0, 9000],
              [1, 900],
            ],
            { w: 'noise', env: k.FADE, g: 1.1 },
          ),
          word(k, 0.42, 0.13, 392, 196),
          gravel(k, 0.55, 7, 0.4),
        ]),
      rocket: k =>
        k.mix(
          [
            [0, 523],
            [0.12, 659],
            [0.24, 784],
          ]
            .map(([t, f]) => [
              k.chip(
                t,
                0.1,
                [
                  [0, f],
                  [1, f * 2.2],
                ],
                { duty: 0.25, g: 0.6 },
              ),
              k.chip(
                t + 0.1,
                0.2,
                [
                  [0, 9000],
                  [1, 1500],
                ],
                { w: 'noise', env: k.FADE, g: 0.6 },
              ),
            ])
            .flat(),
          { loud: 0.7 },
        ),
      sad: k => k.mix([word(k, 0, 0.2, 262, 233), word(k, 0.24, 0.42, 220, 147, { vib: [5, 0.3] })], { loud: 0.62 }),
      /* big, and mostly air: no rattle in it */
      roar: k =>
        k.mix(
          [
            k.chip(0, 0.85, [[0, 165], [0.3, 277], [1, 110]], { w: k.throat(220, ROCK, 1), env: k.SWELL }), // prettier-ignore
            k.chip(0, 0.85, [[0, 1100], [0.35, 3000], [1, 600]], { w: 'noise', env: k.SWELL, g: 0.7 }), // prettier-ignore
          ],
          { loud: 0.85 },
        ),
      /* what the thing behind him in his story says */
      ghost: k =>
        k.mix(
          [
            k.chip(0, 1.15, [[0, 294], [0.4, 466], [0.65, 440], [1, 277]], { w: k.TRI, vib: [5, 0.45], env: k.SWELL }), // prettier-ignore
            k.chip(0, 1.15, [[0, 588], [0.4, 932], [0.65, 880], [1, 554]], { w: k.TRI, vib: [5, 0.45], env: k.SWELL, g: 0.25 }), // prettier-ignore
            k.chip(0, 1.15, [[0, 1300], [0.45, 2600], [1, 1000]], { w: 'noise', env: k.SWELL, g: 0.2 }), // prettier-ignore
          ],
          { loud: 0.6, echo: [0.19, 0.3] },
        ),
    },
    bag: { first: { 5: 'rustle' }, last: { 8: 'rustle' } }, // under his hat, and back
    cues: {
      dine: { 8: 'chip', 18: 'munch', 26: 'munch', 34: 'munch' },
      foresee: { 16: 'magic', 81: 'sting', 102: 'magic', 123: 'knock' },
      tunes: { 0: 'groove' },
      nod: { 0: 'groove' },
      well: { 10: 'rustle' },
      run: { 34: 'grunt' },
      roll: { 4: 'crumble', 16: 'thump', 24: 'crumble' },
      hello: { 6: 'hello', 18: 'thump', 27: 'grunt', 45: 'laugh' },
      wave: { 4: 'hello' },
      ask: { 4: 'hello' },
      bow: { 8: 'hello', 32: 'rustle' },
      giggle: { 1: 'laugh', 24: 'laugh' },
      hearts: { 1: 'gem', 12: 'gem', 26: 'gem', 39: 'gem' },
      pop: { 8: 'pop', 25: 'crumble', 36: 'crumble', 44: 'laugh' },
      'steal-tower': {
        13: 'hop',
        21: 'thump',
        32: 'thump',
        43: 'thump',
        54: 'thump',
        64: 'creak',
        74: 'creak',
        95: 'laugh',
        112: 'pebble',
      },
      'steal-golden': { 11: 'grunt', 26: 'grunt', 39: 'hop', 48: 'thump', 66: 'knock', 78: 'chip', 82: 'choir', 122: 'laugh' },
      'steal-leap': { 15: 'grunt', 30: 'creak', 43: 'hop', 50: 'thud', 54: 'whoosh', 82: 'pebble', 90: 'laugh' },
      'steal-surf': { 12: 'crumble', 24: 'surfrock', 126: 'thump', 134: 'laugh' },
      chip: { 12: 'chip', 34: 'laugh' },
      'steal-wire': { 12: 'gem', 28: 'crackle', 46: 'crackle', 64: 'crackle' },
      cast: { 8: 'magic' },
      twirl: { 4: 'whoosh', 17: 'whoosh', 30: 'whoosh' },
      stall: { 1: 'whoosh', 16: 'crackle', 31: 'steam', 50: 'knock', 60: 'knock' },
      dropped: { 1: 'slide' },
      relit: { 0: 'thud', 28: 'gem', 75: 'crumble', 87: 'knock' },
      relight: { 12: 'gem', 27: 'crumble', 35: 'crumble' },
      glow: { 8: 'gem', 18: 'gem', 29: 'gem', 41: 'gem' },
      crystals: { 10: 'gem', 26: 'gem', 49: 'grunt' },
      quantize: { 11: 'thump', 27: 'crumble', 45: 'crumble', 57: 'gem' },
      gauge: { 6: 'gem' },
      bubble: { 10: 'bubbles', 32: 'bubbles', 58: 'pop', 66: 'laugh' },
      slam: { 10: 'grunt', 23: 'thud' },
      land: { 0: 'thump' },
      fall: { 1: 'wah' },
      drag: { 1: 'grunt' },
      shaken: { 1: 'wah' },
      knock: again([1, 13], 'knock'),
      'tap-foot': again([4, 16], 'knock'),
      pushups: { 6: 'grunt', 30: 'grunt' },
      yawn: { 7: 'yawn', 37: 'grunt' },
      stretch: { 12: 'yawn', 27: 'creak', 34: 'chip', 43: 'thump', 50: 'crumble' },
      wake: { 8: 'wah', 22: 'thump' },
      sneeze: { 5: 'sneeze', 13: 'crackle', 26: 'crackle', 34: 'grunt' },
      grumpy: { 15: 'steam', 39: 'steam' },
      overload: { 10: 'steam', 26: 'crackle', 40: 'steam', 54: 'steam', 68: 'steam' },
      dizzy: { 2: 'sad' },
      cold: { 2: 'sad' },
      eat: again([12, 22, 32], 'munch'),
      stuffed: { 8: 'grunt', 24: 'thump', 42: 'laugh' },
      rumble: { 10: 'tummy', 30: 'tummy', 48: 'sad' },
      coin: { 14: 'rustle', 23: 'rustle', 38: 'coin' },
      fireworks: { 5: 'rocket', 18: 'pop', 33: 'pop', 44: 'laugh' },
      hattoss: { 6: 'hop', 16: 'whoosh', 30: 'grunt' },
      dance: { 2: 'laugh', 3: 'disco' },
      'cheer-all': { 2: 'laugh' },
      hero: { 3: 'rustle', 9: 'fanfare', 27: 'laugh', 40: 'whoosh', 68: 'rustle' },
      scared: { 14: 'wah', 38: 'wah' },
      ko: { 2: 'wah', 20: 'thud', 34: 'crumble', 46: 'grunt' },
      slip: { 1: 'wah', 26: 'thump', 54: 'grunt' },
      leap: { 8: 'hop', 19: 'wah' },
      charge: { 4: 'magic' },
      dragon: { 10: 'magicshow', 40: 'roar' },
      'fish-robbed': { 6: 'sad', 16: 'drip', 29: 'grunt', 44: 'grunt', 60: 'sad' },
      hatslip: { 7: 'hop', 28: 'grunt' },
      firefly: { 7: 'buzz', 34: 'gem' },
      load: { 7: 'crumble', 31: 'crumble' },
      turbo: { 9: 'magic', 33: 'steam' },
      juggle: { 12: 'gem', 30: 'gem' },
      campfire: { 11: 'crackle', 25: 'crackle', 39: 'crackle', 49: 'snore', 60: 'crackle', 76: 'crackle' },
      fly: { 14: 'whoosh' },
      give: { 11: 'thump', 24: 'hello' },
      take: { 12: 'grunt' },
      fishing: { 12: 'whoosh', 36: 'creak', 60: 'drip', 76: 'bubbles', 84: 'creak', 101: 'wah', 120: 'splash' },
      marshmallow: { 4: 'lofi', 10: 'crackle', 22: 'crackle', 46: 'munch', 64: 'crackle', 80: 'crackle' },
      tale: { 12: 'tiptoe', 60: 'ghost', 83: 'wah' },
      drink: { 13: 'gulp', 36: 'gulp' },
      call: { 8: 'thump', 20: 'thump', 26: 'crumble', 36: 'pebble' },
      tapcall: { 8: 'knock', 20: 'knock', 26: 'crumble', 36: 'pebble' },
      crew: { 5: 'hello', 30: 'pebble' },
      thanks: { 3: 'hello', 10: 'thump', 14: 'pebble', 25: 'thump', 40: 'thump', 46: 'laugh' },
      cheer: { 3: 'laugh', 10: 'thump', 14: 'pebble', 25: 'thump', 40: 'thump', 46: 'laugh' },
      'fish-bite': { 24: 'drip', 36: 'creak', 60: 'grunt', 76: 'drip', 86: 'laugh', 101: 'splash' },
      'fish-show': { 4: 'laugh' },
      toss: { 12: 'whoosh', 28: 'gem' },
      unwrap: { 5: 'rustle', 17: 'rustle', 31: 'pop', 48: 'laugh' },
      crave: { 12: 'twinkle', 25: 'tummy', 40: 'grunt', 60: 'hello' },
      lowfire: { 9: 'steam', 28: 'sad', 43: 'tummy' },
      plate: { 8: 'clink', 32: 'sad' },
      tempted: { 27: 'gem', 40: 'grunt', 60: 'munch', 66: 'wah' },
      cairn: { 6: 'knock', 20: 'knock', 42: 'knock', 67: 'crumble', 90: 'sad' },
      guitar: { 0: 'part' },
      solo: { 0: 'solo' },
      melt: { 24: 'bubbles', 42: 'bubbles', 59: 'bubbles', 74: 'bubbles', 91: 'chip' },
      scarves: { 8: 'magicshow', 10: 'rustle', 40: 'rustle', 80: 'pop', 87: 'laugh' },
      'eat-geode': { 15: 'knock', 25: 'crack', 29: 'twinkle', 52: 'chip', 62: 'munch', 72: 'munch', 92: 'gem', 116: 'laugh' },
      'eat-coal': { 12: 'whoosh', 26: 'whoosh', 31: 'fire', 46: 'munch', 56: 'munch', 66: 'munch', 84: 'steam', 99: 'laugh' },
      'eat-salt': { 14: 'slurp', 27: 'slurp', 40: 'slurp', 47: 'wah', 66: 'munch', 75: 'munch', 86: 'laugh' },
      cake: { 13: 'fanfare', 38: 'munch', 52: 'munch', 64: 'laugh' },
      guess: { 26: 'magic', 53: 'bell', 78: 'laugh' },
      pass: { 3: 'whoosh', 32: 'roar', 36: 'monster', 50: 'thud', 57: 'crumble', 79: 'whoosh', 90: 'steam', 104: 'whoosh', 115: 'hello' },
      champ: {
        3: 'rustle',
        10: 'pop',
        14: 'montage',
        51: 'grunt',
        61: 'grunt',
        92: 'bell',
        108: 'fanfare',
        121: 'rustle',
        129: 'laugh',
      },
      moai: { 3: 'rustle', 8: 'desert', 9: 'wind', 52: 'thud', 95: 'rustle', 102: 'grunt' },
      sword: { 14: 'grunt', 40: 'grunt', 60: 'grunt', 81: 'saber', 96: 'choir', 128: 'fanfare', 137: 'gem' },
      boulder: { 2: 'temple', 4: 'crumble', 24: 'thump', 37: 'wah' },
      broom: { 3: 'whoosh', 20: 'magic', 48: 'ragtime', 78: 'splash', 90: 'splash', 104: 'wah', 115: 'wah', 128: 'whoosh' },
      saber: { 3: 'whoosh', 9: 'saber', 30: 'dojo', 37: 'saber', 60: 'clang', 112: 'whoosh', 121: 'hello' },
      snap: { 14: 'space', 30: 'gem', 45: 'gem', 61: 'pop', 71: 'wind', 109: 'wah' },
      uphill: { 33: 'grunt', 61: 'grunt', 62: 'savanna', 85: 'wah', 101: 'crumble' },
      moonride: { 2: 'twinkle', 3: 'space', 26: 'whoosh' },
      flee: { 2: 'wah', 24: 'thump' },
      getup: { 12: 'grunt', 32: 'chip' },
      flake: { 27: 'gem', 44: 'slurp', 59: 'laugh' },
      snowman: { 5: 'snow', 6: 'snowtune', 46: 'snow', 68: 'thump', 74: 'laugh', 88: 'snow' },
      snowball: { 8: 'snow', 31: 'whoosh', 57: 'laugh' },
      lights: { 4: 'snowtune', 20: 'tick', 40: 'tick', 46: 'twinkle', 84: 'laugh' },
      carols: { 5: 'lullaby', 36: 'pebble' },
      slide: { 1: 'ice', 27: 'ice' },
      stone: { 11: 'chip', 26: 'thud' },
      lava: { 8: 'chase', 9: 'wah', 12: 'hop', 20: 'hop', 28: 'hop', 54: 'steam', 80: 'bubbles', 108: 'bubbles', 132: 'fire' },
      green: { 38: 'roar', 40: 'monster', 63: 'thump', 112: 'roar', 119: 'wah' },
      rps: { 28: 'knock', 36: 'knock', 42: 'knock', 50: 'tiptoe', 98: 'thud', 110: 'sad', 141: 'grunt' },
      mount: { 18: 'chip', 36: 'chip', 52: 'march', 60: 'thud', 96: 'crumble', 118: 'chip', 141: 'hello' },
      press: { 8: 'tiptoe', 50: 'creak', 60: 'creak', 74: 'crack', 82: 'crumble', 95: 'sad', 120: 'crumble' },
      conduct: { 4: 'toccata', 36: 'pebble' },
    },
    /* what he does all day: softer, unless you asked to see it */
    ends: {
      tunes: { first: { 4: 'rustle', 11: 'thud' }, last: { 2: 'thud', 9: 'rustle' } },
    },
    soft: {
      types: { 2: 'gem', 11: 'gem', 19: 'gem', 27: 'gem', 39: 'gem', 47: 'gem', 55: 'gem', 63: 'gem', 79: 'gem', 87: 'gem' }, // prettier-ignore
      idle: { 12: 'grunt' },
      sway: { 13: 'lullaby' },
      stars: { 12: 'twinkle' },
      think: { 12: 'gem' },
      ponder: { 12: 'grunt' },
      deep: { 22: 'grunt' },
      work: { 3: 'gem', 12: 'gem', 25: 'gem', 36: 'gem', 47: 'gem' },
      scribe: { 6: 'scribble', 14: 'scribble', 32: 'scribble', 47: 'scribble' },
      read: { 12: 'page', 42: 'page' },
      search: { 20: 'grunt' },
      sleep: { 7: 'snore', 31: 'snore' },
      peek: { 12: 'grunt' },
    },
  };
}
