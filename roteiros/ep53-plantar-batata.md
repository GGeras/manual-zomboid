---
ep: 53
tema: Batata: uma na terra vira até nove
responsavel: bruno
status: rascunho
nicho: Horta e plantio
build: B42.22
fatos: [sem-proprio, sem-inteiro, sem-uma, agr-mes-batata, bat-meses, agr-fora-do-mes, bat-agua, agr-chuva, agr-mato-dobro, bat-colheita, cons-vegetais]
luz: o relógio do jogo (sol, cor e sombra juntos), de 8 h a 18 h; lampião apagado; na cozinha, luz da janela
acao: arar (s_dig_trowel), semear abaixado (s_lootlow) e regar (s_water_waterincan)
destaque: nível A em T0 (1 batata → até 9, verde) e T9 (280 dias, verde)
variacoes: objeto.potato_groundrotten, vegetacao.plantio_Potatoes, objeto.gardenbasket_ground, animal.hen
tomadas: aprovadas 17/12 (Bruno)
---

# EP53 — Batata · ROTEIRO v5 (rascunho, 17/12/2026: decupagem pelas regras R1–R12)

Formato: `canal/processo/17-roteiro-profissional.md` (receita do v1). v4 em `versoes/ep53-plantar-batata.v4.md`.

**Gancho:** "Uma batata na terra pode virar nove."
**Virada (capa):** 1 → 9.
**Regra prática:** plante em março, cuide da água e separe umas cruas.

**Lugar:** `horta` do Sandbox (`projeto/assets/sandbox/horta.cena.json`): canteiro de batata, bancada de mudas, galinhas e a casa com cozinha.
**Elenco:** `PZ.SOBREVIVENTE`, sem mochila, com o traje Farmer do jogo (R4).

## Revisão
- **Conteúdo passado:** EP28 (meses, água, mato), EP34 (planta a própria batata), EP48 (repolho, semente). O v3 repetia o EP34 e tinha um número só; o v4 é o **ciclo completo de uma batata**, com colheita (inédita).
- **Craft:** não há receita; o "kit de plantio" entra como receita lateral (colher de pedreiro, regador, 1 batata).
- **Custo-benefício do vídeo:** `horta` e catálogo prontos. Novo só: conferir os estágios de `plantio_Potatoes` e prender o item na mão. Montar no mesmo lote do EP48.
- **Custo-benefício no jogo:** gasta 1 batata e água; devolve 3 a 4, até 9 com a planta saudável.

## Decupagem
### T0 · uma vira nove
| campo | decisão | motivo |
|---|---|---|
| fala | Uma batata na terra pode virar nove. | gancho do vídeo |
| lugar | `cenario.horta`, canteiro de batata maduro | o resultado aparece primeiro |
| luz | 8 h; sol baixo a leste; quente; sombra longa; lampião apagado | manhã de colheita |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Shoes_Wellies`, `jogo:Hat_StrawHat` (cabelo de chapéu) | traje "Farmer" do jogo: diz que é dia de roça |
| mão | `objeto.potato_ground` (é o modelo de mão da Batata no jogo) | é o "uma" da frase |
| animação | `animacao.s_idle` → `animacao.s_thumbsup` em "nove" | mostra a batata e aprova |
| animais | `animal.hen` e `animal.rooster` no terreiro, de lado, inteiras no plano aberto | roça viva, sem tirar o assunto |
| objetos | 16 `vegetacao.plantio_Potatoes` maduros; `objeto.gardenbasket_ground` cheia de `objeto.potato_ground` | o "nove" já está à vista |
| chão | terra escura no canteiro, terra batida no caminho, capim nas bordas | área rural, sem piso de madeira |
| câmera | aberto do alto (horta inteira) → desce e fecha na batata na mão | mostra o lugar antes do assunto |
| transição | corte (da abertura) | lugar novo |
| duração | ≈ 3,1 s (estimada; a voz define) | sem voz gravada ainda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg` | manhã no campo |
| modal | A · `cel` 1 `objeto.potato_ground` → ATÉ 9, em "nove" | o número do vídeo |
| fato | bat-colheita | até 9 com a planta saudável |

