---
ep: 60
tema: Pesca: a XP do peixe (tamanho, margem e bônus inicial)
responsavel: bruno
status: validado
nicho: Pesca
estacao: verão
build: B42.22
fatos: [xp-pesca, pesca-nivel-peso, pesca-margem, pesca-onde, xp-bonus-inicial, xp-life-and-living, perso-traco-mais-um]
luz: fim de tarde → noite no lago (18 h 20 → 22 h 18; fim de tarde no píer e na praia, noite no acampamento e no píer), exterior; sol baixo a oeste e depois o lampião no píer; uma luz só, sol, cor e sombra andam juntos
acao: pescar e tirar o peixe da água (`animacao.s_fishingcast` → `animacao.s_fishingstrike` → `animacao.s_fishpickup`)
destaque: nível A em T0 (+60 XP riscado → +15, vermelho) e T6 (bônus de Pesca: SEM ×¼, vermelho); o resto B/C (máx 2 A por vídeo)
variacoes: objeto.bluegill_hand_little, objeto.largemouthbass_hand_medium, objeto.fishingtrash, objeto.fishingrod_modernbend
tomadas: aprovadas 21/12 (máquina: revisar + revisores) — 11 tomadas (T0–T10) em projeto/ep60.tomadas.json
---

# EP60 — O peixe que valia 60 e deu 15 · ROTEIRO v1

Formato: `canal/processo/17-roteiro-profissional.md` e `canal/modelo-roteiro.md`. Montado pelo kit (`projeto/ep60.js`); a cena de cada tomada é a de `projeto/ep60.tomadas.json` (as fichas da Decupagem dizem o mesmo).

**Gancho:** "Esse peixe valia sessenta de XP em Pesca. Seu personagem ganhou quinze. Cadê o resto da XP?"
**Virada (capa):** 60 XP VIROU 15 (selo: SEM BÔNUS DE PESCA) — decisão do Bruno 18/12
**Regra prática:** lance a boia longe da margem e ponha bônus em Pesca no personagem novo.

## Falas na escada didática (19/12, Bruno)
Valem no lugar das falas das fichas abaixo (as cenas não mudam; uma fala por cena, na mesma ordem do `ep60.cfg.js`). Regra: `canal/processo/17-roteiro-profissional.md` seção 2b. Versão anterior: `versoes/ep60-peixe-quinze-antes-escada.md`.

| fala | degrau | texto |
|---|---|---|
| 0 | gancho | Esse peixe valia sessenta de XP em Pesca. Seu personagem ganhou quinze. Cadê o resto da XP? |
| 1 | fácil | Primeiro, o básico: na Pesca, são dois de XP por centímetro de peixe. |
| 2 | fácil | Pescou lixo? Um só de XP: quase nada. |
| 3 | médio | Agora, o peso: no nível zero, um quilo e quatrocentos é o máximo que morde. |
| 4 | médio | Com a boia perto da margem, metade dos peixes médios e grandes vira peixe pequeno. Vale onde a boia cai, esteja você onde estiver. |
| 5 | extra | Mas o que corta os sessenta para quinze é outra coisa, e quase ninguém sabe. |
| 6 | extra | É o bônus inicial, que vem da profissão e dos traços. Sem bônus de Pesca, toda XP de Pesca vale só um quarto. |
| 7 | extra | O nível três pede quinhentos e vinte e cinco de XP: sem bônus, são dezenas de peixes. |
| 8 | extra | Com um ponto de bônus, o mesmo peixe dá os sessenta: quatro vezes mais. |
| 9 | fecho | Resumindo: lance a boia longe da margem e ponha bônus em Pesca no personagem novo. |
| 10 | fecho | Tem bônus em Pesca? Manda pra quem só pesca na beira. |

**Voz (ElevenLabs), um parágrafo por degrau:**

[curioso] Esse peixe valia sessenta de XP em Pesca. Seu personagem ganhou quinze. Cadê o resto da XP?

[calmo] Primeiro, o básico: na Pesca, são dois de XP por centímetro de peixe.
Pescou lixo? Um só de XP: quase nada.

Agora, o peso: no nível zero, um quilo e quatrocentos é o máximo que morde.
Com a boia perto da margem, metade dos peixes médios e grandes vira peixe pequeno. Vale onde a boia cai, esteja você onde estiver.

