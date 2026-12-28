/* The medals of the achievements, drawn with a few strokes each. `node tools/badges.mjs player/icon-data.js` writes the file
   player/icons.js reads; `node tools/badges.mjs page out.html` makes a page with all of them, to look at.
   One stroke per ';'. Coordinates are pixels in the 32 by 32 in the middle of a medal, colours are one letter (PAL).
     e cx cy rx ry C     ellipse           r x0 y0 x1 y1 C   box           l x0 y0 x1 y1 … C   line through points
     p x0 y0 x1 y1 … C   filled shape      d x y x y … C     single pixels s x y rows/of/letters   a stamp, '.' is empty
     o                   put a dark outline round everything since the last o
   A capital E R L P D S only paints where the current piece already is, for shading and stripes, and # before one cuts out.
   One clear thing each, light from the top left, at most about 24 pixels wide: the rim of the medal is round it. */
import { writeFileSync } from 'node:fs';
const PAL = {
  k: '#1b1524',
  w: '#ffffff',
  W: '#cdd5ea',
  h: '#969fbd',
  H: '#626a8c',
  j: '#3b3f5c',
  r: '#ee4f55',
  R: '#b02c46',
  q: '#ff9fb6',
  Q: '#dd6a90',
  o: '#ff9440',
  O: '#cc5e28',
  y: '#ffd552',
  Y: '#dc9a2a',
  c: '#fff3c8',
  n: '#5cc873',
  N: '#2f8a58',
  l: '#b8ec78',
  b: '#4fa2f3',
  B: '#2d66c0',
  a: '#aee6ff',
  v: '#a07cf4',
  V: '#6545b6',
  u: '#d9c6ff',
  m: '#b0703e',
  M: '#71422b',
  t: '#e8ba80',
  z: '#4a4558',
  Z: '#6b6678',
};
/* the enamel in the middle: what kind of achievement it is, or whose own */
const ENAMEL = {
  finds: '#7a4fc0',
  food: '#c4574a',
  play: '#2f8a86',
  work: '#3f5fa8',
  together: '#b0508a',
  grown: '#7a3550',
  cobble: '#5f468a',
  rollo: '#2f7a4c',
  bruno: '#8f5a36',
  gus: '#a04a60',
  moby: '#1f6d94',
  brick: '#7d5f43',
  nimbo: '#3f4c94',
  nook: '#55525e',
};
/* what everybody can earn. '*' is gold from the start */
const SHARED = {
  finds: {
    'first-secret':
      'e 15.5 18 7.4 8 q; #r 0 0 31 14; #p 8 15 10 18 13 15 8 14; #p 13 15 15.5 18 18 15 13 14; #p 18 15 21 18 23 15 18 14; E 19 19 4.6 7 Q; E 13 18.5 6 6.4 q; R 7 20 24 21 w; R 20 20 24 21 W; R 7 23 24 23 v; D 11 18 q; o; s 10 4 .....yy...../.....yy...../....yyyy..../yyyyyyyyyyyy/.yycyyyyyyY./..ycyyyyyY../..yyyyyyYY../..yyyYYyyY../.yyY....YYy.; o',
    'half-secrets':
      'l 21 21 26 26 m; l 22 21 26 25 m; l 21 22 25 26 M; o; e 14 14 9 9 y; E 15 15 8.4 8.4 Y; E 13.6 13.6 8.4 8.4 y; e 14 14 6.8 6.8 b; E 13 12.6 5.6 5.4 a; o; e 14 14.4 3.8 5 q; R 10 13 18 14 w; R 14 9 18 20 Q; R 14 13 18 14 W; R 10 17 18 17 v; o',
    'all-secrets':
      '*e 15.5 14 9.4 10 m; #e 15.5 15 7 8.6; #r 0 16 31 31; o; e 10.4 14 3.4 4.6 q; E 9.4 12.6 1 1.4 w; R 6 15 14 16 v; o; e 20.8 14 3.4 4.6 b; E 19.8 12.6 1 1.4 w; R 17 15 25 16 l; o; e 15.5 13 3.9 5.4 y; E 17.6 14 2.6 5 Y; E 14.2 11 1.1 1.7 c; o; p 6 17 25 17 22 26 9 26 t; R 6 17 25 18 c; D 9 20 13 20 17 20 21 20 11 22 15 22 19 22 10 24 14 24 18 24 21 24 m; P 21 19 25 19 22 26 19 26 m; o',
  },
  food: {
    'fed-1':
      'e 15 16 10 10 t; E 17 18 9 9 m; E 14 15 9 9 t; E 10 11 2.4 2 c; #e 24 8 5 4.6; #e 18.6 5.6 2 2; r 11 14 12 15 M; r 8 18 9 19 M; r 17 12 18 13 M; r 17 18 18 19 M; r 12 21 13 22 M; r 22 16 23 17 M; D 11 14 8 18 17 12 17 18 12 21 22 16 z; o; d 24 7 27 10 26 5 t',
    'fed-50':
      'e 9.6 12 4.6 4.6 w; e 15.5 9 5.8 5 w; e 21.6 12 4.6 4.6 w; r 10 12 21 24 w; E 23.4 14 3.4 4 W; R 19 14 21 24 W; L 12 14 12 18 W; L 16 14 16 18 W; R 10 20 21 24 r; R 19 20 21 24 R; R 10 20 21 20 q; o',
    menu: 'e 15.5 19 9.6 10.4 h; #r 0 20 31 31; E 14 18 8 9.4 W; E 11 14.4 2.4 4 w; R 6 19 25 19 h; r 14 6 17 8 y; R 17 6 17 8 Y; o; r 4 21 27 23 y; R 19 21 27 23 Y; R 5 21 12 21 c; o; l 10 26 21 26 W',
  },
  play: {
    things:
      'l 10 9 10 16 W; e 10 8 4.4 4.4 r; E 8.6 6.6 1.3 1.3 q; o; s 15 5 .....y..../....yy..../....yyy.../yyyyyyyyyy/.yycyyyyY./..yyyyyY../..yyyyyY../.yyyYYyyY./.yY....YY.; o; r 7 16 24 26 t; R 19 16 24 26 m; R 7 16 24 17 M; R 13 18 16 21 c; o; p 3 17 6 16 8 20 5 21 c; p 28 17 25 16 23 20 26 21 t; o',
    'tap-100':
      'p 12 21 11 16 13 11 17 7 22 4 25 5 26 9 24 14 20 19 15 21 q; P 26 8 24 14 20 19 14 22 18 14 24 7 Q; #d 12 14 13 14 12 18 24 13 23 13 21 17 20 17 18 6; L 13 21 16 16 20 11 24 6 w; o; l 7 27 9 25 12 21 h; o; l 5 10 8 12 y; l 4 16 8 16 y; l 9 5 11 8 y; l 23 21 26 23 y; l 18 24 20 27 y',
    'play-10':
      'e 18 14 8.6 8.6 w; P 18 14 18 4 28 4 28 10 r; P 18 14 27 16 26 24 20 24 y; P 18 14 14 23 8 22 8 15 b; P 18 14 9 11 10 5 14 4 n; E 18 14 1.8 1.8 w; E 13.6 9.6 1.4 1.4 w; D 23 21 24 20 25 19 22 22 21 22 Y; o; l 3 19 7 18 c; l 5 24 9 21 c; l 10 27 12 25 c',
    'wake-10':
      'l 9 24 7 27 h; l 22 24 24 27 h; o; e 9.4 8 3.8 3.4 y; E 8.6 7 1.6 1.2 c; e 21.6 8 3.8 3.4 y; E 22.6 9 2 1.6 Y; o; r 14 4 17 5 h; r 15 6 16 7 h; o; e 15.5 16.5 9 9 r; E 17 18 8.4 8.4 R; E 14.6 15.6 8.2 8.2 r; e 15.5 16.5 6.8 6.8 w; E 17 18 6 6 W; E 14.8 15.8 5.8 5.8 w; r 15 12 16 17 k; r 17 16 19 17 k; D 15 10 16 10 15 23 16 23 9 16 9 17 22 16 22 17 h; o',
    wardrobe:
      '*l 15 8 15 6 18 5 18 3 15 2 13 3 W; o; l 15 8 6 12 W; l 16 8 25 12 W; o; p 11 9 13 11 18 11 20 9 28 14 25 19 22 18 22 26 9 26 9 18 6 19 3 14 b; P 20 9 28 14 25 19 22 18 22 26 19 26 19 11 B; L 11 9 13 11 18 11 20 9 a; L 9 16 9 25 a; R 9 20 22 22 y; R 19 20 22 22 Y; o',
    coins:
      'e 15.5 10 6.6 6.6 y; E 17 11.6 6 6 Y; E 14.8 9.2 5.6 5.6 y; E 12.6 6.8 2 1.6 c; R 15 7 16 13 Y; R 13 7 15 7 Y; o; r 5 21 14 26 y; R 5 23 14 23 Y; R 5 26 14 26 Y; R 5 21 8 21 c; R 5 24 8 24 c; o; r 17 18 26 26 y; R 17 20 26 20 Y; R 17 23 26 23 Y; R 17 26 26 26 Y; R 17 18 20 18 c; R 17 21 20 21 c; R 17 24 20 24 c; o; d 24 5 24 7 23 6 25 6 c; d 24 6 w',
  },
  work: {
    'crew-5':
      'e 9 14 3.6 4 n; r 6 14 12 19 n; e 22 14 3.6 4 b; r 19 14 25 19 b; r 8 13 8 14 k; r 10 13 10 14 k; r 21 13 21 14 k; r 23 13 23 14 k; o; e 15.5 11.5 4.4 4.6 y; r 12 11 19 18 y; r 14 10 14 12 k; r 17 10 17 12 k; r 15 13 16 13 R; o; e 10.6 20 4 4 r; r 7 20 14 25 r; r 9 19 9 20 k; r 12 19 12 20 k; R 14 18 14 25 R; o; e 20.4 20 4 4 v; r 17 20 24 25 v; r 19 19 19 20 k; r 22 19 22 20 k; R 24 18 24 25 V; o',
    'answers-100':
      'r 12 6 26 16 b; r 13 5 25 17 b; p 20 17 25 17 25 21 b; R 24 7 26 21 B; o; r 5 11 19 21 w; r 6 10 18 22 w; p 7 22 12 22 7 26 w; R 6 21 18 22 W; o; l 9 16 11 18 15 14 N; l 9 15 11 17 15 13 n; l 9 17 11 19 15 15 n',
    'days-7':
      'r 6 8 25 25 w; R 6 8 25 12 r; R 6 8 25 8 q; R 6 24 25 25 W; R 24 13 25 25 W; o; r 10 5 11 10 h; r 20 5 21 10 h; o; s 9 14 rr.rr.rr.rr.r/rr.rr.rr.rr.r/............./rr.rr......../rr.rr......../............./rr.........../rr...........; l 15 20 17 22 22 17 n; l 15 21 17 23 22 18 N',
  },
  grown: {
    grown:
      '*r 7 6 24 8 y; r 6 6 7 12 y; r 24 6 25 12 y; r 7 12 9 14 y; r 22 12 24 14 y; #r 8 9 9 11; #r 22 9 23 11; o; r 10 5 21 15 y; r 11 16 20 17 y; r 14 18 17 21 y; R 19 5 21 17 Y; R 11 6 12 13 c; o; r 10 22 21 25 M; R 10 22 21 22 m; r 13 23 18 24 y; o; s 13 8 ..ww../wwwwww/.wwww./.w..w.',
  },
  together: {
    'party-5':
      'p 15 6 17 6 24 25 8 25 v; P 12 14 18 12 20 16 10 20 y; P 8 25 9 22 21 18 23 22 14 25 r; P 17 6 24 25 20 25 V; P 16.5 13 19 12 21 16 18.4 17 Y; P 19 19 22 18 23 22 20 23 R; o; e 15.5 5.4 3 2.6 y; E 14.6 4.6 1 1 c; o; r 6 7 7 8 q; r 23 5 24 6 l; r 5 15 6 16 a; r 26 13 27 14 o; r 22 11 22 11 w; r 9 11 9 11 a; l 25 19 27 18 q; l 4 21 6 22 y',
    friend:
      's 13 4 ..qqq...qqq../.qqqqq.qqqqq./qqwwqqqqqqqqq/qqwqqqqqqqqqQ/qqqqqqqqqqqqQ/qqqqqqqqqqqqQ/.qqqqqqqqqqQ./..qqqqqqqqQ../...qqqqqqQ.../....qqqqQ..../.....qqQ...../......Q......; o; s 4 12 ...rrr...rrr.../..rrrrr.rrrrr../.rrwwrrrrrrrrr./.rwwrrrrrrrrrR./.rwrrrrrrrrrrR./.rrrrrrrrrrrRR./.rrrrrrrrrrrRR./..rrrrrrrrrRR../...rrrrrrrRR.../....rrrrrRR..../.....rrrRR...../......rRR....../.......R.......; o',
    stage:
      'p 12 14 19 14 17 26 14 26 h; R 17 14 20 26 H; R 12 14 20 15 y; o; r 10 13 21 15 y; R 18 13 21 15 Y; o; e 15.5 8.5 5.4 5 W; E 17 10 4.6 4 h; E 14.6 7.6 4 3.6 W; D 13 6 15 6 17 6 12 8 14 8 16 8 18 8 13 10 15 10 17 10 H; E 13 5.6 1.2 .8 w; o; s 4 5 .y./yyy/.y.; s 24 7 .y./yyy/.y.; s 5 18 .c./ccc/.c.; s 24 19 .c./ccc/.c.',
    photo:
      'r 11 7 20 11 h; R 18 7 20 11 H; o; r 5 10 26 24 H; R 5 10 26 11 h; R 5 22 26 24 j; R 25 12 26 24 j; o; e 15.5 17 5.8 5.8 W; E 16.6 18 5.4 5.4 h; e 15.5 17 4.2 4.2 B; E 14.6 16 3 3 b; e 15.5 17 2 2 k; r 13 14 14 15 w; o; r 21 12 23 13 y; r 7 12 8 12 r; s 21 3 ...w.../.w.w.w./..www../wwwwwww/..www../.w.w.w./...w...',
    hidden:
      'e 9 20 5 5 N; e 22 20 5 5 N; e 10 13 5 5 n; e 21 13 5 5 N; e 15.5 9.6 5.4 5 n; e 8 19 4.4 4.4 n; e 21 19.4 5 5 n; r 7 12 23 25 n; R 5 22 27 26 N; E 23.4 20 3 4 N; D 12 8 14 6 17 8 8 12 10 11 20 11 6 18 8 17 22 17 l; D 12 23 14 22 18 23 20 22 9 21 M; r 9 13 22 18 k; o; r 11 14 14 17 w; r 17 14 20 17 w; r 13 15 14 17 k; r 19 15 20 17 k; o; e 24.4 9.4 1.8 1.8 q; d 24 9 y',
    goals:
      'e 15.5 15.5 10.4 10.4 w; E 18 18 8.6 8.6 W; E 14.2 14.2 9 9 w; P 15.5 11 20 14.4 18.4 19.4 12.6 19.4 11 14.4 k; P 12 5 19 5 15.5 8 k; P 5 12 5 18 7.4 13.6 k; P 26 12 26 18 23.6 13.6 k; P 8 24 13 26 10 21.6 k; P 23 24 18 26 21 21.6 k; L 15 8 15 11 h; L 16 8 16 11 h; L 7 14 11 15 h; L 24 14 20 15 h; L 10 22 12 19 h; L 21 22 19 19 h; o',
    bowled:
      'p 19 4 22 4 23 7 22 10 25 16 24 24 17 24 16 16 19 10 18 7 w; P 22 4 23 7 22 10 25 16 24 24 21 24 22 14 W; R 17 9 24 9 r; R 17 11 24 11 r; o; e 11 19 6.6 6.6 B; E 9.8 17.8 5.4 5.4 b; E 8 15.4 1.5 1.3 a; r 11 15 12 16 k; r 14 16 15 17 k; r 11 18 12 19 k; o; l 14 4 15 7 y; l 8 6 11 9 y; l 4 11 7 12 y',
    won: 'r 7 5 8 27 W; R 8 5 8 27 h; o; p 10 6 15 5 20 7 26 5 26 17 20 19 15 17 10 18 w; R 10 4 13 7 k; R 18 4 21 7 k; R 14 8 17 11 k; R 22 8 26 11 k; R 10 12 13 15 k; R 18 12 21 15 k; R 14 16 17 19 k; R 22 16 26 19 k; o; e 7.5 5 1.8 1.8 y; o',
    saves:
      'r 8 8 10 17 o; r 12 5 14 17 o; r 16 5 18 17 o; r 20 7 22 17 o; p 23 16 25 12 27 13 26 18 22 22 o; r 8 14 22 21 o; R 20 7 22 21 O; R 12 5 12 12 c; R 8 8 8 13 c; R 16 5 16 12 c; R 11 14 19 19 c; R 13 16 17 17 o; o; r 9 23 21 26 b; R 18 23 21 26 B; R 9 24 21 24 w; o',
    band: 'l 6 5 13 12 t; l 7 5 14 12 m; l 25 5 18 12 t; l 24 5 17 12 m; e 6 5 1.4 1.4 c; e 25 5 1.4 1.4 c; o; e 15.5 14 9.8 4 W; r 6 14 25 22 r; e 15.5 22 9.8 4 r; R 21 13 26 27 R; E 15.5 14 9.8 4 W; E 15.5 13.8 8 2.8 w; L 7 17 11 24 15 18 20 24 24 17 y; L 6 21 10 25 15 26 21 25 25 21 y; o',
    tower:
      'r 8 19 23 26 b; R 20 19 23 26 B; r 12 21 13 23 k; r 18 21 19 23 k; r 15 24 16 24 k; o; r 10 12 21 18 r; R 19 12 21 18 R; r 13 14 13 15 k; r 17 14 17 15 k; o; r 12 6 19 11 y; R 18 6 19 11 Y; r 14 8 14 9 k; r 17 8 17 9 k; o; l 15 2 15 5 W; p 16 1 20 2 16 4 n; o',
    heroes:
      'p 20 17 26 20 28 26 23 24 18 27 17 18 r; P 22 17 28 26 23 24 20 19 R; o; p 4 10 9 7 15.5 10 22 7 27 10 26 17 21 20 15.5 16 10 20 5 17 v; P 22 7 27 10 26 17 21 20 17 17 23 15 24 9 V; L 5 10 9 8 15 11 22 8 u; e 10.4 13.4 2.6 2.4 w; e 20.6 13.4 2.6 2.4 w; o; s 13 2 ..y../.yyy./yyyyy/.yyy./.y.y.; o; d 5 23 9 25 27 6 4 5 c',
    story:
      'p 4 9 14 10 15.5 12 17 10 27 9 27 24 17 24 15.5 26 14 24 4 24 B; o; p 6 7 13 8 15 10 15 23 13 22 6 21 w; p 25 7 18 8 16 10 16 23 18 22 25 21 w; P 16 10 18 9 18 22 16 23 W; R 15 10 15 23 h; L 8 11 12 12 h; L 8 14 12 15 h; L 8 17 12 18 h; o; s 18 11 ..y../..y../yyyyy/.yyy./.y.y.',
    campfire:
      'l 6 25 24 20 m; l 6 26 25 21 M; l 7 20 25 25 m; l 6 21 25 26 M; e 6 25.4 1.4 1.4 t; e 25 25.4 1.4 1.4 t; o; p 15 3 17 8 21 11 23 17 20 22 11 22 8 17 10 12 12 13 13 8 r; P 15 8 17 12 20 15 20 20 17 22 13 22 11 18 13 15 o; P 15.5 13 18 17 17.6 21 13.6 21 13 18 y; D 15 19 16 19 15 20 16 20 c; o; d 7 10 24 8 21 5 9 6 o',
  },
};
/* what only one of them has */
const OWN = {
  cobble: {
    movies:
      'r 5 14 26 25 j; R 5 23 26 25 k; R 24 14 26 25 k; r 8 17 16 17 h; r 8 20 13 20 h; r 19 17 23 20 y; o; p 4 9 25 4 26 8 5 13 w; P 7 8 11 7 9 12 5 13 k; P 15 7 19 6 17 10 13 11 k; P 23 5 26 4 26 8 21 9 k; o; e 6 12.6 1.4 1.4 y',
    'lava-10':
      'r 20 13 25 22 h; #r 22 15 23 20; o; r 7 11 21 25 Z; R 18 11 21 25 z; R 7 11 8 25 h; r 7 11 21 12 y; R 7 13 9 16 o; R 12 13 14 19 o; R 13 13 13 18 y; R 17 13 18 15 o; o; p 11 9 13 4 15 6 16 9 r; P 12 9 13 6 14 9 y; o; d 19 7 19 6 o; d 9 6 y',
    'marsh-5':
      'l 27 4 6 20 m; l 28 5 7 21 M; o; p 11 8 17 4 23 12 17 17 w; P 18 5 23 12 17 17 15 14 20 11 W; P 11 9 17 17 23 12 21 10 17 13 14 9 t; D 15 12 17 14 19 13 M; o; p 14 17 16 20 19 18 20 23 17 27 9 27 6 24 7 20 10 22 12 18 r; P 14 20 16 23 18 23 16 27 10 27 9 24 12 24 o; E 13 26 2.4 1.8 y; o',
    'pebble-5':
      'e 14 20 10 6.4 h; E 12.6 18.2 8 4.6 W; E 14.6 22 9.6 4.4 h; E 10 16.6 2.4 1.2 w; L 6 24 11 26 18 26 23 23 H; l 8 20 9 21 11 21 12 20 k; l 16 20 17 21 19 21 20 20 k; d 7 23 21 22 q; d 14 23 k; o; s 21 3 wwwww/...ww/..ww./.ww../wwwww; s 17 9 www/.w./www',
    'cairn-3':
      'e 15.5 23.4 10 3.4 h; E 13 22 6 1.4 W; L 6 25 25 25 H; o; e 15 17 7.4 3.2 Z; E 13 15.8 4 1.2 h; L 9 19 21 19 z; o; e 16.5 11.4 5.4 2.6 h; E 15 10.4 3 1 W; L 12 13 21 13 H; o; e 15.5 6.6 3.4 2.4 W; E 14.6 5.8 1.4 .8 w; L 13 8 18 8 h; o; s 22 15 .nn/nln/nn.; l 21 17 21 18 N',
    thrown:
      'p 28 3 25 13 19 21 8 13 17 5 r; P 26 4 22 13 17 18 10 14 18 7 o; P 24 6 19 13 15 16 12 13 y; o; e 11 19.5 7.4 7.4 h; E 9.8 18 5.8 5.8 W; E 13.4 22 5 4.6 h; L 5 18 8 20 8 22 11 24 o; L 11 14 12 17 15 18 15 21 o; D 8 20 12 17 y; e 8 15.6 1.2 1 w; o; d 5 6 26 22 w; d 9 5 23 25 u',
  },
  rollo: {
    hats: 'e 15.5 17 9.4 9 r; #r 0 21 31 31; P 12.4 6 18.6 6 20 21 11 21 y; R 21 7 25 21 b; L 8 14 10 10 q; r 5 21 26 23 B; R 5 21 26 21 b; o; r 15 7 16 8 H; r 5 4 14 6 a; R 5 6 14 6 b; r 17 4 26 6 q; R 17 6 26 6 Q; o; r 15 4 16 6 y; o',
    hat: 'p 10 4 12 4 14 14 9 14 w; P 11 6 12 6 13 13 11 13 q; p 18 4 20 3 21 14 16 14 w; P 18 6 19 5 19 13 17 13 q; o; r 5 14 26 15 H; R 8 14 23 15 k; o; r 8 16 23 26 j; R 21 16 23 26 k; R 8 16 9 26 H; R 8 18 23 20 r; R 21 18 23 20 R; o; s 24 5 .y./yyy/.y.; d 5 9 7 7 y',
    'coffee-10':
      'r 21 14 26 22 w; #r 23 16 24 20; o; r 6 12 21 25 w; R 18 12 21 25 W; R 7 12 20 13 M; r 11 16 16 21 n; R 15 16 16 21 N; o; l 10 9 11 7 10 5 11 3 w; l 16 9 17 7 16 5 17 3 w',
    'fish-1':
      'e 15 17.4 8.4 6.4 b; p 21 17 27 11 27 24 b; E 14 21.6 8 3 a; E 13.6 13.6 4.4 1.6 a; P 24 14 27 11 27 24 24 21 B; L 17 12 18 17 17 22 B; r 9 15 11 17 w; r 9 16 10 17 k; L 7 20 9 20 k; p 13 9 18 8 19 12 b; o; l 4 3 4 17 6 20 8 19 W; o',
    'fish-huff-5':
      'p 4 16 8 11 12 12 12 21 8 22 4 18 w; R 4 19 12 22 W; r 6 14 8 16 k; r 12 16 23 17 w; r 14 12 15 21 w; r 18 13 19 20 w; r 21 14 22 19 w; p 23 16 27 11 27 22 w; R 13 17 27 22 W; o; l 14 3 12 5 14 7 a; s 20 4 rr.rr/.rrr./rr.rr',
    colours:
      'e 15.5 16 11 9.8 m; E 14.8 15 10.4 8.8 t; #e 19 20.6 2 1.8; o; e 9 12.4 2 2 r; e 15.5 9.6 2 2 y; e 22 12.6 2 2 n; e 8.6 18.6 2 2 b; e 13.4 22 2 2 v; d 8 12 15 9 21 12 8 18 13 21 w',
  },
  bruno: {
    'baths-10':
      'r 5 15 26 25 t; R 5 15 26 15 c; L 9 16 9 25 m; L 14 16 14 25 m; L 19 16 19 25 m; R 22 16 26 25 m; R 5 18 26 18 H; R 5 22 26 22 H; o; e 9 12.6 4 3.4 w; e 16 11 4.8 4.4 w; e 22.6 13 3.4 2.8 w; r 7 13 24 14 w; E 18 13.6 7 1.4 a; o; e 9 5.6 2 2 a; d 8 5 w; e 23 6 1.7 1.7 a; d 22 5 w; e 15 4 1 1 a',
    'tea-10':
      'e 15.5 13 11 11.4 b; #r 0 0 31 12; r 5 12 26 14 w; R 7 12 24 13 l; R 22 14 27 26 B; D 8 17 9 18 10 17 13 17 14 18 15 17 18 17 19 18 20 17 w; r 11 24 20 26 B; o; l 10 9 11 7 10 5 11 3 w; l 15 10 16 8 15 6 16 4 w; l 20 9 21 7 20 5 21 3 w',
    'pups-5':
      'e 15.5 15 10.6 11 M; #e 15.5 15.4 8.6 9; #r 0 16 31 31; o; e 11 14.6 4 4 t; r 7 14 14 18 t; r 8 10 9 11 m; r 9 13 10 14 k; r 13 13 13 14 k; r 11 15 12 15 M; o; e 20 14.6 4 4 m; r 17 14 24 18 m; r 22 10 23 11 M; r 18 13 18 14 k; r 21 13 22 14 k; r 19 15 20 15 M; o; p 5 18 26 18 24 26 7 26 t; R 4 18 27 19 c; D 8 21 12 21 16 21 20 21 24 21 10 23 14 23 18 23 22 23 9 25 13 25 17 25 21 25 m; P 23 19 27 19 24 26 21 26 m; o',
    'sit-5':
      'r 20 5 23 8 M; r 7 6 9 8 M; o; e 15.5 14.6 9.6 8.4 m; r 6 13 25 21 m; e 15.5 21 9.6 5 m; E 13 9.4 6 2.4 t; R 23 8 26 26 M; o; r 9 13 12 14 k; r 19 13 22 14 k; r 12 17 19 22 M; r 13 16 18 23 M; r 13 18 14 19 k; r 17 18 18 19 k; r 14 21 17 21 k; d 8 18 9 18 22 18 23 18 q',
    thrown:
      'e 15.5 14 10.6 10.4 W; E 17 15.6 9.8 9.4 h; e 15.5 14 8.6 8.4 B; o; r 19 7 21 9 M; r 10 7 12 9 M; e 15.5 14.6 6.4 6 m; E 14 10.8 4 1.4 t; r 11 13 13 13 k; r 18 13 20 13 k; r 13 16 18 19 M; d 14 17 17 17 k; L 8 11 10 8 w; r 9 24 22 26 h; R 9 24 22 24 W; r 12 25 13 25 r; r 15 25 16 25 y; r 18 25 19 25 n; o',
    movies:
      's 4 3 ...........yy.........../...........yy.........../..........yyyy........../..........ycyy........../.........yycyyY........./.........ycyyyY........./yyyyyyyyyyyyyyyyyyyyyyyy/.yyccyyyyyyyyyyyyyyyyyY./..yyyyyyyyyyyyyyyyyyYY../...yyyyyyyyyyyyyyyyYY.../....yyyyyyyyyyyyyyYY..../.....yyyyyyyyyyyyYY...../.....yyyyyyyyyyyyYY...../.....yyyyyyyyyyyyYY...../....yyyyyyyyyyyyyyYY..../....yyyyyyyyyyyyyyYY..../....yyyyyyyYYyyyyyYY..../...yyyyyyYY..YYyyyyYY.../...yyyyYY......YYyyYY.../...yyYY..........YYYY...; o; r 8 11 23 11 k; r 9 12 14 15 k; r 17 12 22 15 k; r 10 12 11 13 a; r 18 12 19 13 a; r 14 18 17 18 k',
    furs: 'r 6 6 22 12 q; R 6 6 22 7 w; R 6 11 22 12 Q; R 20 6 22 12 Q; r 5 7 5 11 h; r 23 7 23 11 h; o; l 24 9 26 9 26 15 14 15 14 18 h; o; r 13 18 15 27 m; R 15 18 15 27 M; o; r 7 13 8 17 q; r 11 13 11 15 q; r 19 13 20 15 q',
    hats: 'e 15.5 8 4.6 4 y; #r 0 9 31 31; R 10 7 21 8 b; r 9 9 22 10 y; R 16 9 22 10 Y; o; e 15.5 19 7.6 7.4 y; #r 0 21 31 31; E 12.6 14.6 1.8 2.4 c; R 20 12 24 21 Y; R 7 18 24 20 r; R 20 18 24 20 R; o; r 3 21 28 24 y; r 5 24 26 25 y; R 3 24 28 25 Y; R 5 21 12 21 c; o',
  },
  gus: {
    'honk-25':
      'e 12 10.5 5.8 5.4 w; r 8 12 14 26 w; E 11 8 3 2 w; R 13 15 14 26 W; R 14 13 17 15 W; r 7 21 15 23 r; R 12 21 15 23 R; o; p 16 9 18 7 25 6 26 8 24 10 17 12 o; P 17 11 24 9 26 8 26 10 17 12 O; o; p 16 14 21 15 24 18 22 19 16 16 o; P 17 16 22 18 24 18 22 19 16 17 O; o; r 11 8 12 10 k; d 11 8 w; r 18 13 20 13 r; l 27 13 29 13 y; l 27 3 28 2 y; l 26 21 28 23 y',
    'shoes-5':
      'p 5 9 12 9 15 14 23 17 27 20 27 23 5 23 r; P 5 9 9 9 9 23 5 23 R; P 21 17 27 20 27 23 21 23 w; L 13 14 16 12 w; L 15 16 18 14 w; L 17 18 20 16 w; R 5 9 12 10 w; P 9 19 15 18 18 21 9 21 y; o; r 4 24 27 26 W; R 4 24 27 24 w; o',
    'eggs-5':
      'e 15.5 12 6.4 6.4 y; E 13.6 8.8 2 1.4 c; r 12 11 13 13 k; r 18 11 19 13 k; d 12 11 18 11 w; r 14 13 17 14 o; D 14 14 17 14 O; l 15 4 14 3 y; l 16 5 18 3 y; o; e 15.5 18.6 8.8 8.4 w; #r 0 0 31 16; #p 7 16 9 19 12 16; #p 12 16 15 19 18 16; #p 18 16 21 19 24 16; E 19.6 22 5 5 W; E 13 20 6 5.6 w; D 10 22 11 22 18 23 14 25 20 20 q; o',
    'keys-5':
      'e 15.5 9 6 6 y; E 17.4 11 4.6 4.6 Y; E 15 8.4 5.2 5.2 y; E 12.6 5.6 1.5 1.2 c; r 14 14 16 25 y; R 16 15 16 25 Y; r 17 15 20 16 y; r 17 18 19 19 y; #e 15.5 8.5 2.2 2.2; o; p 3 27 7 23 12 21 19 21 24 23 28 27 M; L 7 23 12 21 19 21 24 23 m; D 9 25 14 24 20 25 24 26 12 26 t; o; d 6 6 25 6 24 14 7 14 c',
    thrown:
      'p 15 2 18 7 24 4 23 10 29 11 25 16 29 22 22 21 20 28 15 24 9 28 9 22 2 21 6 16 2 11 8 10 7 4 13 7 r; P 15 5 18 9 22 7 21 12 26 13 22 16 25 20 20 19 18 25 15 21 10 25 11 19 6 19 9 15 6 12 11 12 10 7 14 9 y; o; e 15.5 14.6 7 6.4 w; E 17.4 16.6 5.6 5 W; E 14.8 13.8 5.8 5.2 w; d 11 11 13 11 12 12 11 13 13 13 18 11 20 11 19 12 18 13 20 13 k; o; e 15.5 17 2.6 1.4 o; R 13 18 18 18 O; o',
    trouble:
      'p 14 26 14 16 12 12 13 7 17 4 22 5 24 9 23 14 21 17 21 26 w; R 19 14 24 26 W; R 19 5 24 9 W; R 0 8 31 11 k; o; p 25 8 28 6 26 10 28 13 25 11 k; r 14 9 16 10 w; r 14 9 15 10 k; r 19 9 21 10 w; r 19 9 20 10 k; o; p 13 13 13 16 8 17 7 15 o; P 13 15 8 15 8 17 13 16 O; o; p 4 3 7 4 8 7 8 14 4 14 W; L 4 4 4 14 w; o; r 5 15 7 21 m; R 7 15 7 21 M; o',
    feathers:
      'p 4 7 7 7 12 14 12 20 8 18 4 12 y; P 7 7 12 14 12 20 10 17 Y; L 5 8 11 20 c; o; p 27 7 24 7 19 14 19 20 23 18 27 12 b; P 27 7 27 12 23 18 19 20 22 15 B; L 26 8 20 20 a; o; p 15 3 17 3 20 8 20 15 16 20 15 20 11 15 11 8 w; P 17 3 20 8 20 15 16 20 16 6 W; L 15 5 15 22 h; o; l 11 21 14 26 h; l 20 21 17 26 h; l 15 21 15 27 h; l 16 21 16 27 H; o',
    hats: 'e 15.5 12 11.4 7 w; #r 0 16 31 31; E 11 8.6 4 1.8 w; R 21 5 27 16 W; o; r 7 16 24 21 w; R 7 18 24 19 B; R 7 21 24 21 y; R 21 16 24 17 W; o; s 13 6 ..y.../.yyy../..y.../y.y.y./.yyy../..y...; l 24 21 26 26 B; l 22 21 23 26 B; l 23 21 24 25 b; o',
  },
  moby: {
    'spout-25':
      'e 13.5 20.5 9.8 6 b; p 21 19 24 13 28 11 28 16 24 22 b; E 12 24.4 9 3 W; E 13 16.6 5 1.2 a; r 8 19 9 20 k; L 4 22 7 23 9 22 k; o; r 12 9 13 13 a; l 12 8 9 5 7 6 6 8 a; l 13 8 16 5 18 6 19 8 a; l 12 7 9 4 a; l 13 7 16 4 a; r 12 6 13 9 w; o; d 6 11 19 11 10 11 a',
    'krill-10':
      'e 16 11 8 7 q; E 18 13 7 6 Q; E 15 10 6.6 5.6 q; #e 14 13.6 4 3.6; #r 0 14 13 31; #r 0 11 9 31; L 14 4 14 8 Q; L 18 4 17 9 Q; L 22 7 19 11 Q; L 24 12 20 12 Q; r 7 9 10 11 q; r 9 8 9 9 k; l 7 8 5 5 4 5 r; l 6 9 3 9 r; o; e 15.5 16.4 10.6 10 a; #r 0 0 31 16; R 5 16 26 18 w; R 21 18 26 27 b; r 11 26 20 27 b; D 8 21 10 22 12 21 14 22 16 21 18 22 B; o',
    'bottles-5':
      'r 11 12 21 26 n; p 14 7 18 7 18 9 21 13 11 13 14 9 n; R 13 14 19 24 c; R 19 12 21 26 N; L 12 13 12 24 l; D 15 16 17 16 15 18 16 18 17 18 15 20 17 20 16 22 m; R 17 14 19 24 t; o; r 14 3 18 6 m; R 17 3 18 6 M; o; l 4 24 6 22 8 24 a; l 24 24 26 22 28 24 a; s 5 8 .w./www/.w.',
    'clams-5':
      'e 15.5 13 11 9.4 u; #r 0 15 31 31; L 15 4 15 15 v; L 16 4 16 15 v; L 9 5 13 15 v; L 22 5 18 15 v; L 5 10 10 15 v; L 26 10 21 15 v; #d 12 4 19 4 6 8 25 8; o; r 6 15 25 18 j; r 7 17 24 18 Q; o; e 15.5 19.6 11 6.6 u; #r 0 0 31 18; R 21 19 27 27 v; L 15 20 15 26 v; L 9 20 11 25 v; L 22 20 20 25 V; o; e 15.5 16 3.4 3.4 w; E 16.8 17.4 2 1.8 W; o; d 14 14 w; s 23 2 .w./www/.w.',
    hats: 'p 4 19 6 12 11 13 14 6 17 6 20 13 25 12 27 19 28 23 3 23 j; L 4 19 6 12 11 13 14 6 17 6 20 13 25 12 27 19 y; R 3 22 28 23 y; R 20 22 28 23 Y; o; s 12 11 .wwwww./wwwwwww/wkkwkkw/wwwkwww/.wwwww./.w.w.w.; l 9 19 12 17 w; l 22 19 19 17 w',
    bath: 'e 15.5 20.5 10.4 6 y; p 20 18 28 13 26 23 y; E 17 24 9 2.8 Y; E 18.6 19.6 4 2.4 Y; e 11.4 11 5.8 5.8 y; E 10 7.6 2 1.2 c; r 10 14 15 18 y; r 10 9 11 11 k; d 10 9 w; o; r 3 12 6 13 o; r 4 14 6 14 O; o; l 4 27 7 26 10 27 13 26 16 27 19 26 22 27 25 26 a',
    thrown:
      'e 17 15 10.6 10.6 y; E 19.6 18 8 7.6 Y; E 16.4 14.4 9 8.6 y; #e 11 11 9.6 9.6; o; e 12 13 7 4.8 b; p 17 11 19 6 23 6 22 11 18 16 b; E 11 16.2 6.4 2.2 W; r 8 11 9 12 k; L 5 14 8 15 k; D 11 9 13 9 a; o; d 5 5 26 5 5 23 w; d 14 4 25 26 u; s 7 19 .w./www/.w.',
    inside:
      'e 15.5 15.5 12 11.4 R; e 15.5 22 8.4 3.6 q; E 15.5 23 6 1.6 Q; o; l 15 6 15 17 M; p 17 6 23 14 17 14 w; P 20 10 23 14 17 14 17 13 W; p 14 8 14 14 9 14 W; p 7 17 24 17 21 21 10 21 m; R 7 17 24 17 t; R 7 20 24 21 M; o; p 4 9 9 5 9 9 w; p 11 4 14 4 12 7 w; p 18 4 21 5 18 7 w; p 23 6 27 9 23 9 w; p 6 24 10 27 10 23 w; p 21 27 25 24 21 23 w',
    kinds:
      'e 15.5 18 11.4 12 r; e 15.5 18 9.6 10.2 o; e 15.5 18 7.8 8.4 y; e 15.5 18 6 6.6 n; e 15.5 18 4.2 4.8 v; #e 15.5 18 2.4 3; #r 0 18 31 31; o; p 4 18 7 16 10 18 13 16 16 18 19 16 22 18 25 16 27 18 26 24 21 27 10 27 5 24 b; R 4 22 27 27 B; L 4 18 7 16 10 18 13 16 16 18 19 16 22 18 25 16 27 18 a; D 8 21 9 21 15 21 16 21 21 21 22 21 12 24 18 24 a; o',
  },
  brick: {
    'click-25':
      'p 13 27 13 22 7 19 4 14 5 8 9 4 12 3 11 8 12 12 15 16 18 13 19 9 17 5 21 4 26 8 27 14 24 19 19 22 19 27 o; P 27 13 24 19 19 22 19 27 13 27 13 23 18 20 23 15 25 9 O; E 7.4 10.4 1.4 3 t; D 13 12 14 14 17 12 18 10 M; R 12 24 20 24 M; o; l 15 5 15 8 w; l 13 1 14 2 w; l 17 1 16 2 w',
    'lump-5':
      'e 14 19 9.6 6.6 o; e 11 13.6 6 5.6 o; e 19.6 16 5 5 o; E 16 22.6 8.6 3 O; E 21.6 18 3 4 O; E 9.6 11 2.4 1.8 t; L 14 15 16 17 19 16 O; r 9 15 10 16 k; r 14 15 15 16 k; o; e 24 7 2.2 2 o; o; l 20 10 21 9 t; d 27 11 5 8 o',
    'bricks-10':
      'r 4 20 14 26 r; R 4 25 14 26 R; R 4 20 14 20 q; o; r 16 20 27 26 r; R 16 25 27 26 R; R 16 20 27 20 q; o; r 9 13 21 19 r; R 9 18 21 19 R; R 9 13 21 13 q; o; r 11 6 13 12 b; r 18 6 20 12 b; r 12 8 19 9 b; R 20 6 20 12 B; o; r 10 10 21 12 y; R 10 12 21 12 Y; o',
    'cactus-5':
      'e 15.5 9 4 4.6 n; r 12 9 19 21 n; r 5 11 8 16 n; r 5 15 12 18 n; r 23 8 26 14 n; r 19 12 26 15 n; R 18 5 20 21 N; R 5 18 12 18 N; R 25 9 26 15 N; D 13 8 13 12 13 16 16 7 16 11 16 15 6 13 24 10 c; o; e 15.5 4 2.2 1.8 q; d 15 4 y; o; p 8 20 23 20 21 27 10 27 o; P 20 20 23 20 21 27 18 27 O; R 8 20 23 21 t; o',
    hats: 'e 15.5 18 9.8 10.4 y; #r 0 20 31 31; R 21 8 26 20 Y; r 13 6 18 19 y; R 17 6 18 19 Y; R 13 6 14 19 c; E 9.4 13 1.4 2.6 c; o; r 4 20 27 23 y; R 4 23 27 23 Y; R 5 20 11 20 c; o',
    thrown:
      'p 22 3 23 9 29 8 25 13 29 19 23 18 22 26 18 20 18 9 y; P 22 8 22 12 26 12 23 14 26 17 22 16 21 21 19 18 19 11 w; o; r 7 10 20 20 o; R 7 18 20 20 O; R 7 10 20 10 t; R 19 10 20 20 O; l 10 13 12 15 k; l 12 13 10 15 k; l 15 13 17 15 k; l 17 13 15 15 k; r 12 17 15 17 k; o; l 2 11 5 11 w; l 1 15 5 15 w; l 2 19 5 19 w',
    museum:
      'p 4 11 15 4 16 4 27 11 c; R 4 10 27 11 t; P 19 6 27 11 22 11 t; e 15.5 8 1.4 1.4 r; o; r 6 13 9 22 c; r 14 13 17 22 c; r 22 13 25 22 c; R 8 13 9 22 t; R 16 13 17 22 t; R 24 13 25 22 t; o; r 4 23 27 26 c; R 4 25 27 26 t; o',
    glazes:
      'p 11 4 20 4 18 8 23 14 23 20 19 26 12 26 8 20 8 14 13 8 w; R 8 13 23 14 b; L 9 17 12 20 15 17 18 20 21 17 22 18 b; L 9 18 12 21 15 18 18 21 21 18 B; R 10 23 21 24 B; P 20 4 18 8 23 14 23 20 19 26 17 26 20 18 19 12 16 8 18 4 W; R 20 13 23 14 B; R 11 4 20 4 b; o',
  },
  nimbo: {
    'drizzle-25':
      'e 9 12.4 5 4.8 W; e 16 9.4 6.6 6 W; e 22.4 12.6 4.6 4.4 W; r 8 12 23 16 W; E 14 6.8 4 2.8 w; E 8 10.8 2 1.6 w; R 4 15 28 17 h; r 12 11 13 12 k; r 18 11 19 12 k; r 15 13 16 13 k; o; l 9 20 8 22 a; l 15 20 14 22 a; l 21 20 20 22 a; l 12 24 11 26 b; l 18 24 17 26 b; l 24 24 23 26 b',
    'cookies-10':
      'e 13 14 9.4 9.4 t; E 15 16 8.2 8.2 m; E 12.2 13 8.2 8.2 t; E 9 9 2 1.4 c; r 9 11 10 12 M; r 15 8 16 9 M; r 14 14 15 15 M; r 8 17 9 18 M; r 19 13 20 14 M; o; e 21.6 21 6 6 n; E 23 22.6 5 4.8 N; E 20.6 20 4.8 4.8 n; o; l 18 21 20 23 25 18 w; l 18 22 20 24 25 19 w',
    'plant-5':
      'l 15 11 15 20 N; l 16 11 16 20 n; e 10 16 4.4 2.4 n; E 9 15.4 2.4 1 l; e 21.4 15 4.4 2.4 N; E 20.6 14.4 2.4 1 n; o; e 15.5 4.6 2.2 2 y; e 11.6 8 2.2 2 y; e 19.4 8 2.2 2 y; e 13 11.4 2.2 2 y; e 18 11.4 2.2 2 y; e 15.5 8 2.4 2.4 m; o; p 8 20 23 20 21 27 10 27 o; P 20 20 23 20 21 27 18 27 O; R 8 20 23 21 t; o',
    'pad-5':
      'p 3 23 5 12 9 9 22 9 26 12 28 23 24 25 20 20 11 20 7 25 v; P 26 12 28 23 24 25 20 20 24 18 V; R 6 9 22 10 u; r 7 14 13 15 w; r 9 12 11 17 w; r 9 14 11 15 W; r 21 12 22 13 r; r 24 14 25 15 y; r 21 16 22 17 n; r 18 14 19 15 b; o; s 12 3 y..y..y/yy.y.yy/yyyyyyy',
    hats: 'e 8.6 20.6 4.6 4.6 b; e 15.5 18.4 6.6 6.4 b; e 23 20.6 4.6 4.6 b; r 8 19 23 25 b; R 5 24 27 26 B; E 14 14.4 3.6 1.6 a; r 11 19 13 21 w; r 18 19 20 21 w; r 12 20 13 21 k; r 19 20 20 21 k; r 14 23 17 23 k; o; r 10 2 21 11 j; R 18 2 21 11 k; R 10 8 21 10 r; R 10 2 11 7 H; r 6 12 25 13 j; o',
    thrown:
      'e 8.6 11 4.6 4.6 W; e 15 8 6.6 6 W; e 22.6 11 4.6 4.6 W; r 8 11 23 15 W; E 13.4 5.4 4 2.6 w; R 4 14 28 16 h; o; p 13 13 18 13 18 19 23 19 15.5 27 8 19 13 19 n; P 17 13 18 13 18 19 23 19 15.5 27 15.5 23 N; o',
    retro:
      'p 5 5 23 5 26 8 26 26 5 26 b; R 24 7 26 26 B; R 5 5 6 26 a; r 10 5 20 11 W; R 18 5 20 11 h; r 16 6 18 10 j; r 9 15 22 26 w; R 21 15 22 26 W; L 11 18 20 18 r; L 11 21 20 21 h; L 11 23 17 23 h; o',
    skies:
      'e 11 10 6 6 y; E 9.4 8.4 2.6 2.6 c; o; l 11 1 11 2 y; l 3 10 2 10 y; l 5 4 4 3 y; l 17 4 18 3 y; o; e 12 18 4.6 4.4 W; e 18 15.4 5.6 5.2 W; e 23.6 18.4 4 3.8 W; r 12 17 24 22 W; E 17 12.8 3 2 w; R 7 21 28 23 h; o; p 17 22 21 22 18 25 21 25 15 30 16 26 13 26 y; o; l 9 25 8 27 a; l 24 25 23 27 a',
  },
  nook: {
    'pies-10':
      'e 15.5 14 10 5.4 t; r 5 14 26 16 t; E 13 11 6 2 c; R 22 9 27 16 m; r 11 11 12 14 R; r 15 10 16 13 R; r 19 11 20 14 R; o; p 4 17 27 17 23 25 8 25 h; R 4 17 27 18 W; P 23 18 27 18 23 25 20 25 H; L 10 19 11 24 W; L 15 19 15 24 W; L 20 19 19 24 H; o; l 10 6 11 4 10 2 w; l 16 6 17 4 16 2 w; l 22 6 23 4 22 2 w',
    'rings-25':
      'r 9 4 22 27 m; R 9 4 10 27 t; R 21 4 22 27 M; R 9 4 22 4 t; o; e 15.5 16 5 5 y; E 17 17.4 4 4 Y; E 14.8 15.2 3.6 3.6 y; o; e 15.5 16 2 2 r; d 15 15 q; r 13 7 18 9 c; r 14 8 17 8 m; l 5 12 5 20 w; l 3 14 3 18 a; l 26 12 26 20 w; l 28 14 28 18 a',
    'mats-5':
      'p 7 18 24 18 28 26 3 26 m; P 9 19 22 19 25 25 6 25 t; L 3 26 28 26 M; D 11 22 13 22 15 22 17 22 19 22 21 22 r; D 10 24 13 24 16 24 19 24 22 24 m; o; r 8 5 13 19 r; R 8 5 13 7 o; p 4 17 9 16 9 20 4 20 r; r 4 16 13 20 r; R 12 8 13 20 R; R 4 20 13 20 w; R 9 9 9 14 q; o; r 19 5 24 19 r; R 19 5 24 7 o; r 15 16 24 20 r; R 23 8 24 20 R; R 15 20 24 20 w; R 20 9 20 14 q; o',
    'garden-5':
      'l 8 19 8 13 N; l 15 19 15 9 N; l 16 19 16 9 N; l 23 19 23 13 N; e 11 17 1.8 1.2 n; e 19.6 16 1.8 1.2 n; o; e 8 11 3.4 3.4 q; E 8 11 1.2 1.2 w; o; e 15.5 7 3.8 3.8 y; E 15.5 7 1.4 1.4 m; o; e 23 11 3.4 3.4 b; E 23 11 1.2 1.2 w; o; r 4 20 27 26 o; R 4 20 27 21 t; R 4 25 27 26 O; R 24 22 27 26 O; o',
    hats: 'r 7 17 24 26 w; R 21 17 24 26 W; r 13 20 18 26 k; r 14 21 15 22 w; r 17 21 18 22 w; o; p 15 10 16 10 27 17 4 17 h; P 16 10 27 17 20 17 H; o; r 11 2 20 9 j; R 18 2 20 9 k; R 11 7 20 8 r; R 11 2 12 6 H; r 8 10 23 11 j; o',
    thrown:
      'p 9 11 17 5 25 11 r; P 17 5 25 11 19 11 R; o; r 10 12 24 22 w; R 21 12 24 22 W; r 14 14 20 22 j; r 15 16 16 18 w; r 18 16 19 18 w; d 16 17 19 17 k; o; l 13 23 11 26 H; l 21 23 23 26 H; o; l 3 12 7 12 a; l 2 16 7 16 w; l 3 20 7 20 a',
    shell:
      'r 4 6 27 25 j; R 4 6 27 9 h; R 26 10 27 25 k; o; r 6 7 7 8 r; r 9 7 10 8 y; r 12 7 13 8 n; l 7 13 10 16 7 19 l; l 8 13 11 16 8 19 l; r 13 19 18 20 l; r 20 18 22 20 w; r 19 15 20 16 h',
    painted:
      'l 9 8 13 4 18 4 22 8 h; o; r 7 10 22 26 h; R 7 10 8 26 W; R 19 10 22 26 H; R 7 13 22 21 w; R 19 13 22 21 W; R 10 15 12 19 r; R 13 15 15 19 y; R 16 15 18 19 b; o; r 6 7 23 11 W; R 6 7 23 10 n; R 20 7 23 10 N; r 10 11 11 14 n; r 15 11 15 12 n; o; l 27 5 24 15 m; l 28 5 25 15 M; o; r 23 16 26 20 n; R 26 16 26 20 N; o',
  },
};
/* for one nobody drew a picture for, such as those of a mascot somebody made */
const UNKNOWN =
  's 4 5 ...........yy.........../...........yy.........../..........yyyy........../..........ycyy........../.........yycyyY........./.........ycyyyY........./yyyyyyyyycyyyyyyyyyyyyyy/.yyccccccyyyyyyyyyyyyyY./..yyyyyyyyyyyyyyyyyyYY../...yyyyyyyyyyyyyyyyYY.../....yyyyyyyyyyyyyyYY..../.....yyyyyyyyyyyyYY...../.....yyyyyyyyyyyyYY...../.....yyyyyyyyyyyyYY...../....yyyyyyyyyyyyyyYY..../....yyyyyyyyyyyyyyYY..../....yyyyyyyYYyyyyyYY..../...yyyyyyYY..YYyyyyYY.../...yyyyYY......YYyyYY.../...yyYY..........YYYY...; o';

