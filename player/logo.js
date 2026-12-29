/* The logo: a green face, 10 by 8 squares. A square is always a whole number of screen pixels, and what is left over is room round
   the face. Drawn over 12 squares it came out uneven at 16, 20 and 32 pixels, with one eye wider than the other. At 16 and 28
   that would leave too much room, so those have a drawing of 14 by 11. Anything that shows the logo takes it from
   here: tools/icons.mjs, desktop/build.mjs and the plugin's sidebar. */
const FACE = ['..gggggg..', '.gggggggg.', 'ggwwggwwgg', 'ggwkggwkgg', 'ggwkggwkgg', 'gggggggggg', 'gggggggggg', '.gggggggg.'],
  SMALL = [
    '...gggggggg...',
    '.gggggggggggg.',
    'gggggggggggggg',
    'gggwwwggwwwggg',
    'gggwkkggwkkggg',
    'gggwkkggwkkggg',
    'gggwkkggwkkggg',
    'gggggggggggggg',
    'gggggggggggggg',
    'gggggggggggggg',
    '.gggggggggggg.',
  ],
  INK = { g: '#7cb85c', w: '#ffffff', k: '#23241f' };

/* the face in a picture of n by n pixels: { n, u, x, y, rows }, u is how large a square is, x and y where it begins */
function placed(n) {
  const wide = l => l[0].length * Math.floor(n / l[0].length),
    rows = wide(SMALL) > wide(FACE) * 1.2 ? SMALL : FACE,
    [w, h] = [rows[0].length, rows.length],
    u = Math.max(1, Math.floor(n / w));
  return { n, u, x: Math.floor((n - w * u) / 2), y: Math.floor((n - h * u) / 2), rows };
}
/* as a picture for paint(): a colour for each pixel */
export function logo(n) {
  const { u, x, y, rows } = placed(n),
    px = Array.from(
      { length: n * n },
      (_, i) => INK[rows[Math.floor((Math.floor(i / n) - y) / u)]?.[Math.floor(((i % n) - x) / u)]] || null,
    );
  return { w: n, h: n, px };
}
/* as [colour, path], in pixels of a picture of n by n */
export function logoPaths(n) {
  const { u, x, y, rows } = placed(n);
  return Object.entries(INK).map(([k, ink]) => [
    ink,
    rows
      .flatMap((row, j) =>
        [...row.matchAll(new RegExp(`${k}+`, 'g'))].map(
          m => `M${x + m.index * u} ${y + j * u}h${m[0].length * u}v${u}h${-m[0].length * u}z`,
        ),
      )
      .join(''),
  ]);
}