### T1 · arar o quadrado
| campo | decisão | motivo |
|---|---|---|
| fala | Não precisa de semente: a própria batata vai pra terra. | o começo do ciclo |
| lugar | `cenario.horta`, canteiro de batata vazio, dia do plantio | volta ao começo |
| luz | 8 h 30; sol a leste; clara; sombra longa; lampião apagado | outro dia, de manhã |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Shoes_Wellies`, `jogo:Hat_StrawHat` (cabelo de chapéu) | traje "Farmer" do jogo: diz que é dia de roça |
| mão | `objeto.trowel` (Pá de Jardinagem na mão) | é o que abre o sulco |
| animação | `animacao.s_dig_trowel` | é a animação de arar do jogo com a pá pequena |
| animais | nenhum: o assunto é o sulco | quadro fechado no chão |
| objetos | sulco aparece no quadrado; `objeto.potato_ground` no chão ao lado | no jogo se ara antes de plantar |
| chão | terra escura no canteiro, terra batida no caminho, capim nas bordas | área rural, sem piso de madeira |
| câmera | perto, rente à terra, personagem de lado | ilustra a ação |
| transição | corte (volta no tempo) | do colhido para o vazio |
| duração | ≈ 4,5 s (estimada; a voz define) | sem voz gravada ainda |
| som | `jogo:DigFurrowWithTrowel` | som de arar do jogo |
| modal | B · `cel` BATATA = MUDA | sem saco de semente |
| fato | sem-proprio | planta-se o próprio alimento |

### T2 · só inteira
| campo | decisão | motivo |
|---|---|---|
| fala | Só inteira: podre, cozida ou queimada não serve. | o que não serve |
| lugar | `cenario.horta`, canteiro de batata, ao lado da bancada de mudas | separar antes de plantar |
| luz | 8 h 45; sol a leste; clara; sombra média; lampião apagado | mesma manhã |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Shoes_Wellies`, `jogo:Hat_StrawHat` (cabelo de chapéu) | traje "Farmer" do jogo: diz que é dia de roça |
| mão | `objeto.potato_ground` (é o modelo de mão da Batata no jogo) | a boa fica na mão |
| animação | `animacao.s_emoteno` em "não serve" | nega as estragadas |
| animais | nenhum: o assunto é a batata | comparação limpa |
| objetos | `objeto.potato_ground` e `objeto.potato_groundrotten` em cima da bancada 3D (`movel.carpentry_02_54`) | a boa e a podre lado a lado |
| chão | terra escura no canteiro, terra batida no caminho, capim nas bordas | área rural, sem piso de madeira |
| câmera | de cima, fechado na bancada | as duas legíveis |
| transição | passagem (levanta e anda até a bancada) | mesmo lugar |
| duração | ≈ 4,0 s (estimada; a voz define) | sem voz gravada ainda |
| som | pássaros | ambiente |
| modal | B · `fila` inteira ✓ · podre ✕ · cozida ✕ · queimada ✕ (cozida e queimada só em ícone) | não há malha de batata cozida ou queimada |
| fato | sem-inteiro | inteira, não podre, não cozida, não queimada |

