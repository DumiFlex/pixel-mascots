# The gallery

Everybody who left a tip and wants to be seen has a picture in it: on the website under [gallery.html](https://dumiflex.github.io/pixel-mascots/gallery.html), and in the app for Windows and Linux in the book, under **Thanks**. The very first has the large one, with the whole royal court. The other versions have a link to it under **About**.

Only somebody who said yes goes on it, with the name they chose. There are no amounts anywhere, and the only link there can be is to a profile on GitHub.

## Put a name on it, or take one off

On GitHub: **Actions › Gallery › Run workflow**, on the branch `main`. Fill in the name, and what else you know:

- **wish**: the line they copied from the website, like `nook / harbour / scarf+tophat / pond`. That is the mascot, its colour, what it wears (pieces that go together with a `+`) and the background. `-` or nothing means that they don't mind: the mascot and the background are then whatever the fewest have so far, and colour and clothes are made up and stay like that. When something in it doesn't exist, the form says so, says what there is, and changes nothing.
- **github**: their name on GitHub, if the picture may lead there.
- **frame**: plain, carved, silver or gold. A larger tip gets a richer one, and several tips of one person count together. The amount is written down nowhere. Who would rather not have anybody guess gets the plain one.
- **sign**: something small on the name tag. A heart for somebody who gives every month, a star for somebody who also helped in another way.
- **on**: the day of the tip, empty is today.

The same form with **take off** removes a name. It works on a phone too.

No release is needed. The website shows it within a few minutes, the app asks once a day.

A name that is on it already is changed, not added again: that is how a picture gets other clothes, a richer frame or a link. What you leave empty stays as it was.

The very first is the king in the large painting. A colour or an outfit they asked for counts there too, without one it wears the royal costume. Nobody else can have that one.

## The order

Always the order they came in. The day decides, and on the same day whoever is further up in the list. A tip from last week that is written down today goes to its own place, so fill in the day. When a name is taken off, the others move up. Only the very first place isn't passed on: without a name it says _Somebody_.

Nobody's picture changes because somebody else comes or goes.

## Who walks about in it

In every room you can see there are a few mascots: those from the pictures in it first, in the same colours and clothes, then some from other rooms. As long as there are only a few pictures, others come along in any outfit. They go from picture to picture, look at it and say what they think of it, take pictures of each other and of themselves, and bow to the king. Everything else they do at home doesn't happen here: what each of them may do is the list `LIKES` in [visit.js](../player/gallery/visit.js).

## By hand

The list is one file, `gallery.json`, on the branch [`gallery`](https://github.com/DumiFlex/pixel-mascots/tree/gallery) of this repository, a line for each:

```json
{
  "donors": [
    { "name": "Mira", "on": "2026-12-29", "mascot": "bruno", "github": "mira-on-github" },
    {
      "name": "Tom",
      "on": "2027-01-03",
      "mascot": "gus",
      "colour": "grey",
      "wear": "fox",
      "place": "pond",
      "frame": "silver",
      "sign": "star"
    }
  ]
}
```

Only `name` has to be there. Something wrong in one line never breaks the page: what it can't use, it leaves out. The form keeps this branch at one commit, so a name that was taken off isn't in its history either. After a change by hand it is, until the form runs the next time.

To try a list out: `npm start`, then `gallery.html?list=/my-list.json` with the file in the folder of the repository. That works on your own computer only.

## Where it is made

- [player/gallery/list.js](../player/gallery/list.js) reads the list and decides the order, [draw.js](../player/gallery/draw.js) draws pictures and the room, [frames.js](../player/gallery/frames.js) the frames, and [visit.js](../player/gallery/visit.js) says who walks about and what they do.
- [site/hall.js](../site/hall.js) is the page on the website, [site/wish.js](../site/wish.js) the part where you put your picture together, [desktop/src/pictures/thanks.js](../desktop/src/pictures/thanks.js) the pages in the book.
- [tools/gallery.mjs](../tools/gallery.mjs) is what the form runs ([gallery.yml](../.github/workflows/gallery.yml)). A new mascot needs its line in `LIKES`; a test says so.
