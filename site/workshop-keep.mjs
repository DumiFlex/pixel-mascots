/* The mascots people work on, kept in this browser until they take them away. When the browser doesn't keep anything (a private
   window), the page works all the same. */
const ask = (mode, fn) =>
  new Promise((ok, no) => {
    const r = indexedDB.open('pixel-mascots-workshop', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('files');
    r.onerror = () => no(r.error);
    r.onsuccess = () => {
      const db = r.result,
        t = db.transaction('files', mode),
        q = fn(t.objectStore('files'));
      t.oncomplete = () => {
        db.close();
        ok(q.result);
      };
      t.onerror = t.onabort = () => {
        db.close();
        no(t.error);
      };
    };
  });
const quiet = p => p.catch(() => null);

export const fresh = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
/* it: { key, name, bytes, when, choice }; choice: the parts, while it is only made of parts */
export const keep = it => quiet(ask('readwrite', s => s.put({ ...it, when: Date.now() }, it.key)).then(() => true));
export const forget = key => quiet(ask('readwrite', s => s.delete(key)));
/* all of them, the last one first */
export const kept = async () => ((await quiet(ask('readonly', s => s.getAll()))) || []).sort((a, b) => b.when - a.when);
