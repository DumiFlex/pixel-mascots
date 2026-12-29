/* The other end of site/forward.js: takes what your browser kept for the old address, and only from there. What is here
   already stays: of two saves the one further along wins, and nothing found is lost. */
import { mergeSaves, packs } from '../dist/pixel-mascots.mjs';
import { keep, kept } from './workshop-keep.mjs?v=133';

const local = h => ['localhost', '127.0.0.1'].includes(h),
  old = o => o === 'https://dumiflex.github.io' || (local(location.hostname) && local(new URL(o).hostname)),
  say = text => (document.getElementById('say').textContent = text);

function unpack(all) {
  for (const [k, v] of Object.entries(all)) {
    if (!k.startsWith('pixel-mascots') || typeof v !== 'string') continue;
    const here = localStorage.getItem(k);
    if (here === null) localStorage.setItem(k, v);
    else if (k.endsWith('.save')) localStorage.setItem(k, JSON.stringify(mergeSaves(JSON.parse(here), JSON.parse(v), packs)));
  }
}
async function shelve(made) {
  const here = new Map((await kept()).map(x => [x.key, x.when]));
  for (const it of made) if (!(here.get(it.key) >= it.when) && !(await keep(it))) throw new Error('not kept');
}

if (opener) {
  addEventListener('message', async e => {
    if (e.source !== opener || !old(e.origin)) return;
    try {
      unpack(e.data.kept);
      await shelve(e.data.made);
      say('All here. This window closes by itself.');
      opener.postMessage('done', e.origin);
    } catch {
      say('That didn’t work, this browser won’t keep it. Nothing is lost at the old address.');
    }
  });
  say('Carrying everything over…');
  opener.postMessage('ready', '*'); // says nothing but that this window is there
}
