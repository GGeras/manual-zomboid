---
ep: 60
tema: Pesca: a XP do peixe (tamanho, margem e bônus inicial)
responsavel: bruno
status: rascunho
nicho: Pesca
build: B42.22
fatos: [xp-pesca, pesca-nivel-peso, pesca-margem, pesca-onde, xp-bonus-inicial, xp-life-and-living, xp-life-and-living-pesca, xp-vhs-pesca, xp-midia]
luz: fim de tarde → noite no lago (17 h → 20 h 30), exterior; sol baixo a oeste e depois o lampião no píer; uma luz só, sol, cor e sombra andam juntos
acao: pescar e tirar o peixe da água (`animacao.s_fishingcast` → `animacao.s_fishingstrike` → `animacao.s_fishpickup`)
destaque: nível A em T0 (+60 XP riscado → +15, vermelho) e T6 (bônus de Pesca: SEM ×¼, vermelho); nível A secundário em T7 (dezenas de peixes)
variacoes: objeto.bluegill_hand_little, objeto.largemouthbass_hand_medium, objeto.fishingtrash, objeto.fishingrod_modernbend
tomadas: aprovadas 18/12 (Bruno)
---

# EP60 — O peixe que valia 60 e deu 15 · ROTEIRO v1

Formato: `canal/processo/17-roteiro-profissional.md` e `canal/modelo-roteiro.md`. Nada foi montado nem renderizado: a tabela espera o seu ok.

**Gancho:** "Esse peixe valia sessenta de XP em Pesca. Seu personagem ganhou quinze."
**Virada (capa):** 60 XP VIROU 15 (selo: SEM BÔNUS DE PESCA) — decisão do Bruno 18/12
**Regra prática:** lance a boia longe da margem e, no personagem novo, ponha bônus em Pesca.

## Falas na escada didática (19/12, Bruno)
Valem no lugar das falas das fichas abaixo (as cenas não mudam; uma fala por cena, na mesma ordem do `ep60.cfg.js`). Regra: `canal/processo/17-roteiro-profissional.md` seção 2b. Versão anterior: `versoes/ep60-peixe-quinze-antes-escada.md`.

| fala | degrau | texto |
|---|---|---|
| 0 | gancho | Esse peixe valia sessenta de XP em Pesca. Seu personagem ganhou quinze. |
| 1 | fácil | Primeiro, o básico: na Pesca, a XP vem do tamanho do peixe, dois por centímetro. |
| 2 | fácil | Pescou lixo? Um só de XP. |
| 3 | médio | Agora, o que deixa o peixe pequeno. No nível zero, o maior peixe que morde pesa um quilo e quatrocentos. |
| 4 | médio | E com a boia perto da margem, metade dos peixes médios e grandes vira peixe pequeno. Vale onde a boia cai, não onde você está. |
| 5 | extra | Mas o que corta os sessenta para quinze é outra coisa, e quase ninguém sabe. |
| 6 | extra | É o bônus inicial, que vem da profissão e dos traços. Sem bônus de Pesca, toda XP de Pesca vale só um quarto. |
| 7 | extra | O nível três pede quinhentos e vinte e cinco de XP: sem bônus, são dezenas de peixes. |
| 8 | extra | Com um ponto de bônus, o mesmo peixe dá os sessenta: quatro vezes mais. |
| 9 | extra | E tem um atalho sem vara: na TV, o canal Life and Living ensina Pesca às seis da tarde do primeiro e do terceiro dia. E três fitas VHS também ensinam. |
| 10 | fecho | Resumindo: lance a boia longe da margem e, no personagem novo, ponha bônus em Pesca. |
| 11 | fecho | Tem bônus em Pesca? Manda pra quem só pesca na beira. |

**Voz (ElevenLabs), um parágrafo por degrau:**

[curioso] Esse peixe valia sessenta de XP em Pesca. Seu personagem ganhou quinze.

[calmo] Primeiro, o básico: na Pesca, a XP vem do tamanho do peixe, dois por centímetro.
Pescou lixo? Um só de XP.

