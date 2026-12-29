# Las mascotas en Pi

[English](../../guides/pi.md) · [中文](../../zh/guides/pi.md) · [日本語](../../ja/guides/pi.md) · **Español** · [Français](../../fr/guides/pi.md) · [Deutsch](../../de/guides/pi.md) · [Русский](../../ru/guides/pi.md) · [Português](../../pt/guides/pi.md)

Viven sobre el cuadro de mensaje de [Pi](https://pi.dev), el agente de programación para el terminal, y muestran lo que está haciendo. El texto se sigue leyendo entre ellas y a su alrededor.

<img src="../../guides/images/pi.gif" width="800" alt="Pi en un terminal: Rollo cambia de color mientras se piensa una pregunta y Gus pone cosas delante de Bruno, luego Rollo martillea y Gus ordena carpetas. Cuando llega la respuesta, Rollo levanta una marca de visto y Gus recibe una medalla">

Necesitas Pi 1.12 o más reciente, y un terminal con color de 24 bits.

## Instalación

En un terminal:

```bash
pi install npm:pi-pixel-mascots
```

Luego abre Pi, o escribe `/reload` si ya está abierto. Una ventana pregunta quién se muda.

## Primeros pasos

- `/mascots` abre su panel, `/feed` da un bocadito a todas.
- Con el ratón: haz clic en una, acaríciala, o levántala y déjala en otro sitio. Los tres puntos a su lado abren el panel. Un clic fuera del panel lo cierra, y Escape también.
- En Kitty, Ghostty, Rex, foot y Windows Terminal (1.22 o posterior) son imágenes de verdad, pequeñas y nítidas. Los demás terminales las dibujan con caracteres de bloque, igual que cualquier terminal dentro de tmux. Si ahí se ven demasiado toscas, prueba **Settings › App › Fine blocks**: si ves cuadros vacíos, la fuente aún no los tiene.
- ¿Estorban? **Settings › Sound**, en el panel, tiene un modo silencioso. En Pi no hay sonidos.
- Mientras trabajas, un caracol cartero trae un hatillo, como mucho dos veces al día: bocaditos, a veces monedas y de vez en cuando algo que ponerse. Haz clic en él y una de ellas lo abre. El caracol lo deja y se va mientras sigues trabajando, y el hatillo te espera.
- De vez en cuando a una de ellas le apetece algo: una foto con alguien, un bocadito, ponerse el sombrero. Lo dice en un bocadillo. Haz clic ahí: se cumple y trae una moneda. Es un deseo al día y, si no haces nada, se va solo. El interruptor de los ajustes es **Pedir un deseo de vez en cuando**.
- ¿Mejor que no haya nadie? Desactiva **Settings › Mascots › Show mascots** y se irán todas hasta que lo vuelvas a activar. Los niveles y la ropa se quedan.

## Actualizar y quitar

Pi avisa cuando hay una versión más nueva. Esto la instala:

```bash
pi update --extensions
```

Y esto quita las mascotas. Sus niveles y su ropa se quedan en `~/.pi/agent/pixel-mascots.json`, por si quieres que vuelvan:

```bash
pi remove npm:pi-pixel-mascots
```

## Si algo va mal

- **No hay nadie:** `pi list` tiene que mostrar `npm:pi-pixel-mascots`. Si aparece, escribe `/reload`.
- **Los clics no hacen nada:** Pi solo pasa el ratón a pantalla completa. Escribe `/settings` y pon **TUI mode** en `fullscreen`. Con `/mascots` y `/feed` todo funciona también sin ratón.
- **Los colores se ven mal:** el terminal no tiene color de 24 bits, o tmux se lo quita.
- **¿Otra cosa?** [Cuéntanoslo](https://github.com/DumiFlex/pixel-mascots/issues).

Hay más en [su README](../../../pi/README.md) (en inglés).
