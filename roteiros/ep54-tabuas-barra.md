---
ep: 54
tema: Barricada: qual segura mais e quanto custa
responsavel: bruno
status: aprovado
nicho: Interior da casa
build: B42.22
fatos: [barr-ferr, barr-custo-tabua, barr-resistencia, barr-tabuas-soma, barr-vida, barr-custo-metal, barr-visao, barr-barras-visao]
luz: fim de tarde fixo (18 h 30), interior; fonte: lampião na mesa e sol baixo pela janela
acao: pregar tábua (animacao.s_hammer) e soldar (animacao.s_blowtorch)
destaque: nível A em T5 (4 TÁBUAS 4.000 > BARRA 3.000, verde) e T9 (CHAPA 5.000, verde)
variacoes: objeto.plank, objeto.steelrod, objeto.metalsheet, objeto.hammerforged
tomadas: aprovadas 17/12 (Bruno)
---

# EP54 — Barricada · ROTEIRO v5 (17/12/2026: decupagem aprovada)

Formato: `canal/processo/17-roteiro-profissional.md` (receita do v1). v4 em `versoes/ep54-tabuas-barra.v4.md`.

**Gancho:** "Quatro tábuas seguram mais que barra de metal."
**Virada (capa):** 4 TÁBUAS > BARRA.
**Regra prática:** sem maçarico, quatro tábuas.

**Lugar:** `casaDentro` do Sandbox, três janelas na parede do fundo (A tábuas, B barras, C chapa). O cenário só tem duas ali hoje: entra uma opção para a terceira, sem mudar o padrão.
**Elenco:** `PZ.SOBREVIVENTE`, sem mochila, com o traje de obra do jogo (R4); 3 zumbis lá fora.

## Revisão
- **Conteúdo passado:** EP17 cobriu vida, ferramenta, lados, ordem sem números, visão, luz e Corda de Lençol. Aqui é **força × custo × vista**, com números do código.
- **Mudou do v4:** (1) a vista não é só da chapa: 3 tábuas ou mais também fecham (`barr-visao`, novo); (2) soldar usa `animacao.s_blowtorch`, não `s_idlewelding`; (3) duas modais de nível A, não três; (4) a câmera não sai da casa.
- **Custo-benefício no jogo:** 4 tábuas (4 Tábuas + 8 Pregos) dão 4.000; barras (3 hastes) 3.000; chapa (1 peça) 5.000.
- **Custo-benefício do vídeo:** cai de alto para médio: os sprites de tábua, barra e chapa na parede do fundo já estão extraídos, e objetos, clipes, zumbis e cenário estão aprovados.

