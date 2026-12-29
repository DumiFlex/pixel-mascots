/* The page with the emojis and GIFs of all eight. The emojis are small pictures and there at once. The GIFs together weigh
   more than 150 MB, so they are drawn here by the player, which only comes when somebody wants to see them. */
import { MASCOTS, NAMES, emojisOf } from './emojis.js?v=133';

const $ = id => document.getElementById(id),
  still = matchMedia('(prefers-reduced-motion: reduce)').matches,
  MOST = 60, // tiles at once, then a button for more
  TASTE = 6, // GIFs of each while everybody is shown
  /* what people look for first: how they do these things */
  FIRST = ['hello', 'done', 'tap', 'failed', 'writing', 'asleep'];
const make = (tag, props = {}, ...kids) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
};
const button = (textContent, onclick, ...kids) => {
  const b = make('button', { type: 'button', onclick }, ...kids);
  b.append(textContent);
  return b;
};
/* a picture for each kind of screen, so a drawn pixel is always a whole one */
const face = id =>
  make('img', {
    srcset: [[32, 1], [40, 1.25], [48, 1.5], [64, 2]].map(([n, x]) => `site/icons/${id}-${n}.png?v=133 ${x}x`).join(', '), // prettier-ignore
    src: `site/icons/${id}-32.png?v=133`,
    alt: '',
    width: 32,
    height: 32,
  });

/* ---- what is chosen, also in the address: #gifs-salty ---- */
let kind = 'emojis',
  who = '',
  group = '',
  most = MOST;
const address = () => [kind, who && NAMES[who].toLowerCase()].filter(Boolean).join('-');
function read() {
  const [a, b] = location.hash.slice(1).split('-');
  kind = a === 'gifs' ? 'gifs' : 'emojis';
  who = MASCOTS.find(id => NAMES[id].toLowerCase() === b) || '';
  group = '';
}
const choose = o => {
  ({ kind = kind, who = who, group = '' } = o);
  most = MOST;
  $('find').value = '';
  history.replaceState(null, '', `#${address()}`);
  show();
};

/* ---- the emojis ---- */
const pngs = MASCOTS.flatMap(id => Object.entries(emojisOf(id)).map(([k, name]) => ({ id, k, name })));
const sticker = ({ id, k, name }) => {
  const file = `${id}_${k}.png`,
    at = `mascots/${id}/emojis/${file}`;
  return make(
    'a',
    { className: 'tile', href: at, download: file, title: `Download ${file}` },
    make('img', { src: at, alt: `${NAMES[id]}: `, width: 96, height: 96, loading: 'lazy' }),
    name,
  );
};

/* ---- the GIFs ---- */
let player = null,
  coming = null,
  gifs = [];
const load = () =>
  (coming ||= Promise.all([import('../dist/pixel-mascots.mjs'), import('./kinds.mjs?v=133')]).then(([p, { byKind }]) => {
    player = p;
    gifs = MASCOTS.flatMap(id => {
      const pack = p.packs.find(x => x.id === id);
      return byKind(pack).flatMap(g => g.ids.map(k => ({ id, k, pack, group: g.name, name: pack.anims[k].name })));
    });
  }));
/* only what can be seen moves */
const seen = new Set(),
  io = new IntersectionObserver(
    l => {
      for (const { target: c, isIntersecting } of l) {
        if (!isIntersecting) seen.delete(c);
        else {
          if (!c.box) measure(c);
          seen.add(c);
          put(c, still ? Math.min(20, c.total - 1) : 0);
        }
      }
    },
    { rootMargin: '60px' },
  );
const frame = document.createElement('canvas');
const draw = (c, f) => {
  const { pack, k } = c.of;
  player.paint(frame, pack.W, pack.H, pack.draw(k, f, pack.dress(pack.wear[0].id)));
};
function measure(c) {
  const { pack, k } = c.of,
    n = (c.total = pack.total(k)),
    step = Math.max(1, Math.floor(n / 12));
  let [x0, y0, x1, y1] = [pack.W, pack.H, 0, 0];
  for (let f = 0; f < n; f += step) {
    draw(c, f);
    const { data } = frame.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, pack.W, pack.H);
    for (let y = 0; y < pack.H; y++)
      for (let x = 0; x < pack.W; x++)
        if (data[(y * pack.W + x) * 4 + 3]) {
          x0 = Math.min(x0, x);
          x1 = Math.max(x1, x);
          y0 = Math.min(y0, y);
          y1 = Math.max(y1, y);
        }
  }
  /* always two pixels of the page for a drawn one. What is too large for its place is seen from close by, as the emoji is */
  const w = Math.min(x1 - x0 + 1, Math.floor(c.parentElement.clientWidth / 2)),
    h = Math.min(y1 - y0 + 1, Math.floor(c.parentElement.clientHeight / 2)),
    x = Math.max(x0, Math.min(x1 + 1 - w, Math.round(pack.feet.x - w / 2)));
  c.box = [x, y1 + 1 - h, w, h];
  c.width = w;
  c.height = h;
  c.style.width = `${w * 2}px`;
  c.style.height = `${h * 2}px`;
}
function put(c, f) {
  if (c.f === f) return;
  c.f = f;
  draw(c, f);
  const [x, y, w, h] = c.box,
    g = c.getContext('2d');
  g.clearRect(0, 0, w, h);
  g.drawImage(frame, x, y, w, h, 0, 0, w, h);
}
const tick = t => {
  requestAnimationFrame(tick);
  for (const c of seen) put(c, Math.floor((t / 1000) * c.of.pack.fps(c.of.k)) % c.total);
};
const film = of => {
  const { id, k, name } = of,
    c = make('canvas', { width: 1, height: 1, ariaHidden: 'true' }),
    file = `${NAMES[id].toLowerCase()}_${k.replaceAll('-', '_')}`,
    get = (text, folder, end) =>
      make('a', {
        href: `mascots/${id}/gifs/${folder}${k}.gif`,
        download: file + end,
        textContent: text,
        ariaLabel: `${text}: ${NAMES[id]}, ${name}`,
      });
  c.of = of;
  io.observe(c);
  return make(
    'div',
    { className: 'tile film' },
    make('span', {}, c),
    name,
    make('p', {}, get('Emoji', 'emoji/', '_emoji.gif'), get('GIF', '', '.gif')),
  );
};

