---
ep: 59
tema: Cercado pequeno faz o bicho crescer menos (espaço e tempo da criação)
responsavel: bruno
status: aprovado
nicho: Animais e criação
build: B42.22
fatos: [anim-cercado-lento, anim-vaca-vida, anim-galinha-vida, anim-peru-vida, anim-ovelha-vida, anim-porco-vida, aba-tamanho, anim-vaca-idade-peso, anim-porco-cria, anim-ordenha]
luz: um dia de sol na fazenda, exterior (10 h → 15 h 50); sol, cor e sombra andam juntos; lampião só no fecho
acao: andar ao longo da cerca contando a área (animacao.s_walk); a área vai na modal (sem grade no chão)
destaque: nível A na T0 (÷8), na T7 ("VACA: 80 QUADRADOS · RESTO: 40", vermelho no 80) e na T5 (balança 360 → 950 kg, âmbar)
variacoes: animal.cow-holstein, animal.calf-holstein, animal.pig-largeblack, animal.piglet
tomadas: aprovadas 18/12 (Bruno); 2ª rodada ≤65 s, 12 tomadas
---

# EP59 — A vaca pede o dobro · ROTEIRO v1

## Falas na escada didática (19/12, Bruno)
Valem no lugar das falas das fichas abaixo (as cenas não mudam; uma fala por cena, na mesma ordem do `ep59.cfg.js`). Regra: `canal/processo/17-roteiro-profissional.md` seção 2b. Versão anterior: `versoes/ep59-cercado-vaca-antes-escada.md`.

| fala | degrau | texto |
|---|---|---|
| 0 | gancho | Cercado pequeno faz a sua vaca crescer oito vezes mais devagar. |
| 1 | gancho | E vaca menor rende menos carne no abate. |
| 2 | fácil | Primeiro, o básico: o jogo mede o tamanho do cercado em quadrados, e cada bicho pede um mínimo. |
| 3 | fácil | Galinha, perua, ovelha e porca pedem quarenta. |
| 4 | fácil | Abaixo disso, o bicho cresce bem mais devagar. |
| 5 | médio | E por que isso pesa tanto na vaca? Adulta, ela vai de trezentos e sessenta a novecentos e cinquenta quilos. |
| 6 | médio | E o bezerro leva cento e oitenta dias pra virar vaca. |
| 7 | extra | Agora, o detalhe: a vaca pede oitenta quadrados. O dobro dos outros bichos. |
| 8 | extra | E se tem pressa de carne? A porca dá de cinco a dez leitões por cria. |
| 9 | extra | Leite de porca? Não. Ordenhar, só vaca e ovelha: o leite da porca é dos leitões. |
| 10 | fecho | Resumindo: Vaca, oitenta. O resto, quarenta. Mede antes de soltar o bicho. |
| 11 | fecho | Quantos quadrados tem o seu cercado? Manda pra quem cria vaca no aperto. |

**Voz (ElevenLabs), um parágrafo por degrau:**

[sério] Cercado pequeno faz a sua vaca crescer oito vezes mais devagar.
E vaca menor rende menos carne no abate.

[calmo] Primeiro, o básico: o jogo mede o tamanho do cercado em quadrados, e cada bicho pede um mínimo.
Galinha, perua, ovelha e porca pedem quarenta.
Abaixo disso, o bicho cresce bem mais devagar.

[confiante] E por que isso pesa tanto na vaca? Adulta, ela vai de trezentos e sessenta a novecentos e cinquenta quilos.
E o bezerro leva cento e oitenta dias pra virar vaca.

Agora, o detalhe: a vaca pede oitenta quadrados. O dobro dos outros bichos.
[animado] E se tem pressa de carne? A porca dá de cinco a dez leitões por cria.
Leite de porca? Não. Ordenhar, só vaca e ovelha: o leite da porca é dos leitões.

[firme] Resumindo: Vaca, oitenta. O resto, quarenta. Mede antes de soltar o bicho.
Quantos quadrados tem o seu cercado? Manda pra quem cria vaca no aperto.

## Mudanças (18/12, decisões do Bruno pelos números)
- **Gancho com número:** "oito vezes mais devagar" validado (`anim-cercado-lento`, `info-validada/animais.md`); entra no gancho e na modal A da T0 ("CRESCE ÷8"). A T3 segue "cresce menos" (sem repetir o número).
- **T10 cortada** (vaca 280 + 70) para ficar na faixa de 51–65 s; T8, T9 e T11 ficam. O fato `anim-vaca-cria` saiu do vídeo.
- **T4 no pátio de abate** (`cenario.patioAbate`), só a carne na mesa, sem abate: aprovado (troca de lugar ajuda a retenção).
- **Grade de quadrados:** não existe no catálogo; a área vai só pela modal, sem grade nova. **Som de porco:** fica sem.
- Tomadas T0–T9, T11–T13 aprovadas para a prévia (Bruno, 18/12). Pendências "com o Jose" (cenários a revisar, sons `*`) seguem abaixo, sem travar a prévia.

## Mudanças (18/12, 2ª rodada: duração, pedido do Bruno)
A prévia saiu com 82 s; a regra é 51–65 s (75% assistido; acima de 80 s cai para 68%). Medida pela Piper:
- **Pausas** 0,4 s dentro do bloco e 0,7 s entre blocos (eram 0,75 e 1,1).
- **Cortes (só repetiam ou ilustravam):** T4 (pilha de carne) virou a 2ª metade do gancho (T1, "E vaca menor rende menos carne."); a frase do abate saiu. "A vaca pede outro número. Já chego nela." saiu da T3 (o selo "? QUADRADOS" segura o laço). "Meio ano crescendo no lugar errado" saiu; a T6 ficou curta e de perto, e a vista do alto só na virada. T9 (120 dias +7) virou linha da modal da porca. "O úbere é dos leitões" saiu da fala (fica na imagem).
- **Falas encurtadas** para nenhuma tomada passar de ~5 s: ordenha ("Leite de porca? Não. Ordenhar, só vaca e ovelha.") e regra ("… Mede antes de soltar.").
- **Fracos corrigidos:** cards da regra (T10) sem `max: 300` (a 2ª cobria a 1ª); fecho às 17 h 40 → 18 h com sol no assunto (estava escuro); T10 com a câmera atrás dele.
- Resultado na Piper: 12 falas, fala até 52,5 s (~56 s de vídeo com a abertura); virada "vaca 80" em ~30,8 s (~55%).

Formato: `canal/processo/17-roteiro-profissional.md` e `canal/modelo-roteiro.md`. Nada foi montado nem renderizado: a tabela espera o seu ok.

**Gancho:** "Cercado pequeno faz a sua vaca crescer oito vezes mais devagar. E vaca menor rende menos carne."
**Virada (capa):** VACA PEDE 80 QUADRADOS (selo: O DOBRO DOS OUTROS).
**Regra prática:** Vaca, oitenta quadrados; o resto, quarenta. Mede antes de soltar o bicho.

