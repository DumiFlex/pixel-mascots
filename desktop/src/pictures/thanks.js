/* The gallery in the book: everybody who left a tip and chose a name, in the order they came. The very first has the large painting on
   the first page, the others hang in rows of three. The frames are those of the website (player/gallery). */
import { Picture } from '../../../player/backgrounds/brushes.js';
import { TALL, WIDE, framed, painting, plate, tag } from '../../../player/gallery/draw.js';
import { dayOf } from '../../../player/gallery/list.js';
import { LEFT, PAGE, RIGHT, numbers, open, ribbon, spot, turn } from './book.js';
import { make } from './grid.js';

const INK = '#4a3a30',
  SOFT = '#94806a',
  NAME = '#3a2208',
  BIG = { x: 28, y: 22, w: 236, h: 150, b: 10 },
  SMALL = { x: 9, y: 15, right: 98, down: 117 },
  NINE = 9;
/* every two pages: where they begin and how many are on them. There is always one frame left for the next one */
export const spreadsOf = n => 1 + Math.ceil(Math.max(0, n - NINE) / (2 * NINE));
const from = i => (i ? 1 + NINE + (i - 1) * 2 * NINE : 0);

/* the title font has the letters of Latin only */
const named = (p, text, x, y) =>
  /[^ -\u024f]/.test(text)
    ? p.small(text, x, y, { colour: NAME, align: 'center', size: 13, most: 134 })
    : p.title(text, x, y, { colour: NAME, align: 'center', most: 134, lines: 1 });

/* i: which two pages. donors: all of them. says: why the names aren't here, if that is so. A frame leads to { visit: their page } or, an
   empty one, to { tip } */
export function thanksPages({ donors, packs, i, says, half, news }, t) {
  const p = open('thanks', t, half, news),
    top = PAGE.y + 6,
    names = [];
  const lay = (pic, a, b) => p.x.drawImage(pic.onto(make(1, 1)[0]), a, b);
  const leads = (d, x, y, w, h, name) => {
    names.push(name);
    if (!d) spot(p, { tip: true }, x, y, w, h, `${name} ${t('thanks_tip')}`);
    else if (d.link) spot(p, { visit: d.link }, x, y, w, h, t('thanks_visit', { name }));
  };
  const nine = (left, n) => {
    const pic = new Picture(304, 354);
    for (let k = 0; k < NINE && n + k <= donors.length; k++) {
      const d = donors[n + k],
        x = SMALL.x + (k % 3) * SMALL.right,
        y = SMALL.y + Math.floor(k / 3) * SMALL.down,
        name = d ? d.name || t('thanks_somebody') : t('thanks_you');
      framed(pic, x, y, WIDE, TALL, d, packs);
      tag(pic, x - 2, y + TALL + 9, 84, 13, d);
      p.small(name, left + x + WIDE / 2, top + y + TALL + 13, { colour: NAME, align: 'center', size: 8.4, most: 76 });
      leads(d, left + x - 7, top + y - 12, WIDE + 14, TALL + 29, name);
    }
    lay(pic, left, top - 5);
  };
  if (!i) {
    const [d] = donors,
      pic = new Picture(292, 248),
      a = LEFT - 4,
      b = top + 42,
      name = d ? d.name || t('thanks_somebody') : says.length ? '…' : t('thanks_free');
    p.title(t('thanks_title'), LEFT, PAGE.y + 30, { colour: INK });
    p.small(t('thanks_about'), LEFT, PAGE.y + 45, { colour: SOFT, size: 9, most: 284 });
    painting(pic, BIG.x, BIG.y, BIG.w, BIG.h, d, packs, BIG.b);
    plate(pic, 66, 196, 160, 40, '#d9a33c');
    lay(pic, a, b);
    named(p, name, a + 146, b + 216);
    p.small(
      d ? [t('thanks_first'), d.on && dayOf(d.on)].filter(Boolean).join(' · ') : says.length ? '' : t('thanks_first_free'),
      a + 146,
      b + 228,
      {
        colour: '#5a3508',
        align: 'center',
        size: 8,
      },
    );
    if (d || !says.length) leads(d, a + BIG.x - BIG.b, b + BIG.y - BIG.b, BIG.w + 2 * BIG.b, 224, name);
    says.forEach((s, k) => p.small(s, LEFT + 142, b + 254 + k * 12, { colour: SOFT, align: 'center', size: 9, most: 284 }));
    if (d) nine(RIGHT - 3, 1);
  } else {
    nine(LEFT - 6, from(i));
    nine(RIGHT - 3, from(i) + NINE);
  }
  numbers(p, i * 2 + 1);
  turn(p, [i > 0, i < spreadsOf(donors.length) - 1], t, news);
  ribbon(p, '#c98a2b');
  p.names = names;
  return p;
}
