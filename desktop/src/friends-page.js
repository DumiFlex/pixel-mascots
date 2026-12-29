/* The page Friends in the panel: your code, who is there, and what you can do together. The list itself is kept by
   main/friends.js. */
import { codeIn } from '../main/codes.js';
import { CROSS } from '../../plugin/src/pieces.js';

/* friends: see friends.js   time(): see main/timer.js   ours: the mascots everybody has   mail(how): see page.js   own(): the app's settings */
export const friendsPage =
  ({ friends, acted, ours, time, mail, own, desktop }) =>
  ({ React, h, t, useStore, Portrait, Switch }) => {
    const { ask } = friends,
      face = (me, size = 40) => {
        const pack = ours.find(p => p.id === me?.pack);
        return h(
          'span',
          { className: 'pxm-mate' },
          pack && h(Portrait, { pack, colour: me.colour, wear: me.wear || pack.wear[0]?.id, size, pad: 4, k: 0.75, tall: 40 }),
        );
      },
      button = (word, onClick, more) => h('button', { type: 'button', onClick, ...more }, t(word));
    const X = ({ name, onClick, word = 'friendDrop' }) =>
      h(
        'button',
        { type: 'button', className: 'pxm-x', 'aria-label': t(word, { name }), title: t(word, { name }), onClick },
        h(
          'svg',
          { viewBox: '0 0 7 7', width: 10.5, height: 10.5, shapeRendering: 'crispEdges', 'aria-hidden': true },
          h('path', { fill: 'currentColor', d: CROSS }),
        ),
      );

    function Code({ code, line }) {
      const [did, set] = React.useState(false),
        ref = React.useRef(null);
      React.useEffect(() => {
        if (!did) return undefined;
        const back = setTimeout(() => set(false), 2000);
        return () => clearTimeout(back);
      }, [did]);
      if (line !== 'on') return h('p', { role: 'status' }, t(line === 'twice' ? 'friendTwice' : 'friendTrying'));
      return h(
        React.Fragment,
        null,
        h(
          'div',
          { className: 'pxm-code' },
          h('code', { ref }, code),
          button(did ? 'friendCopied' : 'copyIt', () => (ask('copy'), set(true)), { className: 'pxm-go' }),
        ),
        h('p', null, t('friendCodeHelp')),
      );
    }
    /* a name you can change by typing over it. Nobody but you ever sees it */
    function Name({ f }) {
      const [text, set] = React.useState(f.name);
      React.useEffect(() => set(f.name), [f.name]);
      const done = () => (text.trim() ? text.trim() !== f.name && ask('name', { code: f.code, name: text }) : set(f.name));
      return h('input', {
        type: 'text',
        className: 'pxm-called',
        value: text,
        maxLength: 24,
        'aria-label': t('friendName'),
        title: t('friendNameTip'),
        onChange: e => set(e.target.value),
        onBlur: done,
        onKeyDown: e => e.key === 'Enter' && e.currentTarget.blur(),
      });
    }
    function Asks({ x }) {
      const [name, set] = React.useState('');
      return h(
        'form',
        {
          className: 'pxm-friend pxm-due',
          onSubmit: e => {
            e.preventDefault();
            ask('add', { code: x.code, name });
          },
        },
        face(x.me),
        h(
          'span',
          null,
          h('input', {
            type: 'text',
            value: name,
            maxLength: 24,
            placeholder: t('friendWho'),
            'aria-label': t('friendWho'),
            onChange: e => set(e.target.value),
          }),
          h('small', null, x.code),
        ),
        button('friendNope', () => ask('drop', x.code)),
        h('button', { type: 'submit', className: 'pxm-go' }, t('friendYes')),
      );
    }
    function Friend({ f, s }) {
      const { room } = s,
        inside = room?.who.some(p => p.code === f.code),
        host = room?.host === s.code,
        what = !f.yes
          ? 'friendWaits'
          : inside
            ? 'friendInside'
            : !f.here
              ? 'friendGone'
              : f.busy
                ? `friendIs_${f.busy}`
                : 'friendThere';
      return h(
        'div',
        { className: `pxm-friend${f.here ? '' : ' pxm-off'}` },
        face(f.here ? f.me : null),
        h('span', null, h(Name, { f }), h('small', null, t(what))),
        inside
          ? host && button('friendSend', () => ask('send', f.code))
          : f.here &&
              f.busy !== 'focus' &&
              button(s.door === f.code ? 'friendKnocks' : 'friendVisit', () => ask('visit', f.code), {
                className: 'pxm-go',
                disabled: !!s.door,
              }),
        h(X, { name: f.name, onClick: () => ask('drop', f.code) }),
      );
    }
    function Add({ s }) {
      const [code, setCode] = React.useState(''),
        [name, setName] = React.useState(''),
        right = codeIn(code),
        own = right === s.code,
        there = s.list.some(f => f.code === right);
      return h(
        'form',
        {
          className: 'pxm-add pxm-invite',
          onSubmit: e => {
            e.preventDefault();
            if (!right || own || there) return;
            ask('add', { code: right, name });
            setCode('');
            setName('');
          },
        },
        h('input', {
          type: 'text',
          value: code,
          maxLength: 20,
          spellCheck: false,
          autoComplete: 'off',
          placeholder: t('friendCode'),
          'aria-label': t('friendCode'),
          'aria-invalid': code.length > 13 && !right,
          onChange: e => setCode(e.target.value),
        }),
        h('input', {
          type: 'text',
          value: name,
          maxLength: 24,
          placeholder: t('friendName'),
          'aria-label': t('friendName'),
          onChange: e => setName(e.target.value),
        }),
        h('button', { type: 'submit', className: 'pxm-go', disabled: !right || own || there }, t('friendAdd')),
        (own || there) && h('small', null, t(own ? 'friendOwn' : 'friendTwo')),
      );
    }
    function Together({ s }) {
      const n = time()?.focus.minutes || 25,
        does = what => () => friends.act(what) && acted();
      return h(
        'section',
        null,
        h('h3', null, t('friendRoom', { n: s.room.who.length })),
        h(
          'div',
          { className: 'pxm-row' },
          button('friendWave', does('wave')),
          button('friendDance', does('dance')),
          button('friendLeave', () => ask('leave')),
        ),
        h(
          'div',
          { className: 'pxm-field' },
          h('span', null, t('friendFocus'), h('small', null, t('friendFocusHelp', { n }))),
          button('focusStart', () => (friends.work(n), acted()), { disabled: !!time()?.run }),
        ),
        h('p', null, t('friendRoomHelp')),
      );
    }
    function Goes({ s }) {
      const st = useStore(),
        who = friends.mine()?.id;
      return (
        st.settings.pets.length > 1 &&
        h(
          'section',
          null,
          h('h3', null, t('friendGoes')),
          h(
            'div',
            { className: 'pxm-who', role: 'group', 'aria-label': t('friendGoes') },
            st.settings.pets.map(st.pack, st).map(p =>
              h(
                'button',
                {
                  key: p.id,
                  type: 'button',
                  disabled: !!s.room,
                  title: st.nameOf(p.id),
                  'aria-label': st.nameOf(p.id),
                  'aria-pressed': who === p.id,
                  onClick: () => ask('pack', p.id),
                },
                h(Portrait, { pack: p, colour: st.save.pets[p.id]?.colour, size: 38, pad: 4, k: 0.75 }),
              ),
            ),
          ),
          h('p', null, t('friendGoesHelp')),
        )
      );
    }
    /* cards by airmail need no server, so this is here whether you meet friends or not */
    function Mail() {
      const [is, set] = React.useState(''),
        [name, setName] = React.useState(own().called),
        take = how => async () => set((await mail(how)) || '');
      return h(
        'section',
        null,
        h('h3', null, t('mail')),
        h('p', null, t('mailAbout')),
        h(
          'div',
          { className: 'pxm-row' },
          button('mailPaste', take('paste'), { className: 'pxm-go' }),
          button('mailOpen', take('open')),
        ),
        is && is !== 'here' && h('p', { role: 'status' }, t(`mail_${is}`)),
        h('p', null, t('mailHow')),
        h(
          'label',
          { className: 'pxm-field pxm-from' },
          h('span', null, t('mailFrom'), h('small', null, t('mailFromHelp'))),
          h('input', {
            type: 'text',
            value: name,
            maxLength: 12,
            placeholder: t('mailFromNone'),
            onChange: e => setName(e.target.value),
            onBlur: () => name.trim() !== own().called && desktop.say('own', { called: name.trim() }),
            onKeyDown: e => e.key === 'Enter' && e.currentTarget.blur(),
          }),
        ),
      );
    }
    return function Friends() {
      useStore();
      const s = friends.state,
        [sure, setSure] = React.useState(false);
      if (!s) return null;
      const on = h(Switch, { label: t('friendsOn'), help: t('friendsOnHelp'), on: s.on, set: x => ask('on', x) });
      if (!s.on)
        return h(
          React.Fragment,
          null,
          h('section', null, h('h3', null, t('friends')), h('p', null, t('friendsAbout')), on),
          h(Mail),
        );
      return h(
        React.Fragment,
        null,
        s.room && h(Together, { s }),
        h(
          'section',
          null,
          h('h3', null, t('friends')),
          s.asks.map(x => h(Asks, { key: x.code, x })),
          [...s.list].sort((a, b) => b.here - a.here || a.name.localeCompare(b.name)).map(f => h(Friend, { key: f.code, f, s })),
          h(Add, { s }),
          h('p', null, t('friendsHelp')),
        ),
        h('section', null, h('h3', null, t('friendMine')), h(Code, s)),
        h(Goes, { s }),
        h(Mail),
        h(
          'section',
          null,
          on,
          h(
            'div',
            { className: 'pxm-field' },
            h('span', null, t('friendFresh'), h('small', null, t('friendFreshHelp'))),
            sure
              ? h(
                  'span',
                  { className: 'pxm-keys' },
                  button('friendFreshYes', () => (setSure(false), ask('fresh')), { className: 'pxm-go' }),
                  button('friendNope', () => setSure(false)),
                )
              : button('friendFreshDo', () => setSure(true)),
          ),
        ),
      );
    };
  };
