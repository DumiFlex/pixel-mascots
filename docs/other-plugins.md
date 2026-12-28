# Mascots in your own DSH plugin

If Pixel Mascots is installed, any other DeepSeek Harness plugin can work with it. Yours can

- show the mascots **places** to stand on, and things to keep off,
- let them **react** to what happens in your plugin,
- bring **outfits, colours, snacks, tricks and animations** for every mascot, or a whole **mascot**.

All of it shows up in the mascots' panel beside their own things, with a ribbon that says which plugin it is from.

<img src="other-plugins.png" width="1100" alt="The panel with things from three other plugins: a propeller cap from Hardware Monitor, a beret from Comfy Chat and a paper hat from Clean Paste, their tricks under Care, and a switch for each in the settings, all with a ribbon in the colour of the plugin">

## Start

Ask for the service `pixelMascots` in the client part of your plugin. Without the mascots nothing happens, and your plugin doesn't need them.

```js
export function apply(ctx) {
  ctx.inject(['pixelMascots'], side => {
    side.effect(() => {
      const mascots = side.pixelMascots.add(things);
      const stop = onBuildFinished(() => mascots.react('cheer', { text: 'The build is ready!' }));
      return () => {
        stop();
        mascots.remove();
      };
    });
  });
}
```

`things` says what you bring. Everything but `id` and `name` can be left out.

```js
const things = {
  id: 'my-builds',
  name: 'My Builds',
  icon: 'nut',
  colour: '#3d6f9e',
  pictures: {
    helmet: {
      rows: ['...kkkkk...', '..kyyyyyk..', '.kyyyyyyyk.', 'kkkkkkkkkkk'],
      colours: { k: '#17131f', y: '#ffd45e' },
    },
    nut: { rows: ['.kkk.', 'kgggk', 'kgkgk', 'kgggk', '.kkk.'], colours: { k: '#17131f', g: '#c3ced8' } },
  },
  places: [{ id: 'log', name: 'The build log', elements: () => document.querySelectorAll('.my-builds-log') }],
  avoid: () => document.querySelectorAll('.my-builds-buttons'),
  outfits: [{ id: 'helmet', name: 'Hard hat', on: 'head', picture: 'helmet', pin: [5, 3] }],
  colours: [{ id: 'steel', name: 'Steel', tones: ['#3d4a5c', '#6f8199', '#b9c7d8'] }],
  snacks: [{ id: 'nut', name: 'Nut', picture: 'nut' }],
  tricks: [
    {
      id: 'cheer',
      name: 'Cheer for the build',
      steps: [
        { do: 'play', what: 'done', or: 'tap', move: 'hop' },
        { do: 'burst', from: 'head', colours: ['#ffd45e', '#c3ced8'], count: 12 },
      ],
    },
  ],
};
```

Something wrong in it breaks neither your plugin nor the mascots. The console says what and where, `mascots.problems` holds it too, and `react` does nothing.

## What you can bring

`id` is made of small letters, digits and hyphens. Names are shown as you write them, so translate them yourself: on a change of language `remove()` and `add()` again.

`icon` and `colour` are for the ribbon on your things: a picture of at most 11 by 11 pixels, and a colour white letters can be read on. Without them it is violet, with a piece of a puzzle. A card has room for about eleven letters, and of a longer name it shows the first words.

| Field        | What it holds                                                                                                                                                                                                            | At most |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `pictures`   | Drawings by name, see below                                                                                                                                                                                              | 80      |
| `places`     | `id`, `name`, `elements()`. `at(element)` gives another height than the upper edge, in pixels of the window. `hang: true` is for those who hang below things. `on: false` leaves it switched off until somebody wants it | 12      |
| `avoid`      | A function with the elements nobody should stand on or in front of                                                                                                                                                       |         |
| `outfits`    | `id`, `name`, `on` (`head`, `neck` or `full`), `picture`, `pin`, `fits`. A whole costume, `full`, has `head`, `neck` and `tones` instead, at least one of them                                                           | 40      |
| `colours`    | `id`, `name`, `tones`: three colours from dark to light                                                                                                                                                                  | 16      |
| `snacks`     | `id`, `name`, `picture`                                                                                                                                                                                                  | 16      |
| `tricks`     | `id`, `name`, `steps`                                                                                                                                                                                                    | 24      |
| `animations` | `id`, `name`, `frames` (pictures), `for`, `feet`, `fps`, `once`, `moments`                                                                                                                                               | 40      |
| `mascots`    | Addresses of `.mascot` files, or their bytes                                                                                                                                                                             | 4       |

Outfits, colours, snacks and tricks are for everybody. With `for: ['gus', 'moby']` only those get them. The mascots are `cobble`, `rollo`, `bruno`, `gus`, `moby`, `brick`, `nimbo` and `nook`.

