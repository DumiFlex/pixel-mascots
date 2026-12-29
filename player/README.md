# The player

Puts mascots on any page: they stand on things, react to what the page is doing, and remember what you did together. It has no libraries and knows nothing about DSH or about any one mascot.

`npm run build` puts the player and all mascots into `dist/pixel-mascots.mjs`.

```js
import { createMascots, packs, css } from './pixel-mascots.mjs';

document.head.append(Object.assign(document.createElement('style'), { textContent: css }));

const mascots = createMascots({
  packs,
  key: 'my-app', // where this browser keeps things
  places: [
    { id: 'bar', elements: () => document.querySelectorAll('.bar') }, // they stand on its top edge
    { id: 'floor' }, // the edges of the layer are built in
    { id: 'ceiling', hang: true },
  ],
  onOpen: id => {}, // somebody pressed "needs you"
  onMenu: (id, keys) => false, // a quick menu of your own for the three dots, a right-click and Enter; otherwise they open the panel
  onPanel: (id, tab) => false, // show its panel your own way and return true; otherwise the store's `open` is set
  quakes: () => document.body, // what shakes when something heavy lands (setting `shake`)
});

const stop = mascots.mount(layer); // an empty element over the page
mascots.world.onState({ state: 'thinking', helpers: [], waiting: null });
mascots.world.onMoment('done');
```

`crew: 2` in the state means that only two of them work, for chats that run in the background, and `name` is the title of the chat in `waiting`. `onMoment('done', { id, name })` is for a chat that isn't open: one of them says which, and a click on that calls `onOpen(id)`.

