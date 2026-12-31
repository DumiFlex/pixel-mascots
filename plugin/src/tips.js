/* What the page About is made of, the same in every version and on the website: where somebody can leave a tip for the person
   who makes the mascots, a small picture for each, and the other addresses. The names are names, so nobody translates them. */
export const TIPS = [
  { id: 'github', name: 'GitHub Sponsors', short: 'Sponsors', url: 'https://github.com/sponsors/DumiFlex' },
  { id: 'kofi', name: 'Ko-fi', short: 'Ko-fi', url: 'https://ko-fi.com/dumiflex' },
  { id: 'paypal', name: 'PayPal', short: 'PayPal', url: 'https://paypal.me/DumiFlex' },
];
/* [what it is called in words.js, address] */
export const LINKS = [
  ['website', 'https://mascots.dumiflex.dev/'],
  ['gallery', 'https://mascots.dumiflex.dev/gallery.html'], // everybody who left a tip
  ['problem', 'https://github.com/DumiFlex/pixel-mascots/issues'],
  ['fanMade', 'https://mascots.dumiflex.dev/fan-made.html'], // whose they are, and how their owners reach us
  ['creditsAll', 'https://github.com/DumiFlex/pixel-mascots/blob/main/CREDITS.md'],
  ['impressum', 'https://wp.dumiflex.dev/impressum'],
];
/* who signs the letter: everybody who comes with the project, and nobody somebody added */
export const signed = packs => packs.filter(p => !p.custom && !p.from);
/* in what: his best after a tip */
export const dressed = (p, tipped) => ((tipped && p.wear.find(x => x.reward === 'tip')) || p.wear[0]).id;
/* and as much of them as their picture under it needs */
export const crewOf = (packs, tipped) =>
  signed(packs).map(p => ({ id: p.id, name: p.name, looks: [dressed(p, tipped), p.colours[0]?.id || ''] }));

/* a heart, a cup and a coin: 12 by 11, a letter for each colour */
export const INKS = {
  k: '#33202c',
  r: '#e8435a',
  p: '#ff9aa8',
  d: '#b02840',
  c: '#fff2dc',
  s: '#d9c3a4',
  b: '#6b3f24',
  g: '#f7c234',
  y: '#fff0a8',
  o: '#c98a1b',
  v: '#c9d3e6',
};
export const STAMPS = {
  github: [
    '..kkk..kkk..',
    '.krrrkkrrrk.',
    'krpprrrrrrrk',
    'krprrrrrrrrk',
    'krrrrrrrrrdk',
    '.krrrrrrrdk.',
    '..krrrrrdk..',
    '...krrrdk...',
    '....krdk....',
    '.....kk.....',
    '............',
  ],
  kofi: [
    '...v..v.....',
    '..v..v......',
    '...v..v.....',
    'kkkkkkkkk...',
    'kbbbbbbbkkk.',
    'kccccccck.k.',
    'kccrcrcck.k.',
    'kccrrrcckkk.',
    'kcccrcssk...',
    '.kcccssk....',
    '..kkkkk.....',
  ],
  paypal: [
    '...kkkkkk...',
    '..kyygggok..',
    '.kyyggggook.',
    'kyggggggggok',
    'kygoggggogok',
    'kygoggggogok',
    'kyggggggggok',
    'kygoooooogok',
    '.kggggggook.',
    '..kggggook..',
    '...kkkkkk...',
  ],
  /* what is still to come for a tip has this on it, and this one where the price is on others */
  seal: [
    '.....ccccc.....',
    '...cckkkkkcc...',
    '..ckkrrrrrkkc..',
    '.ckrrprrrrrrkc.',
    '.ckrprrrrrrrkc.',
    'ckrrgrrgrrgrrkc',
    'ckrrggrgrggrrkc',
    'ckrrgggggggrrkc',
    'ckrrgggggggrdkc',
    'ckrrooooooordkc',
    '.ckrrrrrrrrdkc.',
    '.ckrrrrrrrddkc.',
    '..ckkrrdddkkc..',
    '...cckkkkkcc...',
    '.....ccccc.....',
  ],
  heart: ['.kk.kk.', 'krpkrrk', 'krrrrrk', 'krrrrrk', '.krrrk.', '..krk..', '...k...'],
};
/* [how wide, how high] */
export const sizeOf = id => [STAMPS[id][0].length, STAMPS[id].length];
/* the parts of one, as [x, y, how wide, colour] */
export const partsOf = id =>
  STAMPS[id].flatMap((row, y) => [...row.matchAll(/(\w)\1*/g)].map(m => [m.index, y, m[0].length, INKS[m[1]]]));
export const stampOf = (id, k) => {
  const [w, h] = sizeOf(id),
    parts = partsOf(id).map(([x, y, n, c]) => `<path fill='${c}' d='M${x} ${y}h${n}v1h-${n}z'/>`);
  return `<svg xmlns='http://www.w3.org/2000/svg' width='${w * k}' height='${h * k}' viewBox='0 0 ${w} ${h}' shape-rendering='crispEdges'>${parts.join('')}</svg>`;
};