[sério] Mas o que corta os sessenta para quinze é outra coisa, e quase ninguém sabe.
É o bônus inicial, que vem da profissão e dos traços. Sem bônus de Pesca, toda XP de Pesca vale só um quarto.
O nível três pede quinhentos e vinte e cinco de XP: sem bônus, são dezenas de peixes.
Com um ponto de bônus, o mesmo peixe dá os sessenta: quatro vezes mais.

[confiante] Resumindo: lance a boia longe da margem e ponha bônus em Pesca no personagem novo.
Tem bônus em Pesca? Manda pra quem só pesca na beira.

## Por que este tema/ângulo
- **Pesca é pilar** (sistemas de produção da B42). O que funcionou foi **contradição sobre iniciante**: IG "Peixe grande não morde a isca de um iniciante" (EP30) 7,8 mil views, 63 seguidores, 121 compartilhamentos; YT "Pesca para iniciantes" 5 mil, 74% ficaram.
- O de clima não funcionou: "Chuva + anzol = o peixe morde sempre" (EP49, 15/12) 2,4 mil IG, 2,2 mil YT, 61,8% ficaram, 83 s. Aqui: sem clima, sem chuva, ~59 s.
- **Ângulo novo:** ninguém no canal falou de **XP de Pesca**. O fato `xp-pesca` (2 de XP por centímetro) nunca foi usado; `xp-bonus-inicial` (sem bônus ×0,25) também não. A perda é concreta e conferível pelo jogador na hora: o peixe de 30 cm que devia dar 60 dá 15. É a frase que a pessoa manda para o amigo ("por isso a sua Pesca não sobe").
- **Pesca já saiu em 19/11 (EP12), 02/12 (EP30) e 15/12 (EP49).** O que eles disseram e fica fora daqui: sem isca só lixo; fuja do vermelho (tensão); madrugada e fim da tarde; sem barulho; 80% de chance base; anzol ×1,2; chuva ×1,2; neblina e vento; boia perto ×3 e margem ×2 na espera; minhoca como isca (também EP56). Do EP30 só volta **um** dado (nível 0 = até 1,4 kg), como ponte para "peixe leve = pouca XP", não como assunto. Do EP49 só volta a **metade da margem** (peixe médio/grande vira pequeno), agora com a consequência nova: menos XP. A espera ×2 da margem não é citada.

## Curva de retenção
Segundos do vídeo (abertura "Noite na mata" 0–2 s), dos tempos da voz no cfg (21/12): 68,1 s de voz + 2 s de abertura + 1 s de cauda ≈ 71,1 s.

| s | o que prende |
|---|---|
| 2,0 | **gancho com número** e o peixe saindo da água ("Esse peixe valia sessenta", modal +60 XP) |
| 7,6 | **laço 1 aberto**: "ganhou quinze" (60 → 15 ?), "Cadê o resto da XP?" |
| 13,3 | regra base: 2 de XP por centímetro |
| 17,6 | lixo = 1 de XP (ele devolve o lixo à água) |
| 22,7 | nível 0: só até 1,4 kg |
| 27,0 | margem: metade dos médios e grandes vira pequeno (troca de lugar: praia) |
| 36,8 | **re-gancho**: "é outra coisa" |
| 39,2 | **virada** (acampamento, noite); "um quarto" em 46,1 s |
| 52,6 | nível 3 = 525 de XP: sem bônus, dezenas de peixes |
| 58,5 | com bônus, os 60 inteiros: 4 vezes mais (joinha) |
| 60,9 | regra prática |
| 66,2 | pergunta + envio; fim 71,1 s |

**Lugares:** `cenario.lago`* (o lago do Sandbox: praia, píer de pesca, acampamento), com 3 pontos: (1) **ponta do píer** (longe da beira); (2) **praia** (beira, boia perto da margem); (3) **acampamento** da beira (fogueira acesa, caixa térmica).
**Elenco:** `personagem.sobrevivente` (`PZ.SOBREVIVENTE`: jaqueta verde, camiseta clara, jeans, bota marrom), **sem mochila**.
**Duração:** 68,1 s de voz (Qwen, provisória) + 2 s de abertura + 1 s de cauda ≈ 71,1 s; 11 tomadas (T0–T10). Teto do Bruno: 75 s (corte 20/12).
**Blocos:** gancho (T0) · como a XP de Pesca vem, com a margem (T1–T4) · o que corta para ¼ (T5–T8) · regra prática (T9) · pergunta (T10).

## Decupagem
Fonte da cena: `projeto/ep60.tomadas.json` (3ª revisão 21/12); as fichas abaixo dizem o mesmo (portão TABELA × DECUPAGEM).

