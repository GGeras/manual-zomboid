---
ep: 60
tema: Pesca: a XP do peixe (tamanho, margem e bônus inicial)
responsavel: bruno
status: rascunho
nicho: Pesca
build: B42.22
fatos: [xp-pesca, pesca-nivel-peso, pesca-margem, xp-bonus-inicial, xp-life-and-living, xp-midia]
luz: fim de tarde → noite no lago (17 h → 20 h 30), exterior; sol baixo a oeste e depois o lampião no píer; uma luz só, sol, cor e sombra andam juntos
acao: pescar e tirar o peixe da água (`animacao.s_fishingcast` → `animacao.s_fishingstrike` → `animacao.s_fishpickup`)
destaque: nível A em T0 (+60 XP riscado → +15, vermelho) e T6 (bônus de Pesca: SEM ×¼, vermelho); nível A secundário em T8 (dezenas de peixes)
variacoes: objeto.bluegill_hand_little, objeto.largemouthbass_hand_medium, objeto.fishingtrash, objeto.fishingrod_modernbend
tomadas: aprovadas 18/12 (Bruno)
---

# EP60 — O peixe que valia 60 e deu 15 · ROTEIRO v1

Formato: `canal/processo/17-roteiro-profissional.md` e `canal/modelo-roteiro.md`. Nada foi montado nem renderizado: a tabela espera o seu ok.

**Gancho:** "Esse peixe valia sessenta de XP em Pesca. Seu personagem ganhou quinze."
**Virada (capa):** 60 XP VIROU 15 (selo: SEM BÔNUS DE PESCA) — decisão do Bruno 18/12
**Regra prática:** pesque longe da beira e, no personagem novo, ponha bônus em Pesca.

## Por que este tema/ângulo
- **Pesca é pilar** (sistemas de produção da B42). O que funcionou foi **contradição sobre iniciante**: IG "Peixe grande não morde a isca de um iniciante" (EP30) 7,8 mil views, 63 seguidores, 121 compartilhamentos; YT "Pesca para iniciantes" 5 mil, 74% ficaram.
- O de clima não funcionou: "Chuva + anzol = o peixe morde sempre" (EP49, 15/12) 2,4 mil IG, 2,2 mil YT, 61,8% ficaram, 83 s. Aqui: sem clima, sem chuva, ~59 s.
- **Ângulo novo:** ninguém no canal falou de **XP de Pesca**. O fato `xp-pesca` (2 de XP por centímetro) nunca foi usado; `xp-bonus-inicial` (sem bônus ×0,25) também não. A perda é concreta e conferível pelo jogador na hora: o peixe de 30 cm que devia dar 60 dá 15. É a frase que a pessoa manda para o amigo ("por isso a sua Pesca não sobe").
- **Pesca já saiu em 19/11 (EP12), 02/12 (EP30) e 15/12 (EP49).** O que eles disseram e fica fora daqui: sem isca só lixo; fuja do vermelho (tensão); madrugada e fim da tarde; sem barulho; 80% de chance base; anzol ×1,2; chuva ×1,2; neblina e vento; boia perto ×3 e margem ×2 na espera; minhoca como isca (também EP56). Do EP30 só volta **um** dado (nível 0 = até 1,4 kg), como ponte para "peixe leve = pouca XP", não como assunto. Do EP49 só volta a **metade da margem** (peixe médio/grande vira pequeno), agora com a consequência nova: menos XP. A espera ×2 da margem não é citada.

## Curva de retenção
Segundos do vídeo (abertura "Noite na mata" 0–2 s). Total estimado ~59 s de fala e cena; com as pausas, ~62–64 s.

| s | o que prende |
|---|---|
| 2,0 | **gancho com número** ("valia sessenta", modal +60 XP) |
| 4,5 | **laço 1 aberto**: "ganhou quinze" (60 riscado → 15 ?) — só fecha na T7 |
| 6,0 | regra base: 2 de XP por centímetro (dado novo) |
| 9,5 | lixo = 1 de XP (dado novo, ação de puxar lixo) |
| 12,0 | nível 0: só até 1,4 kg (dado novo) |
| 16,5 | peixe curto = pouca XP (consequência) |
| 20,0 | margem: metade dos médios e grandes vira pequeno (dado novo, troca de lugar: praia) |
| 24,5 | **re-gancho**: "mas o que corta os sessenta para quinze é outra coisa" |
| 27,5 | **virada / laço 1 fecha** (~47% do vídeo, fecha depois de 25 s aberto): sem bônus de Pesca, toda XP vale ¼ |
| 32,5 | nível 3 = 525 de XP (dado novo) |
| 35,5 | **perda concreta** (~60% do vídeo): sem bônus, dezenas de peixes de 30 cm |
| 39,0 | com bônus, os 60 inteiros: 4 vezes mais |
| 41,5 | **laço 2 aberto**: "tem um atalho sem vara" |
| 43,5 | TV: Life and Living, 17 falas de Pesca (troca de lugar: cabana) |
| 47,5 | **laço 2 fecha**: valem mais que um monte de peixes desses |
| 51,0 | regra prática (imperativo) |
| 55,0 | pergunta + envio; fim seco ~59 s |

