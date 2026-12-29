/* What is left at the website's old address, dumiflex.github.io/pixel-mascots: it sends you on to the same page at the new one.
   What this browser kept for the old address (what the mascots learnt, mascots from the workshop) can't be read from the new
   one. So whoever has something here gets a button that hands it over to moved.html, window to window. */
const HERE = '/pixel-mascots/',
  { to } = document.documentElement.dataset,
  target = new URL(location.pathname.replace(HERE, '') + location.search + location.hash, to).href,
  mine = k => k.startsWith('pixel-mascots'),
  DONE = 'moved.pixel-mascots',
  go = () => location.replace(target);

/* the mascots from the workshop; site/workshop-keep.mjs keeps them */
const files = () =>
  new Promise(ok => {
    const r = indexedDB.open('pixel-mascots-workshop', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('files');
    r.onerror = () => ok([]);
    r.onsuccess = () => {
      const q = r.result.transaction('files').objectStore('files').getAll();
      q.onsuccess = () => ok(q.result);
      q.onerror = () => ok([]);
    };
  });

async function things() {
  try {
    if (localStorage.getItem(DONE)) return null;
    const kept = Object.fromEntries(Object.entries(localStorage).filter(([k]) => mine(k))),
      made = await files();
    return made.length || Object.keys(kept).some(k => k.endsWith('.save')) ? { kept, made } : null;
  } catch {
    return null; // this browser keeps nothing
  }
}

const have = await things();
if (!have) go();
else {
  document.body.hidden = false;
  document.getElementById('without').href = target;
  document.getElementById('take').onclick = () => {
    const there = open(new URL('moved.html', to), '_blank', 'width=460,height=320');
    if (!there) return (document.getElementById('say').textContent = 'Your browser blocked the window. Allow it and press again.');
    addEventListener('message', e => {
      if (e.source !== there || e.origin !== new URL(to).origin) return;
      if (e.data === 'ready') there.postMessage(have, e.origin);
      if (e.data !== 'done') return;
      localStorage.setItem(DONE, '1');
      there.close();
      go();
    });
  };
}
