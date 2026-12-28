/* Forms for the parts of a mascot.json, made from its own schema: a new field in player/format.js shows up here by itself.

   forms({ make, press, show, state, picture }) gives form(schema, value, change) → an element.
   `value` is changed in place, change() is called after every change. picture(name, done) opens the editor for a small one. */
import { STATES, schema } from '../dist/pixel-mascots.mjs';
import { titleOf } from './workshop-draw.js?v=131';

export const SCHEMA = schema();
const STEPS = Object.fromEntries(SCHEMA.$defs.steps.items.oneOf.map(s => [s.properties.do.const, s]));

/* what a field is called on the page */
const NAMES = { name: 'Name', what: 'Which', or: 'If it has none', move: 'Moved as well', rate: 'How fast', times: 'How often', who: 'Who', to: 'Where to', high: 'How high', ms: 'How long', text: 'Says', colours: 'Colours', from: 'From where', count: 'How many', far: 'How far', picture: 'Picture', at: 'Where', force: 'How hard', how: 'How dark', size: 'How large', act: 'They', pitch: 'Pitch', loud: 'How loud', steps: 'Steps', lists: 'One of these', is: 'Only when', then: 'Then', else: 'Otherwise', on: 'When', of: 'With whom', often: 'How often', if: 'Only when', play: 'One animation', use: 'One animation', gives: 'It gives', says: 'It says something', rarity: 'Costs coins', season: 'In a season', pin: 'Where it is held', behind: 'Behind the body', hero: 'Hero costume', sheet: 'Sheet', auto: 'By itself in its season', hint: 'Hint', level: 'From level', wear: 'Only wearing', others: 'The others', stolen: 'Stolen show', by: 'By whom', nice: 'It doesn’t mind', with: 'With whom', only: 'Only with', starts: 'Who starts', mood: 'Afterwards', swatch: 'Dot in the list', swap: 'Colours', weight: 'Weight', flies: 'Has wings', hangs: 'Hangs upside down', sinks: 'Sinks', chased: 'When chased', steals: 'Steals', hour: 'Between', here: 'Is also there', room: 'Room in front', chance: 'By chance', wears: 'Wears', secrets: 'Secrets found', secretsOf: 'These secrets', days: 'Days in a row' }; // prettier-ignore
const VERBS = { play: 'Play an animation', keep: 'Start one and go on', walk: 'Walk', run: 'Run', jump: 'Jump', fly: 'Fly', leave: 'Leave', return: 'Come back', turn: 'Turn', wait: 'Wait', say: 'Say something', burst: 'Confetti', throw: 'Throw', show: 'Show a picture', shake: 'Shake the ground', dark: 'Make it dark', grow: 'Grow or shrink', little: 'Little ones', sound: 'Sound', everybody: 'Everybody', repeat: 'Repeat', all: 'At the same time', 'one-of': 'One by chance', if: 'Only if' }; // prettier-ignore
const NEW = { play: { what: 'happy' }, keep: { what: 'happy' }, walk: { to: 'right' }, run: { to: 'right' }, jump: { high: 24 }, fly: { to: 'right' }, turn: { to: 'round' }, wait: { ms: 800 }, say: { text: 'Hello!' }, burst: { colours: ['#ffd45e', '#ff8fa8', '#5b9dff'], from: 'head' }, throw: { picture: 'snowball', at: 'ahead' }, show: { picture: 'flower', at: 'front', ms: 2000 }, shake: { force: 4 }, dark: { how: 0.5 }, grow: { size: 1.6, ms: 500 }, little: { act: 'happy', count: 3 }, sound: { what: 'twinkle' }, everybody: { what: 'party' }, repeat: { times: 3, steps: [] }, all: { steps: [] }, 'one-of': { lists: [[], []] }, if: { is: { chance: 0.5 }, then: [] } }; // prettier-ignore
const WORDS = { me: 'your mascot', them: 'the other one', 'on-them': 'on top of the other', 'past-them': 'behind the other', 'on-me': 'on top of your mascot', 'past-me': 'behind your mascot', start: 'where it began', left: 'to the left end', right: 'to the right end', middle: 'to the middle', round: 'round', ahead: 'ahead', up: 'up', here: 'here', front: 'in front', behind: 'behind', above: 'above' }; // prettier-ignore
/* where the words of the reference are too short, or say what the name says already */
const HELP = { steps: 'What happens, one after another', at: '', name: '', text: '', who: 'You can let the other one do it', count: '' };
const sentence = s => (s ? s.split(/(?<=[.:]) /)[0] : '');

