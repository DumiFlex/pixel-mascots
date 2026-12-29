# Windows 桌面上的吉祥物

[English](../../guides/windows.md) · **中文** · [日本語](../../ja/guides/windows.md) · [Español](../../es/guides/windows.md) · [Français](../../fr/guides/windows.md) · [Deutsch](../../de/guides/windows.md) · [Русский](../../ru/guides/windows.md) · [Português](../../pt/guides/windows.md)

一个独立的应用：无论你用什么程序，它们都会沿着任务栏和窗口的上边缘走。

<img src="../../guides/images/windows.gif" width="800" alt="Windows 桌面：Salty 坐在移动的窗口上，Rollo 在另一个窗口上走，Bruno 从任务栏跳起来，Gus 飞到一个窗口上">

这是 Windows 10 和 11 的第一个测试版。

## 安装

1. 打开[下载页面](https://github.com/DumiFlex/pixel-mascots/releases?q=desktop)，选择最新版本的 `Pixel-Mascots-Setup-`。
2. 运行它。它没有签名，所以 Windows 可能会警告你：点 **更多信息**，再点 **仍要运行**。
3. 会有一个窗口问谁搬进来。

想不安装就试试，就改选 zip 文件，解压后启动 **Pixel Mascots**。自己构建的方法在[它的 README](../../../desktop/README.md#working-on-it) 里（英文）。

## 第一步

- 点击吉祥物挠它痒痒，把它拖到任何地方，右键点击或按旁边的三个点会打开一个小菜单：可以马上复制或分享的照片、零食、服装、相册、安静一会儿，还有它的面板。时钟旁边的图标也能打开面板。在它的菜单里可以让大家都离开，也可以叫回来。
- **Settings › Places** 的 **Programs** 部分决定它们能不能站在每个程序的窗口上。DeepSeek Harness 一开始就被排除，因为它可以有自己的吉祥物。
- 它们可以使用的屏幕也在那里。**Settings › App** 里可以设置是否随 Windows 启动。
- 当游戏或电影等占满屏幕时，它们会离开，之后再回来。
- 面板里的 **Care** 有 **Keep this moment**：把它们刚才做的事做成明信片、拍立得照片或收藏卡，静止的或会动的都可以。背景可以从你拥有的里面选。你留下的都会放进一本书，每天有一页，还有放卡片的口袋。把照片从窗口里直接拖进聊天或文件夹，或者点 **Share** 打开 Windows 自带的分享窗口。
- 偶尔会有一位给特别的瞬间拍张照片，然后问你要不要。点 **Share …** 可以选择画面、背景和样式；不回答的话，照片会在书里等一个星期。书就在面板后面探出头来。书上、标签上和页角上的红色小数字，会带你找到还没看过的内容。书里的每张照片以后都能改，连它们穿的衣服也行：点一下照片里的它，从它的服装里挑一件。**Settings › Behaviour** 可以只关掉提问，也可以把拍照一起关掉，**Settings › App** 里还有一个放在桌面上的相框。
- **Settings › App** 里有一个让大家离开或回来的快捷键、一个留下瞬间的快捷键，还有把一切存成一个文件的备份。
- 面板里的 **Time** 有带休息的专注计时器：一只吉祥物带着沙漏在你身边工作，其他的都在睡觉。提醒也在那里：到了你设定的时间，会有一只送来一封信，信会一直放在那里，直到你回应。
- 你工作时，一只邮差蜗牛会送来包袱，每天最多两次：里面有零食，有时有金币，偶尔还有穿戴的东西。点一下，哪怕它还背在背上，就会有一只吉祥物把它打开。你继续工作时，蜗牛会放下包袱自己离开，包袱会一直等着你。你可以像拿吉祥物那样把蜗牛拿起来，放到别的地方。**Settings › Progress** 里能看到下一个还有多久，以及里面可能有什么。有些包袱里有买不到的东西，比如贝雷帽或螺旋桨帽，每一只都有合身的尺寸。
- 你会直播吗？**Settings › App › Stream window** 会打开一个窗口，里面只有你挑选的吉祥物：可以是透明的长条、以它们的某个场景为背景的小画面，或者和整个直播画面一样大，让它们站在你画在摄像头或聊天框上的线上。在 OBS 里添加**窗口采集**，然后选择 **Pixel Mascots for your stream**。这个窗口可以放在游戏后面。在里面的吉祥物这段时间会离开你的桌面。
- 你在用 Claude Code、Codex 或 OpenCode 吗？**Settings › Behaviour › News from coding tools** 会给它们各配一只吉祥物。工具工作时它也工作，工具向你提问时它来叫你，做完了它会告诉你。每个工具默认都是关闭的，打开之前你会先看到要写进它设置里的内容。在 Codex 里，之后请输入 `/hooks` 并允许这些行。一切都留在你的电脑上。
- 想一个都不要？关掉 **Settings › Mascots › Show mascots**，它们就全部离开，直到你重新打开。等级和衣服会保留。

<img src="../../guides/images/windows.png" width="320" alt="应用的面板：扮成圣诞布丁的 Salty，还有可以试戴的帽子">

## 更新和移除

有新版本时，它们中的一只会给你送来一个包裹，面板里也会有一行提示。开关在 **Settings › App** 里。

面板里的 **Download** 会下载新版本。运行后，它会替换旧版本。为此，应用每天向 GitHub 查询一次；不会发送任何关于你的信息。要移除，在 Windows 设置里卸载 **Pixel Mascots**。等级和衣服会留在 `%APPDATA%\Pixel Mascots`；不想要了就删除那个文件夹。

## 如果有问题

- **它们站着不动：** Windows 里关闭了动画。**Settings › App** 里有个开关，可以让它们照样动。
- **它们避开某个程序：** 看看 **Settings › Places** 的最下面。

它知道你的哪些信息、是怎么做的，都在 [它的 README](../../../desktop/README.md)（英文）里。
