# The mascots in ComfyUI

**English** · [中文](../zh/guides/comfyui.md) · [日本語](../ja/guides/comfyui.md) · [Español](../es/guides/comfyui.md) · [Français](../fr/guides/comfyui.md) · [Deutsch](../de/guides/comfyui.md) · [Русский](../ru/guides/comfyui.md) · [Português](../pt/guides/comfyui.md)

They live on the canvas of [ComfyUI](https://github.com/Comfy-Org/ComfyUI): on your nodes, along the bottom, on the minimap and under the tabs. They go along when you move a node, and watch your workflows run. There are no nodes to add and nothing to wire up.

<img src="images/comfyui.gif" width="800" alt="ComfyUI while a workflow runs: Rollo walks to the node that is at work and changes colour there, and Bruno makes room for the progress window. When the picture is there, everybody celebrates on the nodes">

You need ComfyUI 0.50 or newer. It works with the classic nodes, with Nodes 2.0 and in app mode.

## Install

1. In ComfyUI, open the **Manager** and search for **Pixel Mascots**.
2. Click **Install**, then restart ComfyUI and reload the page.

Or in a terminal:

```bash
comfy node install pixel-mascots
```

Then restart ComfyUI. A window asks who moves in.

## First steps

- The button **Mascots** in the sidebar opens their panel: snacks, tricks, outfits, what they found, settings.
- Click one, stroke it, or pick it up and put it down on another node. The three dots beside it open the panel too.
- When a workflow runs, the first of them walks to the node that is at work. They celebrate a finished run, and one that failed gets to them too.
- The mascots keep a book of moments. The button with the open book, over the picture in their panel, opens it; when the panel is a small window, the book looks out from behind its top. Now and then one of them takes a picture of something special and puts it in there, and a red number says how many are new. Click the book to leaf through the days and the cards, choose another background or other clothes for a picture, and copy or save it. **Keep this moment** under **Care** takes one of the last ten seconds.
- Zoomed out so far that the nodes are tiny? Then they wait at the bottom of the canvas.
- In the way? They step aside for the toolbar of a node and let you click through to what is behind them while you drag. **Settings › Places** turns places off, and **Settings › Sound** has a quiet mode.
- Rather nobody at all? Turn off **Show mascots** in ComfyUI's settings, under **Pixel Mascots**, and nothing of them runs any more. Levels and clothes stay.

The mascots in the manager of Wildcard Pipeline are a crew of their own. You can have both.

## Update and remove

Both are in the **Manager**, at **Pixel Mascots**. Restart ComfyUI afterwards.

Levels, clothes and mascots of your own, and the book with its pictures, stay in ComfyUI's folder, in `user/default/pixel-mascots`, in case you want them back.

## If something is off

- **Nobody is there:** look whether **Show mascots** is on in ComfyUI's settings, under **Pixel Mascots**. After an update, reload the page with Ctrl+F5.
- **The button in the sidebar is missing:** it has a switch of its own in the same place. Without it, the command **Pixel Mascots: open their panel** opens the panel.
- **They stand still:** your system asks programs for less motion, or quiet mode is on.
- **Something else?** [Tell us](https://github.com/DumiFlex/pixel-mascots/issues).

More about it is in [its README](../../comfyui/README.md). The mascots are fan-made and not affiliated with Comfy Org.
