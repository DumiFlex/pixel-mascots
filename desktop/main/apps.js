/* The programs of a Linux desktop, from the files its menu is made of, and our own place among the ones that start with it */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const home = os.homedir(),
  data = () => [
    process.env.XDG_DATA_HOME || path.join(home, '.local/share'),
    ...(process.env.XDG_DATA_DIRS || '/usr/local/share:/usr/share').split(':'),
    path.join(home, '.local/share/flatpak/exports/share'),
    '/var/lib/flatpak/exports/share',
    '/var/lib/snapd/desktop',
  ];
/* the first section of such a file is about the program itself, the ones after it about what else it can do */
export const read = text =>
  Object.fromEntries(
    text
      .split(/^\[(?!Desktop Entry\])/m)[0]
      .split('\n')
      .map(l => /^(\w+)\s*=\s*(.*)$/.exec(l.trim()))
      .filter(Boolean)
      .map(([, k, v]) => [k, v]),
  );
let names = null;
function all() {
  names = new Map();
  for (const dir of data()) {
    let files = [];
    try {
      files = fs.readdirSync(path.join(dir, 'applications')).filter(f => f.endsWith('.desktop'));
    } catch {
      continue;
    }
    for (const f of files)
      try {
        const { Name, StartupWMClass } = read(fs.readFileSync(path.join(dir, 'applications', f), 'utf8'));
        for (const k of [StartupWMClass, f.slice(0, -8)])
          if (Name && k && !names.has(k.toLowerCase())) names.set(k.toLowerCase(), Name);
      } catch {
        /* a link to nowhere */
      }
  }
  return names;
}
/* "Text Editor" rather than org.gnome.TextEditor. Without a file of its own, the last part of what it calls itself */
export function nameOf(file) {
  const found = (names || all()).get(file.toLowerCase());
  if (found) return found;
  const last = file.split('.').at(-1) || file;
  return last[0].toUpperCase() + last.slice(1);
}

const FILE = () => path.join(process.env.XDG_CONFIG_HOME || path.join(home, '.config'), 'autostart/pixel-mascots.desktop');
export const starts = () => fs.existsSync(FILE());
export function start(on, exe) {
  if (!on) return fs.rmSync(FILE(), { force: true });
  fs.mkdirSync(path.dirname(FILE()), { recursive: true });
  /* a % would stand for something else in there, and quotes keep a path with spaces together */
  const quoted = `"${exe.replace(/["`$\\]/g, '\\$&').replace(/%/g, '%%')}"`;
  fs.writeFileSync(
    FILE(),
    `[Desktop Entry]\nType=Application\nName=Pixel Mascots\nExec=${quoted} --ozone-platform=x11\nX-GNOME-Autostart-enabled=true\n`,
  );
}
