/* The book of moments in a page: the same book, camera and bird as in the desktop app (desktop/src). Here are only the things
   that a page does in its own way: the host keeps the pictures (plugin/book.js), and what goes out is a download or a copy.

   createBook({ React, store, desktop, t }) gives { extra, Places, start }: rows for the panel, the layers to put on the page, and what
   begins it. When the host can't keep pictures there is no book, and nothing says so */
import { createAlbum } from '../../desktop/src/album.js';
import { createAsked } from '../../desktop/src/asked.js';
import { createDiary } from '../../desktop/src/diary.js';
import { Moments } from '../../desktop/src/moments.js';
import { createPeek } from '../../desktop/src/peek.js';
import { Photographer } from '../../desktop/src/photographer.js';

const EDGE = 8; // px the book stays away from the edge of the window

/* how a picture gets out of a page */
const typeOf = bytes => (bytes[0] === 0x47 ? 'image/gif' : 'image/png');
export const ways = {
  /* browsers take only still pictures into the clipboard */
  async copy(bytes) {
    const type = typeOf(bytes);
    if (type !== 'image/png') return false;
    try {
      await navigator.clipboard.write([new ClipboardItem({ [type]: new Blob([bytes], { type }) })]);
      return true;
    } catch {
      return false;
    }
  },
  async save(bytes, called) {
    const a = document.createElement('a'),
      type = typeOf(bytes),
      end = type.slice(6);
    a.download = called.endsWith(`.${end}`) ? called : `${called}.${end}`;
    a.href = URL.createObjectURL(new Blob([bytes], { type }));
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    return a.download;
  },
};
/* what the desktop app's own window does for the book there */
export function bridge(url) {
  const call = async (path = '', send) => {
    const r = await fetch(new URL(url + path, document.baseURI), {
      headers: { 'x-pixel-mascots': '1' },
      signal: AbortSignal.timeout(60000),
      ...(send && { method: 'POST', body: JSON.stringify(send) }),
    });
    if (!r.ok) throw new Error(`the book: ${r.status}`);
    return r.json();
  };
  let last = Promise.resolve(); // one after the other, so the last word counts
  const send = (...x) => {
    const now = last.then(() => call('', x));
    last = now.catch(e => console.error(e));
    return now;
  };
  return {
    async book() {
      await last;
      return call();
    },
    film: id => call(`/${id}`),
    store: m =>
      send('add', m).then(
        r => r.ok,
        () => false,
      ),
    say: (_, what, ...x) => void send(what, ...x).catch(() => {}),
    ...ways,
  };
}
export function createBook({ React, store, desktop, t }) {
  const h = React.createElement,
    at = {}; // the layers, once they are on the page
  let album = null,
    here = false; // the host keeps pictures
  const open = (tab, from) => {
    album.show(tab, from);
    store.show(null);
  };
  const moments = new Moments(() => store.world);
  let peek = null;
  album = createAlbum({
    React,
    store,
    moments,
    t,
    shares: false,
    stills: true, // no browser takes a moving picture into the clipboard
    /* the first answer says whether there is a book at all */
    desktop: {
      ...desktop,
      book: () =>
        desktop.book().then(
          b => {
            if (!here) {
              here = true;
              setTimeout(() => store.tell());
            }
            return b;
          },
          () => null,
        ),
    },
    changed: () => {
      peek?.say();
      store.tell();
    },
    room: () => ({ w: (at.book?.offsetWidth || innerWidth) - EDGE * 2, h: (at.book?.offsetHeight || innerHeight) - EDGE * 2 }),
  });

  const Layer = ({ name, children }) =>
    h(
      'div',
      {
        ref: e => {
          at[name] = e;
        },
        className: `pxm-over-page pxm-over-${name}`,
        /* a key that turns a page or closes the book is not for the host too */
        onKeyDown: e => e.stopPropagation(),
      },
      children,
    );
  /* who asks, what looks out from behind the panel, and the open book: the panel goes between the last two */
  const Places = {
    shot: () => h(Layer, { name: 'shot' }),
    peek: () => h(Layer, { name: 'peek' }),
    book: () => h(Layer, { name: 'book' }, h(album.View)),
  };

  const extra = kit => {
    const { useStore, Switch, Keeping, Fold } = kit;
    const Shown = ({ off, View }) => {
      useStore();
      return here ? h(View, { off }) : null;
    };
    const Kept = ({ off }) => {
      const [no, set] = React.useState(false),
        n = album.news;
      return h(
        Fold,
        {
          id: 'book',
          glyph: 'book',
          title: t('book'),
          sub: n > 0 ? t(n > 1 ? 'book_new_n' : 'book_new_1', { n }) : t('keepNow'),
        },
        h(
          'div',
          { className: 'pxm-row' },
          h('button', { type: 'button', onClick: () => open() }, t('book_open'), n > 0 && h('i', { className: 'pxm-fresh' }, n)),
          h(
            'button',
            {
              type: 'button',
              disabled: off,
              onClick: () => {
                const ok = album.keep();
                set(!ok);
                if (ok) store.show(null);
              },
            },
            t('keepNow'),
          ),
        ),
        h('p', null, t(no ? 'keepNobody' : 'keepNowHelp')),
      );
    };
    const Does = ({ off }) => {
      const { photos, keeping } = store.settings;
      return h(
        React.Fragment,
        null,
        h(Switch, { label: t('photos'), help: t('photosHelp'), off, on: photos, set: x => store.set({ photos: x }) }),
        h(Keeping, { off: off || !photos, now: keeping, set: x => store.set({ keeping: x }) }),
      );
    };
    /* where the panel is a page of a sidebar nothing can look out from behind it: there the book is a button over the stage */
    const Hud = () => {
      useStore();
      const n = album.news,
        word = [t('book_open'), n > 0 && t(n > 1 ? 'book_new_n' : 'book_new_1', { n })].filter(Boolean).join('. ');
      return here
        ? h(
            'button',
            { type: 'button', className: 'pxm-key pxm-book-key', 'aria-label': word, title: word, onClick: () => open() },
            h(
              'svg',
              { viewBox: '0 0 13 10', width: 19.5, height: 15, shapeRendering: 'crispEdges', 'aria-hidden': true },
              h('path', {
                fill: 'currentColor',
                fillRule: 'evenodd',
                d: 'M0 0h5v1h1v9H5V9H0zM13 0H8v1H7v9h1V9h5zM1 2h3v1H1zM1 4h3v1H1zM1 6h3v1H1zM9 2h3v1H9zM9 4h3v1H9zM9 6h3v1H9z',
              }),
            ),
            n > 0 && h('i', { className: 'pxm-fresh' }, n > 9 ? '9+' : n),
          )
        : null;
    };
    return { hud: Hud, extra: { care: p => h(Shown, { ...p, View: Kept }), does: p => h(Shown, { ...p, View: Does }) } };
  };

  /* once the mascots are on the page. Gives what ends it */
  function start() {
    const closed = () => !album.open && !store.open;
    peek = createPeek({ root: at.peek, album, open: from => open('', from), t });
    const all = () => {
        const { clientWidth: x1, clientHeight: y1 } = store.world.layer,
          s = { x0: 0, y0: 0, x1, y1 };
        return { ...s, work: s };
      },
      asked = createAsked({
        root: at.shot,
        desk: { screens: () => [all()], screenAt: all },
        store,
        album,
        closed,
        asks: () => store.settings.keeping === 'ask',
        keeps: () => store.settings.keeping === 'keep',
        t,
      }),
      photographer = new Photographer({
        world: () => (here ? store.world : null),
        list: () => moments.list,
        on: () => store.settings.photos,
        hush: () => !closed(),
        known: (id, egg) => !!store.save.pets?.[id]?.secrets?.includes(egg),
        pictured: on => album.pictured(on),
        taken: x => asked.show(x),
        asking: () => asked.busy,
        missed: () => asked.missed,
      });
    moments.start();
    photographer.start();
    /* the panel comes and goes a moment after the store has said so */
    let timer = 0,
      was = null,
      diary = null;
    const look = () => {
      timer = 0;
      /* what the profile brings along is no news of today */
      if (here && store.known) diary ||= createDiary({ store, t, days: () => album.days, write: album.writeDay });
      const panel = here ? document.querySelector('.pxm-panel:not(.pxm-first, .pxm-ask)') : null;
      if (panel && panel !== was) album.refresh().catch(() => {});
      peek.behind((was = panel));
    };
    const away = store.subscribe(() => {
      timer ||= setTimeout(look, 30);
    });
    const fit = () => album.fit();
    addEventListener('resize', fit);
    look();
    store.book = { album, moments, photographer, asked }; // to look inside from the console
    return () => {
      away();
      clearTimeout(timer);
      removeEventListener('resize', fit);
      diary?.stop();
      moments.stop();
      photographer.stop();
      asked.hide();
      peek.behind(null);
      album.close();
    };
  }
  return { extra, Places, start };
}