### T0 · gancho: o peixe de 60 que deu 15
| campo | decisão | motivo |
|---|---|---|
| fala | Esse peixe valia sessenta de XP em Pesca. Seu personagem ganhou quinze. Cadê o resto da XP? | número no 1º segundo e laço aberto até a T7 |
| lugar | `cenario.lago`*, ponto 1: ponta do píer, lago aberto atrás | o lugar e o assunto no mesmo quadro |
| luz | 18 h 20 → 18 h 23; sol baixo a oeste; dourada; sombra longa no píer; lampião do píer (l10) apagado: é dia | fim de tarde bonito, contraste no peixe |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo dos vídeos de dicas (CLAUDE.md 4.3) |
| mão | `objeto.fishingrod_modern` na direita; pega `objeto.largemouthbass_hand_medium` (esquerda) | a vara na direita; o peixe sai da água na esquerda |
| animação | `animacao.s_fishpickup` | a ação do tema, do jogo |
| animais | nenhum: o peixe é o assunto | nada tira o olho do peixe |
| objetos | `objeto.bobbermodel`; `objeto.tacklebox_ground`; `objeto.lantern_hurricane` | pescaria montada, lampião pronto para a noite |
| chão | tábuas do píer | píer de pesca |
| câmera | abre do alto com ele já tirando o robalo da água (o peixe no quadro em "Esse peixe"); o peixe vai direto ao peito, de perfil, braço afastado, longe da cabeça; a boia sobe para a ponta da vara; desce até o médio | lugar antes do assunto |
| anima | `objeto.bobbermodel` junto do peixe na água; tirado o peixe, sobe para a ponta da vara | como no jogo (portão OBJETO SE MOVEU) |
| transição | corte (da abertura) | lugar novo |
| duração | 8,4 s | da voz (tempos do cfg) |
| som | `som.agricultura_e_pesca_watersplash_ogg`* o peixe se debate na água junto da boia (início da tomada); `som.agricultura_e_pesca_getfish_ogg`* o peixe sai da água na mão esquerda (contato do s_fishpickup) | som no quadro da ação |
| modal | A · "+60 XP · PESCA" em "sessenta"; C · "+15 ? (título: CADÊ O RESTO?)" em "quinze" | a perda na tela, resposta guardada |
| fato | xp-pesca, xp-bonus-inicial | 30 cm = 60 base; sem bônus ×0,25 = 15 |

### T1 · dois de XP por centímetro
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, o básico: na Pesca, são dois de XP por centímetro de peixe. | a regra base |
| lugar | ponto 1: ponta do píer | mesmo lugar, assunto novo |
| luz | 18 h 23 → 18 h 26; sol baixo; dourada; lampião apagado | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo dos vídeos de dicas (CLAUDE.md 4.3) |
| mão | `objeto.largemouthbass_hand_medium` na esquerda (a vara pousada no píer) | o peixe medido |
| animação | `animacao.s_idle` | mostra o peixe inteiro (R10) e o rosto |
| animais | nenhum: o peixe é o assunto | foco |
| objetos | `objeto.tacklebox_ground` | contexto de pescaria |
| chão | tábuas do píer | píer |
| câmera | fechado: ele mostra o robalo de perfil na altura do peito, braço afastado, longe do rosto, e olha o peixe; a vara deitada nas tábuas atrás, a boia ao lado da ponta; seta no peixe | o peixe inteiro e a vara no chão (21/12) |
| transição | corte: alguns segundos depois, a vara pousada no píer | a vara sai da mão fora de quadro |
| duração | 5,6 s | da voz (tempos do cfg) |
| som | água batendo no píer (ambiente do lago) | continuidade |
| modal | B · "2 XP POR CM DE PEIXE" em "dois" | o número na palavra |
| fato | xp-pesca | 2 de XP por centímetro |

