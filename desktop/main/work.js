/* What is left of a screen without the panels: each one keeps a strip at an edge of all screens together free for itself */
export function workOf(m, all, struts) {
  const work = { x0: m.x0, y0: m.y0, x1: m.x1, y1: m.y1 };
  for (const [l, r, t, b, l0, l1, r0, r1, t0, t1, b0, b1] of struts) {
    if (l && l > m.x0 && l < m.x1 && l0 < m.y1 && l1 >= m.y0) work.x0 = Math.max(work.x0, l);
    if (r && all.w - r < m.x1 && all.w - r > m.x0 && r0 < m.y1 && r1 >= m.y0) work.x1 = Math.min(work.x1, all.w - r);
    if (t && t > m.y0 && t < m.y1 && t0 < m.x1 && t1 >= m.x0) work.y0 = Math.max(work.y0, t);
    if (b && all.h - b < m.y1 && all.h - b > m.y0 && b0 < m.x1 && b1 >= m.x0) work.y1 = Math.min(work.y1, all.h - b);
  }
  return work;
}
/* What a window says about itself: a list of numbers, or text as it came. What was never said comes as empty text, also where
   numbers belong: at login, before the desktop has listed its windows */
export function listOf(p) {
  if (!p?.data?.length) return [];
  if (p.format !== 32) return p.data;
  return Array.from({ length: p.data.length >> 2 }, (_, i) => p.data.readUInt32LE(i * 4));
}
