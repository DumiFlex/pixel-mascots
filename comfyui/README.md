# Pixel mascots for ComfyUI

Eight small mascots that live on the canvas of [ComfyUI](https://github.com/Comfy-Org/ComfyUI): on your nodes, along the bottom, on the minimap and under the tabs. They watch your workflows run, and in between they wander about, bring you things, eat, grow, play together and have secrets to find. There are no nodes to add and nothing to wire up.

<p><img src="https://raw.githubusercontent.com/DumiFlex/pixel-mascots/main/docs/guides/images/comfyui.gif" width="800" alt="ComfyUI while a workflow runs: Rollo walks to the node that is at work and changes colour there, and Bruno makes room for the progress window. When the picture is there, everybody celebrates on the nodes"></p>

## Install

In ComfyUI's **Manager**, search for **Pixel Mascots**, or in a terminal:

```bash
comfy node install pixel-mascots
```

Then restart ComfyUI and reload the page. It needs ComfyUI 0.50 or newer. The [guide](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/guides/comfyui.md) goes through it step by step.

## Use

- The first time, a window asks who moves in. The others follow for coins, which levels and the snail post bring.
- The button **Mascots** in the sidebar opens the panel: snacks, tricks, outfits, what they found, settings. The three dots beside a mascot do the same.
- They keep a book of moments, with a page for every day and a card for every secret. Now and then one of them, or a small blue bird, takes a picture for it. The open book over the picture in the panel opens it, and a red number says how many are new. In **Settings › Behaviour** you can turn the pictures off.
- Click them, stroke them, pick them up and put them down on another node. When you move a node, whoever stands on it goes along.
- The first of them walks to the node that is at work. Inside a subgraph you see it at its node, from outside at the subgraph.
- ComfyUI's settings have a page **Pixel Mascots**: show them or not, go to the node at work or not, the button in the sidebar, and who made them.
- They speak the language ComfyUI is set to: English, Chinese, Japanese, Spanish, French, Russian or Portuguese.

## Good to know

- It works with the classic nodes, with Nodes 2.0 and in app mode, where they stand beside the finished pictures.
- They stay off what you can press on a node when there is another spot, step aside for the toolbar over a selected node and the progress window, and let everything through while you drag.
- They stand on a node only while it is wide enough on the screen. Zoomed out, they wait at the bottom.
- Nothing in a workflow changes, and nothing about them is saved in one.
- Levels, coins, clothes and mascots of your own are in `user/<name>/pixel-mascots` in ComfyUI's folder, through ComfyUI's own addresses for user files. The book is in `book` in there: the list, what is written about each day, and one file for each picture. They are not shared with the mascots of other apps, nor with those in the manager of Wildcard Pipeline.
- Nothing is sent anywhere. They only hear from ComfyUI that a run began, which node is at work, and how it ended.
- With **Show mascots** off nothing of them is drawn and no clock runs.

## How it is made

`src/entry.js` is what every page of ComfyUI loads, a few KB. Everything else comes only when the mascots are on, or when you open their panel. `src/places.js` works out where they can stand, `src/signals.js` what a run does, `src/keep.js` where things are kept, `src/album.js` where the book is. The player, the drawings and the panel are the ones of the DeepSeek Harness plugin.

`node comfyui/build.mjs`, after `npm ci` in the folder above, makes `web/` from it, readable and not squeezed. To try it, link this folder into ComfyUI's `custom_nodes`.

The mascots are fan-made and not affiliated with Comfy Org. Based on what, and what the license covers, is in [NOTICE.md](NOTICE.md).