## Por que este tema/ângulo
- **Tema forte nas três redes:** animais de fazenda é o 2º mais visto do YouTube (15 mil, 81% ficaram, 73% assistido, 52 inscritos); no Instagram "Animais básico" fez 8,8 mil e 91 seguidores, e "galinheiro sujo" 7 mil e 43 seguidores; no TikTok o galinheiro fez 4,4 mil. O último vídeo do tema saiu em 01/12: volta permitida com ângulo novo (`regras-conteudo-redes.md` 4: tema acima de 6 mil volta com outro ângulo, uns 7 dias depois).
- **Ângulo novo: espaço e tempo para criar carne.** O tamanho mínimo do cercado (`anim-*-vida`, coluna "usado em" vazia) nunca saiu em vídeo. É perda concreta e contraria o que o jogador acha: cerca serve só para segurar o bicho. O número é fácil de repetir para o amigo: **80 para a vaca, 40 para o resto.**
- **Já dito e evitado:** comida, água e calma (EP16); cocho com ração não aceita água e 2 cochos por cercado (EP16, EP29); galinha bota sem galo, ovo fecundado, 1 ovo por dia, galinheiro de 20 (EP16, EP29); leite só depois de emprenhar e seca sem ordenhar (EP16, EP29); lã e ovelha só cruza de setembro a fevereiro (EP29); galinheiro sujo adoece (EP29); estresse, zumbi e fuga (EP16, EP29); cocho com comida podre (EP56); abate no gancho × chão e nível de Abate (EP38, EP47, EP55); coelha 3 a 7 filhotes (EP52). Nada disso volta aqui.
- **Formato dos que mais seguram:** um dado novo por tomada, como Fogo (98%), Abate (86%), Armadilhas (85%), Barricadas (83%), Conserva (82%), todos entre 50 e 57 s. Sem passo a passo (Couro, 135 s, 55%), sem tour (57%), sem narrativa (57–60%). Gancho sem lista.

## Curva de retenção
Segundos do vídeo; abertura "Noite na mata" de 0 a 2 s; pausas de ~0,75 s dentro do bloco e ~1,1 s entre blocos.

| s | o que acontece | função |
|---|---|---|
| 2,0 | "Cercado pequeno faz a sua vaca crescer menos" | gancho: perda concreta nos 2 primeiros segundos |
| 4,0 | "vaca menor rende menos carne" | a perda vira carne (abre a pergunta "quanto espaço?") |
| 6,6 | o jogo conta em quadrados | base: termo explicado |
| 10,8 | 40 quadrados para galinha, perua, ovelha e porca | 1º número |
| 14,8 | **laço aberto:** "A vaca pede outro número. Já chego nela." | segura até a T7 |
| 19,7 | tamanho multiplica a carne no abate | por que dói |
| 24,6 | vaca adulta: 360 a 950 kg | modal A (âmbar): o tamanho em jogo |
| 29,7 | bezerro leva 180 dias para virar vaca | o tempo perdido |
| **34,8** | **virada / laço fecha: "A vaca pede oitenta quadrados. O dobro de todo o resto."** | 52% do vídeo; modal A vermelha; texto da capa |
| 39,2 | porca: 5 a 10 leitões por cria | 2º bloco: quem dá carne mais rápido |
| 44,0 | gestação de 120 dias; uma semana depois já pode emprenhar | número novo |
| ~~48,7~~ | ~~vaca: 280 dias e 70 até a próxima~~ (T10 cortada 18/12) | — |
| **53,5** | **2ª virada: "Só não conta com leite de porca: o úbere é dos leitões."** | surpresa a 80% do vídeo, quando o espectador costuma sair |
| 59,1 | regra prática | fim seco |
| 63,6 | pergunta + envio | resposta curta ("quantos quadrados?") |
| ~67 | fim | |

**Duração (2ª rodada):** 12 tomadas, ~56 s com abertura na Piper (ver Mudanças). Antes: ~50 s de fala, 13 tomadas (T0–T9, T11–T13; T10 cortada em 18/12), nenhuma acima de 4,5 s; com abertura e pausas, ~64–67 s (faixa ótima 51–65 s; teto 75 s). Se passar de 65 s na voz final, a primeira a cair é a T10 (vaca 280 + 70) e a T9 absorve "a vaca leva duzentos e oitenta".

**Lugar:** `cenario.fazenda`* (Sandbox, `assets/sandbox/fazenda.cena.json`), só com o que o mapa já tem. Pontos usados: (1) **chiqueiro** (x 22..32, z 36..42, cerca ripada): o "cercado apertado"; (2) **cercado das vacas** (x 2..16, z 20..31, cerca de madeira, cochos e feno): o cercado folgado; (3) **galinheiro** (x 36..44, z 25..32) e **ovelhas** (x 22..32, z 24..32): os bichos de 40; (4) **celeiro** ao fundo nas aberturas. Nenhuma peça nova no mapa; só muda onde os bichos ficam (a vaca e o bezerro do gancho entram no chiqueiro).
**Elenco:** `PZ.SOBREVIVENTE` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila (`CLAUDE.md` 4.3).

## Decupagem
### T0 · gancho: vaca no chiqueiro
| campo | decisão | motivo |
|---|---|---|
| fala | Cercado pequeno faz a sua vaca crescer oito vezes mais devagar. | perda concreta em 2 s, com número (`anim-cercado-lento`) |
| lugar | `cenario.fazenda`*, ponto 1: chiqueiro, visto de fora da cerca ripada | o erro no primeiro quadro |
| luz | 10 h; sol a leste; branca-dourada; sombra média da cerca no chão | manhã de trabalho; autorrevisão 18/12: hora puxada para o personagem ser o ponto claro (portão 1), sem voltar no tempo |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal (vídeo de dicas) |
| mão | vazia: só observa | nada na mão que não seja usado |
| animação | `animacao.s_idle` → giro de frente → `animacao.s_emoteshrug` em "devagar" | espanto contido; autorrevisão 18/12: reação ao público de frente (seção 3); de costas ele ficava escuro |
| animais | `animal.cow-holstein` (`animacao.cow_idle`) e `animal.calf-holstein` (`animacao.calf_eat`) de lado, inteiros, espremidos entre `animal.pig` e `animal.piglet` (`animacao.pig_eat`) | o bicho grande no lugar pequeno |
| objetos | `objeto.cocho_comida` e `objeto.cocho_agua` do chiqueiro; `objeto.dung_pig` no chão | o chiqueiro como o mapa já tem |
| chão | terra pisoteada e terra escura; capim só na beira da cerca | piquete do jogo (R7) |
| câmera | alto, a fazenda inteira com o celeiro ao fundo (1,5 s) → desce e fecha no chiqueiro lotado | R11: lugar antes do assunto |
| transição | corte (da abertura) | lugar novo |
| duração | 3,8 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* + `som.jogo_b42_animal_cow_vocal_idle_04_ogg`* em "vaca" | dia no campo; a vaca no quadro |
| modal | **A** · `Q.bloco` "CERCADO PEQUENO": `cel` "CRESCE ÷8" (vermelho) em "oito"; selo "? QUADRADOS" | a perda com número na tela, a resposta guardada |
| fato | anim-cercado-lento, anim-vaca-vida | abaixo do mínimo cresce 8 vezes mais devagar |

