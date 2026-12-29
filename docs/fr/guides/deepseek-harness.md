# Les mascottes dans DeepSeek Harness

[English](../../guides/deepseek-harness.md) · [中文](../../zh/guides/deepseek-harness.md) · [日本語](../../ja/guides/deepseek-harness.md) · [Español](../../es/guides/deepseek-harness.md) · **Français** · [Deutsch](../../de/guides/deepseek-harness.md) · [Русский](../../ru/guides/deepseek-harness.md) · [Português](../../pt/guides/deepseek-harness.md)

Elles se tiennent sur la zone de message, montrent ce que font tes chats, t'apportent des choses, mangent, grandissent et jouent. C'est l'endroit où elles savent faire le plus de choses.

<img src="../../guides/images/deepseek-harness.gif" width="800" alt="Moby sur la zone de message de DeepSeek Harness : il tombe dessus quand une question part, souffle un jet d'eau pendant que la réponse s'écrit et chante quand elle est finie">

Il te faut DeepSeek Harness (DSH) 0.2.2 ou plus récent, en app de bureau ou dans le navigateur.

## Installation

1. Dans DSH, ouvre **Plugins** dans la barre latérale et clique sur **Ajouter un plugin**.
2. Saisis `dsh-pixel-mascots` et installe-le.
3. Recharge la fenêtre. Une petite fenêtre demande qui emménage en premier.

<img src="../../guides/images/deepseek-harness.png" width="640" alt="DeepSeek Harness avec la fenêtre qui demande qui emménage en premier : Salty, Rollo, Bruno, Gus, Moby, Brick, Nimbo ou Nook">

Ou depuis un terminal. DSH garde les plugins par profil : `web` est celui du navigateur, `desktop` celui de l'app.

```bash
dsh plugin --profile web add dsh-pixel-mascots
dsh plugin --profile desktop add dsh-pixel-mascots
```

Redémarre DSH ensuite.

## Premiers pas

- Clique sur une mascotte pour lui dire bonjour, fais-la glisser pour la mettre ailleurs, ou lance-la.
- Fais un clic droit dessus, ou clique sur les trois points à côté, pour son panneau : friandises, tenues, ce que tu as trouvé, et les réglages.
- Quand un chat a besoin de toi, une mascotte le dit. Clique dessus pour ouvrir ce chat.
- Les autres emménagent quand les tiennes gagnent des niveaux. Les **Réglages** du panneau peuvent tout ouvrir tout de suite.
- Pendant que tu travailles, un escargot facteur apporte un baluchon, deux fois par jour au plus : des friandises, parfois des pièces et de temps en temps de quoi s'habiller. Clique dessus, même quand il est encore sur son dos, et l'une d'elles l'ouvre. L'escargot le dépose et repart pendant que tu continues à travailler, et le baluchon t'attend. Tu peux prendre l'escargot et le poser ailleurs, comme les mascottes. **Réglages › Progrès** dit quand arrive le prochain et ce qu'il peut contenir. Certains baluchons contiennent quelque chose qui ne s'achète pas, comme un béret ou une casquette à hélice, à la taille de chacune.
- Le livre dépasse derrière le haut du panneau. De temps en temps, l'un d'eux photographie quelque chose de spécial et range l'image dedans, et un nombre rouge dit combien sont nouvelles. Clique sur le livre pour feuilleter les jours et les cartes, choisir un autre fond ou d'autres vêtements pour une image, et la copier ou l'enregistrer. **Garder ce moment**, sous **Soins**, en fait une des dix dernières secondes.

Trop d'agitation ? La lune en haut du panneau les calme, le haut-parleur coupe les sons. Tu préfères ne voir personne ? Désactive **Réglages › Mascottes › Afficher les mascottes** et elles partent toutes jusqu'à ce que tu le réactives. Les niveaux et les tenues restent.

## Mettre à jour et supprimer

Quand il y a une nouvelle version, l'une d'elles t'apporte un colis, et le panneau l'indique sur une ligne. L'interrupteur est sous **Réglages › App**.

Le bouton **Mettre à jour** du panneau mène à la page **Plugins**, où tu installes la nouvelle version. Là, sous **Mascottes en pixels** : l'interrupteur désactive le plugin, **Désinstaller** le supprime.

Dans un terminal, ajoute-le à nouveau avec le numéro de la version voulue :

```bash
dsh plugin --profile web add dsh-pixel-mascots@1.3.0
dsh plugin --profile web remove dsh-pixel-mascots
```

## Si quelque chose cloche

- **Il n'y a personne :** recharge la fenêtre, et vérifie sur la page **Plugins** que l'interrupteur des Mascottes en pixels est activé.
- **`required option '--profile <name>' not specified` :** il faut `--profile web` ou `--profile desktop` à la commande, comme ci-dessus.
- **C'est là dans le navigateur mais pas dans l'app, ou l'inverse :** installe-le aussi dans l'autre profil.

Tout ce qu'elles savent faire, et ce que le plugin lit et garde, est dans [son README](../../../plugin/docs/fr/README.md).