**Lugares:** `cenario.lago`* (o lago do Sandbox: praia, píer de pesca, cabana de toras, acampamento), com 4 pontos: (1) **ponta do píer** (longe da beira); (2) **praia** (beira, boia perto da margem); (3) **acampamento** da beira (fogueira apagada, caixa térmica); (4) **cabana de toras** (porta aberta, TV dentro).
**Elenco:** `personagem.sobrevivente` (`PZ.SOBREVIVENTE`: jaqueta verde, camiseta clara, jeans, bota marrom), **sem mochila**.
**Duração estimada:** ~57 s de fala e cena + 2 s de abertura ≈ 59 s; 16 tomadas (T0–T15), nenhuma acima de 5 s. Tempos finais saem da voz.
**Blocos (3 de informação + gancho + fecho):** gancho (T0) · como a XP de Pesca vem (T1–T4) · o que corta para ¼ (T5–T9) + a margem (T10) · atalho sem vara (T11–T13) · fecho (T14–T15).

## Decupagem
### T0 · gancho: o peixe de 60 que deu 15
| campo | decisão | motivo |
|---|---|---|
| fala | Esse peixe valia sessenta de XP em Pesca. Seu personagem ganhou quinze. | número no 1º segundo e laço aberto até a T7 |
| lugar | `cenario.lago`*, ponto 1: ponta do píer, lago aberto atrás | o lugar e o assunto no mesmo quadro |
| luz | 17 h; sol baixo a oeste; dourada; sombra longa no píer | fim de tarde bonito, contraste no peixe |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo dos vídeos de dicas (CLAUDE.md 4.3) |
| mão | `objeto.fishingrod_modernbend` → `objeto.largemouthbass_hand_medium` | vara envergada puxando; depois o peixe na mão |
| animação | `animacao.s_fishingstrike` → `animacao.s_fishpickup` (tira o peixe) | a ação do tema, do jogo |
| animais | nenhum: o peixe é o assunto | nada tira o olho do peixe |
| objetos | `objeto.bobbermodel` na água (afunda no início); `objeto.tacklebox_ground` e `objeto.lantern_hurricane` (apagado) nas tábuas do píer | pescaria montada, lampião pronto para a noite |
| chão | tábuas do píer | píer de pesca |
| câmera | alto, o lago e o píer (1,5 s, R11) → desce e fecha no peixe na mão | lugar antes do assunto |
| transição | corte (da abertura) | lugar novo |
| duração | 4,0 s | estimada; sai da voz |
| som | `som.agricultura_e_pesca_watersplash_ogg`* na fisgada; `som.agricultura_e_pesca_getfish_ogg`* ao tirar | som no quadro da ação |
| modal | A · `Q.bloco` "+60 XP · PESCA" em "sessenta"; o 60 é riscado e vira "+15 ?" (vermelho) em "quinze"; o "?" fica até a T7 | a perda na tela, resposta guardada |
| fato | xp-pesca, xp-bonus-inicial | 30 cm = 60 base; sem bônus ×0,25 = 15 |

### T1 · a XP vem do tamanho
| campo | decisão | motivo |
|---|---|---|
| fala | Na Pesca, a XP vem do tamanho: dois por centímetro. | a regra base |
| lugar | ponto 1: ponta do píer | mesmo lugar, assunto novo |
| luz | 17 h 10; sol baixo; dourada | continuidade |
| roupa | `personagem.sobrevivente`, sem mochila | fixo |
| mão | `objeto.largemouthbass_hand_medium` | o peixe medido |
| animação | `animacao.s_idle` segurando o peixe de lado para a câmera | mostra o peixe inteiro (R10) |
| animais | nenhum: o peixe é o assunto | foco |
| objetos | `objeto.tacklebox_ground` aberta no píer | contexto de pescaria |
| chão | tábuas do píer | píer |
| câmera | perto, de lado, o peixe inteiro na horizontal | régua cabe ao longo do peixe |
| transição | mistura de tirar o peixe para segurar | sem salto de pose |
| duração | 3,5 s | estimada |
| som | água batendo no píer (ambiente do lago) | continuidade |
| modal | B · `Q.bloco` régua ao longo do peixe "1 cm = 2 XP", contador 0 → 60 em "centímetro" | o número na palavra |
| fato | xp-pesca | 2 de XP por centímetro |

