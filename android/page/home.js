/* The app itself: who comes along, how large they are, and the two ways to let them out. */
import { packs } from '../../player/all.js';
import { cut, nameOf } from '../../player/backgrounds/index.js';
import { still } from '../../player/tidy.js';
import { paint } from '../../player/animator.js';
import { GROUNDS, MOST, SCENES, SIZES, choice } from './own.js';

const { phone } = window,
  $ = id => document.getElementById(id);
let own = choice(phone.own());
const keep = change => {
  own = { ...own, ...change };
  phone.keep(JSON.stringify(own));
  show();
};
const button = (to, text, pressed, act, canvas) => {
  const b = document.createElement('button');
  if (canvas) b.append(canvas);
  b.append(text);
  b.onclick = act;
  b.dataset.is = pressed;
  to.append(b);
};
for (const p of packs) {
  const c = document.createElement('canvas'),
    s = still(p);
  let [x0, y0, x1, y1] = [p.W, p.H, 0, 0];
  for (let i = 0; i < s.length; i++)
    if (s[i]) {
      const x = i % p.W,
        y = Math.floor(i / p.W);
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x + 1);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y + 1);
    }
  const w = x1 - x0,
    px = [];
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) px.push(s[y * p.W + x]);
  paint(c, w, y1 - y0, px);
  button(
    $('who'),
    p.name,
    p.id,
    () => {
      const has = own.who.includes(p.id);
      if (has ? own.who.length > 1 : own.who.length < MOST)
        keep({ who: has ? own.who.filter(x => x !== p.id) : [...own.who, p.id] });
    },
    c,
  );
}
for (const s of SIZES) button($('size'), s[0].toUpperCase() + s.slice(1), s, () => keep({ size: s }));
button($('solid'), 'Solid', 'true', () => keep({ solid: true }));
button($('solid'), 'A little see-through', 'false', () => keep({ solid: false }));
for (const s of SCENES) {
  const c = document.createElement('canvas');
  cut(s, 90, 150, { feet: 132 }).onto(c);
  button($('scene'), nameOf(s), s, () => keep({ scene: s }), c);
}
for (const g of Object.keys(GROUNDS)) button($('ground'), g, g, () => keep({ ground: g }));
$('out').onclick = () => phone.out(!phone.out());
$('measure').onclick = () => {
  if (!phone.out()) return ($('fast').textContent = 'Let them out first.');
  $('measure').disabled = true;
  $('fast').textContent = 'Counting for ten seconds…';
  phone.measure();
};
window.measured = n => {
  $('measure').disabled = false;
  $('fast').textContent = `${n} pictures a second at best. ${n >= 45 ? 'That is smooth.' : n >= 24 ? 'That is fine, not perfect.' : 'That is too few, please tell me.'}`;
};
$('paper').onclick = () => phone.paper();

function show() {
  const on = phone.out();
  $('out').textContent = on ? 'Send them home' : 'Let them out';
  $('out').classList.toggle('on', on);
  $('how').textContent = on
    ? 'They are out. Open any other app. You can also send them home from the notification.'
    : 'They walk over your other apps. Android asks you to allow that once.';
  $('count').textContent = `${own.who.length} of ${MOST} at most.`;
  $('what').textContent = own.solid
    ? 'They are drawn as they are. What is right behind them can’t be touched, everything beside them can.'
    : 'As far as Android allows, in one piece. Compare which one looks better to you.';
  const mark = (id, is) => {
    for (const b of $(id).children) b.setAttribute('aria-pressed', String(is(b.dataset.is)));
  };
  mark('who', x => own.who.includes(x));
  mark('size', x => x === own.size);
  mark('solid', x => x === String(own.solid));
  mark('ground', x => x === own.ground);
  mark('scene', x => x === own.scene);
}
window.fresh = show;
phone.keep(JSON.stringify(own));
show();
