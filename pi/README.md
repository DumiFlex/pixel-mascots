# Pixel mascots for Pi

Twelve small mascots that live on the message box of [Pi](https://pi.dev). They show what Pi is doing: thinking, writing, using a tool, making room in its memory, waiting for you, done or failed. In between they wander about, bring you things, eat, grow, play together and have secrets to find.

<p><img src="https://raw.githubusercontent.com/DumiFlex/pixel-mascots/main/docs/guides/images/pi.gif" width="800" alt="Pi in a terminal: Rollo changes colour while a question is thought over and Gus lays out things in front of Bruno, then Rollo hammers and Gus sorts folders. When the answer is there, Rollo holds up a tick and Gus gets a medal"></p>

## Install

```bash
pi install npm:pi-pixel-mascots
```

Then start Pi, or type `/reload`. It needs Pi 1.12 or newer and a terminal with 24-bit colour. The [guide](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/guides/pi.md) goes through it step by step. `pi update --extensions` gets a newer version, `pi remove npm:pi-pixel-mascots` removes them.

## Use

- The first time, a window asks who moves in. The others follow for coins, which levels and the snail post bring.
- Each of them has a birthday, counted from the day it moved in: a cupcake after a month, and every year a cake, a song and a hat nobody can buy.
- `/mascots` opens the panel: snacks, tricks, outfits, what they found, their album, settings. The three dots beside a mascot do the same. The arrows or Tab go from button to button, Enter presses, 1 to 5 change the page, Escape closes it. In the settings you just type what you look for.
- `/feed` gives everybody a snack.
- They keep an album, a page in the panel: now and then one of them takes a picture of something special, and a red number says how many are new. **Save** and **Save film** put one into your `Downloads` folder, and **Keep this moment** under **Care** takes one of the last ten seconds. The pictures are in `pixel-mascots/book` in Pi's own folder.
- Click them, stroke them, pick them up and put them down somewhere else. They walk on the message box, Rollo can hang from the top, and Gus flies up to your messages. **Settings › Places** turns places off.
- Are they in the way? **Quiet** beside the pages sends them away for half an hour, an hour, until tomorrow or until you turn it off. **Settings › Sound** has a quiet mode for good: sit still, only peek or hide.
- **Outfits › My looks** keeps outfit, colour and background as one, and can change them every day. **Settings › Mascots** keeps who is out together as a group.

## Good to know

- Only what is painted covers the text. What is behind them can still be selected and scrolled, and they are not in what you copy.
- They step aside while one of Pi's own menus is open.
- In a terminal with Kitty's graphics (Kitty, Ghostty, Rex) or Sixel (Windows Terminal 1.22 or newer, foot, WezTerm and others) they are real pictures, and the text shows right up to their outline. They ask the terminal by themselves; there is nothing to set.
- Anywhere else, and inside tmux, they are drawn with block characters, so any terminal with 24-bit colour will do. **Settings › App** has finer ones for a font that knows them (Cascadia Code does since 2404.23), and blocks for a terminal whose pictures go wrong.
- Pi passes the mouse on in full screen, which is how it starts. With `"tuiMode": "regular"` they are there too, but only listen to `/mascots` and `/feed`.
- There is no sound.
- Levels, coins and clothes are in `pixel-mascots.json` in Pi's own folder (`~/.pi/agent`). Several windows of Pi share them. They are not shared with the mascots of other apps.
- Nothing is sent anywhere. They only hear from Pi that something started or ended, and keep nothing of what you or the model write. To know which colour is behind them and where your messages are, they look at the lines on the screen. The terminal is asked how large a letter is and whether it can show pictures.
- If something goes wrong in here, the mascots leave and Pi goes on.

The code is in `src/`, and what the terminal version for OpenCode has is used from there. `npm run build` in the folder above makes `index.mjs` from it. Based on what, and what the license covers, is in [NOTICE.md](NOTICE.md).