### T2 · lixo vale um
| campo | decisão | motivo |
|---|---|---|
| fala | Lixo pescado? Um só. | contraste rápido |
| lugar | ponto 1: ponta do píer | mesmo lugar, outra pesca |
| luz | 17 h 30; sol mais baixo; laranja | o tempo anda (R3) |
| roupa | `personagem.sobrevivente`, sem mochila | fixo |
| mão | `objeto.fishingrod_modern` → `objeto.fishingtrash` | puxou lixo |
| animação | `animacao.s_fishingpickup_trash` → `animacao.s_emotethumbsdown` | o clipe do jogo para lixo e a reação |
| animais | nenhum: o lixo é o assunto | foco |
| objetos | `objeto.largemouthbass_ground` deitado no píer (o peixe da T0) | continuidade |
| chão | tábuas do píer | píer |
| câmera | plano médio, de frente para a reação | a reação é o assunto (qualidade-de-take 3) |
| transição | corte (outra lançada) | passa o tempo |
| duração | 2,5 s | estimada |
| som | `som.agricultura_e_pesca_watersplash_ogg`* ao sair o lixo | no quadro |
| modal | B · `Q.ficha` ícone `Item_` do lixo de pesca "+1 XP" em "Um" | número novo, item do jogo |
| fato | xp-pesca | lixo pescado dá 1 |

### T3 · no nível zero, só peixe leve
| campo | decisão | motivo |
|---|---|---|
| fala | No nível zero de Pesca, o maior peixe que pode morder pesa um quilo e quatrocentos. | por que o começo dá pouco |
| lugar | ponto 1: ponta do píer, boia na água | a mordida é na boia |
| luz | 17 h 40; sol baixo; laranja; reflexo na água | continuidade |
| roupa | `personagem.sobrevivente`, sem mochila | fixo |
| mão | `objeto.fishingrod_modern` | lançou de novo |
| animação | `animacao.s_fishingcast` → `animacao.s_fishingidle` | lança e espera |
| animais | nenhum: o peixe na água é sombra da modal, não bicho | sem peixe nadando inventado |
| objetos | `objeto.bobbermodel` com 3 ondulações | o ponto de pesca |
| chão | tábuas do píer | píer |
| câmera | de cima, a linha do píer até a boia | distância e área (17 §2a) |
| transição | mistura de lançar para esperar | sem salto |
| duração | 4,5 s | estimada |
| som | `som.agricultura_e_pesca_fishingline_ogg`* no lançamento | no quadro |
| modal | B · `Q.bloco` "PESCA 0 → ATÉ 1,4 kg" com balança, em "um quilo" | um número novo |
| fato | pesca-nivel-peso | nível 0 até 1,4 kg |

### T4 · peixe curto, XP curta
| campo | decisão | motivo |
|---|---|---|
| fala | Então no começo só vem peixe leve. E peixe curto dá pouca XP. | consequência das duas regras |
| lugar | ponto 1: ponta do píer | mesmo lugar |
| luz | 17 h 50; sol tocando a mata; laranja forte | continuidade |
| roupa | `personagem.sobrevivente`, sem mochila | fixo |
| mão | `objeto.bluegill_hand_little` | o peixe pequeno |
| animação | `animacao.s_fishpickup` → `animacao.s_emoteshrug` | tira e dá de ombros |
| animais | nenhum: o peixe é o assunto | foco |
| objetos | `objeto.largemouthbass_ground` ao lado no píer | o grande da T0 para comparar |
| chão | tábuas do píer | píer |
| câmera | perto, os dois peixes no mesmo quadro (o da mão e o do píer) | comparação lado a lado (R10) |
| transição | corte (fisgou) | outra pesca |
| duração | 3,5 s | estimada |
| som | `som.agricultura_e_pesca_getfish_ogg`* | no quadro |
| modal | B · `fila` régua curta × régua longa, mesma escala: "POUCA XP" (âmbar) × "+60" | sem número novo, só a comparação |
| fato | xp-pesca, pesca-nivel-peso | XP por centímetro; só peixe leve no 0 |

