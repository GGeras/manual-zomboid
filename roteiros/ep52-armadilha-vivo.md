---
ep: 52
tema: Armadilha: distância e bicho vivo
responsavel: bruno
status: validado
nicho: Mata e sobrevivência
build: B42.22
fatos: [arm-longe, arm-distancia, arm-presas, arm-isca-some, arm-isca-dia, arm-vivo, arm-vivo-horas, arm-recolocar, anim-coelho-cria, arm-receitas, arm-colocar, arm-quebra, arm-isca-fresca, arm-aprender, arm-comeca]
luz: solBaixo de manhã na mata (a hora da ronda), sol entre as árvores e sombra longa; a armadilha fica na mancha de sol
acao: agachar e mexer na armadilha no chão (s_lootlow)
destaque: nível A na fala 2 (80 QUADRADOS, vermelho) e na fala 6 (1 DIA = 62% DE PERDER A ISCA, vermelho)
variacoes: objeto.trapbox, objeto.trapcage, objeto.trapsnare, objeto.trapstick, objeto.trapmouse
---

# EP52 — Armadilha: distância e bicho vivo · ROTEIRO v4 (texto aprovado pelo Jose, 15/12/2026)

Formato: `canal/processo/17-roteiro-profissional.md` (receita do v1). v3 em `versoes/ep52-armadilha-vivo-roteiro-v3.md`.

**Ideia-guia:** a armadilha trabalha quando você está longe, e o tempo corre contra a isca e contra o bicho.
**Diferencial (o que muda o jogo):** cada armadilha tem uma distância mínima: 80, 30 ou 15 quadrados. Mais perto que isso, ela nem tenta capturar, e a isca continua sumindo.
**Gancho:** "Armadilha do lado de casa não pega coelho com você ali. E ainda perde a isca."
**Virada (capa):** 80 QUADRADOS: MAIS PERTO NÃO PEGA (selo: E PERDE A ISCA).
**Regra prática:** Caixa, Gaiola e Laço a 80 quadrados da base; conferir todo dia.
**Diferença do EP36:** ele disse só que a armadilha pega quando você vai embora. Aqui entram a distância de cada uma, o sumiço da isca e o bicho vivo. Sem repetir tipo de isca, horário, nível nem barulho.

**Lugar:** `floresta` (ok do Jose, 15/12), de manhã. Três pontos: clareira do acampamento (a "casa"), trilha e mata fechada.
**Abertura:** `aberturaFogueira`, `OFF: 2.0`. **Elenco:** `PZ.SOBREVIVENTE`, sem mochila.

## Folha de takes
Modais em `Q.bloco`, entrando na palavra e saindo no início da fala seguinte.

| # | fala | take | câmera | transição | luz | objetos 3D | modal | som | fato |
|---|---|---|---|---|---|---|---|---|---|
| 0 | Armadilha do lado de casa não pega coelho com você ali. E ainda perde a isca. | acampamento: ele parado olhando a armadilha vazia; sem ação: a espera inútil é o assunto | aberta da clareira → chega na armadilha | — | sol na armadilha | Armadilha de Caixa* , cenouras | B `cel`: VOCÊ PERTO → COELHO ✕ · ISCA ✕ | mata, pássaros | arm-distancia, arm-isca-some |
| 1 | Funciona assim: você põe a isca e vai embora. A cada hora do jogo, ela sorteia se pegou um bicho. | agacha e põe a cenoura (`s_lootlow`) | perto das mãos | passagem | sol nas mãos | Armadilha de Caixa*, cenouras | B `cel`: ISCA → VOCÊ LONGE → 1 SORTEIO POR HORA, ícone Despertador | pôr a isca | arm-longe |
| 2 | Mas longe quanto? Caixa, gaiola e laço, as que pegam coelho: oitenta quadrados de você. Um quadrado é um pedaço do piso do jogo. | levanta e anda pela trilha (`s_walk`) | de cima, sobe mostrando a distância; quadrados marcados no chão | passagem | sol na trilha | Caixa*, Gaiola*, Laço* | **A** `cel`: contador 0→80 QUADRADOS (vermelho até 79, verde em 80), com as três | passos | arm-distancia, arm-presas |
| 3 | A de gravetos, que só pega pássaro, pede trinta. E a ratoeira, quinze. | para entre as duas e olha; sem ação: compara as armadilhas | perto do chão, de uma à outra | deslocamento | sol nas duas | Gravetos*, Ratoeira*, minhoca, queijo | B `barra`: 80 · 30 · 15, mesma escala | folhas | arm-distancia, arm-presas |
| 4 | Chegou mais perto que isso, ela nem sorteia. E jogando online, vale qualquer jogador por perto. | anda de volta para a armadilha (`s_walkslow`) | média, de costas para a câmera | deslocamento | sombra da mata | Armadilha de Caixa* | B `cel`: PERTO DEMAIS = SEM SORTEIO ✕ | passos | arm-distancia |
| 5 | Enquanto isso, a isca corre risco. A cada hora sem pegar nada, ela pode sumir, com você perto ou longe. | agacha e olha a armadilha sem isca (`s_lootlow`) | perto da armadilha | corte (passa o tempo) | sol na armadilha | Armadilha de Caixa* aberta, sem cenoura | B `cel`: ISCA · 1 EM 25 POR HORA (Armadilha de Caixa) | folhas | arm-isca-some |
| 6 | Na caixa, em um dia inteiro, a chance de perder a isca passa de sessenta por cento. | sem ação: levanta e fica olhando a armadilha vazia | abre devagar | passagem | a mesma | Armadilha de Caixa* | **A** `barra`: 1 DIA · ISCA PERDIDA 0→62% (vermelho) | — | arm-isca-dia |
| 7 | E quando pega? Coelho, guaxinim e rato podem vir vivos. Esquilo e pássaro, sempre mortos. | mata fechada: coelho e guaxinim vivos junto das armadilhas (`rabbit_idle`, `raccoon_idle`) | baixa, na altura dos bichos | corte (muda o ponto) | sol entre as árvores | coelho, guaxinim, rato, esquilo morto | B `cel`: PODE VIR VIVO ✓ (três) · SEMPRE MORTO ✕ (dois), um por vez | bichos* | arm-vivo |
| 8 | Vivo, ele sente fome e sede a cada hora preso. Você demorou? Ele pode morrer lá dentro. | corte em "demorou": ele agachado junto ao coelho morto (`rabbit_dead`*) | chega no coelho | corte (passa o tempo) | sombra | coelho, Armadilha de Gaiola* | B `barra`: FOME e SEDE crescendo, sem número | silêncio da mata | arm-vivo, arm-vivo-horas |
| 9 | E vivo ele vale mais: uma coelha dá de três a sete filhotes por cria. | coelhos vivos comendo na clareira (`rabbit_idle`); ele observa; sem ação: os coelhos são o assunto | média, baixa | corte (muda o ponto) | sol na clareira | três coelhos | B `cel`: COELHO FÊMEA → 3 A 7 FILHOTES (verde) | mata | anim-coelho-cria |
| 10 | Pegou um? A isca foi embora junto. Coloque outra antes de sair. | agacha e repõe a cenoura (`s_lootlow`) | perto das mãos, outro lado | corte | sol nas mãos | Armadilha de Caixa*, cenouras | C: Cenouras, ISCA NOVA | pôr a isca | arm-recolocar |
| 11 | Resumindo: caixa, gaiola e laço a oitenta quadrados da base, isca nova e ronda todo dia. | sai andando pela trilha (`s_walk`) | de cima, acompanha | passagem | sol na trilha | Caixa*, Gaiola*, Laço* | `cel`: 80 QUADRADOS ✓ · ISCA NOVA ✓ · TODO DIA ✓, um por vez | passos | arm-distancia, arm-recolocar, arm-vivo-horas |
| 12 | Manda pra quem montou armadilha no quintal. | de frente, joinha (`s_thumbsup`) | volta a ele | giro | sol baixo | — | sem modal: chamada | — | — |