- **Places**: `elements` gives what they stand on, asked again as the page changes. `hang: true` is for those who hang. `high: true` is for places only fliers go to by themselves; the others can be put there. `at: element => y` says where the edge is when it isn't the top (the bottom for `hang`). `fresh: true` marks a place you added later, so it also starts for people with older settings. `of: element => ({ x0, x1 })` gives the whole width of something that is partly covered: the element is then only the part that shows, and whoever gets covered falls off. `apart: true` keeps two of them that touch from becoming one ledge.
- **Several screens**: a layer over more than one takes `screens: () => [{ x0, y0, x1, y1 }]`, in its own pixels, and elements for a `floor` and a `ceiling` on each. `heard: () => true` then says whether they may be heard, instead of whether the page is in front. [desktop/](../desktop/README.md) works like that.
- **States**: `idle` `thinking` `writing` `tool` `subagents` `compacting` `waiting`. `helpers` lists ids, one little one each. `waiting` is what `onOpen` gets.
- **Moments**: `done` `failed` `tool`
- **Settings**: `mascots.settings`, `set({ size: 'large' })`, `reset()`. All of them are in [`rules.js`](rules.js).
- **Everything open**: with the setting `unlocked`, all outfits, colours and food are there from the start, and there are no coins. Levels go on as before.
- **Choosing one first**: with `starter: true` people begin with one mascot. `room` says that somebody may move in, `choose(id)` lets them, `met` lists who lives here, `next` says how many levels the next one waits for, and `roomPrice` what somebody costs right now (0 when there is room, `null` when everybody is here). People who already played keep everybody. Without it all packs are there from the start.
- **Coins**: one for each level (three for every fifth), one the first time they see you on a day, and now and then one is found. `coins` is what is in the purse, `rarityOf(thing)` says how rare something is and `priceOf(thing)` what it costs because of that (`RARITY` has the price and colours of each step, `byRarity(list)` puts a list in that order), `owns(id, kind, thingId)` and `buy(id, kind, thingId)` are for one mascot; `kind` is `'wear'`, `'colours'` or `'foods'`. `coinIcon` is its picture as an image address, `COIN` the same for `paint()`.
- **Small pictures**: `tidy(pack, px)` takes a drawn frame and leaves out what floats beside or above the mascot, such as smoke, before you cut it to size. Its hat, its shadow and anything large stay. `still(pack, wear, colour)` draws a mascot standing there like that, also without smoke that touches a hat ([`tidy.js`](tidy.js)).
- **Backgrounds**: `backs(id)` lists what can be behind a mascot, as `{ id, kind, scene, rarity, open }`: a place of its own, its room, the meadow and the trips. `scene(id)` is the one it has, `back(id, which)` changes it, and `travel(id)` pays for a trip, for all of them. `backgrounds.backdrop(scene, look)` draws what stands still, `backgrounds.moving(scene, f, look)` what moves in front of that, and `backgrounds.cut(scene, w, h, look)` both in one picture of any size, with the feet on row `look.feet`; each gives `{ w, h, data }`, and `.onto(canvas)` paints it. Put the feet on row `backgrounds.FEET`, in the middle ([`backgrounds/index.js`](backgrounds/index.js)).
- **Snail post**: with `snail: { runsOn: 30 }` a snail comes by with a bundle once somebody has been active for long enough, up to twice a day; `runsOn` is for how many seconds they count as active after they last did something, more where the host hears less. Then the coin of the day is in its first bundle, no lucky coins are found, and epic and legendary things cost more (`mascots.priceOf(thing)` says what). `mascots.snail` is how far it is: `{ k, ready, left, done, had, next }`, or `null` where it doesn't come. Bundle number `next` has a treasure in it: something from another plugin that can't be bought, see `treasures.js`. The setting `snail` turns it off. It puts the bundle down whatever somebody is at and goes home; the bundle stays until it is opened. A click takes the bundle from its back, and it can be carried about like a mascot. All numbers are in `parcels.js`. The host reports what is done by hand through `world.touched`, and longer work through the state.
- **Birthdays** come by themselves: `since` in a mascot's save is the day it moved in, and `feted` how many were held. `hush: () => boolean` is true while none is to begin, during a film or a focus timer for example.
- **Seasons**: an outfit with a `season` is given to everybody who lives here once that has begun, and stays theirs. `SEASONS` in [`rules.js`](rules.js) says when each one is. With the setting `season` they put the festive ones on by themselves while you have picked nothing: a small one every day, and the whole costume (`slots.full`) on the days its `big` names.
- **Rewards**: an outfit, colour or snack with `reward: 'shared'` is for something people did on your page. It has no price, no season brings it, the setting `unlocked` leaves it closed, and `onShow(kind, thing, own)` says whether to list it yet. With `reward: 'tip'` it is a thank-you for a tip: `sealed(kind, thing, own)` is true until it is theirs, for a page that shows it with a seal on it before that. `award('shared')` gives it to every mascot for good, one of them says so (`rewardNew`), and it returns `true` when somebody got something new. The save remembers the award, so whoever moves in later gets theirs too, and starting over keeps it.
- **Characters**: a pack says what its mascot starts with the others (`pranks`: chase, wake, fish, lullaby, tower, campfire) and how it takes such things. `world.together.play('chase', null, true)` shows one now, `together.possible(id, ids)` says whether these mascots can.
- **Friends and rivals**: every pair remembers what happened between the two (`save.bonds` is how they get along, from -12 to 12, and `save.ties` why). They come closer a little each day, everybody has room for three or so real friends, and at most two pairs don't talk to each other at a time. Whoever took something can say sorry, one try a day, and the third is enough (`sorry: true` in the pack); everybody else has had enough of it after a week. All rules are in [`ties.js`](ties.js), without a page. `world.together.tie(a, b)` gives `'friends'`, `'rivals'` or `''`. `world.together.scenes()` lists every scene those on the page can play, for buttons, and `world.together.start(id, pet)` plays one. Some scenes are only for friends, some only for two certain ones (`friends.js`, `pairs.js`); a button plays them all.
- **The pinboard**: `boardOf(save, ids)` in [`board.js`](board.js) says where everybody's photo hangs and which strings go from one to the other, `drawBoard(packs, board, dressOf, chosen)` draws it, and `whyOf(save, a, b, …)` says why in words.
- **A story in small parts**: with `stories: { hush, told }` a story goes on at the end of an easter egg somebody played by himself, one part a day at most ([`story.js`](story.js)). `hush()` is true while it has to wait, and `told(part, scene)` says that a part has been told. `mascots.story` is how far it is: `{ id, parts: [{ by, day, egg }], end, seen, more }`, or `null` without the option: the first map, with the later ones in `more`, each as long. The next one begins two weeks after the last chest (`MAPS`, `REST`), and `latest(story)` is the one they are at. `readStory(i)` says that people have looked at map number `i`. The setting `stories` turns it off. What the chest gives is a hat for everybody and a few coins.
- **How often** anything happens by itself is in `odds.js`, all of it: pauses, what comes next, and a clock each for easter eggs, scenes and stolen shows. The clocks count time on screen and are saved, so a rare gag stays rare after a restart. An easter egg nobody has seen yet has a clock for itself (`GAP.fresh`): about one in eight hours on screen for all of them together, the first few sooner. Those that were found play as often as before. `test/odds.test.mjs` measures the rates.
- **Secrets**: whoever is near watches, and somebody may walk in and take the bow (`twists.js`). `mascots.mute('bruno', 'flood')` stops one that was found from playing by itself, `mascots.mute('bruno', 'flood', false)` lets it again; the list is `settings.muted`. It still counts as found and plays when you ask for it.
- **Water**: a secret can flood the page (`s.water()`, `water.js`). Everybody lower than the surface swims, or sinks.
- **Playing together**: when several stand on the same ground they throw parties, race, have snowball fights in winter, dress up as heroes, run from what rolls, and use, kick or steal each other's things. `world.together.play('party', world.pets[0], true)` starts one by hand; `world.together.choices` lists what fits right now.
- **Sound**: off unless the host says `defaults: { sound: true }`, as the DSH plugin does, or somebody sets `sound: true`. Most browsers keep a page silent until you have touched it, and nothing is saved up until then; where sound is allowed from the start, you hear them arrive. `hello(id)` on the store lets you hear a mascot when somebody picks it, also while there are none on the page. `volume` goes from 0 to 10, and `ears` is `'single'` (the same in both ears, as it starts) or `'stereo'` (from the side they are on, kept only when it was chosen with `set`, which saves `ownEars` with it). What you see is what you hear: animations, things that fall, the ball and the little ones. Everyday things such as typing are softer when they do them by themselves, and fade the longer they go on. Whoever walks, flies or rolls about by itself is heard for a few soft steps at the start only, softer still with more of them on the page; in scenes, and when you asked for it, you hear the whole way. Standing about is silent, and one tune plays at a time. For the carol, `world.sounds.sing(pets)` gives each a part ([`carol.js`](carol.js)), and `world.sounds.jam(pets)` does the same for the band ([`band.js`](band.js)). In a scene, `s.sound(name)` makes a noise, `s.voice(pet)` lets somebody be heard while it speaks, `s.music(name)` plays under it until it is over, and `s.mute(pets)` keeps somebody silent. Nothing is heard in quiet mode, while you type (`quietTyping`), or when the page is hidden. In a page you can see but aren't using, you hear only what you asked for. The sounds are made in [`sound.js`](sound.js), without any files; which ones there are is up to each pack.
- **While you type**: they hear it in every text field of the page and look to it, see `company.js`; only that something was typed and where the field is. A host that hears of it in another way calls `mascots.world.types(place)`: a box in pixels of the layer, the name of one of the places, nothing for right below them, or `false` for somewhere they can't see. The setting `company` turns it off.
- **Holding still**: pass `still: () => boolean` when your page has a switch of its own; it is asked every time.
- **Progress**: `mascots.save`, `wear(id, outfit)`, `colour(id, colour)`, `pet(id)`, `subscribe(fn)`. For lists of secrets and achievements there are `secretsOf(pack, own)` and `achievementsOf(pack, own)`; each achievement comes with `metal` (`bronze`, `silver`, `gold`, or empty while it is locked), `n` of `of` towards the next step, and `at`, the day of the last one, which `medalDay(at, lang)` puts into words. `icon(pack.id, id, metal)` is its medal as an image address, `pack.badge(id, metal)` the same for `paint()`.
- **Words**: what the player says itself, such as a found secret, the tags on what lies around and the name of the button on each mascot (`open`), is English and stands in [`words.js`](words.js). Pass `t: (key, values) => string` to say it your own way or in another language, for every key in there; with an empty string nothing is said.
- **Bubbles**: what they say is written in English, in the packs and in the scenes. Pass `line: text => string` to say it in another language; return the text itself when you have none for it.
- **A new version**: whoever hosts the mascots finds out about it and calls `offer({ version, notes, update })`, or `offer(null)` when there is none; without a version, `key` names it. A mascot then brings a parcel, once and only while somebody is there. Now and then somebody points at it, with a line from the pack's `post`, four times at most and further apart each time. Only a click unpacks it, and then the panel opens. `newer` is what to say there (`hid` when it was closed with `dismiss()`), `version` and `asks` are for the settings, and the setting `updates` turns all of it off. `lookout({ key, version, ask, wanted, tell })` asks once a day and remembers the answer.
- **A panel** is up to the page. `open` and `show(id, tab)` say which one was asked for; the one for DSH is in [`plugin/src/ui.js`](../plugin/src/ui.js).
- **Somewhere else to save**: `link({ write(kind, value) })`, and `receive(kind, value)` for what comes back. Two windows are merged, and nothing found is lost.
- **Colours**: set `--pxm-bg` `--pxm-text` `--pxm-text-soft` `--pxm-line` `--pxm-accent` `--pxm-font` on the layer.

