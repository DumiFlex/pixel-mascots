/* What is kept: settings, progress and the app's own choices, one JSON file each in the user's app data folder */
import fs from 'node:fs';
import path from 'node:path';
import { nameIn } from './codes.js';
import { cleanStream } from './streams.js';
import { placeIn } from './place.js';
import { TONGUES } from './tongue.js';
import { TOOLS } from './tools.js';

export function files(dir) {
  const at = name => path.join(dir, `${name}.json`);
  fs.mkdirSync(dir, { recursive: true });
  return {
    read(name) {
      for (const f of [at(name), `${at(name)}.old`])
        try {
          return JSON.parse(fs.readFileSync(f, 'utf8'));
        } catch {
          /* not there, or cut off while it was written: the one before */
        }
      return null;
    },
    write(name, value) {
      const f = at(name),
        next = `${f}.new`;
      fs.writeFileSync(next, JSON.stringify(value));
      if (fs.existsSync(f)) fs.renameSync(f, `${f}.old`);
      fs.renameSync(next, f);
    },
  };
}
const list = (l, ok, most) => (Array.isArray(l) ? [...new Set(l.filter(ok))].slice(0, most) : []);
const text = x => typeof x === 'string' && x.length > 0 && x.length < 200;
/* A shortcut has Ctrl or Alt in it, so it never takes a letter away from what you type */
const KEYS = /^(?=.*(?:Ctrl|Alt)\+)(?:Ctrl\+)?(?:Alt\+)?(?:Shift\+)?(?:[A-Z0-9]|F(?:[1-9]|1[0-2]))$/;
const key = x => (typeof x === 'string' && KEYS.test(x) ? x : '');
const name = x => (typeof x === 'string' && x.length < 60 ? x : '');
/* the app's own settings. off: programs they stay away from; over: programs they stay in front
   of in full screen; closed: screens they stay away from; filled: programs that had a screen to themselves, { id, name } */
export const cleanOwn = raw => {
  const s = raw && typeof raw === 'object' ? raw : {},
    yes = (k, usual) => (typeof s[k] === 'boolean' ? s[k] : usual);
  return {
    off: list(s.off, text, 200),
    on: list(s.on, text, 200),
    over: list(s.over, text, 200),
    closed: list(s.closed, text, 20),
    filled: (Array.isArray(s.filled) ? s.filled : [])
      .filter((x, i, l) => text(x?.id) && text(x.name) && l.findIndex(y => y?.id === x.id) === i)
      .slice(-20)
      .map(({ id, name }) => ({ id, name })),
    music: yes('music', true),
    windows: yes('windows', true),
    power: yes('power', true),
    night: yes('night', true),
    private: yes('private', false),
    move: yes('move', false), // even when Windows has its animations turned off
    photos: yes('photos', true), // one of them may take a picture
    called: nameIn(s.called), // the name you go by: with friends, and on a card by airmail
    /* what becomes of it: they ask you at once, it stays by itself, or it waits in the book. It was a switch before */
    keeping: ['ask', 'keep', 'wait'].includes(s.keeping) ? s.keeping : s.askMe === false ? 'wait' : 'ask',
    frame: yes('frame', false), // a picture frame on the desktop
    frameAt:
      Array.isArray(s.frameAt) && s.frameAt.length === 2 && s.frameAt.every(Number.isFinite) ? s.frameAt.map(Math.round) : null,
    asked: yes('asked', false), // whether they may
    stays: yes('stays', false), // on a Mac: it isn't to be moved into the folder of the programs
    pointer: yes('pointer', false), // Gus may fly off with it
    tools: Object.fromEntries(TOOLS.map(x => [x, name(s.tools?.[x])])), // who works for which coding tool, '' for the usual one
    stream: cleanStream(s.stream), // the window for streams, see stream.js
    panelAt: placeIn(s.panelAt), // where in the screen the panel is
    weekly: yes('weekly', true), // a backup once a week
    language: Object.hasOwn(TONGUES, s.language) ? s.language : '', // '' for the system's, see tongue.js
    keys: { away: key(s.keys?.away), keep: key(s.keys?.keep) }, // shortcuts, none from the start
  };
};
/* Some programs are better left alone from the start. DeepSeek Harness has mascots of its own */
const ALONE = /deepseek|dsh/i;
export const staysOff = (own, app) => own.off.includes(app) || (ALONE.test(app) && !own.on.includes(app));
export const choose = (own, app, off) => ({
  ...own,
  off: off ? [...own.off.filter(x => x !== app), app] : own.off.filter(x => x !== app),
  on: off ? own.on.filter(x => x !== app) : [...own.on.filter(x => x !== app), app],
});
export const chooseOver = (own, app, on) => ({ ...own, over: [...own.over.filter(x => x !== app), ...(on ? [app] : [])] });
