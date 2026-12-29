/* The book of moments where there is no page: a picture of what is open, and where on it something can be pressed. Whoever shows it
   puts the picture on their own screen and says what was pressed; everything else is the same book as in the desktop app (album.js).

   createFlat({ album, show }) shows by show({ picture, k, w, h, spots, name, note, says, key }), or show(null) when it is closed:
     picture  a canvas, `fine` times as large as the page
     w, h     how large it should be, in pixels of the room; spots, name and note are { x, y, w, h } in the same ones
     spots    also { n, label, on }: press(n) presses it
     name     also { text }: the name of the moment, to change with rename(text)
     note     also { text, day }: what you wrote about the day, to change with write(text) */
import { measure } from '../pictures/grid.js';
import { JERSEY, NUNITO } from './letters.js';
import { fonts } from './pen.js';

Object.assign(fonts, { pixel: JERSEY, small: NUNITO });

/* what you wrote about the day, on its lines. In a page that is a field of its own */
function writes({ picture, fine }, { x, y, w, h, step, size }, text, empty) {
  const g = picture.getContext('2d'),
    out = [];
  for (const line of (text || empty).split('\n')) {
    let l = '';
    for (const word of line.split(' ')) {
      const next = l ? `${l} ${word}` : word;
      if (l && measure(next, size) > w) {
        out.push(l);
        l = word;
      } else l = next;
    }
    out.push(l);
  }
  g.font = `700 ${size * fine}px 'Pixel Mascots Small'`;
  g.fillStyle = text ? '#5a6fae' : '#b9a583';
  out.slice(0, Math.floor(h / step)).forEach((l, i) => g.fillText(l, x * fine, (y + 13 + i * step) * fine));
}
export function createFlat({ album, show, words }) {
  const { flat } = album;
  let done = null, // what is on the screen
    spots = [],
    first = 0, // which page comes first where both don't fit
    run = 0;
  const box = ({ x, y, w, h }) => ({ x: x * done.k, y: y * done.k, w: w * done.k, h: h * done.k });
  const put = next => {
    done = next;
    const { v, p, k, picture, fine } = done;
    spots = p.spots.map(s => ({ ...s, label: s.label === 'close' ? words('book_close') : s.label }));
    if (p.strip && v.to > v.from)
      for (let i = 0; i < p.strip.many; i++)
        spots.push({
          x: p.strip.x + (i * p.strip.w) / p.strip.many,
          y: p.strip.y,
          w: p.strip.w / p.strip.many,
          h: p.strip.h,
          label: `${words('dragIt')} ${i + 1}`,
          does: { at: v.from + (i / (p.strip.many - 1)) * (v.to - v.from) },
        });
    if (p.note) writes(done, p.note, v.note, words('book_note'));
    show({
      picture,
      fine,
      k,
      w: p.w * k,
      h: p.h * k,
      book: done.book,
      spots: spots.map((s, n) => ({ ...box(s), n, label: s.label, ...('on' in s && { on: !!s.on }) })),
      name: p.name && { ...box(p.name), text: v.rec?.name || '' },
      note: p.note && { ...box(p.note), text: v.note || '', day: v.day, letters: p.note.size * k, line: p.note.step * k },
      says: flat.says,
      turns: [-1, 1].map(by => (done.half && done.side !== (by > 0 ? 1 : 0)) || p.spots.some(s => s.does.turn === by)),
    });
    if (done.both.news) flat.see(v, done.both.news, done.half ? done.side : undefined);
  };
  async function draw() {
    const n = ++run,
      v = flat.view;
    if (!v) {
      done = null;
      return show(null);
    }
    try {
      const next = await flat.draw(v, done, first);
      if (n !== run) return undefined;
      if (!next) return flat.lost(v);
      if (next.half) first = 0;
      return put(next);
    } catch (e) {
      console.error(e);
      return n === run && album.close();
    }
  }
  flat.hear(draw);
  /* one page on or back: the other one of these two, or another day */
  function step(by) {
    if (!done) return undefined;
    if (done.half && done.side !== (by > 0 ? 1 : 0)) return put(flat.turned(done, by > 0 ? 1 : 0));
    if (!done.both.spots.some(s => s.does.turn === by)) return undefined;
    first = by > 0 ? 0 : 1;
    return flat.does({ turn: by });
  }
  return {
    step,
    draw,
    press(n) {
      const s = spots[n];
      if (!s) return undefined;
      if ('at' in s.does) return flat.move(done.v, s.does.at);
      return s.does.turn ? step(s.does.turn) : flat.does(s.does);
    },
    rename(text) {
      const name = String(text).trim().slice(0, 40);
      return name && name !== done?.v.rec?.name ? flat.does({ name }) : undefined;
    },
    /* it stays as it is on the screen: whoever writes sees it in the field already */
    write(day, text) {
      flat.writeDay(day, { note: String(text).slice(0, 400) });
      if (done?.v.day === day) done.v.note = String(text).slice(0, 400);
    },
    close: () => flat.does({ close: true }),
  };
}
