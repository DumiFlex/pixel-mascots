# The gallery

Everybody who left a tip and wants to be seen has a picture in it: on the website under [gallery.html](https://dumiflex.github.io/pixel-mascots/gallery.html), and in the app for Windows and Linux in the book, under **Thanks**. The very first has the large one, with the whole royal court. The other versions have a link to it under **About**.

Only somebody who said yes goes on it, with the name they chose. There are no amounts anywhere, and the only link there can be is to a profile on GitHub.

## Put a name on it, or take one off

On GitHub: **Actions › Gallery › Run workflow**, on the branch `main`. Fill in the name, and if you like their name on GitHub, who is in the picture, where, and the day of the tip. What you leave at _any_ is given to whoever or whatever the fewest have so far. The same form with **take off** removes a name. It works on a phone too.

No release is needed. The website shows it within a few minutes, the app asks once a day.

A name that is on it already is changed, not added again: that is how a picture gets another mascot, or a link.

## The order

Always the order they came in. The day decides, and on the same day whoever is further up in the list. A tip from last week that is written down today goes to its own place, so fill in the day. When a name is taken off, the others move up. Only the very first place isn't passed on: without a name it says _Somebody_.

Nobody's picture changes because somebody else comes or goes.

## By hand

The list is one file, `gallery.json`, on the branch [`gallery`](https://github.com/DumiFlex/pixel-mascots/tree/gallery) of this repository, a line for each:

```json
{
  "donors": [
    { "name": "Mira", "on": "2026-12-29", "mascot": "bruno", "github": "mira-on-github" },
    { "name": "Tom", "on": "2027-01-03", "mascot": "gus", "place": "pond" }
  ]
}
```

Only `name` has to be there. Something wrong in one line never breaks the page: what it can't use, it leaves out. The form keeps this branch at one commit, so a name that was taken off isn't in its history either. After a change by hand it is, until the form runs the next time.

To try a list out: `npm start`, then `gallery.html?list=/my-list.json` with the file in the folder of the repository. That works on your own computer only.

## Where it is made

- [player/gallery/list.js](../player/gallery/list.js) reads the list and decides the order, [draw.js](../player/gallery/draw.js) draws frames, pictures and the room.
- [site/hall.js](../site/hall.js) is the page on the website, [desktop/src/pictures/thanks.js](../desktop/src/pictures/thanks.js) the pages in the book.
- [tools/gallery.mjs](../tools/gallery.mjs) is what the form runs ([gallery.yml](../.github/workflows/gallery.yml)). A new mascot or landscape has to be added to its choices; a test says so.