Agora, o que deixa o peixe pequeno. No nível zero, o maior peixe que morde pesa um quilo e quatrocentos.
E com a boia perto da margem, metade dos peixes médios e grandes vira peixe pequeno. Vale onde a boia cai, não onde você está.

[sério] Mas o que corta os sessenta para quinze é outra coisa, e quase ninguém sabe.
É o bônus inicial, que vem da profissão e dos traços. Sem bônus de Pesca, toda XP de Pesca vale só um quarto.
O nível três pede quinhentos e vinte e cinco de XP: sem bônus, são dezenas de peixes.
Com um ponto de bônus, o mesmo peixe dá os sessenta: quatro vezes mais.
[animado] E tem um atalho sem vara: na TV, o canal Life and Living ensina Pesca às seis da tarde do primeiro e do terceiro dia. E três fitas VHS também ensinam.

[confiante] Resumindo: lance a boia longe da margem e, no personagem novo, ponha bônus em Pesca.
Tem bônus em Pesca? Manda pra quem só pesca na beira.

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
| 4,5 | **laço 1 aberto**: "ganhou quinze" (60 → 15 ?) |
| 7,6 | regra base: 2 de XP por centímetro |
| 11,3 | lixo = 1 de XP |
| 14,0 | nível 0: só até 1,4 kg |
| 19,4 | margem: metade dos médios e grandes vira pequeno (troca de lugar: praia) |
| 25,8 | **re-gancho**: "mas o que corta os sessenta para quinze é outra coisa" |
| 29,2 | **virada** começa (acampamento); "um quarto" em ~34 s, depois do meio (~31 s de ~62 s) |
| 35,3 | nível 3 = 525 de XP: sem bônus, dezenas de peixes |
| 41,8 | com bônus, os 60 inteiros: 4 vezes mais |
| 46,7 | atalho sem vara: TV, 17 falas de Pesca (cabana) |
| 53,0 | regra prática |
| 57,0 | pergunta + envio; fim ~62 s |

**Lugares:** `cenario.lago`* (o lago do Sandbox: praia, píer de pesca, cabana de toras, acampamento), com 4 pontos: (1) **ponta do píer** (longe da beira); (2) **praia** (beira, boia perto da margem); (3) **acampamento** da beira (fogueira apagada, caixa térmica); (4) **cabana de toras** (porta aberta, TV dentro).
**Elenco:** `personagem.sobrevivente` (`PZ.SOBREVIVENTE`: jaqueta verde, camiseta clara, jeans, bota marrom), **sem mochila**.
**Duração:** ~59 s de voz (Piper) + 2 s de abertura ≈ 62 s; 12 tomadas (T0–T11). Meta do Bruno: ≤65 s (retenção 51–65 s).
**Blocos:** gancho (T0) · como a XP de Pesca vem, com a margem (T1–T4) · o que corta para ¼ (T5–T8) · atalho sem vara (T9) · fecho (T10–T11).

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
| fala | No nível zero, o maior peixe que morde pesa um quilo e quatrocentos. | por que o começo dá pouco |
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

### T4 · a beira diminui o peixe
| campo | decisão | motivo |
|---|---|---|
| fala | E com a boia perto da margem, metade dos peixes médios e grandes vira peixe pequeno. Vale onde a boia cai, não onde você está. | o lugar errado piora a XP (movida para depois da virada, decisão do Bruno 18/12) |
| lugar | ponto 2: praia do lago, boia a poucos quadrados da beira | a condição falada aparece no cenário (17 §2a) |
| luz | 17 h 50; sol tocando a mata; laranja forte | continuidade do píer (corte de 18/12: a margem volta para antes da virada) |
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

