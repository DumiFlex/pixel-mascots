/* The page About: a letter from everybody, with the ways to leave a tip as its stamps, whose they are, which version runs,
   and where to read more. */
import { LINKS, TIPS, dressed, signed } from './tips.js';

export function createAbout(kit) {
  const { React, h, t, useStore, Portrait, Stamp, Field, newer, Notes, Update } = kit;
  const away = { target: '_blank', rel: 'noreferrer' };

  const Letter = ({ packs, s }) =>
    h(
      'section',
      { className: 'pxm-letter' },
      h('h3', null, t('letterTo')),
      h('p', null, t('letter')),
      h(
        'ul',
        { 'aria-label': t('letterFrom') },
        packs.map(p =>
          h(
            'li',
            { key: p.id },
            h(Portrait, { pack: p, wear: dressed(p, s.tipped), colour: p.colours[0]?.id, pad: 8, k: 1 }),
            h('b', null, p.name),
          ),
        ),
      ),
      h(
        'div',
        { className: 'pxm-stamps', role: 'group', 'aria-label': t('sTips') },
        TIPS.map(x =>
          h(
            'a',
            { key: x.id, href: x.url, title: x.name, 'aria-label': `${t('sTips')}: ${x.name}`, ...away },
            h(Stamp, { id: x.id, k: 3 }),
            x.short,
          ),
        ),
      ),
      h(
        'div',
        { className: 'pxm-tipped', 'aria-live': 'polite' },
        h('p', null, t(s.tipped ? 'tipThanks' : 'tipAsk')),
        !s.tipped && h('button', { type: 'button', onClick: () => s.thank() }, t('tipped')),
      ),
    );

  /* the letter by itself, for a host where it has a place of its own */
  kit.Letter = function OwnLetter() {
    const s = useStore();
    return h('div', { className: 'pxm-about' }, h(Letter, { packs: signed(s.packs), s }));
  };
  return function About() {
    const s = useStore(),
      based = s.packs.filter(p => p.basedOn || p.inspiredBy);
    return h(
      'div',
      { className: 'pxm-about' },
      kit.tips !== false && h(Letter, { packs: signed(s.packs), s }),
      s.version &&
        h(
          Field,
          {
            label: t('version', { v: s.version }),
            help: s.newer ? h(React.Fragment, null, newer(s.newer), ' ', h(Notes, { x: s.newer })) : s.newest && t('newest'),
          },
          s.newer && h(Update, { x: s.newer }),
        ),
      h(
        'section',
        { className: 'pxm-credits' },
        h('h3', null, t('sCredits')),
        based.map(p =>
          h(
            'p',
            { key: p.id },
            [
              p.basedOn && t('basedOn', { name: p.name, ...p.basedOn }),
              p.inspiredBy && t('inspiredBy', { name: p.name, what: p.inspiredBy }),
            ]
              .filter(Boolean)
              .join(' '),
          ),
        ),
        h('p', null, t('credits')),
      ),
      h(
        'nav',
        { className: 'pxm-links', 'aria-label': t('about') },
        LINKS.map(([k, href]) => h('a', { key: k, href, ...away }, t(k))),
      ),
    );
  };
}
