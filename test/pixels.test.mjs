import assert from 'node:assert/strict';
import { test } from 'node:test';
import { INK, Picture } from '../site/pixels.mjs';

/* part() looks only at where something was drawn. This is the slow way, over the whole picture, and both have to agree */
class Slow extends Picture {
  part(fn, ink = INK) {
    const t = new Slow(this.w, this.h),
      { w, h } = this,
      on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && t.data[(y * w + x) * 4 + 3];
    fn(t);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        if (t.data[i + 3]) this.data.set(t.data.subarray(i, i + 4), i);
        else if (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1)) this.put(x, y, ink);
      }
  }
}

test('a part gets its line of ink wherever it is drawn', () => {
  const stamp = new Picture(6, 5);
  stamp.block(1, 1, 3, 3, '#40a060');
  const draw = P => {
    const p = new P(60, 40);
    p.rect(0, 0, 60, 20, '#8899aa');
    p.block(4, 4, 10, 6, '#c03020');
    p.block(-3, 30, 9, 20, '#c0a020'); // over the edges
    p.block(52, -4, 20, 9, '#2030c0');
    p.wood(20, 25, 30, 9, '#8a6236', 3);
    p.part(t => t.block(24, 5, 8, 8, '#118877'), '#ffffff'); // one in another
    p.part(t => t.paste(stamp, 40, 8));
    p.part(t => t.paste(stamp, 57, 36));
    p.part(() => {});
    p.part(t => t.rect(10, 15, 4, 2, '#ff000080'));
    return p.data;
  };
  assert.deepEqual(draw(Picture), draw(Slow));
});
