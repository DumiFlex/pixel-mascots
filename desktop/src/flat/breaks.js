/* Whoever makes something long asks this again and again. When it has gone on for `most` ms the others get a turn first.
   next: what calls a function a little later. It is given, for not every place has its own clock */
export const breaks = (next, most = 40) => {
  let t = performance.now();
  return async () => {
    if (performance.now() - t < most) return;
    await new Promise(next);
    t = performance.now();
  };
};
