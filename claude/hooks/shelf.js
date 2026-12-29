/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
/* Where the book of moments is kept: a folder of its own beside Claude's other files. Only the hooks can write, so the stage asks
   for each file (album.js). All open sessions have the same book: a list is only written while it is still the one that was read. */
const NAME = /^(moments|days|[0-9a-f]{12})$/,
  PICTURE = /\.(png|gif)$/;
let home = null;
/* the names have to be written out like this: Claude Code shows which ones a mod reads */
async function homeOf($) {
  home ||= (await $.env.get('USERPROFILE')) || (await $.env.get('HOME'));
  if (!home) throw new Error('no home');
  return home.replace(/[\\/]+$/, '');
}
/* whoever is given `$` in this file has to be a function declaration, else Claude Code refuses the whole mod */
async function fileOf($, name) {
  if (!NAME.test(name)) throw new Error('not a name');
  return `${await homeOf($)}/.claude/pixel-mascots/book/${name}.json`;
}
/* a file that isn't there is no fault, but one that can't be read is: else the book would look empty and be written anew */
async function standing($, path) {
  try {
    return await $.fs.stat(path);
  } catch (e) {
    if (/ENOENT/.test(e?.message)) return null;
    throw e;
  }
}

/* gives [head, text] for the stage */
export async function shelf($, what, name, body, version) {
  if (what === 'get') {
    const path = await fileOf($, name),
      is = await standing($, path);
    return is ? [{ version: is.version }, await $.fs.read(path)] : [{ none: true, version: 0 }, ''];
  }
  if (what === 'put') {
    const path = await fileOf($, name);
    if (version === undefined || version === null) {
      await $.fs.write(path, body);
      return [{}, ''];
    }
    const { isSet, version: now } = await $.fs.write(path, body, { ifVersion: version });
    return [isSet ? { version: now } : { stale: true }, ''];
  }
  if (what === 'del') {
    const path = await fileOf($, name);
    if (await standing($, path)) await $.fs.remove(path);
    return [{}, ''];
  }
  if (what === 'names') {
    const l = await $.fs.list(`${await homeOf($)}/.claude/pixel-mascots/book`).catch(() => []);
    return [{ names: l.map(x => x.name.replace(/\.json$/, '')).filter(x => NAME.test(x)) }, ''];
  }
  if (what === 'save') {
    /* never over something that is there already */
    const clean = name.replace(/[^\p{L}\p{N} ._-]+/gu, '').replace(/^[. ]+/, '');
    if (!PICTURE.test(clean)) throw new Error('not a picture');
    const folder = `${await homeOf($)}/Downloads`,
      dot = clean.lastIndexOf('.');
    for (let i = 1; i < 100; i++) {
      const called = i > 1 ? `${clean.slice(0, dot)} (${i})${clean.slice(dot)}` : clean;
      if (await standing($, `${folder}/${called}`)) continue;
      await $.fs.write(`${folder}/${called}`, { base64: body });
      return [{ called }, ''];
    }
  }
  throw new Error(`can't ${what}`);
}