### T1 · menos carne (era T4; 2ª metade do gancho)
| campo | decisão | motivo |
|---|---|---|
| fala | E vaca menor rende menos carne. | a perda vira carne; troca de lugar no 4º segundo (pátio) |
| lugar | `cenario.patioAbate`* ao lado do celeiro, sem estrado: mesa 1 da linha de trabalho | o destino do bicho, sem mostrar abate |
| luz | 10 h 20; sol subindo; branca | autorrevisão 18/12: hora puxada para o personagem ser o ponto claro (portão 1), sem voltar no tempo (antes 11 h, e a T2 voltava para 9 h 10) |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia: separa os pedaços na mesa | nada na mão que não seja usado |
| animação | `animacao.s_lootmid` (pega na mesa) | gesto de separar carne |
| animais | nenhum vivo: o assunto é a carne | nada tira o olho da pilha |
| objetos | `jogo:Steak` em duas pilhas sobre `jogo:furniture_tables_high_01_8` (mesa do pátio): pilha pequena × pilha grande | a diferença em carne |
| chão | terra batida, sem capim | área de trabalho do pátio |
| câmera | fechado na mesa, as duas pilhas no mesmo quadro; ele do outro lado da mesa, de frente para a câmera | o exemplo de perto (R11); autorrevisão 18/12: de costas ele ficava escuro |
| transição | corte (muda o ponto) | outro lugar da fazenda |
| duração | 4,2 s | estimada |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* + toque da carne na mesa | carne crua, sem som de comer |
| modal | `Q.bloco` "NO ABATE": `cel` "VACA MENOR" → "CARNE MENOS" (vermelho) em "menos carne" | o tamanho multiplica a carne (`aba-tamanho`) |
| fato | aba-tamanho | tamanho multiplica pedaços e fome de cada pedaço |

### T2 · o jogo conta em quadrados (era T1)
| campo | decisão | motivo |
|---|---|---|
| fala | O jogo conta o cercado em quadrados. E cada bicho tem um mínimo. | base: o termo explicado na 1ª vez |
| lugar | ponto 1, ao longo da cerca ripada do chiqueiro | onde se mede |
| luz | 10 h 30; mesma da T0 | continuidade |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia: está contando | nada na mão que não seja usado |
| animação | `animacao.s_walk` ao longo da cerca (**ação-assinatura**) | quem mede anda a área |
| animais | os mesmos do chiqueiro, `animacao.pig_idle`, `animacao.cow_idle` | continuidade |
| objetos | nenhum: a grade de quadrados não existe no catálogo; a área vai só pela modal (decisão do Bruno 18/12) | sem desenho inventado no chão |
| chão | terra pisoteada; capim na beira | R7 |
| câmera | de cima (planta), acompanha o personagem pela cerca | área se lê de cima (17 §2a) |
| transição | mistura contínua | mesmo lugar, mesma hora |
| duração | 3,5 s | estimada |
| som | passos na terra + ambiente | causa e efeito |
| modal | C · `frase` "1 QUADRADO = 1 LADRILHO", em "quadrados" | o termo na tela |
| fato | anim-vaca-vida | o mínimo é contado em quadrados |

### T3 · os bichos de 40 (era T2)
| campo | decisão | motivo |
|---|---|---|
| fala | Galinha, perua, ovelha e porca: quarenta. | um bicho por palavra; "quadrados" fica na modal |
| lugar | ponto 3: galinheiro → ovelhas → volta ao chiqueiro (um bicho por palavra) | cada bicho no cercado dele |
| luz | 10 h 50; sol subindo; branca | o dia anda |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia | só observa |
| animação | sem ação: o personagem sai do quadro, os bichos são o assunto | nada disputa os quatro bichos |
| animais | `animal.hen` (`animacao.hen_eat`), `animal.turkey-perua` (`animacao.turkey_eat`), `animal.sheep-friesian` (`animacao.sheep_eat`), `animal.pig-largeblack` (`animacao.pig_eat`); todos de lado, inteiros | um bicho por palavra, legível (R10) |
| objetos | `objeto.egg` no galinheiro, `objeto.haytuft` nas ovelhas | o que o mapa já tem |
| chão | terra pisoteada; capim na beira | R7 |
| câmera | 4 cortes rápidos de plano médio (0,8 s cada), um por bicho; na galinha um pouco mais aberta | troca visual dentro de 3 s; autorrevisão 18/12: a galinha branca ficava atrás da modal |
| transição | corte a cada palavra | ritmo da lista |
| duração | 3,2 s | estimada |
| som | `som.jogo_b42_player_pet_chicken_02_ogg`* (cacarejo) e `som.jogo_b42_animal_vocal_sheep_stressed_01_ogg`* baixo | um som por bicho |
| modal | B · `Q.bloco` 4 ícones (galinha, perua, ovelha, porca) → "40 QUADRADOS", em "quarenta" | o número na tela na palavra |
| fato | anim-galinha-vida, anim-peru-vida, anim-ovelha-vida, anim-porco-vida | 40 para os quatro |

### T4 · abaixo disso (era T3)
| campo | decisão | motivo |
|---|---|---|
| fala | Abaixo disso, cresce menos. | o laço "a vaca pede outro número" saiu (2ª rodada: duração); o selo "? QUADRADOS" da T0 segura até a T7 |
| lugar | ponto 1: chiqueiro, a vaca do gancho no meio dos porcos | volta ao erro |
| luz | 11 h; branca; sombra média | dia andando |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia | aponta com o corpo |
| animação | `animacao.s_lookdown` para a vaca → `animacao.s_emoteundecided` em "outro número" | a dúvida que o espectador vai carregar |
| animais | `animal.cow-holstein` de lado, `animacao.cow_idle2`; porcos em volta | o assunto do laço |
| objetos | cochos do chiqueiro (sem grade: área só na modal, decisão do Bruno 18/12) | o tamanho à vista, a resposta não |
| chão | terra pisoteada | R7 |
| câmera | plano médio na vaca → abre um pouco para a cerca inteira em "outro número" | mostra o limite |
| transição | corte | volta ao chiqueiro |
| duração | 3,8 s | estimada |
| som | `som.jogo_b42_animal_cow_vocal_idle_04_ogg`* | a vaca "responde" |
| modal | `Q.bloco` "ABAIXO DO MÍNIMO": `barra` "CRESCE ÷8" (sem escala) em "cresce" | o número do gancho repetido só na tela |
| fato | anim-vaca-vida, anim-porco-vida | abaixo do mínimo cresce menos |