## Decupagem
### T0 · gancho
| campo | decisão | motivo |
|---|---|---|
| fala | Quatro tábuas seguram mais que barra de metal. | gancho do vídeo |
| lugar | `cenario.casaDentro`, parede do fundo: janela A (4 tábuas) e janela B (barras) | o resultado aparece primeiro |
| luz | 18 h 30 fixa; sol baixo a oeste; laranja; sombra longa; `objeto.lantern_hurricane` aceso na mesa | uma luz só; dá para ver o lado de fora |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_Denim`, `jogo:Shoes_WorkBoots`, `jogo:Gloves_LeatherGloves` | traje de obra do jogo (ConstructionWorker): conta a atividade sem fala |
| mão | vazia: mostra as janelas | nada na mão que não seja usado |
| animação | `animacao.s_idle` → `animacao.s_thumbsup` em "mais" | aprova a tábua |
| animais | `zumbi.00` lá fora na janela A, `zumbi.01` na janela B, `animacao.z_doorbang` | diz para que serve a barricada |
| objetos | janela A com `jogo:carpentry_01_15`; janela B com `jogo:constructedobjects_01_53` | os sprites de barricada do próprio jogo |
| chão | madeira da sala; grama e cerca lá fora | é o piso da casa |
| câmera | aberto do alto na sala por 1,5 s → desce até as duas janelas | mostra o lugar antes do assunto |
| transição | corte (da abertura) | lugar novo |
| duração | ≈ 3,5 s | estimada; a voz define |
| som | `som.jogo_b42_object_barricade_plank_hit_01_ogg`* | a batida no quadro do golpe |
| modal | B · `cel` 4 TÁBUAS > BARRA, em "mais" | a promessa; o número forte fica para T5 |
| fato | barr-tabuas-soma | soma das quatro |

### T1 · a barricada gasta
| campo | decisão | motivo |
|---|---|---|
| fala | Zumbi bate, a barricada gasta. Zerou, ele entra. | como o sistema funciona |
| lugar | `cenario.casaDentro`, parede do fundo: janela A | é onde o zumbi bate |
| luz | 18 h 30 fixa; sol baixo a oeste; laranja; sombra longa; `objeto.lantern_hurricane` aceso na mesa | uma luz só; dá para ver o lado de fora |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_Denim`, `jogo:Shoes_WorkBoots`, `jogo:Gloves_LeatherGloves` | traje de obra do jogo (ConstructionWorker): conta a atividade sem fala |
| mão | vazia: recua | nada na mão que não seja usado |
| animação | `animacao.s_idle` → `animacao.s_emotestop` em "Zerou" | alerta |
| animais | `zumbi.00`, `animacao.z_doorbang`, visto pelo vão | é quem gasta a barricada |
| objetos | janela A com `jogo:carpentry_01_15` | a barricada que apanha |
| chão | madeira da sala; grama e cerca lá fora | é o piso da casa |
| câmera | plano médio, por cima do ombro, na janela | o golpe é o assunto |
| transição | deslocamento: um passo atrás a partir de T0 | reage à batida |
| duração | ≈ 4 s | estimada; a voz define |
| som | `som.jogo_b42_object_barricade_plank_hit_03_ogg`* e `som.jogo_b42_zombie_vocal_b_aggro_v2_01_ogg`* | batida e zumbi |
| modal | B · bloco ZUMBI BATENDO: barra VIDA em "gasta" + ZEROU: ELE ENTRA | mostra o gasto sem número |
| fato | barr-vida | zumbi bate e gasta |

### T2 · o que a tábua pede
| campo | decisão | motivo |
|---|---|---|
| fala | Pra tábua: martelo na mão, uma tábua e dois pregos. | o custo da tábua |
| lugar | `cenario.casaDentro`, parede do fundo: janela A sem tábuas, mesa ao lado | começo da barricada |
| luz | 18 h 30 fixa; sol baixo a oeste; laranja; sombra longa; `objeto.lantern_hurricane` aceso na mesa | uma luz só; dá para ver o lado de fora |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_Denim`, `jogo:Shoes_WorkBoots`, `jogo:Gloves_LeatherGloves` | traje de obra do jogo (ConstructionWorker): conta a atividade sem fala |
| mão | `objeto.w_hammer` na direita, `objeto.plank` na esquerda | é como o jogo equipa a ação |
| animação | `animacao.s_idle`, martelo erguido em "martelo" | mostra o que precisa ter na mão |
| animais | nenhum: o assunto é a obra | nada tira o olho da janela |
| objetos | `objeto.nails` e `objeto.nailsbox` na mesa, `objeto.hammerforged` e `objeto.clubhammer` ao lado | os pregos e a família de martelos |
| chão | madeira da sala; grama e cerca lá fora | é o piso da casa |
| câmera | perto: mesa e mãos | ilustra os itens |
| transição | corte (volta no tempo) | a janela volta a ficar livre |
| duração | ≈ 4 s | estimada; a voz define |
| som | `som.casa_e_construcao_pz_hammer_wav`* | o martelo na mão |
| modal | B · `Q.receita` 1 Tábua + 2 Pregos (Martelo) + bloco PRATICIDADE: só martelo, não pede maçarico | ingredientes e ferramenta |
| fato | barr-ferr, barr-custo-tabua | martelo, tábua e pregos |

### T3 · prega as quatro
| campo | decisão | motivo |
|---|---|---|
| fala | Cada uma vale mil, e cabem quatro por lado. | quanto cada uma vale |
| lugar | `cenario.casaDentro`, parede do fundo: janela A | a obra aparece onde fica |
| luz | 18 h 30 fixa; sol baixo a oeste; laranja; sombra longa; `objeto.lantern_hurricane` aceso na mesa | uma luz só; dá para ver o lado de fora |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_Denim`, `jogo:Shoes_WorkBoots`, `jogo:Gloves_LeatherGloves` | traje de obra do jogo (ConstructionWorker): conta a atividade sem fala |
| mão | `objeto.w_hammer` e `objeto.plank` | a ação do jogo |
| animação | `animacao.s_hammer` | é a animação Build da barricada |
| animais | nenhum: o assunto é a obra | nada tira o olho da janela |
| objetos | a janela A ganha 1 a 4 tábuas (`jogo:carpentry_01_9`, `jogo:carpentry_01_11`, `jogo:carpentry_01_13`, `jogo:carpentry_01_15`) | cada martelada fecha um pedaço |
| chão | madeira da sala; grama e cerca lá fora | é o piso da casa |
| câmera | plano médio de lado, chegando na janela | as tábuas e o braço inteiros |
| transição | passagem: ergue a tábua até a janela | da mão para a parede |
| duração | ≈ 4,5 s | estimada; a voz define |
| som | `som.casa_e_construcao_hammernail_wav`* 4 vezes | uma por tábua |
| modal | B · contador 1.000 → 4.000 (até 4) + PREGUE UMA A UMA | o número sobe com a obra |
| fato | barr-resistencia | 1.000 cada, até 4 |

