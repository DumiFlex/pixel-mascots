/* Around the stream window, and never in the stream: its name, its size, the edges you pull, and the lines you draw */
import font from '../../plugin/src/jersey-10.woff2';
import { drawn } from '../main/streams.js';
import { say as t, WORDS, speak } from '../../plugin/src/words.js';
import { english, langs } from './lang.js';

const { stream } = window,
  $ = id => document.getElementById(id),
  STEP = 0.01; // of the window, for the arrow keys
const el = (tag, cls, more = {}) => Object.assign(document.createElement(tag), { className: cls, ...more });

Object.assign(WORDS, english({ windows: true, over: true }));

async function begin() {
  const first = await stream.begin(),
    style = document.createElement('style');
  style.textContent = `@font-face{font-family:'Pixel Mascots';src:url(${font}) format('woff2')}`;
  document.head.append(style);
  document.documentElement.lang = first.tongue;
  speak(langs()[first.tongue]?.words, first.tongue);
  let s = first.stream,
    at = { ...first.at, size: first.size },
    draws = false,
    hand = null; // the line you are drawing or moving
  $('name').textContent = t('stream');
  $('drag').textContent = t('streamDrag');
  $('done').textContent = t('streamDone');
  $('hint').textContent = t('streamDraw');
  $('draw').textContent = t('streamLines');
  $('close').ariaLabel = $('close').title = t('streamClose');

  const box = (e, r) =>
    Object.assign(e.style, { left: `${r.x}px`, top: `${r.y}px`, width: `${r.width}px`, height: `${r.height}px` });
  function show() {
    box($('inner'), at.inner);
    box($('bar'), at.bar);
    $('size').textContent = `${at.size[0]} × ${at.size[1]}`;
    document.body.classList.toggle('draws', draws);
    document.body.classList.toggle('whole', s.shape === 'whole');
    $('drag').hidden = draws || at.size[0] < 380;
    $('draw').hidden = draws || s.shape !== 'whole';
    $('done').hidden = !draws;
    $('hint').hidden = s.lines.length > 0;
    const kept = document.activeElement?.dataset?.line;
    $('lines').replaceChildren(...(draws ? s.lines : []).map(row));
    if (kept) $('lines').querySelector(`[data-line="${kept}"]`)?.focus();
  }
  const lines = l => {
    s = { ...s, lines: l };
    stream.say('lines', l);
    show();
  };
  const swap = (i, l) => lines(l ? s.lines.with(i, l) : s.lines.toSpliced(i, 1));
  /* a line: hold it to move it, its ends to make it longer, × takes it away */
  function row(l, i) {
    const { width: w, height: h } = at.inner,
      e = el('div', 'line', { tabIndex: 0, ariaLabel: t('streamLine', { n: i + 1 }) });
    e.setAttribute('role', 'group');
    e.dataset.line = String(i);
    Object.assign(e.style, { left: `${l.x0 * w}px`, width: `${(l.x1 - l.x0) * w}px`, top: `${l.y * h}px` });
    const gone = el('button', 'x', { type: 'button', textContent: '×', ariaLabel: t('streamLineOff', { n: i + 1 }) });
    gone.onclick = () => swap(i, null);
    gone.onpointerdown = x => x.stopPropagation();
    e.append(el('i', 'end w'), el('i', 'end e'), gone);
    e.onpointerdown = x => {
      x.stopPropagation();
      if (x.button) return;
      const grip = x.target.classList.contains('w') ? 'x0' : x.target.classList.contains('e') ? 'x1' : '';
      hand = { i, was: l, grip, x: x.clientX, y: x.clientY };
      e.focus();
    };
    e.onkeydown = x => {
      if (['Delete', 'Backspace'].includes(x.key)) return swap(i, null);
      const [dx, dy] = { ArrowLeft: [-STEP, 0], ArrowRight: [STEP, 0], ArrowUp: [0, -STEP], ArrowDown: [0, STEP] }[x.key] || [];
      if (dx === undefined) return;
      x.preventDefault();
      swap(i, moved(l, x.shiftKey ? 'x1' : '', dx, dy));
    };
    return e;
  }
  /* it stays inside, and as long as it is */
  function moved(l, grip, dx, dy) {
    const least = 60 / at.inner.width,
      keep = (v, a, b) => Math.min(b, Math.max(a, v));
    if (grip === 'x0') return { ...l, x0: keep(l.x0 + dx, 0, l.x1 - least) };
    if (grip === 'x1') return { ...l, x1: keep(l.x1 + dx, l.x0 + least, 1) };
    const by = keep(dx, -l.x0, 1 - l.x1);
    return { x0: l.x0 + by, x1: l.x1 + by, y: keep(l.y + dy, 0, 1) };
  }

  $('inner').onpointerdown = e => {
    if (!draws || e.button) return;
    const r = $('inner').getBoundingClientRect();
    hand = { fresh: true, x: e.clientX, y: e.clientY, x0: e.clientX - r.left, at: e.clientY - r.top };
    $('ghost').hidden = true;
  };
  addEventListener('pointermove', e => {
    if (!hand) return;
    const { width: w, height: h } = at.inner,
      [dx, dy] = [e.clientX - hand.x, e.clientY - hand.y];
    if (!hand.fresh) {
      const l = moved(hand.was, hand.grip, dx / w, dy / h);
      s = { ...s, lines: s.lines.with(hand.i, l) };
      hand.now = l;
      return show();
    }
    hand.l = drawn(hand.x0, hand.x0 + dx, hand.at, w, h);
    $('ghost').hidden = false;
    $('ghost').classList.toggle('short', !hand.l);
    Object.assign($('ghost').style, {
      left: `${Math.min(hand.x0, hand.x0 + dx)}px`,
      width: `${Math.abs(dx)}px`,
      top: `${hand.at}px`,
    });
  });
  const let_ = () => {
    stream.say('let');
    if (!hand) return;
    const { fresh, l, i, now } = hand;
    hand = null;
    $('ghost').hidden = true;
    if (fresh && l) lines([...s.lines, l].slice(0, 12));
    else if (now) swap(i, now);
  };
  addEventListener('pointerup', let_);
  addEventListener('pointercancel', let_);

  /* the edges, and the bar */
  for (const g of ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']) {
    const e = el('i', `grip ${g}`);
    e.onpointerdown = x => {
      if (x.button) return;
      e.setPointerCapture(x.pointerId);
      stream.say('pull', g);
    };
    $('inner').append(e);
    e.addEventListener('pointerdown', x => x.stopPropagation());
  }
  $('bar').onpointerdown = e => {
    if (e.button || e.target.closest('button')) return;
    $('bar').setPointerCapture(e.pointerId);
    stream.say('pull', 'move');
  };
  $('close').onclick = () => stream.say('close');
  $('draw').onclick = () => stream.say('draws', true);
  $('done').onclick = () => stream.say('draws', false);
  addEventListener('keydown', e => e.key === 'Escape' && draws && stream.say('draws', false));

  let near = false;
  const close = on => near !== on && stream.say('near', (near = on));
  addEventListener('pointermove', () => close(true), { passive: true });
  document.documentElement.addEventListener('pointerleave', () => close(false));

  stream.on('at', x => {
    at = x;
    show();
  });
  stream.on('stream', x => {
    if (hand) return;
    s = x.stream;
    show();
  });
  stream.on('draws', on => {
    draws = on;
    hand = null;
    show();
  });
  show();
  stream.say('ready');
}
begin();
