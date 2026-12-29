/* A celebration as it plays in the stream window, small, for the settings: on a game that isn't there, with somebody of yours */
import { actOf } from './acts.js';
import { SHIP, airship } from './ship.js';
import { SHOW, parachute } from './show.js';
import { SMALL } from './small.js';
import { clamp, ink, lerp, luck, mix, out, upTo } from './stage.js';

/* night, hills and a floor with some steps in the air: enough to see what a celebration covers */
const games = new Map();
export function game(s) {
  const key = `${s.w} ${s.h}`;
  if (!games.has(key)) {
    const kept = s.px.slice();
    const top = ink('#262c55'),
      low = ink('#7d5a80'),
      floor = s.h - 12;
    for (let y = 0; y < s.h; y++) s.rect(0, y, s.w, 1, mix(top, low, Math.floor((y / s.h) * 9) / 9));
    for (let i = 0; i < 40; i++) s.rect(luck(i) * s.w, luck(i + 60) * floor * 0.6, 1, 1, '#c9c0e8');
    for (const [c, high, slow] of [
      ['#4b4579', 0.42, 37],
      ['#373464', 0.26, 23],
    ])
      for (let x = 0; x < s.w; x++) {
        const h = s.h * high * (0.55 + 0.3 * Math.sin(x / slow) + 0.15 * Math.sin(x / slow / 0.43 + 2));
        s.rect(x, floor - h, 1, h, c);
      }
    for (const [x, y, w] of [
      [0.08, 0.55, 0.16],
      [0.74, 0.44, 0.18],
    ]) {
      s.rect(s.w * x, s.h * y, s.w * w, 6, '#5b4038');
      s.rect(s.w * x, s.h * y, s.w * w, 2, '#5aa763');
    }
    s.rect(0, floor, s.w, 12, '#5b4038');
    s.rect(0, floor, s.w, 2, '#5aa763');
    if (games.size > 3) games.clear();
    games.set(key, s.px.slice());
    s.px.set(kept);
  }
  s.px.set(games.get(key));
}
const kidAt = (pack, s) => s.kid.bind(s, pack);

