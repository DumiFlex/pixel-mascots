/* What can be chosen in the try-out, made usable whatever was kept. */
export const MOST = 4,
  SIZES = ['small', 'medium', 'large'],
  SCENES = ['meadow', 'pond', 'beach', 'woods', 'harbour', 'dunes', 'cabin', 'city'];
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
    solid: o?.solid !== false,
    bubbles: o?.bubbles !== false,
  };
}
