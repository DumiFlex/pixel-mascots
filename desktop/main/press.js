/* Did you press a button somewhere? A press on another window never comes to us, and what lies open over the desktop has to go
   with it. Asked only while something is open, and only whether there was a press: not on what, and nothing about keys.
   pressed() says whether a button is down, or was since the last time */
export function presses(pressed) {
  let was = null; // null: nobody wants to know
  return {
    /* the press that opened it may still be going on, so that one doesn't count */
    watch(on) {
      was = on ? true : null;
    },
    fresh() {
      if (was === null) return false;
      const is = !!pressed(),
        yes = is && !was;
      was = is;
      return yes;
    },
  };
}
