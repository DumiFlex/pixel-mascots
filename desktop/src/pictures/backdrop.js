/* What is behind the mascots in a picture: one of the backgrounds of the panel, as high and as wide as the picture needs it */
import { backgrounds } from '../../../player/index.js';
import { make } from './grid.js';

export const SEASONS = ['winter', 'spring', 'summer', 'autumn'];
export const seasonAt = d => SEASONS[Math.floor(((d.getMonth() + 1) % 12) / 3)];
const darkAt = d => d.getHours() < 6 || d.getHours() > 20;

/* the meadow looks like the day it was */
export const lookAt = (scene, d) => ({ scene, season: seasonAt(d), dark: darkAt(d) });
/* w, h: its size   feet: the row they stand on   ms: how much time went by, for what moves in it */
export function backdrop({ w, h, feet, ms = 0, scene, season, dark }) {
  const p = backgrounds.cut(scene, w, h, { feet, season, dark, f: Math.floor((ms / 1000) * backgrounds.SPEED) }),
    [c, x] = make(w, h);
  x.putImageData(new ImageData(p.data, w, h), 0, 0);
  return c;
}