### T5 · re-gancho: não é isso
| campo | decisão | motivo |
|---|---|---|
| fala | Mas o que corta os sessenta para quinze é outra coisa. | reabre o laço antes da virada |
| lugar | ponto 1: ponta do píer | mesmo lugar da T4; a margem passou para a T10 (decisão 18/12) |
| luz | 18 h; sol se pondo; céu `ceu.entardecer` | continuidade |
| roupa | `personagem.sobrevivente`, sem mochila | fixo |
| mão | vazia: largou a vara nas tábuas | pausa para a pergunta |
| animação | `animacao.s_emoteno` (de frente para a câmera) | "não é isso" com gesto do jogo |
| animais | nenhum | foco |
| objetos | `objeto.fishingrod_modern` deitada nas tábuas; `objeto.largemouthbass_ground` e `objeto.tacklebox_ground` | continuidade |
| chão | tábuas do píer | píer |
| câmera | plano médio de frente, chega devagar no rosto | tensão antes da resposta |
| transição | mistura de pescar para negar | sem salto |
| duração | 3,0 s | estimada |
| som | ambiente do lago, vento leve | pausa sonora antes da virada |
| modal | C · volta o bloco da T0 pequeno "60 → 15 ?" no canto | lembra o laço sem número novo |
| fato | xp-bonus-inicial | anuncia a virada |

### T6 · VIRADA: sem bônus, ¼
| campo | decisão | motivo |
|---|---|---|
| fala | Sem bônus de Pesca na criação do personagem, toda XP de Pesca vale só um quarto. | a frase que se manda para o amigo; fecha o laço 1 |
| lugar | ponto 3: acampamento da beira, junto da fogueira apagada | a pausa do pescador; lugar novo para a virada |
| luz | 18 h 40; crepúsculo azul; lampião `objeto.lantern_hurricane` aceso na caixa térmica | o lampião acende ao escurecer (R3) |
| roupa | `personagem.sobrevivente`, sem mochila | fixo |
| mão | `objeto.largemouthbass_hand_medium` | o peixe do gancho, agora explicado |
| animação | anda até o acampamento (`animacao.s_walk`) → `animacao.s_idle` olhando o peixe → `animacao.s_emotethumbsdown` em "um quarto" | chega, entende e reprova (em pé: o polegar para baixo do jogo é em pé) |
| animais | nenhum | foco |
| objetos | `objeto.cooler_ground` com o lampião em cima; `objeto.fishingbasket_ground`; fogueira apagada com tora (do cenário) | acampamento de pesca |
| chão | terra batida, folhas e capim baixo | beira de mata (R7) |
| câmera | perto, três quartos, peixe e rosto → abre um pouco para a modal | virada no rosto e no número |
| transição | corte do píer ao acampamento; ele chega andando com o peixe | muda de ponto sem teleporte |
| duração | 5,0 s | estimada |
| som | `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`* começa; pavio do lampião | anoitecendo |
| modal | A · `Q.bloco` "BÔNUS DE PESCA: SEM → ×¼" (vermelho) em "um quarto"; o "+15 ?" da T0 perde o "?" e vira "+15 ✕" | a resposta do laço, nível A |
| fato | xp-bonus-inicial | sem bônus ×0,25 |

### T7 · quanto pede o nível 3
| campo | decisão | motivo |
|---|---|---|
| fala | O nível três de Pesca pede quinhentos e vinte e cinco de XP. | a meta da conta |
| lugar | ponto 3: acampamento | mesmo ponto |
| luz | 18 h 50; azul; lampião quente no rosto | continuidade |
| roupa | `personagem.sobrevivente`, sem mochila | fixo |
| mão | o peixe vai da mão para o cesto | guarda o peixe |
| animação | `animacao.s_lootlow` (põe o peixe no cesto) | guarda o peixe |
| animais | nenhum | foco |
| objetos | `objeto.fishingbasket_ground` recebendo o peixe; `objeto.cooler_ground` com lampião | continuidade |
| chão | terra batida e folhas | acampamento |
| câmera | plano médio, de lado, mostra o cesto | ação legível |
| transição | mistura de em pé para agachar | sem salto |
| duração | 3,0 s | estimada |
| som | grilos* | noite |
| modal | B · `barra` "PESCA 0 → 3" com a meta "525 XP" em "quinhentos" | um número novo |
| fato | xp-life-and-living | o nível 3 pede 525 no total |

