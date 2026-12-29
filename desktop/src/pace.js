/* About 60 pictures a second are enough while they walk about or stand, also on a screen that shows 180: every one of them costs
   something, and this app is always open. But whoever runs, flies or falls gets every picture there is, or its edges look
   doubled on such a screen */
export const LEAST = 12; // ms, and then the next picture the screen shows
const FAST = 70; // pixels a second: a run is 80 to 120
/* world() is where they are */
export function pace(world) {
  const picture = window.requestAnimationFrame.bind(window),
    never = window.cancelAnimationFrame.bind(window);
  window.requestAnimationFrame = fn => (world()?.pace > FAST ? -picture(fn) : setTimeout(() => picture(fn), LEAST));
  window.cancelAnimationFrame = id => (id < 0 ? never(-id) : clearTimeout(id));
}
