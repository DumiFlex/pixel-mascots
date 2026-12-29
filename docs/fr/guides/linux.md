# Les mascottes sur ton bureau Linux

[English](../../guides/linux.md) · [中文](../../zh/guides/linux.md) · [日本語](../../ja/guides/linux.md) · [Español](../../es/guides/linux.md) · **Français** · [Deutsch](../../de/guides/linux.md) · [Русский](../../ru/guides/linux.md) · [Português](../../pt/guides/linux.md)

Une app à elles : elles marchent en bas de l’écran et le long du bord supérieur de tes fenêtres, quel que soit le programme.

<img src="../../guides/images/linux.gif" width="800" alt="Un bureau Linux : Salty et Rollo se tiennent sur deux fenêtres, Bruno et Gus marchent sur la barre du bas">

C’est une première version de test pour les ordinateurs 64 bits avec un processeur Intel ou AMD. Elle a été essayée avec Xfce, GNOME et KDE Plasma dans un environnement de test, pas avec toutes les distributions.

## Installation

1. Ouvre les [téléchargements](https://github.com/DumiFlex/pixel-mascots/releases?q=desktop) et prends la version la plus récente :
   - **Debian, Ubuntu, Mint et leurs cousines :** le fichier qui finit par `.deb`. Ouvre-le, ou lance `sudo apt install ./Pixel-Mascots-*-amd64.deb` dans son dossier.
   - **Toutes les autres :** le fichier qui finit par `.AppImage`. Autorise son exécution dans ses propriétés, ou avec `chmod +x Pixel-Mascots-*.AppImage`, et ouvre-le. Rien n’est installé.
2. Lance **Pixel Mascots**. Une fenêtre demande qui emménage.

Pour compiler l’app toi-même, vois [son README](../../../desktop/README.md#working-on-it) (en anglais).

## Ce qu’elles peuvent faire sur le tien

Sous Linux, chaque bureau laisse une app en savoir plus ou moins. Les réglages ne proposent que ce qui marche sur le tien :

| Ton bureau                                              | Ce qu’elles font                                                                                                                           |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Tout bureau sous X11 : Xfce, Cinnamon, MATE et d’autres | Tout                                                                                                                                       |
| KDE Plasma 6 sous Wayland                               | Tout, sauf que Gus ne peut pas prendre le pointeur, que personne ne peut secouer une fenêtre et que les raccourcis clavier ne marchent pas |
| GNOME et d’autres sous Wayland                          | Elles vivent en bas et en haut de l’écran. Aucune app ne sait où sont les fenêtres, donc elles ne peuvent pas s’y tenir                    |

## Premiers pas

- Clique sur une mascotte pour la chatouiller, fais-la glisser où tu veux, fais un clic droit ou clique sur les trois points à côté pour un petit menu : une photo à copier tout de suite, un en-cas, une tenue, le livre, le calme et son panneau.
- Si ton bureau affiche des icônes près de l’horloge, l’une d’elles ouvre aussi le panneau, et son menu les fait toutes partir. S’il n’y en a pas, lance **Pixel Mascots** encore une fois pour ouvrir le panneau.
- **Settings › Places** contient les écrans qu’elles peuvent utiliser et, là où elles peuvent se tenir sur les fenêtres, un choix par programme. **Settings › App** dit si elles démarrent à l’ouverture de session.
- Quand quelque chose remplit l’écran, un jeu ou un film, elles le quittent et reviennent après. Sous GNOME avec Wayland, elles ne le remarquent qu’avec certains programmes : pour les autres, désactive-les pendant ce temps avec **Settings › Mascots › Show mascots**.
- **Time**, dans le panneau, contient un minuteur de concentration avec des pauses, et des rappels.
- **Friends**, dans le panneau, permet aux mascottes de tes amis de venir chez toi, et à la tienne d'aller chez eux. Active **Meet friends**, échangez vos codes et ajoutez-les, puis appuie sur **Visit**. Chacun en amène une, jusqu'à six dans une salle, et vous voyez tous les mêmes scènes avec le même gagnant. Il n'y a pas de chat : depuis le petit menu, elles saluent, dansent ou brandissent un **emoji**. **Focus together** lance un sablier pour tous ceux qui disent oui. Les heures calmes, ton propre minuteur et le plein écran renvoient les visiteurs chez eux.
- Chaque mascotte a 22 emojis. Six sont là dès le début ; les autres viennent avec les niveaux, les easter eggs, les pièces ou l'escargot, jamais contre de l'argent réel.
- **Les cartes par avion** n'ont besoin ni de serveur ni de codes. Choisis **Airmail** pour une image du livre et envoie-la dans n'importe quel chat : la mascotte dessus vient avec. Tu en as reçu une ? Copie l'image et appuie sur **Paste a card** sous **Friends**, ou dépose-la sur une mascotte. Celle de ton ami saute hors de la carte, reste une demi-heure et y retourne d'un bond, puis la carte va dans ton livre. Le bord rayé dit de quelle mascotte il s'agit, ce qu'elle porte et le nom que tu as tapé là, alors envoie la carte entière.
- **Ce que le serveur apprend.** Pour les amis, il faut un petit serveur au milieu, et l'application ne lui parle que tant que **Meet friends** est activé. Il apprend quelle mascotte tu amènes, ce qu'elle porte et son niveau, que tu es absent ou concentré, et ce qu'elle fait avec les autres. Il n'apprend jamais un nom, une fenêtre, un programme ni rien de ce que tu tapes. Il ne garde rien et ne note aucune adresse, et tes amis ne voient pas la tienne. Des questions : [ouvre une issue](https://github.com/DumiFlex/pixel-mascots/issues).
- Tu travailles avec Claude Code, Codex ou OpenCode ? **Settings › Behaviour › News from coding tools** donne une mascotte à chacun. Elle travaille tant que l'outil travaille, t'appelle quand il te demande quelque chose et te prévient quand il a fini. Tout est désactivé tant que tu ne l'actives pas, et tu vois d'abord ce qui est écrit dans les réglages de l'outil. Dans Codex, tape ensuite `/hooks` et autorise les lignes. Tout reste sur ton PC.

## Mettre à jour et supprimer

Quand il y a une nouvelle version, l’une d’elles t’apporte un colis, et **Download** dans le panneau la télécharge. Installe le nouveau `.deb`, ou remplace l’ancien AppImage par le nouveau. Pour cela, l’app interroge GitHub une fois par jour ; rien n’est envoyé sur toi. Pour la supprimer, lance `sudo apt remove pixel-mascots`, ou supprime l’AppImage. Niveaux et vêtements restent dans `~/.config/Pixel Mascots` ; supprime ce dossier si tu n’en veux plus.

## Si quelque chose cloche

- **Elles ne bougent pas :** les animations sont désactivées dans ton système. **Settings › App** a un interrupteur pour qu’elles bougent quand même.
- **Elles évitent un programme :** regarde tout en bas de **Settings › Places**.
- **Elles ne marchent qu’en bas :** ton bureau tourne sous Wayland et ne dit à aucune app où sont les fenêtres. Si ton écran de connexion propose une session X11, elles peuvent tout y faire.

Ce qu’elle sait de toi, et comment elle est faite, est dans [son README](../../../desktop/README.md) (en anglais).