### T8 · dezenas de peixes
| campo | decisão | motivo |
|---|---|---|
| fala | Sem bônus, são dezenas de peixes de trinta centímetros. | a perda concreta em peixes (35 era conta nova: trocado, ver "Trocas de número") |
| lugar | ponto 3: acampamento | mesmo ponto |
| luz | 19 h; noite chegando; lampião dominante | continuidade |
| roupa | `personagem.sobrevivente`, sem mochila | fixo |
| mão | vazia | a conta é o assunto |
| animação | `animacao.s_emoteundecided` | "tudo isso?" |
| animais | nenhum | foco |
| objetos | `objeto.largemouthbass_ground` repetidos no chão em fileira que cresce para fora do quadro, sem contador | os peixes da conta, item do jogo |
| chão | terra batida e folhas | acampamento |
| câmera | de cima, a fileira de peixes cresce para fora do quadro | o tamanho da conta se vê do alto |
| transição | corte para o alto | assunto novo |
| duração | 3,5 s | estimada |
| som | um `som.agricultura_e_pesca_getfish_ogg`* curto a cada peixe que entra (acelera) | ritmo da contagem |
| modal | A secundário · `Q.bloco` "525 XP ÷ 15 POR PEIXE → DEZENAS DE PEIXES" (vermelho) em "dezenas" | sem número novo; a conta sem o resultado calculado |
| fato | xp-pesca, xp-bonus-inicial, xp-life-and-living | 60 × ¼ = 15; 525 do nível 3 |

### T9 · com bônus, quatro vezes
| campo | decisão | motivo |
|---|---|---|
| fala | Com um ponto de bônus, o mesmo peixe dá os sessenta: quatro vezes mais. | o outro lado da conta |
| lugar | ponto 3: acampamento | mesmo ponto |
| luz | 19 h 10; noite; lampião | continuidade |
| roupa | `personagem.sobrevivente`, sem mochila | fixo |
| mão | `objeto.largemouthbass_hand_medium` (tira do cesto) | o mesmo peixe, pegado de lugar visível |
| animação | `animacao.s_lootlow` (tira o peixe do cesto) → `animacao.s_thumbsup` em "quatro vezes" | aprova a saída |
| animais | nenhum | foco |
| objetos | a fileira encolhe no chão (sem número na fala nem na tela) | mostra a diferença sem afirmar o nível inicial |
| chão | terra batida e folhas | acampamento |
| câmera | de cima → desce até o personagem | sai da conta para a pessoa |
| transição | mistura | sem salto |
| duração | 2,5 s | estimada |
| som | `som.personagem_levelup_wav`* em "quatro vezes" | o som de subir de nível do jogo |
| modal | B · `fila` "SEM ×¼ → 15" ✕ × "BÔNUS 1 ×1 → 60" ✓, mesma escala | antes × depois, verde e vermelho |
| fato | xp-bonus-inicial, xp-pesca | bônus 1 ×1 = 60 |

### T10 · a beira diminui o peixe
| campo | decisão | motivo |
|---|---|---|
| fala | E com a boia perto da margem, metade dos peixes médios e grandes vira peixe pequeno. | o lugar errado piora a XP (movida para depois da virada, decisão do Bruno 18/12) |
| lugar | ponto 2: praia do lago, boia a poucos quadrados da beira | a condição falada aparece no cenário (17 §2a) |
| luz | 19 h; fim do crepúsculo; lampião `objeto.lantern_hurricane` aceso na areia ao lado dele | o dia caindo; o lampião ilumina a boia perto |
| roupa | `personagem.sobrevivente`, sem mochila | fixo |
| mão | `objeto.fishingrod_modern` | pescando da praia |
| animação | `animacao.s_fishingidle` → `animacao.s_fishpickup` (peixe pequeno) | o resultado na beira |
| animais | nenhum | foco |
| objetos | `objeto.bobbermodel` perto da areia; juncos e pedras da beira (do cenário); `objeto.bluegill_ground` ×2 na areia | vários pequenos = a metade que encolheu |
| chão | areia molhada e lama da margem, capim na borda | praia do lago (R7) |
| câmera | aberta, de cima: a beira, a boia e o píer ao fundo → chega no personagem | distância da margem se lê do alto |
| transição | corte do acampamento à praia, aberto do alto | lugar novo (R11) |
| duração | 4,5 s | estimada |
| som | passos na areia; `som.agricultura_e_pesca_getfish_ogg`* | no quadro |
| modal | B · `fila` "MÉDIO + GRANDE" → "½ VIRA PEQUENO" (vermelho), em "metade" | um número novo (½) |
| fato | pesca-margem | margem corta pela metade médio e grande |

