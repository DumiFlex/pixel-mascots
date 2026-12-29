/* Under Wayland the page says where it has something to click on, and the pointer finds exactly those places: everything else
   goes to what lies behind. Asking where the pointer is, and only then saying so, would come too late for the first click,
   and most desktops there don't tell anyway. */
const PARTS =
    '#mascots .pxm-hit, #mascots .pxm-near .pxm-more, #mascots .pxm-thing, #mascots .pxm-ball, #mascots canvas.pxm-little, #mascots .pxm-press, #mascots button.pxm-say, #mascots .pxm-score button, #mascots .pxm-hand, #panel > *, #book > *, #shot > *, #quick > *, #hung > *, #peek > *, .pxm-asks',
  ROOM = 3; // px around each, so the pointer can go from one to the next
export function boxesOf(rects, { w, h }) {
  const l = rects
    .map(r => [Math.floor(r.left - ROOM), Math.floor(r.top - ROOM), Math.ceil(r.right + ROOM), Math.ceil(r.bottom + ROOM)])
    .map(([x0, y0, x1, y1]) => [Math.max(0, x0), Math.max(0, y0), Math.min(w, x1), Math.min(h, y1)])
    .filter(([x0, y0, x1, y1]) => x1 - x0 > 2 * ROOM && y1 - y0 > 2 * ROOM)
    .map(([x0, y0, x1, y1]) => [x0, y0, x1 - x0, y1 - y0]);
  return [...new Map(l.map(b => [b.join(), b])).values()];
}
export const reach = () =>
  boxesOf(
    [...document.querySelectorAll(PARTS)]
      .filter(e => {
        const s = getComputedStyle(e);
        return s.pointerEvents !== 'none' && s.visibility !== 'hidden';
      })
      .map(e => e.getBoundingClientRect()),
    { w: innerWidth, h: innerHeight },
  );
