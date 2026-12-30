# The mascots on your Linux desktop

**English** · [中文](../zh/guides/linux.md) · [日本語](../ja/guides/linux.md) · [Español](../es/guides/linux.md) · [Français](../fr/guides/linux.md) · [Deutsch](../de/guides/linux.md) · [Русский](../ru/guides/linux.md) · [Português](../pt/guides/linux.md)

An app of their own: they walk along the bottom of the screen and the top edges of your windows, whatever program you use.

<img src="images/linux.gif" width="800" alt="A Linux desktop: Salty and Rollo stand on two windows, Bruno and Gus walk along the panel at the bottom">

It is a first test version, for 64-bit computers with an Intel or AMD processor. It was tried on Xfce, GNOME and KDE Plasma in a test environment, not on every distribution.

## Install

1. Open the [downloads](https://github.com/DumiFlex/pixel-mascots/releases?q=desktop) and take the newest version:
   - **Debian, Ubuntu, Mint and relatives:** the file that ends in `.deb`. Open it, or run `sudo apt install ./Pixel-Mascots-*-amd64.deb` in its folder.
   - **Everything else:** the file that ends in `.AppImage`. Allow it to run in its properties, or with `chmod +x Pixel-Mascots-*.AppImage`, and open it. Nothing gets installed.
2. Start **Pixel Mascots**. A window asks who moves in.

How to build it yourself is in [its README](../../desktop/README.md#working-on-it).

## What they can do on yours

Linux desktops differ in how much an app may know, and the settings only offer what works on yours:

| Your desktop                                           | What they do                                                                                                            |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Any desktop under X11: Xfce, Cinnamon, MATE and others | Everything                                                                                                              |
| KDE Plasma 6 under Wayland                             | Everything, except that Gus can’t take the pointer, nobody can shake a window and shortcuts don’t work                  |
| GNOME and others under Wayland                         | They live along the bottom and the top of the screen. No app is told where the windows are, so they can’t stand on them |

## First steps

- Click a mascot to tickle it, drag it anywhere, right-click it or press the three dots beside it for a small menu: a photo you can copy right away, a snack, an outfit, the book, quiet for now, and its panel. Drag the panel by its picture to put it somewhere else.
- **Play** in that menu starts a small game with this mascot, right there on your desktop and only with the mouse: rock, paper, scissors, catching snacks, or getting your key back while it looks away. Each takes less than a minute. A win brings experience, the first one of the day a snack too. A click anywhere else ends it. When you have a quiet moment, one of them may ask you for a game. On GNOME under Wayland there is only rock, paper, scissors, because nobody tells the app there where the pointer is.
- If your desktop shows icons by the clock, one of them opens the panel too, and its menu sends everybody away. Where there is none, start **Pixel Mascots** again to open the panel.
- **Settings › Places** has the screens they may use and, where they can stand on windows, a choice for each program. **Settings › App** has whether they start when you log in.
- When something fills the screen, a game or a film, they leave it and come back afterwards. Want them to stay? Switch the program on under **Settings › Places › Programs › Full screen**, or tick it in the menu of the icon by the clock after it has been in full screen once. There they only stand and watch: they make no sound, and every click goes to the program. This works on X11, not under Wayland. On GNOME under Wayland they only notice some programs: for the others, switch them off meanwhile with **Settings › Mascots › Show mascots**.
- **Time** in the panel has a focus timer with breaks and any length up to three hours, and reminders, once or on the days you pick.
- **Friends** in the panel lets your friends’ mascots visit you, and yours visit them. Switch on **Meet friends**, type the name you go by and pick who goes along, give each other your codes and add them, then press **Visit**. Everybody brings one, up to six in a room, and all of you see the same scenes with the same winner. There is no chat: from the small menu they wave, dance or hold up an **emoji**. **Focus together** starts one hourglass for everybody who says yes. Your own timer sends visitors home. In quiet hours, in full screen and when your connection drops for a moment, everybody keeps their place. One of yours says when a friend is there; a switch on that page turns it off.
- Each mascot has 22 emojis. Six are there from the start; the others come with levels, easter eggs, coins or the snail, never for real money.
- **Cards by airmail** need no server and no codes. Choose **Airmail** for a picture in the book and send it in any chat: the mascot on it comes along. Got one? Copy the picture and press **Paste a card** under **Friends**, or drop it on a mascot. Your friend’s mascot leaps out, stays for half an hour and leaps back in, and the card goes into your book. The striped edge says which mascot it is, what it wears and the name you typed there, so send the whole card.
- **What the server hears.** Friends need a small server in between, and only while **Meet friends** is on does the app talk to it. It hears which mascot you bring, what it wears and its level, the name you go by if you typed one, that you are away or focusing, and what it does with the others. Your friends see that name, and so do their friends in the same room. It never hears what you call your friends, a window, a program or anything else you type. It keeps nothing and writes down no address, and your friends don’t see yours. Questions about it: [open an issue](https://github.com/DumiFlex/pixel-mascots/issues).
- Do you stream? **Settings › App › Stream window** opens a window with only the mascots you pick in it: a see-through strip, a small picture with one of their places behind them, or as large as the whole stream, where they stand on lines you draw on your webcam or the chat. In OBS add a **Window Capture** and choose **Pixel Mascots for your stream**. It can lie behind your game. Whoever is in it leaves your desktop meanwhile. If it isn’t see-through in OBS on your desktop, choose a colour under **Behind them** and take it out there with a colour key.
- They can celebrate with your viewers too. Click **Open …** under **Set up the stream window** and switch on **React to your stream** under **Celebrations**, and they react to follows, subscriptions, bits, tips, raids and channel points: from a small hello to an act over the whole stream, and a viewer can move in as a little one with their name over it. Choose **Calm**, **Lively** or **Big show**, or say yourself from how many months, bits or viewers on what plays. Press anything there and a small stream shows you what it does; **Try it** plays it in the real one. Either you sign in on Twitch's own page, or [Streamer.bot](https://streamer.bot) tells them, which also knows YouTube, Kick and Ko-fi. There, start the WebSocket Server under **Servers/Clients**. They only listen and never write anything.
- The app speaks the language of your system: English, 中文, 日本語, Español, Français, Deutsch, Русский or Português. **Settings › App › Language** has another one, and it changes at once.
- Do you work with Claude Code, Codex or OpenCode? **Settings › Behaviour › News from coding tools** gives each of them a mascot. It works while the tool works, calls you when the tool asks you something, and tells you when it is done. Every tool is off until you switch it on, and you see first what is written into its settings. In Codex, type `/hooks` afterwards and allow the lines. Everything stays on your PC.

## Update and remove

When there is a new version, one of them brings you a parcel, and **Download** in the panel gets it. Install the new `.deb`, or put the new AppImage in the place of the old one. For that the app asks GitHub once a day, and for the names in the gallery of the book too; nothing about you is sent. To remove it, run `sudo apt remove pixel-mascots`, or delete the AppImage. Levels and clothes stay in `~/.config/Pixel Mascots`; delete that folder if you don’t want them anymore.

## If something is off

- **They stand still:** animations are turned off in your system. **Settings › App** has a switch to move all the same.
- **They avoid a program:** look under **Settings › Places**, at the end.
- **They only walk along the bottom:** your desktop runs under Wayland and tells no app where windows are. If your login screen offers an X11 session, they can do everything there.

What it knows about you, and how it is built, is in [its README](../../desktop/README.md).