### T3 · uma por quadrado
| campo | decisão | motivo |
|---|---|---|
| fala | Cada quadrado gasta uma. | o gasto |
| lugar | `cenario.horta`, canteiro de batata arado | planta-se no sulco |
| luz | 9 h; sol a leste; clara; sombra média; lampião apagado | mesma manhã |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Shoes_Wellies`, `jogo:Hat_StrawHat` (cabelo de chapéu) | traje "Farmer" do jogo: diz que é dia de roça |
| mão | `objeto.potato_ground` (é o modelo de mão da Batata no jogo) | é o que vai para a terra |
| animação | `animacao.s_lootlow` | semear no jogo é a animação de pegar, abaixado |
| animais | nenhum: o assunto é o quadrado | quadro fechado |
| objetos | o muda `vegetacao.plantio_Potatoes` (1º estágio) surge quadrado a quadrado | um gasto por quadrado |
| chão | terra escura no canteiro, terra batida no caminho, capim nas bordas | área rural, sem piso de madeira |
| câmera | média do alto, a fileira inteira | dá para contar os quadrados |
| transição | mistura (agacha) | mesma ação continua |
| duração | ≈ 2,1 s (estimada; a voz define) | sem voz gravada ainda |
| som | `jogo:SowSeeds` | som de semear do jogo |
| modal | C · `receita` 1 batata → 1 quadrado | proporção |
| fato | sem-uma | 1 por quadrado |

### T4 · o mês certo
| campo | decisão | motivo |
|---|---|---|
| fala | Mas olha o mês: fevereiro a abril. Março pode render mais. | o calendário |
| lugar | `cenario.horta`, canteiro de batata plantado | a fileira pronta |
| luz | 10 h; sol subindo; branca; sombra curta; lampião apagado | o dia andou |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Shoes_Wellies`, `jogo:Hat_StrawHat` (cabelo de chapéu) | traje "Farmer" do jogo: diz que é dia de roça |
| mão | vazia: está olhando a fileira | nada na mão que não seja usado |
| animação | `animacao.s_idle` → `animacao.s_thumbsup` em "Março" | aponta o melhor mês |
| animais | `animal.hen` ao fundo, de lado | vida no plano aberto |
| objetos | mudas; `objeto.compostbag` e `objeto.wateringcanground` junto da bancada | apoio da horta |
| chão | terra escura no canteiro, terra batida no caminho, capim nas bordas | área rural, sem piso de madeira |
| câmera | abre um pouco, bancada ao fundo | respiro entre as ações |
| transição | levanta | terminou de plantar |
| duração | ≈ 4,8 s (estimada; a voz define) | sem voz gravada ainda |
| som | pássaros | ambiente |
| modal | B · `dias` 12 meses: fev–abr acendem, março em verde | calendário na própria modal |
| fato | agr-mes-batata, bat-meses | fevereiro a abril, março melhor |

### T5 · risco e condenada
| campo | decisão | motivo |
|---|---|---|
| fala | Abril é arriscado, e fora da época a planta já nasce condenada. | o risco |
| lugar | `cenario.horta`, canteiro de batata, junto de uma muda | onde o erro aparece |
| luz | 11 h; sol alto; branca; sombra curta; lampião apagado | o dia andou |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Shoes_Wellies`, `jogo:Hat_StrawHat` (cabelo de chapéu) | traje "Farmer" do jogo: diz que é dia de roça |
| mão | vazia: reage | nada na mão que não seja usado |
| animação | `animacao.s_emoteshrug` → `animacao.s_emoteno` em "condenada" | dúvida e negativa |
| animais | nenhum: o assunto é a muda | quadro fechado |
| objetos | `vegetacao.plantio_Potatoes` 1º estágio, aparência normal | no jogo a muda condenada não muda de cara ao nascer |
| chão | terra escura no canteiro, terra batida no caminho, capim nas bordas | área rural, sem piso de madeira |
| câmera | fechado na muda e no personagem de lado | foco no risco |
| transição | mistura | mesmo lugar |
| duração | ≈ 5,1 s (estimada; a voz define) | sem voz gravada ainda |
| som | pássaros | ambiente |
| modal | B · `dias`: abril em vermelho, fora de fev–abr ✕ | mesma modal, outro destaque |
| fato | bat-meses, agr-fora-do-mes | risco em abril; fora do mês nasce condenada |

### T6 · água e chuva
| campo | decisão | motivo |
|---|---|---|
| fala | Depois é água: do plantio até a muda crescer, setenta. Daí em diante, sessenta. Chuva ajuda. | o cuidado |
| lugar | `cenario.horta`, canteiro de batata brotado | planta em crescimento |
| luz | 14 h → 16 h; sol cruza para oeste; fecha com nuvem na chuva; sombra gira e some | passam os dias; sol e sombra andam juntos |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Shoes_Wellies`, `jogo:Hat_StrawHat` (cabelo de chapéu) | traje "Farmer" do jogo: diz que é dia de roça |
| mão | `objeto.wateringcan` (Regador na mão) | é o item de regar |
| animação | `animacao.s_water_waterincan` | é a animação de regar do jogo com o regador |
| animais | nenhum: o assunto é a água | quadro fechado |
| objetos | `vegetacao.plantio_Potatoes` estágio médio; `objeto.bucket_ground` | mostra que cresceu |
| chão | terra escura no canteiro, terra batida no caminho, capim nas bordas | área rural, sem piso de madeira |
| câmera | perto do regador → abre na chuva | a chuva se vê no aberto |
| transição | corte (passa o tempo) | muda estágio e hora |
| duração | ≈ 5,1 s (estimada; a voz define) | sem voz gravada ainda |
| som | `jogo:WaterCrops` e `som.ambiente_e_clima_rain_ogg` em "Chuva" | causa e efeito |
| modal | B · `barra` 70 do plantio até crescer · 60 daí em diante, e gota em "Chuva" | os dois níveis |
| fato | bat-agua, agr-chuva | níveis e chuva |

