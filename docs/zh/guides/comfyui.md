# ComfyUI 里的吉祥物

[English](../../guides/comfyui.md) · **中文** · [日本語](../../ja/guides/comfyui.md) · [Español](../../es/guides/comfyui.md) · [Français](../../fr/guides/comfyui.md) · [Deutsch](../../de/guides/comfyui.md) · [Русский](../../ru/guides/comfyui.md) · [Português](../../pt/guides/comfyui.md)

它们住在 [ComfyUI](https://github.com/Comfy-Org/ComfyUI) 的画布上：在你的节点上、底部边缘、小地图上和标签页下面。你移动节点时它们会跟着走，还会看着你的工作流运行。不用添加节点，也不用连线。

<img src="../../guides/images/comfyui.gif" width="800" alt="工作流运行中的 ComfyUI：Rollo 走到正在运行的节点上，在那里变换颜色，Bruno 给进度窗口让位。图片出来后，大家在节点上庆祝">

需要 ComfyUI 0.50 或更新版本。经典节点、Nodes 2.0 和应用模式都可以用。

## 安装

1. 在 ComfyUI 里打开 **Manager**，搜索 **Pixel Mascots**。
2. 点击 **Install**，然后重启 ComfyUI 并刷新页面。

或者在终端里：

```bash
comfy node install pixel-mascots
```

然后重启 ComfyUI。会有一个窗口问谁先搬进来。

## 第一步

- 侧边栏里的 **Mascots** 按钮会打开它们的面板：零食、把戏、服装、收获和设置。
- 点一下、摸一摸，或者把它拎起来放到另一个节点上。它旁边的三个点也能打开面板。
- 工作流运行时，第一个会走到正在运行的节点上。运行完成它们会庆祝，失败了它们也会难过。
- 它们有一本相册。点面板画面上方那个打开的书按钮就能翻开；面板是小窗口时，相册会从窗口上沿后面露出来。它们偶尔会拍下特别的瞬间放进去，红色数字表示有几张是新的。点击相册，可以翻看日子和卡片，给照片换背景或换衣服，再复制或保存。**照顾**里的**留住这一刻**会从最近十秒里留下一张。
- 画面缩得太小，节点变得很小？那它们就在画布底部等着。
- 挡住你了？它们会给节点的工具栏让位，你拖动东西时点击会穿过它们。**设置 › 位置**可以关掉某些位置，**设置 › 声音**里有安静模式。
- 想一个都不要？在 ComfyUI 设置的 **Pixel Mascots** 里关掉**显示宠物**，它们就什么都不运行了。等级和衣服会保留。

Wildcard Pipeline 管理器里的吉祥物是另一群。两边可以同时有。

## 更新和移除

都在 **Manager** 的 **Pixel Mascots** 那里。之后重启 ComfyUI。

等级、衣服、你自己的吉祥物和带照片的相册会留在 ComfyUI 文件夹的 `user/default/pixel-mascots` 里，以后想要还能找回来。

## 如果有问题

- **一个都没有：** 看看 ComfyUI 设置的 **Pixel Mascots** 里**显示宠物**是否打开。更新之后用 Ctrl+F5 刷新页面。
- **侧边栏里没有按钮：** 同一个地方有它自己的开关。没有按钮时，用命令**像素宠物：打开面板**打开面板。
- **它们一动不动：** 你的系统要求程序减少动画，或者开着安静模式。
- **别的问题？** [告诉我们](https://github.com/DumiFlex/pixel-mascots/issues)。

更多内容在[它的 README](../../../comfyui/README.md)（英文）里。这些吉祥物是粉丝制作的，与 Comfy Org 无关。
