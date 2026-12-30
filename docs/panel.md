# One panel, in every place

The mascots' panel is drawn by different code in different places, but it is the same panel: whoever knows one finds everything in the others. Change one, and change the others with it, or say in the pull request what is left.

## Three kinds of controls

| Kind    | What a click does                       | How it looks                                          |
| ------- | --------------------------------------- | ----------------------------------------------------- |
| Tabs    | Shows something else, and nothing more  | Words with a line under the chosen one                |
| Answers | Sets something, one of a few            | One bar with all answers in it, the chosen one tinted |
| Buttons | A mascot does something, or you buy one | Stands alone, on a ground of its own                  |
| Rows    | Opens what is under it, or a page       | A line over the whole width, with an arrow at its end |

A switch is for on and off. A button that changes its words, like _Play ball_, stands last in its row, so it pushes nobody away.

## Calm first

A page shows what you came for, and leads to the rest. It fits without scrolling where it can.

- **Rows.** What is used now and then is folded away under a row that says what is in it. One more click, never two.
- **Short answers.** An answer with more than three choices is one button with the current one on it, and a list. Two or three stand in a bar.
- **The "?".** An explanation is behind the "?" beside the name, not under it. Only what changes something for good, or costs something, says so at once.
- **More about it.** On a page of the settings, what most people never touch is under _More about …_ at its end.
- **Undo instead of asking.** What can be brought back is done at once, and a line at the bottom offers _Undo_ for eight seconds. Only _Start over_ asks first.
- **Nothing disappears.** What is not shown says where it is: snacks nobody has right now are under _All 7 snacks_.

## The pages

Five tabs at most: **Care**, _Windows: **Friends** and **Time**_, **Outfits**, **Finds**. Settings and About are no tabs: they are behind the gear on the stage.

- **Care**: the snacks there are, with the number on each, _All 7 snacks_ and, with more than one mascot out, _Feed everybody_. Then your **favourites**: a right-click on any button of the rows below puts it here, another one takes it away. _Claude, OpenCode and Pi have none: nobody hears a right-click there._ Then the rows _With_ this one and the day it moved in, _Small games_, _All together_ (small tabs: _Games_, _Cosy_, _Pranks_) and the book of moments (_Open the book_, _Keep this moment_). In a terminal the book is a page of its own, **Album**, after Finds, with one picture after the other. _Windows: Show me_.
- _Windows: **Time**_: the focus timer and the reminders. The other places are only open while you use them.
- **Outfits**: small tabs _My looks_, _Head_, _Neck_, _Hand_, _Costumes_, _Colours_, _Backgrounds_. **My looks** keeps outfit, colour and background as one, up to 24 for each mascot, deals a surprise from what you own, and can change them every day.
- **Finds**: small tabs _Secrets_, _Achievements_, and with more than one mascot _Friends_: a pinboard with a photo of everybody, strings between friends and rivals, and why, for whoever you tap.

The **+** beside the faces leads to _Settings, Mascots_, where up to eight **groups** keep who is out together.

## About

A letter from all of them, on paper that is as light in the dark as in the light: _Dear you,_, the text, everybody who comes with the project and is signing, and the three ways to leave a tip as its stamps. At its end _Did you leave one? Then we dress up for you._ with the button _I left a tip_: nobody checks it. Everybody puts on his royal costume at once and celebrates, and the line says thank you from then on. No page counts or shows what somebody without it is missing. Under it the version that runs, with the newer one when there is one, whose the mascots are based on (_Credits_), and the links: website, who left a tip (the gallery on the website), report a problem, all credits, Impressum. The credits always stay on this page, beside the tips. Mascots somebody added themselves don't sign. The words, links and drawn stamps are in [plugin/src/tips.js](../plugin/src/tips.js) and [words.js](../plugin/src/words.js). In ComfyUI the letter is on the extension's page in ComfyUI's settings and not in the panel, because the Comfy Registry wants tips there and nowhere else; the rest of About stays. In Claude the tips are cards under the paper, because a link there has the app's own colour. A terminal without pictures lists the names.

## On the stage

Whoever is shown stands in front of their background ([player/backgrounds](../player/backgrounds/index.js)), one drawn pixel of it as large as one of the mascot, never stretched: where there is less room, less of it is seen. It moves in DeepSeek Harness, in ComfyUI and on Windows; OpenCode, Pi and Claude show it still. A trip that isn't paid for is tried on like an outfit.

_Windows: the picture is also what you drag the panel by. It keeps its place, as a part of the screen, and a double click puts it back into the corner._

