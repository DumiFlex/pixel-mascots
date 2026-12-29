# Die Maskottchen in Pi

[English](../../guides/pi.md) · [中文](../../zh/guides/pi.md) · [日本語](../../ja/guides/pi.md) · [Español](../../es/guides/pi.md) · [Français](../../fr/guides/pi.md) · **Deutsch** · [Русский](../../ru/guides/pi.md) · [Português](../../pt/guides/pi.md)

Sie leben auf dem Nachrichtenfeld von [Pi](https://pi.dev), dem Coding-Agenten für das Terminal, und zeigen, was er gerade tut. Den Text liest du zwischen ihnen und um sie herum weiter.

<img src="../../guides/images/pi.gif" width="800" alt="Pi in einem Terminal: Rollo wechselt die Farbe, während über eine Frage nachgedacht wird, und Gus legt Dinge vor Bruno hin, dann hämmert Rollo und Gus sortiert Ordner. Wenn die Antwort da ist, hält Rollo einen Haken hoch und Gus bekommt eine Medaille">

Du brauchst Pi 1.12 oder neuer und ein Terminal mit 24-Bit-Farben.

## Installation

In einem Terminal:

```bash
pi install npm:pi-pixel-mascots
```

Starte dann Pi, oder tippe `/reload`, wenn es schon läuft. Ein Fenster fragt, wer einzieht.

## Erste Schritte

- `/mascots` öffnet ihr Panel, `/feed` gibt allen einen Snack.
- Mit der Maus: Klick eins an, streichle es, oder heb es hoch und setz es woanders ab. Die drei Punkte daneben öffnen das Panel. Ein Klick neben das Panel schließt es, Escape auch.
- In Kitty, Ghostty, Rex, foot und Windows Terminal (ab 1.22) sind sie echte Bilder, klein und scharf. Andere Terminals zeichnen sie aus Blockzeichen, ebenso jedes Terminal in tmux. Sind sie dort zu grob, probier **Settings › App › Fine blocks**: Siehst du leere Kästchen, hat die Schrift noch keine.
- Sind sie im Weg? Unter **Settings › Sound** im Panel gibt es einen Ruhemodus. Töne gibt es in Pi keine.
- Während du arbeitest, bringt eine Postschnecke ein Bündel, höchstens zweimal am Tag: Snacks, manchmal Münzen und ab und zu etwas zum Anziehen. Klick es an, und eins von ihnen macht es auf. Die Schnecke legt es ab und geht wieder, während du weiterarbeitest, und das Bündel wartet auf dich.
- Ab und zu hätte eins von ihnen gern etwas: ein Bild mit einem Freund, einen Snack, den Hut auf dem Kopf. Es sagt es in einer Sprechblase. Klick sie an, dann passiert es und bringt eine Münze. Es ist ein Wunsch am Tag, und wenn du nichts tust, geht er von selbst weg. Der Schalter in den Einstellungen heißt **Sich ab und zu etwas wünschen**.
- Lieber gar niemand? Schalte **Settings › Mascots › Show mascots** aus, dann gehen alle weg, bis du es wieder einschaltest. Level und Kleidung bleiben.

## Aktualisieren und entfernen

Pi sagt, wenn es eine neuere Version gibt. Damit holst du sie:

```bash
pi update --extensions
```

Und damit entfernst du die Maskottchen. Level und Kleidung bleiben in `~/.pi/agent/pixel-mascots.json`, falls du sie zurückhaben willst:

```bash
pi remove npm:pi-pixel-mascots
```

## Wenn etwas nicht stimmt

- **Niemand ist da:** `pi list` muss `npm:pi-pixel-mascots` anzeigen. Wenn ja, tippe `/reload`.
- **Klicks tun nichts:** Pi gibt die Maus nur im Vollbild weiter. Tippe `/settings` und stell **TUI mode** auf `fullscreen`. Mit `/mascots` und `/feed` geht alles auch ohne Maus.
- **Die Farben stimmen nicht:** Das Terminal hat keine 24-Bit-Farben, oder tmux nimmt sie weg.
- **Etwas anderes?** [Sag uns Bescheid](https://github.com/DumiFlex/pixel-mascots/issues).

Mehr darüber steht in [ihrer README](../../../pi/README.md) (Englisch).
