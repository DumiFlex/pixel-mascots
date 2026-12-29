# OpenCode のマスコット

[English](../../guides/opencode.md) · [中文](../../zh/guides/opencode.md) · **日本語** · [Español](../../es/guides/opencode.md) · [Français](../../fr/guides/opencode.md) · [Deutsch](../../de/guides/opencode.md) · [Русский](../../ru/guides/opencode.md) · [Português](../../pt/guides/opencode.md)

[OpenCode](https://opencode.ai) のデスクトップアプリとターミナルで、メッセージ入力欄の上に暮らし、セッションのようすを見せます。

デスクトップアプリ:

<img src="../../guides/images/opencode-desktop.gif" width="800" alt="OpenCode のデスクトップアプリ。質問に答えている間 Nook が紙をひもに吊るし、終わるとチェッカーフラッグを振ります。横に Bruno と Gus">

ターミナル:

<img src="../../guides/images/opencode-terminal.gif" width="800" alt="ターミナルの OpenCode。答えが終わると Nook がリボンを切って花火を上げます。横に Rollo">

OpenCode 2.6 以降が必要です。

## インストール

ターミナルで:

```bash
opencode plugin add opencode-pixel-mascots@latest
```

最後に `@latest` を付けると、OpenCode が1日に1回新しいバージョンを探し、自分でインストールします。

デスクトップアプリだけを使っている場合は、手で追加します。OpenCode の設定ファイル `~/.config/opencode/opencode.json` を開きます。なければ作ってください。Windows では `~` はユーザーフォルダー `C:\Users\you` です。ほかの設定があればそのまま残し、この行だけを足します:

```json
{
  "plugins": ["opencode-pixel-mascots@latest"]
}
```

OpenCode を閉じて、もう一度起動します。デスクトップアプリは、プラグインを有効にするか一度たずねます。そのあと、だれが来るかをたずねるウィンドウが出ます。

## 最初にすること

- `/mascots` でパネルが開き、`/feed` で全員におやつをあげます。
- デスクトップアプリでは、タイトルバーの肉球から、ごはん、取ってこい、芸ができます。
- ターミナルでは、表示できるところ（Kitty、Ghostty、WezTerm、foot、Windows Terminal 1.22 以降）では本物の画像、それ以外ではブロック文字になります。
- じゃまですか？パネルの **Settings › Sound** に静かモードがあります。
- 作業しているあいだに、郵便かたつむりが包みを届けます。1日に2回までで、中身はおやつ、ときどきコイン、たまに身につけるものです。背中に乗っているうちでも、クリックすると誰かが開けてくれます。作業を続けていても、かたつむりは包みを置いて帰り、包みはそのまま待っています。かたつむりは、マスコットと同じようにつまんで別の場所に置けます。次の包みまでの時間と中身の確率は **Settings › Progress** で見られます。ときどき、ベレー帽やプロペラ帽のように買えないものが入っています。大きさはそれぞれに合わせてあります。
- ときどき、だれかが何かをしたがります。友だちとの写真、おやつ、お気に入りの帽子など。頭の上の小さな雲に、それが絵で出ます。クリックするとかなえられ、コインが 1 枚もらえます。願いごとは 1 日 1 つで、何もしなければ自然に消えます。設定のスイッチは**ときどきお願いごとをする**です。
- 誰もいないほうがいいですか？**Settings › Mascots › Show mascots** をオフにすると、またオンにするまで全員いなくなります。レベルと服は残ります。

## 更新と削除

新しいバージョンが出ると、だれかが小包を持ってきて、パネルにも1行表示されます。切り替えは **Settings › App** にあります。

上のように `@latest` を付けていれば、自動で更新されます。すぐに更新するには、ターミナルのパネルで **Update** を押すか、次を実行します:

```bash
opencode plugin update opencode-pixel-mascots
```

そのあと OpenCode を起動し直します。デスクトップアプリは、プラグインを有効にするかもう一度たずねます。

削除するには、設定ファイルの `plugins` から消すか、次を実行して、OpenCode を起動し直します:

```bash
opencode plugin remove opencode-pixel-mascots@latest
```

設定ファイルに `@latest` がない場合は、ここでも外してください。

## うまくいかないとき

- **だれもいない:** `opencode.json` を確かめてください。`plugins` に `opencode-pixel-mascots` が必要です。
- **デスクトップアプリにだけいない:** プラグインを有効にするかたずねられたとき、「はい」と答える必要があります。更新のたびにも必要です。
- **ターミナルでカクカクに見える:** ターミナルが画像を表示できないか、tmux の中です。**Settings › App** に、より細かいブロックがあります。
- **OpenCode の更新後に消えた:** デスクトップアプリ用のプラグインの仕組みは、まだ実験的です。[知らせてください](https://github.com/DumiFlex/pixel-mascots/issues)。

くわしくは [README](../../../opencode/README.md)（英語）にあります。
