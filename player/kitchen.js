/* Snacks a pack didn't bring itself: it eats something of its own, and what it was given is drawn in its place. */
import { drop } from './util.js';

const kitchens = new WeakMap();
/* its functions stay wrapped once they are: what has been taken away may still be on its way through the last frames */
export function kitchen(pack) {
  if (kitchens.has(pack)) return kitchens.get(pack);
  const food = Object.create(null),
    { draw, thing } = pack,
    [base, stands] = pack.tailor?.bite || [];
  pack.draw = (n, f, o = {}) => {
    const items = pack.hands?.items;
    if (n !== base || !stands || !food[o.item] || !items?.[o.item]) return draw(n, f, o);
    const mine = items[stands];
    items[stands] = items[o.item];
    try {
      return draw(n, f, o);
    } finally {
      items[stands] = mine;
    }
  };
  pack.thing = (n, o) => food[n] || thing(n, o);
  const k = { food, base };
  kitchens.set(pack, k);
  return k;
}
/* A snack more for this pack. x: what it is called and costs, pic: its picture. Gives what takes it away again */
export function serve(pack, x, pic) {
  const { food, base } = kitchen(pack),
    items = !pack.custom && pack.hands?.items,
    own = pack.foods.find(f => f.eat === base) || pack.foods[0],
    snack = Object.assign(x, { eat: base || own.eat, ...(own.skip && { skip: true }) });
  food[x.id] = pic;
  if (items) {
    const { rect, whole: large } = pack.hands,
      { w, h, px } = pic;
    items[x.id] = (d, a, b) => {
      const x0 = Math.round(a) - (w >> 1),
        y0 = Math.round(b) - h + 1,
        draw = () => px.forEach((c, i) => c && rect(d, x0 + (i % w), y0 + Math.floor(i / w), 1, 1, c));
      if (large) large(a, b, draw);
      else draw();
    };
  }
  pack.tailor.food?.(x.id, pic);
  pack.foods.push(snack);
  return () => {
    drop(pack.foods, snack);
    pack.tailor.food?.(x.id, null);
  };
}
