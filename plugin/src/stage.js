/* The little stage at the top of the panel: the place it stands in, and the mascot itself, alive, in whatever it wears or is
   trying on. */
import { paint } from '../../player/animator.js';
import { SPEED, backdrop, moving } from '../../player/backgrounds/index.js';
import { one, seasonOf } from '../../player/rules.js';

const UNIT = 2; // one drawn pixel, of the mascot and of what is behind it

export function createStage({ React, h, t, cue }) {
  /* DSH says nowhere whether it is dark; the colour of its text does */
  function useDark(ref) {
    const [dark, set] = React.useState(false);
    React.useEffect(() => {
      const dot = document.createElement('canvas');
      dot.width = dot.height = 1;
      const x = dot.getContext('2d', { willReadFrequently: true });
      let later = 0;
      const read = () => {
          if (!ref.current) return;
          x.fillStyle = getComputedStyle(ref.current).color;
          x.fillRect(0, 0, 1, 1);
          const [r, g, b] = x.getImageData(0, 0, 1, 1).data;
          set(r * 0.3 + g * 0.6 + b * 0.1 > 128);
        },
        look = () => {
          clearTimeout(later);
          later = setTimeout(read, 60);
        };
      read();
      const see = new MutationObserver(look),
        media = matchMedia('(prefers-color-scheme: dark)');
      for (const e of [document.documentElement, document.body]) see.observe(e, { attributes: true });
      media.addEventListener('change', look);
      return () => {
        clearTimeout(later);
        see.disconnect();
        media.removeEventListener('change', look);
      };
    }, []);
    return dark;
  }

  /* What stands still is drawn once, and what moves is on a canvas of its own in front of it */
  function Backdrop({ scene }) {
    const back = React.useRef(null),
      front = React.useRef(null),
      dark = useDark(back);
    React.useEffect(() => {
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let f = 0,
        look = null;
      const tick = () => front.current && moving(scene, f, look).onto(front.current), // it may be on its way out
        draw = () => {
          if (!back.current?.parentNode.clientWidth) return;
          look = { width: back.current.parentNode.clientWidth / UNIT, season: seasonOf(new Date()), dark };
          const p = backdrop(scene, look);
          p.onto(back.current);
          for (const c of [back.current, front.current])
            Object.assign(c.style, { width: `${p.w * UNIT}px`, height: `${p.h * UNIT}px`, marginLeft: `${-p.w}px` });
          tick();
        },
        see = new ResizeObserver(draw);
      see.observe(back.current.parentNode);
      draw();
      const go =
        !still &&
        setInterval(() => {
          if (!look || document.hidden) return;
          f++;
          tick();
        }, 1000 / SPEED);
      return () => {
        see.disconnect();
        clearInterval(go);
      };
    }, [scene, dark]);
    return h(
      React.Fragment,
      null,
      h('canvas', { ref: back, className: 'pxm-land', 'aria-hidden': true }),
      h('canvas', { ref: front, className: 'pxm-land', 'aria-hidden': true }),
    );
  }

  /* It idles by itself, and plays what it is asked to in between: cue = { pet, id, opts, n }, where n goes up each time */
  function Actor({ pack, wear, colour }) {
    const ref = React.useRef(null),
      now = React.useRef(null),
      still = React.useMemo(() => matchMedia('(prefers-reduced-motion: reduce)').matches, []);
    const idle = () => {
      const l = pack.states.idle;
      return { id: Math.random() < 0.7 ? l[0] : one(l), f: 0, opts: {} };
    };
    if (now.current?.pack !== pack.id) now.current = { pack: pack.id, seen: cue.n, ...idle() };
    React.useEffect(() => {
      const dress = pack.dress(wear, colour);
      let timer = 0;
      const show = () => {
        const m = now.current,
          own = m.opts.wear ? pack.dress(m.opts.wear, colour) : dress,
          long = pack.total(m.id);
        paint(
          ref.current,
          pack.W,
          pack.H,
          pack.draw(m.id, Math.min(m.f, long - 1), { ...own, ...m.opts, lying: m.opts.skip, cycles: 1 }),
        );
      };
      const step = () => {
        if (!ref.current) return; // it is on its way out
        const m = now.current;
        if (m.pack !== pack.id) return; // somebody else is on the stage already
        if (cue.n !== m.seen) {
          m.seen = cue.n;
          if (cue.pet === pack.id && pack.anims[cue.id])
            Object.assign(m, { id: cue.id, opts: cue.opts, f: cue.opts.skip ? pack.intro(cue.id) : 0, asked: true });
          if (still) m.f = Math.floor(pack.total(m.id) * 0.55);
        } else if (still) {
          if (m.asked) Object.assign(m, idle(), { asked: false });
        } else if (!document.hidden && ++m.f >= pack.total(m.id)) Object.assign(m, idle(), { asked: false });
        show();
        timer = setTimeout(step, still ? (m.asked ? 1800 : 400) : 1000 / pack.fps(m.id));
      };
      show();
      timer = setTimeout(step, 1000 / pack.fps(now.current.id));
      return () => clearTimeout(timer);
    }, [pack, wear, colour]);
    /* the canvas is large enough for everything it does; its feet stand in the middle */
    return h('canvas', {
      ref,
      className: 'pxm-pic pxm-actor',
      'aria-hidden': true,
      style: {
        width: pack.W * UNIT,
        height: pack.H * UNIT,
        marginLeft: -pack.feet.x * UNIT,
        bottom: `calc(var(--pxm-ground) - ${(pack.H - pack.feet.y) * UNIT}px)`,
      },
    });
  }

  function Stage({ pack, scene, wear, colour, onPoke, name, children }) {
    return h(
      'div',
      { className: 'pxm-stage' },
      h(
        'div',
        { className: 'pxm-scene' },
        h(Backdrop, { scene: scene || 'meadow' }),
        pack && h(Actor, { pack, wear, colour }),
        pack &&
          onPoke &&
          h('button', {
            type: 'button',
            className: 'pxm-poke',
            'aria-label': t('poke', { name }),
            style: { width: (pack.body.w + 8) * UNIT, height: (pack.body.h + 6) * UNIT },
            onClick: onPoke,
          }),
      ),
      children,
    );
  }
  return Stage;
}