### T4 · uma por vez
| campo | decisão | motivo |
|---|---|---|
| fala | O zumbi quebra uma por vez: acabou a de fora, a próxima segura. | por que quatro somam |
| lugar | `cenario.casaDentro`, parede do fundo: janela A | a mesma barricada, agora apanhando |
| luz | 18 h 30 fixa; sol baixo a oeste; laranja; sombra longa; `objeto.lantern_hurricane` aceso na mesa | uma luz só; dá para ver o lado de fora |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_Denim`, `jogo:Shoes_WorkBoots`, `jogo:Gloves_LeatherGloves` | traje de obra do jogo (ConstructionWorker): conta a atividade sem fala |
| mão | `objeto.w_hammer` baixado | acabou de pregar |
| animação | `animacao.s_idle` → `animacao.s_emoteno` em "quebra" | reage à tábua que cai |
| animais | `zumbi.00`, `animacao.z_doorbang` | é quem quebra |
| objetos | tábuas 4 → 3; `objeto.plank_broken` cai no chão | sobram 3 até a T11 |
| chão | madeira da sala; grama e cerca lá fora | é o piso da casa |
| câmera | perto, de dentro, na janela | a tábua que cai se vê sem sair da casa |
| transição | corte (passa o tempo) | o zumbi chegou |
| duração | ≈ 4,5 s | estimada; a voz define |
| som | `som.jogo_b42_object_barricade_plank_break_01_ogg`* | no quadro em que cai |
| modal | B · bloco GASTA UMA POR VEZ: 4 → 3 + AS 3 AINDA VALEM 3.000 | conta as que sobram |
| fato | barr-tabuas-soma | gasta uma por vez |

### T5 · quatro contra barra
| campo | decisão | motivo |
|---|---|---|
| fala | Então quatro tábuas dão quatro mil. A barra de metal, três mil. | a virada |
| lugar | `cenario.casaDentro`, parede do fundo: entre a janela A e a janela B | os dois lado a lado |
| luz | 18 h 30 fixa; sol baixo a oeste; laranja; sombra longa; `objeto.lantern_hurricane` aceso na mesa | uma luz só; dá para ver o lado de fora |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_Denim`, `jogo:Shoes_WorkBoots`, `jogo:Gloves_LeatherGloves` | traje de obra do jogo (ConstructionWorker): conta a atividade sem fala |
| mão | vazia: compara | nada na mão que não seja usado |
| animação | `animacao.s_idle` → `animacao.s_emoteclap` em "quatro mil" | comemora o número |
| animais | nenhum: o assunto é a comparação | quadro limpo |
| objetos | janela A (3 tábuas) e janela B (barras) | o estado em que ficaram |
| chão | madeira da sala; grama e cerca lá fora | é o piso da casa |
| câmera | aberto e simétrico | comparação se lê no aberto |
| transição | deslocamento: anda para entre as janelas | vai até a comparação |
| duração | ≈ 4,5 s | estimada; a voz define |
| som | `som.casa_e_construcao_hammernail_wav`* uma vez, no número | marca a virada |
| modal | A · bloco CUSTO-BENEFÍCIO: 4 TÁBUAS 4.000 × BARRA 3.000 + TÁBUA: MAIS VIDA, SEM SOLDA | o número que se repete |
| fato | barr-resistencia, barr-tabuas-soma | os dois valores |

