/* The front page needs to know how large a drawn pixel is before anything of it is seen, or it would jump about while it loads.
   So this small script comes first, before the drawings. home.js asks it again when the window changes. The widths are those of
   plan() in outside.js (test/site.test.mjs compares them). */
(() => {
  const WIDE = { 4: 580, 2: 284 },
    main = document.querySelector('main');
  window.houseSize = () => {
    const dpr = devicePixelRatio || 1,
      wide = main.clientWidth * dpr,
      fit = (cols, spare) => Math.max(1, Math.floor(wide / (WIDE[cols] + spare))) / dpr,
      /* 9 for the roof on each side */
      four = fit(4, 22),
      cols = four >= 1.3 ? 4 : 2,
      /* some sky stays beside it, unless the drawn pixels would get too small for that */
      airy = Math.floor((wide * 0.72) / WIDE[4]) / dpr,
      u = cols === 4 ? Math.min(four, Math.max(airy, 2), 3) : Math.min(fit(2, 4), Math.floor(2.5 * dpr) / dpr),
      left = Math.round(((main.clientWidth - WIDE[cols] * u) / 2) * dpr) / dpr,
      to = document.documentElement.style;
    to.setProperty('--u', `${u}px`);
    to.setProperty('--wide', `${WIDE[cols] * u}px`);
    to.setProperty('--left', `${left}px`);
    document.body.dataset.cols = cols;
    return { u, cols, left };
  };
  window.houseSize();
})();
