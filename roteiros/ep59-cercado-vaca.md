---
ep: 59
tema: Cercado pequeno faz o bicho crescer menos (espaço e tempo da criação)
responsavel: bruno
status: rascunho
nicho: Animais e criação
build: B42.22
fatos: [anim-vaca-vida, anim-galinha-vida, anim-peru-vida, anim-ovelha-vida, anim-porco-vida, aba-tamanho, anim-vaca-idade-peso, anim-porco-cria, anim-vaca-cria, anim-ordenha]
luz: um dia de sol na fazenda, exterior (9 h → 17 h 40); sol, cor e sombra andam juntos; lampião só no fecho
acao: andar ao longo da cerca contando a área (animacao.s_walk), com a grade de quadrados acendendo a cada passo
destaque: nível A na T7 ("VACA: 80 QUADRADOS · RESTO: 40", vermelho no 80) e na T5 (balança 360 → 950 kg, âmbar)
variacoes: animal.cow-holstein, animal.calf-holstein, animal.pig-largeblack, animal.piglet
tomadas: v1 aguarda ok do Bruno
---

# EP59 — A vaca pede o dobro · ROTEIRO v1

Formato: `canal/processo/17-roteiro-profissional.md` e `canal/modelo-roteiro.md`. Nada foi montado nem renderizado: a tabela espera o seu ok.

**Gancho:** "Cercado pequeno faz a sua vaca crescer menos. E vaca menor rende menos carne."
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
| 48,7 | vaca: 280 dias e 70 até a próxima | contraste |
| **53,5** | **2ª virada: "Só não conta com leite de porca: o úbere é dos leitões."** | surpresa a 80% do vídeo, quando o espectador costuma sair |
| 59,1 | regra prática | fim seco |
| 63,6 | pergunta + envio | resposta curta ("quantos quadrados?") |
| ~67 | fim | |

**Duração estimada:** ~54 s de fala, 14 tomadas (T0–T13), nenhuma acima de 4,5 s; com abertura e pausas, ~64–67 s (faixa ótima 51–65 s; teto 75 s). Se passar de 65 s na voz final, a primeira a cair é a T10 (vaca 280 + 70) e a T9 absorve "a vaca leva duzentos e oitenta".

**Lugar:** `cenario.fazenda`* (Sandbox, `assets/sandbox/fazenda.cena.json`), só com o que o mapa já tem. Pontos usados: (1) **chiqueiro** (x 22..32, z 36..42, cerca ripada): o "cercado apertado"; (2) **cercado das vacas** (x 2..16, z 20..31, cerca de madeira, cochos e feno): o cercado folgado; (3) **galinheiro** (x 36..44, z 25..32) e **ovelhas** (x 22..32, z 24..32): os bichos de 40; (4) **celeiro** ao fundo nas aberturas. Nenhuma peça nova no mapa; só muda onde os bichos ficam (a vaca e o bezerro do gancho entram no chiqueiro).
**Elenco:** `PZ.SOBREVIVENTE` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila (`CLAUDE.md` 4.3).