### T11 · laço 2: atalho sem vara
| campo | decisão | motivo |
|---|---|---|
| fala | E tem um atalho sem vara. | abre o último laço (fecha na T13) |
| lugar | ponto 2 (praia) → trilha para a cabana | sai da praia (a margem agora vem antes) |
| luz | 19 h 20; noite com lua (`ceu.noite-lua`); lampião na mão | ele leva a luz |
| roupa | `personagem.sobrevivente`, sem mochila | fixo |
| mão | `objeto.lantern_hurricane_handleupon` (aceso, alça para cima) | leva a luz pela trilha |
| animação | anda pela trilha (andar do personagem) | deslocamento com motivo |
| animais | nenhum | noite quieta |
| objetos | `objeto.fishingrod_modern` deitada na areia, ficando para trás | "sem vara" se vê |
| chão | trilha de terra, folhas | trilha da cabana ao ponto (cenário) |
| câmera | atrás dele, a cabana com a porta aberta ao fundo | promessa do lugar novo |
| transição | deslocamento (anda) | muda de ponto andando |
| duração | 2,0 s | estimada |
| som | passos na trilha; grilos* | no quadro |
| modal | sem modal: só a promessa; a vara fica no quadro | a fala não tem item novo nem número |
| fato | nenhum: frase de passagem | a resposta vem na T12 |

### T12 · a TV ensina Pesca
| campo | decisão | motivo |
|---|---|---|
| fala | Na TV, o canal Life and Living tem dezessete falas que ensinam Pesca. | o atalho |
| lugar | ponto 4: dentro da cabana de toras, TV `movel.appliances_television_01_0` ligada | a TV tem de estar no quadro |
| luz | 19 h 40; interior escuro; brilho da tela + lampião no chão | a tela é o foco |
| roupa | `personagem.sobrevivente`, sem mochila | fixo |
| mão | vazia: pousou o lampião | assiste |
| animação | `animacao.s_sitground` a menos de 5 quadrados da TV | assiste de perto, como pede o jogo |
| animais | nenhum | interior |
| objetos | `movel.appliances_television_01_0`; `objeto.lantern_hurricane_handleupon` no chão | a fonte e a luz |
| chão | piso de tábuas da cabana | interior de cabana |
| câmera | por trás do ombro, a TV no centro → lateral | mostra a tela e a distância |
| transição | corte (entra na cabana) | lugar novo |
| duração | 4,0 s | estimada |
| som | sem som de TV: não há som de TV no catálogo (decisão 18/12: fica sem e anotado) | nada inventado |
| modal | B · `Q.ficha` "LIFE AND LIVING · 17 FALAS DE PESCA · 50 XP cada · até o nível 3" em "dezessete" | um número novo (17) |
| fato | xp-life-and-living, xp-midia | 17 falas de Pesca; 50 por fala até o nível 3; até 5 quadrados |

### T13 · laço 2 fecha: um monte de peixes
| campo | decisão | motivo |
|---|---|---|
| fala | Sem bônus, valem mais que um monte de peixes desses. | fecha o laço 2 na mesma moeda (peixes); 14 era conta nova: trocado |
| lugar | ponto 4: cabana, junto da TV | mesmo ponto |
| luz | 19 h 50; brilho da tela; lampião | continuidade |
| roupa | `personagem.sobrevivente`, sem mochila | fixo |
| mão | vazia | assiste |
| animação | `animacao.s_sitground` (sentado diante da TV) | sem gesto de pé sentado: o emote do jogo é em pé |
| animais | nenhum | interior |
| objetos | `objeto.largemouthbass_ground` aparecem em fila no piso, sem contagem | a mesma imagem da T8, agora a favor |
| chão | piso de tábuas | cabana |
| câmera | de cima, a fila ao lado dele | rima com a T8 |
| transição | mistura | sem salto |
| duração | 3,5 s | estimada |
| som | `som.personagem_levelup_wav`* no fim da fila | ganho |
| modal | B · `Q.bloco` "17 FALAS × 12,5 XP → MAIS QUE UM MONTE DE PEIXES" (verde) em "monte" | sem o total calculado |
| fato | xp-life-and-living, xp-pesca, xp-bonus-inicial | sem bônus 12,5 por fala |

