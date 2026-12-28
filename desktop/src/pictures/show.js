import { develop } from './grid.js';
/* one picture of it as a canvas. laid: what formats.js gave   k: how large a pixel of the grid is   to: draw on this again
   ms: how far it is, when it moves */
export const show = (laid, cut, k, to, ms) => {
  if (ms !== undefined && laid.at) laid.print.hole.under = laid.at(ms);
  return develop(laid.print, k, cut, laid.dx, laid.dy, to);
};