### T5 · re-gancho: não é isso
| campo | decisão | motivo |
|---|---|---|
| fala | Mas o que corta os sessenta para quinze é outra coisa. | reabre o laço antes da virada |
| lugar | ponto 2: praia | mesmo lugar da T4 (corte de 18/12: sem voltar ao píer) |
| luz | 18 h; sol se pondo; céu `ceu.entardecer` | continuidade |
| roupa | `personagem.sobrevivente`, sem mochila | fixo |
| mão | `objeto.bluegill_hand_little` (o pequeno da T4) | continuidade |
| animação | `animacao.s_emoteno` (de frente para a câmera) | "não é isso" com gesto do jogo |
| animais | nenhum | foco |
| objetos | `objeto.fishingrod_modern` deitada na areia; lampião na areia | continuidade |
| chão | areia da praia | praia |
| câmera | plano médio de frente, chega devagar no rosto | tensão antes da resposta |
| transição | mistura de tirar o peixe para negar | sem salto |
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

### T7 · nível 3 e dezenas de peixes
| campo | decisão | motivo |
|---|---|---|
| fala | O nível três pede quinhentos e vinte e cinco de XP: sem bônus, são dezenas de peixes. | a perda concreta em peixes (35 era conta nova: trocado, ver "Trocas de número") |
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
| modal | A secundário · "NÍVEL 3 525 XP ÷ 15 POR PEIXE = DEZENAS" | junta o 525 (antiga T7) com a conta sem resultado calculado |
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

### T9 · atalho sem vara: a TV ensina Pesca
| campo | decisão | motivo |
|---|---|---|
| fala | Atalho sem vara: na TV, o Life and Living ensina Pesca às seis da tarde do primeiro e do terceiro dia. E três fitas VHS também ensinam. | o atalho |
| lugar | ponto 4: dentro da cabana de toras, TV `movel.appliances_television_01_0` ligada | a TV tem de estar no quadro |
| luz | 19 h 40; interior escuro; brilho da tela + lampião no chão | a tela é o foco |
| roupa | `personagem.sobrevivente`, sem mochila | fixo |
| mão | vazia: pousou o lampião | assiste |
| animação | `animacao.s_sitground` a menos de 5 quadrados da TV | assiste de perto, como pede o jogo |
| animais | nenhum | interior |
| objetos | `movel.appliances_television_01_0`; `objeto.lantern_hurricane_handleupon` no chão | a fonte e a luz |
| chão | piso de tábuas da cabana | interior de cabana |
| câmera | por trás do ombro, a TV no centro → lateral | mostra a tela e a distância |
| transição | corte do acampamento para a cabana | muda de lugar com motivo: a TV (corte de 18/12 juntou o laço 2 numa tomada só) |
| duração | 4,0 s | estimada |
| som | sem som de TV: não há som de TV no catálogo (decisão 18/12: fica sem e anotado) | nada inventado |
| modal | B · `Q.bloco` "PESCA NA TV": DIA 1 18H · DIA 3 18H · 50 XP por fala; depois "FITAS VHS QUE ENSINAM PESCA": Sobrevivência na Natureza EP01 · EP02 e Pesca Melhor com Jason Master (rara) (19/12, Bruno: horário, dia e VHS; `xp-life-and-living-pesca`, `xp-vhs-pesca`) | um número novo (17) |
| fato | xp-life-and-living, xp-midia | 17 falas de Pesca; 50 por fala até o nível 3; até 5 quadrados |

### T10 · regra prática
| campo | decisão | motivo |
|---|---|---|
| fala | Pesque longe da beira e ponha bônus em Pesca na criação. | o que fazer, no imperativo |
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

### T11 · pergunta + envio
| campo | decisão | motivo |
|---|---|---|
| fala | Tem bônus em Pesca? Manda pra quem só pesca na beira. | resposta curta e envio ligado ao tema |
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

[calmo] Na Pesca, a XP vem do tamanho: dois por centímetro. Lixo pescado? Um só. No nível zero, o maior peixe que morde pesa um quilo e quatrocentos. E com a boia perto da margem, metade dos peixes médios e grandes vira peixe pequeno. Vale onde a boia cai, não onde você está.