### T2 · lixo vale um
| campo | decisão | motivo |
|---|---|---|
| fala | Pescou lixo? Um só de XP: quase nada. | contraste rápido |
| lugar | ponto 1: ponta do píer, 2º ponto da borda (2 m do 1º) | mesmo lugar, outra pesca, outro ponto (o corte muda) |
| luz | 18 h 27 → 18 h 29; sol mais baixo; laranja | o tempo anda (R3) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo dos vídeos de dicas (CLAUDE.md 4.3) |
| mão | `objeto.fishingrod_modern` na direita; pega `objeto.fishingtrash` (esquerda); devolve o lixo à água logo antes do polegar para baixo (cai da mão e afunda) | puxou lixo |
| animação | `animacao.s_fishingpickup_trash` → `animacao.s_emotethumbsdown` | o clipe do jogo para lixo e a reação |
| animais | nenhum: o lixo é o assunto | foco |
| objetos | `objeto.largemouthbass_ground` | continuidade |
| chão | tábuas do píer | píer |
| câmera | médio, de frente para a reação, num 2º ponto da borda do píer; aproxima um pouco no polegar para baixo | a reação é o assunto (qualidade-de-take 3) |
| transição | corte (outra lançada) | passa o tempo |
| duração | 4,0 s | da voz (tempos do cfg) |
| som | `som.agricultura_e_pesca_watersplash_ogg`* o lixo sai da água (contato do s_fishingpickup_trash); `som.agricultura_e_pesca_watersplash_ogg`* o lixo que ele devolve cai na água | no quadro |
| modal | B · "+1 XP" em "Um" | número novo, item do jogo |
| fato | xp-pesca | lixo pescado dá 1 |

### T3 · no nível zero, só peixe leve
| campo | decisão | motivo |
|---|---|---|
| fala | Agora, o peso: no nível zero, um quilo e quatrocentos é o máximo que morde. | por que o começo dá pouco |
| lugar | ponto 1: ponta do píer, boia na água | a mordida é na boia |
| luz | 18 h 30 → 18 h 32; sol baixo; laranja; reflexo na água; lampião do píer apagado | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo dos vídeos de dicas (CLAUDE.md 4.3) |
| mão | `objeto.fishingrod_modern` na direita | lançou de novo |
| animação | `animacao.s_fishingcast` → `animacao.s_fishingidle` | lança e espera |
| animais | nenhum: o peixe na água é sombra da modal, não bicho | sem peixe nadando inventado |
| objetos | `objeto.bobbermodel` | o ponto de pesca |
| chão | tábuas do píer | píer |
| câmera | aberto, do alto: o píer até a boia | distância e área (17 §2a) |
| anima | `objeto.bobbermodel` balança na água, voa no arremesso e corre com o peixe | como no jogo (portão OBJETO SE MOVEU) |
| transição | mistura de lançar para esperar | sem salto |
| duração | 5,6 s | da voz (tempos do cfg) |
| som | `som.agricultura_e_pesca_fishingline_ogg`* a linha corre quando a boia solta da ponta da vara (quadro 26 do s_fishingcast) | no quadro |
| modal | B · "PESCA 0 → ATÉ 1,4 kg" em "um quilo" | um número novo |
| fato | pesca-nivel-peso | nível 0 até 1,4 kg |

### T4 · a beira diminui o peixe
| campo | decisão | motivo |
|---|---|---|
| fala | Com a boia perto da margem, metade dos peixes médios e grandes vira peixe pequeno. Vale onde a boia cai, esteja você onde estiver. | o lugar errado piora a XP (movida para depois da virada, decisão do Bruno 18/12) |
| lugar | ponto 2: praia do lago; ele recuado na areia (1,1 m da água), a boia rente à margem (0,8 m) | a condição falada aparece no cenário (17 §2a): vale onde a boia cai, não onde ele está |
| luz | 18 h 34 → 18 h 37; sol tocando a mata; laranja forte; lampião da praia apagado (acende depois do pôr do sol) | continuidade do píer (corte de 18/12: a margem volta para antes da virada) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo dos vídeos de dicas (CLAUDE.md 4.3) |
| mão | `objeto.fishingrod_modern` na direita; pega `objeto.bluegill_hand_little` (esquerda) | pescando da praia |
| animação | `animacao.s_fishingstrike` → `animacao.s_fishingpull_centre` → `animacao.s_fishpickup` | o resultado na beira |
| animais | nenhum | foco |
| objetos | `objeto.bobbermodel` | a boia rente à margem é a prova |
| chão | areia molhada e lama da margem, capim na borda | praia do lago (R7) |
| câmera | aberto, do alto: ele recuado na areia e a boia rente à margem → fecha nele tirando o peixe e mostrando-o de perfil no peito (o peixe pequeno grande na tela); seta vermelha na boia só enquanto ela está na água rente à margem | distância da margem se lê do alto; prova visual da frase |
| anima | `objeto.bobbermodel` balança na água, voa no arremesso e corre com o peixe | como no jogo (portão OBJETO SE MOVEU) |
| transição | corte do píer à praia, aberto do alto | lugar novo (R11) |
| duração | 8,8 s | da voz (tempos do cfg) |
| som | `som.agricultura_e_pesca_watersplash_ogg`* a boia afunda perto da beira: o peixe morde; `som.agricultura_e_pesca_getfish_ogg`* o peixe pequeno sai na mão esquerda (contato do s_fishpickup) | no quadro |
| modal | B · "MÉDIO + GRANDE ½ → PEQUENO" em "metade"; C · "VALE ONDE A BOIA CAI" em "Vale" | um número novo (½) |
| fato | pesca-margem | margem corta pela metade médio e grande |