### T14 · regra prática
| campo | decisão | motivo |
|---|---|---|
| fala | Pesque longe da beira e, no personagem novo, ponha bônus em Pesca. | o que fazer, no imperativo |
| lugar | ponto 1: ponta do píer, à noite | volta ao lugar do gancho (fecha o círculo) |
| luz | 20 h 15; noite com lua; lampião aceso no píer; reflexo na água | uma luz só, a do lampião |
| roupa | `personagem.sobrevivente`, sem mochila | fixo |
| mão | `objeto.fishingrod_modern` | volta a pescar, do lugar certo |
| animação | `animacao.s_fishingcast` → `animacao.s_fishingidle` | o exemplo correto |
| animais | nenhum | foco |
| objetos | `objeto.lantern_hurricane` aceso nas tábuas; `objeto.bobbermodel` longe da margem; `objeto.tacklebox_ground` | pescaria de volta |
| chão | tábuas do píer | píer |
| câmera | aberta, de cima: píer comprido, boia longe da praia | "longe da beira" se lê do alto (R11) |
| transição | corte (volta ao píer) | lugar do gancho |
| duração | 4,0 s | estimada |
| som | `som.agricultura_e_pesca_fishingline_ogg`*; grilos* | no quadro |
| modal | B · `Q.bloco` 2 linhas com ✓: "LONGE DA BEIRA" · "BÔNUS DE PESCA", entrando em "beira" e "bônus" | a regra resumida |
| fato | pesca-margem, xp-bonus-inicial | as duas saídas do vídeo |

### T15 · pergunta + envio
| campo | decisão | motivo |
|---|---|---|
| fala | Seu personagem tem bônus em Pesca? Manda pra quem só pesca na beira. | resposta curta e envio ligado ao tema |
| lugar | ponto 1: ponta do píer | mesmo lugar |
| luz | 20 h 30; noite; lampião | fim |
| roupa | `personagem.sobrevivente`, sem mochila | fixo |
| mão | `objeto.fishingrod_modern` | continua pescando |
| animação | `animacao.s_fishingidle` → vira para a câmera `animacao.s_emotewavebye` | despedida do jogo, de frente |
| animais | nenhum | foco |
| objetos | os mesmos da T14 | continuidade |
| chão | tábuas do píer | píer |
| câmera | fecha nele → sobe no fim, o lago à noite (R11) | fim seco |
| transição | mistura | sem salto |
| duração | 4,0 s | estimada |
| som | grilos*, água no píer | noite calma |
| modal | sem modal: a pergunta fica sozinha | nada disputa o envio |
| fato | nenhum: pergunta, sem dado do jogo | fecho |

## Voz (ElevenLabs)

[curioso] Esse peixe valia sessenta de XP em Pesca. Seu personagem ganhou quinze.

[calmo] Na Pesca, a XP vem do tamanho: dois por centímetro. Lixo pescado? Um só. No nível zero de Pesca, o maior peixe que pode morder pesa um quilo e quatrocentos. Então no começo só vem peixe leve. E peixe curto dá pouca XP.

[sério] Mas o que corta os sessenta para quinze é outra coisa. Sem bônus de Pesca na criação do personagem, toda XP de Pesca vale só um quarto. O nível três de Pesca pede quinhentos e vinte e cinco de XP. Sem bônus, são dezenas de peixes de trinta centímetros. Com um ponto de bônus, o mesmo peixe dá os sessenta: quatro vezes mais. E com a boia perto da margem, metade dos peixes médios e grandes vira peixe pequeno.

[animado] E tem um atalho sem vara. Na TV, o canal Life and Living tem dezessete falas que ensinam Pesca. Sem bônus, valem mais que um monte de peixes desses.

[confiante] Pesque longe da beira e, no personagem novo, ponha bônus em Pesca. Seu personagem tem bônus em Pesca? Manda pra quem só pesca na beira.

