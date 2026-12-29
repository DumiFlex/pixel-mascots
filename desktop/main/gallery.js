/* The names in the gallery of the book: one file on GitHub (docs/gallery.md). The page looks at what is in it before it shows anything. */
const LIST = 'https://raw.githubusercontent.com/DumiFlex/pixel-mascots/gallery/gallery.json',
  LARGE = 300000;
export async function gallery(fetch) {
  const a = await fetch(LIST, { signal: AbortSignal.timeout(20000), credentials: 'omit' });
  if (a.status === 404) return { donors: [] }; // nobody has been put on it yet
  if (!a.ok) throw new Error(`GitHub says ${a.status}`);
  const text = await a.text();
  if (text.length > LARGE) throw new Error('that can’t be the list');
  return JSON.parse(text);
}
