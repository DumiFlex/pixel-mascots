/* What can be chosen in the try-out, made usable whatever was kept. */
export const MOST = 4,
  SIZES = ['small', 'medium', 'large'],
  SCENES = ['meadow', 'pond', 'beach', 'woods', 'harbour', 'dunes', 'cabin', 'city'];
/* how much of the screen is ground in the wallpaper, so they don't stand behind the icons */
export const GROUNDS = { Low: 0, Middle: 0.17, High: 0.33 };
export function choice(text) {
  let o = null;
  try {
    o = JSON.parse(text);
  } catch {
    /* nothing kept yet */
  }
  const who = Array.isArray(o?.who) ? o.who.filter(x => typeof x === 'string').slice(0, MOST) : [];
  return {
    who: who.length ? who : ['rollo', 'gus', 'bruno'],
    size: SIZES.includes(o?.size) ? o.size : 'medium',
    scene: SCENES.includes(o?.scene) ? o.scene : 'meadow',
    ground: Object.hasOwn(GROUNDS, o?.ground) ? o.ground : 'Middle',
    solid: o?.solid !== false,
    bubbles: o?.bubbles !== false,
  };
}
