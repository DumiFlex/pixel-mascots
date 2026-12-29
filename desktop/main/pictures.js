/* The pictures you save or copy. The page makes them, and only a PNG, a GIF or an MP4 gets out of here */
const STARTS = { png: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], gif: [0x47, 0x49, 0x46, 0x38, 0x39, 0x61] },
  LARGEST = 60e6;
export function kindOf(bytes) {
  if (!(bytes instanceof Uint8Array) || bytes.length > LARGEST) return null;
  if ([...'ftyp'].every((c, i) => bytes[4 + i] === c.charCodeAt(0))) return 'mp4';
  return Object.keys(STARTS).find(k => STARTS[k].every((b, i) => bytes[i] === b)) || null;
}
/* a name Windows takes: "Gus, The crane kick 26-12-2026" */
export const fileName = name =>
  (typeof name === 'string' ? name : '')
    .replace(/[\p{Cc}<>:"/\\|?*]/gu, '')
    .replace(/\s+/g, ' ')
    .slice(0, 100)
    .replace(/^[ .]+|[ .]+$/g, '') || 'Pixel Mascots';