### T5 · 360 a 950 kg
| campo | decisão | motivo |
|---|---|---|
| fala | Vaca adulta vai de trezentos e sessenta a novecentos e cinquenta quilos. | o tamanho em jogo |
| lugar | ponto 2: cercado das vacas, folgado | a vaca grande no lugar dela |
| luz | 12 h; sol alto; branca; sombra curta embaixo das vacas | meio-dia claro, assunto bem iluminado |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia: acaricia | gesto com sentido junto da vaca |
| animação | `animacao.s_petcow` na `animal.cow-simmental` | o gesto do jogo junto do bicho |
| animais | `animal.cow-simmental` de lado, inteira (`animacao.cow_pet`); `animal.cow` e `animal.bull` ao fundo (`animacao.cow_eat`) | a maior vaca do mapa em destaque |
| objetos | `objeto.haytuft` e cochos do cercado das vacas | o cercado como o mapa já tem |
| chão | terra pisoteada; capim na beira da cerca de madeira | R7 |
| câmera | plano médio lateral da vaca → abre devagar até o cercado inteiro em "novecentos" | a vaca "cresce" no quadro com a abertura |
| transição | passagem: do pátio até o cercado das vacas | deslocamento com motivo |
| duração | 4,3 s | estimada |
| som | `som.jogo_b42_player_pet_cow_03_ogg`* no toque | som no quadro da ação |
| modal | **A** · `barra` "PESO DA VACA" 360 → 950 kg (âmbar), o ponteiro corre em "novecentos e cinquenta" | 1º destaque: a faixa inteira |
| fato | anim-vaca-idade-peso | Vaca 360–950 kg |

### T6 · 180 dias de bezerro
| campo | decisão | motivo |
|---|---|---|
| fala | E o bezerro leva cento e oitenta dias pra virar vaca. | o tempo perdido; "meio ano no lugar errado" saiu (duração) |
| lugar | ponto 2 → ponto 1: bezerro no cercado das vacas, corte para o bezerro do chiqueiro | os dois lugares lado a lado |
| luz | 13 h 25 → 14 h 50 na tomada; sol desce a oeste; sombra cresce | passagem de tempo move sol, cor e sombra (R3) |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia | observa |
| animação | sem ação: o bezerro é o assunto | nada disputa o bezerro |
| animais | `animal.calf-holstein` (`animacao.calf_walk`) no cercado das vacas; no chiqueiro, o bezerro do gancho (`animacao.calf_idle`) entre porcos | o mesmo bicho em dois lugares |
| objetos | cochos dos dois cercados | o que o mapa já tem |
| chão | terra pisoteada | R7 |
| câmera | de perto no bezerro comendo no chiqueiro, abrindo devagar (sem a vista do alto, que fica só na virada T7) | as duas vistas do alto eram iguais |
| transição | corte (passa o tempo) | muda a hora |
| duração | 4,4 s | estimada |
| som | ambiente de pássaros caindo; `som.ambiente_e_clima_ambientoutsidewindyday_ogg`* | a tarde chega |
| modal | B · `barra` "BEZERRO → VACA: 180 DIAS" correndo, em "cento e oitenta" | o número na palavra |
| fato | anim-vaca-idade-peso | bezerro vira vaca com 180 dias |

### T7 · virada: 80 quadrados
| campo | decisão | motivo |
|---|---|---|
| fala | A vaca pede oitenta quadrados. O dobro do resto. | virada a ~55% do vídeo; laço fecha |
| lugar | ponto 2: cercado das vacas inteiro, com o chiqueiro ao lado no mesmo quadro | os dois tamanhos juntos |
| luz | 15 h; sol a oeste; dourada; sombra longa da cerca | autorrevisão 18/12: hora puxada para o personagem ser o ponto claro (portão 1), sem voltar no tempo |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia | aponta |
| animação | `animacao.s_walk` ao longo da cerca de madeira, no trecho do lado do chiqueiro (a ação-assinatura volta) → `animacao.s_emoteyes` em "dobro" | conta a área e confirma de frente; autorrevisão 18/12: no trecho antigo ele ficava fora do quadro no alto |
| animais | vacas e touro do cercado (`animacao.cow_eat`), de lado | a área cheia de vaca, sem aperto |
| objetos | os dois cercados do mapa lado a lado (sem grade: área só na modal, decisão do Bruno 18/12) | 80 × 40 lado a lado |
| chão | terra pisoteada; capim na beira | R7 |
| câmera | de cima, bem alto: os dois cercados com as grades → desce até o personagem em "dobro" | área se lê de cima; o número principal aberto |
| transição | corte (do bezerro para a área) | muda o enquadramento |
| duração | 3,3 s | estimada |
| som | batida seca da modal em "oitenta" + `som.jogo_b42_animal_cow_vocal_idle_04_ogg`* | marca a virada |
| modal | **A** · `Q.bloco` "VACA: 80 QUADRADOS · RESTO: 40" (80 em vermelho), em "oitenta"; o selo "? QUADRADOS" da T0 vira "80" | 2º destaque: a resposta do laço |
| fato | anim-vaca-vida (80) e anim-galinha-vida, anim-peru-vida, anim-ovelha-vida, anim-porco-vida (40) | 80 = o dobro de 40 |

### T8 · a porca é rápida
| campo | decisão | motivo |
|---|---|---|
| fala | Pressa de carne? A porca dá de cinco a dez leitões por cria. | 2º bloco |
| lugar | ponto 1: chiqueiro, agora só com os porcos (a vaca saiu) | o chiqueiro no uso certo |
| luz | 15 h 20; dourada; sombra longa | continuidade |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | `objeto.haytuft` | alimenta: gesto com sentido |
| animação | `animacao.s_lootlow` (põe o feno no cocho) → `animacao.s_petpig` | cuidar da porca |
| animais | `animal.pig` (porca) de 3/4, ao alcance da mão dele (`animacao.pig_pet`); `animal.piglet` e `animal.piglet-largeblack` parados ao lado dela, acima da modal (`animacao.piglet_idle`, `animacao.piglet_eat`) | a cria junto da mãe (autorrevisão 18/12: andavam no lugar, atrás da modal) |
| objetos | `objeto.cocho_comida`, `objeto.dung_pig` | o que o mapa já tem |
| chão | terra escura de chiqueiro | R7 |
| câmera | plano médio baixo, à altura dos leitões | o exemplo de perto |
| transição | passagem: do cercado das vacas ao chiqueiro | deslocamento com motivo |
| duração | 4,0 s | estimada |
| som | passos + ambiente; sem som de porco (nenhum no catálogo; decisão do Bruno 18/12: fica sem) | som no quadro da ação |
| modal | `Q.bloco` "PORCA": `cel` 1 → "5 A 10" leitões em "cinco"; `barra` "GESTAÇÃO 120 DIAS +7" em "por cria" (a antiga T9 vira só esta linha) | número novo sem tomada a mais |
| fato | anim-porco-cria | 5 a 10 filhotes por cria |

