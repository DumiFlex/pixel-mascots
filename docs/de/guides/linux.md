# Die Maskottchen auf deinem Linux-Desktop

[English](../../guides/linux.md) · [中文](../../zh/guides/linux.md) · [日本語](../../ja/guides/linux.md) · [Español](../../es/guides/linux.md) · [Français](../../fr/guides/linux.md) · **Deutsch** · [Русский](../../ru/guides/linux.md) · [Português](../../pt/guides/linux.md)

Eine eigene App: Sie laufen am unteren Bildschirmrand und auf den Oberkanten deiner Fenster, egal welches Programm du benutzt.

<img src="../../guides/images/linux.gif" width="800" alt="Ein Linux-Desktop: Salty und Rollo stehen auf zwei Fenstern, Bruno und Gus laufen unten auf der Leiste">

Es ist eine erste Testversion für 64-Bit-Rechner mit Intel- oder AMD-Prozessor. Ausprobiert wurde sie mit Xfce, GNOME und KDE Plasma in einer Testumgebung, nicht mit jeder Distribution.

## Installation

1. Öffne die [Downloads](https://github.com/DumiFlex/pixel-mascots/releases?q=desktop) und nimm die neueste Version:
   - **Debian, Ubuntu, Mint und Verwandte:** die Datei mit der Endung `.deb`. Öffne sie, oder führe in ihrem Ordner `sudo apt install ./Pixel-Mascots-*-amd64.deb` aus.
   - **Alles andere:** die Datei mit der Endung `.AppImage`. Erlaube in ihren Eigenschaften das Ausführen, oder mit `chmod +x Pixel-Mascots-*.AppImage`, und öffne sie. Installiert wird dabei nichts.
2. Starte **Pixel Mascots**. Ein Fenster fragt, wer einzieht.

Wie du die App selbst baust, steht in [ihrer README](../../../desktop/README.md#working-on-it) (englisch).

## Was sie bei dir können

Unter Linux darf eine App je nach Desktop unterschiedlich viel wissen. Die Einstellungen bieten nur an, was bei dir geht:

| Dein Desktop                                             | Was sie tun                                                                                                                    |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Jeder Desktop unter X11: Xfce, Cinnamon, MATE und andere | Alles                                                                                                                          |
| KDE Plasma 6 unter Wayland                               | Alles, nur kann Gus den Mauszeiger nicht nehmen, niemand kann ein Fenster wackeln lassen, und Tastenkürzel gehen nicht         |
| GNOME und andere unter Wayland                           | Sie leben am unteren und oberen Bildschirmrand. Keine App erfährt, wo die Fenster sind, deshalb können sie nicht darauf stehen |

## Erste Schritte

- Klicke auf ein Maskottchen, um es zu kitzeln, zieh es irgendwohin, Rechtsklick oder die drei Punkte daneben öffnen ein kleines Menü: ein Foto, das du gleich kopieren kannst, ein Snack, ein Outfit, das Buch, Ruhe und sein Panel.
- **Play** in diesem Menü startet ein kleines Spiel mit diesem Maskottchen, direkt auf deinem Desktop und nur mit der Maus: Schere, Stein, Papier, Snacks fangen oder dir deinen Schlüssel zurückholen, während es wegschaut. Jedes dauert weniger als eine Minute. Ein Sieg bringt Erfahrung, der erste am Tag auch einen Snack. Ein Klick irgendwo anders beendet es. Wenn du gerade nichts tust, fragt dich vielleicht auch eins von ihnen. Unter GNOME mit Wayland gibt es nur Schere, Stein, Papier, weil der App dort niemand sagt, wo der Mauszeiger ist.
- Zeigt dein Desktop Symbole neben der Uhr, öffnet eins davon auch das Panel, und sein Menü schickt alle weg. Gibt es dort keins, starte **Pixel Mascots** noch einmal, dann öffnet sich das Panel.
- **Settings › Places** hat die Bildschirme, die sie benutzen dürfen, und, wo sie auf Fenstern stehen können, eine Wahl für jedes Programm. **Settings › App** hat, ob sie beim Anmelden starten.
- Wenn etwas den Bildschirm füllt, ein Spiel oder ein Film, gehen sie weg und kommen danach zurück. Sollen sie bleiben? Schalte das Programm unter **Settings › Places › Programs › Full screen** ein, oder hak es im Menü des Symbols neben der Uhr an, nachdem es einmal im Vollbild war. Dort sind sie nur zum Ansehen da: Sie machen keine Geräusche, und jeder Klick geht an das Programm. Das geht unter X11, nicht unter Wayland. Unter GNOME mit Wayland merken sie das nur bei manchen Programmen: Schalte sie bei den anderen so lange mit **Settings › Mascots › Show mascots** aus.
- **Time** im Panel hat einen Fokus-Timer mit Pausen und Erinnerungen.
- **Friends** im Panel lässt die Maskottchen deiner Freunde zu dir kommen und deins zu ihnen. Schalte **Meet friends** ein, gib deinen Namen ein und such aus, wer mitkommt, tauscht eure Codes aus und tragt sie ein, dann drück **Visit**. Jeder bringt eins mit, bis zu sechs in einem Raum, und alle sehen dieselben Szenen mit demselben Gewinner. Einen Chat gibt es nicht: Im kleinen Menü winken sie, tanzen oder halten ein **Emoji** hoch. **Focus together** startet eine Sanduhr für alle, die zustimmen. Dein eigener Timer schickt Besuch nach Hause. In Ruhezeiten, bei Vollbild und wenn deine Verbindung kurz abreißt, behalten alle ihren Platz.
- Jedes Maskottchen hat 22 Emojis. Sechs sind von Anfang an da, die anderen gibt es mit Leveln, Easter Eggs, Münzen oder von der Schnecke, nie für echtes Geld.
- **Karten per Luftpost** brauchen keinen Server und keine Codes. Wähle im Buch **Airmail** für ein Bild und schick es in irgendeinem Chat: Das Maskottchen darauf kommt mit. Hast du eine bekommen? Kopiere das Bild und drück unter **Friends** auf **Paste a card**, oder zieh es auf ein Maskottchen. Das deines Freundes springt heraus, bleibt eine halbe Stunde und springt wieder hinein, und die Karte kommt in dein Buch. Der gestreifte Rand sagt, welches Maskottchen es ist, was es trägt und welchen Namen du dort eingetippt hast, also schick die ganze Karte.
- **Was der Server erfährt.** Für Freunde braucht es einen kleinen Server dazwischen, und die App spricht nur mit ihm, solange **Meet friends** an ist. Er erfährt, welches Maskottchen du mitbringst, was es trägt und sein Level, deinen Namen, falls du einen eingegeben hast, dass du weg bist oder dich konzentrierst, und was es mit den anderen macht. Diesen Namen sehen deine Freunde und auch deren Freunde im selben Raum. Er erfährt nie, wie du deine Freunde nennst, ein Fenster, ein Programm oder etwas anderes, das du tippst. Er speichert nichts und schreibt keine Adresse auf, und deine Freunde sehen deine nicht. Fragen dazu: [öffne ein Issue](https://github.com/DumiFlex/pixel-mascots/issues).
- Streamst du? **Settings › App › Stream window** öffnet ein Fenster, in dem nur die Maskottchen sind, die du auswählst: ein durchsichtiger Streifen, ein kleines Bild mit einem ihrer Orte dahinter oder so groß wie der ganze Stream, wo sie auf Linien stehen, die du auf deine Webcam oder den Chat zeichnest. Füge in OBS eine **Fensteraufnahme** hinzu und wähle **Pixel Mascots for your stream**. Das Fenster darf hinter deinem Spiel liegen. Wer darin ist, ist so lange nicht auf deinem Desktop. Ist es in OBS auf deinem Desktop nicht durchsichtig, wähle unter **Behind them** eine Farbe und entferne sie dort mit einem Color Key.
- Sie können auch mit deinen Zuschauern feiern. Klicke unter **Set up the stream window** auf **Open …** und schalte bei **Celebrations** **React to your stream** ein, dann reagieren sie auf Follows, Abos, Bits, Spenden, Raids und Kanalpunkte: vom kleinen Hallo bis zu einem Auftritt über den ganzen Stream, und ein Zuschauer kann als Kleines mit seinem Namen darüber einziehen. Wähle **Calm**, **Lively** oder **Big show**, oder sag selbst, ab wie vielen Monaten, Bits oder Zuschauern was kommt. Drück irgendetwas an, und ein kleiner Stream zeigt dir, was es macht; **Try it** spielt es im echten. Entweder meldest du dich auf der Seite von Twitch an, oder [Streamer.bot](https://streamer.bot) sagt es ihnen, das auch YouTube, Kick und Ko-fi kennt. Starte dort unter **Servers/Clients** den WebSocket Server. Sie hören nur zu und schreiben nie etwas.
- Arbeitest du mit Claude Code, Codex oder OpenCode? **Settings › Behaviour › News from coding tools** gibt jedem davon ein Maskottchen. Es arbeitet, solange das Programm arbeitet, ruft dich, wenn es dich etwas fragt, und sagt Bescheid, wenn es fertig ist. Alles ist aus, bis du es einschaltest, und vorher siehst du, was in die Einstellungen des Programms geschrieben wird. In Codex gibst du danach `/hooks` ein und erlaubst die Zeilen. Alles bleibt auf deinem PC.

## Aktualisieren und entfernen

Gibt es eine neue Version, bringt dir eins von ihnen ein Päckchen, und **Download** im Panel holt sie. Installiere die neue `.deb`, oder ersetze das alte AppImage durch das neue. Dafür fragt die App einmal am Tag GitHub, auch nach den Namen in der Galerie des Buchs; über dich wird nichts gesendet. Zum Entfernen führe `sudo apt remove pixel-mascots` aus, oder lösche das AppImage. Level und Kleidung bleiben in `~/.config/Pixel Mascots`; lösche den Ordner, wenn du sie nicht mehr willst.

## Wenn etwas nicht stimmt

- **Sie stehen still:** Animationen sind in deinem System ausgeschaltet. **Settings › App** hat einen Schalter, damit sie sich trotzdem bewegen.
- **Sie meiden ein Programm:** Sieh ganz unten unter **Settings › Places** nach.
- **Sie laufen nur unten entlang:** Dein Desktop läuft unter Wayland und verrät keiner App, wo Fenster sind. Bietet dein Anmeldebildschirm eine X11-Sitzung an, können sie dort alles.

Was sie über dich weiß und wie sie gebaut ist, steht in [ihrer README](../../../desktop/README.md) (englisch).
