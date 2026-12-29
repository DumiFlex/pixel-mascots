# Os mascotes no Pi

[English](../../guides/pi.md) · [中文](../../zh/guides/pi.md) · [日本語](../../ja/guides/pi.md) · [Español](../../es/guides/pi.md) · [Français](../../fr/guides/pi.md) · [Deutsch](../../de/guides/pi.md) · [Русский](../../ru/guides/pi.md) · **Português**

Eles vivem na caixa de mensagem do [Pi](https://pi.dev), o agente de programação para o terminal, e mostram o que ele está fazendo. O texto continua legível entre eles e em volta deles.

<img src="../../guides/images/pi.gif" width="800" alt="Pi em um terminal: Rollo muda de cor enquanto uma pergunta é pensada e Gus coloca coisas na frente de Bruno, depois Rollo martela e Gus organiza pastas. Quando a resposta chega, Rollo levanta um sinal de certo e Gus ganha uma medalha">

Você precisa do Pi 1.12 ou mais recente e de um terminal com cores de 24 bits.

## Instalação

Em um terminal:

```bash
pi install npm:pi-pixel-mascots
```

Depois abra o Pi, ou digite `/reload` se ele já estiver aberto. Uma janela pergunta quem se muda.

## Primeiros passos

- `/mascots` abre o painel deles, `/feed` dá um petisco a todos.
- Com o mouse: clique em um, faça carinho, ou pegue-o e coloque-o em outro lugar. Os três pontos ao lado dele abrem o painel. Um clique fora do painel o fecha, e Escape também.
- No Kitty, no Ghostty, no Rex, no foot e no Windows Terminal (1.22 ou mais novo) eles são imagens de verdade, pequenas e nítidas. Os outros terminais os desenham com caracteres de bloco, assim como qualquer terminal dentro do tmux. Se ali ficarem grosseiros demais, tente **Settings › App › Fine blocks**: se aparecerem quadrados vazios, a fonte ainda não os tem.
- Atrapalhando? **Settings › Sound**, no painel, tem um modo silencioso. No Pi não há sons.
- Enquanto você trabalha, um caracol carteiro traz uma trouxinha, no máximo duas vezes por dia: petiscos, às vezes moedas e de vez em quando algo para vestir. Clique nela e um deles abre. O caracol a deixa no chão e vai embora enquanto você continua trabalhando, e a trouxinha espera por você.
- De vez em quando um deles quer alguma coisa: uma foto com alguém, um petisco, o chapéu na cabeça. Ele diz isso num balão de fala. Clique ali: acontece e traz uma moeda. É um desejo por dia e, se você não fizer nada, ele some sozinho. O botão nas configurações é **Fazer um pedido de vez em quando**.
- Prefere não ver ninguém? Desligue **Settings › Mascots › Show mascots** e todos vão embora até você ligar de novo. Os níveis e as roupas ficam.

## Atualizar e remover

O Pi avisa quando há uma versão mais nova. Isto a instala:

```bash
pi update --extensions
```

E isto remove os mascotes. Os níveis e as roupas ficam em `~/.pi/agent/pixel-mascots.json`, caso você os queira de volta:

```bash
pi remove npm:pi-pixel-mascots
```

## Se algo não estiver certo

- **Não tem ninguém:** `pi list` tem que mostrar `npm:pi-pixel-mascots`. Se mostrar, digite `/reload`.
- **Os cliques não fazem nada:** o Pi só repassa o mouse em tela cheia. Digite `/settings` e coloque **TUI mode** em `fullscreen`. Com `/mascots` e `/feed`, tudo funciona também sem mouse.
- **As cores estão erradas:** o terminal não tem cores de 24 bits, ou o tmux as tira.
- **Outra coisa?** [Conte para nós](https://github.com/DumiFlex/pixel-mascots/issues).

Há mais no [README deles](../../../pi/README.md) (em inglês).