### T9 · 2ª virada: leite de porca (era T11)
| campo | decisão | motivo |
|---|---|---|
| fala | Leite de porca? Não. Ordenhar, só vaca e ovelha. | surpresa curta; "o úbere é dos leitões" fica na imagem (leitões mamando) |
| lugar | ponto 1: chiqueiro, ao lado da porca deitada | a porca da T9 |
| luz | 15 h 35; dourada; sombra longa | continuidade; autorrevisão 18/12: hora puxada para o personagem ser o ponto claro (portão 1), sem voltar no tempo |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | `objeto.bucketwood_hand` (balde vazio) | quem vem ordenhar traz o balde |
| animação | `animacao.s_squat_in` → `animacao.s_squatloop` junto da porca → `animacao.s_emoteno` de frente em "dos leitões" | tenta e desiste, sem gesto à toa |
| animais | `animal.pig` deitada de 3/4 (`animacao.pig_sit`); três `animal.piglet` colados na barriga, perpendiculares a ela (`animacao.piglet_feed`) | o leite é dos filhotes, mostrado (autorrevisão 18/12: estavam em fila, longe, no canto) |
| objetos | balde vazio no chão depois do "não" (`objeto.bucketwood`) | ficou sem leite |
| chão | terra escura | R7 |
| câmera | fechado nos leitões mamando (ele agachado ao lado, do lado da barriga) → abre no personagem dizendo não | causa antes do efeito |
| transição | mistura contínua | mesmo canto |
| duração | 4,5 s | estimada |
| som | `som.jogo_b42_player_farming_milk_animal_start_01_ogg`* cortado no "não" | a ordenha que não acontece |
| modal | B · `Q.bloco` "ORDENHAR: VACA ✓ OVELHA ✓ · PORCA ✗", em "Ordenhar" | a regra numa tela |
| fato | anim-ordenha | só vaca e ovelha; porca tem úbere, leite dos filhotes |

### T10 · regra prática (era T12)
| campo | decisão | motivo |
|---|---|---|
| fala | Vaca, oitenta. O resto, quarenta. Mede antes de soltar. | fim seco |
| lugar | ponto 2: porteira de ferro do cercado das vacas | entrada da área certa |
| luz | 15 h 55; sol de lado para a câmera (nada de contraluz) | autorrevisão 18/12: hora puxada para o personagem ser o ponto claro (portão 1), sem voltar no tempo |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia | conduz a vaca |
| animação | `animacao.s_walk` (a assinatura, pela última vez) levando a vaca pela porteira para o cercado das vacas | o erro do gancho corrigido |
| animais | `animal.cow-holstein` seguindo atrás dele no mesmo trilho, de lado, inteira (`animacao.cow_walk`) | o bicho chega ao lugar certo; autorrevisão 18/12: antes a vaca cobria o personagem |
| objetos | porteira do mapa **aberta** só nessa tomada, com o desenho aberto do jogo (`fixtures_doors_fences_01_116`/`_117`); cochos e feno | antes a porteira sumia; corte com motivo (lugar novo) e ela já aberta no 1º quadro |
| chão | terra pisoteada; capim na beira | R7 |
| câmera | de lado (3/4): os dois andam no eixo horizontal da tela (rumo -x+z, pela porteira), ele na frente e a vaca 2,6 m atrás no mesmo trilho; a câmera acompanha entre os dois | autorrevisão 18/12 (2ª passada): a câmera atrás dava contraluz e a vaca cobria o personagem; a câmera atrás não era pedido do Bruno |
| transição | passagem: do chiqueiro à porteira | deslocamento |
| duração | 3,8 s | estimada |
| som | passos na grama (`PZ_grassFoot_01`) no andar | o som de corda foi trocado por passos (sem corda na cena) |
| modal | C · `frase` "VACA 80 · RESTO 40", em "Vaca" | resumo |
| fato | anim-vaca-vida, anim-galinha-vida, anim-peru-vida, anim-ovelha-vida, anim-porco-vida | a regra |

### T11 · fecho (era T13)
| campo | decisão | motivo |
|---|---|---|
| fala | Quantos quadrados tem o seu cercado? Manda pra quem cria vaca no aperto. | pergunta de resposta curta (um número) e envio |
| lugar | fazenda inteira | despedida do lugar |
| luz | 16 h 20 → 16 h 40: sol baixo no assunto, lampião aceso na porteira | às 17 h 40 o personagem ficava escuro (portão 1) |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia: acena | despedida |
| animação | `animacao.s_emotewavehi` de frente | pede resposta |
| animais | vacas no cercado folgado (`animacao.cow_sitin` → `animacao.cow_sit`); porcos no chiqueiro | todos no lugar certo |
| objetos | cercados, chiqueiro, galinheiro e celeiro no mesmo plano | os pontos juntos |
| chão | terra e capim | R7 |
| câmera | sobe do personagem até o alto da fazenda, mirando entre ele e o cercado | R11: final abrindo; autorrevisão 18/12: ele saía do quadro pela direita no fim |
| transição | mistura contínua | mesma hora |
| duração | 3,6 s | estimada |
| som | `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`* entrando | anoitece |
| modal | sem modal: a pergunta fica sozinha | nada disputa o envio |
| fato | nenhum: pergunta, sem dado do jogo | o fecho só pede resposta e envio |

## Autorrevisão 18/12
Pelos portões da `canal/qualidade-de-take.md` seção 6 (quadros-chave pelo `__seek`, sem render). Texto, falas e ordem das tomadas não mudaram.

**Gerais (todas as tomadas):**
| portão / regra | resultado |
|---|---|
| 5 modais | **corrigido:** o cabeçalho do `Q.bloco` entrava no começo da tomada e ficava vazio até a 1ª palavra (T0 inteira no plano do alto); agora entra 6 quadros antes do 1º elemento (helper `b` do `ep59.cfg.js`). |
| 7 `inspect.mjs` | **corrigido no medidor (bug geral):** (1) as peças do `Q.bloco` (`#mk…`) não contavam como novidade → "NADA NOVO NA TELA" falso em todo vídeo com o kit; (2) o `OFF` da medida de luz era 1,3 fixo (a abertura é de 2 s) → a luz era medida 0,7 s antes, às vezes na cena anterior. Antes 45 avisos → depois 26, listados abaixo (25 da abertura comum e do mapa travado; 1 de ritmo no fecho, de propósito). |
| sons (checklist) | **corrigido:** balido da ovelha caía na galinha (T3, 1,2 s) → 2,4 s, com a ovelha no quadro. Som de corda já trocado por passos (T10); sem som de porco. Cada som restante cai na ação visível. |
| 1 luz | uma luz só (`luzDoDia` + `umaLuz`); o dia anda 9 h → 18 h com sol, cor e sombra juntos; lampião aceso no fecho. |
| 6 identidade | cabeçalho com `luz:`, `acao:`, `destaque:`, `variacoes:`; as 4 variações em cena (holandesa, bezerro, porca preta, leitão). |

