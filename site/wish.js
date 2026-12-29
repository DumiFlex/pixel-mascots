/* Putting your own picture for the gallery together. What comes out is one line for the message with a tip, and the form on GitHub reads
   it again (player/gallery/list.js has both ways). */
import { TALL, WIDE, framed } from '../player/gallery/draw.js?v=136';
import { PLACES, anyLook, ours, wearsOf, wishOf } from '../player/gallery/list.js?v=136';
import { Picture } from '../player/backgrounds/brushes.js';

const $ = id => document.getElementById(id),
  one = l => l[Math.floor(Math.random() * l.length)],
  NONE = '';
/* packs: everybody there is, names: what the places are called, u: how large a drawn pixel is */
export function wish(packs, names, u) {
  const form = $('wish'),
    places = Object.keys(names).filter(x => !['room', 'throne'].includes(x)),
    field = k => form.elements[k];
  let pack = null;
  const fill = (k, l) => field(k).replaceChildren(...l.map(([value, text]) => new Option(text, value)));
  const slot = k => (pack.slots?.[k] || []).filter(x => x !== pack.wear[0].id && ours(x)),
    called = id => [id, pack.wear.find(w => w.id === id).name];
  /* another mascot has other colours and other clothes */
  function dress() {
    pack = packs.find(p => p.id === field('mascot').value);
    const loose = ['neck', 'head', 'hand'].flatMap(slot),
      bare = pack.wear[0].id;
    fill('colour', pack.colours.map(c => [c.id, c.name])); // prettier-ignore
    fill('full', [[NONE, 'No costume'], ...wearsOf(pack).filter(x => x !== bare && !loose.includes(x)).map(called)]); // prettier-ignore
    for (const [k, none] of [
      ['head', pack.slots?.head?.includes(bare) ? pack.wear[0].name : 'Nothing'],
      ['neck', 'Nothing'],
      ['hand', 'Nothing'],
    ]) {
      // prettier-ignore
      fill(k, [[NONE, none], ...slot(k).map(called)]);
      field(k).closest('label').hidden = !slot(k).length;
    }
  }
  const wear = () => field('full').value || ['neck', 'head', 'hand'].map(k => field(k).value).filter(Boolean).join('+') || pack.wear[0].id; // prettier-ignore
  function show() {
    const d = { name: '', on: '', mascot: pack.id, colour: field('colour').value, wear: wear(), place: field('place').value },
      p = new Picture(WIDE + 14, TALL + 16),
      c = $('mine');
    framed(p, 6, 6, WIDE, TALL, d, packs);
    p.onto(c);
    Object.assign(c.style, { width: `${p.w * u}px`, height: `${p.h * u}px` });
    c.ariaLabel = `${pack.name} in the picture`;
    $('line').value = wishOf(d);
    $('copied').textContent = '';
  }
  function put({ mascot, colour, wear: on, place }) {
    field('mascot').value = mascot;
    dress();
    field('colour').value = colour;
    field('place').value = place;
    for (const k of ['neck', 'head', 'hand']) field(k).value = slot(k).find(x => on.split('+').includes(x)) || NONE;
    field('full').value = [...field('full').options].some(o => o.value === on) ? on : NONE;
    show();
  }
  const chance = () => {
    const p = one(packs);
    put({ mascot: p.id, place: one(PLACES), ...anyLook(p) });
  };
  fill('mascot', packs.map(p => [p.id, p.name])); // prettier-ignore
  fill('place', places.map(id => [id, names[id]])); // prettier-ignore
  form.addEventListener('change', e => {
    const { name } = e.target;
    if (name === 'mascot') dress();
    /* a costume goes with nothing else */
    if (name === 'full' && e.target.value) for (const k of ['neck', 'head', 'hand']) field(k).value = NONE;
    if (['neck', 'head', 'hand'].includes(name) && e.target.value) field('full').value = NONE;
    show();
  });
  form.addEventListener('submit', e => e.preventDefault());
  $('chance').onclick = chance;
  $('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText($('line').value);
      $('copied').textContent = 'Copied. Paste it into the message.';
    } catch {
      $('line').select();
      $('copied').textContent = 'Marked. Copy it with Ctrl+C.';
    }
  };
  chance();
  form.hidden = false;
}