const N = 32;
function draw(src) {
  const gold = src[0] === '*',
    out = Array(N * N).fill('.');
  let cur = Array(N * N).fill('.');
  const flush = () => cur.forEach((c, i) => c !== '.' && (out[i] = c));
  for (const st of (gold ? src.slice(1) : src)
    .split(';')
    .map(s => s.trim())
    .filter(Boolean)) {
    let [op, ...a] = st.split(/\s+/),
      hole = op[0] === '#';
    if (hole) op = op.slice(1);
    if (op === 'o') {
      const add = [];
      for (let y = 1; y < N - 1; y++)
        for (let x = 1; x < N - 1; x++)
          if (cur[y * N + x] === '.' && [1, -1, N, -N].some(d => cur[y * N + x + d] !== '.')) add.push(y * N + x);
      add.forEach(i => (cur[i] = 'k')); /* icons.js gives it a little of the colour beside it */
      flush();
      cur = Array(N * N).fill('.');
      continue;
    }
    const inside = op !== op.toLowerCase(),
      C = hole ? '.' : a.at(-1),
      n = a.map(Number);
    const put = (x, y, c = C) => {
      x = Math.round(x);
      y = Math.round(y);
      if (x < 0 || y < 0 || x >= N || y >= N) return;
      const i = y * N + x;
      if (!inside || cur[i] !== '.') cur[i] = c;
    };
    const all = f => {
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (f(x, y)) put(x, y);
    };
    const pts = [];
    if (!hole) n.pop();
    switch (op.toLowerCase()) {
      case 'e':
        for (const i of [0, 1]) if (Number.isInteger(n[i] + n[i + 2])) n[i + 2] += 0.35; /* no lone pixel at the ends */
        all((x, y) => ((x - n[0]) / n[2]) ** 2 + ((y - n[1]) / n[3]) ** 2 <= 1);
        break;
      case 'r':
        all((x, y) => x >= n[0] && y >= n[1] && x <= n[2] && y <= n[3]);
        break;
      case 'd':
        for (let i = 0; i + 1 < n.length; i += 2) put(n[i], n[i + 1]);
        break;
      case 's':
        a[2].split('/').forEach((r, y) => [...r].forEach((c, x) => c !== '.' && put(+a[0] + x, +a[1] + y, c)));
        break;
      case 'p':
      case 'l': {
        for (let i = 0; i + 1 < n.length; i += 2) pts.push([n[i], n[i + 1]]);
        const seg = op.toLowerCase() === 'p' ? [...pts, pts[0]] : pts;
        for (let i = 0; i + 1 < seg.length; i++) {
          const [[x0, y0], [x1, y1]] = [seg[i], seg[i + 1]],
            k = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
          for (let j = 0; j <= k; j++) put(x0 + ((x1 - x0) * j) / k, y0 + ((y1 - y0) * j) / k);
        }
        if (op.toLowerCase() === 'p')
          all((x, y) => {
            let q = false;
            pts.forEach(([ax, ay], i) => {
              const [bx, by] = pts[(i + 1) % pts.length];
              if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) q = !q;
            });
            return q;
          });
        break;
      }
      default:
        throw Error('? ' + st);
    }
    for (const c of op.toLowerCase() === 's' ? '' : C) if (c !== '.' && !PAL[c]) throw Error('colour ' + st);
  }
  flush();
  return { px: out.join(''), gold };
}
const ICONS = {},
  add = (pack, id, src, enamel) => {
    try {
      (ICONS[pack] ||= {})[id] = { ...draw(src), enamel };
    } catch (e) {
      throw Error(`${pack} ${id}: ${e.message}`);
    }
  };
