/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
/* The open book of moments in the panel: the stage draws a page of it as one picture (album.js), and over every place in it that can
   be pressed lies a button without a look of its own. What is written goes into a field below it. */
const BLUE = '#6ea0ff',
  GAP = 12,
  BAR = 32,
  FIELD = 40;

/* how large a page may be, in px, and how large the cells of the panel are */
export const roomFor = (columns, rows, cell) => ({
  w: Math.max(200, Math.floor(columns * cell.w)),
  h: Math.max(160, Math.floor((rows - 1) * cell.h) - BAR - FIELD - GAP * 2),
  cw: cell.w,
  ch: cell.h,
});
/* book: { page, png, pressed, typed, nobody }, kept by register.js   to: { press(n), step(by), close(), typing(day, text), wrote(day, text),
   rename(text) }   w: the words */
export function openBook({ Box, Text, Button, Image, Input }, { book, to, columns, cell, w }) {
  const { page, png } = book,
    high = px => px / cell.h,
    say = text => Text({ size: 'footnote', dimColor: true, children: [text] });
  const col = children => Box({ flexDirection: 'column', rowGap: high(GAP), width: columns, children: children.filter(Boolean) });
  const turn = (key, label, sign, by) =>
    Button({ key, label, onPress: () => to.step(by), children: [Text({ children: [sign] })] });
  const bar = Box({
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 'sm',
    height: high(BAR),
    children: [
      Button({ key: 'book-close', label: w.book_close, onPress: to.close }),
      page?.turns[0] && turn('book-back', w.book_back, '‹', -1),
      page?.turns[1] && turn('book-on', w.book_on, '›', 1),
      page?.says && say(page.says),
    ].filter(Boolean),
  });
  if (!page) return col([bar, book.nobody && say(w.keepNobody)]);
  const spot = s =>
    Box({
      position: 'absolute',
      left: s.x / cell.w,
      top: s.y / cell.h,
      children: [
        Button({
          key: `spot-${s.n}`,
          label: s.label || ' ',
          plain: true,
          onPress: () => to.press(s.n),
          children: [
            Box({
              key: `at-${s.n}`,
              width: s.w / cell.w,
              height: s.h / cell.h,
              padding: 0,
              borderStyle: 'round',
              /* it takes a moment until the next page is drawn */
              borderColor: book.pressed === s.n ? BLUE : '#00000000',
              hover: { borderColor: BLUE },
              children: [],
            }),
          ],
        }),
      ],
    });
  const [day, note] = page.note || [];
  const field = page.note
    ? Input({
        key: `note-${day}`,
        placeholder: w.book_note,
        value: book.typed?.[0] === day ? book.typed[1] : note,
        onInput: text => to.typing(day, text),
        onSubmit: text => to.wrote(day, text),
      })
    : page.name !== undefined &&
      Input({ key: 'book-name', placeholder: w.book_name_edit, value: page.name, onSubmit: text => to.rename(text) });
  return col([
    Box({
      width: columns,
      justifyContent: 'center',
      children: [
        Box({
          width: page.columns,
          height: page.rows,
          flexShrink: 0,
          children: [Image({ source: { png }, columns: page.columns, rows: page.rows, alt: w.book }), ...page.spots.map(spot)],
        }),
      ],
    }),
    bar,
    field,
  ]);
}
