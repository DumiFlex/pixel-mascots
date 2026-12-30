/* The page Time in the panel: the focus timer and the reminders. What is set and what runs is kept by main/timer.js, this
   only shows it and says what you pressed. */
import { LENGTHS, RESTS, ROUNDS, lasts, leftOf, todayOf } from '../main/timer.js';
import { CROSS } from '../../plugin/src/pieces.js';
import { spelled } from './diary.js';
import { glass } from './glass.js';

const two = n => String(n).padStart(2, '0');
const clockOf = t => `${two(new Date(t).getHours())}:${two(new Date(t).getMinutes())}`;
/* minutes and seconds. The last second is 0:01, not 0:00 */
export const spell = ms => {
  const s = Math.ceil(ms / 1000);
  return `${Math.floor(s / 60)}:${two(s % 60)}`;
};
/* what you typed as a time of day, as 09:30, or '' when it is none: 9, 9:30, 9.30, 0930 and 9:30 pm all are */
export const clockIn = text => {
  const m = /^(\d{1,2})(?:[:.h ]?(\d{2}))?\s*(?:([ap])\.?m\.?)?$/i.exec(text.trim());
  if (!m) return '';
  let h = Number(m[1]);
  const min = Number(m[2] ?? 0);
  if (m[3]) h = h < 1 || h > 12 ? 24 : (h % 12) + (m[3].toLowerCase() === 'p' ? 12 : 0);
  return h < 24 && min < 60 ? `${two(h)}:${two(min)}` : '';
};
/* how many minutes all of it takes: no break after the last time */
export const together = f => f.minutes * f.rounds + f.rest * (f.rounds - 1);
/* 0 today, 1 tomorrow, and so on */
export const days = (t, now) => {
  const day = x => Date.UTC(new Date(x).getFullYear(), new Date(x).getMonth(), new Date(x).getDate());
  return Math.round((day(t) - day(now)) / 864e5);
};

/* Monday first */
const WEEK = [1, 2, 3, 4, 5, 6, 0],
  SOON = [10, 30, 60];
/* the days a reminder comes on: none for one that comes once */
const daysOf = x => ({ daily: WEEK, weekdays: [1, 2, 3, 4, 5], days: x.days })[x.repeat] || [];

