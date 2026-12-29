/* A hat, something round the neck and something to hold go together, as "bow+tophat", when the pack says what goes where:
   slots: { neck: [ids], head: [ids], hand: [ids], full: [ids] }. Of each kind it wears one; a full costume goes with
   nothing. The first outfit can be in a slot too: it is what is there when nothing else of that slot is. */
export const SLOTS = ['neck', 'head', 'hand'];
export const pieces = wear => String(wear || '').split('+');
export const has = (wear, list) => list.includes(wear) || pieces(wear).some(x => list.includes(x));
export const slotOf = (pack, id) => SLOTS.findIndex(k => pack.slots?.[k]?.includes(id));
export function fits(pack, wear) {
  const l = pieces(wear);
  if (!l.every(x => pack.wear.some(w => w.id === x))) return false;
  if (l.length === 1) return true;
  const at = l.map(x => slotOf(pack, x));
  return !l.includes(pack.wear[0].id) && at.every((n, i) => n >= 0 && (!i || n > at[i - 1]));
}
/* what it wears after you picked one more piece, or picked one it already had on */
export function putOn(pack, now, id) {
  const bare = pack.wear[0].id,
    slot = slotOf(pack, id);
  if (slot < 0) return id;
  const on = SLOTS.map((_, n) => pieces(now).find(x => x !== bare && slotOf(pack, x) === n));
  on[slot] = id === bare || on[slot] === id ? undefined : id;
  return on.filter(Boolean).join('+') || bare;
}
/* is this piece on? */
export function isOn(pack, now, id) {
  const l = pieces(now),
    slot = slotOf(pack, id);
  if (l.includes(id)) return true;
  return id === pack.wear[0].id && slot >= 0 && l.every(x => slotOf(pack, x) >= 0 && slotOf(pack, x) !== slot);
}