### T7 · o mato
| campo | decisão | motivo |
|---|---|---|
| fala | Arranca o mato. Ele dobra o estrago, ainda mais numa planta condenada. | o outro cuidado |
| lugar | `cenario.horta`, canteiro de batata com mato em um quadrado | onde o mato aparece |
| luz | 16 h; sol a oeste; dourada; sombra média; lampião apagado | depois da chuva |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Shoes_Wellies`, `jogo:Hat_StrawHat` (cabelo de chapéu) | traje "Farmer" do jogo: diz que é dia de roça |
| mão | vazia: arranca com a mão | o jogo não põe item na mão |
| animação | `animacao.s_lootlow` | arrancar mato no jogo é abaixado, sem ferramenta |
| animais | nenhum: o assunto é o mato | quadro fechado |
| objetos | `vegetacao.d_plants_1` no quadrado, some quando ele arranca | o antes e o depois |
| chão | terra escura no canteiro, terra batida no caminho, capim nas bordas | área rural, sem piso de madeira |
| câmera | fechado no quadrado, personagem de lado | ilustra a ação |
| transição | passagem (dá um passo) | quadrado vizinho |
| duração | ≈ 5,7 s (estimada; a voz define) | sem voz gravada ainda |
| som | `jogo:RemovePlant` | som do jogo |
| modal | C · `cel` MATO = DANO ×2 | o dobro |
| fato | agr-mato-dobro | dobra a perda de saúde |

### T8 · colheita
| campo | decisão | motivo |
|---|---|---|
| fala | E colhe: de três a quatro por pé. Planta bem saudável, até nove. | a virada volta |
| lugar | `cenario.horta`, canteiro de batata maduro | mesmo quadro do gancho |
| luz | 8 h; sol baixo a leste; quente; sombra longa; lampião apagado | manhã de colheita, como em T0 |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Shoes_Wellies`, `jogo:Hat_StrawHat` (cabelo de chapéu) | traje "Farmer" do jogo: diz que é dia de roça |
| mão | `objeto.potato_ground` (é o modelo de mão da Batata no jogo) | sai da terra |
| animação | `animacao.s_lootlow` → `animacao.s_emoteclap` em "nove" | colhe e comemora |
| animais | `animal.hen` ao fundo, de lado | vida no plano aberto |
| objetos | `objeto.potato_ground` entrando um a um na `objeto.gardenbasket_ground`, de 3 até 9 | a contagem se vê |
| chão | terra escura no canteiro, terra batida no caminho, capim nas bordas | área rural, sem piso de madeira |
| câmera | baixa na cesta → abre no canteiro | conta e depois mostra o todo |
| transição | corte (passa o tempo) | do cuidado à colheita |
| duração | ≈ 5,2 s (estimada; a voz define) | sem voz gravada ainda |
| som | `jogo:HarvestCrops` | som de colher do jogo |
| modal | B · `cel` contador 3 → 9 | o número subindo |
| fato | bat-colheita | 3 a 4, até 9 |

