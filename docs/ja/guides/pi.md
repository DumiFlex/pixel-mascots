# Pi のマスコット

[English](../../guides/pi.md) · [中文](../../zh/guides/pi.md) · **日本語** · [Español](../../es/guides/pi.md) · [Français](../../fr/guides/pi.md) · [Deutsch](../../de/guides/pi.md) · [Русский](../../ru/guides/pi.md) · [Português](../../pt/guides/pi.md)

ターミナル用のコーディングエージェント [Pi](https://pi.dev) のメッセージ入力欄の上に暮らし、Pi が何をしているかを見せます。マスコットの間やまわりの文字はそのまま読めます。

<img src="../../guides/images/pi.gif" width="800" alt="ターミナルの Pi。質問を考えている間、Rollo は色を変え、Gus は Bruno の前に物を並べます。続いて Rollo は金づちをふるい、Gus はフォルダーを整理します。答えが出ると Rollo がチェックマークを掲げ、Gus はメダルをもらいます">

Pi 1.12 以降と、24ビットカラーのターミナルが必要です。

## インストール

ターミナルで:

```bash
pi install npm:pi-pixel-mascots
```

そのあと Pi を起動します。すでに動いていれば `/reload` と入力します。だれが来るかをたずねるウィンドウが出ます。

## 最初にすること

- `/mascots` でパネルが開き、`/feed` で全員におやつをあげます。
- マウスでは、クリックしたり、なでたり、持ち上げて別の場所に置いたりできます。横の3つの点でパネルが開きます。パネルの外をクリックするか Escape を押すと閉じます。
- Kitty、Ghostty、Rex、foot、Windows Terminal（1.22 以降）では、小さくてくっきりした本物の画像で表示されます。ほかのターミナルと tmux の中ではブロック文字で描かれます。粗すぎるときは **Settings › App › Fine blocks** を試してください。空の四角が見えたら、そのフォントにはまだありません。
- じゃまですか？パネルの **Settings › Sound** に静かモードがあります。Pi では音は出ません。
- 作業しているあいだに、郵便かたつむりが包みを届けます。1日に2回までで、中身はおやつ、ときどきコイン、たまに身につけるものです。クリックすると誰かが開けてくれます。作業を続けていても、かたつむりは包みを置いて帰り、包みはそのまま待っています。
- 誰もいないほうがいいですか？**Settings › Mascots › Show mascots** をオフにすると、またオンにするまで全員いなくなります。レベルと服は残ります。

## 更新と削除

新しいバージョンが出ると Pi が知らせます。次のコマンドで更新します:

```bash
pi update --extensions
```

次のコマンドで削除します。また呼び戻せるように、レベルと服は `~/.pi/agent/pixel-mascots.json` に残ります:

```bash
pi remove npm:pi-pixel-mascots
```

## うまくいかないとき

- **だれもいない:** `pi list` に `npm:pi-pixel-mascots` が出るか確かめてください。出ていれば `/reload` と入力します。
- **クリックしても何も起きない:** Pi がマウスを渡すのは全画面のときだけです。`/settings` と入力し、**TUI mode** を `fullscreen` にしてください。`/mascots` と `/feed` を使えば、マウスなしでも全部できます。
- **色がおかしい:** ターミナルが24ビットカラーに対応していないか、tmux が色を減らしています。
- **ほかの問題ですか？** [知らせてください](https://github.com/DumiFlex/pixel-mascots/issues)。

くわしくは [README](../../../pi/README.md)（英語）にあります。
