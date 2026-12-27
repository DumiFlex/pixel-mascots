/* How much room a mascot takes, measured from its drawing. */

/* How far it goes to each side of its feet with this animation, in drawn pixels: [left, right], the way it is drawn. Taken
   from the moment a new round begins. looks: at so many moments of a round, for something that stretches in the middle of it */
const seen = new WeakMap();
export function reach(p, state, looks = 1) {
  const P = p.pack,
    id = p.pick(state),
    { dress } = p.player,
    was = seen.get(dress)?.[id];
  if (was) return was;
  const round = P.total(id, 2) - P.total(id, 1);
  let [a, b] = [P.W, 0];
  for (let n = 0; n < looks; n++) {
    const px = P.draw(id, P.total(id, 2) - P.outro(id) + Math.round((round * n) / looks), { ...dress, cycles: 3 });
    for (let i = 0; i < px.length; i++)
      if (px[i]) {
        a = Math.min(a, i % P.W);
        b = Math.max(b, (i % P.W) + 1);
      }
  }
  const r = a < b ? [P.feet.x - a, b - P.feet.x] : [P.body.w / 2, P.body.w / 2];
  seen.set(dress, { ...seen.get(dress), [id]: r });
  return r;
}
