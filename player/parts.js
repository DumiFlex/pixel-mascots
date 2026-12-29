/* The player for the website, without the mascots. They are files beside this one, dist/parts/<id>.mjs, and come when a page
   asks: most pages are about one of them, and all twelve are twice as big as the player. Where everybody is needed from the
   start, dist/parts/all.mjs has the same names as dist/pixel-mascots.mjs. */
import { ids } from 'mascot-ids';
import { achievementsFor } from './book.js';
import { badge } from './icons.js';
import { staged } from './staged.js';
import css from './style.css';
export * from './index.js';
export { css, ids };

const coming = new Map();
/* The pack of one mascot. Asked for twice, it is the same one; when it couldn't be fetched, the next one to ask tries again */
export function packOf(id) {
  if (!ids.includes(id)) return Promise.reject(new Error(`Nobody is called ${id}`));
  let p = coming.get(id);
  if (!p) {
    p = import(new URL(`./${id}.mjs`, import.meta.url).href).then(({ default: pack }) => {
      pack.colours ||= [];
      pack.achievements = achievementsFor(pack);
      pack.badge = (a, got) => badge(id, a, got);
      return staged(pack);
    });
    p.catch(() => coming.delete(id));
    coming.set(id, p);
  }
  return p;
}
export const everybody = () => Promise.all(ids.map(packOf));