### T5 · re-gancho: é outra coisa
| campo | decisão | motivo |
|---|---|---|
| fala | Mas o que corta os sessenta para quinze é outra coisa, e quase ninguém sabe. | reabre o laço antes da virada |
| lugar | ponto 2: praia | mesmo lugar da T4 (corte de 18/12: sem voltar ao píer) |
| luz | 18 h 37 → 18 h 41; sol baixo; céu de entardecer; lampião da praia apagado | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo dos vídeos de dicas (CLAUDE.md 4.3) |
| mão | `objeto.fishingrod_modern` na direita; `objeto.bluegill_hand_little` na esquerda | continuidade |
| animação | `animacao.s_emoteno` | "não é isso" com gesto do jogo |
| animais | nenhum | foco |
| objetos | nenhum além do cenário | continuidade |
| chão | areia da praia | praia |
| câmera | fechado, de frente, a reação (abre do fechado máximo do fim da T4); o peixe pequeno de perfil na frente do quadril, contra a areia | tensão antes da resposta |
| transição | mistura de tirar o peixe para negar | sem salto |
| duração | 4,8 s | da voz (tempos do cfg) |
| som | ambiente do lago, vento leve | pausa sonora antes da virada |
| modal | B · "VALIA 60 → GANHOU 15 ?" em "sessenta" | lembra o laço sem número novo |
| fato | xp-bonus-inicial | anuncia a virada |

### T6 · VIRADA: sem bônus, ¼
| campo | decisão | motivo |
|---|---|---|
| fala | É o bônus inicial, que vem da profissão e dos traços. Sem bônus de Pesca, toda XP de Pesca vale só um quarto. | a frase que se manda para o amigo; fecha o laço 1 |
| lugar | ponto 3: acampamento da beira, junto da fogueira acesa | a pausa do pescador; lugar novo para a virada |
| luz | 22 h 12 → 22 h 13, noite cheia (o sol se pôs antes das 20 h); noite do jogo: chão cinza-escuro da tabela fora do raio; fogueira acesa e lampião objeto.lantern_hurricane aceso na caixa térmica: poça de luz quente só no raio deles | acampamento ao anoitecer: fogo e lampião só depois do pôr do sol (21/12) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo dos vídeos de dicas (CLAUDE.md 4.3) |
| mão | `objeto.largemouthbass_hand_medium` na direita | o peixe do gancho, agora explicado |
| animação | `animacao.s_walk` → `animacao.s_idle` → `animacao.s_emotethumbsdown` | chega, entende e reprova (em pé: o polegar para baixo do jogo é em pé) |
| animais | nenhum | foco |
| objetos | `objeto.cooler_ground`; `objeto.fishingbasket_ground` | acampamento de pesca |
| chão | terra batida, folhas e capim baixo | beira de mata (R7) |
| câmera | aberto: ele entra pela direita (x ≤ 0,72) e chega andando → fecha no rosto e no peixe; polegar para baixo na altura do peito em "um quarto" | virada no rosto e no número |
| transição | corte da praia ao acampamento; ele chega andando com o peixe; passa o tempo (18 h 41 → 22 h 12, passagem) | muda de ponto sem teleporte |
| duração | 9,1 s | da voz (tempos do cfg) |
| som | `PZ_grassFoot_01`* passo dele na grama (pé no chão no s_walk) | anoitecendo |
| modal | A · "PROFISSÃO + TRAÇOS → BÔNUS · SEM BÔNUS DE PESCA → TODA XP ×¼" em "um quarto" | a resposta do laço, nível A |
| fato | xp-bonus-inicial | sem bônus ×0,25 |

