"""The letters of the book of moments, as shapes, for the places that can't load a font (desktop/src/flat).
   pip install fonttools brotli; python3 tools/letters.py; npx prettier --write desktop/src/flat/letters.js

   Both fonts are under the SIL Open Font License 1.1: Jersey 10 by Sarah Cadigan-Fried, Nunito by Vernon Adams, Cyreal and
   Jacques Le Bailly (FONT-LICENSE.txt of each place)."""
import json, re
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen

CHARS = [*range(32, 127), *range(161, 173), *range(174, 256), *map(ord, '–—‘’“”•…€')]
FONTS = [
    ('JERSEY', ['node_modules/@fontsource/jersey-10/files/jersey-10-latin-400-normal.woff2'], 75),
    ('NUNITO', ['desktop/fonts/nunito-bold.woff2'], 250),
]

class Pen(BasePen):
    """points as whole numbers, each told from the last one"""
    def __init__(self, glyphs, k):
        super().__init__(glyphs)
        self.k, self.out, self.at = k, '', (0, 0)
    def to(self, *l):
        s = ''
        for x, y in l:
            p = (round(x * self.k), round(-y * self.k))
            s += ''.join((' ' if v >= 0 else '') + str(v) for v in (p[0] - self.at[0], p[1] - self.at[1]))
            self.at = p
        return s.strip()
    def _moveTo(self, p): self.out += 'm' + self.to(p)
    def _lineTo(self, p): self.out += 'l' + self.to(p)
    def _qCurveToOne(self, a, b): self.out += 'q' + self.to(a, b)
    def _curveToOne(self, a, b, c): raise ValueError('no cubic curves here')
    def _closePath(self): pass

out = '/* Written by tools/letters.py: change that, not this. { letter: [how wide, its outline] }, in EM units for each em. y goes down\n   from the line they stand on, and every point is told from the one before it. */\n'
for name, files, em in FONTS:
    got = {}
    for f in files:
        font = TTFont(f)
        cmap, glyphs, k = font.getBestCmap(), font.getGlyphSet(), em / font['head'].unitsPerEm
        for c in CHARS:
            if c in cmap and chr(c) not in got:
                pen = Pen(glyphs, k)
                glyphs[cmap[c]].draw(pen)
                got[chr(c)] = [round(glyphs[cmap[c]].width * k, 1), pen.out]
    out += f'export const {name} = {{ em: {em}, letters: {json.dumps(got, ensure_ascii=False)} }};\n'
    print(name, len(got), [chr(c) for c in CHARS if chr(c) not in got])
open('desktop/src/flat/letters.js', 'w').write(out)