`rarity` sets the price: `common` 1 coin, `uncommon` 2, `rare` 3, `epic` 6, `legendary` 10. Without it, it is `common`. The snail post never brings what is yours while your plugin is there.

**Places** are switched on and off by people, under the map in Settings, Places. A place should be 60 pixels wide or more. An element can be a place and be avoided at once: then they stand on its edge, and never in front of it.

**Costumes and colours** need a mascot that can be dyed. One without that gets what can be seen on it.

**Mascots** are made with the [mascot maker](https://dumiflex.github.io/pixel-mascots/make.html). If one with the same id lives there already, yours stays out.

## Pictures

One letter is one pixel, a dot is nothing. The picture looks to the right: for those who look left it is turned over.

| Where           | Largest    | `pin`: the pixel that sits on the mascot               |
| --------------- | ---------- | ------------------------------------------------------ |
| Head            | 44 by 32   | On top of the head. Without it, the middle at the foot |
| Neck            | 44 by 32   | At the throat. Without it, the middle at the top       |
| Snack           | 16 by 16   |                                                        |
| `icon`          | 11 by 11   |                                                        |
| Animation frame | 128 by 128 | `feet`: where it stands. Without it, the middle below  |

Give it a dark outline, `#17131f` is ours. On the eight mascots their own outline takes its place, so it is never drawn twice.

A picture file works as well, one pixel for one pixel:

```js
const helmet = await side.pixelMascots.picture(new URL('helmet.png', import.meta.url).href);
```

### One for each head

One picture is the same size on everybody. Between 11 and 15 pixels wide it can be worn by all eight, but it is small on a wide head. It looks best when each gets one of its own, with `fits`. Who isn't in it wears `picture`.

```js
const hat = {
  id: 'helmet',
  name: 'Hard hat',
  on: 'head',
  picture: 'helmet',
  fits: { moby: { picture: 'helmet-wide', pin: [10, 8] }, brick: { picture: 'helmet-square', pin: [14, 9] } },
};
```

| Mascot                          | Rollo | Salty (`cobble`) | Bruno | Gus | Moby | Brick | Nimbo | Nook |
| ------------------------------- | ----- | ---------------- | ----- | --- | ---- | ----- | ----- | ---- |
| Hat without its brim, in pixels | 14    | 26               | 19    | 11  | 20   | 28    | 27    | 26   |

A hat sits well when it is one pixel wider than the head on each side, only its brim sticks out, and its lower edge is just above the eyes. The things of Hardware Monitor, Comfy Chat and Clean Paste are drawn for each of them in [player/guests.js](../player/guests.js).

## Tricks and animations

A trick is a list of steps, and people find it as a button under Care. The steps are those of [a mascot's own file](../starter/FORMAT.md#step-play): walk, jump, show a picture, throw it, say something, burst into stars and more.

`play` and `keep` take one of your animations, or a state every mascot has, such as `tap`, `done`, `failed` or `waiting`. If only some have it, say with `or` what the others do. `move` puts a movement on top (`hop`, `shake`, `droop`, `spin` ...), so you need no drawing for each mascot.

An animation of your own is a drawing of the whole mascot, so it says with `for` whose it is. `moments: ['moment']` lets it happen by itself now and then.

## Reactions

```js
mascots.react('cheer', { text: 'The build is ready!' });
mascots.react([{ do: 'play', what: 'failed', move: 'droop' }], { text: 'The build failed', onClick: openLog });
mascots.say('Still building', { who: 'gus' });
```

| Option    | What it does                                                                                               |
| --------- | ---------------------------------------------------------------------------------------------------------- |
| `text`    | What they say, up to 160 letters                                                                           |
| `onClick` | What a click on the bubble does                                                                            |
| `who`     | The mascot it has to be. Without it, somebody who has time                                                 |
| `asked`   | `true` when somebody pressed a button for it just now. Then neither the 20 seconds nor typing hold it back |

One of them does it. `react` and `say` tell you with `true` whether anybody did. It is `false` when nobody is out or has time, in quiet mode, while somebody is typing, and when your last reaction was less than 20 seconds ago. If the news is still true later, try again then.

Keep it to what people are waiting for or should know. A mascot that comments on everything is soon sent away.

## Who decides

People do. Under Settings, Mascots, each plugin has a switch, and with it off nothing of yours is there. Quiet mode, speech bubbles switched off and the places they chose count for you as well.

`remove()` takes everything out again. What somebody bought and wore is remembered for when it is back.

## Plugins that do it

- [Hardware Monitor](https://github.com/DumiFlex/dsh-hwmon): they sweat when the graphics card gets hot
- [Comfy Chat](https://github.com/DumiFlex/dsh-comfy-chat): they stand on the bar with the picked images, and paint when yours are ready
- [Clean Paste](https://github.com/DumiFlex/dsh-clean-paste): they file away what you paste
