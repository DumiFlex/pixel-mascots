/* Teach: what it can do and what it has. A kind on top, below it what is there already, and ideas to add with one press */
import { ART, IDEAS } from './workshop-ideas.mjs?v=137';
import { EVENTS, SCHEMA, forms } from './workshop-form.js?v=137';
import { pad, TOOLS } from './workshop-pad.js?v=137';
import { blank, copy } from './workshop-sheet.mjs?v=137';

const KINDS = {
  outfits: ['Clothes', 'Hats, scarves and things to hold. They sit where you put them under Fit.'],
  tricks: ['Tricks', 'What people can ask it for, a button each.'],
  secrets: ['Secrets', 'Easter eggs that happen by themselves now and then. People see only the hint until they have found one.'],
  when: ['Reactions', 'Its own answer to something that happens, instead of the usual one.'],
  together: ['Together', 'Little scenes with one of the others. They know nothing about yours and still play along.'],
  things: ['Things', 'What it brings you. Something happens when you click it.'],
  foods: ['Food', 'What it likes to eat.'],
  colours: ['Colours', 'The same drawings in other colours. Nothing has to be drawn.'],
  nature: ['Nature', 'What it is like, and what it starts with the others.'],
};

export function teach({ make, press, show, state, change, own, act, draw }) {
  const work = () => state().work,
    raw = () => work().raw,
    body = make('div', { className: 'lesson' }),
    bar = make('div', { className: 'ways small', role: 'group', ariaLabel: 'What to teach it' }),
    el = make('div', { className: 'teach' }, bar, body);
  let kind = 'outfits',
    open = -1;
  const f = forms({ make, press, show, state, picture: edit });
  const items = () => raw()[kind] || [];
  const nameOf = (x, i) => x.name || (kind === 'when' ? `When ${EVENTS[x.on] || x.on}` : x.id || `${i + 1}`);

  /* ---- a window with the editor for one small picture ---- */
  function edit(name, done) {
    const mine = raw().pictures?.[name],
      from = show.small(name) || blank(12, 12);
    let q = copy(from);
    const dialog = make('dialog', { className: 'small-pad' }),
      inks = make('div', { className: 'inks' }),
      ink = make('input', { type: 'color', ariaLabel: 'Another colour' }),
      said = make('input', { type: 'text', value: mine ? name : `my-${name}`.slice(0, 30), maxLength: 31, ariaLabel: 'Its name' }),
      p = pad({ make, high: 360, change: x => ((q = x), fill()), picked: c => (ink.value = c) }),
      tools = make('div', { className: 'tools' }, ...Object.entries(TOOLS).filter(([k]) => k !== 'pick').map(([k, [words]]) => press(words.split(' ')[0], () => p.tool(k), { value: k, className: 'plain', title: words }))), // prettier-ignore
      hold = c => (ink.value = p.colour(c)),
      fill = () => {
        const l = new Set(['#2b2433', '#ffffff', ...work().colours(14)]);
        for (let i = 0; i < q.data.length; i += 4) if (q.data[i + 3]) l.add('#' + [0, 1, 2].map(k => q.data[i + k].toString(16).padStart(2, '0')).join('')); // prettier-ignore
        inks.replaceChildren(...[...l].slice(0, 32).map(c => {
          const b = press('', () => hold(c), { title: c, ariaLabel: `Colour ${c}` });
          b.style.background = c;
          return b;
        })); // prettier-ignore
      },
      size = (dw, dh) => {
        const w = Math.max(4, Math.min(64, q.w + dw)),
          h = Math.max(4, Math.min(64, q.h + dh)),
          r = blank(w, h);
        /* grows on top and on both sides */
        const [x, y] = [Math.floor((w - q.w) / 2), h - q.h];
        for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) if (a - x >= 0 && b - y >= 0 && a - x < q.w && b - y < q.h) r.data.set(q.data.subarray(((b - y) * q.w + a - x) * 4, ((b - y) * q.w + a - x + 1) * 4), (b * w + a) * 4); // prettier-ignore
        p.show((q = r));
        fill();
      };
    ink.oninput = () => hold(ink.value);
    const mark = () => [...tools.children].forEach(b => (b.ariaPressed = String(b.value === p.state.tool)));
    p.el.addEventListener('tool', mark);
    dialog.append(
      make('h3', { textContent: 'Draw a small picture' }),
      tools,
      p.el,
      make('div', { className: 'row' }, inks, ink),
      make('div', { className: 'do tight' }, press('Wider', () => size(2, 0), { className: 'plain' }), press('Narrower', () => size(-2, 0), { className: 'plain' }), press('Taller', () => size(0, 2), { className: 'plain' }), press('Lower', () => size(0, -2), { className: 'plain' }), press('Empty', () => (p.show((q = blank(q.w, q.h))), fill()), { className: 'plain' })), // prettier-ignore
      make('label', { className: 'row' }, 'Its name', said),
      make(
        'div',
        { className: 'do' },
        press('Keep it', () => {
          const n = said.value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^[-0-9]+|-+$/g, '').slice(0, 30); // prettier-ignore
          if (!n) return said.focus();
          p.drop();
          if (!q.data.some((v, i) => i % 4 === 3 && v)) return show.say('Nothing is drawn there yet.');
          change(() => work().small(n, q));
          dialog.close();
          done(n, true);
        }, { className: 'main small' }), // prettier-ignore
        press('Never mind', () => dialog.close(), { className: 'main small quiet' }),
      ),
    );
    dialog.onclose = () => dialog.remove();
    document.body.append(dialog);
    dialog.showModal();
    p.tool('pen');
    p.show(q);
    p.again();
    fill();
    hold('#2b2433');
  }

  /* ---- adding ---- */
  const free = id => {
    let [n, i] = [id, 2];
    while (items().some(x => x.id === n)) n = `${id.slice(0, 27)}-${i++}`;
    return n;
  };
  const add = ({ art = [], it }) => {
    const x = structuredClone(it);
    if (x.id) x.id = free(x.id);
    change(r => {
      for (const a of art) if (!r.pictures?.[a]) work().small(a, copy(ART[a]));
      (r[kind] ||= []).push(x);
    });
    open = -1;
    fill();
    return tryOut(x);
  };
  const tryOut = async x => {
    await state().ready();
    act(kind, x, raw()[kind]?.indexOf(x) ?? -1);
  };
  const plain = {
    outfits: { id: 'my-hat', name: 'My hat', on: 'head', picture: 'flower' },
    tricks: { id: 'my-trick', name: 'My trick', steps: [{ do: 'play', what: 'happy' }] },
    secrets: { id: 'my-secret', name: 'My secret', hint: 'Something happens now and then', steps: [{ do: 'play', what: 'happy' }] },
    when: { on: 'tap', often: 0.5, steps: [{ do: 'say', text: 'Hey!' }] },
    together: { id: 'my-scene', name: 'My scene', with: 'anyone', often: 2, steps: [{ do: 'walk', to: 'them' }, { do: 'say', text: 'Hello!' }, { who: 'them', do: 'play', what: 'hello' }] }, // prettier-ignore
    things: { id: 'my-thing', name: 'My thing', picture: 'star', use: 'happy' },
    foods: { id: 'my-food', name: 'My food', picture: 'apple' },
  };
  const costume = () => {
    const file = `costume-${work().sheets.length}.png`;
    change(r => {
      work().pictures.set(file, copy(work().sheet));
      (r.outfits ||= []).push({ id: free('costume'), name: 'Costume', on: 'full', sheet: file });
    });
    draw({ sheet: file, name: 'idle' });
  };

  /* ---- the list ---- */
  function fill() {
    bar.replaceChildren(...Object.entries(KINDS).map(([k, [name]]) => press(name, () => ((kind = k), (open = -1), fill()), { ariaPressed: String(k === kind) }))); // prettier-ignore
    const [, about] = KINDS[kind];
    if (kind === 'colours') return body.replaceChildren(make('p', { className: 'lead', textContent: about }), ...colours());
    if (kind === 'nature') return body.replaceChildren(make('p', { className: 'lead', textContent: about }), nature());
    const has = items(),
      s = SCHEMA.properties[kind].items,
      left = IDEAS[kind].filter(x => !has.some(y => (x.it.id ? y.id === x.it.id : JSON.stringify(y) === JSON.stringify(x.it)))); // prettier-ignore
    body.replaceChildren(
      make('p', { className: 'lead', textContent: about }),
      ...(has.length
        ? [
            make('h3', { textContent: 'It has' }),
            make(
              'ul',
              { className: 'has' },
              ...has.map((x, i) => {
                const li = make(
                  'li',
                  {},
                  make(
                    'div',
                    { className: 'head' },
                    make('span', { className: 'thumb' }, ...(x.picture && show.small(x.picture) ? [show(show.small(x.picture))] : [])), // prettier-ignore
                    make('b', { textContent: nameOf(x, i) }),
                    press(kind === 'outfits' ? 'Put it on' : 'Try it', () => tryOut(items()[i]), { className: 'main small' }),
                    press(open === i ? 'Done' : 'Change', () => ((open = open === i ? -1 : i), fill()), { className: 'plain', ariaExpanded: String(open === i) }), // prettier-ignore
                    ...(x.on === 'full' && x.sheet ? [press('Draw', () => draw({ sheet: x.sheet, name: 'idle' }), { className: 'plain' })] : []), // prettier-ignore
                    press('Take it away', () => {
                      change(r => {
                        r[kind].splice(i, 1);
                        if (!r[kind].length) delete r[kind];
                      });
                      open = -1;
                      fill();
                    }, { className: 'plain' }), // prettier-ignore
                  ),
                );
                if (open === i) {
                  const y = structuredClone(x);
                  li.append(f.form(s, y, () => {
                    const z = structuredClone(y);
                    change(r => (r[kind][i] = z), `${kind}-${i}`);
                    li.querySelector('b').textContent = nameOf(z, i);
                  }, kind === 'outfits' && x.on === 'full' ? ['sheet', 'picture', 'pin', 'behind'] : x.on ? ['sheet'] : [])); // prettier-ignore
                }
                return li;
              }),
            ),
          ]
        : []),
      make('h3', { textContent: has.length ? 'Give it more' : 'Ideas to begin with' }),
      make(
        'div',
        { className: 'ideas' },
        ...left.map(x => {
          const b = press(x.it.picture && show.small(x.it.picture) ? show(show.small(x.it.picture)) : '', () => add(x), { className: 'gait' }); // prettier-ignore
          b.append(make('b', { textContent: x.name || x.it.name }), ...(x.says ? [make('small', { textContent: x.says })] : []));
          return b;
        }),
        ...(kind === 'outfits' ? [idea('A whole costume', 'All its drawings once more, to draw over', costume)] : []),
        idea('One of your own', 'Begin with something plain and change it', async () => {
          await add({ it: plain[kind] });
          open = items().length - 1;
          fill();
          body.querySelector('.form')?.scrollIntoView({ block: 'nearest' });
        }), // prettier-ignore
      ),
      ...(kind === 'things' ? [make('h3', { textContent: 'What it says' }), sayings()] : []),
    );
  }
  const idea = (name, says, fn) => {
    const b = press('', fn, { className: 'gait own' });
    b.append(make('b', { textContent: name }), make('small', { textContent: says }));
    return b;
  };
  const sayings = () =>
    make('label', { className: 'field wide' }, make('span', { textContent: 'One line for each. For things with “It says something”' }), make('textarea', { rows: 4, value: (raw().sayings || []).join('\n'), onchange: e => change(r => { // prettier-ignore
      const l = e.target.value.split('\n').map(x => x.trim().slice(0, 120)).filter(Boolean).slice(0, 60); // prettier-ignore
      if (l.length) r.sayings = l;
      else delete r.sayings;
    }) })); // prettier-ignore
  const nature = () => {
    const y = structuredClone(raw().nature || {}),
      s = structuredClone(SCHEMA.properties.nature),
      games = s.properties.starts;
    delete s.properties.starts;
    const save = () => change(r => (Object.keys(y).length ? (r.nature = structuredClone(y)) : delete r.nature), 'nature'),
      list = make('div', { className: 'games' });
    const words = Object.fromEntries([...games.description.matchAll(/([a-z]+) ([^,:]*(?:, with an animation [a-z]+)?)(?=, [a-z]+ |\. )/g)].map(m => [m[1], m[2]])); // prettier-ignore
    for (const g of GAMES)
      list.append(make('label', { className: 'slide' }, make('span', { textContent: g[1] }), Object.assign(make('input', { type: 'range', min: 0, max: 5, value: y.starts?.[g[0]] || 0, title: words[g[0]] || '' }), { onchange: e => { // prettier-ignore
        const v = +e.target.value;
        if (v) (y.starts ||= {})[g[0]] = v;
        else if (y.starts) {
          delete y.starts[g[0]];
          if (!Object.keys(y.starts).length) delete y.starts;
        }
        save();
      } }))); // prettier-ignore
    return make('div', {}, f.form(s, y, save), make('h3', { textContent: 'What it likes to start with the others' }), make('p', { className: 'hint', textContent: 'All the way to the left is never.' }), list); // prettier-ignore
  };
  const GAMES = [['chase', 'Runs after somebody'], ['ride', 'Gives them a ride'], ['tower', 'Stands on somebody'], ['campfire', 'Lights a fire'], ['fountain', 'Plays in the water'], ['bath', 'Takes a bath'], ['lullaby', 'Sings somebody to sleep'], ['wake', 'Wakes whoever sleeps'], ['hat', 'Takes a hat'], ['fish', 'Steals a fish'], ['shock', 'Gives a little shock']]; // prettier-ignore

  /* ---- other colours: turn all of them round the circle, or change one at a time ---- */
  const hsl = c => {
      const [r, g, b] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255),
        [hi, lo] = [Math.max(r, g, b), Math.min(r, g, b)],
        d = hi - lo,
        l = (hi + lo) / 2,
        h = !d ? 0 : hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4;
      return [h * 60, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l];
    },
    rgb = (h, s, l) => {
      const f2 = n => {
        const k = (n + h / 30) % 12;
        return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); // prettier-ignore
      };
      return `#${f2(0)}${f2(8)}${f2(4)}`;
    };
  function colours() {
    const has = raw().colours || [],
      main = work().colours(16),
      still = work().picture('idle', 0),
      painted = swap => {
        const q = copy(still);
        for (let i = 0; i < q.data.length; i += 4) {
          const c = '#' + [0, 1, 2].map(k => q.data[i + k].toString(16).padStart(2, '0')).join(''),
            to = swap[c];
          if (to) for (let k = 0; k < 3; k++) q.data[i + k] = parseInt(to.slice(1 + k * 2, 3 + k * 2), 16);
        }
        return show(q);
      },
      /* the line round it and what is nearly white or grey stay as they are */
      turned = by => Object.fromEntries(main.map(c => [c, hsl(c)]).filter(([, [, s, l]]) => s > 0.12 && l > 0.2 && l < 0.97).map(([c, [h, s, l]]) => [c, rgb((h + by) % 360, s, l)])), // prettier-ignore
      make_ = (name, swap) => {
        const x = { id: free(name.toLowerCase()), name, swatch: Object.values(swap)[0] || '#888888', swap };
        change(r => (r.colours ||= []).push(x));
        fill();
        return tryOut(x);
      },
      grey = Object.fromEntries(main.map(c => [c, hsl(c)]).filter(([, [, , l]]) => l > 0.2).map(([c, [, , l]]) => [c, rgb(230, 0.08, l * 0.8)])), // prettier-ignore
      offers = [...[60, 120, 180, 240, 300].map(by => [hueName((hsl(main.find(c => hsl(c)[1] > 0.2) || '#ff0000')[0] + by) % 360), turned(by)]), ['Stone', grey]].filter(([n, s]) => Object.keys(s).length && !has.some(x => x.name === n)); // prettier-ignore
    return [
      ...(has.length
        ? [
            make('h3', { textContent: 'It has' }),
            make('ul', { className: 'has' }, ...has.map((x, i) => {
              const li = make('li', {}, make('div', { className: 'head' }, make('span', { className: 'thumb' }, painted(x.swap)), make('b', { textContent: x.name }), press('Put it on', () => tryOut(raw().colours[i]), { className: 'main small' }), press(open === i ? 'Done' : 'Change', () => ((open = open === i ? -1 : i), fill()), { className: 'plain' }), press('Take it away', () => (change(r => (r.colours.splice(i, 1), r.colours.length || delete r.colours)), (open = -1), fill()), { className: 'plain' }))); // prettier-ignore
              if (open === i) {
                const y = structuredClone(x),
                  save = () => (change(r => (r.colours[i] = structuredClone(y)), `colour-${i}`), li.querySelector('.thumb').replaceChildren(painted(y.swap))); // prettier-ignore
                li.append(make('p', { className: 'hint', textContent: 'Each colour of the drawing, and what it turns into.' }), make('div', { className: 'swaps' }, ...main.map(c => {
                  const to = make('input', { type: 'color', value: y.swap[c] || c, ariaLabel: `${c} turns into`, onchange: () => ((y.swap[c] = to.value), save()) }), // prettier-ignore
                    dot = make('i');
                  dot.style.background = c;
                  return make('label', {}, dot, '→', to);
                })), f.form(SCHEMA.properties.colours.items, y, save, ['swap'])); // prettier-ignore
              }
              return li;
            })), // prettier-ignore
          ]
        : []),
      ...(offers.length ? [make('h3', { textContent: 'Made for you' })] : []),
      make('div', { className: 'ideas' }, ...offers.map(([name, swap]) => {
        const b = press(painted(swap), () => make_(name, swap), { className: 'gait' });
        b.append(make('b', { textContent: name }));
        return b;
      })), // prettier-ignore
    ];
  }
  const hueName = h => ['Red', 'Orange', 'Yellow', 'Green', 'Green', 'Mint', 'Turquoise', 'Blue', 'Violet', 'Purple', 'Pink', 'Rose'][Math.round(h / 30) % 12]; // prettier-ignore

  return { el, open: k => (KINDS[k] && ((kind = k), (open = -1)), fill()), fill };
}