## Decupagem
### T0 · gancho: vaca no chiqueiro
| campo | decisão | motivo |
|---|---|---|
| fala | Cercado pequeno faz a sua vaca crescer menos. E vaca menor rende menos carne. | perda concreta em 2 s; abre a pergunta "quanto espaço?" |
| lugar | `cenario.fazenda`*, ponto 1: chiqueiro, visto de fora da cerca ripada | o erro no primeiro quadro |
| luz | 9 h; sol a leste, baixo; branca-dourada; sombra longa da cerca no chão | manhã de trabalho, a cerca desenha linhas no chão |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal (vídeo de dicas) |
| mão | vazia: só observa | nada na mão que não seja usado |
| animação | `animacao.s_idle` → `animacao.s_emoteshrug` em "menos carne" | espanto contido diante do prejuízo |
| animais | `animal.cow-holstein` (`animacao.cow_idle`) e `animal.calf-holstein` (`animacao.calf_eat`) de lado, inteiros, espremidos entre `animal.pig` e `animal.piglet` (`animacao.pig_eat`) | o bicho grande no lugar pequeno |
| objetos | `objeto.cocho_comida` e `objeto.cocho_agua` do chiqueiro; `objeto.dung_pig` no chão | o chiqueiro como o mapa já tem |
| chão | terra pisoteada e terra escura; capim só na beira da cerca | piquete do jogo (R7) |
| câmera | alto, a fazenda inteira com o celeiro ao fundo (1,5 s) → desce e fecha no chiqueiro lotado | R11: lugar antes do assunto |
| transição | corte (da abertura) | lugar novo |
| duração | 3,8 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* + `som.jogo_b42_animal_cow_vocal_idle_04_ogg`* em "vaca" | dia no campo; a vaca no quadro |
| modal | B · `cel` "CERCADO PEQUENO → CRESCE MENOS", com ícone do jogo da carne (`Item_Steak`), em "menos carne"; selo "? QUADRADOS" fica até a T7 | a perda na tela, a resposta guardada |
| fato | anim-vaca-vida, aba-tamanho | menor que o mínimo cresce menos; tamanho multiplica a carne |

### T1 · o jogo conta em quadrados
| campo | decisão | motivo |
|---|---|---|
| fala | O jogo conta o cercado em quadrados. E cada bicho tem um mínimo. | base: o termo explicado na 1ª vez |
| lugar | ponto 1, ao longo da cerca ripada do chiqueiro | onde se mede |
| luz | 9 h 10; mesma da T0 | continuidade |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia: está contando | nada na mão que não seja usado |
| animação | `animacao.s_walk` ao longo da cerca (**ação-assinatura**) | quem mede anda a área |
| animais | os mesmos do chiqueiro, `animacao.pig_idle`, `animacao.cow_idle` | continuidade |
| objetos | `perguntar: grade dos quadrados da área de animais (o jogo pinta a zona ao marcar; sem item no catálogo)` acendendo um quadrado por passo | contar quadrados aparece no chão, como no jogo |
| chão | terra pisoteada; capim na beira | R7 |
| câmera | de cima (planta), acompanha o personagem pela cerca | área se lê de cima (17 §2a) |
| transição | mistura contínua | mesmo lugar, mesma hora |
| duração | 3,5 s | estimada |
| som | passos na terra + ambiente | causa e efeito |
| modal | C · `frase` "1 QUADRADO = 1 LADRILHO", em "quadrados" | o termo na tela |
| fato | anim-vaca-vida | o mínimo é contado em quadrados |

### T2 · os bichos de 40
| campo | decisão | motivo |
|---|---|---|
| fala | Galinha, perua, ovelha e porca: quarenta quadrados. | 1º número |
| lugar | ponto 3: galinheiro → ovelhas → volta ao chiqueiro (um bicho por palavra) | cada bicho no cercado dele |
| luz | 9 h 30; sol subindo; branca | o dia anda |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia | só observa |
| animação | sem ação: o personagem sai do quadro, os bichos são o assunto | nada disputa os quatro bichos |
| animais | `animal.hen` (`animacao.hen_eat`), `animal.turkey-perua` (`animacao.turkey_eat`), `animal.sheep-friesian` (`animacao.sheep_eat`), `animal.pig-largeblack` (`animacao.pig_eat`); todos de lado, inteiros | um bicho por palavra, legível (R10) |
| objetos | `objeto.egg` no galinheiro, `objeto.haytuft` nas ovelhas | o que o mapa já tem |
| chão | terra pisoteada; capim na beira | R7 |
| câmera | 4 cortes rápidos de plano médio (0,8 s cada), um por bicho | troca visual dentro de 3 s |
| transição | corte a cada palavra | ritmo da lista |
| duração | 3,2 s | estimada |
| som | `som.jogo_b42_player_pet_chicken_02_ogg`* (cacarejo) e `som.jogo_b42_animal_vocal_sheep_stressed_01_ogg`* baixo | um som por bicho |
| modal | B · `Q.bloco` 4 ícones (galinha, perua, ovelha, porca) → "40 QUADRADOS", em "quarenta" | o número na tela na palavra |
| fato | anim-galinha-vida, anim-peru-vida, anim-ovelha-vida, anim-porco-vida | 40 para os quatro |

