/* Something that lies on the page is dragged about with the pointer. from() gives where it is now, or false while it can't be
   picked up; then up(), move(x, y) and down() are called. A click that only ends the drag is none. */
const FAR = 6; // px the pointer has to move before it counts
export function carry(e, { from, up, move, down }) {
  const press = e.onclick;
  let d = null,
    dragged = false;
  e.onclick = q => {
    if (!dragged) press?.(q);
  };
  e.onpointerdown = q => {
    if (q.button) return;
    dragged = false;
    d = { x: q.clientX, y: q.clientY, at: null };
    e.setPointerCapture(q.pointerId);
  };
  e.onpointermove = q => {
    if (!d) return;
    const x = q.clientX - d.x,
      y = q.clientY - d.y;
    if (!d.at) {
      if (Math.hypot(x, y) <= FAR) return;
      dragged = true;
      d.at = from();
      if (!d.at) return;
      up();
    }
    move(d.at.x + x, d.at.y + y);
  };
  e.onpointerup = e.onpointercancel = () => {
    const q = d;
    d = null;
    if (q?.at) down();
    setTimeout(() => (dragged = false)); // the click that comes with letting go is over by then
  };
}
