/* What lies where the X is on the other maps, open. Each gives [canvas, where its middle is, where it stands] */
import * as found from '../../../player/treasure-art.js';
import { box, make } from './grid.js';

const picture = name => () => {
  const { w, h, px, low } = found[name](),
    [c, x] = make(w, h);
  px.forEach((k, i) => k && box(x, k, i % w, Math.floor(i / w)));
  return [c, w / 2, h - low];
};
export const thawed = picture('thawed'),
  coffin = picture('coffin'),
  clam = picture('clam'),
  aloft = picture('aloft');