### T3 · abaixo disso (laço aberto)
| campo | decisão | motivo |
|---|---|---|
| fala | Abaixo disso, ele cresce menos. A vaca pede outro número. Já chego nela. | consequência + laço até a T7 |
| lugar | ponto 1: chiqueiro, a vaca do gancho no meio dos porcos | volta ao erro |
| luz | 10 h; branca; sombra média | dia andando |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia | aponta com o corpo |
| animação | `animacao.s_lookdown` para a vaca → `animacao.s_emoteundecided` em "outro número" | a dúvida que o espectador vai carregar |
| animais | `animal.cow-holstein` de lado, `animacao.cow_idle2`; porcos em volta | o assunto do laço |
| objetos | grade da T1 (perguntar) acesa no chiqueiro, sem número | o tamanho à vista, a resposta não |
| chão | terra pisoteada | R7 |
| câmera | plano médio na vaca → abre um pouco para a cerca inteira em "outro número" | mostra o limite |
| transição | corte | volta ao chiqueiro |
| duração | 3,8 s | estimada |
| som | `som.jogo_b42_animal_cow_vocal_idle_04_ogg`* | a vaca "responde" |
| modal | B · `barra` "CRESCIMENTO" caindo, sem escala, em "cresce menos"; o selo "VACA: ? QUADRADOS" pisca em "outro número" | estado na tela; número guardado |
| fato | anim-vaca-vida, anim-porco-vida | abaixo do mínimo cresce menos |

### T4 · tamanho é carne
| campo | decisão | motivo |
|---|---|---|
| fala | No abate, o tamanho multiplica a carne: mais pedaços, e cada um mata mais fome. | por que a perda dói |
| lugar | `cenario.patioAbate`* ao lado do celeiro, sem estrado: mesa 1 da linha de trabalho | o destino do bicho, sem mostrar abate |
| luz | 11 h; sol alto; branca; sombra curta | meio do dia |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia: separa os pedaços na mesa | nada na mão que não seja usado |
| animação | `animacao.s_lootmid` (pega na mesa) | gesto de separar carne |
| animais | nenhum vivo: o assunto é a carne | nada tira o olho da pilha |
| objetos | `jogo:Steak` em duas pilhas sobre `jogo:furniture_tables_high_01_8` (mesa do pátio): pilha pequena × pilha grande | a diferença em carne |
| chão | terra batida, sem capim | área de trabalho do pátio |
| câmera | fechado na mesa, as duas pilhas no mesmo quadro | o exemplo de perto (R11) |
| transição | corte (muda o ponto) | outro lugar da fazenda |
| duração | 4,2 s | estimada |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* + toque da carne na mesa | carne crua, sem som de comer |
| modal | B · `Q.bloco` "TAMANHO × CARNE": ícone `Item_Steak` ×pedaços e barra de fome subindo, em "multiplica" | dois efeitos, um ícone |
| fato | aba-tamanho | tamanho multiplica pedaços e fome de cada pedaço |

