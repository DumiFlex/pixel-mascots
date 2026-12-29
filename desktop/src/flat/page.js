/* What the book of moments asks of a page besides elements and a canvas, for the pages of the places that have none
   (claude/src/page.js, opencode/src/page.js) */
import { png } from './png.js';

/* A picture that is loaded. In there a canvas is its own address, so there is nothing to load */
export class Picture {
  set src(from) {
    Promise.resolve().then(() => {
      if (!from?.width) return this.onerror?.(new Error('no picture'));
      this.from = from;
      return this.onload?.();
    });
  }
  get width() {
    return this.from.width;
  }
  get height() {
    return this.from.height;
  }
  get px() {
    return this.from.px;
  }
}
/* A sheet that is drawn when somebody looks at it, and then forgotten again: there may be hundreds of them */
export const later = draw => {
  let size = null;
  const sheet = () => {
    const c = draw();
    size ||= { width: c.width, height: c.height, dark: c.dark };
    return c;
  };
  return {
    get width() {
      return size?.width ?? sheet().width;
    },
    get height() {
      return size?.height ?? sheet().height;
    },
    get dark() {
      return size ? size.dark : sheet().dark;
    },
    get px() {
      return sheet().px;
    },
    toDataURL() {
      return this;
    },
  };
};
/* what a Blob is asked for here. A mod of Claude has none */
export const blobOf = async c => {
  const b = await png(c);
  return { type: 'image/png', arrayBuffer: async () => b.buffer };
};
/* what is on it, as a word */
export const mark = ({ width, height, px }) => {
  let a = 0x811c9dc5,
    b = 5381;
  for (let i = 0; i < px.length; i++) {
    a = Math.imul(a ^ px[i], 16777619);
    b = (Math.imul(b, 33) + px[i]) | 0;
  }
  return `${width}x${height} ${a} ${b}`;
};
/* read(text): the numbers behind translate(), scale() and so on, times(a, b): one after the other */
export const matrices = (read, times) =>
  class Matrix {
    constructor(m = '') {
      const l = typeof m === 'string' ? read(m.replace(/^none$/, '')) : m;
      ['a', 'b', 'c', 'd', 'e', 'f'].forEach((k, i) => (this[k] = l[i]));
    }
    multiply(o) {
      const l = q => [q.a, q.b, q.c, q.d, q.e, q.f];
      return new Matrix(times(l(this), l(o)));
    }
  };
const COLOUR = /^(#[0-9a-f]{3,8}|rgba?\([^)]*\))$/i;
/* how an element looks, as far as moments.js asks for it. Lights, gradients and frames are not drawn in there, so they are in no
   picture either */
export const looksOf = e => {
  const s = e?.style || {},
    ground = [s.backgroundColor, s.background].find(c => COLOUR.test(c || '')) || 'transparent';
  if (!e?.opacity) return { backgroundColor: ground, cursor: 'auto' };
  return {
    width: `${e.offsetWidth}px`,
    height: `${e.offsetHeight}px`,
    opacity: String(e.opacity()),
    transform: `matrix(${e.matrix().join()})`, // with the point it turns about in it already
    transformOrigin: '0 0',
    backgroundColor: ground,
    backgroundImage: 'none',
    color: COLOUR.test(s.color || '') ? s.color : '#ffffff',
    fontSize: /px$/.test(s.fontSize || '') ? s.fontSize : '14px',
    clipPath: 'none', // a piece cut out of a light is not cut in there
    borderTopLeftRadius: '0px',
    borderTopWidth: '0px',
    boxShadow: 'none',
    overflow: s.overflow || 'visible',
    cursor: 'auto',
  };
};
