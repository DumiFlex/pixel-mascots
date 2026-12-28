import { develop } from './grid.js';
/* one picture of it as a canvas. laid: what formats.js gave   k: how large a pixel of the grid is   to: draw on this again */
export const show = (laid, cut, k, to) => develop(laid.print, k, cut, laid.dx, laid.dy, to);