/* told: somebody has moved in already and hears '!jump' in the chat, and jumps if told is 'jump' */
/* { draw(s, t), long, still }: still is when it looks best in one picture. of: { one: { pack, dress }, cast, name, line, tint } */
export function sample(play, raid, { one, cast, name, line, tint = 0, told }) {
  if (play === 'act' || play === 'show') {
    const a = play === 'show' ? SHOW : actOf(one.pack.id);
    return {
      long: a.long,
      still: a.long * 0.62,
      draw(s, t) {
        game(s);
        const y = s.h - 10,
          l = play === 'show' ? cast.slice(0, 3) : [one];
        /* they are up there meanwhile */
        if (t < 0.5 || t > a.long - 0.4) l.forEach((c, i) => s.pet(c, 'idle', t, s.w * ((i + 1) / (l.length + 1)), y));
        a.draw(s, t, { who: one, cast, name, line });
      },
    };
  }
  const kids = cast.map(c => c.pack).filter(p => p.little);
  if (play === 'move' && raid)
    return {
      long: 8.2,
      still: 3.4,
      draw(s, t) {
        game(s);
        const y = s.h - 10,
          k = clamp(Math.min((y * 0.62) / SHIP.h, (s.w * 0.8) / SHIP.w), 0.35, 1.25),
          far = (SHIP.w * k) / 2 + 10,
          q = t / 8.2,
          x = q < 0.25 ? lerp(-far, s.w / 2, out(q / 0.25)) : q < 0.72 ? s.w / 2 + (q - 0.25) * 30 : lerp(s.w / 2 + 14, s.w + far, upTo(0.72, 1, q) ** 2); // prettier-ignore
        s.pet(one, 'hello', t, s.w / 2, y);
        for (let i = 0; i < 9 && kids.length; i++) {
          const z = t - 2 - i * 0.36,
            e = upTo(0, 2.3, z),
            pack = kids[i % kids.length],
            from = SHIP.h * k + 4,
            u = s.w / 2 + (luck(i) - 0.5) * (80 + e * s.w * 0.5),
            size = Math.max(1, Math.round(pack.little.scale ?? 1));
          if (z <= 0) continue;
          const v = lerp(from, y, e);
          if (e < 1) parachute(s, u, v - 12, i);
          kidAt(pack, s)(i, 'happy', t, u, v - (e === 1 ? Math.abs(Math.sin(t * 5 + i)) * 4 : 0), { s: size });
        }
        airship(s, t, name, x, 3 + SHIP.mid * k + Math.sin(t * 1.6) * 3, k, { kids, tint });
      },
    };
  if (play === 'move')
    return {
      long: told ? 3.6 : 6.4,
      still: told ? 1.9 : 1.7,
      draw(s, t) {
        game(s);
        const y = s.h - 10,
          e = told ? 1 : upTo(0.2, 2.6, t),
          pack = kids[0],
          u = s.w * 0.62 + Math.sin(e * 9) * 9 * (1 - e),
          hop = told === 'jump' ? Math.sin(upTo(1.6, 2.2, t) * Math.PI) * 26 : 0,
          v = lerp(-20, y, e);
        s.pet(one, t > 2.6 && !told ? 'party' : 'idle', t, s.w * 0.36, y);
        if (pack) {
          if (e < 1) parachute(s, u, v - 12, tint);
          kidAt(pack, s)(
            tint,
            e < 1 ? 'resting' : 'happy',
            t,
            u,
            v - hop - (e === 1 && !told ? Math.max(0, Math.sin((t - 2.6) * 6)) * 8 * (t < 3.6) : 0),
            {},
          );
          s.text(name, u, v - hop - (e < 1 ? -4 : 32), { edge: '#1c1730', thick: 1 });
        }
        if (told && t > 0.7) {
          const text = `${name}: !jump`,
            w = s.wide(text) + 12,
            x = s.w - w - 6;
          s.rect(x, 8, w, 19, '#1c1730', 0.85);
          s.text(text, x + w / 2, 14);
        } else if (t > 2.6) SMALL.cheer.draw(s, t - 2.6, { name, line, tint, x: s.w * 0.36, y, high: one.pack.body.h });
      },
    };
  const a = SMALL[play],
    { pack, dress } = one,
    food = pack.foods?.[0];
  return {
    long: a.long,
    still: { hello: 1.8, balloon: 1.3, ride: 2, treat: 1.8, rocket: 2, plane: 3, bubbles: 2.8, gift: 3 }[play] || a.long * 0.6,
    draw(s, t) {
      game(s);
      const y = s.h - 10,
        way = a.walks ? Math.sin(t * 0.9) : 0,
        x = s.w / 2 + way * s.w * 0.14,
        dir = a.walks ? (Math.cos(t * 0.9) > 0 ? 1 : -1) : -1,
        what = a.eats
          ? t < a.eats
            ? 'idle'
            : t < a.eats + 1.6
              ? food?.eat || 'happy'
              : 'happy'
          : a.walks
            ? 'walk'
            : a.all || a.one || 'idle';
      if (a.walks && pack.little)
        for (let i = 0; i < 3; i++) {
          const b = (t - 0.55 - i * 0.28) * 0.9;
          kidAt(pack, s)(i, 'walking', t + i * 0.2, s.w / 2 + Math.sin(b) * s.w * 0.14 - dir * (20 + i * 5), y, {
            dir: Math.cos(b) > 0 ? 1 : -1,
          });
        }
      s.pet(one, what, a.eats && t > a.eats ? t - a.eats : t, x, y, { dir });
      a.draw(s, t, { name, line, tint, x, y, high: pack.body.h, treat: food && pack.thing(food.id, dress) });
    },
  };
}
