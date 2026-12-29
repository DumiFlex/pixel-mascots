# Les mascottes dans ComfyUI

[English](../../guides/comfyui.md) · [中文](../../zh/guides/comfyui.md) · [日本語](../../ja/guides/comfyui.md) · [Español](../../es/guides/comfyui.md) · **Français** · [Deutsch](../../de/guides/comfyui.md) · [Русский](../../ru/guides/comfyui.md) · [Português](../../pt/guides/comfyui.md)

Elles vivent sur le canevas de [ComfyUI](https://github.com/Comfy-Org/ComfyUI) : sur tes nœuds, le long du bas, sur la minicarte et sous les onglets. Elles suivent quand tu déplaces un nœud et regardent tes workflows tourner. Il n'y a aucun nœud à ajouter et rien à relier.

<img src="../../guides/images/comfyui.gif" width="800" alt="ComfyUI pendant qu'un workflow tourne : Rollo marche jusqu'au nœud qui travaille et y change de couleur, et Bruno fait de la place à la fenêtre de progression. Quand l'image est là, tout le monde fait la fête sur les nœuds">

Il te faut ComfyUI 0.50 ou plus récent. Ça marche avec les nœuds classiques, avec Nodes 2.0 et en mode App.

## Installation

1. Dans ComfyUI, ouvre le **Manager** et cherche **Pixel Mascots**.
2. Clique sur **Install**, puis redémarre ComfyUI et recharge la page.

Ou dans un terminal :

```bash
comfy node install pixel-mascots
```

Redémarre ensuite ComfyUI. Une fenêtre demande qui s'installe.

## Premiers pas

- Le bouton **Mascots** de la barre latérale ouvre leur panneau : friandises, tours, tenues, trouvailles, réglages.
- Clique sur l'une d'elles, caresse-la, ou soulève-la et pose-la sur un autre nœud. Les trois points à côté ouvrent aussi le panneau.
- Quand un workflow tourne, la première marche jusqu'au nœud qui travaille. Elles fêtent un travail terminé, et un échec les touche aussi.
- Elles tiennent un livre des moments. Le bouton au livre ouvert, en haut de l'image du panneau, l'ouvre ; quand le panneau est une petite fenêtre, le livre dépasse derrière son bord du haut. De temps en temps, l'une d'elles photographie quelque chose de spécial et range l'image dedans, et un nombre rouge dit combien sont nouvelles. Clique sur le livre pour feuilleter les jours et les cartes, choisir un autre fond ou d'autres vêtements pour une image, et la copier ou l'enregistrer. **Garder ce moment**, sous **Soins**, en fait une des dix dernières secondes.
- Tu as tellement dézoomé que les nœuds sont minuscules ? Alors elles attendent en bas du canevas.
- Elles gênent ? Elles laissent la place à la barre d'outils d'un nœud, et pendant que tu déplaces quelque chose, les clics passent à travers. **Réglages › Lieux** désactive des lieux, et **Réglages › Son** a un mode calme.
- Plutôt personne ? Désactive **Afficher les mascottes** dans les paramètres de ComfyUI, sous **Pixel Mascots**, et plus rien d'elles ne tourne. Les niveaux et les tenues restent.

Les mascottes du gestionnaire de Wildcard Pipeline sont une équipe à part. Tu peux avoir les deux.

## Mettre à jour et supprimer

Les deux se font dans le **Manager**, à **Pixel Mascots**. Redémarre ComfyUI ensuite.

Les niveaux, les tenues, tes propres mascottes et le livre avec ses images restent dans le dossier de ComfyUI, dans `user/default/pixel-mascots`, au cas où tu voudrais les retrouver.

## Si quelque chose cloche

- **Il n'y a personne :** regarde si **Afficher les mascottes** est activé dans les paramètres de ComfyUI, sous **Pixel Mascots**. Après une mise à jour, recharge la page avec Ctrl+F5.
- **Le bouton de la barre latérale manque :** il a son propre interrupteur au même endroit. Sans lui, la commande **Mascottes en pixels : ouvrir leur panneau** ouvre le panneau.
- **Elles ne bougent pas :** ton système demande moins de mouvement aux programmes, ou le mode calme est activé.
- **Autre chose ?** [Dis-le-nous](https://github.com/DumiFlex/pixel-mascots/issues).

Tu trouveras plus de détails dans [son README](../../../comfyui/README.md) (en anglais). Les mascottes sont faites par un fan et ne sont pas liées à Comfy Org.
