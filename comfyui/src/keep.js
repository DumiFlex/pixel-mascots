/* Settings, progress, the book of moments and the mascots people add, in ComfyUI's own folder for user files (user/<name>/pixel-mascots). ComfyUI
   already has the addresses for that, so this extension needs none of its own, and with several users each has theirs. The
   browser keeps a copy too: without a connection nothing is lost. */
const FOLDER = 'pixel-mascots',
  KINDS = ['settings', 'save'];

export function createKeep(api) {
  const path = name => `/userdata/${encodeURIComponent(`${FOLDER}/${name}`)}`;
  const call = async (url, o) => {
    const r = await api.fetchApi(url, o);
    if (!r.ok && r.status !== 404) throw Object.assign(new Error(`${r.status}`), { status: r.status });
    return r;
  };
  const get = async name => {
    const r = await call(path(name), { cache: 'no-store' });
    return r.ok ? r : null;
  };
  const put = async (name, body) => {
    const r = await call(path(name), { method: 'POST', body });
    if (!r.ok) throw new Error(`${r.status}`);
  };
  const read = async kind => {
    const r = await get(`${kind}.json`);
    /* half a file, or one somebody changed by hand: then the browser's copy is the one */
    return r ? r.json().catch(() => null) : null;
  };
  return {
    /* a place for createShelf */
    files: {
      async names() {
        const r = await call(`/userdata?dir=${FOLDER}&recurse=false`, { cache: 'no-store' }),
          l = r.ok ? await r.json() : [];
        return l.filter(n => /^[\w-]{1,48}\.mascot$/.test(n)).sort();
      },
      async get(name) {
        const r = await get(name);
        if (!r) throw new Error('404');
        return new Uint8Array(await r.arrayBuffer());
      },
      put,
      del: name => call(path(name), { method: 'DELETE' }),
    },
    /* and one for the book of moments, see album.js */
    pages: {
      get,
      put,
      del: name => call(path(name), { method: 'DELETE' }),
      async names() {
        const r = await call(`/userdata?dir=${encodeURIComponent(`${FOLDER}/book`)}&recurse=false`, { cache: 'no-store' });
        return r.ok ? (await r.json()).map(n => n.replace(/\.json$/, '')) : [];
      },
    },
    /* Takes over what is there, and from then on writes what changes. One at a time, and before progress is written the one
       that is there is read once more: another browser may have earned something in the meantime */
    async link(store) {
      const next = new Map(); // of each kind only the newest
      let busy = false,
        off = false;
      const work = async () => {
        if (busy) return;
        busy = true;
        for (const [kind, value] of next) {
          next.delete(kind);
          try {
            if (kind === 'save') {
              const theirs = await read(kind);
              if (theirs) store.receive(kind, theirs);
            }
            await put(`${kind}.json`, JSON.stringify(kind === 'save' ? store.save : value));
          } catch {
            if (kind === 'save') store.keep(); // it is tried again with the next change, or in a while
          }
        }
        busy = false;
      };
      const fresh = async () => {
        for (const kind of KINDS) {
          const theirs = await read(kind);
          if (off) return;
          if (theirs && !next.has(kind)) store.receive(kind, theirs);
          else if (!theirs) next.set(kind, store[kind]);
        }
        work();
      };
      try {
        await fresh();
      } catch {
        /* an older ComfyUI, or no connection: this browser still has it */
      }
      store.link({ write: (kind, value) => (next.set(kind, value), work()) });
      let seen = Date.now();
      const back = () => {
        if (document.visibilityState !== 'visible' || Date.now() - seen < 60000) return;
        seen = Date.now();
        fresh().catch(() => {});
      };
      document.addEventListener('visibilitychange', back);
      return () => {
        off = true;
        document.removeEventListener('visibilitychange', back);
        store.link(null);
      };
    },
  };
}
