# Claude 里的吉祥物

[English](../../guides/claude.md) · **中文** · [日本語](../../ja/guides/claude.md) · [Español](../../es/guides/claude.md) · [Français](../../fr/guides/claude.md) · [Deutsch](../../de/guides/claude.md) · [Русский](../../ru/guides/claude.md) · [Português](../../pt/guides/claude.md)

它们住在 [Claude](https://claude.com/download) 桌面应用 Code 标签页的消息框上，会对 Claude 正在做的事作出反应。

<img src="../../guides/images/claude.gif" width="800" alt="回答问题时 Brick 在砌砖，完成后跳起舞来。Gus 和 Rollo 在旁边干活">

在我们的测试窗口中录制，对话是虚构的。

需要 Claude Code 2.1.331 或更高版本。它们只出现在你自己电脑上的会话里，云端会话和终端里没有。

## 安装

在终端里：

```bash
claude plugin install pixel-mascots --marketplace DumiFlex/claude-plugins
```

如果你只有桌面应用，就手动添加。打开 Claude Code 的设置文件，没有就新建一个：`~/.claude/settings.json`。在 Windows 上，`~` 是你的用户文件夹 `C:\Users\you`。如果文件里有别的设置，请保留，再加上这两项：

```json
{
  "extraKnownMarketplaces": {
    "dumiflex": { "source": { "source": "github", "repo": "DumiFlex/claude-plugins" }, "autoUpdate": true }
  },
  "enabledPlugins": { "pixel-mascots@dumiflex": true }
}
```

有了 `autoUpdate`，Claude Code 会自动获取新版本。

然后在 Code 标签页里开始一个新会话。已经打开的会话里不会出现它们。如果是手动添加的，需要开两次新会话：第一次只是下载它们。

## 第一步

- `/mascots` 打开它们的面板：照顾、服装、发现和设置。
- 用鼠标拎起一只再放开，或者把它扔出去。
- 它们有一本相册。点面板画面上方那个打开的书按钮就能翻开。它们偶尔会拍下特别的瞬间放进去，红色数字表示有几张是新的。你可以翻看日子和卡片，给照片换背景或换衣服，还可以写几句当天的事。**Save** 会把静态或会动的照片存到你的 `Downloads` 文件夹。**Care** 里的 **Keep this moment** 会从最近十秒里留下一张。相册需要 Claude Code 2.1.337 或更新版本，保存在 `~/.claude/pixel-mascots` 里。
- 声音默认关闭，可以在 **Settings › Sound** 里打开。
- 你工作时，一只邮差蜗牛会送来包袱，每天最多两次：里面有零食，有时有金币，偶尔还有穿戴的东西。点一下，哪怕它还背在背上，就会有一只吉祥物把它打开。你继续工作时，蜗牛会放下包袱自己离开，包袱会一直等着你。你可以像拿吉祥物那样把蜗牛拿起来，放到别的地方。**Settings › Progress** 里能看到下一个还有多久，以及里面可能有什么。有些包袱里有买不到的东西，比如贝雷帽或螺旋桨帽，每一只都有合身的尺寸。
- 想一个都不要？关掉 **Settings › Mascots › Show mascots**，它们就全部离开，直到你重新打开。等级和衣服会保留。

## 更新和移除

有新版本时，它们中的一只会给你送来一个包裹，面板里也会有一行提示。开关在 **Settings › App** 里。

像上面那样在设置文件里加了 `"autoUpdate": true`，Claude Code 会自动更新它们。否则：

```bash
claude plugin marketplace update dumiflex
claude plugin update pixel-mascots@dumiflex
```

然后开始一个新会话。

要移除：

```bash
claude plugin uninstall pixel-mascots@dumiflex
```

如果是手动添加的，就从设置文件里删掉那两项。

## 如果有问题

- **一只都没有：** 云端会话和共享项目不能显示它们。请在自己的电脑上开始一个新会话。
- **它们的上半部分被切掉了：** Claude 只在消息框上方给它们一条固定高度的区域，区域之外画不了。
- **其他问题：** `/mascots facts` 会写下它们看到的情况。把它放进 [issue](https://github.com/DumiFlex/pixel-mascots/issues)。

更多内容在 [它的 README](../../../claude/README.md)（英文）里。

由粉丝制作，与 Anthropic 无关。
