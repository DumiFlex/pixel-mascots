# Os mascotes na sua área de trabalho Linux

[English](../../guides/linux.md) · [中文](../../zh/guides/linux.md) · [日本語](../../ja/guides/linux.md) · [Español](../../es/guides/linux.md) · [Français](../../fr/guides/linux.md) · [Deutsch](../../de/guides/linux.md) · [Русский](../../ru/guides/linux.md) · **Português**

Um app só deles: eles andam na parte de baixo da tela e na borda de cima das suas janelas, seja qual for o programa.

<img src="../../guides/images/linux.gif" width="800" alt="Uma área de trabalho Linux: Salty e Rollo estão em cima de duas janelas, Bruno e Gus andam na barra de baixo">

É uma primeira versão de teste para computadores de 64 bits com processador Intel ou AMD. Foi testada com Xfce, GNOME e KDE Plasma em um ambiente de teste, não com todas as distribuições.

## Instalação

1. Abra os [downloads](https://github.com/DumiFlex/pixel-mascots/releases?q=desktop) e escolha a versão mais recente:
   - **Debian, Ubuntu, Mint e parecidas:** o arquivo que termina em `.deb`. Abra-o, ou execute `sudo apt install ./Pixel-Mascots-*-amd64.deb` na pasta dele.
   - **Todas as outras:** o arquivo que termina em `.AppImage`. Permita a execução nas propriedades dele, ou com `chmod +x Pixel-Mascots-*.AppImage`, e abra. Nada é instalado.
2. Abra o **Pixel Mascots**. Uma janela pergunta quem se muda.

Como compilar o app você mesmo está no [README dele](../../../desktop/README.md#working-on-it) (em inglês).

## O que eles podem fazer na sua

No Linux, cada área de trabalho deixa um app saber mais ou menos coisas. As configurações só oferecem o que funciona na sua:

| Sua área de trabalho                                | O que eles fazem                                                                                                                           |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Qualquer uma com X11: Xfce, Cinnamon, MATE e outras | Tudo                                                                                                                                       |
| KDE Plasma 6 com Wayland                            | Tudo, só que o Gus não pode pegar o ponteiro, ninguém pode sacudir uma janela e os atalhos de teclado não funcionam                        |
| GNOME e outras com Wayland                          | Eles vivem na parte de baixo e na de cima da tela. Nenhum app fica sabendo onde estão as janelas, então eles não podem ficar em cima delas |

## Primeiros passos

- Clique em um mascote para fazer cócegas, arraste para qualquer lugar, clique com o botão direito ou nos três pontos ao lado para um pequeno menu: uma foto que você pode copiar na hora, um petisco, uma roupa, o livro, silêncio e o painel.
- **Brincar**, nesse menu, começa um joguinho com esse mascote, ali mesmo na área de trabalho e só com o mouse: pedra, papel e tesoura, pegar petiscos ou recuperar sua chave enquanto ele olha para o outro lado. Cada um dura menos de um minuto. Ganhar dá experiência, e a primeira vitória do dia também um petisco. Um clique em qualquer outro lugar termina o jogo. Quando você tiver um momento tranquilo, um deles pode chamar você para jogar. No GNOME com Wayland só há pedra, papel e tesoura, porque lá ninguém diz ao aplicativo onde está o ponteiro.
- Se a sua área de trabalho mostra ícones ao lado do relógio, um deles também abre o painel, e o menu dele manda todos embora. Se não houver nenhum, abra o **Pixel Mascots** de novo para ver o painel.
- **Ajustes › Lugares** tem as telas que eles podem usar e, onde podem ficar em cima das janelas, uma opção para cada programa. **Ajustes › Aplicativo** diz se começam quando você entra na sessão.
- Quando algo ocupa a tela toda, um jogo ou um filme, eles saem e voltam depois. Quer que eles fiquem? Ligue o programa em **Ajustes › Lugares › Programas › Tela cheia**, ou marque-o no menu do ícone ao lado do relógio depois que ele esteve uma vez em tela cheia. Ali eles são só para olhar: não fazem barulho, e cada clique vai para o programa. Funciona no X11, não no Wayland. No GNOME com Wayland eles só percebem isso com alguns programas: com os outros, desligue-os enquanto isso em **Ajustes › Mascotes › Mostrar mascotes**.
- **Tempo**, no painel, tem um temporizador de foco com pausas, e lembretes.
- **Amigos**, no painel, deixa os mascotes dos seus amigos visitarem você, e o seu visitar eles. Ligue **Encontrar amigos**, escreva o seu nome e escolha quem vai, troquem os códigos e adicionem um ao outro, depois aperte **Visitar**. Cada pessoa traz um, até seis em uma sala, e todos veem as mesmas cenas com o mesmo vencedor. Não há chat: pelo menu pequeno eles acenam, dançam ou levantam um **Emoji**. **Focar juntos** começa uma ampulheta para todos que disserem sim. O seu próprio temporizador manda as visitas para casa. Nas horas de silêncio, em tela cheia e quando a sua conexão cai por um momento, todos guardam o lugar.
- Cada mascote tem 22 emojis. Seis estão lá desde o começo; os outros vêm com níveis, easter eggs, moedas ou o caracol, nunca com dinheiro de verdade.
- **Os cartões por via aérea** não precisam de servidor nem de códigos. Escolha **Correio aéreo** para uma imagem do livro e mande-a em qualquer chat: o mascote que está nela vai junto. Recebeu um? Copie a imagem e aperte **Colar um cartão** em **Amigos**, ou solte-a sobre um mascote. O do seu amigo salta para fora, fica meia hora e salta de volta, e o cartão vai para o seu livro. A borda listrada diz qual mascote é, o que ele veste e o nome que você digitou ali, então mande o cartão inteiro.
- **O que o servidor fica sabendo.** Para os amigos é preciso um pequeno servidor no meio, e o aplicativo só fala com ele enquanto **Encontrar amigos** está ligado. Ele fica sabendo qual mascote você traz, o que ele veste e o nível dele, o seu nome se você escreveu um, que você está ausente ou focando, e o que ele faz com os outros. Esse nome é visto pelos seus amigos e também pelos amigos deles na mesma sala. Nunca recebe como você chama os seus amigos, uma janela, um programa nem mais nada do que você digita. Não guarda nada e não anota nenhum endereço, e seus amigos não veem o seu. Dúvidas: [abra uma issue](https://github.com/DumiFlex/pixel-mascots/issues).
- Você faz lives? **Ajustes › Aplicativo › Janela da live** abre uma janela só com os mascotes que você escolher: uma faixa transparente, uma imagem pequena com um dos lugares deles atrás, ou do tamanho da live inteira, onde eles ficam sobre linhas que você desenha na webcam ou no chat. No OBS, adicione uma **Captura de janela** e escolha **Pixel Mascots for your stream**. A janela pode ficar atrás do seu jogo. Quem está nela sai da sua área de trabalho enquanto isso. Se ela não ficar transparente no OBS no seu desktop, escolha uma cor em **Atrás deles** e remova-a lá com uma chave de cor.
- Eles também podem comemorar com quem assiste. Clique em **Abrir …** em **Configurar a janela da live**, ative **Reagir à sua live** em **Festas** e eles reagem a seguidores, inscrições, bits, doações, raids e pontos do canal: de um pequeno olá até um número que toma a live inteira, e quem assiste pode se mudar para lá como um pequenino com o nome em cima. Escolha **Calmo**, **Animado** ou **Grande show**, ou decida você mesmo a partir de quantos meses, bits ou espectadores acontece cada coisa. Clique em qualquer opção e uma pequena live mostra o que ela faz; **Testar** a toca na de verdade. Você entra na página da própria Twitch, ou o [Streamer.bot](https://streamer.bot) avisa, que também conhece YouTube, Kick e Ko-fi. Nele, inicie o WebSocket Server em **Servers/Clients**. Eles só escutam e nunca escrevem nada.
- O aplicativo fala o idioma do seu sistema: English, 中文, 日本語, Español, Français, Deutsch, Русский ou Português. Em **Ajustes › Aplicativo › Idioma** você escolhe outro, e ele muda na hora.
- Você trabalha com Claude Code, Codex ou OpenCode? **Ajustes › Conduta › Notícias das ferramentas de código** dá um mascote a cada um. Ele trabalha enquanto a ferramenta trabalha, chama você quando ela pergunta algo e avisa quando termina. Tudo fica desligado até você ligar, e antes você vê o que é escrito nas configurações da ferramenta. No Codex, digite depois `/hooks` e permita as linhas. Tudo fica no seu PC.

## Atualizar e remover

Quando há uma versão nova, um deles traz um pacote para você, e **Baixar**, no painel, baixa a versão. Instale o novo `.deb`, ou troque o AppImage antigo pelo novo. Para isso o app pergunta ao GitHub uma vez por dia, também pelos nomes da galeria do livro; nada sobre você é enviado. Para remover, execute `sudo apt remove pixel-mascots`, ou apague o AppImage. Níveis e roupas ficam em `~/.config/Pixel Mascots`; apague essa pasta se não quiser mais.

## Se algo não estiver certo

- **Eles não se mexem:** as animações estão desligadas no seu sistema. **Ajustes › Aplicativo** tem um botão para que se mexam mesmo assim.
- **Eles evitam um programa:** veja no fim de **Ajustes › Lugares**.
- **Eles só andam embaixo:** a sua área de trabalho usa Wayland e não diz a nenhum app onde estão as janelas. Se a tela de login oferecer uma sessão X11, lá eles podem fazer tudo.

O que ele sabe sobre você, e como é feito, está no [README dele](../../../desktop/README.md) (em inglês).