They stay out of the way: a mascot in front of a button walks aside, and turns see-through while the pointer is on that button. People who ask for less motion get still poses.

| File                                   | What it does                                                      |
| -------------------------------------- | ----------------------------------------------------------------- |
| `store.js`                             | Settings and progress, the front door                             |
| `world.js`                             | The layer: places, clock, what the page says                      |
| `pet.js`                               | One mascot: moving, reacting, your hand                           |
| `animator.js`                          | Plays the drawings and changes smoothly between them              |
| `scene.js`                             | The stage for secrets                                             |
| `sound.js`                             | Makes the sounds and decides when one is heard                    |
| `tunes.js`                             | The tunes of the easter eggs, all our own                         |
| `carol.js`                             | The carol in parts, and who gets which                            |
| `beat.js`                              | Listening to music together: one beat for all, and their places   |
| `company.js`                           | Keeping you company while you type                                |
| `reach.js`                             | How much room a mascot takes, measured from its drawing           |
| `band.js`                              | What the band plays, with an instrument for everybody             |
| `voices.js`                            | Ready-made voices for a mascot somebody makes                     |
| `words.js`                             | What the player says itself, in English                           |
| `speaker.js`                           | The loudspeaker for a sound switch, as an svg path                |
| `plays.js`, `twists.js`                | More scenes for several, and other endings for secrets            |
| `shadow.js`                            | The shadow that grows behind who tells the story by the fire      |
| `water.js`                             | Water over the page                                               |
| `together.js`                          | What they do with each other                                      |
| `mischief.js`                          | Tricks that are meant well                                        |
| `pail.js`                              | The bucket of water, hanging from whoever carries it              |
| `pesky.js`                             | What they do to annoy each other                                  |
| `pranks.js`                            | What they do to each other because of what they are like          |
| `visitor.js`                           | Another mascot who comes by for a scene                           |
| `nap.js`                               | No step between two pictures while nobody moves                   |
| `tag.js`                               | The name of a thing on the ground, when the pointer rests on it   |
| `wishes.js`, `cloud.js`                | What one of them would like today, and the cloud that shows it    |
| `story.js`                             | A story in small parts: when the next one comes, and what is kept |
| `storytelling.js`                      | What happens in each part, with its pictures in `story-art.js`    |
| `treasure.js`                          | What lies under the X of each map, drawn in `treasure-art.js`     |
| `parcels.js`                           | The snail post in numbers: how often, and what is in it           |
| `post.js`                              | A new version: when to ask for it, and the parcel                 |
| `birthday.js`, `party.js`              | When somebody has a birthday, and what they make of it            |
| `cakes.js`, `bakery.js`, `cake-hat.js` | The cakes, the trolley and the hat, and how cakes are drawn       |
| `snail.js`, `finds.js`                 | The snail, its bundle, and things lying by themselves             |
| `snailpost.js`                         | Its way there, the opening and the way home                       |
| `treasures.js`                         | What can't be bought, and which bundles it is in                  |
| `kitchen.js`, `sewing.js`              | Snacks and clothes a pack didn't bring itself                     |
| `little.js` `things.js`                | Helpers, things, food and the ball                                |
| `rules.js` `book.js`                   | Levels, saving, secrets and achievements, without a page          |
| `icons.js`                             | The medals of the achievements                                    |

