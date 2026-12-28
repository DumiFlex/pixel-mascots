/* Begin: one put together from parts, one out of a picture, a plain one to draw over, or one that is there already */
import { cellOf, backOf, clearBack, enlarged, fewer, fit, lined, roomy, rowsOf, trim, LIKELY } from './workshop-cut.mjs?v=131';
import { WALKS, first, walk } from './workshop-moves.mjs?v=131';
import { COLOURS, FIRST, PARTS, chance, look, parts } from './workshop-parts.mjs?v=131';
import { titleOf } from './workshop-draw.js?v=131';
import { MOST, Work, bounds, cut, isEmpty, smaller } from './workshop-sheet.mjs?v=131';
import { GROUPS } from '../dist/pixel-mascots.mjs';

export function begin({ make, press, show, moving, start, files, shelf, state }) {
  const el = make('div', { className: 'begin' }),
    body = make('div'),
    ways = {
      parts: ['From parts', () => fromParts()],
      picture: ['From a picture', () => fromPicture()],
      blob: ['From nothing', () => fromNothing()],
      open: ['Open one', () => fromFile()],
    };
  let way = 'parts';
  const bar = make(
      'div',
      { className: 'ways', role: 'group', ariaLabel: 'How to begin' },
      ...Object.entries(ways).map(([id, [name]]) => press(name, () => go(id), { value: id })),
    ),
    go = id => {
      way = id;
      for (const b of bar.children) b.ariaPressed = String(b.value === id);
      body.replaceChildren(...[ways[id][1]()].flat());
    };

  /* ---- from parts ---- */
  let choice = { ...FIRST };
  function fromParts() {
    if (state().choice) choice = { ...state().choice };
    const linked = () => !!state().choice, // nothing else was changed, so it changes on the spot
      box = make('div', { className: 'kit' }),
      own = make('div', { className: 'mine' }),
      use = async () => {
        draw();
        if (linked()) await made();
      },
      made = () => {
        const { cell, drawn, raw } = parts(choice, linked() ? state().name : 'Pip');
        return start(Work.make({ ...raw, id: linked() ? state().id : raw.id }, cell, drawn), { choice: { ...choice }, same: linked() });
      },
      draw = () => {
        const focus = document.activeElement?.dataset?.part;
        box.replaceChildren(
          ...Object.entries(PARTS).map(([part, { name, of }]) =>
            make(
              'fieldset',
              {},
              make('legend', { textContent: name }),
              ...Object.entries(of).map(([id, words]) => {
                const b = press(show(crop(look({ ...choice, [part]: id }))), () => use((choice = fix({ ...choice, [part]: id }))), {
                  className: 'part',
                  title: words,
                  ariaLabel: words,
                  ariaPressed: String(choice[part] === id),
                });
                b.dataset.part = `${part}-${id}`;
                b.append(make('span', { textContent: words }));
                return b;
              }),
            ),
          ),
        );
        own.replaceChildren(
          make(
            'fieldset',
            { className: 'paints' },
            make('legend', { textContent: 'Colours' }),
            ...Object.entries(COLOURS).map(([id, c]) => {
              const b = press('', () => use((choice = { ...choice, colours: [...c] })), {
                className: 'paint',
                title: id,
                ariaLabel: `Colours: ${id}`,
                ariaPressed: String(String(c) === String(choice.colours)),
              });
              b.style.background = `linear-gradient(90deg, ${c[0]} 50%, ${c[1]} 50% 75%, ${c[2]} 75%)`;
              b.dataset.part = `colour-${id}`;
              return b;
            }),
            ...['Main', 'Second', 'Light'].map((n, i) =>
              make(
                'label',
                {},
                make('input', {
                  type: 'color',
                  value: choice.colours[i],
                  onchange: e => use((choice = { ...choice, colours: choice.colours.map((c, j) => (j === i ? e.target.value : c)) })),
                }),
                n,
              ),
            ),
            make('label', {}, make('input', { type: 'checkbox', checked: choice.cheeks, onchange: e => use((choice = { ...choice, cheeks: e.target.checked })) }), 'Red cheeks'), // prettier-ignore
          ),
        );
        if (focus) el.querySelector(`[data-part='${focus}']`)?.focus({ preventScroll: true });
      };
    draw();
    return [
      make(
        'p',
        { className: 'lead' },
        'Press what you like. It is alive at once, and has drawings for everything it does: walking, working, sleeping, being happy. You can draw over all of them later.',
      ),
      make(
        'div',
        { className: 'do' },
        press('Surprise me', () => use((choice = chance())), { className: 'main small' }),
        ...(linked() ? [] : [press('Begin with this one', made, { className: 'main small' }), make('span', { className: 'hint', textContent: 'The one you are working on stays on your shelf.' })]), // prettier-ignore
      ),
      own,
      box,
    ];
  }
  const fix = c => (['ghost', 'slime'].includes(c.body) ? { ...c, feet: 'none' } : c),
    crop = p => {
      const b = bounds(p);
      return cut(p, b[0] - 1, b[1] - 1, b[2] - b[0] + 3, b[3] - b[1] + 3);
    };

  /* ---- from a picture ---- */
  let got = null; // { name, picture }
  function fromPicture() {
    const input = make('input', { type: 'file', accept: 'image/*', hidden: true, onchange: e => e.target.files[0] && take(e.target.files[0]) }); // prettier-ignore
    const drop = press('Choose a picture', () => input.click(), { className: 'main small' });
    return [
      make('p', { className: 'lead' }, 'One drawing is enough: from a program, a photo of something on paper, or made by an AI. The page takes the background away, makes it small and lets it walk. A sheet with many pictures works too, it is cut up for you.'), // prettier-ignore
      make('div', { className: 'do' }, drop, make('span', { className: 'hint', textContent: 'or drop it anywhere on this page, or paste it. It stays in your browser.' }), input), // prettier-ignore
      ...(got ? [cutter()] : [make('div', { className: 'tips' }, make('h3', { textContent: 'What works best' }), make('ul', {}, ...['The whole body from the side or half turned, looking to the right.', 'A plain background in one colour, or none at all.', 'Few colours and a dark line round it. Small details get lost at this size.'].map(t => make('li', { textContent: t }))))]), // prettier-ignore
    ];
  }
  async function take(file) {
    let img;
    try {
      img = await createImageBitmap(file, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
    } catch {
      return show.say(`${file.name || 'That'} is no picture this browser can open.`);
    }
    /* a photo has far more pixels than are needed */
    const k = Math.min(1, 1600 / Math.max(img.width, img.height)),
      tiny = img.width <= 2048 && img.height <= 2048 ? 1 : k,
      c = new OffscreenCanvas(Math.max(1, Math.round(img.width * tiny)), Math.max(1, Math.round(img.height * tiny))),
      g = c.getContext('2d', { willReadFrequently: true });
    g.imageSmoothingQuality = 'high';
    g.drawImage(img, 0, 0, c.width, c.height);
    const picture = { w: c.width, h: c.height, data: g.getImageData(0, 0, c.width, c.height).data };
    if (isEmpty(picture)) return show.say('There is nothing on that picture.');
    got = { name: (file.name || '').replace(/\.\w+$/, '').replace(/[-_]+/g, ' ').trim().slice(0, 24).replace(/^./, c => c.toUpperCase()), picture };
    const back = backOf(picture);
    got.back = back;
    got.clean = back ? clearBack(picture, back) : picture;
    got.cell = cellOf(got.clean);
    got.sheet = !!got.cell;
    go('picture');
  }
  const cutter = () => {
    const box = make('div', { className: 'cutter' }),
      one = make(
        'div',
        { className: 'ways small', role: 'group', ariaLabel: 'What is on it' },
        press('One drawing', () => ((got.sheet = false), go('picture')), { ariaPressed: String(!got.sheet) }),
        press('A sheet with many', () => ((got.sheet = true), (got.cell ||= [Math.min(64, got.picture.w), Math.min(64, got.picture.h)]), go('picture')), { ariaPressed: String(got.sheet) }), // prettier-ignore
      );
    box.append(one, got.sheet ? sheet() : single());
    return box;
  };
  const range = (name, min, max, value, says, onchange, step = 1) => {
    const out = make('output', { textContent: says(value) }),
      i = make('input', { type: 'range', min, max, value, step });
    i.oninput = () => (out.textContent = says(+i.value));
    i.onchange = () => onchange(+i.value);
    return make('label', { className: 'slide' }, make('span', { textContent: name }), i, out);
  };
  const tick = (name, checked, onchange) =>
    make('label', { className: 'tick' }, make('input', { type: 'checkbox', checked, onchange: e => onchange(e.target.checked) }), name);

  function single() {
    got.set ||= { back: !!got.back, by: 12, colours: 16, line: false, left: false, way: 'step' };
    const s = got.set,
      view = make('div', { className: 'result' }),
      gaits = make('div', { className: 'gaits', role: 'group', ariaLabel: 'How it walks' });
    let out = null;
    const body = () => trim(s.back && got.back ? clearBack(got.picture, got.back, s.by / 100) : got.picture),
      b0 = body(),
      k = enlarged(b0);
    s.high ||= b0.h / k <= 72 ? Math.max(12, Math.round(b0.h / k)) : 44;
    const update = () => {
      let p = body();
      if (isEmpty(p)) return view.replaceChildren(make('p', { textContent: 'Nothing is left of it. Take less of the background away.' })); // prettier-ignore
      p = fit(p, Math.min(s.high, Math.floor((MOST - 12) * Math.min(1, p.h / p.w))));
      if (s.colours < 33) p = fewer(p, s.colours);
      if (s.line) p = lined(p);
      if (s.left) p = mirrored(p);
      out = roomy(p);
      view.replaceChildren(show(got.picture, 'was'), make('span', { className: 'to', ariaHidden: 'true' }), show(crop(out), 'is'));
      gaits.replaceChildren(
        ...Object.entries(WALKS).map(([id, w]) => {
          const b = press(moving(walk(out, id).map(x => x), 9), () => ((s.way = id), update()), { className: 'gait', ariaPressed: String(s.way === id) }); // prettier-ignore
          b.append(make('b', { textContent: w.name }), make('small', { textContent: w.about }));
          return b;
        }),
      );
    };
    update();
    return make(
      'div',
      {},
      view,
      make(
        'div',
        { className: 'sets' },
        range('How tall', 12, 100, s.high, v => `${v} pixels`, v => ((s.high = v), update())), // prettier-ignore
        range('Colours', 3, 33, s.colours, v => (v > 32 ? 'all' : v), v => ((s.colours = v), update())), // prettier-ignore
        ...(got.back ? [range('Take away the background', 0, 60, s.back ? s.by : 0, v => (v ? `${v} %` : 'no'), v => ((s.back = v > 0), (s.by = v), update()))] : []), // prettier-ignore
        make(
          'div',
          { className: 'ticks' },
          tick('A dark line round it', s.line, v => ((s.line = v), update())),
          tick('It looks to the left on this picture', s.left, v => ((s.left = v), update())),
        ),
      ),
      make('h3', { textContent: 'How does it walk?' }),
      gaits,
      make('p', { className: 'hint', textContent: 'These are first versions, made by moving your drawing. You can draw over them in the next step.' }), // prettier-ignore
      make(
        'div',
        { className: 'do' },
        press(
          'Let it live',
          () => {
            if (!out) return;
            const drawn = { idle: first('idle', out), walk: { fps: 9, pictures: walk(out, s.way) }, run: { fps: 14, pictures: walk(out, s.way, 1, 1.8) }, happy: first('happy', out), sad: first('sad', out), sleep: first('sleep', out) }; // prettier-ignore
            return start(Work.make({ id: 'my-mascot', name: got.name || 'My mascot' }, [out.w, out.h], drawn), { to: 'draw' });
          },
          { className: 'main' },
        ),
      ),
    );
  }
  const mirrored = p => {
    const q = { ...p, data: p.data.slice() };
    for (let y = 0; y < p.h; y++)
      for (let x = 0; x < p.w; x++) q.data.set(p.data.subarray((y * p.w + x) * 4, (y * p.w + x + 1) * 4), (y * p.w + p.w - 1 - x) * 4); // prettier-ignore
    return q;
  };

  function sheet() {
    const p = got.clean,
      box = make('div'),
      names = (got.names ||= {}),
      update = () => {
        const [w, h] = got.cell,
          rows = rowsOf(p, got.cell),
          grid = make('div', { className: 'grid' }, show(p)),
          k = Math.max(1, Math.ceil(Math.max(w, h) / MOST), once(p, w, h)),
          list = make('ol', { className: 'rows' });
        grid.style.setProperty('--cols', p.w / w);
        grid.style.setProperty('--rows', p.h / h);
        rows.forEach(({ row, count }, i) => {
          names[row] ??= LIKELY[i] || '';
          const l = Array.from({ length: Math.min(count, 24) }, (_, x) => smaller(cut(p, x * w, row * h, w, h), k)),
            pick = make(
              'select',
              { ariaLabel: `Row ${i + 1}`, onchange: () => ((names[row] = pick.value), says()) },
              make('option', { value: '', textContent: 'Leave it out' }),
              ...['idle', ...Object.keys(GROUPS)].map(n => make('option', { value: n, textContent: titleOf(n) })), // prettier-ignore
              ...Array.from({ length: 6 }, (_, j) => make('option', { value: `extra-${j + 1}`, textContent: `Something else (${j + 1})` })),
            );
          pick.value = names[row];
          list.append(make('li', {}, moving(l, 8), make('div', {}, pick, make('small', { textContent: `${count} picture${count > 1 ? 's' : ''}` })))); // prettier-ignore
        });
        const said = make('p', { className: 'hint', role: 'status' }),
          use = press(
            'Use these',
            () => {
              const drawn = {};
              for (const { row, count } of rows)
                if (names[row] && !drawn[names[row]])
                  drawn[names[row]] = { fps: 8, pictures: Array.from({ length: count }, (_, x) => smaller(cut(p, x * w, row * h, w, h), k)) }; // prettier-ignore
              drawn.idle ||= { ...drawn.walk, pictures: [drawn.walk.pictures[0]] };
              drawn.walk ||= { fps: 9, pictures: walk(drawn.idle.pictures[0]) };
              return start(Work.make({ id: 'my-mascot', name: got.name || 'My mascot' }, [Math.ceil(w / k), Math.ceil(h / k)], drawn), { to: 'draw' }); // prettier-ignore
            },
            { className: 'main' },
          ),
          says = () => {
            const l = rows.map(r => names[r.row]).filter(Boolean),
              twice = l.find((n, i) => l.indexOf(n) !== i);
            use.disabled = !!twice || !(l.includes('idle') || l.includes('walk'));
            said.textContent = twice ? `Two rows are called ${twice}. Only one can be.` : !l.length || use.disabled ? 'Say which row is standing (idle) or walking (walk).' : !l.includes('walk') ? 'There is no row for walking, so the page makes one from the standing drawing.' : ''; // prettier-ignore
          };
        says();
        box.replaceChildren(
          make(
            'div',
            { className: 'sets' },
            number('One picture is', w, p.w, v => ((got.cell = [v, got.cell[1]]), update()), 'wide'),
            number('and', h, p.h, v => ((got.cell = [got.cell[0], v]), update()), 'high'),
          ),
          grid,
          make('h3', { textContent: 'What does each row show?' }),
          list,
          said,
          make('div', { className: 'do' }, use),
        );
      };
    update();
    return box;
  }
  /* a sheet of enlarged pixel art gets its own pixels back */
  const once = (p, w, h) => {
    const n = enlarged(p);
    return n > 1 && w % n === 0 && h % n === 0 ? n : 1;
  };
  const number = (name, value, max, onchange, after) =>
    make('label', { className: 'count' }, name, make('input', { type: 'number', min: 8, max, value, onchange: e => onchange(Math.max(8, Math.min(max, +e.target.value || 8))) }), after); // prettier-ignore

  /* ---- from nothing ---- */
  function fromNothing() {
    const sizes = { 32: 'Small. Quick to draw', 48: 'Like most of the others', 64: 'Large, for more detail' };
    return [
      make('p', { className: 'lead' }, 'You get a plain ball with eyes that stands and walks, so you always see where the ground is and how large it will be. Draw over it.'), // prettier-ignore
      make(
        'div',
        { className: 'sizes' },
        ...Object.entries(sizes).map(([n, says]) => {
          const p = ball(+n),
            b = press(show(p), () => start(Work.make({ id: 'my-mascot', name: 'My mascot' }, [p.w, p.h], { idle: first('idle', p), walk: first('walk', p) }), { to: 'draw' }), { className: 'gait' }); // prettier-ignore
          b.append(make('b', { textContent: `${n} by ${n}` }), make('small', { textContent: says }));
          return b;
        }),
      ),
    ];
  }
  const ball = n => {
    const p = look({ ...FIRST, body: 'round', top: 'none', eyes: 'dots', mouth: 'smile', arms: 'none', feet: 'none', tail: 'none', skin: 'plain', colours: COLOURS.snow, cheeks: false }), // prettier-ignore
      b = fit(trim(p), Math.round(n * 0.6));
    return cut(b, -Math.floor((n - b.w) / 2), -(n - b.h - 2), n, n);
  };

  /* ---- one that is there already ---- */
  function fromFile() {
    const input = make('input', { type: 'file', multiple: true, hidden: true, accept: '.mascot,.zip,.json,.png,.webp', onchange: e => (files([...e.target.files]), (e.target.value = '')) }), // prettier-ignore
      list = make('div', { className: 'shelf' });
    const fill = async () => {
      const l = await shelf.list();
      list.replaceChildren(
        ...(l.length ? l.map(x => {
          const open = press(x.pic ? show(x.pic) : '', () => shelf.open(x), { className: 'gait', ariaPressed: String(x.key === state().key) }); // prettier-ignore
          open.append(make('b', { textContent: x.name }), make('small', { textContent: x.key === state().key ? 'On the bench now' : ago(x.when) })); // prettier-ignore
          return make('div', {}, open, press('Take it away', async e => {
            const b = e.currentTarget;
            if (b.dataset.sure) return shelf.drop(x).then(fill);
            b.dataset.sure = 1;
            b.textContent = 'Really? It is gone then';
          }, { className: 'plain', hidden: x.key === state().key })); // prettier-ignore
        }) : [make('p', { className: 'hint', textContent: 'Nothing yet. Whatever you make here is kept in this browser by itself.' })]), // prettier-ignore
      );
    };
    fill();
    return [
      make('h3', { textContent: 'On your shelf' }),
      list,
      make('h3', { textContent: 'From a file' }),
      make('p', { className: 'lead' }, 'A .mascot, a mascot.json with its pictures, a Codex pet, or a sheet from Aseprite together with its JSON. All of them turn into something you can change here.'), // prettier-ignore
      make('div', { className: 'do' }, press('Choose files', () => input.click(), { className: 'main small' }), input),
      make('h3', { textContent: 'Take one apart' }),
      make('p', { className: 'lead' }, 'Morel is a mushroom who knows nearly everything a mascot can: tricks, secrets, clothes, games with the others. Open him and look how it is done.'), // prettier-ignore
      make('div', { className: 'do' }, press('Open Morel', () => shelf.morel(), { className: 'main small quiet' })),
    ];
  }
  const ago = t => {
    const m = Math.round((Date.now() - t) / 6e4);
    return m < 2 ? 'Just now' : m < 60 ? `${m} minutes ago` : m < 1440 ? `${Math.round(m / 60)} hours ago` : new Date(t).toLocaleDateString('en-GB'); // prettier-ignore
  };

  el.append(bar, body);
  return { el, open: () => go(way), go, take };
}
