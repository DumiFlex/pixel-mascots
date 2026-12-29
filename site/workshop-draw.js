/* Draw: all animations as strips of pictures, and the editor for one of them */
import { INKS, TOOLS, pad } from './workshop-pad.js?v=133';
import { FIRST, first } from './workshop-moves.mjs?v=133';
import { MOST, blank, bounds, copy, lay } from './workshop-sheet.mjs?v=133';
import { GROUPS, STATES } from '../dist/pixel-mascots.mjs';

/* what is worth drawing first */
const ORDER = ['idle', 'walk', 'happy', 'sleep', 'work', 'sad', 'wave', 'run', 'eat', 'read', 'fall', 'jump'],
  SAYS = { idle: 'Standing', walk: 'Walking', run: 'Running', carry: 'Carrying', sneak: 'On tiptoe', flee: 'Running away', fly: 'Flying', swim: 'Swimming', work: 'Working', read: 'Reading', sleep: 'Sleeping', happy: 'Happy', sad: 'Sad', fall: 'In the air', jump: 'Jumping', wave: 'Waving', eat: 'Eating' }; // prettier-ignore
export const titleOf = (n, a = {}) => a.name || SAYS[n] || n[0].toUpperCase() + n.slice(1).replace(/-/g, ' ');

export function draw({ make, press, show, moving, state, change, play }) {
  const el = make('div', { className: 'drawing' });
  let name = 'idle',
    at = 0,
    file = '', // which clothes are drawn: a sheet
    ghost = true,
    running = 0;
  const work = () => state().work,
    anim = () => work().raw.animations[name],
    sheet = () => (work().sheets.includes(file) ? file : work().file),
    ui = {};

  /* ---- the editor ---- */
  const colours = make('div', { className: 'inks' }),
    paint = make('input', { type: 'color', title: 'Another colour', ariaLabel: 'Another colour' }),
    p = pad({
      make,
      change: (pic, word) => change(() => work().put(name, at, pic, sheet()), `${word}-${name}-${at}`, { quick: true }),
      picked: c => hold(c),
    }),
    hold = c => {
      paint.value = p.colour(c);
      for (const b of colours.children) b.ariaPressed = String(b.value === c);
      if (['eraser', 'pick', 'move'].includes(p.state.tool)) p.tool('pen');
    };
  paint.oninput = () => hold(paint.value);
  const toolbar = make(
    'div',
    { className: 'tools', role: 'toolbar', ariaLabel: 'Tools' },
    ...Object.entries(TOOLS).map(([id, [words, key, art]]) =>
      press(icon(art), () => p.tool(id), { value: id, title: `${words} (${key.toUpperCase()})`, ariaLabel: words }),
    ),
  );
  function icon(rows) {
    const q = blank(11, 9);
    rows.forEach((r, y) => [...r].forEach((k, x) => INKS[k] && q.data.set([1, 3, 5].map(i => parseInt(INKS[k].slice(i, i + 2), 16)).concat(255), (y * 11 + x) * 4))); // prettier-ignore
    return show(q);
  }
  const mark = () => {
    for (const b of toolbar.children) b.ariaPressed = String(b.value === p.state.tool);
    ui.part.hidden = p.state.tool !== 'move';
  };
  p.el.addEventListener('tool', mark);
  ui.sizes = make('div', { className: 'ways small', role: 'group', ariaLabel: 'How thick' }, ...[1, 2, 3].map(n => press(String(n), e => {
    p.state.size = n;
    for (const b of ui.sizes.children) b.ariaPressed = String(b === e.currentTarget);
  }, { ariaPressed: String(n === 1), ariaLabel: `${n} pixels thick` }))); // prettier-ignore
  const toggle = (words, on, fn, title = '') => press(words, e => {
    const b = e.currentTarget,
      now = b.ariaPressed !== 'true';
    b.ariaPressed = String(now);
    fn(now);
  }, { ariaPressed: String(on), className: 'plain', title }); // prettier-ignore
  ui.part = make(
    'div',
    { className: 'do tight', hidden: true },
    press('All of it', () => p.all(), { className: 'plain' }),
    press('Copy', () => p.grab(), { className: 'plain' }),
    press('Paste', () => p.paste(), { className: 'plain' }),
    press('Delete', () => p.erase(), { className: 'plain' }),
    press('Into every picture', () => {
      const s = p.selected;
      if (!s) return show.say('Draw a box round something first.');
      p.drop();
      change(() => work().all(name, sheet()).forEach((q, i) => i !== at && work().put(name, i, over(q, s), sheet())));
      fill();
    }, { className: 'plain', title: 'Puts what is selected at the same place in all pictures of this animation' }), // prettier-ignore
  );
  const over = (q, s) => {
    const r = copy(q);
    for (let y = 0; y < s.h; y++)
      for (let x = 0; x < s.w; x++) {
        const i = (y * s.w + x) * 4,
          [a, b] = [s.at[0] + x, s.at[1] + y];
        if (s.data[i + 3] && a >= 0 && b >= 0 && a < r.w && b < r.h) r.data.set(s.data.subarray(i, i + 4), (b * r.w + a) * 4);
      }
    return r;
  };
  const nudge = (dx, dy) => {
    p.drop();
    const l = ui.every.checked ? work().all(name, sheet()).map((_, i) => i) : [at];
    change(() => {
      for (const i of l) {
        const q = work().picture(name, i, sheet());
        work().put(name, i, lay(blank(q.w, q.h), q, dx, dy), sheet());
      }
    }, `nudge-${name}`);
    fill();
  };
  ui.every = make('input', { type: 'checkbox' });

  /* ---- the strip ---- */
  const strip = make('ol', { className: 'film' }),
    speed = make('input', { type: 'range', min: 1, max: 24, step: 1 }),
    speedSays = make('output'),
    stay = make('input', { type: 'number', min: 20, max: 5000, step: 10 });
  speed.oninput = () => (speedSays.textContent = `${speed.value} a second`);
  speed.onchange = () => {
    change(() => {
      delete anim().times;
      anim().fps = +speed.value;
    });
    fill();
  };
  stay.onchange = () => {
    change(() => {
      const a = anim(),
        n = work().count(name),
        ms = Math.round(1000 / (a.fps || 8));
      a.times = Array.from({ length: n }, (_, i) => a.times?.[Math.min(i, a.times.length - 1)] || ms);
      a.times[at] = Math.max(20, Math.min(5000, Math.round(+stay.value || ms)));
      delete a.fps;
    });
    fill();
  };
  const pick = i => {
    p.drop();
    at = i;
    canvas();
    [...strip.children].forEach((c, j) => (c.firstElementChild.ariaPressed = String(j === at)));
    stay.value = anim().times?.[Math.min(at, anim().times.length - 1)] || Math.round(1000 / (anim().fps || 8));
  };
  const canvas = () => p.show(work().picture(name, at, sheet()), { ghost: ghost && at ? work().picture(name, at - 1, sheet()) : null }); // prettier-ignore
  const film = () => {
    const n = work().count(name);
    at = Math.min(at, n - 1);
    strip.replaceChildren(
      ...work().all(name, sheet()).map((q, i) => {
        const b = press(show(q), () => pick(i), { ariaLabel: `Picture ${i + 1} of ${n}`, ariaPressed: String(i === at), title: 'Drag to move it' }); // prettier-ignore
        b.append(make('small', { textContent: i + 1 }));
        b.onkeydown = e => {
          const to = { ArrowLeft: i - 1, ArrowRight: i + 1 }[e.key];
          if (to === undefined || to < 0 || to >= n) return;
          e.preventDefault();
          if (e.altKey) shift(i, to);
          else pick(to);
          strip.children[to].firstElementChild.focus();
        };
        b.draggable = true;
        b.ondragstart = e => e.dataTransfer.setData('application/x-picture', i);
        b.ondragover = e => e.dataTransfer.types.includes('application/x-picture') && e.preventDefault();
        b.ondrop = e => {
          const from = e.dataTransfer.getData('application/x-picture');
          if (from === '') return;
          e.preventDefault();
          e.stopPropagation();
          shift(+from, i);
        };
        return make('li', {}, b);
      }),
    );
  };
  const shift = (from, to) => {
    if (from === to || to < 0 || to >= work().count(name)) return;
    change(() => work().move(name, from, to));
    at = to;
    fill();
  };
  const add = q => {
    if (work().count(name) >= 60) return show.say('60 pictures are the most.');
    change(() => work().insert(name, at + 1, q));
    at++;
    fill();
  };

  /* ---- the list of animations ---- */
  const list = make('div', { className: 'anims' }),
    menu = make('div', { className: 'missing' });
  const names = () => {
    const has = work().names,
      by = n => (ORDER.includes(n) ? ORDER.indexOf(n) : 99);
    list.replaceChildren(
      ...[...has].sort((a, b) => by(a) - by(b)).map(n => {
        const a = work().raw.animations[n],
          b = press(moving(work().all(n), a.fps, a.times), () => ((name = n), (at = 0), fill(), play(n)), { ariaPressed: String(n === name) }); // prettier-ignore
        b.append(make('span', { textContent: titleOf(n, a) }));
        return b;
      }),
    );
    const none = [...ORDER, ...Object.keys(GROUPS)].filter((n, i, l) => l.indexOf(n) === i && !has.includes(n)),
      other = make('select', { ariaLabel: 'Something else' }, make('option', { value: '', textContent: 'Something else…' }), ...Object.entries(STATES).filter(([n]) => !has.includes(n) && n !== 'idle').map(([n, s]) => make('option', { value: n, textContent: s.split('. ')[0] })), make('option', { value: '+', textContent: 'One with a name of its own' })); // prettier-ignore
    other.onchange = () => {
      const n = other.value;
      if (n === '+') own();
      else if (n) ask(n);
    };
    menu.replaceChildren(
      make('h3', { textContent: 'Not drawn yet' }),
      make('p', { className: 'hint', textContent: 'It can do these already, the player moves another drawing for them. With pictures of their own they look better.' }), // prettier-ignore
      make('div', { className: 'do tight' }, ...none.map(n => press(SAYS[n] || n, () => ask(n), { className: 'plain', title: GROUPS[n] || '' })), other), // prettier-ignore
      ui.ask,
    );
  };
  ui.ask = make('div', { className: 'ask', hidden: true });
  const make_ = (n, a, more = {}) => {
    change(() => work().add(n, a.pictures, { ...a, ...more }));
    name = n;
    at = 0;
    ui.ask.hidden = true;
    fill();
    play(n);
    el.querySelector('.pad-view').scrollIntoView({ block: 'nearest' });
  };
  const ask = (n, more = {}) => {
    const still = work().picture('idle', 0),
      faces = work().raw.faces === 'left' ? -1 : 1,
      a = first(FIRST[n] ? n : ({ asleep: 'sleep', done: 'happy', failed: 'sad', hello: 'wave', scared: 'fall', party: 'happy', carry: 'walk', sneak: 'walk', flee: 'run', swim: 'idle', fly: 'jump' }[n] || 'wave'), still, faces); // prettier-ignore
    ui.ask.hidden = false;
    ui.ask.replaceChildren(
      make('b', { textContent: more.name || titleOf(n) }),
      make('small', { textContent: GROUPS[n] || STATES[n] || 'For tricks and secrets' }),
      make(
        'div',
        { className: 'do tight' },
        offer(moving(a.pictures, a.fps, a.times), 'A first version, made for you', () => make_(n, a, more)),
        offer(show(still), 'The standing picture, twice', () => make_(n, { fps: 4, pictures: [copy(still), copy(still)] }, more)),
        offer(show(work().picture(name, at)), 'A copy of what is open now', () => make_(n, { ...times(), pictures: work().all(name) }, more)), // prettier-ignore
      ),
    );
    ui.ask.scrollIntoView({ block: 'nearest' });
  };
  const times = () => {
    const { fps, times: t, once } = anim();
    return { ...(fps && { fps }), ...(t && { times: [...t] }), ...(once && { once }) };
  };
  const offer = (pic, words, fn) => {
    const b = press(pic, fn, { className: 'gait' });
    b.append(make('small', { textContent: words }));
    return b;
  };
  const own = () => {
    const input = make('input', { type: 'text', maxLength: 40, placeholder: 'Such as: Plays the flute', ariaLabel: 'Its name' }),
      go = () => {
        const said = input.value.trim(),
          id = said.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^[-0-9]+|-+$/g, '').slice(0, 30); // prettier-ignore
        if (!id) return input.focus();
        if (work().names.includes(id) || STATES[id] || GROUPS[id]) return show.say('That name is taken.');
        ask(id, { name: said });
      };
    input.onkeydown = e => e.key === 'Enter' && go();
    ui.ask.hidden = false;
    ui.ask.replaceChildren(make('b', { textContent: 'What does it show?' }), make('div', { className: 'do tight' }, input, press('Go on', go, { className: 'main small' }))); // prettier-ignore
    input.focus();
  };

  /* ---- the rest ---- */
  const inks = () => {
    colours.replaceChildren(
      ...work().colours(36).map(c => {
        const b = press('', () => hold(c), { value: c, title: c, ariaLabel: `Colour ${c}`, ariaPressed: String(c === p.state.colour) }); // prettier-ignore
        b.style.background = c;
        return b;
      }),
    );
  };
  const swap = () => {
    const from = p.state.colour;
    if (!work().colours(9999).includes(from)) return show.say('That colour isn’t in the drawings. Take one from there first.');
    const to = make('input', { type: 'color', value: from, ariaLabel: 'Into this one' });
    to.onchange = () => {
      change(() => work().recolour(from, to.value));
      fill();
      hold(to.value);
    };
    to.click();
    /* some browsers open it only from a control that is on the page */
    ui.swap.replaceChildren(make('label', {}, 'Into ', to));
  };
  ui.swap = make('span');
  ui.title = make('h3');
  ui.says = make('p', { className: 'hint' });
  ui.clothes = make('label', { className: 'pickone', hidden: true });
  ui.gone = press('Throw this animation away', () => {
    const n = name;
    if (['idle', 'walk'].includes(n)) return show.say('It needs this one.');
    change(() => work().drop(n));
    name = 'idle';
    at = 0;
    fill();
  }, { className: 'plain' }); // prettier-ignore
  const once = make('input', { type: 'checkbox', onchange: () => (change(() => (once.checked ? (anim().once = true) : delete anim().once)), play(name)) }), // prettier-ignore
    grow = (words, ...by) => press(words, () => {
      p.drop();
      const [w, h] = work().cell,
        [l, t, r, b] = by;
      if (w + l + r > MOST || h + t + b > MOST) return show.say(`${MOST} by ${MOST} is the most.`);
      change(() => work().room(...by));
      fill();
    }, { className: 'plain' }), // prettier-ignore
    trimmed = press('Cut away what is empty', () => {
      p.drop();
      let [l, t, r, b] = [Infinity, Infinity, 0, 0];
      for (const f of work().sheets) for (const n of work().names) for (const q of work().all(n, f)) {
        const x = bounds(q);
        if (x) [l, t, r, b] = [Math.min(l, x[0]), Math.min(t, x[1]), Math.max(r, x[2] + 1), Math.max(b, x[3] + 1)];
      }
      const [w, h] = work().cell;
      change(() => work().room(-l, -t, Math.max(r - w, 8 - w + l), Math.max(b - h, 8 - h + t)));
      fill();
    }, { className: 'plain' }); // prettier-ignore
  ui.size = make('span', { className: 'hint' });

  el.append(
    list,
    make(
      'div',
      { className: 'bench' },
      make(
        'div',
        { className: 'tray' },
        toolbar,
        make('div', { className: 'row' }, make('span', { textContent: 'Thick' }), ui.sizes),
        toggle('Both sides alike', false, on => ((p.state.mirror = on), canvas()), 'What you draw on one side comes on the other as well'),
        toggle('See the one before', true, on => ((ghost = on), canvas()), 'The picture before shines through'),
        colours,
        make('div', { className: 'row' }, paint, press('Change this colour everywhere', swap, { className: 'plain' }), ui.swap),
      ),
      make(
        'div',
        { className: 'table' },
        make('div', { className: 'head' }, ui.title, ui.clothes),
        ui.says,
        p.el,
        ui.part,
        strip,
        make(
          'div',
          { className: 'do tight' },
          press('Add a copy', () => add(copy(work().picture(name, at))), { className: 'plain' }),
          press('Add an empty one', () => add(blank(...work().cell)), { className: 'plain' }),
          press('Take it out', () => {
            if (work().count(name) < 2) return show.say('One picture has to stay.');
            p.drop();
            change(() => work().remove(name, at));
            fill();
          }, { className: 'plain' }), // prettier-ignore
          press('Mirror it', () => p.turn(), { className: 'plain' }),
          make('span', { className: 'nudge' }, ...[['←', -1, 0, 'left'], ['↑', 0, -1, 'up'], ['↓', 0, 1, 'down'], ['→', 1, 0, 'right']].map(([a, x, y, w]) => press(a, () => nudge(x, y), { className: 'plain', ariaLabel: `Move it ${w}` })), make('label', { className: 'tick' }, ui.every, 'all pictures')), // prettier-ignore
        ),
        make(
          'div',
          { className: 'sets' },
          make('label', { className: 'slide' }, make('span', { textContent: 'Speed' }), speed, speedSays),
          make('label', { className: 'count' }, 'This picture stays', stay, 'ms'),
          make('label', { className: 'tick' }, once, 'Ends on its last picture'),
        ),
        make(
          'details',
          {},
          make('summary', { textContent: 'More room, and other things' }),
          make('p', { className: 'hint' }, 'Every picture is ', ui.size, '. It needs some room above for jumping and at the sides for arms.'), // prettier-ignore
          make('div', { className: 'do tight' }, grow('Room above', 0, 4, 0, 0), grow('Room at the sides', 4, 0, 4, 0), grow('Room below', 0, 0, 0, 4), trimmed, ui.gone), // prettier-ignore
        ),
      ),
    ),
    menu,
  );
  p.tool('pen');

  function fill() {
    if (!work().names.includes(name)) [name, at] = ['idle', 0];
    const a = anim();
    file = sheet();
    names();
    film();
    canvas();
    inks();
    ui.title.textContent = titleOf(name, a);
    ui.says.textContent = { idle: 'Two pictures are enough: breathing, or a blink.', walk: 'Four to eight pictures. It walks to the right, and is mirrored for the other way.' }[name] || GROUPS[name] || STATES[name] || ''; // prettier-ignore
    ui.size.textContent = work().cell.join(' by ');
    ui.gone.hidden = ['idle', 'walk'].includes(name);
    once.checked = !!a.once;
    speed.value = a.fps || (a.times ? Math.round(1000 / (a.times.reduce((n, x) => n + x, 0) / a.times.length)) : 8);
    speedSays.textContent = a.times ? 'each its own' : `${speed.value} a second`;
    stay.value = a.times?.[Math.min(at, a.times.length - 1)] || Math.round(1000 / (a.fps || 8));
    ui.clothes.hidden = work().sheets.length < 2;
    if (!ui.clothes.hidden) {
      const s = make('select', { onchange: () => ((file = s.value), fill()) }, ...work().sheets.map(f => make('option', { value: f, textContent: f === work().file ? 'Itself' : work().raw.outfits.find(o => o.sheet === f)?.name || f }))); // prettier-ignore
      s.value = file;
      ui.clothes.replaceChildren('Drawing: ', s);
    }
  }
  /* after a stroke only the small pictures need to follow */
  const after = () => {
    clearTimeout(running);
    running = setTimeout(() => {
      if (!el.isConnected || el.hidden) return;
      film();
      inks();
      names();
    }, 350);
  };
  el.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches('input:not([type=color], [type=range], [type=checkbox]), select, textarea')) return; // prettier-ignore
    const t = Object.entries(TOOLS).find(([, x]) => x[1] === e.key.toLowerCase());
    if (t) p.tool(t[0]);
    else if (e.key === ',' || e.key === '.') pick(Math.min(work().count(name) - 1, Math.max(0, at + (e.key === '.' ? 1 : -1))));
    else return;
    e.preventDefault();
  });
  return {
    el,
    open: more => {
      if (more?.sheet) file = more.sheet;
      if (more?.name) [name, at] = [more.name, 0];
      fill();
      hold(work().colours(1)[0] || '#2b2030');
      p.again();
    },
    fill,
    after,
  };
}
