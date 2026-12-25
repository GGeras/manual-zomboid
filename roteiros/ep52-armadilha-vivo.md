---
ep: 52
tema: Armadilha: distância e bicho vivo
responsavel: bruno
status: aprovado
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
| 0 | Armadilha do lado de casa não pega coelho com você ali. E ainda perde a isca. | parado junto da caixa com isca, de frente; dá de ombros e limpa o suor (`s_emoteshrug`, `s_emotewipebrow`) | aberta → close no coelho → volta | — | sol na armadilha | Armadilha de Caixa* , cenouras | bloco `cel`: COELHO ✕ + ISCA SOME; ficha (1 por vez): COELHO NÃO CAI → ISCA SOME | mata, pássaros | arm-distancia, arm-isca-some |
| 1 | Funciona assim: você põe a isca e vai embora. A cada hora do jogo, ela sorteia se pegou um bicho. | agacha e põe a isca (`s_lootlow`), levanta, acena e confirma | perto das mãos → média → close no coelho | passagem | sol nas mãos | Armadilha de Caixa*, cenouras | receita Armadilha de Caixa; bloco `cel`: ISCA → VOCÊ LONGE → 1 SORTEIO POR HORA | pôr a isca | arm-longe |
| 2 | Mas longe quanto? Caixa, gaiola e laço, as que pegam coelho: oitenta quadrados de você. Um quadrado é um pedaço do piso do jogo. | anda pela trilha (`s_walk`), para de frente: mão de parar e confirma | close Gaiola → close Laço → abre nele | passagem | sol na trilha | Caixa*, Gaiola*, Laço* | receita Gaiola, depois Laço; bloco `cel`: três armadilhas → contador 80; depois UM QUADRADO | passos | arm-distancia, arm-presas |
| 3 | A de gravetos, que só pega pássaro, pede trinta. E a ratoeira, quinze. | parado de frente entre Gravetos e Ratoeira: indeciso e confirma | média → close pássaro → close rato | deslocamento | sol nas duas | Gravetos*, Ratoeira*, minhoca, queijo | receita Gravetos; bloco `barra`: 80 · 30 · 15 | folhas | arm-distancia, arm-presas |
| 4 | Chegou mais perto que isso, ela nem sorteia. E jogando online, vale qualquer jogador por perto. | volta andando, para: mão de parar, nega e dá de ombros | média → close no coelho → ele | deslocamento | sombra da mata | Armadilha de Caixa* | bloco `cel`: PERTO DEMAIS = SEM SORTEIO | passos | arm-distancia |
| 5 | Enquanto isso, a isca corre risco. A cada hora sem pegar nada, ela pode sumir, com você perto ou longe. | agachado olhando a armadilha sem isca, levanta e dá de ombros | perto da armadilha → média | corte (passa o tempo) | sol na armadilha | Armadilha de Caixa* aberta, sem cenoura | bloco `cel`: ISCA · CAIXA/HORA 1 EM 25; ficha: LAÇO 1 EM 20 → GAIOLA 1 EM 30 | folhas | arm-isca-some |
| 6 | Na caixa, em um dia inteiro, a chance de perder a isca passa de sessenta por cento. | de pé de frente: limpa o suor e polegar para baixo | média, aproxima | passagem | a mesma | Armadilha de Caixa* | bloco `cel`: ISCA PERDIDA 0→62%; ficha: LAÇO ~71% → GAIOLA ~56% | — | arm-isca-dia |
| 7 | E quando pega? Coelho, guaxinim e rato podem vir vivos. Esquilo e pássaro, sempre mortos. | de frente atrás dos bichos: confirma e polegar para baixo | closes: coelho, guaxinim, rato, esquilo | corte (muda o ponto) | sol entre as árvores | coelho, guaxinim, rato, esquilo morto | bloco `cel`: PODE VIR VIVO ✓ → SEMPRE MORTO ✕; ficha: CAMUNDONGO | bichos* | arm-vivo |
| 8 | Vivo, ele sente fome e sede a cada hora preso. Você demorou? Ele pode morrer lá dentro. | agachado junto da gaiola; levanta e nega | média → close na gaiola → média | corte (passa o tempo) | sombra | coelho, Armadilha de Gaiola* | bloco `barra`: FOME e SEDE → ELE PODE MORRER; ficha: SAIU VIVO | silêncio da mata | arm-vivo, arm-vivo-horas |
| 9 | E vivo ele vale mais: uma coelha dá de três a sete filhotes por cria. | de frente junto dos coelhos: confirma e bate palmas; filhotes no corte | aberta → close na coelha e filhotes | corte (muda o ponto) | sol na clareira | três coelhos | bloco `cel`: COELHA → 3 A 7; ficha: GESTAÇÃO 43 DIAS → NOVA CRIA +20 | mata | anim-coelho-cria |
| 10 | Pegou um? A isca foi embora junto. Coloque outra antes de sair. | agacha e repõe a cenoura; joinha | perto das mãos, outro lado | corte | sol nas mãos | Armadilha de Caixa*, cenouras | bloco `cel`: ISCA NOVA; ficha: PODE QUEBRAR → DURA 6 DIAS | pôr a isca | arm-recolocar |
| 11 | Resumindo: caixa, gaiola e laço a oitenta quadrados da base, isca nova e ronda todo dia. | anda pela trilha, para de frente: confirma e bate palmas | close Gaiola → abre → ele | passagem | sol na trilha | Caixa*, Gaiola*, Laço* | bloco `cel`: 80 ✓ · NOVA ✓ · TODO DIA ✓; ficha: RECEITA EM REVISTA | passos | arm-distancia, arm-recolocar, arm-vivo-horas |
| 12 | Manda pra quem montou armadilha no quintal. | de frente: acena e joinha | volta a ele | giro | sol baixo | — | sem bloco; ficha: PERTO? NÃO PEGA → RONDA TODO DIA | — | — |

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

## Ok do Jose (informado pelo Bruno em 16/12)
Armadilhas em 3D, música `where_is_everyone` e grupo de capas CAÇA: aprovados.

## Pendências
- Som do bicho preso (`AnimalInWoodTrap`, `AnimalInMetalTrap`): existe no jogo, falta importar para o catálogo.
- Escala da Armadilha de Caixa aberta e fechada: conferir se a malha 3D tem os dois estados; sem isso, usar `armadilhaJogo` (sprite do jogo).
