# The standard for our mascots

What a mascot of this project has, how it behaves and where it has to turn up, so that the next one is as complete as the others. Follow it from top to bottom for a new one, and keep to it when you change an old one.

- How the files are built and what every field means: [mascots/README.md](../mascots/README.md).
- This is about the mascots that come with the project. For one that people make themselves, see [starter](../starter/README.md).
- What can be counted is checked by `test/standard.test.mjs` and `test/sides.test.mjs`. The rest needs your eyes.

## The order

1. **Look around first.** Does the project it stands for have a mascot already? Whose is it, and may we? See [Whose it is](#whose-it-is).
2. **Three or four different ideas**, each walking and doing one thing, next to the others at the same size. The maintainer picks one.
3. **The one that was picked**, standing, walking, running, hopping and asleep. The maintainer says yes. Only then the rest is drawn.
4. **Who he is**, on paper: his temper, his one place where things come from, a habit for each everyday job, what he finds funny. See [Two rules](#two-rules).
5. **The whole set**: [animations](#what-he-has), looks, secrets, sounds.
6. **The others**: [what they do together](#with-the-others).
7. **Every place** he has to turn up in: [the list](#every-place).
8. **Look at all of it**: [before the pull request](#before-the-pull-request).

## Two rules

**1. Nothing comes out of thin air, and nothing vanishes.** A thing is taken from a place that fits the mascot (a bag, the shell, a hat, inside the house, off the ground), got ready (opened, unfolded, switched on, put on), used, and put away the same way. This holds for everyday states and small moments, not only for things people give him. Growing or fading in is no way to arrive. What comes by itself walks, flies, rolls or falls in from outside and leaves again.

Every mascot has **one place of his own** where his things come from and go back to, and it says who he is:

| Mascot | His place                                                        |
| ------ | ---------------------------------------------------------------- |
| Salty  | Out of his hat                                                   |
| Rollo  | Behind his back, with his tail                                   |
| Bruno  | His bird fetches it                                              |
| Gus    | Under his wing, or dragged in from outside because it's stolen   |
| Moby   | He has it in his mouth                                           |
| Brick  | A drawer in himself                                              |
| Nimbo  | Pulled out of his fluff                                          |
| Nook   | Through the window or the door. Nobody else does that            |
| Dunk   | Out of a puddle, or he knows where Gus has hidden it and gets it |
| Mop    | Out of his wool, once he has felt about for it                   |
| Lump   | From under the belly, where everything lost ends up              |
| Noodle | Behind his tail: his nose goes in, the thing comes out           |

**A thing keeps its size, its shape and its look** from the moment it is seen until it is gone:

- It never grows out of a hand or shrinks away in one. If it comes out of something, that thing covers it: it slides out from behind the edge, at its full size.
- It may be opened, unfolded, unrolled or eaten bite by bite, and you see that happen. A cup, a bowl or a tin is not eaten with the food, it is put back.
- It is the same drawing on the ground, in the hand and in use. A scroll stays a scroll.
- Hands touch what they use, at the place one would hold it, for as long as it is used. The eye is at the telescope and the fins are on the keys.
- It passes in front of the body or behind it, never through it.
- It leaves the way it came, or it is thrown, rolled or carried away and slips down behind the edge.
- It stays in one piece while it turns. The bands on a hammer turn with the hammer: at a slant every part is drawn at a slant, also at a small one.

- It moves in whole pixels. Drawn between two, its outline is a pixel wider here and narrower there, and it wobbles all the way it is carried. The drawings have `planted` for that, and a test checks every item.
- In a mouth, what is past the lips is in front of everything, and the rest is hidden in the cheek. If it is too tall for the mouth, the mouth opens wider or it comes out lying down.

- His own things go from where he keeps them straight into his hand, and back from the hand. Only what lies on the ground already is picked up from there (`up` in `art.js`, and `lying`), and nobody puts away what lies there only to take it out again.
- A hand gets everywhere on a path you can follow. It never leaps from one place to the next between two pictures.
- What he holds is in front of what he wears: ties, medals, masks, moustaches and bags never cover it. What floats over him or sits on his head goes above his hat.
- An arm grows out of its hand or shoulder and shrinks back into it. It is never there in one picture and gone in the next, and a hand that holds something is in front of it all the time.
- Nobody goes anywhere for nothing. A hand, a head or a bird that is needed again right away stays where it is, and doesn't go home in between (`stays` in Nook's `art.js` and in Bruno's). Food nobody has to bite into goes straight from the mouth down.

Go through every move with a thing in it picture by picture and check all of these.

**Nobody and nothing comes through the side of the picture.** On a page there is nothing there: whoever walks in at the side appears in mid-air. Nothing is cut off there either, and nothing dissolves.

- Small ones, visitors and things on the ground climb up from behind the edge everybody stands on, a few steps away from him, and walk from there. They leave by going down behind it again.
- Clothes end like clothes do: with a hem, a fringe or a torn edge that follows the body, never in a straight cut across it.
- What a mascot has on stays with it. Nook's hats belong to the house: when he looks out of the roof, a hand pushes the hat off the hatch and pulls it back later. It never turns up on somebody else's head. The house goes down once and stays at that height: what opens is the roof, the hatch, or the bow of the love lock and then its hatch.
- What stands on the ground, such as a bush, a tub or a camera (`stand(…, STANDS)` in `player/plays.js`), is behind everybody who is not behind it or in it. They get there with `vault`: over it, and the sides change up in the air. Whoever is found or climbs out is in front of it again.
- Carrying nothing means empty hands. A drawing never shows a present because nobody said what it holds.
- What belongs in the sky, such as a moon, rises from behind him.
- A tool doesn't float: somebody holds it.

Signs need no origin: thought and speech bubbles, stars when he is dizzy, dust, z's. Confetti does, somebody has to throw it.

**2. Every mascot has habits of his own.** The same job looks different with each: Rollo puts on his glasses to read. Reading, writing, thinking, searching, waiting, being done and going to bed each have at least one habit that would look wrong on anybody else. How he puts things away is a joke or a habit too. If the description fits another mascot as well, it is too generic.

In `art.js`, `item` is for things people give him. Everything else that goes on for a while gets an `intro` and an `outro`: taking it out and getting it ready, and putting it away. In the part that repeats, nothing grows from nothing.

## How he looks

- One flat colour, one thin light edge, a thin shade at the bottom right, a dark ink outline. No soft shading and no painted background behind him.
- As tall as the others when they stand side by side (compare on the page with everybody).
- You recognise him by his outline alone, and still when he is 40 pixels high.
- His eyes can always be seen. Arms never go over them.
- Hands really hold what they hold, and every thing can be recognised.
- **Always look at the hands.** Go through every pose with a paw, a wing or a fin off the floor, in every costume, at eight times the size. The arm starts at the shoulder, bends once at the elbow, and its hand is as wide as the others. It is one outline from the body to the fingers: no line across the shoulder, no gap, nothing that comes out of nowhere.
- Letters are never mirrored, whichever way he faces.
- What is hard stays hard: a house, a brick or a rock doesn't stretch when it jumps. The legs bend, and what is loose on it swings.
- A face keeps its pixels. When the body turns, eyes and mouth go where the turn takes them, upright or turned by a quarter, and are never drawn at an angle (`level` in most `art.js`, `place` in Nook's). `test/faces.test.mjs` counts their shapes.
- A mouth is open only while something comes out of it or goes in: open it on the frames that have a sound.
- What comes off him (feathers, crumbs) has the colour you see on him in that costume, lands on the floor and fades there.
- Nothing is cut off at the edge of the picture, and one pose flows into the next.

**Hats.** A hat has a front, a side and a way it looks when he turns round. Draw them all:

- **From the side** it looks where he looks. The peak, the goggles or the snake are at the front, one flap hangs behind his eye, and what falls down his neck is at the back.
- **From the front** it is a picture of its own, not the one from the side. It sits in the middle of his head, and what hangs down hangs on both sides, beside his face.
- **Looking back** he wears it the other way round, so its front stays in front. Letters and a skull stay readable.
- **It fits his head.** One pixel wider than the head on each side, its lower edge just above his eyes, with no strip of head over it and no gap under it. Flaps are shorter or further out on whoever has his eyes near the side.
- **It stays on** when he walks, sleeps, falls over and lies on his back. A small pattern is never turned by the computer: draw it leaning, or move it in whole pixels.
- **An animal on his head** is small and round, with simple eyes, and holds on. It is never made larger to fit a wide head: its arms get longer.

Who is seen from the front only (Salty, Brick, Nimbo, Nook, Lump, Noodle) needs one picture. Moby's body stays where it is and only his face goes round it, so his hat has to go along: the side, then the front, then the other way round. `player/story-hats.js` draws one hat for all twelve this way: `side` and `front` with the width of every head, and `OWN` for what somebody needs differently. His `tailor` in `art.js` has to take `front`. `test/hat-views.test.mjs` looks whether the eyes stay free to every side, whether the hat sits on him, and whether there is a front. Then look yourself, enlarged: to the left, to you, to the right, asleep, dizzy and fallen over.

**Rounds.** The player keeps the pictures of an animation that goes round and shows them again, so from the second round on every round has to be like the one before: `f` in it goes round as well (`sin(f * TAU / 24)`, not `sin(f / 4)`). When something really has to go at a pace of its own, its name goes into `DRIFTS` (an animation) or `LIVELY` (an outfit) in `player/kept.js`, and it is drawn every time. The tests say which.

**Walking.** The foot in the air goes forward, the foot on the ground stays where it is while the body moves on. In the picture that means: on the ground a foot goes _against_ the way he walks. This went wrong more than once, and it looks like walking backwards. It holds for everything that walks, in secrets and small moments too: visitors, small ones, chicken legs. Whoever comes in from the left faces right, and turns round before leaving. Nobody goes somewhere and slides back. The tests count every way of walking a mascot has, and you look at it as well: walk him past something that stands still.

## What he has

| What                    | How much                                                                                                                                                                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Animations              | Names and numbers for each kind are in [`site/kinds.mjs`](../site/kinds.mjs)                                                                                                                                                          |
| Secrets                 | 28: one found on the wall (`on: 'wall'`), one in space (`on: 'space'`), two in winter clothes. None that another mascot has, and no two hints alike. One that fills the page takes 6.5 seconds at most                                |
| Somebody else's secrets | 4 he copies in his own way (`copies`), and his way to cut the spy's wire (`cuts`)                                                                                                                                                     |
| Looks                   | 30 or more, sorted into head, neck, hand and costumes (`slots`). For each season something small and a whole costume, Christmas does for the winter. A costume changes his outline. Hats sit right in every pose, also when he sleeps |
| Colours                 | 4 or more                                                                                                                                                                                                                             |
| Hero costume            | `costume`, with a hero pose in golden rays                                                                                                                                                                                            |
| Birthday                | A cake of his own in `player/cakes.js`, about as wide as he is, with one joke, and the width of his head in `FIT` in `player/cake-hat.js`, so the cake to wear sits in the middle and a pixel over on each side                       |
| Food, things            | 7 dishes, 8 things. Each does something, and he eats what he was given                                                                                                                                                                |
| Achievements            | 8 of his own, each with a drawn medal (`tools/badges.mjs`)                                                                                                                                                                            |
| Special moves           | 4 or more in `acts.js`                                                                                                                                                                                                                |
| A wish of his own       | `wish` in the pack: what he would like now and then, with the picture for the cloud over his head                                                                                                                                     |
| His temper              | `gaze` (how he looks at the pointer), `shake` with `shaken` and `woozy`, `swim`, `slip`, `watches`, `onlooker`, `pranks`, `crowd`                                                                                                     |
| His little ones         | They help as subagents and come along in scenes                                                                                                                                                                                       |
| Emojis                  | 22, in `tools/emojis/<id>.js`                                                                                                                                                                                                         |

Give rarities by what the others have: the same thing is equally rare for all of them.

## How he behaves

- He leaves by the side. Down only when there is no side. Off an edge he jumps, or flies if he can.
- He is calm. How often things happen by themselves is in `player/odds.js`, for all of them alike. Don't add to it.
- Words are in speech bubbles that cover no face and no other bubble. Only noises stand there as loose letters.
- He never suffers and never begs. Hungry moments are jokes, and nobody minds when a wish isn't granted.
- A scene that is cut short lets everybody in it go.
- An action that has to be watched closes the panel it was started from.

## With the others

- Music: `tunes`, what only he listens to music with, and `nod`, listening with empty hands (states `listen` and `nod`). A beat is half a second and a round is eight of them, and he sways as the others do (`Math.sin` over four beats, to the right first), so that everybody moves together. Notes come out from behind something and are gone when the round is over. Nothing he puts down may be needed by a neighbour: `player/beat.js` measures how far his picture goes to each side and gives him that much room.
- While you type: `mind`, sitting with you and looking down at the text, in rounds and without a sound. When the text is somewhere else the drawing gets `gaze` (or `lx` and `ly`), and then nothing may stay behind that only makes sense for a text below. `types`, typing along in his own way, and `well`, a small nod of about a second once you are done (states of the same names). None of them ever looks as if he had read what you wrote.
- The band: an instrument nobody else has (`player/band.js`, its picture in `player/pictures.js`) that he plays while the others play theirs, and a turn to begin the carol (`player/carol.js`).
- Whom he gets on with from the start (`BORN` in `player/rules.js`), and his lines in `site/together.js`.
- His own things others can take (`props`), and how he holds theirs (`hands`).
- At least one scene only he can start, and one of his secrets that others join (`player/together.js`, `player/twists.js`; Nook's are in `player/neighbours.js`, Dunk's in `player/gentleman.js`, Mop's in `player/blind.js`, Lump's in `player/litter.js`, Noodle's in `player/drowsy.js`).
- Who comes by in a scene is the real mascot, and walks in from the side.
- Those who watch react the way they are: `crowd`, `watches`, `onlooker`, `insulated`, `heavy`, `unmoved`. Nobody has to stand there and stare: everybody notices in their own time and looks first, and only whoever is in the way moves. In a scene use `s.aside(a, b)` for that, and `s.each(guests, …)` when several of them do the same, so they don't do it at the very same instant.
- Not everything is Gus's fault. A joke that blames him needs an ending for when he isn't there.

## How he sounds

- Every animation has a sound, and every beat you see is heard. What is silent on purpose is named in `QUIET` in `test/sound.test.mjs`. The `intro` and `outro` have theirs too: `bag` is what taking out and putting away sounds like for this mascot, `ends` is for the ones that differ.
- A sound lasts as long as what you see: music as long as the record turns, a drill as long as it drills.
- Nothing buzzes: no held note under 100 Hz, none that flips between two pitches or shakes more than about ten times a second (`test/sound.test.mjs`).
- **No footsteps.** Walking, running, carrying and pacing make no step, patter, thump or knock. Running may have a voice, on an early frame: it is heard once, when he sets off. Feet are only heard in a story: `sneak`, `flee`, or a gag of his own.
- **Music lasts as long as its scene**, on any screen. When something crosses the stage, the scene is as long as the stage is wide: give the tune to an animation that goes round, or use `s.music(name, { loop: true })`. In a scene of a fixed length a tune is heard once per cue, so it gets a second one when it would leave a long silence that is not part of the joke.
- He has a voice for the carol (`sing`), the height he talks at (`tone`), and a tune to come in with (`enter-<id>` in `player/tunes.js`).
- All tunes are our own. No known melody, not even a few notes.

## Whose it is

- He is our own drawing. A logo may be the idea, never the picture. A licence for code gives no right to a name or a logo.
- If he stands for somebody else's project, he says so with `basedOn` in the pack, and so do the pages, both `NOTICE.md` and both `README.md`: what he is based on, and "Not affiliated with …". The tests compare the words.
- If somebody else designed him, he only goes in with their yes, and their name is in [CREDITS.md](../CREDITS.md).
- Jokes about films and games are hints: our own drawing, our own words, our own tune.

## Every place

`npm run build` puts him into the player, the plugin, OpenCode and Claude Code. These need a hand:

| Where                                                                                                              | What                                                                                                                                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tailor` in `mascots/<id>/art.js`                                                                                  | Where a hat, a scarf, a colour and a snack from another plugin go on him                                                                                                                                                                                                                                               |
| `player/backgrounds/`                                                                                              | His place in `places.js` or a file of its own like `cave.js`, his room in `rooms.js`, what the room has to the sides and high up in `bays.js`, what moves in both in `live.js`, and `OWN` in `list.js`. Mountains, grass, sand and house walls come from `nature.js`, so all backgrounds have the same level of detail |
| `site/pages/<id>.html`                                                                                             | His page, with `site/icons/<id>.ico` for its tab (the build makes it, and `test/logo.test.mjs` looks), and his window in the row of the others on every page. Who lives next door follows from the order of that row                                                                                                   |
| `site/rooms.js`, `site/home.js`, `site/pages/index.html`                                                           | His room in the house on the front page, and what he does when you arrive                                                                                                                                                                                                                                              |
| `site/friends.js`, `mascot.css`, `surprise.js`                                                                     | What he says, where his surprise button has its words, what it does. The places behind him come from the backgrounds                                                                                                                                                                                                   |
| `site/together.js`, `site/pages/together.html`                                                                     | Who he is, whom he likes, a button for his scene                                                                                                                                                                                                                                                                       |
| `site/card-<id>.png`                                                                                               | The picture for shared links, 1200 by 630                                                                                                                                                                                                                                                                              |
| `site/pet.mjs`, `site/emojis.js`, `site/sound-lab.js`                                                              | The pet for ChatGPT, his emojis, the page for trying out sounds                                                                                                                                                                                                                                                        |
| `mascots/<id>/gifs/`, `mascots/<id>/emojis/`                                                                       | `python tools/gifs.py <id>` and `node tools/emojis.js <id>`                                                                                                                                                                                                                                                            |
| `opencode/src/desktop.js`, `panel.js`, `terminal-panel.js`                                                         | The lists of names                                                                                                                                                                                                                                                                                                     |
| `README.md`, `plugin/README.md`, `plugin/docs/DETAIL.md`, `opencode/README.md`, `claude/README.md`, `docs/guides/` | A section with GIFs, and wherever all of them are named                                                                                                                                                                                                                                                                |
| `plugin/src/lang/*.json`                                                                                           | Everything he says and all his titles, in every language                                                                                                                                                                                                                                                               |
| `docs/<language>/`, `plugin/docs/<language>/`                                                                      | The same section, table row and note in every language ([how](CONTRIBUTING.md))                                                                                                                                                                                                                                        |
| `CREDITS.md`, `NOTICE.md`, `plugin/NOTICE.md`, `opencode/NOTICE.md`, `claude/NOTICE.md`                            | See above                                                                                                                                                                                                                                                                                                              |
| `plugin/CHANGELOG.md`                                                                                              | One line under Unreleased                                                                                                                                                                                                                                                                                              |

If he stands for a place the mascots live in, the GIF in that place's guide shows him.

Two other projects use the built player and are brought up to date after a release: [Wildcard Pipeline](https://github.com/DumiFlex/ComfyUI-Wildcard-Pipeline) (`scripts/sync-mascots.mjs`, his name on its docs page) and its [community website](https://github.com/DumiFlex/Wildcard-Pipeline-Community) (`web/scripts/sync-mascots.mjs`).

## Before the pull request

1. `node tools/check.js <id>` names jumps, things that pop up and what is cut off. Look at each one it finds.
2. Look at every animation once as pictures side by side, in his first look and in one costume. Then the hats, asleep and upside down.
3. Watch him on the page with everybody, together with each of the others, also on a phone.
4. Watch his secrets with somebody near him, and stop some of them halfway.
5. Listen to him, also walking about for a minute.
6. `npm run lint && npm test`.
