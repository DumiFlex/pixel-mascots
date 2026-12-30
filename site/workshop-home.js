/* Take it home: its name, what is still missing, the file, and where it can live */
import { named } from './pet.mjs?v=138';
import { packs } from '../dist/parts/all.mjs';
import { REPO } from './board-list.mjs?v=138';
import { petFile } from './pet-file.mjs?v=138';

const HERE = /win/i.test(navigator.userAgentData?.platform || navigator.platform)
  ? ['%USERPROFILE%\\.codex\\pets', 'the address bar of a folder']
  : ['~/.codex/pets', /mac/i.test(navigator.platform) ? 'Finder under Go > Go to Folder' : 'the address bar of your file manager']; // prettier-ignore
export const slug = s => s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^[-0-9]+|-+$/g, '').slice(0, 30); // prettier-ignore

/* a short name nobody has */
const built = packs.map(p => p.id);
export const idOf = name => {
  const s = slug(name);
  return built.includes(s) ? `${s}-too` : s;
};

export function home({ make, press, show, state, change, go, save }) {
  const el = make('div', { className: 'home' }),
    raw = () => state().work.raw;

  const papers = () => {
    const set = (k, v) => change(r => (v ? (r[k] = v) : delete r[k]), `papers-${k}`),
      /* the short name follows the name until somebody writes one */
      follows = () => ['my-mascot', idOf(raw().name)].includes(raw().id),
      short = make('input', { type: 'text', value: raw().id, maxLength: 31, spellcheck: false, onchange: () => {
        const v = idOf(short.value);
        short.value = v || raw().id;
        if (v) set('id', v);
      } }), // prettier-ignore
      field = (label, about, input) => make('label', { className: 'field' }, make('span', { textContent: label }), input, make('small', { textContent: about })); // prettier-ignore
    return make(
      'div',
      { className: 'papers' },
      field('Name', 'What people call it.', make('input', { type: 'text', value: raw().name, maxLength: 40, onchange: e => {
        const v = e.target.value.trim();
        if (!v) return (e.target.value = raw().name);
        const f = follows();
        change(r => {
          r.name = v;
          if (f && idOf(v)) r.id = idOf(v);
        }, 'papers-name');
        short.value = raw().id;
        fill();
      } })), // prettier-ignore
      field('About it', 'One line, such as: Likes rain and old books.', make('input', { type: 'text', value: raw().about || '', maxLength: 120, onchange: e => set('about', e.target.value.trim()) })), // prettier-ignore
      field('Made by', 'You, or leave it empty.', make('input', { type: 'text', value: raw().by || '', maxLength: 60, onchange: e => set('by', e.target.value.trim()) })), // prettier-ignore
      field('Short name', 'For the file. What it learns is kept under it, so leave it as it is once it lives somewhere.', short),
    );
  };

  /* what is there, what is wrong, and where to go for the rest */
  const check = () => {
    const { work, problems } = state(),
      r = work.raw,
      has = n => work.names.includes(n),
      bad = problems.filter(p => p.level === 'error'),
      line = (kind, words, step, label) => make('li', { className: kind }, make('span', {}, ...[words].flat()), ...(step ? [press(label, () => go(...step), { className: 'plain' })] : [])); // prettier-ignore
    const wish = ['happy', 'sleep', 'work', 'sad'].filter(n => !has(n)),
      more = [
        [!r.outfits, 'It has no clothes yet.', ['teach', 'outfits'], 'Give it some'],
        [!r.tricks, 'It knows no tricks of its own.', ['teach', 'tricks'], 'Teach it one'],
        [!r.secrets, 'It has no secrets of its own, so it gets three simple ones.', ['teach', 'secrets'], 'Give it one'],
        [!r.sound, 'Its voice was picked for it.', ['sound'], 'Hear it, or pick another'],
        [!r.looks, 'It leans towards the pointer. With its eyes marked, they move too.', ['fit'], 'Mark them'],
      ].filter(x => x[0]);
    return make(
      'ul',
      { className: 'check' },
      ...bad.map(p => line('bad', [...(p.at ? [make('code', { textContent: p.at }), ' '] : []), p.text])),
      ...(bad.length ? [] : [line('good', 'It works. Everything in it could be read, and it can move in.')]),
      ...problems.filter(p => p.level !== 'error').map(p => line('tip', [...(p.at ? [make('code', { textContent: p.at }), ' '] : []), p.text])), // prettier-ignore
      ...(wish.length ? [line('tip', `Not drawn yet: ${wish.join(', ')}. The player moves the standing picture for it.`, ['draw'], 'Draw them')] : [line('good', 'It has drawings for the moments that happen most.')]), // prettier-ignore
      ...more.map(([, words, step, label]) => line('tip', words, step, label)),
    );
  };

  /* the pet for ChatGPT plays one drawing for each thing that can happen */
  const chatgpt = async b => {
    const now = await state().ready(),
      p = now.pack,
      of = s => p.states[s]?.[0] || p.states.idle[0],
      choice = { rest: p.states.idle[0], tricks: [...new Set([of('moment'), 'happy', 'wave', 'eat'])].filter(n => n !== p.states.idle[0] && p.anims[n]).slice(0, 3), running: of('tool'), waiting: of('waiting'), review: of('done'), failed: of('failed'), jumping: of('leap'), waving: of('hello') }; // prettier-ignore
    b.disabled = true;
    const words = b.textContent;
    b.textContent = 'One moment…';
    try {
      const f = await petFile(p, {}, choice);
      save(f.bytes, `${named(p).id}.zip`);
      show.say(`${p.name} for ChatGPT is in your downloads.`);
    } catch (e) {
      console.error(e);
      show.say('That didn’t work in this browser.');
    }
    b.disabled = false;
    b.textContent = words;
  };

  function fill() {
    const name = raw().name,
      words = make('textarea', { className: 'words', spellcheck: false, rows: 18, value: state().work.words, ariaLabel: 'mascot.json' }),
      wrong = make('p', { className: 'hint', role: 'status' }),
      bad = state().problems.some(p => p.level === 'error');
    el.replaceChildren(
      make('h3', { textContent: 'Its papers' }),
      papers(),
      make('h3', { textContent: 'How it is doing' }),
      check(),
      make(
        'div',
        { className: 'do' },
        press(`Save ${name}`, async () => {
          await state().ready();
          save(await state().work.bytes(), `${raw().id}.mascot`);
          show.say(`${raw().id}.mascot is in your downloads.`);
        }, { className: 'main', disabled: bad }), // prettier-ignore
        make('span', { className: 'hint', textContent: 'One small file with everything in it. Open it here again any time, or give it to a friend: nothing in it is ever run as a program.' }), // prettier-ignore
      ),
      make('h3', { textContent: 'Where it can live' }),
      make(
        'div',
        { className: 'homes' },
        make('section', {}, make('h4', { textContent: 'DeepSeek Harness' }), steps('Open the mascots’ Settings.', 'Press Add a mascot and choose the file.', `${name} walks in, and levels up like the others.`), make('a', { href: 'deepseek-harness.html', textContent: 'Get the plugin' })), // prettier-ignore
        make('section', {}, make('h4', { textContent: 'Windows, Mac and Linux' }), steps('Right-click a mascot on your desktop and open Settings.', 'Press Add a mascot and choose the file.', `${name} walks along your windows.`), make('a', { href: 'get.html#windows', textContent: 'Get the app' })), // prettier-ignore
        make('section', {}, make('h4', { textContent: 'ChatGPT' }), steps('Download it as a pet and open the zip.', make('span', {}, 'Drag the folder in it to ', make('code', { textContent: HERE[0] }), `. You can paste that into ${HERE[1]}.`), 'In ChatGPT’s settings, open Mini & Pets, press the round arrow next to My pets, and click it.'), press('Download the pet', e => chatgpt(e.currentTarget), { className: 'main small', disabled: bad })), // prettier-ignore
      ),
      make('p', { className: 'hint', textContent: 'Claude and OpenCode only have the twelve mascots for now.' }),
      make('h3', { textContent: 'Put it on the pinboard' }),
      make('p', { className: 'hint' }, `Show ${name} to everybody on `, make('a', { href: 'board.html', textContent: 'the pinboard' }), '. For that it has to be your own character, and others may then use and change it, as long as they say it is from you. You need an account at GitHub.'), // prettier-ignore
      ...(bad ? [] : [send(name)]),
      make(
        'details',
        {},
        make('summary', { textContent: 'The text inside, for those who like to write' }),
        make('p', { className: 'hint' }, 'This is its mascot.json. Everything you did here is in it. ', make('a', { href: '#format', textContent: 'Every field' }), ' is explained further down.'), // prettier-ignore
        words,
        wrong,
        make(
          'div',
          { className: 'do tight' },
          press('Use this text', async () => {
            let r;
            try {
              r = JSON.parse(words.value);
              if (!r?.sheet?.file || !r.animations?.idle) throw Error('It needs a sheet, and an animation idle.');
              if (!state().work.pictures.has(r.sheet.file)) throw Error(`There is no picture ${r.sheet.file} in it.`);
              for (const [n, a] of Object.entries(r.animations)) if (!Number.isInteger(a?.row)) throw Error(`The animation ${n} needs a row.`); // prettier-ignore
            } catch (e) {
              return (wrong.textContent = `That can’t be read: ${e.message}`);
            }
            const now = await change(old => {
              for (const k of Object.keys(old)) delete old[k];
              Object.assign(old, r);
            });
            if (!now) {
              const why = state().last;
              state().work.back();
              await change(() => {});
              return (wrong.textContent = `That doesn’t work, so nothing was changed. ${why}`);
            }
            show.say('Done. It does what the text says now.');
            fill();
          }, { className: 'main small' }), // prettier-ignore
          press('As it was', () => (words.value = state().work.words), { className: 'plain' }),
        ),
      ),
    );
  }
  /* the form there takes a zip, and a .mascot is one. The file can't be sent along with a link, so it is saved to be dropped in */
  const send = name => {
    const note = make('p', { className: 'hint', role: 'status' });
    return make(
      'div',
      { className: 'do' },
      make('a', {
        className: 'main',
        target: '_blank',
        rel: 'noopener',
        href: `${REPO}/issues/new?template=mascot.yml&title=${encodeURIComponent(name)}`,
        textContent: `Send ${name} in`,
        onclick: async () => {
          await state().ready();
          save(await state().work.bytes(), `${raw().id}.zip`);
          note.textContent = `${raw().id}.zip is in your downloads. Drop it into the form that opened. It is on the board once it has been looked at.${raw().by ? '' : ' It has no maker yet: write your name under Made by first, if you want it on the photo.'}`; // prettier-ignore
        },
      }),
      note,
    );
  };
  const steps = (...l) => make('ol', {}, ...l.map(x => make('li', {}, x)));
  return { el, open: fill, fill };
}