[sério] Mas o que corta os sessenta para quinze é outra coisa. Sem bônus de Pesca na criação do personagem, toda XP de Pesca vale só um quarto. O nível três pede quinhentos e vinte e cinco de XP: sem bônus, são dezenas de peixes. Com um ponto de bônus, o mesmo peixe dá os sessenta: quatro vezes mais.

[animado] Atalho sem vara: na TV, o Life and Living ensina Pesca às seis da tarde do primeiro e do terceiro dia. E três fitas VHS também ensinam.

[confiante] Pesque longe da beira e ponha bônus em Pesca na criação. Tem bônus em Pesca? Manda pra quem só pesca na beira.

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

## Cortes para ≤65 s (18/12, pedido do Bruno: retenção 51–65 s = 75% assistido × 66% acima de 100 s)
- Prévia 1 deu 88 s: pausas de 0,75–1,2 s (≈14 s) e 16 falas. Pausas agora 0,4 s no bloco e 0,7 s entre blocos.
- Saiu **T4 peixe curto** ("Então no começo só vem peixe leve…"): só repetia o nível 0 + tamanho.
- Saiu a **vara deitada no píer** (antiga T5): o re-gancho fica na praia, logo depois da margem, sem voltar ao píer.
- **Margem** volta para antes do re-gancho (T4): é mais um "porquê" que prepara a virada; a virada (×¼) cai em ~34 s de ~62 s, depois do meio.
- **Nível 3 + dezenas** viraram uma fala (T7); a barra de 525 virou célula do mesmo modal.
- **Laço 2 (TV)** virou uma tomada só (T9): "atalho sem vara" + Life and Living + 17 falas; saiu "valem mais que um monte de peixes" (repetia a conta) e a saída da praia com o lampião.
- Fecho e pergunta mais curtos (T10–T11); T3 sem "de Pesca" e "pode" (a prévia 2 deu 65,1 s).

## Trocas de número (18/12, regra 1: número só se estiver em `info-validada/`)
- Ficam: 60 (`xp-pesca`), ×0,25 / ×1 e 12,5 (`xp-bonus-inicial`, `xp-life-and-living`), 525 (está em `xp-life-and-living`), 15 (60 × 0,25, aplicação direta da tabela).
- T8: "trinta e cinco peixes" → "dezenas de peixes" (525 ÷ 15 = 35 era conta nova).
- T13: "mais que catorze peixes" → "mais que um monte de peixes" (17 × 12,5 = 212,5 ÷ 15 era conta nova); modal sem 212.

## Dúvidas para o Bruno (v1, respondidas acima)
- Gancho com "Seu personagem ganhou quinze" supõe personagem sem bônus (o caso comum). Ok, ou "Pra muita gente, ele deu quinze" (+0,4 s, menos direto)?
- A virada fecha o laço 1 aos ~28 s (47%). O dado mais forte depois do meio é a T9 (35 peixes, ~36 s). Prefere puxar a margem (T5) para depois da T10 para empurrar a virada a ~33 s?
- Capa: "SEU PEIXE VALE ¼" ou "60 XP VIROU 15"?

