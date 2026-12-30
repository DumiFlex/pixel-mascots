/* The book stands behind the panel and looks out over its upper edge, on every tab. Point at it, and it comes up; a click opens it.
   A number says how many pictures wait for your answer */
import { book } from './pictures/little.js';

const K = 2; // how large a pixel of it is

export function createPeek({ root, album, open, t }) {
  let el = null,
    seen = null;
  const make = () => {
    el = document.createElement('button');
    el.type = 'button';
    el.className = 'pxm-peek';
    const c = book(),
      word = document.createElement('span'),
      n = document.createElement('i');
    Object.assign(c.style, { width: `${c.width * K}px`, height: `${c.height * K}px` });
    word.textContent = t('book_open');
    el.append(word, c, n);
    el.onclick = () => open(c.getBoundingClientRect());
    root.append(el);
  };
  const say = () => {
    const n = album.news,
      word = n ? t(n > 1 ? 'book_new_n' : 'book_new_1', { n }) : '';
    el.lastChild.textContent = n > 9 ? '9+' : n || '';
    el.setAttribute('aria-label', [t('book_open'), word].filter(Boolean).join('. '));
    el.title = word;
  };
  const place = () => {
    if (!el || !seen) return;
    el.style.bottom = `${root.offsetHeight - seen.offsetTop}px`;
    el.style.right = `${root.offsetWidth - seen.offsetLeft - seen.offsetWidth + 28}px`;
  };
  const size = new ResizeObserver(place);
  return {
    /* panel: the element, or nothing when it is shut */
    behind(panel) {
      if (panel === seen) return;
      size.disconnect();
      seen = panel;
      el?.remove();
      el = null;
      if (!panel) return;
      make();
      say();
      size.observe(panel);
      place();
    },
    say: () => el && say(),
    place,
  };
}