/* time() what main/timer.js says   say(what, value) asks it for something */
export const timePage =
  ({ time, say }) =>
  ({ React, h, t, useStore, Field, Pic, OneOf, undo }) => {
    /* the clock on the page goes on while something runs */
    function useNow(on) {
      const [now, set] = React.useState(Date.now);
      React.useEffect(() => {
        set(Date.now());
        if (!on) return undefined;
        const tick = setInterval(() => set(Date.now()), 250);
        return () => clearInterval(tick);
      }, [on]);
      return on ? now : Date.now();
    }
    const button = (word, onClick, more) => h('button', { type: 'button', onClick, ...more }, t(word));

    /* your own number of minutes stands in the bar like the others: type it, and it is chosen */
    function Long({ now, off }) {
      const own = LENGTHS.includes(now) ? '' : String(now),
        [text, setText] = React.useState(own);
      React.useEffect(() => setText(own), [own]);
      const n = /^\d+$/.test(text) ? Number(text) : 0;
      const keep = () => (lasts(n) ? n !== now && say('focus', { minutes: n }) : setText(own));
      return h(
        Field,
        { label: t('focusLong'), tall: true },
        h(
          'div',
          { className: 'pxm-seg', role: 'group', 'aria-label': t('focusLong') },
          LENGTHS.map(x =>
            h(
              'button',
              {
                key: x,
                type: 'button',
                disabled: off,
                'aria-pressed': now === x,
                onClick: () => (setText(''), say('focus', { minutes: x })),
              },
              t('minutes', { n: x }),
            ),
          ),
          h(
            'label',
            { className: 'pxm-length', 'data-on': own ? '' : undefined },
            h('input', {
              type: 'text',
              inputMode: 'numeric',
              maxLength: 3,
              autoComplete: 'off',
              'aria-label': t('focusOwn'),
              title: t('focusOwn'),
              placeholder: t('focusOwnShort'),
              value: text,
              disabled: off,
              onChange: e => setText(e.target.value.replace(/\D/g, '')),
              onBlur: keep,
              onKeyDown: e => e.key === 'Enter' && keep(),
            }),
            text && h('span', { 'aria-hidden': true }, t('minutesShort')),
          ),
        ),
      );
    }
    /* what you got done today, once there is something */
    const Today = () => {
      const { times, minutes } = todayOf(time(), Date.now());
      return (
        times > 0 && h('small', null, t(times > 1 ? 'focusToday' : 'focusTodayOne', { n: times, time: spelled(minutes, t) }))
      );
    };
    const Title = ({ word }) => h('div', { className: 'pxm-title' }, h('h3', null, t(word)), h(Today));

    function Ready({ focus, off }) {
      const minutes = l => l.map(n => [n, t('minutes', { n })]),
        one = (label, key, list) =>
          h(OneOf, { label: t(label), list, now: focus[key], off, set: n => say('focus', { [key]: n }) });
      return h(
        'section',
        null,
        h(Title, { word: 'focus' }),
        h(
          'div',
          { className: 'pxm-set' },
          h(Long, { now: focus.minutes, off }),
          one(
            'focusTimes',
            'rounds',
            ROUNDS.map(n => [n, t(n > 1 ? 'times' : 'timesOne', { n })]),
          ),
          focus.rounds > 1 && one('focusRest', 'rest', minutes(RESTS)),
        ),
        h(
          'div',
          { className: 'pxm-start' },
          h('p', null, t('focusUntil', { at: clockOf(Date.now() + together(focus) * 60000) })),
          button('focusStart', () => say('start'), { className: 'pxm-go', disabled: off }),
        ),
      );
    }
    function Running({ run, off }) {
      const now = useNow(!run.left),
        left = leftOf(run, now),
        rest = run.part === 'rest',
        last = run.round === run.rounds;
      /* sixty pictures of it are enough for the longest one */
      const data = React.useMemo(() => glass(left / run.long), [Math.ceil((60 * left) / run.long)]);
      return h(
        'section',
        null,
        h(Title, { word: rest ? 'rest' : 'focus' }),
        h(
          'div',
          { className: 'pxm-run' },
          h(Pic, { data, k: 4 }),
          h(
            'div',
            null,
            h(
              'strong',
              { role: 'timer', 'aria-label': t(rest ? 'restLeft' : 'focusLeft', { n: Math.ceil(left / 60000) }) },
              spell(left),
            ),
            h(
              'small',
              null,
              run.left
                ? t('paused')
                : t(rest ? 'restThen' : last ? 'focusEnds' : 'focusThen', { at: clockOf(now + left), n: run.rest }),
            ),
            run.rounds > 1 && h('small', null, t('roundOf', { n: run.round, all: run.rounds })),
          ),
        ),
        h(
          'div',
          { className: 'pxm-row' },
          button(run.left ? 'goOn' : 'pause', () => say(run.left ? 'go' : 'pause'), { disabled: off }),
          !(last && !rest) && button(rest ? 'skipRest' : 'skipFocus', () => say('skip'), { disabled: off }),
          button('stop', () => say('stop'), { disabled: off }),
        ),
      );
    }

    const when = x => {
      if (x.repeat === 'days')
        return WEEK.filter(d => x.days.includes(d))
          .map(d => t(`day_${d}`))
          .join(', ');
      if (x.repeat !== 'once') return t(`repeat_${x.repeat}`);
      const n = days(x.next, Date.now());
      return n < 1 ? t('today') : n < 2 ? t('tomorrow') : new Date(x.next).toLocaleDateString('en-GB');
    };
    /* the next full quarter of an hour, at least five minutes away */
    const soon = () => clockOf(Math.ceil((Date.now() + 3e5) / 9e5) * 9e5);
    function Reminders({ list, off }) {
      const [clock, setClock] = React.useState(soon),
        [text, setText] = React.useState(''),
        [on, setOn] = React.useState([]), // the days it comes again on
        [wait, setWait] = React.useState(0), // so many minutes from now, instead of a time of day
        [edit, setEdit] = React.useState(null), // the one you are changing
        what = React.useRef(null);
      const right = clockIn(clock);
      const step = e => {
        const by = { ArrowUp: 5, ArrowDown: -5 }[e.key];
        if (!by || !right) return;
        e.preventDefault();
        const [hour, min] = right.split(':').map(Number),
          at = (hour * 60 + min + by + 1440) % 1440;
        setClock(`${two(Math.floor(at / 60))}:${two(at % 60)}`);
        setWait(0);
      };
      const empty = () => {
        setText('');
        setOn([]);
        setWait(0);
        setEdit(null);
      };
      const change = x => {
        setEdit(x.id);
        setClock(x.clock);
        setText(x.text);
        setOn(daysOf(x));
        setWait(0);
        what.current?.focus();
      };
      /* it may have come, or gone, while you were typing */
      const known = list.some(x => x.id === edit && !x.due);
      const add = e => {
        e.preventDefault();
        if (!right || !text.trim()) return;
        const x = {
          clock: right,
          text,
          ...(wait ? { in: wait } : on.length ? { repeat: 'days', days: on } : { repeat: 'once' }),
        };
        if (known) say('change', { ...x, id: edit });
        else say('add', x);
        setClock(right);
        empty();
      };
      return h(
        'section',
        null,
        h('h3', null, t('reminders')),
        list.length > 0 &&
          h(
            'ul',
            { className: 'pxm-reminders' },
            [...list]
              .sort((a, b) => b.due - a.due || a.next - b.next)
              .map(x =>
                h(
                  'li',
                  { key: x.id, className: x.due ? 'pxm-due' : '' },
                  h('b', null, x.due ? x.clock : clockOf(x.next)),
                  x.due
                    ? h('span', null, x.text, h('small', null, t('dueNow')))
                    : h(
                        'button',
                        {
                          type: 'button',
                          className: 'pxm-words',
                          disabled: off,
                          title: t('remindChange'),
                          'aria-pressed': edit === x.id,
                          onClick: () => (edit === x.id ? empty() : change(x)),
                        },
                        x.text,
                        h('small', null, when(x)),
                      ),
                  x.due
                    ? h(
                        React.Fragment,
                        null,
                        button('inTen', () => say('later', x.id), { disabled: off }),
                        button('answered', () => say('done', x.id), { className: 'pxm-go', disabled: off }),
                      )
                    : h(
                        'button',
                        {
                          type: 'button',
                          className: 'pxm-x',
                          disabled: off,
                          'aria-label': t('unremind', { text: x.text }),
                          title: t('unremind', { text: x.text }),
                          onClick: () => {
                            if (edit === x.id) empty();
                            undo.offer({
                              key: `reminder ${x.id}`,
                              text: t('gone', { name: `“${x.text}”` }),
                              go: () => say('remove', x.id),
                            });
                          },
                        },
                        h(
                          'svg',
                          { viewBox: '0 0 7 7', width: 10.5, height: 10.5, shapeRendering: 'crispEdges', 'aria-hidden': true },
                          h('path', { fill: 'currentColor', d: CROSS }),
                        ),
                      ),
                ),
              ),
          ),
        h(
          'div',
          { className: 'pxm-row pxm-soon', role: 'group', 'aria-label': t('remindAt') },
          SOON.map(n =>
            h(
              'button',
              {
                key: n,
                type: 'button',
                disabled: off,
                'aria-pressed': wait === n,
                onClick: () => {
                  setWait(wait === n ? 0 : n);
                  setClock(clockOf(Date.now() + n * 60000));
                  setOn([]);
                  what.current?.focus();
                },
              },
              t(n < 60 ? 'inMinutes' : 'inHour', { n }),
            ),
          ),
        ),
        h(
          'form',
          { className: 'pxm-add', onSubmit: add },
          h('input', {
            /* not the browser's own: that one writes 10:15 PM on some computers, next to 22:15 everywhere else here */
            type: 'text',
            className: 'pxm-clock',
            'aria-label': t('remindAt'),
            'aria-invalid': !right,
            maxLength: 8,
            autoComplete: 'off',
            spellCheck: false,
            value: clock,
            disabled: off,
            onChange: e => (setClock(e.target.value), setWait(0)),
            onKeyDown: step,
            onBlur: () => right && setClock(right),
          }),
          h('input', {
            ref: what,
            type: 'text',
            'aria-label': t('remindWhat'),
            placeholder: t('remindWhat'),
            maxLength: 80,
            value: text,
            disabled: off,
            onChange: e => setText(e.target.value),
          }),
          h(
            'div',
            { className: 'pxm-seg', role: 'group', 'aria-label': t('repeat') },
            h(
              'button',
              { type: 'button', disabled: off, 'aria-pressed': !on.length, onClick: () => setOn([]) },
              t('repeat_once'),
            ),
            WEEK.map(d =>
              h(
                'button',
                {
                  key: d,
                  type: 'button',
                  disabled: off,
                  'aria-pressed': on.includes(d),
                  'aria-label': t(`dayLong_${d}`),
                  title: t(`dayLong_${d}`),
                  onClick: () => {
                    setOn(l => (l.includes(d) ? l.filter(x => x !== d) : [...l, d]));
                    setWait(0);
                  },
                },
                t(`day_${d}`),
              ),
            ),
          ),
          known && button('remindLeave', empty),
          h('button', { type: 'submit', disabled: off || !right || !text.trim() }, t(known ? 'remindKeep' : 'remind')),
        ),
      );
    }
    return function Time() {
      const off = !useStore().writable,
        now = time();
      if (!now) return null;
      return h(
        React.Fragment,
        null,
        now.run ? h(Running, { run: now.run, off }) : h(Ready, { focus: now.focus, off }),
        h(Reminders, { list: now.reminders.filter(x => !undo.leaving(`reminder ${x.id}`)), off }),
      );
    };
  };