At the top right, from left to right: the coins, _Open the book_ (only where the panel has no upper edge for the book to look out from, in DeepSeek Harness, ComfyUI, Claude and OpenCode's app; the red number is on it), _quiet_ (a sun while they are up, a moon while it is quiet: 30 minutes, an hour, until tomorrow at six, or until you turn it off), _clicks go through them_ (the pointer), the sound, the settings (the gear), close. In a terminal, where the picture has no buttons, _Quiet_ and _Settings_ stand in the line of the pages. In a narrow Claude panel quiet and the gear stand at the end of the tabs. These are the switches you want at hand on every page, so _clicks go through them_ is only here and not in the settings.

## A new version

Under the stage, on every page: _Version 1.4.0 is here_, the button that gets it, _What is new_, and a cross that hides the line until the next version. It is there only while there is something new, takes no room otherwise, and stays under About when it was hidden. The parcel a mascot brings leads here. What the button does is up to the place: DeepSeek Harness opens its Plugins page, OpenCode installs it (terminal) or opens its settings (app), Claude shows the two commands, Windows downloads the file.

## The settings

A page of its own, without the stage: a search over everything in it, and these seven, each with what is in it. A click opens one, with the way back at its top. The search finds a row by its name and its explanation, on every page and under every _More about …_, and shows it right there to be changed. _In a terminal you just type, and Backspace takes a letter away; a new group gets its name the same way._ Always these, in this order, and the rows in this order. A place leaves out what it doesn't have.

| Page      | What it answers                      | Rows                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Mascots   | Who is here, and how do they look?   | Show mascots, Who is here, Size, Dress for the season, Your own mascots and clothes. _DeepSeek Harness: From other plugins_                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Places    | Where may they be?                   | Where they may go, How much they wander, Home side, Everybody back home. _DeepSeek Harness: places of other plugins, under the map_, _Windows: Screens, Programs_                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Behaviour | What do they do by themselves?       | Secrets happen, Things lying around, Tidied up after, Fall asleep after, Get peckish now and then, Wish for something now and then, Speech bubbles, Look at the pointer, Keep me company while I type, Shake the window, Helpers for subagents, They take pictures, When there is a picture (ask, keep it or let it wait; it waits from the start in a plugin: the red number on the book is enough. Without a page, in Claude, OpenCode and Pi, nothing can ask). _ComfyUI: Go to the node that is at work_, _Windows: Play with windows, Dance to music, Gus may take your pointer, Early to bed at night, Mind the battery, News from coding tools_ |
| Sound     | When are they loud, and when quiet?  | Volume, Stereo or single, Quiet mode, Quiet hours, Hold still while I type                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Progress  | What is open, and how do I get more? | Open everything now, Earn snacks, Snail post, Start over                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| App       | How does this program behave?        | Tell me about new versions. What is about the program and not about the mascots (_open this panel in_, _a picture frame on the desktop_, _start with Windows or when you log in_, _hide from recordings_, _button in the title bar_, _button in the sidebar_, _drawn as_), then Reset settings                                                                                                                                                                                                                                                                                                                                                         |
| About     | Who made this?                       | The letter, the version, the links (below)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

Under _More about …_ are: your own mascots and clothes with what other plugins bring; the home side, everybody back home, _Windows: screens and programs_; from _Look at the pointer_ on, under Behaviour; and on _Windows_ everything about the program that isn't asked for often.

**Show mascots** is the first of all. Off means off: nobody is drawn or heard and no clock runs, also after a restart, and the last mascot you send out switches it off too. The panel then has this one switch and says how to get back to it, so there is no need to remove the plugin.

Something new goes where its question is, also when only one place has it. **App** is not for leftovers: what a mascot does belongs under Behaviour, even if only Gus does it on Windows. What a Linux desktop or a Mac doesn’t allow isn’t shown there at all: a switch that can do nothing is worse than none. On its page it stands after what every place has, and what can't be undone stands last.

Where the settings have a page of their own, as on the plugin's page in DeepSeek Harness, they take the width that page gives them: from 780 px on they stand in two columns, so an answer stays near its words, and **Who is here** goes over both. Narrower than that, and in every panel, it is one column.

The words are those of [plugin/src/words.js](../plugin/src/words.js).

## Things from other plugins

What another plugin brings ([how](other-plugins.md)) stands with everything of its kind, after ours or where its price puts it, and carries a badge with the name of the plugin. Each plugin has one switch, last under Mascots.