### T7 · nível 3 e dezenas de peixes
| campo | decisão | motivo |
|---|---|---|
| fala | O nível três pede quinhentos e vinte e cinco de XP: sem bônus, são dezenas de peixes. | a perda concreta em peixes (35 era conta nova: trocado, ver "Trocas de número") |
| lugar | ponto 3: acampamento | mesmo ponto |
| luz | 22 h 13 → 22 h 14; noite cheia; fogueira e lampião (luz só no raio deles) | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo dos vídeos de dicas (CLAUDE.md 4.3) |
| mão | `objeto.largemouthbass_hand_medium` na direita; solta o item da mão (dentro do cesto) | a conta é o assunto |
| animação | `animacao.s_lootlow` → `animacao.s_emoteundecided` | "tudo isso?" |
| animais | nenhum | foco |
| objetos | `objeto.fishingbasket_ground`; `objeto.largemouthbass_ground` | os peixes da conta, item do jogo |
| chão | terra batida e folhas | acampamento |
| câmera | médio: ele junto do cesto e 2 fileiras retas de 8 peixes (16) que crescem só na terra, na frente dele (do lado da câmera), deitados de lado para a câmera, inteiras no quadro, longe do cesto e da caixa térmica; ele olha as fileiras, de rosto à vista, inteiro em "dezenas" | peixes grandes na tela (21/12) |
| transição | corte no mesmo lugar: começa na pose e no lugar do fim da T6 (kit), do médio para o fechado | assunto novo sem salto |
| duração | 6,9 s | da voz (tempos do cfg) |
| som | `som.agricultura_e_pesca_getfish_ogg`* curto a cada peixe que entra (acelera) | ritmo da contagem |
| modal | B · "NÍVEL 3 DE PESCA: NÍVEL 3 525 XP → SEM BÔNUS DEZENAS" em "quinhentos" (título: SUBIR DE NÍVEL / DEZENAS DE PEIXES) | junta o 525 (antiga T7) com a conta sem resultado calculado |
| fato | xp-pesca, xp-bonus-inicial, xp-life-and-living | 60 × ¼ = 15; 525 do nível 3 |

### T8 · com bônus, quatro vezes
| campo | decisão | motivo |
|---|---|---|
| fala | Com um ponto de bônus, o mesmo peixe dá os sessenta: quatro vezes mais. | o outro lado da conta |
| lugar | ponto 3: acampamento | mesmo ponto |
| luz | 22 h 14 → 22 h 16; noite cheia; fogueira e lampião (luz só no raio deles) | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo dos vídeos de dicas (CLAUDE.md 4.3) |
| mão | pega `objeto.largemouthbass_hand_medium` (direita) no cesto; as mãos começam livres | o mesmo peixe, pegado de lugar visível |
| animação | `animacao.s_lootlow` → `animacao.s_thumbsup` | aprova a saída |
| animais | nenhum | foco |
| objetos | `objeto.largemouthbass_hand_medium`; `objeto.largemouthbass_ground`; `objeto.fishingbasket_ground` | mostra a diferença sem afirmar o nível inicial |
| chão | terra batida e folhas | acampamento |
| câmera | aberto: agacha, tira o peixe do cesto, mostra-o de perfil na frente do peito (na tela longe da fogueira) e faz joinha com a esquerda na altura do peito em "quatro vezes"; as fileiras caem para 4 peixes (um quarto de 16), acima da modal; o som de nível acaba no corte | sai da conta para a pessoa |
| transição | mistura | sem salto |
| duração | 5,7 s | da voz (tempos do cfg) |
| som | `som.personagem_levelup_wav`* o XP sobe: "quatro vezes" (som de nível do jogo) | o som de subir de nível do jogo |
| modal | B · "O MESMO PEIXE: SEM BÔNUS 15 XP → BÔNUS +1 60 XP" em "mesmo peixe"; B · "×4 DE XP" em "quatro" | antes × depois, verde e vermelho (21/12: sem o "=") |
| fato | xp-bonus-inicial, xp-pesca | bônus 1 ×1 = 60 |

