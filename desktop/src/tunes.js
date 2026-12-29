/* How often they listen along. Something begins to play: they join in for a moment and go back to what they were at. Later
   one or two of them do now and then, and seldom all of them together. What comes out of a browser or a video player is most often
   something you watch, so there it stays at a glance, and hours go by with very little of it.
   A pause, an advert or the next song is no new beginning: only after some time without it they notice it again. */
import { clamp } from '../../player/rules.js';

const S = 1000,
  MINUTE = 60 * S,
  AGAIN = 10 * MINUTE,
  between = ([a, b], rnd) => a + rnd() * (b - a);
export const PACE = {
  music: { gap: [6 * MINUTE, 12 * MINUTE], all: 0.3, long: [9 * S, 15 * S] },
  video: { gap: [25 * MINUTE, 45 * MINUTE], all: 0, long: [6 * S, 10 * S] },
};

export function createTunes(rnd = Math.random) {
  const last = {}; // when each kind was heard last
  let kind = false,
    next = Infinity,
    first = false; // nobody has listened to it yet
  return {
    get kind() {
      return kind;
    },
    /* what plays now: 'music', 'video' or false */
    set(is, t) {
      if (kind) last[kind] = t;
      if (is && is !== kind) {
        if (t - (last[is] ?? -Infinity) > AGAIN) {
          first = true;
          next = t + between([3 * S, 6 * S], rnd); // a moment in, not right away
        } else next = first ? t + 3 * S : clamp(next, t + MINUTE, t + PACE[is].gap[1]);
      }
      kind = is;
    },
    due: t => !!kind && t >= next,
    /* it is time: who of n listens, for how long, and whether with their things */
    take(t, n) {
      const { gap, all, long } = PACE[kind],
        music = kind === 'music',
        every = music && (first || rnd() < all),
        some = 1 + (n > 3 && rnd() < 0.5 ? 1 : 0);
      next = t + between(gap, rnd);
      const was = first;
      first = false;
      return {
        count: every ? n : Math.min(n, some),
        ms: between(long, rnd),
        gear: music && (every ? !was || rnd() < 0.5 : rnd() < 0.5),
      };
    },
  };
}