### T9 · estoque
| campo | decisão | motivo |
|---|---|---|
| fala | Guarda umas cruas. Ela só apodrece em duzentos e oitenta dias. | o estoque |
| lugar | cozinha da casa da `cenario.horta` (bancada, fogão e geladeira já no mapa) | mesmo lugar e mesmo nicho |
| luz | 17 h; sol a oeste entrando pela janela; quente; sombra longa | fim do dia, dentro de casa |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Shoes_Wellies`, `jogo:Hat_StrawHat` (cabelo de chapéu) | traje "Farmer" do jogo: diz que é dia de roça |
| mão | `objeto.potato_ground` (é o modelo de mão da Batata no jogo) | guarda na bancada |
| animação | `animacao.s_lootmid` → `animacao.s_emoteyes` no fim | põe na bancada e confirma |
| animais | nenhum: interior | bicho não entra em casa |
| objetos | 3 `objeto.potato_ground` no tampo de `movel.fixtures_counters_01_13` 3D; `movel.appliances_refrigeration_01_28` | coisa em cima de móvel pede móvel 3D |
| chão | piso da casa do mapa | interior |
| câmera | média → fecha na bancada | as três legíveis |
| transição | corte (muda o lugar) | da horta para a cozinha |
| duração | ≈ 5,1 s (estimada; a voz define) | sem voz gravada ainda |
| som | `som.portas_e_janelas_wooddoorcreaks_ogg` na entrada | entrou em casa |
| modal | A · `barra` CRUA 280 DIAS (fresca 28) | o segundo número do vídeo |
| fato | cons-vegetais | batata 28/280 |

### T10 · fecho
| campo | decisão | motivo |
|---|---|---|
| fala | Planta com quem joga com você: manda este vídeo. | chamada |
| lugar | `cenario.horta`, canteiro de batata maduro | fecha onde abriu |
| luz | 18 h; sol baixo a oeste; laranja; sombra longa; lampião apagado | o dia termina |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Shoes_Wellies`, `jogo:Hat_StrawHat` (cabelo de chapéu) | traje "Farmer" do jogo: diz que é dia de roça |
| mão | vazia: acena | nada na mão |
| animação | `animacao.s_emotewavehi` | despede |
| animais | `animal.hen`, `animal.rooster` e `animal.chick` no terreiro, inteiros no aberto | a roça toda |
| objetos | cesta cheia; canteiro maduro | a recompensa |
| chão | terra escura no canteiro, terra batida no caminho, capim nas bordas | área rural, sem piso de madeira |
| câmera | fechado no personagem → sobe até a horta inteira | a câmera sobe no fim |
| transição | giro (volta a ele) | do interior para fora, de frente |
| duração | ≈ 4,0 s (estimada; a voz define) | sem voz gravada ainda |
| som | pássaros, saindo | fecho |
| modal | C · `frase` PLANTE EM MARÇO | a regra prática |
| fato | nenhum: regra prática e chamada | sem número novo |

## O que a revisão de 17/12 mudou (v4 → v5)
| onde | antes | agora | por quê |
|---|---|---|---|
| T2 (texto) | só a podre, a cozida e a queimada não servem | só inteira: podre, cozida ou queimada não serve | o jogo também recusa batata pela metade (`predicateGoodSeed`) |
| T7 (texto) | numa condenada, ele dobra o estrago | dobra sempre; na condenada soma | `agr-mato-dobro` |
| T1, T3 | uma ação de plantar | arar com a pá e depois semear abaixado | é a ordem do jogo (R6) |
| T9 | `casaDentro` | cozinha da própria `horta` | o cenário tem de ser do nicho |
| destaque | modais A em 0, 8 e 9 | A só em 0 e 9 | limite de 2 |

