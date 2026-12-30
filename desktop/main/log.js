/* A few lines about what went wrong: when the mascots' window stopped, when the line to your friends broke. It stays on this computer,
   and says nothing of who your friends are or what you do. One file and the one before it, so it never gets large. */
import fs from 'node:fs';
import path from 'node:path';

const MOST = 200_000, // bytes, then a new one begins
  LONG = 600; // signs in a line
/* a friend code is nobody's business but yours, and neither is where your files lie */
const hide = s =>
  s
    .replace(/[0-9A-HJKMNP-TV-Z]{4}(-[0-9A-HJKMNP-TV-Z]{4}){2}/gi, '(a friend)')
    .replace(/file:\/\/\/\S*?\/(page|main|src)\//g, '$1/')
    .replace(/([A-Z]:\\Users\\|\/home\/|\/Users\/)[^\\/\s]+/gi, '$1…');

export function createLog(dir, now = () => new Date()) {
  const file = path.join(dir, 'log.txt');
  let last = '',
    again = 0;
  const put = s => {
    try {
      if (fs.existsSync(file) && fs.statSync(file).size > MOST) fs.renameSync(file, `${file}.old`);
      fs.appendFileSync(file, `${now().toISOString().slice(0, 19)}Z ${s}\n`);
    } catch {
      // no room on the disk, or no right to write there: then there is none
    }
  };
  return {
    file,
    /* the same thing over and over is only counted */
    note(text) {
      const s = hide(String(text))
        .replace(/\s*\n\s*/g, ' | ')
        .slice(0, LONG);
      if (s === last) return void again++;
      if (again) put(`(${again} more of that)`);
      again = 0;
      last = s;
      put(s);
    },
  };
}