### T6 · o que a barra pede
| campo | decisão | motivo |
|---|---|---|
| fala | E a barra pede maçarico de solda e três hastes de aço. | o custo da barra |
| lugar | `cenario.casaDentro`, parede do fundo: janela B sem barras | a solda aparece onde fica |
| luz | 18 h 30 fixa; sol baixo a oeste; laranja; sombra longa; `objeto.lantern_hurricane` aceso na mesa | uma luz só; dá para ver o lado de fora |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_Denim`, `jogo:Shoes_WorkBoots`, `jogo:Gloves_LeatherGloves`, `jogo:Glasses_SafetyGoggles` | mesmo traje, com os óculos do conjunto; o jogo não exige máscara |
| mão | `objeto.w_blowtorch` na direita, `objeto.steelrod` na esquerda | é como o jogo equipa a ação |
| animação | `animacao.s_blowtorch` (Bob_IdleBlowtorch_High) | é a animação da barricada de metal |
| animais | nenhum: o assunto é a obra | nada tira o olho da janela |
| objetos | 3 `objeto.steelrod` na mesa; as barras `jogo:constructedobjects_01_53` se firmam no fim | o material e o resultado |
| chão | madeira da sala; grama e cerca lá fora | é o piso da casa |
| câmera | perto, de lado, nas faíscas | ilustra a solda |
| transição | corte (volta no tempo) | a janela volta a ficar livre |
| duração | ≈ 4 s | estimada; a voz define |
| som | `som.jogo_b42_player_crafting_welding_loop_01_ogg`* | a solda |
| modal | B · `Q.receita` 3 Haste de Aço (Maçarico de Solda) + bloco O QUE CADA UMA PEDE: 8 pregos × solda | ingredientes e ferramenta |
| fato | barr-custo-metal | 3 hastes e maçarico |

### T7 · a fresta
| campo | decisão | motivo |
|---|---|---|
| fala | A vantagem da barra é a fresta: dá pra ver lá fora. | a vantagem da barra |
| lugar | `cenario.casaDentro`, parede do fundo: janela B | é a barricada que deixa ver |
| luz | 18 h 30 fixa; sol baixo a oeste; laranja; sombra longa; `objeto.lantern_hurricane` aceso na mesa | uma luz só; dá para ver o lado de fora |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_Denim`, `jogo:Shoes_WorkBoots`, `jogo:Gloves_LeatherGloves` | traje de obra do jogo (ConstructionWorker): conta a atividade sem fala |
| mão | vazia: olha | largou o maçarico na mesa |
| animação | `animacao.s_idle` → `animacao.s_emoteyes` em "ver" | confirma |
| animais | `zumbi.01` lá fora, andando (`animacao.z_walk`) | o que se vê pela fresta |
| objetos | janela B com `jogo:constructedobjects_01_53`; `objeto.blowtorch` na mesa | a fresta |
| chão | madeira da sala; grama e cerca lá fora | é o piso da casa |
| câmera | por cima do ombro, chegando nas barras | mostra o que ele vê |
| transição | mistura da solda para o parado | mesma posição |
| duração | ≈ 4 s | estimada; a voz define |
| som | `som.jogo_b42_zombie_vocal_b_aggro_v2_03_ogg`* | o zumbi lá fora |
| modal | B · bloco DÁ PRA VER LÁ FORA: BARRA ✓ e ATÉ 2 TÁBUAS ✓ | a vantagem |
| fato | barr-visao, barr-barras-visao | barras não fecham a vista |

