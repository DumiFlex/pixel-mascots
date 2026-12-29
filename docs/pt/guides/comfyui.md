# Os mascotes no ComfyUI

[English](../../guides/comfyui.md) · [中文](../../zh/guides/comfyui.md) · [日本語](../../ja/guides/comfyui.md) · [Español](../../es/guides/comfyui.md) · [Français](../../fr/guides/comfyui.md) · [Deutsch](../../de/guides/comfyui.md) · [Русский](../../ru/guides/comfyui.md) · **Português**

Eles moram na tela de trabalho do [ComfyUI](https://github.com/Comfy-Org/ComfyUI): em cima dos seus nós, na borda de baixo, no minimapa e embaixo das abas. Eles vão junto quando você move um nó e assistem aos seus workflows rodando. Não há nós para adicionar nem nada para conectar.

<img src="../../guides/images/comfyui.gif" width="800" alt="ComfyUI enquanto um workflow roda: Rollo anda até o nó que está trabalhando e muda de cor ali, e Bruno abre espaço para a janela de progresso. Quando a imagem fica pronta, todos comemoram em cima dos nós">

Você precisa do ComfyUI 0.50 ou mais recente. Funciona com os nós clássicos, com o Nodes 2.0 e no modo App.

## Instalação

1. No ComfyUI, abra o **Manager** e procure **Pixel Mascots**.
2. Clique em **Install**, reinicie o ComfyUI e recarregue a página.

Ou em um terminal:

```bash
comfy node install pixel-mascots
```

Depois reinicie o ComfyUI. Uma janela pergunta quem se muda.

## Primeiros passos

- O botão **Mascots** na barra lateral abre o painel deles: petiscos, truques, roupas, achados, ajustes.
- Clique em um, faça carinho, ou pegue e solte em cima de outro nó. Os três pontos ao lado dele também abrem o painel.
- Quando um workflow roda, o primeiro deles anda até o nó que está trabalhando. Eles comemoram quando termina, e uma falha também mexe com eles.
- Eles têm um livro de momentos. O botão com o livro aberto, no alto da imagem do painel, abre o livro; quando o painel é uma janela pequena, o livro aparece por trás da borda de cima dela. De vez em quando um deles tira uma foto de algo especial e guarda ali, e um número vermelho diz quantas são novas. Clique no livro para folhear os dias e as cartas, escolher outro fundo ou outras roupas para uma foto, e copiá-la ou salvá-la. **Guardar este momento**, em **Cuidados**, faz uma dos últimos dez segundos.
- Afastou tanto o zoom que os nós ficaram minúsculos? Então eles esperam na borda de baixo.
- Estão atrapalhando? Eles abrem espaço para a barra de ferramentas de um nó, e enquanto você arrasta algo os cliques passam por eles. Em **Ajustes › Lugares** você desliga lugares, e em **Ajustes › Som** há um modo silencioso.
- Prefere ninguém? Desligue **Mostrar mascotes** nas configurações do ComfyUI, em **Pixel Mascots**, e nada deles roda mais. Níveis e roupas ficam.

Os mascotes do gerenciador do Wildcard Pipeline são outra turma. Você pode ter os dois.

## Atualizar e remover

Os dois ficam no **Manager**, em **Pixel Mascots**. Reinicie o ComfyUI depois.

Níveis, roupas, mascotes seus e o livro com as fotos ficam na pasta do ComfyUI, em `user/default/pixel-mascots`, caso você queira tudo de volta.

## Se algo não estiver certo

- **Não tem ninguém:** veja se **Mostrar mascotes** está ligado nas configurações do ComfyUI, em **Pixel Mascots**. Depois de uma atualização, recarregue a página com Ctrl+F5.
- **O botão da barra lateral sumiu:** ele tem uma opção própria no mesmo lugar. Sem ele, o comando **Mascotes de pixel: abrir o painel** abre o painel.
- **Eles ficam parados:** seu sistema pede menos movimento aos programas, ou o modo silencioso está ligado.
- **Outra coisa?** [Conte para nós](https://github.com/DumiFlex/pixel-mascots/issues).

Há mais detalhes no [README](../../../comfyui/README.md) (em inglês). Os mascotes são feitos por um fã e não têm ligação com a Comfy Org.
