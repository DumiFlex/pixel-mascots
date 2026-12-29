/* The book of moments in a page: the same book, camera and bird as in the desktop app (desktop/src). Here are only the things
   that a page does in its own way: the host keeps the pictures (plugin/book.js), and what goes out is a download or a copy.

   createBook({ React, store, url, t }) gives { extra, Places, start }: rows for the panel, the layers to put on the page, and what
   begins it. When the host can't keep pictures there is no book, and nothing says so */
import { createAlbum } from '../../desktop/src/album.js';
import { createAsked } from '../../desktop/src/asked.js';
import { createDiary } from '../../desktop/src/diary.js';
import { Moments } from '../../desktop/src/moments.js';
import { createPeek } from '../../desktop/src/peek.js';
import { Photographer } from '../../desktop/src/photographer.js';

const EDGE = 8; // px the book stays away from the edge of the window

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
  const typeOf = bytes => (bytes[0] === 0x47 ? 'image/gif' : 'image/png');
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
}

export function createBook({ React, store, url, t }) {
  const h = React.createElement,
    at = {}; // the layers, once they are on the page
  let album = null,
    here = false; // the host keeps pictures
  const open = (tab, from) => {
    album.show(tab, from);
    store.show(null);
  };
  const desktop = bridge(url),
    moments = new Moments(() => store.world);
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
    const { useStore, Switch } = kit;
    const Shown = ({ off, View }) => {
      useStore();
      return here ? h(View, { off }) : null;
    };
    const Kept = ({ off }) => {
      const [no, set] = React.useState(false),
        n = album.news;
      return h(
        'section',
        null,
        h('h3', null, t('book')),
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
      const { photos, askMe } = store.settings,
        row = (k, on, no) => h(Switch, { label: t(k), help: t(`${k}Help`), off: off || no, on, set: x => store.set({ [k]: x }) });
      return h(React.Fragment, null, row('photos', photos), row('askMe', askMe, !photos));
    };
    return { extra: { care: p => h(Shown, { ...p, View: Kept }), does: p => h(Shown, { ...p, View: Does }) } };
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
        asks: () => store.settings.askMe,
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
    if (localStorage.getItem('dsh-pixel-mascots.debug')) Object.assign(store, { book: { album, moments, photographer, asked } });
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
