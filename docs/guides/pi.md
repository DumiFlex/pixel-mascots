# The mascots in Pi

**English** · [中文](../zh/guides/pi.md) · [日本語](../ja/guides/pi.md) · [Español](../es/guides/pi.md) · [Français](../fr/guides/pi.md) · [Deutsch](../de/guides/pi.md) · [Русский](../ru/guides/pi.md) · [Português](../pt/guides/pi.md)

They live on the message box of [Pi](https://pi.dev), the coding agent for the terminal, and show what it is doing. The text stays readable between and around them.

<img src="images/pi.gif" width="800" alt="Pi in a terminal: Rollo changes colour while a question is thought over and Gus lays out things in front of Bruno, then Rollo hammers and Gus sorts folders. When the answer is there, Rollo holds up a tick and Gus gets a medal">

You need Pi 1.12 or newer, and a terminal with 24-bit colour.

## Install

In a terminal:

```bash
pi install npm:pi-pixel-mascots
```

Then start Pi, or type `/reload` if it is running. A window asks who moves in.

## First steps

- `/mascots` opens their panel, `/feed` gives everybody a snack.
- With the mouse: click one, stroke it, or pick it up and put it down somewhere else. The three dots beside it open the panel. A click beside the panel closes it, and so does Escape.
- In Kitty, Ghostty, Rex, foot and Windows Terminal (1.22 or newer) they are real pictures, small and sharp. Any other terminal draws them with block characters, and so does every terminal inside tmux. If they are too coarse there, try **Settings › App › Fine blocks**: if you see empty boxes, the font has none yet.
- In the way? **Settings › Sound** in the panel has a quiet mode. There are no sounds in Pi.
- While you work, a post snail brings a bundle, at most twice a day: snacks, sometimes coins, and now and then something to wear. Click it, and one of them opens it. The snail puts it down and leaves again while you go on working, and the bundle waits for you.
- Now and then one of them would like something: a picture with a friend, a snack, its hat on. It says so in a speech bubble. Click it, and it happens and brings a coin. It is one wish a day, and when you do nothing it goes away by itself. The switch is **Wish for something now and then** in the settings.
- Rather nobody at all? Turn off **Settings › Mascots › Show mascots**, and they all leave until you switch it on again. Levels and clothes stay.

## Update and remove

Pi says when there is a newer version. This gets it:

```bash
pi update --extensions
```

And this removes the mascots. Their levels and clothes stay in `~/.pi/agent/pixel-mascots.json`, in case you want them back:

```bash
pi remove npm:pi-pixel-mascots
```

## If something is off

- **Nobody is there:** `pi list` has to show `npm:pi-pixel-mascots`. If it does, type `/reload`.
- **Clicks do nothing:** Pi passes the mouse on in full screen only. Type `/settings` and set **TUI mode** to `fullscreen`. With `/mascots` and `/feed` everything works without a mouse too.
- **The colours look wrong:** the terminal has no 24-bit colour, or tmux takes it away.
- **Something else?** [Tell us](https://github.com/DumiFlex/pixel-mascots/issues).

More about it is in [its README](../../pi/README.md).