## Montagem (17/12: cena com voz provisória)
- Sons do jogo trazidos: cavar com a pá, semear e colher. Regar usa `waterSplash` e arrancar usa `bushes1` (o banco não tem amostra com esses nomes).
- Pá e regador na mão: malha de mão crua do jogo (`add_armas_mao.py`); o item do catálogo vem na posição de chão.

## Tamanho dos objetos (revisão 17/12)
Regra do jogo: maior lado = malha × `Lcl Scaling` do FBX × `scale` do model × 1,94. Antes os tamanhos eram a olho.

| objeto | antes | agora |
|---|---|---|
| batata (mão, bancada, balcão, chão, cesta) | 15 a 30 cm, em pé | 23 cm, deitada |
| cesta | 62 cm | 50 cm |
| balde | 42 cm | 34 cm |
| regador no chão | 50 cm | 92 cm |
| saco de composto | 60 cm | 50 cm |
| pá e regador na mão | 51 e 89 cm | iguais (já eram os do jogo) |

Os objetos 3D do mapa `horta` (potes, tábua, lampião, sacos, cestos, tigelas etc.) estão no tamanho do jogo. Correção de 17/12: a primeira passada contou a escala 1,94 duas vezes (balde e potes quase o dobro). Potes e batatas no meio do tampo do balcão. Ferramentas do mapa já estavam certas. O mato voltou ao tamanho do sprite do jogo.

## Duração dos takes (17/12)
A última informação de cada modal fica ~2 s na tela antes do corte. Alongados: T0, T1, T2, T3, T4, T6, T8 e T9 (vídeo: 51,7 → 56,8 s de fala).

## O que ficou fraco (quadros contra a tabela)
| tomada | fraco |
|---|---|
| T0, T10 | galinha, galo e pintinho pequenos no plano aberto e dentro do cercado, não no terreiro; no fechado ficam na borda ou atrás da modal |
| T2 | câmera média, não de cima e fechada; a batata na mão quase não se lê |
| T3 | personagem pequeno (plano da fileira) |
| T4 | bancada na borda do quadro |
| T5 | personagem de frente e médio, não de lado e fechado na muda |
| T8 | as palmas acontecem com a câmera já abrindo |
| T9 | só a bancada aparece: sem geladeira nem fogão no quadro |
| geral | terra escura: campo com pouco contraste; o mapa `horta` tem objetos de móvel sem apoio que a inspeção acusa (revisão do Sandbox pendente) |

## Voz (ElevenLabs)
Uma batata na terra pode virar nove.

Não precisa de semente: a própria batata vai pra terra. Só inteira: podre, cozida ou queimada não serve. Cada quadrado gasta uma.

Mas olha o mês: fevereiro a abril. Março pode render mais. Abril é arriscado, e fora da época a planta já nasce condenada.

Depois é água: do plantio até a muda crescer, setenta. Daí em diante, sessenta. Chuva ajuda. Arranca o mato. Ele dobra o estrago, ainda mais numa planta condenada.

E colhe: de três a quatro por pé. Planta bem saudável, até nove. Guarda umas cruas. Ela só apodrece em duzentos e oitenta dias. Planta com quem joga com você: manda este vídeo.

## Cuidados
- "Até nove" pede saúde alta; não dizer que é o normal. Com a colheita extra pode passar: não citar.
- "Cozida e queimada": nas modais, só itens de batata que o catálogo tem; sem item certo, ícone com ✕.

## Precisa do ok do Jose
- Ângulo novo e sobreposição leve com EP34/EP48 (a muda é a própria batata).
- Traje Farmer no personagem (R4) no lugar do visual fixo (`CLAUDE.md` 4.3).
- Sandbox `horta` (mapa de 15/12, revisão dele pendente).
- Itens não aprovados (`*`) e música.
