/* Whoever is in the stream window isn't on the desktop meanwhile, and there is only one of each. That window plays them and
   counts what they learn; what they wear and are called is still chosen here, in the panel. What one side changes the other
   hears of at once. */
export const LOOKS = ['wear', 'colour', 'name', 'back', 'bought'];
export const looksOf = (save, ids) =>
  Object.fromEntries(
    ids.filter(id => save.pets[id]).map(id => [id, Object.fromEntries(LOOKS.map(k => [k, structuredClone(save.pets[id][k])]))]),
  );
/* is this one, from the other side, as far along as ours or further? Not when it is from before you started over */
export const newer = (theirs, ours) => !!theirs && theirs.again === ours.again && theirs.xp >= ours.xp;
/* stream(): the settings of that window */
export function createAway({ stream, desktop }) {
  let store = null,
    was = '',
    heard = '';
  const ids = () => {
    const { on, who } = stream();
    return on && store && store.settings.on !== false ? who.filter(id => store.met.includes(id)) : [];
  };
  const tell = () => {
    const l = ids(),
      looks = looksOf(store.save, l),
      now = JSON.stringify(looks);
    if (now === heard) return;
    heard = now;
    if (l.length) desktop.say('stream', 'looks', looks);
  };
  /* how far they are, for the page that plays them from now on */
  const bring = () => desktop.say('stream', 'save', JSON.parse(JSON.stringify(store.save)));
  /* what you ask of one in the panel, it does over there */
  const far = id => {
    const does =
      what =>
      (...a) =>
        desktop.say('stream', 'does', { id, what, with: a.filter(x => typeof x === 'string').slice(0, 1) });
    return Object.fromEntries(
      ['feed', 'fetch', 'trick', 'special', 'secret', 'ball'].map(k => [k, does(k)]).concat([['far', true]]),
    );
  };
  return {
    ids,
    hand: id => (ids().includes(id) ? far(id) : undefined),
    start(s) {
      store = s;
      store.subscribe(tell);
    },
    /* the settings changed: some of them may leave the desktop now, or come back to it */
    turn() {
      const now = ids().join();
      if (now === was) return;
      was = now;
      store.retune();
      if (now) bring();
    },
    /* what came from over there: { ready } or { save } */
    take({ ready, save }) {
      if (save) {
        const looks = looksOf(store.save, ids());
        store.receive('save', save);
        /* all that happens to them happens over there, also what brings no experience: a snack more or less */
        for (const id in looks)
          if (newer(save.pets?.[id], store.save.pets[id])) Object.assign(store.save.pets[id], save.pets[id]);
        for (const id in looks) looks[id].bought = { ...store.save.pets[id].bought, ...looks[id].bought };
        store.edit(v => {
          for (const id in looks) Object.assign(v.pets[id], looks[id]);
        });
      }
      if (ready) {
        heard = '';
        bring();
        tell();
      }
    },
  };
}
