# Las mascotas en tu escritorio Linux

[English](../../guides/linux.md) · [中文](../../zh/guides/linux.md) · [日本語](../../ja/guides/linux.md) · **Español** · [Français](../../fr/guides/linux.md) · [Deutsch](../../de/guides/linux.md) · [Русский](../../ru/guides/linux.md) · [Português](../../pt/guides/linux.md)

Una app propia: caminan por la parte de abajo de la pantalla y el borde superior de tus ventanas, uses el programa que uses.

<img src="../../guides/images/linux.gif" width="800" alt="Un escritorio Linux: Salty y Rollo están sobre dos ventanas, Bruno y Gus caminan por la barra de abajo">

Es una primera versión de prueba para ordenadores de 64 bits con procesador Intel o AMD. Se ha probado con Xfce, GNOME y KDE Plasma en un entorno de pruebas, no con todas las distribuciones.

## Instalación

1. Abre las [descargas](https://github.com/DumiFlex/pixel-mascots/releases?q=desktop) y elige la versión más reciente:
   - **Debian, Ubuntu, Mint y parecidas:** el archivo que termina en `.deb`. Ábrelo, o ejecuta `sudo apt install ./Pixel-Mascots-*-amd64.deb` en su carpeta.
   - **Todas las demás:** el archivo que termina en `.AppImage`. Permite que se ejecute en sus propiedades, o con `chmod +x Pixel-Mascots-*.AppImage`, y ábrelo. No se instala nada.
2. Abre **Pixel Mascots**. Una ventana pregunta quién se muda.

Cómo compilar la app tú está en [su README](../../../desktop/README.md#working-on-it) (en inglés).

## Qué pueden hacer en el tuyo

En Linux, cada escritorio deja que una app sepa más o menos cosas. Los ajustes solo ofrecen lo que funciona en el tuyo:

| Tu escritorio                                              | Qué hacen                                                                                                                              |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Cualquier escritorio con X11: Xfce, Cinnamon, MATE y otros | Todo                                                                                                                                   |
| KDE Plasma 6 con Wayland                                   | Todo, salvo que Gus no puede quitarte el puntero, nadie puede sacudir una ventana y los atajos de teclado no funcionan                 |
| GNOME y otros con Wayland                                  | Viven en la parte de abajo y la de arriba de la pantalla. Ninguna app sabe dónde están las ventanas, así que no pueden subirse a ellas |

## Primeros pasos

- Haz clic en una mascota para hacerle cosquillas, arrástrala adonde quieras, haz clic derecho o pulsa los tres puntos a su lado para un pequeño menú: una foto que puedes copiar al momento, un snack, un atuendo, el libro, silencio y su panel.
- Si tu escritorio muestra iconos junto al reloj, uno de ellos también abre el panel, y su menú las manda a todas fuera. Si no hay ninguno, abre **Pixel Mascots** otra vez y aparecerá el panel.
- **Settings › Places** tiene las pantallas que pueden usar y, donde pueden subirse a las ventanas, una opción para cada programa. **Settings › App** dice si arrancan al iniciar sesión.
- Cuando algo llena la pantalla, un juego o una película, se van y vuelven después. En GNOME con Wayland solo lo notan con algunos programas: con los demás, desactívalas mientras tanto con **Settings › Mascots › Show mascots**.
- **Time** en el panel tiene un temporizador de concentración con pausas, y recordatorios.
- **Friends** en el panel deja que las mascotas de tus amigos te visiten, y que la tuya los visite. Activa **Meet friends**, intercambiad vuestros códigos y añadidlos, y pulsa **Visit**. Cada uno trae una, hasta seis en una sala, y todos veis las mismas escenas con el mismo ganador. No hay chat: desde el menú pequeño saludan, bailan o levantan un **emoji**. **Focus together** pone en marcha un reloj de arena para todos los que digan que sí. Las horas de silencio, tu propio temporizador y la pantalla completa mandan a casa a las visitas.
- Cada mascota tiene 22 emojis. Seis están desde el principio; los demás llegan con niveles, huevos de pascua, monedas o el caracol, nunca con dinero de verdad.
- **Las tarjetas por correo aéreo** no necesitan servidor ni códigos. Elige **Airmail** para una imagen del libro y envíala por cualquier chat: la mascota que sale en ella va incluida. ¿Has recibido una? Copia la imagen y pulsa **Paste a card** en **Friends**, o suéltala sobre una mascota. La de tu amigo salta fuera, se queda media hora y vuelve a entrar, y la tarjeta va a tu libro. El borde de rayas dice qué mascota es, qué lleva puesto y el nombre que escribiste allí, así que envía la tarjeta entera.
- **Qué sabe el servidor.** Para los amigos hace falta un pequeño servidor en medio, y la aplicación solo habla con él mientras **Meet friends** está activado. Sabe qué mascota traes, qué lleva puesto y su nivel, que estás ausente o concentrado, y qué hace con las demás. Nunca recibe un nombre, una ventana, un programa ni nada de lo que escribes. No guarda nada ni anota ninguna dirección, y tus amigos no ven la tuya. Si tienes preguntas: [abre un issue](https://github.com/DumiFlex/pixel-mascots/issues).
- ¿Trabajas con Claude Code, Codex u OpenCode? **Settings › Behaviour › News from coding tools** le da una mascota a cada uno. Trabaja mientras trabaja el programa, te llama cuando te pregunta algo y te avisa cuando termina. Todo está apagado hasta que lo enciendas, y antes ves qué se escribe en los ajustes del programa. En Codex, escribe después `/hooks` y permite las líneas. Todo se queda en tu PC.

## Actualizar y quitar

Cuando hay una versión nueva, una de ellas te trae un paquete, y **Download**, en el panel, la descarga. Instala el nuevo `.deb`, o cambia el AppImage viejo por el nuevo. Para eso la app pregunta a GitHub una vez al día; no se envía nada sobre ti. Para quitarla, ejecuta `sudo apt remove pixel-mascots` o borra el AppImage. Los niveles y la ropa se quedan en `~/.config/Pixel Mascots`; borra esa carpeta si ya no los quieres.

## Si algo va mal

- **No se mueven:** las animaciones están desactivadas en tu sistema. **Settings › App** tiene un interruptor para que se muevan igualmente.
- **Evitan un programa:** mira al final de **Settings › Places**.
- **Solo caminan por abajo:** tu escritorio usa Wayland y no le dice a ninguna app dónde están las ventanas. Si tu pantalla de inicio de sesión ofrece una sesión X11, allí pueden hacerlo todo.

Lo que sabe de ti, y cómo está hecha, está en [su README](../../../desktop/README.md) (en inglés).
