/* Which moments share the two pages: the first one large on the left, and on the right up to three small ones, or a wide one
   and a small one. wide: whether it takes the whole width */
export function share(moments, wide) {
  const out = [];
  for (let l = [...moments]; l.length || !out.length;) {
    const [big, ...rest] = l,
      n = !rest.length
        ? 0
        : wide(rest[0])
          ? rest[1] && !wide(rest[1])
            ? 2
            : 1
          : [...rest.slice(0, 3), null].findIndex(m => !m || wide(m));
    out.push([big, ...rest.slice(0, n)].filter(Boolean));
    l = rest.slice(n);
  }
  return out;
}
