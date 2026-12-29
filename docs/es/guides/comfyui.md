# Las mascotas en ComfyUI

[English](../../guides/comfyui.md) · [中文](../../zh/guides/comfyui.md) · [日本語](../../ja/guides/comfyui.md) · **Español** · [Français](../../fr/guides/comfyui.md) · [Deutsch](../../de/guides/comfyui.md) · [Русский](../../ru/guides/comfyui.md) · [Português](../../pt/guides/comfyui.md)

Viven en el lienzo de [ComfyUI](https://github.com/Comfy-Org/ComfyUI): sobre tus nodos, en el borde de abajo, en el minimapa y bajo las pestañas. Se van contigo cuando mueves un nodo y miran cómo se ejecutan tus flujos de trabajo. No hay nodos que añadir ni nada que conectar.

<img src="../../guides/images/comfyui.gif" width="800" alt="ComfyUI mientras se ejecuta un flujo de trabajo: Rollo camina hasta el nodo que está trabajando y allí cambia de color, y Bruno deja sitio a la ventana de progreso. Cuando la imagen está lista, todos lo celebran sobre los nodos">

Necesitas ComfyUI 0.50 o más reciente. Funciona con los nodos clásicos, con Nodes 2.0 y en el modo App.

## Instalación

1. En ComfyUI, abre el **Manager** y busca **Pixel Mascots**.
2. Haz clic en **Install**, reinicia ComfyUI y recarga la página.

O en un terminal:

```bash
comfy node install pixel-mascots
```

Después reinicia ComfyUI. Una ventana pregunta quién se muda.

## Primeros pasos

- El botón **Mascots** de la barra lateral abre su panel: golosinas, trucos, ropa, hallazgos, ajustes.
- Haz clic en una, acaríciala, o levántala y déjala en otro nodo. Los tres puntos que tiene al lado también abren el panel.
- Cuando se ejecuta un flujo de trabajo, la primera camina hasta el nodo que está trabajando. Celebran cuando termina, y si falla también les afecta.
- Llevan un libro de momentos. Lo abre el botón con el libro abierto, arriba en la imagen del panel; si el panel es una ventana pequeña, el libro asoma por detrás de su borde de arriba. De vez en cuando una de ellas hace una foto de algo especial y la guarda ahí, y un número rojo dice cuántas son nuevas. Haz clic en el libro para hojear los días y las cartas, elegir otro fondo u otra ropa para una foto, y copiarla o guardarla. **Guardar este momento**, en **Cuidados**, hace una de los últimos diez segundos.
- ¿Has alejado tanto la vista que los nodos son diminutos? Entonces esperan en el borde de abajo.
- ¿Estorban? Dejan sitio a la barra de herramientas de un nodo, y mientras arrastras algo los clics pasan a través de ellas. En **Ajustes › Lugares** quitas lugares, y en **Ajustes › Sonido** hay un modo silencioso.
- ¿Prefieres que no haya nadie? Desactiva **Mostrar mascotas** en los ajustes de ComfyUI, en **Pixel Mascots**, y nada suyo se ejecuta ya. Los niveles y la ropa se quedan.

Las mascotas del gestor de Wildcard Pipeline son otro grupo. Puedes tener los dos.

## Actualizar y quitar

Las dos cosas están en el **Manager**, en **Pixel Mascots**. Reinicia ComfyUI después.

Los niveles, la ropa, tus propias mascotas y el libro con sus fotos se quedan en la carpeta de ComfyUI, en `user/default/pixel-mascots`, por si las quieres de vuelta.

## Si algo va mal

- **No hay nadie:** mira si **Mostrar mascotas** está activado en los ajustes de ComfyUI, en **Pixel Mascots**. Tras una actualización, recarga la página con Ctrl+F5.
- **Falta el botón de la barra lateral:** tiene su propio interruptor en el mismo sitio. Sin él, el comando **Mascotas de píxeles: abrir su panel** abre el panel.
- **No se mueven:** tu sistema pide menos movimiento a los programas, o el modo silencioso está activado.
- **¿Otra cosa?** [Cuéntanoslo](https://github.com/DumiFlex/pixel-mascots/issues).

Hay más detalles en [su README](../../../comfyui/README.md) (en inglés). Las mascotas las ha hecho un fan y no tienen relación con Comfy Org.
