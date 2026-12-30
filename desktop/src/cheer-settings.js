/* What they do when something happens on your stream, three pages of the stream's own window (stream-settings.js): who tells
   them, how much happens, and for every event from how much on which celebration plays */
import { ANY, CHOICES, MIXES, PLAYS, SMALL, STEPS, copied, stepsOf } from '../main/cheers.js';
import { WHAT } from '../main/heard.js';
import { lineOf } from './cheers/index.js';
import { letters } from './cheers/letters.js';
import { sample } from './cheers/sample.js';
import { Stage } from './cheers/stage.js';
import { thumb } from './cheers/thumb.js';

export const MARK = {
  follow: '#74d06a',
  sub: '#ff5f8f',
  gift: '#d08b45',
  bits: '#ffb52e',
  tip: '#ffe07a',
  raid: '#4b9bff',
  points: '#9b7bff',
};
/* of these there is no more or less */
const PLAIN = ['follow', 'points'];
const NAME = 'NightOwl',
  FRAME = 1000 / 30,
  UNIT = 2; // px of the window for one of the preview
let write = null;
const SAID = {
  follow: 'heardFollow',
  sub: 'heardSubs',
  gift: 'heardGifts',
  bits: 'heardBits',
  tip: 'heardTip',
  raid: 'heardRaids',
};
/* the next step: twice as much, with what is a little bigger */
export function nextStep(l) {
  const last = l.filter(s => !s.tier).at(-1),
    i = last ? PLAYS.indexOf(last.play) : -1;
  return { from: last ? last.from * 2 : 1, tier: 0, play: PLAYS[Math.min(PLAYS.length - 1, i + 1)] };
}

