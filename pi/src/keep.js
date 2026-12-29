/* What they have learned, and how you want them: one file beside Pi's own settings, for all of its windows.
     data              what is in it
     set(change)       changes it; it is written a little later
     write()           now
     beat()            writes what is due. Another window may have written meanwhile: onNews(data) hears that first, and what it
                       makes of both is what is written */
import { mkdirSync, readFileSync, renameSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const WAIT = 1000,
  LOOK = 5000;

export function createKeep(file, onNews = () => {}) {
  let seen = 0,
    text = '', // what is in the file
    due = 0,
    looked = 0;
  const stamp = () => {
    try {
      const s = statSync(file);
      return `${s.mtimeMs} ${s.size}`;
    } catch {
      return 0;
    }
  };
  const read = () => {
    const now = stamp();
    if (!now || now === seen) return null;
    seen = now;
    try {
      text = readFileSync(file, 'utf8');
      const x = JSON.parse(text);
      return x && typeof x === 'object' && !Array.isArray(x) ? x : null;
    } catch {
      /* broken, so it is kept for whoever wants to look */
      try {
        renameSync(file, `${file}.broken`);
      } catch {
        /* then not */
      }
      return null;
    }
  };
  const keep = {
    data: read() || {},
    set(change) {
      Object.assign(keep.data, change);
      due ||= performance.now() + WAIT;
    },
    hear() {
      const other = read();
      if (other) onNews(other);
    },
    write() {
      due = 0;
      const next = `${file}.${process.pid}.new`;
      try {
        keep.hear();
        due = 0;
        const now = JSON.stringify(keep.data);
        if (now === text) return;
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(next, now);
        renameSync(next, file);
        seen = stamp();
        text = now;
      } catch {
        try {
          unlinkSync(next);
        } catch {
          /* it was never there */
        }
      }
    },
    beat() {
      const t = performance.now();
      if (due && t > due) keep.write();
      else if (t - looked > LOOK) {
        looked = t;
        keep.hear();
      }
    },
    get waits() {
      return !!due;
    },
  };
  return keep;
}