| tomada | portões 1–4 e 8 (R1–R12) |
|---|---|
| T0 | ok; modal não fica mais vazia no plano do alto (geral). |
| T1 | ok (carne apoiada na mesa 3D). |
| T2 | ok (anda ao longo da cerca, passos no tempo). |
| T3 | **corrigido:** na galinha, a galinha branca do mapa ficava atrás da modal (R10) → câmera um pouco mais aberta e mais alta só no 1º corte. Balido no quadro da ovelha. |
| T4 | ok. |
| T5 | ok (carinho na Simmental, som no toque). |
| T6 | ok (sem ação: o bezerro é o assunto). |
| T7 | **corrigido:** no plano do alto ele ficava fora do quadro (inspect) → o trecho da cerca passa para o lado do chiqueiro (x 10,5 → 16,5). |
| T8 | **corrigido:** carinho no ar (porca a 1,45 m) → porca ao alcance da mão, de 3/4; leitões andavam no lugar (R3 "andar sem deslizar") e atrás da modal (R10) → parados ao lado da porca, acima da modal. |
| T9 | **corrigido (fraco conhecido):** leitões em fila na frente da porca, longe, no canto → colados na barriga, perpendiculares a ela; ele agacha ao lado; a câmera começa neles. |
| T10 | **corrigido (fraco conhecido):** a vaca andava atrás dele e o cobria → os dois inteiros, de lado (ver 2ª passada), pela porteira; a porteira sumia → aberta com o desenho aberto do jogo, já no 1º quadro (corte com motivo, lugar novo). |
| T11 | **corrigido:** no fim da subida ele saía do quadro pela direita (embaixo dos botões do app) → a câmera sobe mirando entre ele e o cercado. |

**Avisos do `inspect.mjs` que ficam (com prova):**
- Abertura "Noite na mata" (0–2 s, take comum a todo vídeo; os mesmos avisos no EP58 e EP60): 4 `DIREÇÃO DO SPRITE` (cena 900,5), 7 objetos do acampamento (0,3 s) e `PERSONAGEM FORA DO QUADRO` (1,7 s). Não é deste episódio.
- Mapa da fazenda do Sandbox (lugar travado, "a revisar" com o Jose), só no 1º quadro do alto da T0, dentro da casa e do celeiro: 2 `DIREÇÃO DO SPRITE` (estante e armário no meio do cômodo) e 11 avisos de objeto (pão/ovo/caneca 10 cm acima da mesa, caixa de ovos 3 cm dentro do balcão; fardos empilhados sobre os fardos desenhados `vegetation_farm_01_*`, que o medidor não conta como superfície; martelo/serra/lampião na bancada `location_business_machinery_01_16`, sprite sem altura de tampo). Nenhum aparece no quadro (sub-pixel, a 26 m). Proposta: o Jose corrigir as alturas no `fazenda.cena.json`.
- `NADA NOVO NA TELA` no fecho (T11): de propósito, a decupagem pede a pergunta sozinha, sem modal.

**2ª passada (18/12, pedido do coordenador; portão 1 ainda reprovava o personagem escuro):**
| tomada | o que mudou |
|---|---|
| todas | horas do dia puxadas para o personagem ser o ponto claro, sem voltar no tempo: 10 h → 16 h 40 (antes 9 h → 18 h, com a T2 voltando de 11 h para 9 h 10). Uma luz só (R2): só a hora do `luzDoDia`; o projeto não tem luz de preenchimento. |
| T0 | gira de frente para a câmera antes do "não sei" (reação ao público, seção 3). |
| T1 | do outro lado da mesa, de frente para a câmera; câmera mirando nele (a cabeça não fica sob o título). |
| T10 | câmera de lado (3/4), sol de lado, sem contraluz; ele na frente e a vaca atrás no mesmo trilho, os dois inteiros. |

Brilho do personagem (fórmula do inspect): 45 ou mais em todas as tomadas (era 30–43). `inspect.mjs`: **26 avisos**, nenhum de personagem escuro. Ficam só 12 da abertura comum, 13 do mapa travado e 1 de "nada novo" no fecho (de propósito).

**3ª passada (18/12, pedido do Bruno: cenário e ângulo, para quem não joga entender):** quadro do meio de cada tomada contra (a) o citado no centro, sem nada tapando; (b) cenário da atividade; (c) ação de lado/3/4, mão e alvo visíveis; (d) dá para entender só olhando.
| tomada | ângulo/cenário |
|---|---|
| T0 | **corrigido:** o cachaço do mapa ficava cortado na borda direita, embaixo dos botões do app → nesta tomada ele fica no meio do chiqueiro lotado, atrás dos leitões (o "lotado" lê melhor); no alto do começo, o vazio preto além da borda do mapa → grama do jogo em volta (só no vídeo, o mapa travado não muda). Vaca, ele e cerca no centro, 3/4. |
| T1 | ok: ele de frente, mãos na carne sobre a mesa (tampo medido pela caixa 3D), modal embaixo da mesa. |
| T2 | **corrigido:** o mesmo cachaço cortado na borda → no meio do chiqueiro. Ele andando ao longo da cerca, vaca do outro lado, 3/4. |
| T3 | **corrigido:** na ovelha, o cordeiro do mapa ficava na faixa da modal (y 1285–1545) → câmera mais perto da ovelha (altura 3,6 → 3,0), só nesse trecho. Galinha e ovelha no centro. |
| T4 | **corrigido:** cachaço cortado (como T0). Vaca no chiqueiro apertado, ele na cerca. |
| T5 | ok: vaca adulta inteira ao lado dele, de lado, cercado grande atrás. |
| T6 | ok: bezerro no cocho, de lado, cerca na frente sem tapar a cabeça. |
| T7 | ok: plano do alto mostra os cercados (lugar reconhecível; grama em volta, sem o preto da borda), depois ele andando no cercado grande. |
| T8 | ok: ele agachado no cocho, mão e porca visíveis, leitões em volta, 3/4. |
| T9 | ok: porca sentada com os leitões, ele agachado ao lado com o balde, 3/4. |
| T10 | ok: de lado, ele e a vaca inteiros passando a porteira aberta. |
| T11 | ok: de frente, cercado e lampião, sobe mostrando o lugar. |

