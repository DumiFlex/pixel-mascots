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
- **Jugar** en ese menú empieza un pequeño juego con esa mascota, allí mismo en tu escritorio y solo con el ratón: piedra, papel o tijera, atrapar snacks o recuperar tu llave mientras no mira. Cada uno dura menos de un minuto. Ganar da experiencia, y la primera victoria del día también un snack. Un clic en cualquier otro sitio lo termina. Cuando tengas un momento tranquilo, puede que una te invite a jugar. En GNOME con Wayland solo hay piedra, papel o tijera, porque allí nadie le dice a la aplicación dónde está el puntero.
- Si tu escritorio muestra iconos junto al reloj, uno de ellos también abre el panel, y su menú las manda a todas fuera. Si no hay ninguno, abre **Pixel Mascots** otra vez y aparecerá el panel.
- **Ajustes › Lugares** tiene las pantallas que pueden usar y, donde pueden subirse a las ventanas, una opción para cada programa. **Ajustes › Aplicación** dice si arrancan al iniciar sesión.
- Cuando algo llena la pantalla, un juego o una película, se van y vuelven después. ¿Quieres que se queden? Activa el programa en **Ajustes › Lugares › Programas › Pantalla completa**, o márcalo en el menú del icono junto al reloj después de que haya estado una vez en pantalla completa. Ahí solo están para mirarlas: no hacen ruido y cada clic va al programa. Funciona con X11, no con Wayland. En GNOME con Wayland solo lo notan con algunos programas: con los demás, desactívalas mientras tanto con **Ajustes › Mascotas › Mostrar mascotas**.
- **Tiempo** en el panel tiene un temporizador de concentración con pausas, y recordatorios.
- **Amigos** en el panel deja que las mascotas de tus amigos te visiten, y que la tuya los visite. Activa **Quedar con amigos**, escribe tu nombre y elige quién va, intercambiad vuestros códigos y añadidlos, y pulsa **Visitar**. Cada uno trae una, hasta seis en una sala, y todos veis las mismas escenas con el mismo ganador. No hay chat: desde el menú pequeño saludan, bailan o levantan un **Emoji**. **Concentrarse juntos** pone en marcha un reloj de arena para todos los que digan que sí. Tu propio temporizador manda a casa a las visitas. En las horas de silencio, a pantalla completa y si tu conexión se corta un momento, todos conservan su sitio.
- Cada mascota tiene 22 emojis. Seis están desde el principio; los demás llegan con niveles, huevos de pascua, monedas o el caracol, nunca con dinero de verdad.
- **Las tarjetas por correo aéreo** no necesitan servidor ni códigos. Elige **Correo aéreo** para una imagen del libro y envíala por cualquier chat: la mascota que sale en ella va incluida. ¿Has recibido una? Copia la imagen y pulsa **Pegar una postal** en **Amigos**, o suéltala sobre una mascota. La de tu amigo salta fuera, se queda media hora y vuelve a entrar, y la tarjeta va a tu libro. El borde de rayas dice qué mascota es, qué lleva puesto y el nombre que escribiste allí, así que envía la tarjeta entera.
- **Qué sabe el servidor.** Para los amigos hace falta un pequeño servidor en medio, y la aplicación solo habla con él mientras **Quedar con amigos** está activado. Sabe qué mascota traes, qué lleva puesto y su nivel, tu nombre si has escrito uno, que estás ausente o concentrado, y qué hace con las demás. Ese nombre lo ven tus amigos, y también los amigos de ellos que estén en la misma sala. Nunca recibe cómo llamas a tus amigos, una ventana, un programa ni nada más de lo que escribes. No guarda nada ni anota ninguna dirección, y tus amigos no ven la tuya. Si tienes preguntas: [abre un issue](https://github.com/DumiFlex/pixel-mascots/issues).
- ¿Haces directos? **Ajustes › Aplicación › Ventana de directo** abre una ventana en la que solo están las mascotas que elijas: una franja transparente, una imagen pequeña con uno de sus lugares detrás, o tan grande como todo el directo, donde se ponen sobre líneas que dibujas encima de tu webcam o del chat. En OBS añade una **Captura de ventana** y elige **Pixel Mascots for your stream**. La ventana puede quedar detrás de tu juego. Las que están en ella dejan tu escritorio mientras tanto. Si en tu escritorio no se ve transparente en OBS, elige un color en **Detrás de ellas** y quítalo allí con una clave de color.
- También pueden celebrar con tus espectadores. Pulsa **Abrir …** en **Preparar la ventana de directo**, activa **Reaccionar a tu directo** en **Celebraciones** y reaccionan a seguidores, suscripciones, bits, donaciones, raids y puntos del canal: desde un pequeño saludo hasta un número que llena todo el directo, y un espectador puede mudarse como un pequeñín con su nombre encima. Elige **Tranquilo**, **Animado** o **Gran espectáculo**, o decide tú a partir de cuántos meses, bits o espectadores sale cada cosa. Pulsa cualquier opción y un pequeño directo te enseña qué hace; **Probarlo** la reproduce en el de verdad. Puedes iniciar sesión en la página de Twitch, o usar [Streamer.bot](https://streamer.bot), que también conoce YouTube, Kick y Ko-fi. Allí inicia el WebSocket Server en **Servers/Clients**. Solo escuchan y nunca escriben nada.
- La aplicación habla el idioma de tu sistema: English, 中文, 日本語, Español, Français, Deutsch, Русский o Português. En **Ajustes › Aplicación › Idioma** eliges otro, y cambia al instante.
- ¿Trabajas con Claude Code, Codex u OpenCode? **Ajustes › Conducta › Noticias de herramientas de código** le da una mascota a cada uno. Trabaja mientras trabaja el programa, te llama cuando te pregunta algo y te avisa cuando termina. Todo está apagado hasta que lo enciendas, y antes ves qué se escribe en los ajustes del programa. En Codex, escribe después `/hooks` y permite las líneas. Todo se queda en tu PC.

## Actualizar y quitar

Cuando hay una versión nueva, una de ellas te trae un paquete, y **Descargar**, en el panel, la descarga. Instala el nuevo `.deb`, o cambia el AppImage viejo por el nuevo. Para eso la app pregunta a GitHub una vez al día, también por los nombres de la galería del libro; no se envía nada sobre ti. Para quitarla, ejecuta `sudo apt remove pixel-mascots` o borra el AppImage. Los niveles y la ropa se quedan en `~/.config/Pixel Mascots`; borra esa carpeta si ya no los quieres.

## Si algo va mal

- **No se mueven:** las animaciones están desactivadas en tu sistema. **Ajustes › Aplicación** tiene un interruptor para que se muevan igualmente.
- **Evitan un programa:** mira al final de **Ajustes › Lugares**.
- **Solo caminan por abajo:** tu escritorio usa Wayland y no le dice a ninguna app dónde están las ventanas. Si tu pantalla de inicio de sesión ofrece una sesión X11, allí pueden hacerlo todo.

Lo que sabe de ti, y cómo está hecha, está en [su README](../../../desktop/README.md) (en inglés).