### T5 · 360 a 950 kg
| campo | decisão | motivo |
|---|---|---|
| fala | E vaca adulta vai de trezentos e sessenta a novecentos e cinquenta quilos. | o tamanho que está em jogo |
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
| fala | O bezerro leva cento e oitenta dias pra virar vaca. Meio ano crescendo no lugar errado. | o tempo que a perda dura |
| lugar | ponto 2 → ponto 1: bezerro no cercado das vacas, corte para o bezerro do chiqueiro | os dois lugares lado a lado |
| luz | 14 h → 17 h por corte; sol desce a oeste; branca → laranja; sombra cresce | passagem de tempo move sol, cor e sombra (R3) |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia | observa |
| animação | sem ação: o bezerro é o assunto | nada disputa o bezerro |
| animais | `animal.calf-holstein` (`animacao.calf_walk`) no cercado das vacas; no chiqueiro, o bezerro do gancho (`animacao.calf_idle`) entre porcos | o mesmo bicho em dois lugares |
| objetos | cochos dos dois cercados | o que o mapa já tem |
| chão | terra pisoteada | R7 |
| câmera | de cima, plano aberto dos dois cercados → fecha no bezerro do chiqueiro em "lugar errado" | aberto na passagem de tempo (R11) |
| transição | corte (passa o tempo) | muda a hora |
| duração | 4,4 s | estimada |
| som | ambiente de pássaros caindo; `som.ambiente_e_clima_ambientoutsidewindyday_ogg`* | a tarde chega |
| modal | B · `barra` "BEZERRO → VACA: 180 DIAS" correndo, em "cento e oitenta" | o número na palavra |
| fato | anim-vaca-idade-peso | bezerro vira vaca com 180 dias |

### T7 · virada: 80 quadrados
| campo | decisão | motivo |
|---|---|---|
| fala | A vaca pede oitenta quadrados. O dobro de todo o resto. | fecha o laço da T3; frase da capa |
| lugar | ponto 2: cercado das vacas inteiro, com o chiqueiro ao lado no mesmo quadro | os dois tamanhos juntos |
| luz | 17 h; sol baixo a oeste; laranja; sombra longa da cerca | a hora mais bonita para o número principal |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia | aponta |
| animação | `animacao.s_walk` ao longo da cerca de madeira (a ação-assinatura volta) → `animacao.s_emoteyes` em "dobro" | conta a área e confirma de frente |
| animais | vacas e touro do cercado (`animacao.cow_eat`), de lado | a área cheia de vaca, sem aperto |
| objetos | grade (perguntar) acendendo até 80 no cercado das vacas; no chiqueiro ao lado, a grade de 40 | 80 × 40 lado a lado |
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
| fala | Agora, se a pressa é carne: a porca dá de cinco a dez leitões por cria. | 3º bloco: quem paga o espaço mais rápido |
| lugar | ponto 1: chiqueiro, agora só com os porcos (a vaca saiu) | o chiqueiro no uso certo |
| luz | 17 h 10; laranja; sombra longa | continuidade |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | `objeto.haytuft` | alimenta: gesto com sentido |
| animação | `animacao.s_lootlow` (põe o feno no cocho) → `animacao.s_petpig` | cuidar da porca |
| animais | `animal.pig` (porca) de lado (`animacao.pig_pet`); `animal.piglet` e `animal.piglet-largeblack` em volta (`animacao.piglet_walk`) | a cria em volta da mãe |
| objetos | `objeto.cocho_comida`, `objeto.dung_pig` | o que o mapa já tem |
| chão | terra escura de chiqueiro | R7 |
| câmera | plano médio baixo, à altura dos leitões | o exemplo de perto |
| transição | passagem: do cercado das vacas ao chiqueiro | deslocamento com motivo |
| duração | 4,0 s | estimada |
| som | passos + ambiente; `perguntar: som de porco do jogo (nenhum som.*pig* no catálogo)` | som no quadro da ação |
| modal | B · `cel` "PORCA: 5 A 10 LEITÕES", em "cinco a dez" | o número na palavra |
| fato | anim-porco-cria | 5 a 10 filhotes por cria |

