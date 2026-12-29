# Linux 桌面上的吉祥物

[English](../../guides/linux.md) · **中文** · [日本語](../../ja/guides/linux.md) · [Español](../../es/guides/linux.md) · [Français](../../fr/guides/linux.md) · [Deutsch](../../de/guides/linux.md) · [Русский](../../ru/guides/linux.md) · [Português](../../pt/guides/linux.md)

一个独立的应用：无论你用什么程序，它们都会沿着屏幕底部和窗口的上边缘走。

<img src="../../guides/images/linux.gif" width="800" alt="Linux 桌面：Salty 和 Rollo 站在两个窗口上，Bruno 和 Gus 沿着底部的面板走">

这是第一个测试版，适用于使用 Intel 或 AMD 处理器的 64 位电脑。我们在测试环境里试过 Xfce、GNOME 和 KDE Plasma，但没有试过每个发行版。

## 安装

1. 打开[下载页面](https://github.com/DumiFlex/pixel-mascots/releases?q=desktop)，选择最新版本：
   - **Debian、Ubuntu、Mint 及同类系统：** 以 `.deb` 结尾的文件。直接打开，或在它所在的文件夹里运行 `sudo apt install ./Pixel-Mascots-*-amd64.deb`。
   - **其他系统：** 以 `.AppImage` 结尾的文件。在它的属性里允许运行，或运行 `chmod +x Pixel-Mascots-*.AppImage`，然后打开。不会安装任何东西。
2. 启动 **Pixel Mascots**。会有一个窗口问谁搬进来。

自己构建的方法在[它的 README](../../../desktop/README.md#working-on-it) 里（英文）。

## 在你的桌面上能做什么

在 Linux 上，不同桌面允许应用知道的东西不一样。设置里只会出现在你这里能用的选项：

| 你的桌面                                  | 它们能做什么                                                               |
| ----------------------------------------- | -------------------------------------------------------------------------- |
| X11 下的任何桌面：Xfce、Cinnamon、MATE 等 | 全部                                                                       |
| Wayland 下的 KDE Plasma 6                 | 除了 Gus 抢走指针、摇晃窗口和快捷键以外的全部                              |
| Wayland 下的 GNOME 等                     | 它们住在屏幕的底部和顶部。没有应用能知道窗口在哪里，所以它们不能站在窗口上 |

## 第一步

- 点击吉祥物挠它痒痒，把它拖到任何地方，右键点击或按旁边的三个点会打开一个小菜单：可以马上复制的照片、零食、服装、相册、安静一会儿，还有它的面板。
- 如果你的桌面在时钟旁边显示图标，其中一个也能打开面板，它的菜单可以让大家都离开。没有图标时，再启动一次 **Pixel Mascots** 就能打开面板。
- **Settings › Places** 里有它们可以使用的屏幕；能站在窗口上的桌面还可以逐个程序选择。**Settings › App** 里可以设置是否在登录时启动。
- 当游戏或电影等占满屏幕时，它们会离开，之后再回来。在 Wayland 下的 GNOME 上，它们只能察觉一部分程序；遇到其他程序时，请在这段时间关掉 **Settings › Mascots › Show mascots**。
- 面板里的 **Time** 有带休息的专注计时器和提醒。
- 面板里的 **Friends** 让朋友的吉祥物来你这里做客，你的也可以去他们那里。打开 **Meet friends**，互相交换代码并添加，然后点 **Visit**。每人带一只，一个房间最多六只，大家看到的场景和赢家都一样。没有聊天：在小菜单里，它们可以挥手、跳舞或举起一个**表情**。**Focus together** 会为所有同意的人同时开始一个沙漏。安静时段、你自己的计时器和全屏会让客人回家。
- 每只吉祥物有 22 个表情。六个一开始就有，其余的来自等级、彩蛋、硬币或蜗牛，绝不需要真钱。
- **航空明信片**不需要服务器，也不需要代码。在书里为一张图片选择 **Airmail**，用任何聊天软件发出去：上面的吉祥物会一起过去。收到了一张？复制图片，然后在 **Friends** 里点 **Paste a card**，或者把它拖到一只吉祥物身上。朋友的吉祥物会从卡片里跳出来，待半个小时再跳回去，卡片会收进你的书里。条纹边框里写着是哪只吉祥物、它穿什么，以及你在那里填的名字，所以请发送整张卡片。
- **服务器知道什么。** 和朋友见面需要中间有一台小服务器，只有打开 **Meet friends** 时应用才会连接它。它知道你带来哪只吉祥物、它穿什么和它的等级、你是否离开或正在专注，以及它和别的吉祥物做什么。它永远不会知道名字、窗口、程序或你输入的任何内容。它什么都不保存，也不记录地址，朋友也看不到你的地址。有问题请[提交 issue](https://github.com/DumiFlex/pixel-mascots/issues)。
- 你在用 Claude Code、Codex 或 OpenCode 吗？**Settings › Behaviour › News from coding tools** 会给它们各配一只吉祥物。工具工作时它也工作，工具向你提问时它来叫你，做完了它会告诉你。每个工具默认都是关闭的，打开之前你会先看到要写进它设置里的内容。在 Codex 里，之后请输入 `/hooks` 并允许这些行。一切都留在你的电脑上。

## 更新和移除

有新版本时，它们中的一只会给你送来一个包裹，面板里的 **Download** 会下载它。安装新的 `.deb`，或用新的 AppImage 替换旧的。为此，应用每天向 GitHub 查询一次；不会发送任何关于你的信息。要移除，运行 `sudo apt remove pixel-mascots`，或删除 AppImage。等级和衣服会留在 `~/.config/Pixel Mascots`；不想要了就删除那个文件夹。

## 如果有问题

- **它们站着不动：** 系统里关闭了动画。**Settings › App** 里有个开关，可以让它们照样动。
- **它们避开某个程序：** 看看 **Settings › Places** 的最下面。
- **它们只在底部走：** 你的桌面运行在 Wayland 下，不会告诉任何应用窗口在哪里。如果登录界面提供 X11 会话，它们在那里什么都能做。

它知道你的哪些信息、是怎么做的，都在[它的 README](../../../desktop/README.md)（英文）里。
