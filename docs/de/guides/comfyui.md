# Die Maskottchen in ComfyUI

[English](../../guides/comfyui.md) · [中文](../../zh/guides/comfyui.md) · [日本語](../../ja/guides/comfyui.md) · [Español](../../es/guides/comfyui.md) · [Français](../../fr/guides/comfyui.md) · **Deutsch** · [Русский](../../ru/guides/comfyui.md) · [Português](../../pt/guides/comfyui.md)

Sie leben auf der Arbeitsfläche von [ComfyUI](https://github.com/Comfy-Org/ComfyUI): auf deinen Nodes, am unteren Rand, auf der Minimap und unter den Tabs. Sie gehen mit, wenn du einen Node verschiebst, und sehen deinen Workflows zu. Du musst keine Nodes hinzufügen und nichts verbinden.

<img src="../../guides/images/comfyui.gif" width="800" alt="ComfyUI, während ein Workflow läuft: Rollo geht zu dem Node, der gerade arbeitet, und wechselt dort die Farbe, und Bruno macht dem Fortschrittsfenster Platz. Als das Bild da ist, feiern alle auf den Nodes">

Du brauchst ComfyUI 0.50 oder neuer. Es geht mit den klassischen Nodes, mit Nodes 2.0 und im App-Modus.

## Installation

1. Öffne in ComfyUI den **Manager** und suche nach **Pixel Mascots**.
2. Klick auf **Install**, starte ComfyUI neu und lade die Seite neu.

Oder in einem Terminal:

```bash
comfy node install pixel-mascots
```

Starte danach ComfyUI neu. Ein Fenster fragt, wer einzieht.

## Erste Schritte

- Der Knopf **Mascots** in der Seitenleiste öffnet ihr Panel: Snacks, Tricks, Outfits, Funde, Einstellungen.
- Klick eins an, streichle es, oder heb es hoch und setz es auf einen anderen Node. Auch die drei Punkte daneben öffnen das Panel.
- Läuft ein Workflow, geht das erste von ihnen zu dem Node, der gerade arbeitet. Einen fertigen Lauf feiern sie, und ein gescheiterter geht auch ihnen nahe.
- Sie führen ein Buch der Momente. Der Knopf mit dem offenen Buch, oben im Bild des Panels, öffnet es; ist das Panel ein kleines Fenster, schaut das Buch hinter dessen oberem Rand hervor. Ab und zu fotografiert eins von ihnen etwas Besonderes und legt das Bild hinein, und eine rote Zahl sagt, wie viele neu sind. Klick das Buch an, blättere durch die Tage und die Karten, such für ein Bild einen anderen Hintergrund oder andere Kleidung aus und kopiere oder speichere es. **Diesen Moment behalten** unter **Pflege** macht eins aus den letzten zehn Sekunden.
- So weit herausgezoomt, dass die Nodes winzig sind? Dann warten sie am unteren Rand.
- Sind sie im Weg? Sie machen der Werkzeugleiste eines Nodes Platz, und während du etwas ziehst, geht jeder Klick durch sie hindurch. Unter **Einstellungen › Orte** schaltest du Orte ab, und unter **Einstellungen › Ton** gibt es einen Ruhemodus.
- Lieber gar niemand? Schalte **Show mascots** in den Einstellungen von ComfyUI unter **Pixel Mascots** aus, dann läuft nichts mehr von ihnen. Level und Kleidung bleiben.

Die Maskottchen im Manager von Wildcard Pipeline sind eine eigene Truppe. Du kannst beide haben.

## Aktualisieren und entfernen

Beides geht im **Manager** bei **Pixel Mascots**. Starte ComfyUI danach neu.

Level, Kleidung, eigene Maskottchen und das Buch mit seinen Bildern bleiben im Ordner von ComfyUI, in `user/default/pixel-mascots`, falls du sie zurückhaben willst.

## Wenn etwas nicht stimmt

- **Niemand ist da:** Sieh nach, ob **Show mascots** in den Einstellungen von ComfyUI unter **Pixel Mascots** an ist. Lade nach einem Update die Seite mit Strg+F5 neu.
- **Der Knopf in der Seitenleiste fehlt:** Er hat an derselben Stelle einen eigenen Schalter. Ohne ihn öffnet der Befehl **Pixel Mascots: open their panel** das Panel.
- **Sie stehen still:** Dein System bittet Programme um weniger Bewegung, oder der Ruhemodus ist an.
- **Etwas anderes?** [Sag uns Bescheid](https://github.com/DumiFlex/pixel-mascots/issues).

Mehr dazu steht in der [README](../../../comfyui/README.md) (Englisch). Die Maskottchen sind von einem Fan gemacht und haben nichts mit Comfy Org zu tun.
