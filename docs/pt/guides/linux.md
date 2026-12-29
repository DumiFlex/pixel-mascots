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
- Se a sua área de trabalho mostra ícones ao lado do relógio, um deles também abre o painel, e o menu dele manda todos embora. Se não houver nenhum, abra o **Pixel Mascots** de novo para ver o painel.
- **Settings › Places** tem as telas que eles podem usar e, onde podem ficar em cima das janelas, uma opção para cada programa. **Settings › App** diz se começam quando você entra na sessão.
- Quando algo ocupa a tela toda, um jogo ou um filme, eles saem e voltam depois. No GNOME com Wayland eles só percebem isso com alguns programas: com os outros, desligue-os enquanto isso em **Settings › Mascots › Show mascots**.
- **Time**, no painel, tem um temporizador de foco com pausas, e lembretes.
- Você faz lives? **Settings › App › Stream window** abre uma janela só com os mascotes que você escolher: uma faixa transparente, uma imagem pequena com um dos lugares deles atrás, ou do tamanho da live inteira, onde eles ficam sobre linhas que você desenha na webcam ou no chat. No OBS, adicione uma **Captura de janela** e escolha **Pixel Mascots for your stream**. A janela pode ficar atrás do seu jogo. Quem está nela sai da sua área de trabalho enquanto isso. Se ela não ficar transparente no OBS no seu desktop, escolha uma cor em **Behind them** e remova-a lá com uma chave de cor.
- Você trabalha com Claude Code, Codex ou OpenCode? **Settings › Behaviour › News from coding tools** dá um mascote a cada um. Ele trabalha enquanto a ferramenta trabalha, chama você quando ela pergunta algo e avisa quando termina. Tudo fica desligado até você ligar, e antes você vê o que é escrito nas configurações da ferramenta. No Codex, digite depois `/hooks` e permita as linhas. Tudo fica no seu PC.

## Atualizar e remover

Quando há uma versão nova, um deles traz um pacote para você, e **Download**, no painel, baixa a versão. Instale o novo `.deb`, ou troque o AppImage antigo pelo novo. Para isso o app pergunta ao GitHub uma vez por dia; nada sobre você é enviado. Para remover, execute `sudo apt remove pixel-mascots`, ou apague o AppImage. Níveis e roupas ficam em `~/.config/Pixel Mascots`; apague essa pasta se não quiser mais.

## Se algo não estiver certo

- **Eles não se mexem:** as animações estão desligadas no seu sistema. **Settings › App** tem um botão para que se mexam mesmo assim.
- **Eles evitam um programa:** veja no fim de **Settings › Places**.
- **Eles só andam embaixo:** a sua área de trabalho usa Wayland e não diz a nenhum app onde estão as janelas. Se a tela de login oferecer uma sessão X11, lá eles podem fazer tudo.

O que ele sabe sobre você, e como é feito, está no [README dele](../../../desktop/README.md) (em inglês).
