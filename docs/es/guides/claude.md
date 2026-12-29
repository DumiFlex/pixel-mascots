# Las mascotas en Claude

[English](../../guides/claude.md) · [中文](../../zh/guides/claude.md) · [日本語](../../ja/guides/claude.md) · **Español** · [Français](../../fr/guides/claude.md) · [Deutsch](../../de/guides/claude.md) · [Русский](../../ru/guides/claude.md) · [Português](../../pt/guides/claude.md)

Viven sobre el cuadro de mensaje, en la pestaña Code de la app de escritorio de [Claude](https://claude.com/download), y reaccionan a lo que hace Claude.

<img src="../../guides/images/claude.gif" width="800" alt="Brick pone ladrillos mientras se responde una pregunta y baila al terminar. Gus y Rollo trabajan al lado">

Grabado en nuestra ventana de pruebas, con un chat inventado.

Necesitas Claude Code 2.1.331 o más reciente. Aparecen en las sesiones de tu propio ordenador, no en la nube ni en un terminal.

## Instalación

En un terminal:

```bash
claude plugin install pixel-mascots --marketplace DumiFlex/claude-plugins
```

Si solo tienes la app de escritorio, añádelo a mano. Abre el archivo de configuración de Claude Code, o créalo si no existe: `~/.claude/settings.json`. En Windows, `~` es tu carpeta de usuario, `C:\Users\tu-usuario`. Si el archivo tiene otros ajustes, déjalos y añade estos dos:

```json
{
  "extraKnownMarketplaces": {
    "dumiflex": { "source": { "source": "github", "repo": "DumiFlex/claude-plugins" }, "autoUpdate": true }
  },
  "enabledPlugins": { "pixel-mascots@dumiflex": true }
}
```

Con `autoUpdate`, Claude Code trae las versiones nuevas por su cuenta.

Luego empieza una sesión nueva en la pestaña Code. Una sesión que ya está abierta no las recibe. Si las añadiste a mano, hacen falta dos sesiones nuevas: la primera solo las descarga.

## Primeros pasos

- `/mascots` abre su panel: cuidados, ropa, hallazgos y ajustes.
- Levanta una con el ratón y suéltala, o lánzala.
- Llevan un libro de momentos. Lo abre el botón con el libro abierto, arriba en la imagen del panel. De vez en cuando una de ellas hace una foto de algo especial y la guarda ahí, y un número rojo dice cuántas son nuevas. Hojea los días y las cartas, elige otro fondo u otra ropa para una foto y escribe algo sobre el día. **Save** guarda una foto, quieta o en movimiento, en tu carpeta `Downloads`. **Keep this moment**, en **Care**, hace una de los últimos diez segundos. El libro necesita Claude Code 2.1.337 o posterior y se queda en `~/.claude/pixel-mascots`.
- El sonido está apagado hasta que lo actives en **Settings › Sound**.
- Mientras trabajas, un caracol cartero trae un hatillo, como mucho dos veces al día: bocaditos, a veces monedas y de vez en cuando algo que ponerse. Haz clic en él, también cuando aún va a cuestas, y una de ellas lo abre. El caracol lo deja y se va mientras sigues trabajando, y el hatillo te espera. Al caracol puedes cogerlo y ponerlo en otro sitio, como a las mascotas. **Settings › Progress** dice cuánto falta para el siguiente y qué puede llevar. Algunos hatillos traen algo que no se puede comprar, como una boina o una gorra con hélice, a la medida de cada una.
- ¿Mejor que no haya nadie? Desactiva **Settings › Mascots › Show mascots** y se irán todas hasta que lo vuelvas a activar. Los niveles y la ropa se quedan.

## Actualizar y quitar

Cuando hay una versión nueva, una de ellas te trae un paquete y el panel lo dice en una línea. El interruptor está en **Settings › App**.

Con `"autoUpdate": true` en el archivo de configuración, como arriba, Claude Code las actualiza por su cuenta. Si no:

```bash
claude plugin marketplace update dumiflex
claude plugin update pixel-mascots@dumiflex
```

Después empieza una sesión nueva.

Para quitarlas:

```bash
claude plugin uninstall pixel-mascots@dumiflex
```

Si las añadiste a mano, borra las dos entradas del archivo de configuración.

## Si algo va mal

- **No hay nadie:** las sesiones en la nube y los proyectos compartidos no pueden mostrarlas. Empieza una sesión nueva en tu propio ordenador.
- **Se ven cortadas por arriba:** Claude les da una franja de altura fija sobre el cuadro de mensaje, y nada fuera de ella.
- **Otra cosa:** `/mascots facts` anota lo que ven. Ponlo en [una incidencia](https://github.com/DumiFlex/pixel-mascots/issues).

Hay más en [su README](../../../claude/README.md) (en inglés).

Hecho por fans. Sin relación con Anthropic.
