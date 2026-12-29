/* Friend codes, for the app and for its page: twelve letters and numbers in three groups, without the ones easily mistaken */
const CODE = /^[0-9A-HJKMNP-TV-Z]{4}(-[0-9A-HJKMNP-TV-Z]{4}){2}$/;
export const isCode = x => typeof x === 'string' && CODE.test(x);
/* as people type it: small letters, without the lines, an O for a 0 */
export function codeIn(text) {
  const s = String(text).toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1'); // prettier-ignore
  const c = s.length === 12 ? s.match(/.{4}/g).join('-') : '';
  return isCode(c) ? c : '';
}
