# Claude のマスコット

[English](../../guides/claude.md) · [中文](../../zh/guides/claude.md) · **日本語** · [Español](../../es/guides/claude.md) · [Français](../../fr/guides/claude.md) · [Deutsch](../../de/guides/claude.md) · [Русский](../../ru/guides/claude.md) · [Português](../../pt/guides/claude.md)

[Claude](https://claude.com/download) のデスクトップアプリの Code タブで、メッセージ入力欄の上に暮らし、Claude のしていることに反応します。

<img src="../../guides/images/claude.gif" width="800" alt="質問に答えている間 Brick がレンガを積み、終わると踊ります。横で Gus と Rollo も働いています">

テスト用のウィンドウで撮影したもので、チャットは架空です。

Claude Code 2.1.331 以降が必要です。自分のパソコンで動くセッションに現れます。クラウドのセッションとターミナルには出ません。

## インストール

ターミナルで:

```bash
claude plugin install pixel-mascots --marketplace DumiFlex/claude-plugins
```

デスクトップアプリだけを使っている場合は、手で追加します。Claude Code の設定ファイル `~/.claude/settings.json` を開きます。なければ作ってください。Windows では `~` はユーザーフォルダー `C:\Users\you` です。ほかの設定があればそのまま残し、この2つを足します:

```json
{
  "extraKnownMarketplaces": {
    "dumiflex": { "source": { "source": "github", "repo": "DumiFlex/claude-plugins" }, "autoUpdate": true }
  },
  "enabledPlugins": { "pixel-mascots@dumiflex": true }
}
```

`autoUpdate` があると、Claude Code が新しいバージョンを自分で取得します。

そのあと Code タブで新しいセッションを始めます。すでに開いているセッションには現れません。手で追加した場合は、新しいセッションが2回必要です。1回目はダウンロードするだけです。

## 最初にすること

- `/mascots` でパネルが開きます。お世話、服、見つけたもの、設定があります。
- マウスで持ち上げて放したり、投げたりできます。
- 思い出のアルバムもあります。パネルの絵の上にある開いた本のボタンで開きます。ときどきだれかが特別な場面を写真にとってそこに入れ、赤い数字が新しい枚数を教えます。日々やカードをめくったり、写真の背景や服を変えたり、その日のことを書いたりできます。**Save** で、静止画か動く画像を `Downloads` フォルダーに保存します。**Care** の **Keep this moment** は、直前の10秒から1枚残します。アルバムには Claude Code 2.1.337 以降が必要で、`~/.claude/pixel-mascots` に残ります。
- 音は、**Settings › Sound** でオンにするまで出ません。
- 作業しているあいだに、郵便かたつむりが包みを届けます。1日に2回までで、中身はおやつ、ときどきコイン、たまに身につけるものです。背中に乗っているうちでも、クリックすると誰かが開けてくれます。作業を続けていても、かたつむりは包みを置いて帰り、包みはそのまま待っています。かたつむりは、マスコットと同じようにつまんで別の場所に置けます。次の包みまでの時間と中身の確率は **Settings › Progress** で見られます。ときどき、ベレー帽やプロペラ帽のように買えないものが入っています。大きさはそれぞれに合わせてあります。
- 誰もいないほうがいいですか？**Settings › Mascots › Show mascots** をオフにすると、またオンにするまで全員いなくなります。レベルと服は残ります。

## 更新と削除

新しいバージョンが出ると、だれかが小包を持ってきて、パネルにも1行表示されます。切り替えは **Settings › App** にあります。

上のように設定ファイルに `"autoUpdate": true` があれば、Claude Code が自分で更新します。ない場合は:

```bash
claude plugin marketplace update dumiflex
claude plugin update pixel-mascots@dumiflex
```

そのあと新しいセッションを始めます。

削除するには:

```bash
claude plugin uninstall pixel-mascots@dumiflex
```

手で追加した場合は、設定ファイルから2つの項目を消します。

## うまくいかないとき

- **だれもいない:** クラウドのセッションと共有プロジェクトでは表示できません。自分のパソコンで新しいセッションを始めてください。
- **上が切れて見える:** Claude がくれる場所は、メッセージ入力欄の上の決まった高さの帯だけです。
- **そのほか:** `/mascots facts` で、マスコットに見えているものが書き出されます。それを [issue](https://github.com/DumiFlex/pixel-mascots/issues) に貼ってください。

くわしくは [README](../../../claude/README.md)（英語）にあります。

ファンが作ったものです。Anthropic とは関係ありません。
