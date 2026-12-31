/* The mascots on the phone, over other apps (?over) or as the wallpaper (?paper). The Android part draws this page and says where
   the bars and the keyboard are. Over other apps this page says in return where something is to be seen, see Over.java. */
import { createMascots, css, packs } from '../../player/all.js';
import { FEET, HIGH, SPEED, cut } from '../../player/backgrounds/index.js';
import { GROUNDS, choice } from './own.js';

const { phone } = window,
  q = new URLSearchParams(location.search),
  paper = q.has('paper'),
  layer = document.getElementById('layer'),
  back = document.getElementById('back'),
  DOT = 3, // px: a drawn pixel of the wallpaper
  SPARE = 10, // px around everything, so there is a window before somebody gets there
  WIDE = 0.45, // of the screen: what is wider than that isn't put into small windows
  TINY = 12, // px: confetti and sparks aren't either, there are many and nobody taps them
  DRAWN = 'canvas, .pxm-say, .pxm-track, .pxm-line, .pxm-extra, svg, img';

/* Where in a canvas something is drawn: most of them are far larger than whoever is in them */
const inked = new WeakMap(),
  put = CanvasRenderingContext2D.prototype.putImageData;
CanvasRenderingContext2D.prototype.putImageData = function (img, ...more) {
  put.call(this, img, ...more);
  const { width: w, height: h } = img,
    d = new Uint32Array(img.data.buffer),
    step = Math.max(1, Math.floor(w / 104));
  let x0 = w,
    y0 = h,
    x1 = -1,
    y1 = -1;
  for (let y = 0; y < h; y += step)
    for (let x = 0; x < w; x += step)
      if (d[y * w + x]) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        y1 = y;
      }
  inked.set(this.canvas, x1 < 0 ? null : [x0 / w, y0 / h, (x1 + step) / w, (y1 + step) / h]);
};

document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
let own = choice(phone.own()),
  stop = null;
const store = createMascots({
  packs,
  key: 'pixel-mascots-phone',
  places: [{ id: 'floor' }, { id: 'ceiling', hang: true }],
  points: false,
  onMenu: () => true, // no panel here yet
  onPanel: () => (phone.open(), true),
  defaults: { places: ['floor', 'ceiling'], company: false },
});
window.store = store;

const ratio = devicePixelRatio;
let top = 0,
  bottom = 0;
const ground = () => bottom + (paper ? 10 + innerHeight * GROUNDS[own.ground] : 0);
window.edges = (t, b) => {
  top = t / ratio;
  bottom = b / ratio;
  layer.style.top = `${top}px`;
  layer.style.bottom = `${ground()}px`;
  draw();
};
window.own = text => {
  own = choice(text);
  apply();
};
/* Over other apps they are there already: then nobody is in the wallpaper as well */
const here = () => !paper || q.has('preview') || !phone.out();
function apply() {
  layer.style.bottom = `${ground()}px`;
  store.set({ pets: own.who, size: own.size, bubbles: own.bubbles });
  if (here() && !stop) stop = store.mount(layer);
  else if (!here() && stop) {
    stop();
    stop = null;
    layer.replaceChildren();
  }
  draw();
}
let f = 0;
function draw() {
  if (!paper) return;
  const w = Math.ceil(innerWidth / DOT),
    h = Math.ceil(innerHeight / DOT),
    feet = Math.round((innerHeight - ground()) / DOT);
  if (w < 20 || h < HIGH - FEET) return;
  const p = cut(own.scene, w, h, { f, feet, dark: false });
  back.width = w;
  back.height = h;
  back.style.width = `${w * DOT}px`;
  p.onto(back);
}
if (paper)
  setInterval(() => {
    if (document.hidden) return;
    f++;
    draw();
  }, 1000 / SPEED);

/* ---- where something is to be seen ---- */
let said = '';
function look() {
  requestAnimationFrame(look);
  const list = [];
  let big = false;
  for (const e of layer.querySelectorAll(DRAWN)) {
    if (e.closest('.pxm-say') && !e.matches('.pxm-say')) continue;
    const s = getComputedStyle(e);
    if (s.display === 'none' || s.visibility === 'hidden' || s.opacity === '0') continue;
    const say = e.matches('.pxm-say'),
      picture = e.matches('canvas, svg, img');
    if (!say && !picture && s.backgroundImage === 'none' && s.backgroundColor === 'rgba(0, 0, 0, 0)' && !e.textContent.trim()) continue;
    const r = e.getBoundingClientRect(),
      i = inked.has(e) ? inked.get(e) : [0, 0, 1, 1];
    if (!i || !r.width || !r.height) continue;
    /* somebody who looks the other way is the same picture turned round */
    const turned = new DOMMatrix(s.transform).a < 0,
      [a, c] = turned ? [1 - i[2], 1 - i[0]] : [i[0], i[2]],
      x = r.left + a * r.width,
      y = r.top + i[1] * r.height,
      w = (c - a) * r.width,
      h = (i[3] - i[1]) * r.height;
    if (x > innerWidth || y > innerHeight || x + w < 0 || y + h < 0) continue;
    if (!say && (w > innerWidth * WIDE || h > innerHeight * WIDE || (!picture && w < TINY && h < TINY))) {
      big = true;
      continue;
    }
    list.push(
      [(x - SPARE) * ratio, (y - SPARE) * ratio, (w + 2 * SPARE) * ratio, (h + SPARE) * ratio].map(n => Math.round(n / 8) * 8),
    );
  }
  const now = `${big}|${list.map(l => l.join()).join(';')}`;
  if (now === said) return;
  said = now;
  phone.at?.(now.slice(now.indexOf('|') + 1), big);
}
window.again = () => (said = '');

window.edges(...JSON.parse(phone.edges?.() ?? '[0,0]'));
apply();
if (!paper) look();