export function forms({ make, press, show, state, picture }) {
  const work = () => state().work,
    label = (k, s, control, off) =>
      make(
        'div',
        { className: 'field' },
        make('label', { htmlFor: control.id || '', title: s.description || '' }, NAMES[k] || k),
        control,
        ...(off ? [press('×', off, { className: 'plain off', title: `Without: ${NAMES[k] || k}`, ariaLabel: `Without: ${NAMES[k] || k}` })] : []), // prettier-ignore
        ...(HELP[k] ?? sentence(s.description) ? [make('small', { textContent: HELP[k] ?? sentence(s.description) })] : []),
      );
  let n = 0;
  const id = () => `form-${++n}`;
  const select = (options, value, onchange, more = {}) => {
    const s = make('select', { id: id(), ...more }, ...options.map(([v, words, group]) => make('option', { value: v, textContent: words || v, ...(group && { disabled: true }) }))); // prettier-ignore
    if (value !== undefined && !options.some(o => o[0] === value)) s.append(make('option', { value, textContent: value }));
    s.value = value ?? '';
    s.onchange = () => onchange(s.value);
    return s;
  };
  const anims = () => [
    ['', 'Its own drawings', true],
    ...work().names.map(x => [x, titleOf(x, work().raw.animations[x])]),
    ['', 'Whatever it has for', true],
    ...Object.entries(STATES).filter(([k]) => !work().raw.animations[k]).map(([k, v]) => [k, v.split('. ')[0]]), // prettier-ignore
  ];
  const pictures = () => [...Object.keys(work().raw.pictures || {}), ...SHARED];

  /* one value. set(v) writes it */
  const control = (k, s, v, set, change) => {
    if (s.$ref) return steps(v, change);
    if (['what', 'play', 'use'].includes(k) && s.pattern) return select(anims(), v, set);
    if (k === 'wear' || k === 'wears') return select((work().raw.outfits || []).map(o => [o.id, o.name]), v, set); // prettier-ignore
    if (k === 'picture') {
      const view = make('span', { className: 'thumb' }),
        see = x => view.replaceChildren(...(show.small(x) ? [show(show.small(x))] : [])),
        box = make('span', { className: 'both' }, view, select(pictures().map(x => [x, x]), v, x => (see(x), set(x))), press('Draw', () => picture(v0(), (x, isNew) => (set(x), change(isNew))), { className: 'plain' })); // prettier-ignore
      const v0 = () => box.querySelector('select').value;
      see(v);
      return box;
    }
    if (s.enum) return select(s.enum.map(x => [x, WORDS[x] || (k === 'on' && EVENTS[x]) || x.replace(/-/g, ' ')]), v, set); // prettier-ignore
    if (s.type === 'boolean') return make('input', { type: 'checkbox', id: id(), checked: v, onchange: e => set(e.target.checked) });
    if (s.type === 'integer' || s.type === 'number') {
      const whole = s.type === 'integer';
      return make('input', { type: 'number', id: id(), value: v, min: s.minimum, max: s.maximum, step: whole ? 1 : 0.05, onchange: e => { // prettier-ignore
        const x = Math.min(s.maximum, Math.max(s.minimum, +e.target.value || 0));
        e.target.value = whole ? Math.round(x) : x;
        set(+e.target.value);
      } }); // prettier-ignore
    }
    if (s.pattern?.startsWith('^#')) return make('input', { type: 'color', id: id(), value: v, onchange: e => set(e.target.value) });
    if (s.type === 'array' && s.items?.pattern?.startsWith('^#')) return paints(v, set, s.maxItems);
    if (s.type === 'array' && s.items?.$ref) return lists(v, change);
    if (s.type === 'object' && s.properties) return form(s, v, change);
    if (s.anyOf?.some(x => x.enum) && s.anyOf.some(x => x.type === 'number')) return place(s, v, set);
    if (s.anyOf?.some(x => x.type === 'array' && x.items.type === 'string'))
      return make('textarea', { id: id(), rows: 2, value: [v].flat().join('\n'), title: 'One line for each. With more than one, it says another every time', onchange: e => { // prettier-ignore
        const l = e.target.value.split('\n').map(x => x.trim()).filter(Boolean); // prettier-ignore
        if (l.length) set(l.length > 1 ? l.slice(0, 20) : l[0]);
      } }); // prettier-ignore
    if (s.type === 'string') return make('input', { type: 'text', id: id(), value: v, maxLength: s.maxLength || 60, onchange: e => set(e.target.value.trim()) }); // prettier-ignore
    /* the few that are left: as they stand in the file */
    return make('input', { type: 'text', id: id(), className: 'raw', value: JSON.stringify(v), onchange: e => {
      try {
        set(JSON.parse(e.target.value));
        e.target.ariaInvalid = 'false';
      } catch {
        e.target.ariaInvalid = 'true';
      }
    } }); // prettier-ignore
  };
  const place = (s, v, set) => {
    const words = s.anyOf.find(x => x.enum).enum,
      far = make('input', { type: 'number', value: typeof v === 'number' ? v : 40, min: -400, max: 400, ariaLabel: 'How far, in drawn pixels. Minus is backwards', hidden: typeof v !== 'number', onchange: () => set(+far.value || 0) }); // prettier-ignore
    return make(
      'span',
      { className: 'both' },
      select([['+', 'so many pixels'], ...words.map(x => [x, WORDS[x] || x])], typeof v === 'number' ? '+' : v, x => {
        far.hidden = x !== '+';
        set(x === '+' ? +far.value : x);
      }), // prettier-ignore
      far,
    );
  };
  const paints = (v, set, most) => {
    const box = make('span', { className: 'both' }),
      fill = () =>
        box.replaceChildren(
          ...v.map((c, i) => make('input', { type: 'color', value: c, ariaLabel: `Colour ${i + 1}`, onchange: e => ((v[i] = e.target.value), set(v)) })), // prettier-ignore
          ...(v.length < most ? [press('+', () => (v.push('#ffffff'), set(v), fill()), { className: 'plain', ariaLabel: 'Another colour' })] : []), // prettier-ignore
          ...(v.length > 1 ? [press('−', () => (v.pop(), set(v), fill()), { className: 'plain', ariaLabel: 'One colour less' })] : []), // prettier-ignore
        );
    fill();
    return box;
  };
  /* several lists of steps */
  const lists = (v, change) => {
    const box = make('div', { className: 'lists' }),
      fill = () =>
        box.replaceChildren(
          ...v.map((l, i) => make('div', {}, make('b', { textContent: `Either ${i + 1}` }), steps(l, change), ...(v.length > 1 ? [press('Take this one out', () => (v.splice(i, 1), fill(), change()), { className: 'plain' })] : []))), // prettier-ignore
          ...(v.length < 8 ? [press('Or something else', () => (v.push([]), fill()), { className: 'plain' })] : []),
        );
    fill();
    return box;
  };

  /* fields of an object: those that are there or have to be, and a button for each of the others */
  function form(s, value, change, leave = []) {
    const box = make('div', { className: 'form' }),
      need = s.required || [],
      fill = () => {
        const all = Object.entries(s.properties).filter(([k]) => !['do', 'id'].includes(k) && !leave.includes(k)),
          there = all.filter(([k]) => k in value),
          rest = all.filter(([k]) => !(k in value));
        box.replaceChildren(
          ...there.map(([k, f]) =>
            label(k, f, control(k, f, value[k], v => ((value[k] = v), change()), again => (again && fill(), change())), need.includes(k) ? null : () => (delete value[k], fill(), change())), // prettier-ignore
          ),
          ...(rest.length ? [make('div', { className: 'more' }, ...rest.map(([k, f]) => press(`+ ${NAMES[k] || k}`, () => ((value[k] = begin(k, f)), fill(), change()), { className: 'plain', title: f.description || '' })))] : []), // prettier-ignore
        );
      };
    fill();
    return box;
  }
  /* something sensible to begin with */
  const begin = (k, s) => {
    if (s.$ref) return [];
    if (k === 'picture') return 'flower';
    if (['what', 'play', 'use'].includes(k)) return 'happy';
    if (k === 'wear' || k === 'wears') return work().raw.outfits?.[0]?.id || 'hat';
    if (k === 'hour') return [21, 6];
    if (k === 'here' || k === 'of') return 'rollo';
    if (k === 'stolen') return { by: 'anyone', often: 0.5, steps: [{ who: 'them', do: 'run', to: 'me' }, { who: 'them', do: 'play', what: 'party' }, { do: 'play', what: 'snubbed' }] }; // prettier-ignore
    if (s.enum) return s.enum[0];
    if (s.type === 'boolean') return k !== 'auto';
    if (s.type === 'integer' || s.type === 'number') return Math.min(s.maximum, Math.max(s.minimum, { ms: 1000, chance: 0.5, often: s.maximum === 1 ? 0.5 : 2, times: 2, level: 2, high: 24, rate: 1.5, pitch: 1, loud: 0.8, count: 3 }[k] ?? 1)); // prettier-ignore
    if (s.pattern?.startsWith('^#')) return '#ffd45e';
    if (s.type === 'object') return Object.fromEntries((s.required || []).map(q => [q, begin(q, s.properties[q])]));
    if (s.type === 'array') return s.minItems > 1 ? Array(s.minItems).fill(0) : [];
    return k === 'hint' ? 'Something happens now and then' : 'anyone';
  };

  /* ---- a list of steps ---- */
  function steps(v, change) {
    const box = make('div', { className: 'steps' }),
      list = make('ol'),
      add = select([['', '+ Add a step'], ...Object.keys(STEPS).map(k => [k, VERBS[k] || k])], '', k => {
        if (!k) return;
        v.push({ do: k, ...structuredClone(NEW[k] || {}) });
        fill(v.length - 1);
        change();
      }, { ariaLabel: 'Add a step' }); // prettier-ignore
    const swap = (i, j) => {
      [v[i], v[j]] = [v[j], v[i]];
      fill(j);
      change();
    };
    function fill(focus = -1) {
      add.value = '';
      list.replaceChildren(
        ...v.map((x, i) => {
          const s = STEPS[x.do],
            head = make(
              'div',
              { className: 'head' },
              make('b', { textContent: VERBS[x.do] || x.do, title: s?.description || '' }),
              make('span', { className: 'who', textContent: x.who === 'them' ? 'the other one' : '' }),
              press('↑', () => swap(i, i - 1), { className: 'plain', disabled: !i, ariaLabel: 'Earlier' }),
              press('↓', () => swap(i, i + 1), { className: 'plain', disabled: i === v.length - 1, ariaLabel: 'Later' }),
              press('×', () => (v.splice(i, 1), fill(), change()), { className: 'plain', ariaLabel: 'Take it out' }),
            );
          return make('li', {}, head, ...(s ? [form(s, x, change)] : [make('code', { textContent: JSON.stringify(x) })]));
        }),
      );
      if (focus >= 0) list.children[focus]?.querySelector('input, select, textarea, button:not(:disabled)')?.focus({ preventScroll: true }); // prettier-ignore
    }
    fill();
    box.append(list, add);
    return box;
  }
  return { form, steps, begin };
}
/* the pictures every mascot has, by their names in player/pictures.js */
export const SHARED = ['gift', 'flower', 'egg', 'cookie', 'apple', 'heart', 'star', 'note', 'drop', 'snowball'];
export const EVENTS = { done: 'an answer is finished', failed: 'something went wrong', thanks: 'its helpers are done', tap: 'you click it', tickle: 'you click it many times', waking: 'it wakes up', full: 'it has eaten well', hungry: 'it is hungry', growing: 'it reaches a new level', hello: 'it has just arrived', idle: 'nothing is going on', arrives: 'somebody else arrives', secret: 'it sees somebody’s easter egg' }; // prettier-ignore
