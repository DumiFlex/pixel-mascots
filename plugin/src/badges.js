/* The ribbon on what other plugins brought: a small picture and a colour for each. A plugin can bring its own (`icon` and `colour`
   in docs/other-plugins.md). These are for those that don't, and a piece of a puzzle for everybody else. */
const COLOURS = {
  k: '#17131f',
  g: '#35c26a',
  d: '#22303a',
  w: '#ffffff',
  y: '#ffd45e',
  b: '#4fa8e8',
  o: '#c98a4a',
  s: '#c3ced8',
};
const MARKS = {
  /* a chip */
  hwmon: [
    '#1f8a55',
    '.k.k.k.k.',
    'kgggggggk',
    '.gdddddg.',
    'kgdwyddgk',
    '.gdyyddg.',
    'kgdddddgk',
    '.gdddddg.',
    'kgggggggk',
    '.k.k.k.k.',
  ],
  /* a picture in a speech bubble */
  'comfy-chat': [
    '#c23a6b',
    '.wwwwwww.',
    'wwwwwwwww',
    'wbbbbbybw',
    'wbbbbyyyw',
    'wbbgbbybw',
    'wbgggbbgw',
    'wgggggggw',
    '.wwwwwww.',
    '..ww.....',
  ],
  /* a clipboard */
  'clean-paste': [
    '#2b6cb0',
    '..kkkkk..',
    'ookssskoo',
    'owwkkkwwo',
    'owwwwwwwo',
    'owbbbbbwo',
    'owwwwwwwo',
    'owbbbwwwo',
    'owwwwwwwo',
    'ooooooooo',
  ],
};
const PUZZLE = [
  '#6b5bb0',
  '...yy....',
  '..yyyy...',
  'yyyyyyyy.',
  'yyyyyyyyy',
  'y.yyyyyyy',
  '..yyyyyy.',
  'y.yyyyyy.',
  'yyyy.yyy.',
  'yyy...yy.',
];
/* what fits on a card of a long name: its first words, as "Hardware" for Hardware Monitor */
const ROOM = 11;
export const shortened = name => {
  let out = '';
  for (const word of name.split(' ')) {
    if (out && `${out} ${word}`.length > ROOM) break;
    out = out ? `${out} ${word}` : word;
  }
  return out;
};
const made = new Map();
/* { icon: { w, h, px }, colour } for the `from` of a thing */
export function markOf({ id, icon, colour }) {
  if (!made.has(id)) {
    const [paint, ...rows] = Object.hasOwn(MARKS, id) ? MARKS[id] : PUZZLE;
    made.set(id, {
      colour: paint,
      icon: { w: rows[0].length, h: rows.length, px: rows.flatMap(r => [...r].map(c => COLOURS[c] || null)) },
    });
  }
  const own = made.get(id);
  return { icon: icon || own.icon, colour: colour || own.colour };
}