### T9 · 120 dias e uma semana
| campo | decisão | motivo |
|---|---|---|
| fala | Gestação de cento e vinte dias. Uma semana depois, já pode emprenhar de novo. | número novo do mesmo bloco |
| lugar | ponto 1: canto do chiqueiro, abrigo do mapa (`abrigo_animal`) | onde a porca fica com a cria |
| luz | 17 h 20; laranja | continuidade |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia | observa |
| animação | sem ação: a porca é o assunto | nada disputa a porca |
| animais | `animal.pig` deitando (`animacao.pig_sitin` → `animacao.pig_sit`); leitões em volta | descanso da cria |
| objetos | abrigo do chiqueiro do mapa | o que o mapa já tem |
| chão | terra escura | R7 |
| câmera | fechado na porca → abre em "uma semana" | dois números, dois planos |
| transição | mistura contínua | mesmo lugar |
| duração | 4,0 s | estimada |
| som | ambiente de fim de tarde | continuidade |
| modal | B · `barra` "GESTAÇÃO 120 DIAS" → "+7 DIAS", em "cento e vinte" e "semana" | os dois prazos |
| fato | anim-porco-cria | gestação 120; nova cria 7 dias depois |

### T10 · a vaca demora
| campo | decisão | motivo |
|---|---|---|
| fala | A vaca: duzentos e oitenta dias. E só emprenha de novo setenta dias depois. | contraste com a porca |
| lugar | ponto 2: cercado das vacas, vaca com bezerro | volta à vaca |
| luz | 17 h 30; laranja forte; sombra longa | continuidade |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia | observa apoiado na cerca |
| animação | `animacao.s_idle` → `animacao.s_emoteno` em "setenta" | é demorado |
| animais | `animal.cow-holstein` de lado com `animal.calf-holstein` (`animacao.calf_walk`) | vaca e cria juntas |
| objetos | cochos e feno do cercado | o que o mapa já tem |
| chão | terra pisoteada | R7 |
| câmera | plano médio da vaca com o bezerro; o personagem na cerca à frente | ponto de vista novo |
| transição | corte (muda o cercado) | lugar ao lado |
| duração | 4,0 s | estimada |
| som | `som.jogo_b42_animal_cow_vocal_idle_04_ogg`* | a vaca no quadro |
| modal | B · duas `barra` lado a lado: "PORCA 120 + 7" × "VACA 280 + 70", em "duzentos e oitenta" | a comparação inteira numa tela |
| fato | anim-vaca-cria | gestação 280; nova cria 70 dias depois |

### T11 · 2ª virada: úbere de porca
| campo | decisão | motivo |
|---|---|---|
| fala | Só não conta com leite de porca: o úbere é dos leitões. Ordenhar, só vaca e ovelha. | surpresa a 80% do vídeo |
| lugar | ponto 1: chiqueiro, ao lado da porca deitada | a porca da T9 |
| luz | 17 h 35; laranja; sombra longa | continuidade |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | `objeto.bucketwood_hand` (balde vazio) | quem vem ordenhar traz o balde |
| animação | `animacao.s_squat_in` → `animacao.s_squatloop` junto da porca → `animacao.s_emoteno` de frente em "dos leitões" | tenta e desiste, sem gesto à toa |
| animais | `animal.pig` deitada (`animacao.pig_sit`); `animal.piglet` mamando (`animacao.piglet_feed`) | o leite é dos filhotes, mostrado |
| objetos | balde vazio no chão depois do "não" (`objeto.bucketwood`) | ficou sem leite |
| chão | terra escura | R7 |
| câmera | fechado nos leitões mamando → abre no personagem dizendo não | causa antes do efeito |
| transição | mistura contínua | mesmo canto |
| duração | 4,5 s | estimada |
| som | `som.jogo_b42_player_farming_milk_animal_start_01_ogg`* cortado no "não" | a ordenha que não acontece |
| modal | B · `Q.bloco` "ORDENHAR: VACA ✓ OVELHA ✓ · PORCA ✗", em "Ordenhar" | a regra numa tela |
| fato | anim-ordenha | só vaca e ovelha; porca tem úbere, leite dos filhotes |

