/* The newest version of this app. The releases of the plugins are on the same page of GitHub, so its own are picked by their tag. */
const LIST = 'https://api.github.com/repos/DumiFlex/pixel-mascots/releases?per_page=50',
  TAG = /^desktop-v(\d+\.\d+\.\d+)$/;
const rank = v => v.split('.').reduce((n, x) => n * 1e4 + +x, 0);

const FILES = {
  setup: v => `Pixel-Mascots-Setup-${v}.exe`,
  folder: v => `Pixel-Mascots-${v}-x64.zip`,
  appimage: v => `Pixel-Mascots-${v}-x86_64.AppImage`,
  deb: v => `Pixel-Mascots-${v}-amd64.deb`,
};
/* list: what GitHub gives. how: what this one came as, so the next one does too. One that isn't there for it yet is no news */
export function pick(list, how) {
  const [[version, r] = []] = list
    .map(r => [TAG.exec(r.tag_name)?.[1], r])
    .filter(([v, r]) => v && !r.draft && !r.prerelease)
    .sort(([a], [b]) => rank(b) - rank(a));
  if (!version) return null;
  const file = r.assets?.find(a => a.name === FILES[how](version));
  if (!file && /^(appimage|deb)$/.test(how)) return null;
  return { version, notes: r.html_url, file: file?.browser_download_url || r.html_url };
}
export async function newest(fetch, how) {
  const a = await fetch(LIST, { headers: { accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(20000) });
  if (!a.ok) throw new Error(`GitHub says ${a.status}`);
  return pick(await a.json(), how);
}