## Cuidados
- **Contas (derivadas só de fatos validados):** 30 cm × 2 = 60 (`xp-pesca`); 60 × 0,25 = 15 (`xp-bonus-inicial`); nível 3 pede 525 no total (`xp-life-and-living`); bônus 1 = ×1 = 60, 4× o de sem bônus; TV sem bônus 12,5 por fala (`xp-life-and-living`). Contas novas (35 peixes, 212,5, 14 peixes) saíram da fala e da tela (18/12).
- **Não dizer quantos peixes com bônus** chegam ao nível 3: o bônus pode já dar nível inicial (não validado), e a conta mudaria. Por isso a T10 diz "quatro vezes mais" e a fileira encolhe sem número falado; se a modal mostrar 9, tirar.
- **Não dizer o tamanho de espécie nenhuma** nem que um peixe de 30 cm morde no nível 0: não está validado. O "30 cm" é o exemplo do próprio fato `xp-pesca`. Nenhuma modal com o nome da espécie (Largemouth/Bluegill) ao lado de "30 cm".
- "Peixe leve" (kg, `pesca-nivel-peso`) e "peixe curto dá pouca XP" (cm, `xp-pesca`) ficam em frases separadas: não afirmar que leve = curto.
- T5: falar só da **metade do tamanho** na margem; a espera ×2 (EP49) não entra. A margem do jogo é "beira de água a até 7 quadrados da boia": a boia na T5 tem de estar visivelmente perto da areia.
- TV: o jogo pede estar a até 5 quadrados, no mesmo cômodo e acordado (`xp-midia`); a T12 mostra isso. Não dizer quando o canal passa nem se precisa de energia (não validado).
- "Bônus de Pesca" = bônus inicial de profissão + traços (`xp-bonus-inicial`). **Não citar profissão nem traço** que dá esse bônus (não validado na B42; `_nao-usar.md` `tracos-b42`).
- "Life and Living": nome mantido na tradução, segundo o próprio fato (`RadioData.json` PTBR); não está em `nomes-ptbr.md` — conferir (ver "Precisa validar").
- Laço 1: nenhuma modal explica o 15 antes da T7; o "?" do gancho fica até lá.
- Personagem sem mochila; o cesto e a caixa de pesca ficam no chão.

## Precisa validar (não entra no vídeo até virar fato)
- Quais profissões e traços dão bônus de Pesca na B42.22 (ex.: Guia de Pesca) e quanto: deixaria a regra prática concreta ("escolha X").
- Se o bônus 1 também dá o nível 1 de saída (aí "com bônus, N peixes até o nível 3" poderia entrar).
- XP de cada nível de Pesca além do total do 3 (525): ex.: quanto pede o 1.
- Dias e horários do Life and Living e se a TV para quando a energia cai.
- Se existe livro/revista de Pesca e o multiplicador dele (`xp-regras` cita livro só como regra geral).
- Tamanho (cm) das espécies que mordem no nível 0.
- "Life and Living" entrar em `info-validada/nomes-ptbr.md` (hoje só no fato `xp-life-and-living`).

## Precisa do ok do Jose
- **`cenario.lago`\*** está "a revisar" no catálogo (o EP49 já usou). Pontos usados: ponta do píer, praia, acampamento e cabana de toras.
- **TV dentro da cabana do lago** (`movel.appliances_television_01_0`, aprovado): objeto novo no lugar. Alternativa sem mexer no lugar: a T12–T13 viram modal com o sprite da TV sobre o acampamento (mais fraca).
- Sons `*` ainda "a revisar": `som.agricultura_e_pesca_watersplash_ogg`, `som.agricultura_e_pesca_getfish_ogg`, `som.agricultura_e_pesca_fishingline_ogg`, `som.personagem_levelup_wav`, `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`.
- T12: `perguntar:` som de TV do jogo (não achei no catálogo).

## Decisões do Bruno (18/12)
- Gancho com "Seu personagem ganhou quinze" (personagem sem bônus): fica.
- A margem (antiga T5) foi para depois da virada: agora é a T10, entre "quatro vezes mais" e o atalho da TV. Re-gancho (T5) fica no píer; a virada (T6) chega ao acampamento andando; a margem (T10) entra por corte na praia, à noite, com lampião. Tomadas renumeradas.
- Capa: "60 XP VIROU 15".
- Som de TV: não há no catálogo; a T12 fica sem esse som.

## Trocas de número (18/12, regra 1: número só se estiver em `info-validada/`)
- Ficam: 60 (`xp-pesca`), ×0,25 / ×1 e 12,5 (`xp-bonus-inicial`, `xp-life-and-living`), 525 (está em `xp-life-and-living`), 15 (60 × 0,25, aplicação direta da tabela).
- T8: "trinta e cinco peixes" → "dezenas de peixes" (525 ÷ 15 = 35 era conta nova).
- T13: "mais que catorze peixes" → "mais que um monte de peixes" (17 × 12,5 = 212,5 ÷ 15 era conta nova); modal sem 212.

## Dúvidas para o Bruno (v1, respondidas acima)
- Gancho com "Seu personagem ganhou quinze" supõe personagem sem bônus (o caso comum). Ok, ou "Pra muita gente, ele deu quinze" (+0,4 s, menos direto)?
- A virada fecha o laço 1 aos ~28 s (47%). O dado mais forte depois do meio é a T9 (35 peixes, ~36 s). Prefere puxar a margem (T5) para depois da T10 para empurrar a virada a ~33 s?
- Capa: "SEU PEIXE VALE ¼" ou "60 XP VIROU 15"?