### T12 · regra prática
| campo | decisão | motivo |
|---|---|---|
| fala | Vaca, oitenta quadrados. O resto, quarenta. Mede antes de soltar o bicho. | imperativo para guardar |
| lugar | ponto 2: porteira de ferro do cercado das vacas | entrada da área certa |
| luz | 17 h 40; sol quase no horizonte; dourada | fim do dia |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia | conduz a vaca |
| animação | `animacao.s_walk` (a assinatura, pela última vez) levando a vaca do chiqueiro para o cercado das vacas | o erro do gancho corrigido |
| animais | `animal.cow-holstein` andando atrás (`animacao.cow_walk`), de lado | o bicho chega ao lugar certo |
| objetos | porteira do mapa aberta só nessa tomada; cochos e feno | o que o mapa já tem |
| chão | terra pisoteada; capim na beira | R7 |
| câmera | atrás do personagem, olhando o cercado folgado | ponto de vista novo |
| transição | passagem: do chiqueiro à porteira | deslocamento |
| duração | 3,8 s | estimada |
| som | `som.jogo_b42_player_rope_animal_attach_01_ogg`* no início | conduzir o bicho |
| modal | C · `frase` "VACA 80 · RESTO 40", em "Vaca" | resumo |
| fato | anim-vaca-vida, anim-galinha-vida, anim-peru-vida, anim-ovelha-vida, anim-porco-vida | a regra |

### T13 · fecho
| campo | decisão | motivo |
|---|---|---|
| fala | Quantos quadrados tem o seu cercado? Manda pra quem cria vaca no aperto. | pergunta de resposta curta (um número) e envio |
| lugar | fazenda inteira | despedida do lugar |
| luz | 18 h 10; céu laranja e azul; `objeto.lantern_hurricane` aceso na porteira | entardecer com a fonte declarada |
| roupa | `PZ.SOBREVIVENTE`, sem mochila | regra do canal |
| mão | vazia: acena | despedida |
| animação | `animacao.s_emotewavehi` de frente | pede resposta |
| animais | vacas no cercado folgado (`animacao.cow_sitin` → `animacao.cow_sit`); porcos no chiqueiro | todos no lugar certo |
| objetos | cercados, chiqueiro, galinheiro e celeiro no mesmo plano | os pontos juntos |
| chão | terra e capim | R7 |
| câmera | sobe do personagem até o alto da fazenda | R11: final abrindo |
| transição | mistura contínua | mesma hora |
| duração | 3,6 s | estimada |
| som | `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`* entrando | anoitece |
| modal | sem modal: a pergunta fica sozinha | nada disputa o envio |
| fato | nenhum: pergunta, sem dado do jogo | o fecho só pede resposta e envio |

## Voz (ElevenLabs)

[sério] Cercado pequeno faz a sua vaca crescer menos. E vaca menor rende menos carne.

[calmo] O jogo conta o cercado em quadrados. E cada bicho tem um mínimo. Galinha, perua, ovelha e porca: quarenta quadrados. Abaixo disso, ele cresce menos. A vaca pede outro número. Já chego nela.

[confiante] No abate, o tamanho multiplica a carne: mais pedaços, e cada um mata mais fome. E vaca adulta vai de trezentos e sessenta a novecentos e cinquenta quilos. O bezerro leva cento e oitenta dias pra virar vaca. Meio ano crescendo no lugar errado. A vaca pede oitenta quadrados. O dobro de todo o resto.

[animado] Agora, se a pressa é carne: a porca dá de cinco a dez leitões por cria. Gestação de cento e vinte dias. Uma semana depois, já pode emprenhar de novo. A vaca: duzentos e oitenta dias. E só emprenha de novo setenta dias depois. Só não conta com leite de porca: o úbere é dos leitões. Ordenhar, só vaca e ovelha.

[firme] Vaca, oitenta quadrados. O resto, quarenta. Mede antes de soltar o bicho. Quantos quadrados tem o seu cercado? Manda pra quem cria vaca no aperto.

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
