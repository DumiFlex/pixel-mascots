/* Friend codes, for the app and for its page: twelve letters and numbers in three groups, without the ones easily mistaken */
const CODE = /^[0-9A-HJKMNP-TV-Z]{4}(-[0-9A-HJKMNP-TV-Z]{4}){2}$/;
export const isCode = x => typeof x === 'string' && CODE.test(x);
/* as people type it: small letters, without the lines, an O for a 0 */
export function codeIn(text) {
  const s = String(text).toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1'); // prettier-ignore
  const c = s.length === 12 ? s.match(/.{4}/g).join('-') : '';
  return isCode(c) ? c : '';
}

/* A name, yours or a friend's: one short line, with nothing in it that can't be seen, turns the line round or piles up. The relay
   has the same (relay/src/words.js) */
const NAME = 24;
export const nameIn = s =>
  typeof s === 'string'
    ? [
        ...s
          .slice(0, 400)
          .normalize('NFC')
          .replace(/\s+/g, ' ')
          .replace(/[\p{C}\u2028\u2029]/gu, '')
          .replace(/(\p{M}{2})\p{M}+/gu, '$1')
          .trim(),
      ]
        .slice(0, NAME)
        .join('')
        .trim()
    : '';
