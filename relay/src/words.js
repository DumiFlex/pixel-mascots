/* What may go through the relay. Everything comes from a stranger's computer, so only what is known to be fine is handed on,
   and none of it is a text somebody could have written. */
const CODE = /^[0-9A-HJKMNP-TV-Z]{4}(-[0-9A-HJKMNP-TV-Z]{4}){2}$/,
  SECRET = /^[A-Za-z0-9_-]{43}$/, // 32 bytes
  ID = /^[a-z][a-z0-9-]{0,30}$/i;
export const isCode = s => typeof s === 'string' && CODE.test(s),
  isSecret = s => typeof s === 'string' && SECRET.test(s),
  isPiece = s => typeof s === 'string' && s.split(':').length < 3 && s.split(':').every(isId),
  isId = s => typeof s === 'string' && ID.test(s);

/* what one of them can do in front of the others: an emoji, a snack, or one of these */
export const DOES = /^(emoji:[a-z]{1,16}|snack|dance|wave|nap|wake|dress)$/;

const FRIENDS = 60; // on one list
/* which mascot, and what it wears. A name is a text, so it stays at home */
export function clean(m) {
  const o = { pack: isId(m?.pack) ? m.pack : 'bruno' };
  if (isPiece(m?.colour)) o.colour = m.colour;
  const xp = Math.floor(Number(m?.xp));
  if (xp > 0 && xp < 1e7) o.xp = xp;
  /* more than one piece at once: 'scarf+hat'. One that another plugin or you brought along has a colon in it */
  if (typeof m?.wear === 'string' && m.wear.length < 300 && m.wear.split('+').every(isPiece)) o.wear = m.wear;
  return o;
}
/* '' is there */
export const cleanBusy = s => (['away', 'focus'].includes(s) ? s : '');
export const cleanCodes = (l, own) => new Set((Array.isArray(l) ? l : []).slice(0, FRIENDS).filter(c => isCode(c) && c !== own));
/* a scene: which one, and who is in it, in that order. Everybody in it has to be in the room */
export function cleanScene(m, room) {
  const cast = Array.isArray(m.cast) ? m.cast : [];
  if (!isId(m.id) || !cast.length || cast.length > room.size || new Set(cast).size < cast.length) return null;
  return cast.every(c => room.has(c)) ? { id: m.id, cast } : null;
}
