/* What stands in a field somebody types in: value, until they change it, and the new one once value itself changes. That is seen
   while drawing and not in an effect: effects of a page that has only just come up run a moment later, on a slow computer
   a second later, and would wipe what was typed by then. */
export function useTyped(React, value) {
  const [text, set] = React.useState(value),
    [was, setWas] = React.useState(value);
  if (was !== value) {
    setWas(value);
    set(value);
  }
  return [text, set];
}