### T9 · regra prática
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: lance a boia longe da margem e ponha bônus em Pesca no personagem novo. | o que fazer, no imperativo |
| lugar | ponto 1: ponta do píer, à noite | volta ao lugar do gancho (fecha o círculo) |
| luz | 22 h 16 → 22 h 17; noite cheia; noite com lua; lampião do píer aceso (ele acendeu ao escurecer, entre a T5 e a T9); reflexo na água | uma luz só, a do lampião; fontes: l10 acende "entre" com motivo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo dos vídeos de dicas (CLAUDE.md 4.3) |
| mão | `objeto.fishingrod_modern` na direita | volta a pescar, do lugar certo |
| animação | `animacao.s_fishingcast` → `animacao.s_fishingidle` | o exemplo correto |
| animais | nenhum | foco |
| objetos | `objeto.lantern_hurricane`; `objeto.bobbermodel`; `objeto.tacklebox_ground` | pescaria de volta |
| chão | tábuas do píer | píer |
| câmera | geral, do alto: píer comprido, boia longe da beira (no quadro até o corte, seta nela) | "longe da beira" se lê do alto (R11) |
| anima | `objeto.bobbermodel` balança na água, voa no arremesso e corre com o peixe | como no jogo (portão OBJETO SE MOVEU) |
| transição | corte (volta ao píer; passa o tempo: 22 h 16 → 22 h 16 e meia, passagem) | lugar do gancho |
| duração | 5,3 s | da voz (tempos do cfg) |
| som | `som.agricultura_e_pesca_fishingline_ogg`* a linha corre quando a boia solta da ponta da vara (quadro 26 do s_fishingcast) | no quadro |
| modal | B · "BOIA LONGE DA MARGEM ✓ · BÔNUS EM PESCA NA CRIAÇÃO ✓" em "margem" | a regra resumida |
| fato | pesca-margem, xp-bonus-inicial | as duas saídas do vídeo |

### T10 · pergunta + envio
| campo | decisão | motivo |
|---|---|---|
| fala | Tem bônus em Pesca? Manda pra quem só pesca na beira. | resposta curta e envio ligado ao tema |
| lugar | ponto 1: ponta do píer | mesmo lugar |
| luz | 22 h 17 → 22 h 18; noite cheia; lampião aceso | fim |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo dos vídeos de dicas (CLAUDE.md 4.3) |
| mão | `objeto.fishingrod_modern` na direita | continua pescando |
| animação | `animacao.s_fishingidle` → `animacao.s_emotewavebye` | despedida do jogo, de frente |
| animais | nenhum | foco |
| objetos | nenhum além do cenário | continuidade |
| chão | tábuas do píer | píer |
| câmera | aberto nele (ele inteiro na ponta do píer, a água e o lampião aceso), acena com a mão bem ao lado da cabeça → sobe no fim, o lago à noite (R11) | fim seco; plano diferente da T0/T1 (4ª revisão) |
| anima | `objeto.bobbermodel` balança na água, voa no arremesso e corre com o peixe | como no jogo (portão OBJETO SE MOVEU) |
| transição | mistura | sem salto |
| duração | 3,9 s | da voz (tempos do cfg) |
| som | grilos*, água no píer | noite calma |
| modal | sem modal: a pergunta fica sozinha | nada disputa o envio |
| fato | nenhum: pergunta, sem dado do jogo | fecho |

## Voz (ElevenLabs)
O texto atual é o bloco **"Voz (ElevenLabs), um parágrafo por degrau"** das falas na escada didática, no topo (sem a antiga fala 9, cortada em 20/12). A versão v1 que ficava aqui saiu: estava desatualizada.

## Cuidados
- **Contas (derivadas só de fatos validados):** 30 cm × 2 = 60 (`xp-pesca`); 60 × 0,25 = 15 (`xp-bonus-inicial`); nível 3 pede 525 no total (`xp-life-and-living`); bônus 1 = ×1 = 60, 4× o de sem bônus (`perso-traco-mais-um`). Contas novas (35 peixes, 212,5, 14 peixes) saíram da fala e da tela (18/12).
- **Não dizer quantos peixes com bônus** chegam ao nível 3: o bônus pode já dar nível inicial (não validado), e a conta mudaria. Por isso a T8 diz "quatro vezes mais" e a fileira encolhe sem número falado; se a modal mostrar 9, tirar.
- **Não dizer o tamanho de espécie nenhuma** nem que um peixe de 30 cm morde no nível 0: não está validado. O "30 cm" é o exemplo do próprio fato `xp-pesca`. Nenhuma modal com o nome da espécie (Largemouth/Bluegill) ao lado de "30 cm".
- "Peixe leve" (kg, `pesca-nivel-peso`) e "peixe curto dá pouca XP" (cm, `xp-pesca`) ficam em frases separadas: não afirmar que leve = curto.
- T4: falar só da **metade do tamanho** na margem; a espera ×2 (EP49) não entra. A margem do jogo é "beira de água a até 7 quadrados da boia": a boia na T4 tem de estar visivelmente perto da areia.
- "Bônus de Pesca" = bônus inicial de profissão + traços (`xp-bonus-inicial`). **Não citar profissão nem traço** que dá esse bônus (não validado na B42; `_nao-usar.md` `tracos-b42`).
- "Life and Living": nome mantido na tradução, segundo o próprio fato (`RadioData.json` PTBR); não está em `nomes-ptbr.md` — conferir (ver "Precisa validar").
- Laço 1: nenhuma modal explica o 15 antes da T6; o "?" do gancho fica até lá.
- Personagem sem mochila; o cesto e a caixa de pesca ficam no chão.

