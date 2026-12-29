# Las mascotas en OpenCode

[English](../../guides/opencode.md) · [中文](../../zh/guides/opencode.md) · [日本語](../../ja/guides/opencode.md) · **Español** · [Français](../../fr/guides/opencode.md) · [Deutsch](../../de/guides/opencode.md) · [Русский](../../ru/guides/opencode.md) · [Português](../../pt/guides/opencode.md)

Viven sobre el cuadro de mensaje de [OpenCode](https://opencode.ai), en la app de escritorio y en el terminal, y muestran lo que hacen tus sesiones.

En la app de escritorio:

<img src="../../guides/images/opencode-desktop.gif" width="800" alt="La app de escritorio de OpenCode: Nook tiende papeles en una cuerda mientras se responde una pregunta y agita una bandera a cuadros al terminar. Bruno y Gus están al lado">

En el terminal:

<img src="../../guides/images/opencode-terminal.gif" width="800" alt="OpenCode en el terminal: Nook corta una cinta y lanza fuegos artificiales cuando la respuesta está lista, con Rollo al lado">

Necesitas OpenCode 2.6 o más reciente.

## Instalación

En un terminal:

```bash
opencode plugin add opencode-pixel-mascots@latest
```

Con `@latest` al final, OpenCode busca una versión nueva una vez al día y la instala por su cuenta.

Si solo tienes la app de escritorio, añádelo a mano. Abre el archivo de configuración de OpenCode, o créalo si no existe: `~/.config/opencode/opencode.json`. En Windows, `~` es tu carpeta de usuario, `C:\Users\tu-usuario`. Si el archivo tiene otros ajustes, déjalos y añade solo esta línea:

```json
{
  "plugins": ["opencode-pixel-mascots@latest"]
}
```

Cierra OpenCode y ábrelo de nuevo. La app de escritorio pregunta una vez si quieres activar el plugin. Luego una ventana pregunta quién se muda.

## Primeros pasos

- `/mascots` abre su panel, `/feed` da un bocadito a todas.
- En la app de escritorio, la pata de la barra de título tiene comida, traer cosas y trucos.
- En el terminal son imágenes de verdad donde puede mostrarlas (Kitty, Ghostty, WezTerm, foot, Windows Terminal 1.22 o más reciente), y caracteres de bloque en los demás.
- ¿Estorban? **Settings › Sound**, en el panel, tiene un modo silencioso.
- Mientras trabajas, un caracol cartero trae un hatillo, como mucho dos veces al día: bocaditos, a veces monedas y de vez en cuando algo que ponerse. Haz clic en él, también cuando aún va a cuestas, y una de ellas lo abre. El caracol lo deja y se va mientras sigues trabajando, y el hatillo te espera. Al caracol puedes cogerlo y ponerlo en otro sitio, como a las mascotas. **Settings › Progress** dice cuánto falta para el siguiente y qué puede llevar. Algunos hatillos traen algo que no se puede comprar, como una boina o una gorra con hélice, a la medida de cada una.
- De vez en cuando a una de ellas le apetece algo: una foto con alguien, un bocadito, ponerse el sombrero. Una nubecita sobre su cabeza muestra qué. Haz clic ahí: se cumple y trae una moneda. Es un deseo al día y, si no haces nada, se va solo. El interruptor de los ajustes es **Pedir un deseo de vez en cuando**.
- ¿Mejor que no haya nadie? Desactiva **Settings › Mascots › Show mascots** y se irán todas hasta que lo vuelvas a activar. Los niveles y la ropa se quedan.

## Actualizar y quitar

Cuando hay una versión nueva, una de ellas te trae un paquete y el panel lo dice en una línea. El interruptor está en **Settings › App**.

Con `@latest`, como arriba, ocurre solo. Para actualizar ahora mismo, pulsa **Update** en el panel del terminal o ejecuta:

```bash
opencode plugin update opencode-pixel-mascots
```

Después abre OpenCode de nuevo. La app de escritorio vuelve a preguntar si quieres activar el plugin.

Para quitarlo, bórralo de `plugins` en el archivo de configuración, o ejecuta esto, y abre OpenCode de nuevo:

```bash
opencode plugin remove opencode-pixel-mascots@latest
```

¿No hay `@latest` en tu archivo de configuración? Entonces quítalo también aquí.

## Si algo va mal

- **No hay nadie:** mira en `opencode.json`. `opencode-pixel-mascots` tiene que estar en `plugins`.
- **Solo faltan en la app de escritorio:** preguntó si querías activar el plugin, y necesita un sí, también después de cada actualización.
- **Se ven cuadradas en el terminal:** el terminal no puede mostrar imágenes, o estás dentro de tmux. **Settings › App** tiene bloques más finos.
- **Desaparecieron tras una actualización de OpenCode:** su interfaz de plugins para la app de escritorio todavía es experimental. [Cuéntanoslo](https://github.com/DumiFlex/pixel-mascots/issues).

Hay más en [su README](../../../opencode/README.md) (en inglés).