export const cheerPages = (kit, { own, desktop }) => {
  const { React, h, t, useStore, Field, Switch, OneOf } = kit,
    say = (what, x) => desktop.say('stream', what, x);
  const called = (play, raid) => t(raid && play === 'move' ? 'play_moveRaid' : `play_${play}`);
  /* A picture that was made already is copied, so the same one can be there twice */
  const Thumb = ({ play, raid, one, line, off, click, on, name, children }) => {
    const ref = React.useRef();
    React.useEffect(() => {
      if (!one) return;
      const p = thumb(play, raid, one, line),
        c = ref.current;
      c.width = p.width;
      c.height = p.height;
      c.getContext('2d').drawImage(p, 0, 0);
    }, [play, raid, one?.pack.id, JSON.stringify(one?.dress)]);
    return h(
      'button',
      {
        type: 'button',
        className: 'pxm-thumb',
        disabled: off,
        title: name,
        'aria-label': name,
        'aria-pressed': on,
        onClick: click,
      },
      h('canvas', { ref, 'aria-hidden': true }),
      children,
    );
  };
  const viewer = () => (own().stream.cheers.names ? NAME : t('heardNobody'));
  /* The celebrations themselves, one after the other and over again: as they are, only smaller. Without moving it is one
     picture. list: [{ play, note, told }], turn(i): the i-th of them begins */
  const Preview = ({ list, one, cast, turn }) => {
    const ref = React.useRef();
    React.useEffect(() => {
      const c = ref.current;
      if (!one || !c) return undefined;
      write ||= letters("'Pixel Mascots', system-ui, sans-serif");
      const w = Math.max(120, Math.floor(c.parentElement.clientWidth / UNIT)),
        s = new Stage(w, Math.round((w * 9) / 16), write),
        ctx = c.getContext('2d'),
        image = new ImageData(new Uint8ClampedArray(s.px.buffer), s.w, s.h),
        still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      c.width = s.w;
      c.height = s.h;
      let raf = 0,
        n = 0,
        now = null,
        from = 0,
        last = 0;
      const next = at => {
        const { play, note, told } = list[n % list.length],
          kind = play === ANY ? SMALL[(n * 3 + 2) % SMALL.length] : play,
          line = lineOf(t, note, own().stream.cheers.says[note.what] || '');
        now = sample(kind, note.what === 'raid', {
          one: cast[n % cast.length] || one,
          cast,
          name: viewer(),
          line,
          tint: n,
          told,
        });
        turn?.(n % list.length);
        n++;
        from = at;
      };
      const paint = sec => {
        s.clear();
        now.draw(s, sec);
        ctx.putImageData(image, 0, 0);
      };
      const step = at => {
        raf = requestAnimationFrame(step);
        if (at - last < FRAME - 4) return;
        last = at;
        if (at - from > now.long * 1000 + 700) next(at);
        paint(Math.min(now.long, (at - from) / 1000));
      };
      next(performance.now());
      if (still) paint(now.still);
      else raf = requestAnimationFrame(step);
      return () => cancelAnimationFrame(raf);
    }, [
      JSON.stringify(list),
      viewer(),
      JSON.stringify(own().stream.cheers.says),
      cast.map(x => x.pack.id + JSON.stringify(x.dress)).join(),
    ]);
    return h('div', { className: 'pxm-preview' }, h('canvas', { ref, 'aria-hidden': true }));
  };
  /* written down when you are done with it, not after every letter */
  const Write = ({ now, set, number, ...more }) =>
    h('input', {
      key: now,
      className: `pxm-text${number ? ' pxm-number' : ''}`,
      type: 'text',
      inputMode: number ? 'numeric' : undefined,
      defaultValue: now,
      onKeyDown: e => e.key === 'Enter' && e.target.blur(),
      onBlur: e => {
        const v = e.target.value.trim();
        if (!number) return v !== String(now) && set(v);
        const n = Math.round(Number(v.replace(',', '.')));
        if (n >= 1 && n !== now) set(n);
        else e.target.value = now;
      },
      ...more,
    });
  const Pick = ({ now, list, set, ...more }) =>
    h(
      'select',
      { className: 'pxm-choice', value: now, onChange: e => set(e.target.value), ...more },
      list.map(([id, name]) => h('option', { key: id, value: id }, name)),
    );

  const change = x => say('set', { cheers: { ...own().stream.cheers, ...x } });
  function Ears({ off }) {
    useStore();
    const e = own().ears,
      c = own().stream.cheers,
      set = change,
      word = (k, x) => t(`ear_${x}`, { code: e.code, name: e.name });
    return h(
      'div',
      { className: 'pxm-ears' },
      e.can &&
        h(Switch, {
          label: t('ear_twitch'),
          help: c.twitch && e.twitch ? word('twitch', e.twitch === 'on' && e.name ? 'onAs' : e.twitch) : t('ear_twitchHelp'),
          off,
          on: c.twitch,
          set: twitch => set({ twitch }),
        }),
      e.can &&
        c.twitch &&
        h(
          'div',
          { className: 'pxm-step' },
          e.twitch === 'code'
            ? [
                h('button', { key: 1, type: 'button', className: 'pxm-go', onClick: () => say('twitch') }, t('earOpen')),
                h('button', { key: 2, type: 'button', onClick: () => say('leave') }, t('earLeave')),
              ]
            : e.twitch === 'out'
              ? h('button', { type: 'button', className: 'pxm-go', disabled: off, onClick: () => say('sign') }, t('earSign'))
              : h('button', { type: 'button', disabled: off, onClick: () => say('forget') }, t('earForget')),
        ),
      h(Switch, {
        label: t('ear_bot'),
        help: c.bot && e.bot ? word('bot', e.bot) : t('ear_botHelp'),
        off,
        on: c.bot,
        set: bot => set({ bot }),
      }),
      c.bot &&
        h(
          'div',
          { className: 'pxm-step' },
          h('span', null, t('earPort')),
          h(Write, { now: c.port, number: true, disabled: off, 'aria-label': t('earPort'), set: port => set({ port }) }),
          h('span', null, t('earPassword')),
          h(Write, {
            now: '',
            type: 'password',
            disabled: off,
            style: { flex: 1 },
            placeholder: t(e.locked ? 'earLocked' : 'earNone'),
            'aria-label': t('earPassword'),
            set: x => say('password', x),
          }),
          e.locked && h('button', { type: 'button', disabled: off, onClick: () => say('password', '') }, t('earUnlock')),
        ),
    );
  }

  function Event({ what, off, one, cast }) {
    const [at, look] = React.useState(0);
    useStore();
    const c = own().stream.cheers,
      set = change,
      l = stepsOf(c, what),
      on = !c.off.includes(what),
      raid = what === 'raid',
      now = l[Math.min(at, l.length - 1)],
      write = steps => set({ mix: 'own', own: { ...copied(c), [what]: steps } }),
      edit = (i, x) => write(l.map((s, j) => (j === i ? { ...s, ...x } : s))),
      title = what === 'points' ? t('what_points') : '',
      line = SAID[what] ? t(SAID[what], { n: '{n}' }) : '';
    return h(
      'section',
      { className: 'pxm-event' },
      h(Switch, {
        label: t('eventOn'),
        help: what === 'tip' && c.twitch && !c.bot ? t('tipsBot') : '',
        off,
        on,
        set: yes => set({ off: yes ? c.off.filter(x => x !== what) : [...c.off, what] }),
      }),
      on &&
        now &&
        h(
          'div',
          { className: 'pxm-shows' },
          h(Preview, { list: [{ play: now.play, note: { what, n: now.from, title } }], one, cast }),
          h(
            'div',
            null,
            h(
              'button',
              {
                type: 'button',
                className: 'pxm-go',
                disabled: off || !own().stream.on,
                onClick: () => say('try', { what, n: now.from, play: now.play, title }),
              },
              t('tryIt'),
            ),
            h('small', null, t('tryStream')),
          ),
        ),
      on &&
        l.map((s, i) =>
          h(
            'div',
            {
              key: `${s.tier} ${s.from}`,
              className: `pxm-step${s === now && l.length > 1 ? ' pxm-now' : ''}`,
              onFocus: () => look(i),
            },
            h(Thumb, { play: s.play, raid, one, line: '', off, on: s === now, name: called(s.play, raid), click: () => look(i) }),
            h(
              'span',
              { className: 'pxm-when' },
              PLAIN.includes(what)
                ? t('every')
                : [
                    !s.tier && h('span', { key: 1 }, t('fromOn')),
                    !s.tier &&
                      h(Write, {
                        key: 2,
                        now: s.from,
                        number: true,
                        disabled: off,
                        'aria-label': `${t('fromOn')} (${t(`unit_${what}`)})`,
                        set: from => edit(i, { from }),
                      }),
                    what === 'sub'
                      ? h(Pick, {
                          key: 3,
                          now: s.tier,
                          disabled: off,
                          'aria-label': t('tierFrom'),
                          list: [0, 2, 3].map(x => [x, t(`tier_${x}`)]),
                          set: x => edit(i, { tier: Number(x), from: 1 }),
                        })
                      : h('span', { key: 4 }, t(`unit_${what}`)),
                  ],
            ),
            h(Pick, {
              now: s.play,
              disabled: off,
              'aria-label': t('play_'),
              list: CHOICES.map(p => [p, called(p, raid)]),
              set: p => edit(i, { play: p }),
            }),
            h(
              'button',
              {
                type: 'button',
                className: 'pxm-x',
                disabled: off,
                title: t('stepOff'),
                'aria-label': t('stepOff'),
                onClick: () => write(l.filter((_, j) => j !== i)),
              },
              '×',
            ),
          ),
        ),
      on && !l.length && h('small', null, t('stepsNone')),
      on &&
        l.length < (PLAIN.includes(what) ? 1 : STEPS) &&
        h(
          'button',
          { type: 'button', className: 'pxm-more', disabled: off, onClick: () => (look(l.length), write([...l, nextStep(l)])) },
          `+ ${t('stepAdd')}`,
        ),
      on &&
        l.length > 0 &&
        what !== 'points' &&
        h(
          'label',
          { className: 'pxm-field' },
          h('span', null, t('says'), h('small', null, t('saysHelp', { n: '{n}' }))),
          h(Write, {
            now: c.says[what] || '',
            disabled: off,
            maxLength: 60,
            placeholder: line,
            set: x => set({ says: { ...c.says, [what]: x } }),
          }),
        ),
    );
  }

  /* how much happens at all, and everything there is to see */
  function Mixes({ off, one, cast }) {
    const [picked, pick] = React.useState(null), // one of them; without it everything the mix does, one after the other
      [at, turn] = React.useState(0);
    useStore();
    const c = own().stream.cheers,
      all = WHAT.filter(what => !c.off.includes(what)).flatMap(what =>
        stepsOf(c, what).map(s => ({ play: s.play, tier: s.tier, note: { what, n: s.from, title: t('what_points') } })),
      ),
      list = picked ? [picked] : all,
      now = list[at] || list[0],
      { what, n } = now?.note || {},
      show = x => (turn(0), pick(x));
    return h(
      React.Fragment,
      null,
      h(Switch, { label: t('cheers'), help: t('cheersHelp'), off, on: c.on, set: on => change({ on }) }),
      c.on &&
        h(
          React.Fragment,
          null,
          now
            ? h(
                'div',
                { className: 'pxm-shows pxm-stays' },
                h(Preview, { list, one, cast, turn }),
                h(
                  'div',
                  null,
                  h('b', null, called(now.play, what === 'raid')),
                  !picked &&
                    h(
                      'small',
                      null,
                      PLAIN.includes(what)
                        ? t(`what_${what}`)
                        : now.tier
                          ? `${t(`what_${what}`)}, ${t(`tier_${now.tier}`)}`
                          : t('mixNow', { what: t(`what_${what}`), n, unit: t(`unit_${what}`) }),
                    ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'pxm-go',
                      disabled: off || !own().stream.on,
                      onClick: () => say('try', { ...now.note, play: now.play }),
                    },
                    t('tryIt'),
                  ),
                  h('small', null, t('tryStream')),
                ),
              )
            : h('small', null, t('stepsNone')),
          h(OneOf, {
            label: t('mix'),
            help: t('mixHelp'),
            off,
            now: c.mix,
            list: [...Object.keys(MIXES), 'own'].map(x => [x, t(`mix_${x}`)]),
            set: mix => (show(null), change({ mix })),
          }),
          h(
            Field,
            { label: t('allPlays'), help: t('allPlaysHelp'), tall: true },
            h(
              'div',
              { className: 'pxm-plays' },
              CHOICES.map(play =>
                h(
                  Thumb,
                  {
                    key: play,
                    play,
                    one,
                    off,
                    line: '',
                    name: called(play),
                    on: now?.play === play,
                    click: () => show({ play, note: { what: 'follow', n: 1 } }),
                  },
                  h('span', null, called(play)),
                ),
              ),
            ),
          ),
          h(Switch, {
            label: t('cheerNames'),
            help: t('cheerNamesHelp'),
            off,
            on: c.names,
            set: names => (picked?.told && show(null), change({ names })),
          }),
          h(Switch, {
            label: t('cheerChat'),
            help: t('cheerChatHelp'),
            off,
            on: c.chat,
            set: chat => (
              show({ play: 'move', note: { what: 'follow', n: 1 }, told: chat && c.names ? 'jump' : 'nothing' }),
              change({ chat })
            ),
          }),
        ),
    );
  }
  return { Ears, Event, Mixes };
};