## Precisa validar (não entra no vídeo até virar fato)
- Quais profissões e traços dão bônus de Pesca na B42.22 (ex.: Guia de Pesca) e quanto: deixaria a regra prática concreta ("escolha X").
- Se o bônus 1 também dá o nível 1 de saída (aí "com bônus, N peixes até o nível 3" poderia entrar).
- XP de cada nível de Pesca além do total do 3 (525): ex.: quanto pede o 1.
- Se existe livro/revista de Pesca e o multiplicador dele (`xp-regras` cita livro só como regra geral).
- Tamanho (cm) das espécies que mordem no nível 0.
- "Life and Living" entrar em `info-validada/nomes-ptbr.md` (hoje só no fato `xp-life-and-living`).

## Catálogo a revisar (Jose, na Central)
- **`cenario.lago`\*** está "a revisar" no catálogo (o EP49 já usou). Pontos usados: ponta do píer, praia e acampamento.
- Sons `*` ainda "a revisar": `som.agricultura_e_pesca_watersplash_ogg`, `som.agricultura_e_pesca_getfish_ogg`, `som.agricultura_e_pesca_fishingline_ogg`, `som.personagem_levelup_wav`, `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`.

Histórico das rodadas de 18/12 a 20/12 (decisões, cortes, trocas de número, autorrevisão): no git deste arquivo; `versoes/ep60-peixe-quinze-antes-corte-T9.md` e `-antes-escada.md`.

## 3ª revisão 21/12 (portões e revisores)
- Falas: T0 ganha "Cadê o resto da XP?" (laço aberto e tempo da modal antes do corte); T1 "são dois de XP por centímetro de peixe"; T2 "quase nada"; T3 "Agora, o peso:" (a ponte não liga kg à XP); T4 "esteja você onde estiver" (sem o "não" sem gesto). Fatos iguais (`xp-pesca`, `pesca-nivel-peso`, `pesca-margem`, `pesca-onde`).
- Pausas da voz afinadas para cada modal ficar ≥ 2 s na tela entrando NA palavra; 71,1 s no total.
- Cena: T0 abre do alto com o peixe saindo da água em "Esse peixe"; T2 devolve o lixo à água e faz o polegar para baixo; T6 e T8 com o gesto no peito (kit: GESTO LEGÍVEL); T8 o robalo na frente do peito, longe da fogueira na tela; T10 o tchau ao lado da cabeça (kit); T5 fechado, o peixe pequeno contra a areia; o robalo do píer só na T2–T3; noite com a luz da tabela e a poça do lampião com queda (horas trocadas na 4ª revisão); kicker em todas as tomadas.

## 4ª revisão 21/12 (portões e revisores)
- Luz (C-1): a noite das 22 h ainda era crepúsculo na tabela do jogo (noite cheia a partir de 22 h 09); a tarde vai para 18 h 20 → 18 h 41 (antes da noite do portão, pôr do sol − 1,1 h) e a noite para 22 h 12 → 22 h 18 (janela 3 h 58). O lampião vira poça (cai com o quadrado da distância, ~3 m): o quadro da noite no píer mede ~0,3 do da tarde; o chão junto da fonte, ~0,5.
- Peixe à noite (P-7): o item da mão recebe a luz do lampião como o corpo (kit); na T6 o robalo sobe em diagonal (30°), flanco para a câmera.
- Gestos (P-1/P-2/P-3, kit): polegar para cima/baixo ao lado do corpo, entre o queixo e o ombro na tela, polegar apontando na vertical da tela e dorso para a câmera; o "rosto para a câmera" do kit virava o alto da cabeça (eixo errado do Bip01_Head): corrigido, o rosto aparece na T6–T8 (P-8).
- Voz × tela (F-1): tempos das palavras pelo Whisper (`projeto/tools/alinhar_oracoes.py`); os elementos entram 2 quadros antes da palavra; o título da T10 sai do tempo de "pesca".
- Planos (N-2): T10 em aberto (a T1 é fechada e a T0 termina no médio); títulos sem termo fora do vocabulário (T4 "METADE VIRA PEQUENO", T6 "SÓ UM QUARTO").