### T8 · a terceira
| campo | decisão | motivo |
|---|---|---|
| fala | Agora a que ganha de todas. | suspense da chapa |
| lugar | `cenario.casaDentro`, parede do fundo: da janela B até a janela C (vazia até aqui) | canto novo |
| luz | 18 h 30 fixa; sol baixo a oeste; laranja; sombra longa; `objeto.lantern_hurricane` aceso na mesa | uma luz só; dá para ver o lado de fora |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_Denim`, `jogo:Shoes_WorkBoots`, `jogo:Gloves_LeatherGloves`, `jogo:Glasses_SafetyGoggles` | mesmo traje, com os óculos do conjunto; o jogo não exige máscara |
| mão | `objeto.metalsheet` | carrega a chapa |
| animação | `animacao.s_walk` | leva a chapa até a janela |
| animais | nenhum: o assunto é a obra | nada tira o olho da janela |
| objetos | `objeto.metalsheet` na mão | o material à vista |
| chão | madeira da sala; grama e cerca lá fora | é o piso da casa |
| câmera | acompanha o passo | deslocamento |
| transição | deslocamento: anda até a janela C | vai até a próxima obra |
| duração | ≈ 2,5 s | estimada; a voz define |
| som | `jogo:passos na madeira` | o andar |
| modal | sem modal: fala sem item, número ou estado | segura o suspense |
| fato | nenhum: transição | sem afirmação |

### T9 · a chapa
| campo | decisão | motivo |
|---|---|---|
| fala | Chapa de metal: cinco mil, com uma só chapa de aço. | o número mais alto |
| lugar | `cenario.casaDentro`, parede do fundo: janela C | a obra aparece onde fica |
| luz | 18 h 30 fixa; sol baixo a oeste; laranja; sombra longa; `objeto.lantern_hurricane` aceso na mesa | uma luz só; dá para ver o lado de fora |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_Denim`, `jogo:Shoes_WorkBoots`, `jogo:Gloves_LeatherGloves`, `jogo:Glasses_SafetyGoggles` | mesmo traje, com os óculos do conjunto; o jogo não exige máscara |
| mão | `objeto.w_blowtorch` e `objeto.metalsheet` | é como o jogo equipa a ação |
| animação | `animacao.s_blowtorch` → `animacao.s_emoteclap` em "cinco mil" | solda e comemora |
| animais | nenhum: o assunto é a obra | nada tira o olho da janela |
| objetos | `jogo:constructedobjects_01_25` se firma na janela C | a chapa do próprio jogo |
| chão | madeira da sala; grama e cerca lá fora | é o piso da casa |
| câmera | baixa, a chapa cobrindo a janela | dá peso à melhor |
| transição | passagem: ergue a chapa até a janela | da mão para a parede |
| duração | ≈ 4,5 s | estimada; a voz define |
| som | `som.jogo_b42_object_barricade_metal_place_01_ogg`* | a chapa assenta |
| modal | A · cartão grande VIDA DE CADA UMA: 1.000 · 3.000 · 4.000 · 5.000 + CHAPA: 5× UMA TÁBUA; segura 2,6 s depois da fala | fecha o ranking |
| fato | barr-resistencia, barr-custo-metal | 5.000 com 1 chapa |

