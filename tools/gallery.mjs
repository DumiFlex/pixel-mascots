/* Puts a name on the list behind the gallery, or takes one off: .github/workflows/gallery.yml runs it with what was filled in on GitHub.
     node tools/gallery.mjs FILE FORM     FORM: a file with { inputs: { what, name, wish, github, frame, sign, day } }
   It never says a name, because what runs on GitHub can be read by everybody. */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { packs } from '../dist/pixel-mascots.mjs';
import { NAMES, OWN } from '../player/backgrounds/list.js';
import { PLACES, add, clean, rarest, readWish, remove, same } from '../player/gallery/list.js';

/* what the form gives, as the list wants it. today: like 2026-12-29 */
export function fill(raw, { what, name = '', wish = '', github = '', frame = '', sign = '', day = '' }, today) {
  /* who doesn't mind gets what the fewest have, and keeps it. Somebody who is on it already stays as they are */
  const l = raw.donors,
    there = l.some(d => same(d?.name, name)),
    one = (v, key, all) => v || (there ? '' : rarest(l, key, all)),
    on = day
      .trim()
      .replace(/^(\d\d?)[/.](\d\d?)[/.](\d{4})$/, (_, d, m, y) => [y, m.padStart(2, '0'), d.padStart(2, '0')].join('-'));
  if (what === 'take off') return remove(raw, name);
  const { room, throne, ...places } = NAMES, // the throne room is only for the very first
    theirs = readWish(wish, packs, places),
    chosen = v => (['', 'as it is'].includes(v) ? '' : v);
  return add(raw, {
    name,
    frame: chosen(frame),
    sign: chosen(sign),
    ...theirs,
    github: github.trim().replace(/^(https:\/\/github\.com\/|@)/, '').replace(/\/$/, ''), // prettier-ignore
    mascot: one(theirs.mascot, 'mascot', Object.keys(OWN)),
    place: one(theirs.place, 'place', PLACES),
    on: on || today,
  });
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [file, form] = process.argv.slice(2);
  try {
    const was = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { donors: [] },
      is = fill(was, JSON.parse(readFileSync(form, 'utf8')).inputs, new Date().toISOString().slice(0, 10));
    /* one donor in a line, so it is easy to change by hand as well */
    writeFileSync(file, `{\n  "donors": [\n${is.donors.map(d => `    ${JSON.stringify(d)}`).join(',\n')}\n  ]\n}\n`);
    console.log(`Done: ${clean(is).length} on the list.`);
  } catch (e) {
    console.error(`Nothing was changed: ${e.message}.`);
    process.exit(1);
  }
}
