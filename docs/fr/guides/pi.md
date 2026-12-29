# Les mascottes dans Pi

[English](../../guides/pi.md) · [中文](../../zh/guides/pi.md) · [日本語](../../ja/guides/pi.md) · [Español](../../es/guides/pi.md) · **Français** · [Deutsch](../../de/guides/pi.md) · [Русский](../../ru/guides/pi.md) · [Português](../../pt/guides/pi.md)

Elles vivent sur la zone de message de [Pi](https://pi.dev), l'agent de programmation pour le terminal, et montrent ce qu'il fait. Le texte reste lisible entre elles et autour d'elles.

<img src="../../guides/images/pi.gif" width="800" alt="Pi dans un terminal : Rollo change de couleur pendant la réflexion et Gus pose des objets devant Bruno, puis Rollo donne des coups de marteau et Gus trie des dossiers. Quand la réponse est là, Rollo montre une coche et Gus reçoit une médaille">

Il te faut Pi 1.12 ou plus récent, et un terminal en couleurs 24 bits.

## Installation

Dans un terminal :

```bash
pi install npm:pi-pixel-mascots
```

Lance ensuite Pi, ou tape `/reload` s'il est déjà ouvert. Une fenêtre demande qui emménage.

## Premiers pas

- `/mascots` ouvre leur panneau, `/feed` donne une friandise à tout le monde.
- À la souris : clique sur l'une d'elles, caresse-la, ou prends-la et pose-la ailleurs. Les trois points à côté d'elle ouvrent le panneau. Un clic à côté du panneau le ferme, Échap aussi.
- Dans Kitty, Ghostty, Rex, foot et Windows Terminal (1.22 ou plus récent), ce sont de vraies images, petites et nettes. Les autres terminaux les dessinent avec des caractères pleins, comme tout terminal dans tmux. Si elles y sont trop grossières, essaie **Settings › App › Fine blocks** : si tu vois des cases vides, la police ne les a pas encore.
- Elles gênent ? **Settings › Sound** dans le panneau a un mode calme. Il n'y a pas de sons dans Pi.
- Pendant que tu travailles, un escargot facteur apporte un baluchon, deux fois par jour au plus : des friandises, parfois des pièces et de temps en temps de quoi s'habiller. Clique dessus et l'une d'elles l'ouvre. L'escargot le dépose et repart pendant que tu continues à travailler, et le baluchon t'attend.
- De temps en temps, l'une d'elles a envie de quelque chose : une photo à deux, une friandise, son chapeau sur la tête. Elle le dit dans une bulle. Clique dessus : le souhait se réalise et rapporte une pièce. C'est un souhait par jour, et si tu ne fais rien il s'en va tout seul. L'interrupteur des réglages s'appelle **Faire un vœu de temps en temps**.
- Tu préfères ne voir personne ? Désactive **Settings › Mascots › Show mascots** et elles partent toutes jusqu'à ce que tu le réactives. Les niveaux et les tenues restent.

## Mettre à jour et supprimer

Pi prévient quand il y a une version plus récente. Ceci va la chercher :

```bash
pi update --extensions
```

Et ceci supprime les mascottes. Leurs niveaux et leurs tenues restent dans `~/.pi/agent/pixel-mascots.json`, au cas où tu voudrais les retrouver :

```bash
pi remove npm:pi-pixel-mascots
```

## Si quelque chose cloche

- **Il n'y a personne :** `pi list` doit afficher `npm:pi-pixel-mascots`. Si c'est le cas, tape `/reload`.
- **Les clics ne font rien :** Pi ne transmet la souris qu'en plein écran. Tape `/settings` et mets **TUI mode** sur `fullscreen`. Avec `/mascots` et `/feed`, tout marche aussi sans souris.
- **Les couleurs sont fausses :** le terminal n'a pas les couleurs 24 bits, ou tmux les enlève.
- **Autre chose ?** [Dis-le-nous](https://github.com/DumiFlex/pixel-mascots/issues).

Il y en a plus dans [leur README](../../../pi/README.md) (en anglais).