### T10 · o preço da vista
| campo | decisão | motivo |
|---|---|---|
| fala | Só que chapa tapa a vista, igual três tábuas ou mais. | o que se perde |
| lugar | `cenario.casaDentro`, parede do fundo: as três janelas | comparação final |
| luz | 18 h 30 fixa; sol baixo a oeste; laranja; sombra longa; `objeto.lantern_hurricane` aceso na mesa | uma luz só; dá para ver o lado de fora |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_Denim`, `jogo:Shoes_WorkBoots`, `jogo:Gloves_LeatherGloves` | traje de obra do jogo (ConstructionWorker): conta a atividade sem fala |
| mão | vazia: mostra | nada na mão que não seja usado |
| animação | `animacao.s_idle` → `animacao.s_emoteundecided` em "tapa" | tem um porém |
| animais | `zumbi.00`, `zumbi.01` e `zumbi.02` lá fora | só as barras deixam ver o seu |
| objetos | janela A (3 tábuas), B (barras), C (chapa) | as três na mesma tela |
| chão | madeira da sala; grama e cerca lá fora | é o piso da casa |
| câmera | aberto do alto | as três juntas |
| transição | giro de frente para a câmera | fala com quem assiste |
| duração | ≈ 4 s | estimada; a voz define |
| som | `som.jogo_b42_object_barricade_metal_hit_01_ogg`* | zumbi na chapa |
| modal | B · `cel` CHAPA ✕ · 3+ TÁBUAS ✕ · BARRA ✓ + 2 TÁBUAS: 2.000 E AINDA VÊ | quem deixa ver |
| fato | barr-visao | código do jogo |

### T11 · regra e envio
| campo | decisão | motivo |
|---|---|---|
| fala | Sem maçarico, quatro tábuas. Manda pra quem só põe uma. | regra prática |
| lugar | `cenario.casaDentro`, parede do fundo: janela A | fecha onde abriu |
| luz | 18 h 30 fixa; sol baixo a oeste; laranja; sombra longa; `objeto.lantern_hurricane` aceso na mesa | uma luz só; dá para ver o lado de fora |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_Denim`, `jogo:Shoes_WorkBoots`, `jogo:Gloves_LeatherGloves` | traje de obra do jogo (ConstructionWorker): conta a atividade sem fala |
| mão | `objeto.w_hammer` e `objeto.plank` | repõe a que caiu |
| animação | `animacao.s_hammer` → `animacao.s_emotewavehi` em "Manda" | prega a quarta e se despede |
| animais | `zumbi.00` lá fora, `animacao.z_doorbang` | continua batendo |
| objetos | a janela A volta a 4 tábuas (`jogo:carpentry_01_15`) | a regra feita em cena |
| chão | madeira da sala; grama e cerca lá fora | é o piso da casa |
| câmera | perto na tábua → sobe e mostra a sala inteira | a câmera sobe no fim |
| transição | corte | volta à janela A |
| duração | ≈ 4,5 s | estimada; a voz define |
| som | `som.casa_e_construcao_hammernail_wav`* | a última martelada |
| modal | B · bloco CUSTO DE 4 TÁBUAS: 4 tábuas · 8 pregos · 1 martelo = 4.000 + MANDA PRA QUEM SÓ PÕE UMA | o imperativo |
| fato | barr-tabuas-soma | quatro valem 4.000 |

## Voz (ElevenLabs)
Quatro tábuas seguram mais que barra de metal.

Zumbi bate, a barricada gasta. Zerou, ele entra.

Pra tábua: martelo na mão, uma tábua e dois pregos. Cada uma vale mil, e cabem quatro por lado. O zumbi quebra uma por vez: acabou a de fora, a próxima segura. Então quatro tábuas dão quatro mil. A barra de metal, três mil.

E a barra pede maçarico de solda e três hastes de aço. A vantagem da barra é a fresta: dá pra ver lá fora.

Agora a que ganha de todas. Chapa de metal: cinco mil, com uma só chapa de aço. Só que chapa tapa a vista, igual três tábuas ou mais.

Sem maçarico, quatro tábuas. Manda pra quem só põe uma.

## Cuidados
- Números só os de `barr-resistencia` e a soma. Nada de tempo de ação nem de XP.
- "Três hastes": o menu chama "Barras de Metal"; o item é **Haste de Aço**. A modal mostra o nome do item.
- A barra de metal e a chapa não vão numa janela que já tem barricada do mesmo lado: por isso são três janelas.

## Precisa do ok do Jose
- Números na tela (o EP17 foi sem números; `barr-ordem` ainda diz "sem números"), o cenário com três janelas e música.
- Sons marcados com * (nenhum som do catálogo está aprovado).
