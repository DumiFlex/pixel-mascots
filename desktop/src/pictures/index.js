/* From a moment to a picture you can keep. A moment that is kept is: what is written about it (facts.js), the sheets with the
   mascots on them (cut.js), how long each is shown, and which one is the moment itself. */
import { aim, cutOut, round, stageIn } from './cut.js';
import { factsOf, lookOf, recordOf } from './facts.js';
import { FORMATS, little as small } from './formats.js';
import { paper } from './paper.js';
import { apart, moveUp } from '../pick.js';
import { partsOf, posesOf } from './poses.js';
import { gif } from './gif.js';
import { movie } from '../movie.js';
import { SMALL, TITLE } from './grid.js';
import { backdrop } from './backdrop.js';
import { show } from './show.js';

export * as paper from './paper.js';
export * as book from './book.js';
export { storyPages } from './story.js';
export * as little from './little.js';
export * as clothes from './clothes.js';
export * as airmail from './airmail.js';
export { theirs, wornBy } from './facts.js';
export { backdrop, lookOf };
export { partsOf, show };

export const KINDS = Object.keys(FORMATS);
const K = 4; // how large a pixel of the grid is in what you save
export const ready = () => Promise.all([document.fonts.load(`19px '${TITLE}'`), document.fonts.load(`700 9px '${SMALL}'`)]);

/* moment i of the list, cut out. film: also what came right before and after it */
/* later: what to do with a sheet that is still to be drawn. A place without a browser draws it only when somebody looks at it */
export function take({ list: all, i, only, store, now, film = true, from, later = draw => draw() }) {
  const list = apart(moveUp(all, i), i),
    m = list[i],
    lead = only || m.on?.by || m.crew[0]?.id,
    at = aim(m, lead);
  if (!at) return null;
  const { l, still } = film ? round(list, i, from) : { l: [m], still: 0 },
    stage = stageIn([m, ...l], at, lead),
    on = l.map(x => stageIn([x], at, lead)?.on ?? 1);
  return {
    ...recordOf({ m, at, store, now }),
    box: at.box,
    ground: at.ground,
    /* x: where whoever it belongs to stands on the sheet */
    ...(stage && { stage: { scene: stage.scene, x: Math.round(stage.x - at.left), flip: stage.flip } }),
    cuts: l.map(x => later(() => cutOut(x, at, lead))),
    ms: l.map((x, q) => Math.min(2000, Math.round((l[q + 1]?.t ?? x.t + 100) - x.t))),
    still,
    ...(film && { span: [l[0].t, l.at(-1).t + 100] }), // when it was, for what it sounded like
    ...(l.some(x => x.dark) && { dark: l.map(x => x.dark || 0) }),
    ...(stage && film && on.some(k => k < 1) && { on }), // how far the sun has got in each
    ...(film && { poses: posesOf(l, at, lead) }),
  };
}
/* from when to when a film of it goes, to hear what that sounded like before it is made */
export const spanOf = (list, i) => {
  const { l } = round(list, i);
  return [l[0].t, l.at(-1).t + 100];
};
const words = t => new Proxy({}, { get: (_, k) => t(`card_${String(k)}`) });
/* as: postcard, airmail, photo, card or little   visit: what airmail says   title, from: what stands on it instead
   issue: what is in the newspaper with it, when it becomes one (paper) */
export const layOut = (r, as, { t, face, visit, title, from, low, issue }) =>
  (({ little: small, paper })[as] || FORMATS[as])({
    facts: { ...factsOf(r, t), ...(title && { name: title }), ...(from && { who: from }) },
    cut: r,
    look: lookOf(r),
    words: words(t),
    face,
    visit,
    low,
    issue,
  });

export const png = (r, as, o) =>
  new Promise((done, no) =>
    show(layOut(r, as, o), r.cuts[r.still], K)[0].toBlob(
      b => (b ? b.arrayBuffer().then(a => done(new Uint8Array(a))) : no(new Error('no picture'))),
      'image/png',
    ),
  );
/* the postcard is so large that three times is enough for it */
export const moving = (r, as, o) => {
  const k = as === 'postcard' ? 2 : 3,
    laid = layOut(r, as, o),
    to = show(laid, r.cuts[0], k),
    { width: w, height: h } = to[0];
  let ms = 0;
  const next = i => {
    if (!r.cuts[i]) return null;
    show(laid, r.cuts[i], k, to, ms);
    ms += r.ms[i];
    return to[1].getImageData(0, 0, w, h).data;
  };
  return gif(w, h, next, r.ms, o.rest);
};
/* the same as a video, with what they sounded like */
export const talking = (r, as, o) => {
  const k = 4,
    laid = layOut(r, as, o),
    to = show(laid, r.cuts[0], k);
  /* it may begin later than the film does, see lead() in movie.js */
  let first = 0,
    ms = 0;
  while (r.sound && ms < r.sound.from && first < r.cuts.length - 1) ms += r.ms[first++];
  const draw = i => {
    show(laid, r.cuts[first + i], k, to, ms);
    ms += r.ms[first + i];
    return to[0];
  };
  return movie({ w: to[0].width, h: to[0].height, draw, ms: r.ms.slice(first), sound: r.sound });
};
/* the same for a moment that is in the book already: r with its sheets */
export const strip = (r, cuts, n) => ({
  cuts: Array.from({ length: n }, (_, i) => cuts[Math.round((i / (n - 1)) * (cuts.length - 1))]),
  back: backdrop({ w: 150, h: 72, feet: 62, ...lookOf(r) }),
  down: 62 - r.ground,
});
/* a few of the last seconds, small: n sheets, what is behind them, and how far down the mascots go on it */
export function thumbs({ list: all, at, only, from, to, n, look }) {
  const list = apart(moveUp(all, at), at),
    lead = only || list[at].on?.by || list[at].crew[0]?.id,
    where = aim(list[at], lead),
    down = 62 - look.ground;
  const one = i => cutOut(list[i], where, lead);
  return {
    one, // for the one that is chosen
    cuts: Array.from({ length: n }, (_, i) => one(Math.round(from + (i / (n - 1)) * (to - from)))),
    back: backdrop({ w: 150, h: 72, feet: 62, ...lookOf(look) }),
    down,
  };
}