Regras do EP58 (PR #352) conferidas: carne dentro do tampo medido (T1, `Box3`); sem livros; bicho pequeno fora da faixa das modais (galinha e pintinhos da T3, leitões da T8/T9, fora de y 1285–1545 e dos botões); abertura fixa fora da conta → avisos do episódio: **14** (13 do mapa travado no 1º quadro da T0 + 1 de ritmo no fecho, de propósito); nenhuma modal cobre o personagem (pés acima de y 1285 em todos os quadros do meio).

### O que ficou fraco

> **Para a revisão** (Bruno, 18/12): aplicar as 2 regras novas do EP59 em `canal/qualidade-de-take.md` — bicho de fundo do mapa dentro do quadro (seção 3) e plano do alto sem o vazio além do mapa (R11). Pendente: T7, faixa de grama mais larga só nessa tomada. Não aplicado nesta prévia.

- **T10:** o personagem fica no limite do medidor (45–48); a vaca segue mais clara que ele.
- **T9:** os leitões leem como mamando de 3/4, mas o clipe `piglet_feed` os deixa em pé; mamar deitado não existe no catálogo.
- **T8:** a porca fica com a cabeça junto da bota dele no começo (antes do carinho).
- T11: o lampião está aceso às 16 h 20, ainda de dia (fonte declarada no roteiro); quase não aparece.

## Voz (ElevenLabs)

[sério] Cercado pequeno faz a sua vaca crescer oito vezes mais devagar. E vaca menor rende menos carne.

[calmo] O jogo conta o cercado em quadrados. E cada bicho tem um mínimo. Galinha, perua, ovelha e porca: quarenta. Abaixo disso, cresce menos.

[confiante] Vaca adulta vai de trezentos e sessenta a novecentos e cinquenta quilos. E o bezerro leva cento e oitenta dias pra virar vaca. A vaca pede oitenta quadrados. O dobro do resto.

[animado] Pressa de carne? A porca dá de cinco a dez leitões por cria. Leite de porca? Não. Ordenhar, só vaca e ovelha.

[firme] Vaca, oitenta. O resto, quarenta. Mede antes de soltar. Quantos quadrados tem o seu cercado? Manda pra quem cria vaca no aperto.

## Cuidados
- **"Cresce menos", nunca "encolhe", "trava" ou um número de perda:** a fala segue a ficha (`anim-*-vida`). O "oito vezes mais devagar" do código ainda não está em `info-validada/` (ver "Precisa validar").
- **Nunca prometer quantidade de carne** (`abate.md`: depende de tamanho e carne do animal). A T4 diz só que o tamanho multiplica.
- **Laço:** nenhum "80" na tela antes da T7. A grade da T3 aparece sem número e o selo fica "? QUADRADOS".
- **Nomes no feminino de propósito:** os fatos de 40 e da cria são da Galinha, da Perua, da Ovelha e da Porca (definições do jogo). Não trocar por "peru" e "porco".
- **"Uma semana"** = os 7 dias do `anim-porco-cria`; **"meio ano"** = os 180 dias do `anim-vaca-idade-peso`. Não arredondar mais que isso.
- A vaca no chiqueiro (T0, T3, T6) é o erro do vídeo; na T12 ela sai, e o mapa termina como era.
- R10: vaca, bezerro e porca sempre de lado e inteiros; leitões não podem sumir atrás do cocho.
- Fecho sem "comida, água e calma" nem cocho: já são do EP16/EP29.
- T4: sem animal pendurado nem esquartejar (o vídeo não é de abate); só a carne na mesa.

## Precisa validar (não entra no roteiro até ir para `info-validada/`)
- **Cercado abaixo do mínimo: o bicho cresce em tamanho e peso 8 vezes mais devagar.** Achado no jar B42.22 (Steam 26486631): `AnimalData.hourGrow` liga `IsoAnimal.smallEnclosure` quando `DesignationZoneAnimal.getFullZoneSize() < AnimalDefinitions.minEnclosureSize`; `AnimalData.growUp` divide o ganho diário de tamanho e de peso por `8.0` quando `smallEnclosure` é verdadeiro (ganho = (máx − mín) / idade de crescer × vida do animal). É o melhor gancho possível ("oito vezes mais devagar"); se o Jose validar, o gancho e a T3 ganham o número.
- **O tamanho que cai é o mesmo do abate:** `IsoAnimal.getAnimalSize()` lê `AnimalData.getSize()`, o valor que o `growUp` desacelera; o `ButcheringUtil` usa `getAnimalSize` (`aba-tamanho`). Ligação conferida no jar; a T4 hoje só junta os dois fatos validados.
- **O jogo mede a área marcada dos animais, não a cerca:** `getFullZoneSize` soma largura × altura de todas as zonas de animais ligadas. Se validar, cabe "a área marcada, somando as ligadas". O nome PT-BR da zona não está em `nomes-ptbr.md`: não citar menu.
- **Sem zona marcada não há penalidade** (`getDZone() == null` pula a conta). Não falar até validar.
- **Medidas do mapa:** no `fazenda.py`, o chiqueiro (x 22..32, z 36..42) dá ~77 quadrados e o cercado das vacas ~180. Conferir no `fazenda.cena.json` antes de a grade da T7 mostrar 80 × 40; nenhum número do mapa entra na fala.

## Precisa do ok do Jose
- `cenario.fazenda`* e `cenario.patioAbate`* estão "a revisar" no catálogo; o vídeo só muda a posição dos bichos (vaca e bezerro no chiqueiro), sem peça nova.
- **Grade de quadrados no chão** (T1, T3, T7): não existe no catálogo. Procurar no jogo como ele pinta a zona de animais (R12); sem isso, a contagem vira só modal.
- **Som de porco:** nenhum `som.*pig*` no catálogo (T8); procurar no jogo.
- Sons `*` (nenhum `som.*` aprovado hoje): `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`, `som.ambiente_e_clima_ambientoutsidewindyday_ogg`, `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`, `som.jogo_b42_animal_cow_vocal_idle_04_ogg`, `som.jogo_b42_player_pet_chicken_02_ogg`, `som.jogo_b42_animal_vocal_sheep_stressed_01_ogg`, `som.jogo_b42_player_pet_cow_03_ogg`, `som.jogo_b42_player_farming_milk_animal_start_01_ogg`, `som.jogo_b42_player_rope_animal_attach_01_ogg`.

## Dúvidas para o Bruno
- O bloco da porca (T8–T11) amplia o tema de "espaço" para "espaço e tempo da carne". Fica, ou corta T9–T10 e deixa só "5 a 10 leitões" + o úbere (~8 s a menos, ~57 s no total)?
- T4 no `cenario.patioAbate` (carne na mesa) ou na sede da fazenda? O pátio é do nicho, mas é o 2º lugar do vídeo.
- Validar o "8 vezes mais devagar" antes da voz final? Troca o gancho para: "Cercado pequeno faz a vaca crescer oito vezes mais devagar."

## Revisão 19/12 (Bruno)
- Um bicho por cercado (raças e idades diferentes, mais filhotes): vacas, touro e 3 bezerros (Holstein, Simmental, comum) no cercado grande, agora de **grade de ferro** do jogo (`cerca_ferro`); a vaca e o bezerro do gancho saem do chiqueiro para um **cercado pequeno de ferro** (16 quadrados) ligado ao grande por 2 porteiras de ferro (abertas na T10); perus num cercado de alambrado só deles (peru, perua e 3 peruzinhos); mais pintinhos no galinheiro, mais um cordeiro e 5 leitões no chiqueiro; a ovelha do celeiro saiu.
- 28 s: carinho colado no pescoço da vaca (do outro lado, de frente para a câmera); bezerro mamando com a cabeça no úbere, em diagonal no flanco.
- 36 s: bezerro virado para a mãe (mamando) no cercado pequeno.

## Revisão 19/12, 2ª rodada (Bruno)
- Cercados das vacas e o pequeno: cerca de arame farpado do jogo (entity `BarbedWireFence`: `fencing_01_20`/`fencing_01_21`, só os fios) com o mourão de madeira do jogo (`fencing_01_19`) em cada vértice.
- Fala 9 (porca): girada 180° (barriga para a câmera); os leitões mamam do lado da barriga, de frente para ela.

## Mega revisão 20/12 (Bruno): pronto para a dublagem
Texto e ordem das falas não mudaram: o prompt do ElevenLabs é o campo `roteiro` do `ep59.ep.json` (o mesmo de "Falas na escada didática").

| tomada | o que mudou |
|---|---|
| T0, T4, T7, T11 | gesto cabe na tomada (`cabe()`, R32): com a voz curta o "não sei", o "sim" e o aceno eram cortados no meio |
| T2 | o espinheiro do mapa (13, 39) sai só nesta tomada (cobria o corpo); a parada do andar sai por mistura (R30) |
| T3 | na "porca", a câmera na porca rosa (a rosa ficava embaixo da modal) |
| T6 | câmera mais alta: a vaca inteira com o bezerro (a cabeça saía do quadro) |
| T7 | plano do alto sem o vazio preto (grama em volta maior); parada por mistura, "sim" depois dela |
| T8 | põe o feno no cocho uma vez e termina em pé antes do carinho (antes: laço cortado agachado, 49 cm num quadro) |
| T9 | o "pegar baixo" com o balde termina em pé no "Não" (48 cm num quadro); câmera mira a porca inteira |
| T10 | rumo suave nas quinas da rota e parada por mistura (22 e 29 cm); 15 h 18 (personagem escuro: 39) |
| T11 | 15 h 24 → 15 h 48 (personagem 43); lampião segue aceso no chão |

Conferido: `saltos.mjs` sem saltos com os tempos atuais e com as tomadas 20% mais curtas; quadros-chave das 12 tomadas nas duas durações. Com a voz real: aplicar tempos (`ancoras.py --tempos` + `aplicar_tempos.py`) e medir de novo os sons de ação (passos T2/T10, carinho T5, ordenha T9; R18).

## Voz real 20/12 (Bruno)
ElevenLabs Jhony Tygas – Natural Mature, v4, estabilidade 50, similaridade 75 (`audio/n59_elevenlabs_original.mp3`, 58,8 s). As 12 falas cortadas e coladas com as pausas de cena (`n59_elevenlabs.mp3` = `n59.mp3`, 66,2 s); tempos por `ancoras.py --tempos` + `aplicar_tempos.py`: T = 0 · 3,01 · 6,92 · 16,2 · 20,43 · 24,59 · 32,06 · 36,42 · 42,41 · 47,47 · 53,76 · 61,68, fim 66,2.
A voz real saiu mais longa que a provisória (T2 9,3 s, T10 7,9 s). Conferido: `saltos.mjs` sem saltos; quadros da T2 e da T10 (ele para em pé, modal completa); sons de ação no mesmo ponto (ordenha presa ao "Não", carinho e passos do início da tomada; R18).
Revisão da prévia com a voz real (20/12): T2 parado, vira de frente e olha o chão em "quadrados"; T4 e T8 câmera com ele inteiro; T7–T11 15 min mais cedo (T10 escuro, 43 → ok). `saltos.mjs` sem saltos; inspeção com 4 avisos, todos conhecidos (2 sprites do mapa travado, vista do alto da T0, fecho).

Final pedido e aprovado pelo Bruno em 20/12 ("Ao final gere a versão final com capa e txt e suba para uma release"): status aprovado. Capa v5 no grupo PACIÊNCIA (centro): "CERCADO PEQUENO / 8× MAIS DEVAGAR", carinho na vaca Holstein do jogo com o bezerro; ícones Fita Métrica e Bezerro, chip VACA 80.

Correção 20/12 (Bruno): voz refeita com corte só em silêncio real (`ferramentas/voz_pausas.py`, R33; antes duas falas cortadas no meio), 65,1 s; T5 carinho na cabeça da vaca como na capa; vista do alto da T7 com chão enfeitado até a borda e câmera mais baixa; T9 câmera nos leitões em "o leite da porca".

## Portões e revisores 20/12 (Bruno: "acabe com os erros repetidos")
- O portão automático (`ferramentas/revisar.py 59`) achou no final v2: a cabeça encostando no título (T8 aos 45,7 s; T10 de 56 a 62 s) e, ao subir o quadro, o bezerro embaixo da modal (T10). Corrigido o enquadramento; a regressão confirmou que só a T8 e a T10 mudaram.
- 3 revisores independentes (`.claude/agents/revisor-*.md`), corrigido:
  - T8: carinho com a mão no dorso da porca (`s_petpig_small`, porca 16 cm mais perto) e sem a gestação na modal (não está na fala);
  - T9: ele mais perto da porca;
  - T10: o bezerro no trilho da mãe;
  - T11: sem o lampião no chão e a câmera sobe desde 45%;
  - sons sem causa tirados (carinho na galinha, ovelha estressada, ordenha na porca, grilos de dia → pássaros), mugido quando a vaca aparece, passos até ele parar (T2);
  - T3: o chip "40" entra só em "quarenta";
  - T2: a frase "O CERCADO É MEDIDO EM QUADRADOS" (sem "ladrilho").
- Fracos (ficam, à espera de mapa ou cena nova):
  - T10 de costas: a rota pela porteira sobe na tela;
  - bichos do mapa nas bordas e embaixo do título nas vistas abertas;
  - plantas do mapa atravessando os bichos;
  - T1 com uma pilha só de carne;
  - T0: a vista do alto mostra mais o chiqueiro que a vaca.