**Blocos (`pausas`):** gancho 0 · distância 1–4 · isca 5–6 · bicho vivo 7–9 · regra 10–12. 1,1 s entre blocos, 0,75 s dentro.

**Ajustes da prévia v3 (Bruno, 16/12):** modais de receita ao lado (ingredientes somados e o item feito embaixo) nos takes 1 a 3; coelhos das três raças, guaxinim, rato, camundongo, pássaro e filhotes em close; takes longos cortados em planos menores. Pássaro agora em 3D (`objeto.deadbird`).

## Voz (ElevenLabs)
Armadilha do lado de casa não pega coelho com você ali. E ainda perde a isca.

Funciona assim: você põe a isca e vai embora. A cada hora do jogo, ela sorteia se pegou um bicho. Mas longe quanto? Caixa, gaiola e laço, as que pegam coelho: oitenta quadrados de você. Um quadrado é um pedaço do piso do jogo. A de gravetos, que só pega pássaro, pede trinta. E a ratoeira, quinze. Chegou mais perto que isso, ela nem sorteia. E jogando online, vale qualquer jogador por perto.

Enquanto isso, a isca corre risco. A cada hora sem pegar nada, ela pode sumir, com você perto ou longe. Na caixa, em um dia inteiro, a chance de perder a isca passa de sessenta por cento.

E quando pega? Coelho, guaxinim e rato podem vir vivos. Esquilo e pássaro, sempre mortos. Vivo, ele sente fome e sede a cada hora preso. Você demorou? Ele pode morrer lá dentro. E vivo ele vale mais: uma coelha dá de três a sete filhotes por cria.

Pegou um? A isca foi embora junto. Coloque outra antes de sair. Resumindo: caixa, gaiola e laço a oitenta quadrados da base, isca nova e ronda todo dia. Manda pra quem montou armadilha no quintal.

## Cuidados com os fatos
- A distância é entre o **jogador** e a armadilha, não entre a armadilha e a casa. O gancho diz "com você ali"; longe de casa, a mesma armadilha funciona.
- 62% = 24 sorteios de 1 em 25, sem captura no dia (Armadilha de Caixa e de Gravetos). Laço ~71%, Gaiola ~56%, Ratoeira ~33%: não misturar na fala.
- Não dizer em quantas horas o bicho morre: o jogo não dá um prazo fixo.
- Filhotes pedem coelho macho e fêmea; a fala cita só a cria.
- O jogo tem dois modelos de Armadilha de Caixa com o mesmo nome; um deles também pega rato e camundongo e não pega coelho. Mostrar o modelo `trapbox`, que pega coelho.
- Pássaro não tem modelo no catálogo: só ícone na modal.

## Precisa do ok do Jose
1. As 5 armadilhas em 3D (itens `*`): estão no catálogo, sem aprovação registrada. Com elas, a trava da de Gravetos na v3 deixa de existir.
2. Saber (texto já aprovado em 15/12): o tema encosta no EP36 (`SÓ PEGA LONGE`): o que é novo são os números, a isca e o bicho vivo.

## Pendências
- Som do bicho preso (`AnimalInWoodTrap`, `AnimalInMetalTrap`): existe no jogo, falta importar para o catálogo.
- Escala da Armadilha de Caixa aberta e fechada: conferir se a malha 3D tem os dois estados; sem isso, usar `armadilhaJogo` (sprite do jogo).