## Autorrevisão 18/12
Portões 1–8 de `canal/qualidade-de-take.md` (com as 4 regras do PR #351), quadros-chave por `__seek`, sem render. Fala, ordem das tomadas e tempos não mudaram. Inspeção: **30 → 12 avisos; os 12 restantes são todos da abertura "Noite na mata"** (cena 900,5, código comum de `animacoes.js`), idênticos aos do EP55 aprovado (mesma inspeção, mesmos 12): fora do episódio.

| tomada | portão / regra | resultado |
|---|---|---|
| geral | R5 tamanho do jogo | corrigido: tamanhos medidos com `tamanho_jogo.py` (vara 1,354; lampião 0,396; caixa de pesca 0,376; cesto 0,462; caixa térmica 0,557; robalo de mão 0,539; bluegill 0,191; lixo 0,448). O "_ground" dos peixes dá 1,35 m (scale do modelo de chão): o peixe no chão fica do tamanho do mesmo peixe na mão |
| geral | 2 objetos (mapa `lago`) | corrigido no episódio: frigideira l26 assentada (3 cm dentro); bancos/mesa sem altura declarada (sprite) ganham o topo em que o próprio mapa apoia os objetos (l23 .45, l31 .79), conferidos de lado; caixinha de anzóis l29 (9 cm, invisível) sai |
| geral | 7 ritmo | corrigido: `inspect.mjs` não via as modais `Q.bloco`/`Q.ficha` (sem classe) e acusava "nada novo" em 9 pontos; passa a contá-las. Restaram 2 reais (T7, T11), corrigidos abaixo |
| geral | som | corrigido: saiu o `levelup` da T9 (sem ação visível; a decupagem diz sem som). Sem som de TV (decisão 18/12) |
| T0 | 4 transição · 3a item | corrigido: termina de perfil (mesma frente da T1, sem giro no corte); a vara é pousada no píer (l2) ao tirar o peixe, não some da mão; o robalo do mapa (l6) só aparece da T2 em diante (antes havia dois peixes iguais) |
| T1 | R10 · R5 | corrigido: de perfil, o robalo no tamanho do jogo pendurado com o flanco para a câmera (antes de quina, atrás da perna); câmera mais perto (5,2 → 4,6) com a cabeça abaixo do título e os pés acima da modal |
| T2, T3 | 1–8 | ok |
| T4 | 1 luz (R2/R3) | corrigido: o lampião da praia ficava aceso com sol (17 h 50); apagado até escurecer. A vara fica na areia ao tirar o peixe (a mesma da T5) |
| T5 | 1 luz | corrigido: lampião da praia apagado (18 h, sol se pondo) |
| T6 | 1 luz · regra 18/12 sol baixo | corrigido: personagem escuro (41 < 45): ele andava de costas para a câmera rumo ao sol do oeste; agora chega de lado na tela (da direita para a esquerda), e o lampião da caixa térmica fica aceso inteiro. Mão: o robalo do gancho (decupagem), não o bluegill |
| T7 | 4 transição · R6 · 7 ritmo | corrigido: o peixe sumia da mão no corte; agora ele guarda o robalo no cesto (`s_lootlow`, agacha e volta) e fica de mão vazia com motivo. O "÷ 15 XP POR PEIXE" entra em "sem bônus" (antes 3,5 s sem nada novo). A fileira começa depois das toras (os primeiros peixes atravessavam as toras) |
| T8 | 4 transição | corrigido: começava agachado no cesto num quadro quase igual ao fim da T7 (teleporte); agora vira para o cesto, agacha, tira o peixe e levanta; joinha em "quatro vezes". Cesto (e3) movido para o alcance dele, à esquerda na tela: agacha de perfil (antes de costas) |
| T9 | 1 luz · R10 | corrigido: sentado de costas virava vulto e a TV ficava fora do quadro; agora sentado a nordeste da TV, de perfil, olhando a tela, TV e tela no quadro, lampião no chão ao lado dele. O piso de cima da cabana (malha única) não saía e cobria o interior: sai nas tomadas de dentro |
| T10, T11 | 1 luz | corrigido: o lampião do píer (l10) estava a 4 m dele; vai para a ponta, junto da caixa de pesca (decupagem: "nas tábuas do píer") |
| T11 | 7 ritmo | corrigido: sem modal (decupagem), o título punha tudo no começo e ficava 3,8 s sem nada novo; a 2ª linha ("PESCA NA BEIRA") entra em "só pesca na beira" |
| todas | 5 modais · 6 identidade · regra 18/12 cabeçalho | ok: cabeçalho entra ≤ 4 quadros antes do 1º elemento (helper `b`); nível A em T0 e T6; ícones e nomes do jogo; cabeçalho completo; variações em cena (bluegill e robalo de mão, lixo de pesca, vara) |
| todas | regras 18/12 porteira · bicho de fundo | ok: ninguém passa por porta em cena; os bichos do mapa ficam parados |

**Ângulo/cenário (pedido do Bruno 18/12: o que a fala cita no quadro, cenário da atividade, ação de lado/3/4, entendível sem jogar)** — quadro do meio de cada tomada:

| tomada | ângulo/cenário |
|---|---|
| T0 | ok: alto no lago e no píer (lugar), desce; fisgada 3/4, vara, linha e boia no quadro |
| T1 | corrigido: perfil, robalo inteiro com o flanco para a câmera, seta nele; píer com caixa de pesca e balde |
| T2 | ok: 3/4 de frente, o lixo sai da água na mão; reação de frente |
| T3 | ok: de cima, píer até a boia; lança 3/4 |
| T4 | ok: alto na praia, boia perto da areia com seta vermelha, ele 3/4 tirando o peixe |
| T5 | ok: de frente (reação), vara e lampião na areia, beira atrás |
| T6 | corrigido: chega de lado (antes de costas rumo ao sol); acampamento com fogueira, caixa térmica e lampião aceso |
| T7 | corrigido: guarda o peixe no cesto de perfil; do alto, a fileira de peixes |
| T8 | corrigido: tira o peixe do cesto de perfil (antes de costas), joinha de frente |
| T9 | corrigido: TV e tela no quadro, ele sentado de perfil olhando a tela, sem forro cobrindo a cabana |
| T10 | ok: do alto, píer comprido, boia longe da beira, lampião aceso junto dele |
| T11 | ok: de frente com a vara, lampião ao lado; sobe no fim |

Regras do EP58 (PR #352): objeto sobre móvel 3D — o lampião está sobre a caixa térmica (item), no topo medido, ok; livros — nenhum; bicho pequeno — os bichos do mapa não entram na faixa das modais nem dos botões nos quadros conferidos; abertura fixa fora da inspeção — os 12 avisos restantes são todos dela; modal cobrindo o personagem (agora conta o `Q.bloco`) — 0 avisos.

**O que ficou fraco**
- T0: no fim da fisgada o robalo na mão ainda aparece pouco (o close é na T1).
- T5: o bluegill na mão é pequeno (0,19 m, tamanho do jogo) e quase não se lê no plano médio.
- T7: do alto, os peixes da fileira são pequenos (tamanho do jogo); a "dezena" se lê pela quantidade, não pelo peixe.
- Abertura: os 12 avisos da inspeção são da abertura comum (iguais no EP55): objetos flutuando no banco/mesa, sprites virados para a parede e "personagem fora do quadro" a 1,7 s.

## Revisão 19/12 (Bruno)
- Margem: no código o teste de margem e o tamanho do peixe usam a posição da **boia**; o personagem na beira não muda nada (só boia a menos de 3 quadrados dele: `pesca-perto`). Fala 4 ganha "Vale onde a boia cai, não onde você está." e o fecho vira "lance a boia longe da margem" (`pesca-onde`).
- Life and Living: Pesca passa às 18h do dia 1 e às 18h do dia 3 (e de 0h às 6h do dia 1, perdido no início padrão das 9h). 6h é Culinária e 12h é Carpintaria, não Pesca. Fala 9 diz horário, dias e as 3 fitas VHS (`xp-life-and-living-pesca`, `xp-vhs-pesca`).
- Cenário: lampião, peixes e rede saíram da água/beira; a TV ganhou a mesinha do jogo embaixo (o desenho da TV fica na altura do móvel).

## Revisão 19/12, 2ª rodada (Bruno)
- Luz: `umaLuz` no mapa inteiro, no personagem e nos itens (antes só piso/parede/mato recebiam; móveis e bancos ficavam acesos à noite).
- Câmera mais perto nas falas 2, 3, 7 e 10 (personagem e peixes maiores no quadro).
- Fala 8 → 9 (01:01): sai o som `levelup`.
- Rack da TV (`furniture_tables_low_01_13`) girado com a frente para o mesmo lado da tela.
