# Pi 里的吉祥物

[English](../../guides/pi.md) · **中文** · [日本語](../../ja/guides/pi.md) · [Español](../../es/guides/pi.md) · [Français](../../fr/guides/pi.md) · [Deutsch](../../de/guides/pi.md) · [Русский](../../ru/guides/pi.md) · [Português](../../pt/guides/pi.md)

它们住在终端编程助手 [Pi](https://pi.dev) 的消息框上，会显示 Pi 正在做什么。它们之间和周围的文字照样能读。

<img src="../../guides/images/pi.gif" width="800" alt="终端里的 Pi：思考问题时 Rollo 变换颜色，Gus 把东西摆在 Bruno 面前；然后 Rollo 敲锤子，Gus 整理文件夹。回答完成后，Rollo 举起对勾，Gus 得到一枚奖牌">

需要 Pi 1.12 或更高版本，以及支持 24 位颜色的终端。

## 安装

在终端里：

```bash
pi install npm:pi-pixel-mascots
```

然后启动 Pi；如果已经在运行，就输入 `/reload`。会有一个窗口问谁搬进来。

## 第一步

- `/mascots` 打开它们的面板，`/feed` 给大家一份零食。
- 用鼠标：点一下、摸一摸，或者把它拎起来放到别处。旁边的三个点会打开面板。点击面板外面或按 Escape 就会关闭。
- 在 Kitty、Ghostty、Rex、foot 和 Windows Terminal（1.22 或更新版本）里，它们是真正的图片，小巧又清晰。其他终端以及 tmux 里会用方块字符来画。如果觉得太粗糙，可以试试 **Settings › App › Fine blocks**：如果看到空框，说明字体里还没有这些字符。
- 碍事了？面板的 **Settings › Sound** 里有安静模式。在 Pi 里没有声音。
- 你工作时，一只邮差蜗牛会送来包袱，每天最多两次：里面有零食，有时有金币，偶尔还有穿戴的东西。点一下，就会有一只吉祥物把它打开。你继续工作时，蜗牛会放下包袱自己离开，包袱会一直等着你。
- 时不时会有一只想要点什么：和朋友合影、一份零食、戴上帽子。它会用对话气泡说出来。点一下，愿望就会实现，还会带来一枚金币。每天只有一个愿望，不理它也会自己消失。设置里的开关是**偶尔许个愿**。
- 想一个都不要？关掉 **Settings › Mascots › Show mascots**，它们就全部离开，直到你重新打开。等级和衣服会保留。

## 更新和移除

有新版本时 Pi 会告诉你。用这条命令更新：

```bash
pi update --extensions
```

用这条命令移除吉祥物。等级和衣服会留在 `~/.pi/agent/pixel-mascots.json` 里，方便你以后把它们接回来：

```bash
pi remove npm:pi-pixel-mascots
```

## 如果有问题

- **一个都没有：** `pi list` 里必须有 `npm:pi-pixel-mascots`。如果有，就输入 `/reload`。
- **点击没有反应：** Pi 只在全屏模式下传递鼠标。输入 `/settings`，把 **TUI mode** 设为 `fullscreen`。用 `/mascots` 和 `/feed`，没有鼠标也什么都能做。
- **颜色不对：** 终端不支持 24 位颜色，或者被 tmux 去掉了。
- **别的问题？** [告诉我们](https://github.com/DumiFlex/pixel-mascots/issues)。

更多内容见[它们的 README](../../../pi/README.md)（英文）。
