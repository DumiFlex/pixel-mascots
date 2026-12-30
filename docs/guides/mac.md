# The mascots on your Mac

**English** · [中文](../zh/guides/mac.md) · [日本語](../ja/guides/mac.md) · [Español](../es/guides/mac.md) · [Français](../fr/guides/mac.md) · [Deutsch](../de/guides/mac.md) · [Русский](../ru/guides/mac.md) · [Português](../pt/guides/mac.md)

An app of their own: they walk along the Dock and the top edges of your windows, whatever program you use.

<img src="images/mac.gif" width="800" alt="A Mac desktop: Salty rides on a window that moves, Rollo walks on another, Bruno and Gus walk on the Dock">

It is a first test version for macOS 13 and newer. It was tried on macOS 15 and 26 on test computers, not on every Mac.

## Install

1. Open the [downloads](https://github.com/DumiFlex/pixel-mascots/releases?q=desktop) and take the newest version:
   - **Mac with Apple silicon (M1 or newer):** the file that ends in `mac-arm64.dmg`.
   - **Mac with an Intel processor:** the file that ends in `mac-x64.dmg`. Which one you have is in the Apple menu under **About This Mac**.
2. Open it and drag **Pixel Mascots** into **Applications**.
3. Start it from there. Nobody has paid Apple to check it, so your Mac refuses the first time: press **Done**, open **System Settings › Privacy & Security**, scroll down and press **Open Anyway** next to Pixel Mascots. You only do this once for each version.
4. A window asks who moves in.

How to build it yourself is in [its README](../../desktop/README.md#working-on-it).

## First steps

- Click a mascot to tickle it, drag it anywhere, right-click it (or click it with Control held down) or press the three dots beside it for a small menu: a photo you can copy or share right away, a snack, an outfit, the book, quiet for now, and its panel. Drag the panel by its picture to put it somewhere else. The icon in the menu bar has the panel too, and sends everybody away until you bring them back.
- **Play** in that menu starts a small game with this mascot, right there on your desktop and only with the mouse: rock, paper, scissors, catching snacks, or getting your key back while it looks away. Each takes less than a minute. A win brings experience, the first one of the day a snack too. A click anywhere else ends it. When you have a quiet moment, one of them may ask you for a game.
- **Settings › Places** has the screens they may use and a choice for each program. **Settings › App** has whether they start when you log in, and shortcuts with Control or Option.
- When something fills the screen, a game or a film, they leave it and come back afterwards. Want them to stay? Switch the program on under **Settings › Places › Programs › Full screen**, or tick it in the menu of the icon in the menu bar after it has been in full screen once. There they only stand and watch: they make no sound, and every click goes to the program.
- **Care** in the panel has **Keep this moment**: a postcard, a photo or a collecting card of what they just did. Drag it into a chat or a folder, or press **Share** for the share menu with AirDrop, Messages and Mail.
- **Time** in the panel has a focus timer with breaks and any length up to three hours, and reminders, once or on the days you pick.
- **Friends** in the panel lets your friends’ mascots visit you, and yours visit them. Switch on **Meet friends**, type the name you go by and pick who goes along, give each other your codes and add them, then press **Visit**. Everybody brings one, up to six in a room, and all of you see the same scenes with the same winner. There is no chat: from the small menu they wave, dance or hold up an **emoji**. **Focus together** starts one hourglass for everybody who says yes. Your own timer sends visitors home. In quiet hours, in full screen and when your connection drops for a moment, everybody keeps their place. One of yours says when a friend is there; a switch on that page turns it off.
- Each mascot has 22 emojis. Six are there from the start; the others come with levels, easter eggs, coins or the snail, never for real money.
- **Cards by airmail** need no server and no codes. Choose **Airmail** for a picture in the book and send it in any chat: the mascot on it comes along. Got one? Copy the picture and press **Paste a card** under **Friends**, or drop it on a mascot. Your friend’s mascot leaps out, stays for half an hour and leaps back in, and the card goes into your book. The striped edge says which mascot it is, what it wears and the name you typed there, so send the whole card.
- **What the server hears.** Friends need a small server in between, and only while **Meet friends** is on does the app talk to it. It hears which mascot you bring, what it wears and its level, the name you go by if you typed one, that you are away or focusing, and what it does with the others. Your friends see that name, and so do their friends in the same room. It never hears what you call your friends, a window, a program or anything else you type. It keeps nothing and writes down no address, and your friends don’t see yours. Questions about it: [open an issue](https://github.com/DumiFlex/pixel-mascots/issues).
- Do you stream? **Settings › App › Stream window** opens a window with only the mascots you pick in it: a see-through strip, a small picture with one of their places behind them, or as large as the whole stream, where they stand on lines you draw on your webcam or the chat. In OBS add **macOS Screen Capture**, set it to **Window Capture** and choose **Pixel Mascots for your stream**. It can lie behind your game. Whoever is in it leaves your desktop meanwhile.
- Now and then one of them would like something: a picture with a friend, a snack, its hat on. A small cloud over its head shows what. Click it, and it happens and brings a coin. It is one wish a day, and when you do nothing it goes away by itself. The switch is **Wish for something now and then** in the settings.
- The app speaks the language of your system: English, 中文, 日本語, Español, Français, Deutsch, Русский or Português. **Settings › App › Language** has another one, and it changes at once.
- Do you work with Claude Code, Codex or OpenCode? **Settings › Behaviour › News from coding tools** gives each of them a mascot. It works while the tool works, calls you when the tool asks you something, and tells you when it is done. Every tool is off until you switch it on, and you see first what is written into its settings. In Codex, type `/hooks` afterwards and allow the lines. Everything stays on your Mac.

It asks for no permissions: not for Accessibility, not for Screen Recording. That is why one thing is missing that they do on Windows: they can’t shake your windows.

## Update and remove

When there is a new version, one of them brings you a parcel, and **Download** in the panel gets it. Quit the app with the icon in the menu bar, open the new file and drag it into **Applications** again, in the place of the old one. For that the app asks GitHub once a day, and for the names in the gallery of the book too; nothing about you is sent. To remove it, switch off the coding tools and **Open at login** in its settings, quit it and move it to the Trash. Levels and clothes stay in `~/Library/Application Support/Pixel Mascots`; delete that folder if you don’t want them anymore.

## If something is off

- **They stand still:** **Reduce motion** is on in your Mac’s settings. **Settings › App** has a switch to move all the same.
- **They avoid a program:** look under **Settings › Places**, at the end.
- **They don’t dance to music:** that needs macOS 14.2 or newer, and a program that is known for music, like Music or Spotify.

What it knows about you, and how it is built, is in [its README](../../desktop/README.md).