for (const [kind, l] of Object.entries(SHARED)) for (const [id, src] of Object.entries(l)) add('shared', id, src, kind);
for (const [pack, l] of Object.entries(OWN)) for (const [id, src] of Object.entries(l)) add(pack, id, src, pack);
add('unknown', 'unknown', UNKNOWN, 'finds');

/* what the page gets: the runs of one colour, as a number and a letter ("12.3k" is twelve empty and three dark) */
const pack = ({ px, gold }) =>
  (gold ? '*' : '') + px.replace(/(.)\1*/g, (r, c) => (r.length > 1 ? r.length : '') + c).replace(/\d*\.$/, '');
const [, , to, page] = process.argv;
if (to === 'page') {
  const { packs, icon } = await import('../dist/pixel-mascots.mjs');
  const row = (title, id, l) =>
    `<h2>${title}</h2><div>${l.map(a => `<p>${['gold', false].map(m => `<img src="${icon(id, a.id, m)}" width="80">`).join('')}<br>${a.name}</p>`).join('')}</div>`;
  const own = p => p.achievements.filter(a => OWN[p.id]?.[a.id]);
  writeFileSync(
    page,
    `<!doctype html><meta charset="utf-8"><style>body{background:#222533;color:#eceef6;font:13px system-ui}div{display:flex;flex-wrap:wrap}p{width:170px;text-align:center;margin:6px 0}</style>${row(
      'Everybody',
      'cobble',
      packs[0].achievements.filter(a => !OWN.cobble[a.id]),
    )}${packs.map(p => row(p.name, p.id, own(p))).join('')}`,
  );
} else if (to) {
  const q = v => `'${v}'`,
    key = k => (/^\w+$/.test(k) ? k : q(k));
  const obj = (o, f, pad) =>
    `{\n${Object.entries(o)
      .map(([k, v]) => `${pad}  ${key(k)}: ${f(v, pad + '  ')},`)
      .join('\n')}\n${pad}}`;
  writeFileSync(
    to,
    `/* Made by tools/badges.mjs from the drawings there; don't edit by hand. icons.js turns it into pictures. */
export const COLOURS = ${obj(PAL, q, '')};
/* what is behind the picture in the middle of a medal */
export const ENAMEL = ${obj(ENAMEL, q, '')};
/* runs of one colour, from the top left, row by row: '12.3k' is twelve empty pixels and three dark ones. In front of it
   the enamel, and '*' when it is gold wherever nobody says what metal it is */
export const ICONS = ${obj(ICONS, (g, p) => obj(g, v => q(`${v.enamel} ${pack(v)}`), p), '')};
`,
  );
}
