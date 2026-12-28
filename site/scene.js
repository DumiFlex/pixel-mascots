/* What is behind the mascots on their own pages, drawn small and scaled up. A file of its own, because it is there long before
   the mascots are. */
import { FRIENDS, TOGETHER } from './friends.js?v=131';
import { ZOOM } from './pixels.mjs?v=131';

const stage = document.getElementById('stage'),
  canvas = document.getElementById('scene'),
  draw = FRIENDS[document.body.dataset.mascot]?.scene || TOGETHER;
let size = '';
function scene() {
  const w = Math.ceil(stage.clientWidth / ZOOM),
    h = Math.ceil(stage.clientHeight / ZOOM);
  if (size === `${w} ${h}`) return;
  size = `${w} ${h}`;
  Object.assign(canvas, { width: w, height: h });
  const x = canvas.getContext('2d');
  draw({
    w,
    h,
    base: Math.floor((stage.clientHeight - document.getElementById('box').offsetHeight) / ZOOM),
    box: (colour, a, b, cw, ch) => {
      x.fillStyle = colour;
      x.fillRect(Math.round(a), Math.round(b), cw, ch);
    },
  });
}
export const redraw = () => ((size = ''), scene());
scene();
new ResizeObserver(scene).observe(stage);