## Mascots people add themselves

`createShelf` keeps them, `open` reads their files, and the store takes them in and out while the page is open.

```js
import { createShelf } from './pixel-mascots.mjs';

const shelf = createShelf({ store: mascots, name: 'my-app', url: 'my-app/files' }); // without url, or when nothing answers there: this browser keeps them
const stop = shelf.start(); // reads what is kept

const found = await shelf.look(input.files); // a .mascot, its files one by one, a Codex pet, or Aseprite's sheet and JSON
if (found.pack)
  await shelf.keep(found); // it moves in; `found.old` is the one it replaces
else show(found.problems); // [{ at: 'animations.walk.row', text: 'is 7, but ...', level: 'error' }]

shelf.bytes('morel'); // its file, to save
await shelf.remove('morel');
```

- What `url` has to answer is in [`plugin/files.js`](../plugin/files.js). `shelf.broken` lists files that are kept but can't be used, `shelf.shared` says whether the host keeps them.
- They need no room and aren't counted for `starter`. `pack.custom` is true for them. Settings and progress wait when one is taken out or not read yet.
- `mascots.world.together.nameOf(id)` is what a scene is called that one of them brought.
- The format is one table in [`format.js`](format.js): the check, the schema, the guide and the page all come from it. [`custom.js`](custom.js) makes a pack of it, [`steps.js`](steps.js) plays the steps, and [`noises.js`](noises.js) gives it a voice from [`voices.js`](voices.js) and puts the sounds on its pictures. `edit(file, fn)` changes the `mascot.json` in a `.mascot`, `pack.placed` tells which picture makes which sound.

## Things from other plugins

`store.extend(description)` puts places, outfits, colours, snacks, tricks, animations and mascots of somebody else with everything there is, each with `from: { id, name }` for a badge, and gives back `{ react, say, remove }`. What a description holds is in [docs/other-plugins.md](../docs/other-plugins.md). Something wrong in it throws and says where. The setting `without` lists the ones people have switched off.
