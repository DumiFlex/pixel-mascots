/* The app's own part of the settings: programs, screens and what they notice */
import { TONGUES } from '../main/tongue.js';
import { TOOLS } from './news.js';
import { streamSettings } from './stream-settings.js';

/* what was pressed, as main/files.js wants it, or '' while it isn't one yet: Ctrl or Alt, and a letter, a number or F1 to F12 */
export function shortcutOf(e) {
  const key = /^Key([A-Z])$/.exec(e.code)?.[1] || /^Digit(\d)$/.exec(e.code)?.[1] || /^F([1-9]|1[0-2])$/.exec(e.code)?.[0];
  if (!key || !(e.ctrlKey || e.altKey) || e.metaKey) return '';
  return [e.ctrlKey && 'Ctrl', e.altKey && 'Alt', e.shiftKey && 'Shift', key].filter(Boolean).join('+');
}
/* as the keys are called there */
const keysOf = (x, mac) => (mac ? x.replace('Ctrl', 'Control').replace('Alt', 'Option') : x).replaceAll('+', ' + ');
export const extra =
  ({ own, life, desktop, acted, pages, openBook, snap, menu }) =>
  kit => {
    const { React, h, t, useStore, Field, Switch, Answer, Keeping, Portrait, Rare, Fold } = kit,
      { Row: Stream, Menu } = streamSettings(kit, { own, desktop, menu });
    menu.View = Menu;
    function Programs({ off }) {
      const [l, set] = React.useState([]),
        asked = React.useRef(0);
      /* Everybody keeps the row they have, or it would slip away under the pointer. New programs come at the end */
      const ask = () => {
        const n = ++asked.current;
        desktop.programs().then(x => {
          if (n !== asked.current) return; // you have pressed a switch since
          set(old => {
            const rest = new Map([...x].sort((a, b) => b.open - a.open).map(p => [p.id, p])),
              kept = old.filter(p => rest.has(p.id)).map(p => rest.get(p.id));
            for (const p of kept) rest.delete(p.id);
            return [...kept, ...rest.values()];
          });
        });
      };
      React.useEffect(() => {
        const again = setInterval(ask, 3000);
        ask();
        return () => {
          asked.current = -1;
          clearInterval(again);
        };
      }, []);
      const pick = (id, change) => {
        desktop.say('own', { app: id, ...change });
        asked.current++;
        set(l.map(x => (x.id === id ? { ...x, ...change } : x)));
      };
      const { over, mac, linux } = own().can,
        flip = (p, label, checked, change) =>
          h('input', {
            type: 'checkbox',
            role: 'switch',
            className: 'pxm-switch',
            'aria-label': t(label, { name: p.name }),
            title: t(label, { name: p.name }),
            disabled: off,
            checked,
            onChange: e => pick(p.id, change(e.target.checked)),
          });
      return h(
        Field,
        {
          label: t('sApps'),
          help: [t('appsHelp'), over && t('overHelp'), over && !mac && !linux && t('overNot')].filter(Boolean).join(' '),
          tall: true,
        },
        h(
          'div',
          { className: 'pxm-programs' },
          over &&
            h('div', { className: 'pxm-heads', 'aria-hidden': true }, h('b', null, t('appEdges')), h('b', null, t('appFull'))),
          l.map(p =>
            h(
              'div',
              { key: p.id, className: p.open ? '' : 'pxm-closed' },
              p.icon ? h('img', { src: p.icon, alt: '' }) : h('i', null, p.name[0]),
              h('span', { title: p.id }, p.name),
              h(
                'span',
                { className: 'pxm-flips' },
                flip(p, 'appOf', !p.off, on => ({ off: !on })),
                over && flip(p, 'overOf', !!p.over, on => ({ over: on })),
              ),
            ),
          ),
        ),
      );
    }
    /* what they can do with your windows */
    function ShowMe({ off }) {
      const [no, set] = React.useState(false);
      return h(
        Fold,
        { id: 'showMe', glyph: 'windows', title: t('showMe'), sub: t('showMeSub') },
        h(
          'div',
          { className: 'pxm-row' },
          [
            ...(own().can.windows ? ['catch', 'hide'] : []),
            'listen',
            ...(life()?.goose && own().can.pointer ? ['pointer'] : []),
          ].map(x =>
            h(
              'button',
              { key: x, type: 'button', disabled: off, onClick: () => (set(!life().play(x)), acted()) },
              t(`play_${x}`),
            ),
          ),
        ),
        h('p', null, no ? t('cannot') : own().can.windows && t('showMeHelp')),
      );
    }
    /* the pictures you keep of them */
    function Kept({ off }) {
      const [no, set] = React.useState(false);
      return h(
        Fold,
        { id: 'book', glyph: 'book', title: t('book'), sub: t('keepNow') },
        h(
          'div',
          { className: 'pxm-row' },
          h('button', { type: 'button', disabled: off, onClick: () => set(!snap()) }, t('keepNow')),
        ),
        h('p', null, t(no ? 'keepNobody' : 'keepNowHelp')),
      );
    }
    /* A shortcut is taken down while the button waits for it, and only then does the page look at what you press */
    function Shortcut({ which }) {
      const [asks, set] = React.useState(false),
        now = own().keys[which],
        put = x => desktop.say('own', { keys: { ...own().keys, [which]: x } }),
        press = e => {
          if (!asks) return;
          if (e.key === 'Tab') return set(false);
          e.preventDefault();
          e.stopPropagation();
          if (e.key === 'Escape') return set(false);
          const x = shortcutOf(e);
          if (!x) return;
          put(x);
          set(false);
        };
      return h(
        Field,
        {
          label: t(`keys_${which}`),
          help: t(`keys_${which}Help`),
          note: asks ? t('keysAsk') : own().taken?.includes(which) ? t('keysTaken') : undefined,
        },
        h(
          'span',
          { className: 'pxm-keys' },
          h(
            'button',
            { type: 'button', 'aria-pressed': asks, onClick: () => set(!asks), onKeyDown: press, onBlur: () => set(false) },
            asks ? t('keysPress') : now ? keysOf(now, own().can.mac) : t('keysNone'),
          ),
          now && h('button', { type: 'button', onClick: () => put('') }, t('keysOff')),
        ),
      );
    }
    function Backup() {
      const [word, set] = React.useState(''),
        ask = (what, name) => async () => {
          const x = await desktop[what](name);
          set(x === false ? t(`${what}Not`) : typeof x === 'string' ? t('savedAs', { file: x }) : '');
        };
      return h(
        Field,
        { label: t('backup'), help: t('backupHelp'), note: word || undefined, tall: true },
        h(
          'span',
          { className: 'pxm-keys' },
          h('button', { type: 'button', onClick: ask('backup') }, t('backupDo')),
          h('button', { type: 'button', onClick: ask('restore') }, t('restoreDo')),
        ),
      );
    }
    /* once a week by itself, and the way back to one of those */
    function Weekly({ off }) {
      const [word, set] = React.useState(''),
        l = own().backups;
      const back = name => async () => set((await desktop.restore(name)) === false ? t('weeklyNot') : '');
      return h(
        React.Fragment,
        null,
        tick(off, 'weekly', 'weeklyHelp'),
        l.length > 0 &&
          h(
            Field,
            { label: t('weeklyBack'), note: word || undefined, tall: true },
            h(
              'span',
              { className: 'pxm-keys' },
              l.map(x =>
                h('button', { key: x, type: 'button', disabled: off, onClick: back(x) }, x.split('-').reverse().join('/')),
              ),
            ),
          ),
      );
    }
    const tick = (off, k, help) =>
      h(Switch, { key: k, label: t(k), help: help && t(help), off, on: own()[k], set: x => desktop.say('own', { [k]: x }) });
    function Screens({ off }) {
      const o = own();
      return (
        o.monitors.length > 1 &&
        h(
          Field,
          { label: t('screens'), help: t('screensHelp'), tall: true },
          h(
            'div',
            null,
            o.monitors.map(m => {
              const on = !o.closed.includes(m.id),
                last = on && o.monitors.filter(x => !o.closed.includes(x.id)).length === 1;
              return h(Switch, {
                key: m.id,
                label: t('screenN', m),
                note: last ? t('screenLast') : undefined,
                off: off || last,
                on,
                set: x => desktop.say('own', { closed: x ? o.closed.filter(y => y !== m.id) : [...o.closed, m.id] }),
              });
            }),
          ),
        )
      );
    }
    const Where = p => h(React.Fragment, null, h(Screens, p), own().can.windows && h(Rare, null, h(Programs, p)));
    /* The coding tools on this computer. Before a line is written you see which, and where */
    function Tool({ x, off, done }) {
      const s = useStore(),
        [asks, set] = React.useState(false),
        [failed, fail] = React.useState(false),
        plan = React.useRef(null),
        { name, by } = TOOLS[x.id],
        who = own().tools[x.id] || by;
      const link = on => {
        set(false);
        desktop.link(x.id, on).then(ok => {
          fail(!ok);
          done();
        });
      };
      /* it opens below the switch, which may be the last you see of the page */
      React.useEffect(() => {
        if (asks) plan.current?.scrollIntoView({ block: 'nearest' });
      }, [asks]);
      return h(
        'div',
        { className: 'pxm-tool' },
        h(Switch, {
          label: name,
          note: t(asks ? 'toolLook' : failed ? 'toolNot' : x.on ? (x.heard ? 'toolOn' : `toolWait_${x.id}`) : 'toolOff'),
          off,
          on: x.on || asks,
          set: on => (on ? (fail(false), set(true)) : asks ? set(false) : link(false)),
        }),
        asks &&
          h(
            'div',
            { className: 'pxm-plan', ref: plan },
            h('p', null, t(x.id === 'opencode' ? 'toolPlanFile' : 'toolPlan', { name })),
            h('code', null, x.file),
            h('details', null, h('summary', null, t('toolLines')), h('pre', { tabIndex: 0 }, x.lines)),
            h(
              'span',
              { className: 'pxm-keys' },
              h('button', { type: 'button', className: 'pxm-go', onClick: () => link(true) }, t('toolYes')),
              h('button', { type: 'button', onClick: () => set(false) }, t('toolNo')),
            ),
          ),
        x.on &&
          h(
            'div',
            { className: 'pxm-who', role: 'group', 'aria-label': t('toolWho', { name }) },
            s.packs
              .filter(p => s.met.includes(p.id) || p.id === who)
              .map(p =>
                h(
                  'button',
                  {
                    key: p.id,
                    type: 'button',
                    disabled: off,
                    title: s.save.pets[p.id]?.name || p.name,
                    'aria-label': s.save.pets[p.id]?.name || p.name,
                    'aria-pressed': who === p.id,
                    onClick: () => desktop.say('own', { tools: { ...own().tools, [x.id]: p.id } }),
                  },
                  h(Portrait, { pack: p, colour: s.save.pets[p.id]?.colour, size: 38, pad: 4, k: 0.75 }),
                ),
              ),
          ),
      );
    }
    function Tools({ off }) {
      const [l, set] = React.useState(null),
        ask = () => desktop.links().then(set);
      React.useEffect(() => {
        const again = setInterval(ask, 2000);
        ask();
        return () => clearInterval(again);
      }, []);
      const here = l?.filter(x => x.here || x.on);
      return h(
        Field,
        { label: t('tools'), help: t('toolsHelp'), note: here && !here.length ? t('toolsNone') : undefined, tall: true },
        h(
          'div',
          { className: 'pxm-tools' },
          here?.map(x => h(Tool, { key: x.id, x, off, done: ask })),
        ),
      );
    }
    /* what they do by themselves */
    const Does = ({ off }) =>
      h(
        React.Fragment,
        null,
        tick(off, 'photos', 'photosHelp'),
        h(Keeping, { off: off || !own().photos, now: own().keeping, set: x => desktop.say('own', { keeping: x }) }),
        h(
          Rare,
          null,
          own().can.windows && tick(off, 'windows', 'windowsHelp'),
          tick(off, 'music', 'musicHelp'),
          life()?.goose && own().can.pointer && tick(off, 'pointer', 'pointerHelp'),
          tick(off, 'night'),
          life()?.battery && tick(off, 'power'),
          h(Tools, { off }),
        ),
      );
    /* what is about the app and not about them */
    const Desk = ({ off }) =>
      h(
        React.Fragment,
        null,
        h(Answer, {
          label: t('language'),
          help: t('languageHelp'),
          off,
          now: own().language,
          list: [['', t('languageSystem', { name: TONGUES[own().systemTongue] })], ...Object.entries(TONGUES)],
          set: x => desktop.say('own', { language: x }),
        }),
        own().startup !== null && tick(off, 'startup'),
        (own().still || own().move) && tick(off, 'move', 'moveHelp'),
        tick(off, 'frame', 'frameHelp'),
        h(Backup),
        h(Weekly, { off }),
        h(
          Rare,
          null,
          h(Stream, { off }),
          own().can.private && tick(off, 'private', 'privateHelp'),
          own().can.keys && h(Shortcut, { which: 'away' }),
          own().can.keys && h(Shortcut, { which: 'keep' }),
        ),
      );
    return {
      extra: { care: p => h(React.Fragment, null, h(Kept, p), h(ShowMe, p)), where: Where, does: Does, app: Desk },
      acted,
      pages: Object.entries(pages).map(([id, page]) => ({ id, View: page(kit) })),
      alone: true,
      more: { app: true },
      shakes: own().can.shake,
      types: own().can.types,
    };
  };