/* ---- the page ---- */
const grid = (l, tile) => make('div', { className: 'grid' }, ...l.map(tile));
const taste = l => {
  const k = FIRST.map(state => [l[0].pack.states[state]].flat()[0]);
  return [...new Set([...k.map(k => l.find(x => x.k === k)).filter(Boolean), ...l])].slice(0, TASTE);
};
let turn = 0;
async function show() {
  const mine = ++turn,
    box = $('list');
  for (const b of $('kinds').children) b.ariaPressed = String(b.dataset.kind === kind);
  for (const b of $('who').children) b.ariaPressed = String(b.dataset.who === who);
  for (const p of document.querySelectorAll('[data-for]')) p.hidden = p.dataset.for !== kind;
  $('find').placeholder = kind === 'gifs' ? 'Search, e.g. sleep' : 'Search, e.g. rage';
  if (kind === 'gifs' && !player) {
    box.replaceChildren(make('p', { className: 'dots', ariaLabel: 'Loading' }, make('i'), make('i'), make('i')));
    try {
      await load();
    } catch {
      coming = null;
      if (mine === turn)
        box.replaceChildren(
          make('p', { textContent: 'The GIFs could not be loaded. Please try again.' }),
          button('Try again', show),
        );
      return;
    }
    if (!still && !tick.on) requestAnimationFrame(((tick.on = true), tick));
    if (mine !== turn) return;
  }
  const word = $('find').value.trim().toLowerCase(),
    all = kind === 'gifs' ? gifs : pngs,
    tile = kind === 'gifs' ? film : sticker,
    ofWho = all.filter(x => !who || x.id === who),
    groups = kind === 'gifs' && who ? [...new Set(ofWho.map(x => x.group))] : [];
  $('group').hidden = !groups.length;
  $('group').replaceChildren(
    ...['', ...groups].map(g => make('option', { value: g, textContent: g || 'All kinds', selected: g === group })),
  );
  io.disconnect();
  seen.clear();
  const l = ofWho.filter(
    x => (!group || x.group === group) && (!word || `${x.name} ${x.group || ''} ${x.k}`.toLowerCase().includes(word)),
  );
  const heading = (id, more) => make('header', {}, face(id), make('h2', { textContent: NAMES[id] }), ...more);
  const zip = id =>
    make('a', {
      className: 'zip',
      href: `mascots/${id}/emojis/${id}-emojis.zip`,
      download: '',
      textContent: `All ${Object.keys(emojisOf(id)).length} as a zip`,
      ariaLabel: `All emojis of ${NAMES[id]} as a zip`,
    });
  /* a word finds it for everybody, but still says whose it is */
  const by = MASCOTS.map(id => [id, l.filter(x => x.id === id)]).filter(([, x]) => x.length);
  if (!l.length) box.replaceChildren(make('p', { textContent: 'Nothing by that name.' }));
  else if (kind === 'emojis')
    box.replaceChildren(...by.map(([id, x]) => make('section', {}, heading(id, word ? [] : [zip(id)]), grid(x, tile))));
  else if (!who && !word)
    box.replaceChildren(
      ...by.map(([id, x]) =>
        make(
          'section',
          {},
          heading(id, [button(`All ${x.length}`, () => (choose({ who: id }), $('bar').scrollIntoView()))]),
          grid(taste(x), tile),
        ),
      ),
    );
  else {
    let left = most;
    const parts = by.map(([id, x]) => {
      const some = x.slice(0, left);
      left -= some.length;
      return some.length ? make('section', {}, heading(id, []), grid(some, tile)) : '';
    });
    box.replaceChildren(...parts.filter(Boolean));
    if (l.length > most)
      box.append(
        make(
          'p',
          { className: 'more' },
          button(`Show more (${l.length - most} left)`, () => ((most += MOST), show())),
        ),
      );
    box.querySelector('.more button')?.classList.add('main');
  }
}

for (const b of $('kinds').children) b.onclick = () => choose({ kind: b.dataset.kind });
$('who').append(
  ...['', ...MASCOTS].map(id => {
    const b = button(id ? NAMES[id] : 'Everybody', () => choose({ who: id }), ...(id ? [face(id)] : []));
    b.dataset.who = id;
    return b;
  }),
);
$('find').oninput = () => ((most = MOST), show());
$('group').onchange = e => ((group = e.target.value), (most = MOST), show());
onhashchange = () => (read(), show());
read();
show();
