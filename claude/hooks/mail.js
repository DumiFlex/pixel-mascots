/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
/* What is too long for one post or one set of props goes in pieces between the stage and the hooks. Of two posts in one frame only
   the last arrives, so whoever sends keeps a piece until the other side says that it is there. Both sides use this file. */
const AGAIN = 2500; // ms until a piece that nobody has answered goes once more

/* most: characters a piece may have when it is written as JSON, so a quote counts twice */
export function outbox(most, mark = '') {
  let n = 0,
    id = 0,
    waiting = []; // [{ piece: [n, id, i, of, text], at }]
  return {
    get length() {
      return waiting.length;
    },
    send(text) {
      const parts = [];
      for (let i = 0; i < text.length || !i;) {
        let long = most;
        while (long > 1 && JSON.stringify(text.slice(i, i + long)).length > most) long = Math.floor(long * 0.8);
        parts.push(text.slice(i, i + long));
        i += long;
      }
      id++;
      waiting.push(...parts.map((p, i) => ({ piece: [++n, `${mark}${id}`, i, parts.length, p], at: -Infinity })));
    },
    /* the next one that has to go, or nothing. Only so many are on their way at once */
    next(t, many = 3) {
      const q = waiting.slice(0, many).find(x => t - x.at > AGAIN);
      if (q) q.at = t;
      return q?.piece;
    },
    /* the one that has to be there first, for props: they stay until there are new ones */
    get first() {
      return waiting[0]?.piece;
    },
    got(numbers) {
      waiting = waiting.filter(x => !numbers.includes(x.piece[0]));
    },
    clear() {
      waiting = [];
    },
  };
}
export function inbox() {
  const parts = new Map(); // of a text that isn't whole yet
  let seen = [];
  return {
    /* what has arrived, for the other side */
    get seen() {
      return seen;
    },
    /* gives the text when this was the last piece of it */
    take([n, id, i, of, text]) {
      if (seen.includes(n)) return null;
      seen = [...seen, n].slice(-24);
      const l = parts.get(id) || [];
      l[i] = text;
      parts.set(id, l);
      if (Object.keys(l).length < of) return null;
      parts.delete(id);
      return l.join('');
    },
  };
}
/* what is said about it is in the first line, and the text itself comes after that as it is */
export const wrap = (head, body = '') => `${JSON.stringify(head)}\n${body}`;
export const unwrap = text => {
  const i = text.indexOf('\n');
  return [JSON.parse(text.slice(0, i)), text.slice(i + 1)];
};
