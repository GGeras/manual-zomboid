---
ep: 67
tema: Calendário da horta (o mês certo, o de risco e o mês que mata)
responsavel: bruno
status: validado
nicho: Horta e plantio
build: B42.22
fatos: [agr-meses-plantio, agr-mes-batata, agr-inicio-julho, agr-mes-ruim-mata, agr-mes-ruim-excecao, agr-batata-mes-ruim, agr-menu-sem-aviso, agr-pacotes-epoca, agr-mes-rabanete, agr-melhor-mes-saude, agr-risco-sorteio]
luz: fim de tarde na horta (16 h → 18 h 03), exterior, só sol baixo a oeste; quente até 17 h 12, dourado a partir da T6
estacao: verão (T0–T8: o jogo padrão começa em 9 de julho); T9 e T10 em primavera, com passagem declarada
acao: arar, semear e regar (DigTrowel → Lua:ISSeedActionNew → Pour:wateringcan)
destaque: nível A em T0 (julho → agosto: morta) e T7 (mês ruim), vermelho; o resto B/C em verde-broto
variacoes: vegetacao.plantio_Radishes_2, vegetacao.plantio_Potatoes_2, vegetacao.plantio_Potatoes_5, vegetacao.plantio_Carrots_3
tomadas: aguardando — revisor-roteiro SEM ACHADO em 22/12 (11 tomadas, T0–T10); falta conferir_roteiro.py, que roda com o cfg
---

# EP67 — A batata de julho morre em agosto · ROTEIRO v1

**Gancho:** "O jogo começa em julho. Plantou batata? Em agosto ela já está morta."
**Virada (capa):** o mês ruim mata em menos de 2 dias
**Regra prática:** em julho, plante rabanete e guarde a batata para março.
**Duração:** 167 palavras ÷ 2,6 = 64,2 s, + 9,6 s de pausas = 73,8 s; 11 tomadas.

## Por que este ângulo
- Já dito e fora daqui: EP12 (plante no mês certo, água, míldio), EP28 (lista de meses, planta condenada, mato, inverno), EP34 (sementes do fruto), EP48 (pacote com 5 sementes, repolho), EP53 (batata em março, colheita), EP56 (composto e minhoca).
- Novo: o jogo começa em **julho**, e isso já decide o que plantar; o menu não avisa; o **mês ruim mata até planta plantada na época certa**, em horas; o mês de risco é um sorteio.
- Do EP48 volta só "leia o pacote", porque é a resposta de como descobrir a época.
- Repetição de hora evitada: EP53 foi manhã no canteiro de batata; EP56 terminou no fim da tarde na composteira. Aqui é só fim de tarde nas fileiras cercadas, sem composteira, cozinha nem galinhas.

## Curva de retenção
| s (estimado) | T | o que prende |
|---|---|---|
| 2,0 | T0 | perda no primeiro segundo: plantou no começo do jogo e a planta morreu; por quê? |
| 7,0 | T1 | regra base; volta para o começo de julho |
| 13,2 | T2 | o jogo deixa errar calado |
| 19,0 | T3 | a saída: onde a informação está escondida |
| 24,4 | T4 | a resposta útil para o primeiro dia, com prazo |
| 31,3 | T5 | o que "melhor mês" dá de fato |
| 35,1 | T6 | re-gancho: a regra que acabou de aprender não basta |
| 40,5 | T7 | virada: paga o gancho com prazo curto |
| 49,3 | T8 | segunda armadilha, com chance contra |
| 57,4 | T9 | a regra inteira em uma frase, na primavera |
| 61,6 | T10 | pergunta que todo jogador sabe responder |

## Elenco do catálogo
`*` = não aprovado (ou fora do catálogo). Consulta de 22/12; repetir antes de montar.

| tipo | id | aprovado? | função |
|---|---|---|---|
| lugar | `cenario.horta` | não * | horta cercada, bancada de mudas, casa ao fundo |
| personagem | `personagem.sobrevivente` | sim | quem planta |
| planta | `vegetacao.plantio_Potatoes_2`, `_3`, `_5` | sim | batata: doente, morrendo, morta e broto novo |
| planta | `vegetacao.plantio_Radishes_2` | sim | a resposta de julho |
| planta | `vegetacao.plantio_Tomato_6`, `vegetacao.plantio_Cabbages_6`, `vegetacao.plantio_Corn_6` | sim | horta viva atrás do portão |
| planta | `vegetacao.plantio_Carrots_3` | sim | mês de risco |
| terra | `vegetacao.vegetation_farming_01_1` | sim | terra arada (sprite do jogo para o estado arado) |
| objeto | `objeto.potatoseedbag_ground`, `objeto.radishseedbag_ground`, `objeto.carrotseedbag_ground` | sim | pacotes de sementes |
| objeto | `objeto.trowel`, `objeto.wateringcan`, `objeto.wateringcanground`, `objeto.gardenhoe`, `objeto.gardenfork` | sim | arar, regar e ferramentas do canteiro |
| objeto | `objeto.redradish_ground`, `objeto.gardenbasket_ground` | sim | colheita |
| móvel | `movel.carpentry_02_54` | não * | bancada de mudas do mapa |
| animação | `animacao.s_dig_trowel`, `s_lootlow`, `s_lootmid`, `s_water_waterincan`, `s_lookphoto`, `s_walk` | sim | arar, semear, pegar, regar, ler, andar |
| animação | `animacao.s_emotethumbsdown`, `s_emoteno`, `s_emoteshrug`, `s_emotewavehi` | sim | reações |
| bicho | nenhum | — | as galinhas do mapa ficam fora do quadro |
| efeito | nenhum: não achei efeito aprovado que o tema peça | — | a planta conta a história |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`, `som.agricultura_e_pesca_player_farming_dig_furrow_throwel_01_ogg`, `som.agricultura_e_pesca_player_farming_sow_seeds_01_ogg`, `som.jogo_b42_player_reading_book_page_flip_01_ogg`, `som.itens_e_comida_pz_getwater_wav` | não * | nenhum som do catálogo está aprovado hoje |

## Identidade
- **Paleta:** verde-broto sobre terra escura; vermelho só na perda (T0, T7, T8).
- **Luz:** fim de tarde quente, dourado a partir da T6, sombra comprida; termina no quase pôr do sol de março.
- **Câmera:** paralela às fileiras: a fileira é a linha do tempo da planta.
- **Ação:** arar, semear, regar. **Objeto-símbolo:** o pacote de sementes. **Acessório:** Regador.
- **Difere dos vizinhos:** EP66 é casa ao meio-dia, verde-mofo; EP68 é galinheiro de manhã, amarelo-gema.
- **Estação:** verão, como na pauta. O vídeo começa no verão porque o jogo padrão começa em 9 de julho e o gancho depende disso; a primavera fica no final.

## Modais
| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| 0 | Plantou / morta | `Q.bloco` (cel) | JULHO: PLANTOU → AGOSTO: MORTA | `Item_Potato` | vermelho | A |
| 1 | seus meses / março | `Q.bloco` (cel) | CADA PLANTA, SEUS MESES · BATATA: MARÇO ✓ | `Item_Potato` | osso e verde | B |
| 2 | Semear / nenhum aviso | `Q.bloco` (cel) | SEMEAR ✓ · AVISO: NENHUM | `Item_Potato` | âmbar | B |
| 3 | pacote / época | `Q.bloco` (cel) | LER O PACOTE → ÉPOCA DE PLANTIO | `Item_Seeds_Radish` | verde | B |
| 4 | rabanete / trinta dias | `Q.bloco` (conta) | RABANETE · JULHO: MELHOR MÊS · COLHE EM 30 DIAS | `Item_Radish` | verde | B |
| 5 | melhor mês / saúde | `Q.bloco` (frase) | MELHOR MÊS → + SAÚDE | `Item_Radish` | verde | C |
| 7 | duas horas / dois dias | `Q.bloco` (cel) | MÊS RUIM: A CADA 2 H, −SAÚDE → MORTA EM MENOS DE 2 DIAS | `Item_Potato` | vermelho | A |
| 8 | risco / zero em Agricultura / metade | `Q.bloco` (barra) | MÊS DE RISCO · AGRICULTURA 0: MAIS DA METADE NASCE FRACA | `Item_Carrots` | vermelho | B |
| 9 | rabanete / março | `Q.bloco` (lista) | JULHO: RABANETE ✓ · MARÇO: BATATA ✓ | `Item_Radish`, `Item_Potato` | verde | B |

Sem modal: T6 e T10. Saída por `Q.esconde` no começo da fala seguinte.

## Capa
- **Título (2 linhas):** BATATA EM JULHO? / MORTA EM AGOSTO
- **Pose:** abaixado de lado, segurando o pacote de batata, olhando a planta seca. **Na mão:** Pacote de Sementes - Batata.
- **Ícones:** `Item_Potato` grande, `Item_Radish` pequeno. **Chip:** "MENOS DE 2 DIAS".
- **Grupo:** RELÓGIO, `#7BE0AD`, arco de sol com marcas de hora (primeira do trio).

## Textos por rede
**Instagram**
A batata que você plantou no primeiro dia morre em agosto.
▪ O jogo padrão começa em julho
▪ Batata: fevereiro a abril
▪ Julho: rabanete, colhe em 30 dias
▪ No mês ruim, quase toda planta ao ar livre morre em menos de 2 dias
O que você plantou no seu primeiro dia?
Salva e manda pra quem joga com você.
Conteúdo de fã, sem vínculo oficial com o jogo.

**TikTok**
Começou em julho? Não planta batata. Planta rabanete. O que você plantou no primeiro dia?

**YouTube**
Título: Project Zomboid: o que plantar em julho (B42)
Descrição: por que a batata do primeiro dia morre em agosto, como ver a Época de Plantio e o que plantar quando o jogo começa.


## Decupagem
### T0 · gancho · a batata morta de agosto
| campo | decisão | motivo |
|---|---|---|
| fala | O jogo começa em julho. Plantou batata? Em agosto ela já está morta. | o erro mais natural do iniciante, com causa guardada até a T7 |
| lugar | `cenario.horta`*, canteiro de batata (x 18–25, z 27) | a planta do gancho e o lugar no mesmo quadro |
| luz | 16 h 00 → 16 h 03; exterior; verão; sol baixo a oeste, luz quente, sombra comprida nas fileiras | fim de tarde da pauta |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | ele acaba de achar a perda |
| animação | `animacao.s_lootlow` → `animacao.s_emotethumbsdown` | abaixa, olha a planta seca e reprova de frente |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `vegetacao.plantio_Potatoes_3` (fileira x 18–25, z 27, morta); `objeto.wateringcanground` (26,1; 22); `objeto.gardenfork` (26; 30) | a fileira inteira perdida |
| chão | terra escura do canteiro | piso do mapa |
| câmera | abre do alto com a fileira morta e desce até o médio nele | lugar antes do assunto (C5) |
| transição | corte (da abertura) | começo do vídeo |
| duração | 5,0 s (13 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* no fundo da horta | ambiente de dia |
| modal | A · `Q.bloco` (cel): "JULHO: PLANTOU → AGOSTO: MORTA", vermelho; entra em "Plantou" e "morta" | a perda na tela |
| fato | agr-inicio-julho, agr-mes-ruim-mata, agr-batata-mes-ruim, agr-mes-batata | começa em 9 de julho, fora do plantio da batata; agosto é mês ruim dela |

```tomada
{"fala": "O jogo começa em julho. Plantou batata? Em agosto ela já está morta.",
 "lugar": "cenario.horta:canteiro_batata",
 "hora": [16.0, 16.05],
 "acoes": [{"acao": "Loot:low", "de": 0, "alvo": "batata_morta@21,27"}, {"acao": "Emote:thumbsdown", "palavra": "morta", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "vegetacao.plantio_Potatoes_3"],
 "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"},
 "modais": [{"palavra": "Plantou", "numeros": [], "nivel": "A"}, {"palavra": "morta", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "vegetacao.plantio_Potatoes_3", "onde": "fileira x 18–25, z 27", "estado": "morta"}, {"id": "objeto.wateringcanground", "onde": "26,1; 22"}, {"id": "objeto.gardenfork", "onde": "26; 30"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "fim de tarde na horta"}],
 "entra_de": "abertura",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "Plantou", "onde": "modal", "ve": "JULHO: PLANTOU"}, {"palavra": "morta", "onde": "cena", "ve": "a fileira inteira de batata seca", "id": "vegetacao.plantio_Potatoes_3"}]},
 "termos": []}
```

### T1 · fácil · cada planta tem seus meses
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, o básico: cada planta tem seus meses. A batata, por exemplo, você planta em março. | a base para quem nunca plantou |
| lugar | `cenario.horta`*, bancada de mudas (x 24–26, z 5) | os pacotes lado a lado |
| luz | 16 h 06 → 16 h 12; exterior; verão; sol baixo a oeste, luz quente, sombra comprida nas fileiras | o vídeo volta ao começo do jogo |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia; pega `objeto.potatoseedbag_ground` na direita | a escolha errada começa aqui |
| animação | `animacao.s_lootmid` | pega o pacote na bancada |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `movel.carpentry_02_54`* (x 24–26, z 5); `objeto.radishseedbag_ground` (tampo, x 24,3); `objeto.potatoseedbag_ground` (tampo, x 25; vai para a mão direita); `objeto.carrotseedbag_ground` (tampo, x 25,5) | três culturas = a família do assunto |
| chão | terra junto da bancada | piso do mapa |
| câmera | médio, de lado, os três pacotes inteiros na bancada | item da fala legível |
| transição | passagem: volta de agosto para julho | a T0 foi a consequência; daqui em diante é a explicação |
| duração | 6,2 s (16 palavras ÷ 2,6) | estimada; a voz real manda |
| som | nenhum: o ambiente da T0 continua | sem ação com som próprio forte |
| modal | B · `Q.bloco` (cel): "CADA PLANTA, SEUS MESES · BATATA: MARÇO ✓", osso e verde; entra em "seus meses" e "março" | a regra e um exemplo com a planta do gancho |
| fato | agr-meses-plantio, agr-mes-batata | cada planta tem sua Época de Plantio; março está dentro da época da batata (fevereiro a abril) |

```tomada
{"fala": "Primeiro, o básico: cada planta tem seus meses. A batata, por exemplo, você planta em março.",
 "lugar": "cenario.horta:bancada_mudas",
 "hora": [16.1, 16.2],
 "acoes": [{"acao": "Loot", "palavra": "batata", "alvo": "pacote_batata@25,5", "pega": {"item": "objeto.potatoseedbag_ground", "mao": "R"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "seus meses", "numeros": [], "nivel": "B"}, {"palavra": "março", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.carpentry_02_54", "onde": "x 24–26, z 5"}, {"id": "objeto.radishseedbag_ground", "onde": "tampo, x 24,3"}, {"id": "objeto.potatoseedbag_ground", "onde": "tampo, x 25; vai para a mão direita"}, {"id": "objeto.carrotseedbag_ground", "onde": "tampo, x 25,5"}],
 "passagem": "de agosto (consequência) de volta ao começo de julho; a hora do dia segue andando",
 "sons": [],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "cada planta", "onde": "cena", "ve": "três pacotes de sementes diferentes na bancada", "id": "objeto.radishseedbag_ground"}, {"palavra": "batata", "onde": "animacao", "ve": "ele pega o pacote de batata"}, {"palavra": "março", "onde": "modal", "ve": "BATATA: MARÇO ✓"}]},
 "termos": []}
```

### T2 · fácil · o jogo aceita e não avisa
| campo | decisão | motivo |
|---|---|---|
| fala | O menu Semear deixa plantar no mês errado. Quem está começando não recebe nenhum aviso. | por que o iniciante erra sem perceber |
| lugar | `cenario.horta`*, canteiro de batata arado (z 27) | mesma terra da T0, antes do erro |
| luz | 16 h 18 → 16 h 24; exterior; verão; sol baixo a oeste, luz quente, sombra comprida nas fileiras | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.potatoseedbag_ground` na direita | veio da bancada |
| animação | `animacao.s_lootlow` (Semear) | clipe de semear do jogo |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `vegetacao.vegetation_farming_01_1` (fileira x 18–25, z 27, arada); `objeto.potatoseedbag_ground` (mão direita); `objeto.gardenhoe` (26; 24,3); `objeto.wateringcanground` (26,1; 22) | terra pronta e ferramentas do nicho |
| chão | terra arada | estado do jogo antes de semear |
| câmera | aberto, do alto, a fileira arada inteira e ele abaixado | mostra que nada acusa o erro |
| transição | corte: foi da bancada ao canteiro | lugar novo |
| duração | 5,8 s (15 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.agricultura_e_pesca_player_farming_sow_seeds_01_ogg`* na semente caindo na terra | som do jogo para Semear |
| modal | B · `Q.bloco` (cel): "SEMEAR ✓ · AVISO: NENHUM", âmbar; entra em "Semear" e "nenhum aviso" | o silêncio do menu vira imagem |
| fato | agr-menu-sem-aviso | o rótulo só aparece no modo de trapaça |

```tomada
{"fala": "O menu Semear deixa plantar no mês errado. Quem está começando não recebe nenhum aviso.",
 "lugar": "cenario.horta:canteiro_batata",
 "hora": [16.3, 16.4],
 "acoes": [{"acao": "Lua:ISSeedActionNew", "palavra": "Semear", "alvo": "terra_arada@21,27"}],
 "maos_inicio": {"R": "objeto.potatoseedbag_ground", "L": null},
 "quem": ["S"],
 "camera": {"tipo": "alto", "excecao": "vista do alto: a fileira inteira (C5)"},
 "modais": [{"palavra": "Semear", "numeros": [], "nivel": "B"}, {"palavra": "nenhum aviso", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "vegetacao.vegetation_farming_01_1", "onde": "fileira x 18–25, z 27", "estado": "arada"}, {"id": "objeto.potatoseedbag_ground", "onde": "mão direita"}, {"id": "objeto.gardenhoe", "onde": "26; 24,3"}, {"id": "objeto.wateringcanground", "onde": "26,1; 22"}],
 "sons": [{"id": "sow_seeds_01", "causa": "semente cai na terra"}],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "Semear", "onde": "animacao", "ve": "ele semeia a batata em julho, e o jogo aceita"}, {"palavra": "nenhum aviso", "onde": "modal", "ve": "AVISO: NENHUM"}]},
 "termos": []}
```

### T3 · médio · o pacote mostra a época
| campo | decisão | motivo |
|---|---|---|
| fala | Agora, a saída: leia o pacote de sementes, e a época aparece ao plantar. | como o jogador descobre a época |
| lugar | `cenario.horta`*, bancada de mudas (x 24, z 5) | volta aos pacotes |
| luz | 16 h 30 → 16 h 36; exterior; verão; sol baixo a oeste, luz quente, sombra comprida nas fileiras | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.potatoseedbag_ground` na direita → larga na bancada; pega `objeto.radishseedbag_ground` | troca a escolha errada pela certa |
| animação | `animacao.s_lootmid` → `animacao.s_lookphoto` | o jogo lê o pacote com o clipe de olhar foto |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `movel.carpentry_02_54`* (x 24–26, z 5); `objeto.radishseedbag_ground` (tampo, x 24,3; vai para a mão direita); `objeto.potatoseedbag_ground` (mão direita; larga no tampo, x 25); `objeto.carrotseedbag_ground` (tampo, x 25,5) | pacotes na bancada |
| chão | terra junto da bancada | piso do mapa |
| câmera | perto, de lado, o pacote inteiro na altura do peito | a leitura é o assunto |
| transição | corte: voltou à bancada | lugar da T1 |
| duração | 5,4 s (14 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.jogo_b42_player_reading_book_page_flip_01_ogg`* no pacote virado na mão | leitura |
| modal | B · `Q.bloco` (cel): "LER O PACOTE → ÉPOCA DE PLANTIO", verde; entra em "pacote" e "época" | nomes do jogo |
| fato | agr-pacotes-epoca, agr-menu-sem-aviso | cada pacote ensina a época da sua planta; quem conhece a receita vê a época na dica do menu |

```tomada
{"fala": "Agora, a saída: leia o pacote de sementes, e a época aparece ao plantar.",
 "lugar": "cenario.horta:bancada_mudas",
 "hora": [16.5, 16.6],
 "acoes": [{"acao": "Loot", "de": 0, "alvo": "bancada@24.3,5", "larga": {"item": "objeto.potatoseedbag_ground", "mao": "R", "onde": "tampo da bancada x 25"}, "pega": {"item": "objeto.radishseedbag_ground", "mao": "R"}}, {"acao": "Read:photo", "palavra": "leia", "alvo": "pacote_rabanete@mao"}],
 "maos_inicio": {"R": "objeto.potatoseedbag_ground", "L": null},
 "quem": ["S"],
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "pacote", "numeros": [], "nivel": "B"}, {"palavra": "época", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.carpentry_02_54", "onde": "x 24–26, z 5"}, {"id": "objeto.radishseedbag_ground", "onde": "tampo, x 24,3; vai para a mão direita"}, {"id": "objeto.potatoseedbag_ground", "onde": "mão direita; larga no tampo, x 25"}, {"id": "objeto.carrotseedbag_ground", "onde": "tampo, x 25,5"}],
 "sons": [{"id": "page_flip_01", "causa": "pacote virado na mão"}],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "passo", "partes": [{"palavra": "leia", "onde": "animacao", "ve": "ele lê o pacote de rabanete na mão"}, {"palavra": "época", "onde": "modal", "ve": "ÉPOCA DE PLANTIO"}]},
 "termos": []}
```

### T4 · médio · julho é de rabanete
| campo | decisão | motivo |
|---|---|---|
| fala | Em julho, vá de rabanete: é um dos melhores meses dele, e dá para colher em trinta dias. | cultura que o iniciante planta no mês em que o jogo começa |
| lugar | `cenario.horta`*, canteiro do rabanete (x 18–25, z 25) | fileira ao lado da batata |
| luz | 16 h 42 → 16 h 48; exterior; verão; sol baixo a oeste, luz quente, sombra comprida nas fileiras | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.trowel` na direita | Pá de Jardinagem, ferramenta de arar |
| animação | `animacao.s_dig_trowel` | ação-assinatura: arar |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `vegetacao.vegetation_farming_01_1` (fileira x 18–25, z 25, arada); `objeto.trowel` (mão direita); `objeto.radishseedbag_ground` (beira do canteiro, 20,4; 24,4); `objeto.redradish_ground` (beira do canteiro, 21,8; 24,4) | pacote e rabanete na beira do canteiro |
| chão | terra virando sulco | resultado da ação |
| câmera | médio, de perfil, ele e a fileira, com a pá entrando na terra | o contato aparece e o plano muda em relação à T3 |
| transição | corte: guardou o pacote e pegou a pá | item trocado fora de quadro |
| duração | 6,9 s (18 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.agricultura_e_pesca_player_farming_dig_furrow_throwel_01_ogg`* na pá entrando na terra | som do jogo para arar com a pá |
| modal | B · `Q.bloco` (conta): "RABANETE · JULHO: MELHOR MÊS · COLHE EM 30 DIAS", verde; entra em "rabanete" e "trinta dias" | a dica prática; o contador vai de 0 a 30 |
| fato | agr-mes-rabanete, agr-inicio-julho | 144 h × 5 fases = 30 dias |

```tomada
{"fala": "Em julho, vá de rabanete: é um dos melhores meses dele, e dá para colher em trinta dias.",
 "lugar": "cenario.horta:canteiro_rabanete",
 "hora": [16.7, 16.8],
 "acoes": [{"acao": "DigTrowel", "de": 0, "alvo": "terra@21,25"}],
 "maos_inicio": {"R": "objeto.trowel", "L": null},
 "quem": ["S"],
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "rabanete", "numeros": [], "nivel": "B"}, {"palavra": "trinta dias", "numeros": ["30"], "nivel": "B"}],
 "objetos": [{"id": "vegetacao.vegetation_farming_01_1", "onde": "fileira x 18–25, z 25", "estado": "arada"}, {"id": "objeto.trowel", "onde": "mão direita"}, {"id": "objeto.radishseedbag_ground", "onde": "beira do canteiro, 20,4; 24,4"}, {"id": "objeto.redradish_ground", "onde": "beira do canteiro, 21,8; 24,4"}],
 "sons": [{"id": "dig_furrow_throwel_01", "causa": "pá entra na terra"}],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "rabanete", "onde": "cena", "ve": "o rabanete na beira do canteiro que ele ara", "id": "objeto.redradish_ground"}, {"palavra": "trinta dias", "onde": "modal", "ve": "contador de 0 a 30 dias"}]},
 "termos": []}
```

### T5 · médio · nasce mais forte
| campo | decisão | motivo |
|---|---|---|
| fala | No melhor mês, a planta costuma nascer com mais saúde. | explica o termo Melhor Mês |
| lugar | `cenario.horta`*, canteiro do rabanete já brotado (z 25) | o resultado da T4 |
| luz | 17 h 06 → 17 h 12; exterior; verão; sol baixo a oeste, luz quente, sombra comprida nas fileiras | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.wateringcan` na direita | Regador |
| animação | `animacao.s_water_waterincan` | ação-assinatura: regar |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `vegetacao.plantio_Radishes_2` (fileira x 18–25, z 25, saudável); `objeto.wateringcan` (mão direita); `objeto.gardenbasket_ground` (26; 27) | broto verde, a cor do vídeo |
| chão | terra molhada do canteiro | resultado de regar |
| câmera | médio, segue o regador ao longo da fileira | movimento em plano novo |
| transição | passagem: alguns dias depois, os brotos subiram | planta não brota no mesmo minuto |
| duração | 3,8 s (10 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.itens_e_comida_pz_getwater_wav`* na água caindo do regador | água; conferir o som WaterCrops do jogo na montagem |
| modal | C · `Q.bloco` (frase): "MELHOR MÊS → + SAÚDE", verde; entra em "melhor mês" e "saúde" | termo e efeito, sem número |
| fato | agr-melhor-mes-saude | saúde inicial 57–63 contra 47–53 na lua comum |

```tomada
{"fala": "No melhor mês, a planta costuma nascer com mais saúde.",
 "lugar": "cenario.horta:canteiro_rabanete",
 "hora": [17.1, 17.2],
 "acoes": [{"acao": "Pour:wateringcan", "de": 0, "alvo": "rabanete@21,25"}],
 "maos_inicio": {"R": "objeto.wateringcan", "L": null},
 "quem": ["S"],
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "melhor mês", "numeros": [], "nivel": "C"}, {"palavra": "saúde", "numeros": [], "nivel": "C"}],
 "objetos": [{"id": "vegetacao.plantio_Radishes_2", "onde": "fileira x 18–25, z 25", "estado": "saudável"}, {"id": "objeto.wateringcan", "onde": "mão direita"}, {"id": "objeto.gardenbasket_ground", "onde": "26; 27"}],
 "passagem": "alguns dias de julho: o rabanete brotou",
 "sons": [{"id": "pz_getwater", "causa": "água cai do regador"}],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "melhor mês", "onde": "modal", "ve": "MELHOR MÊS"}, {"palavra": "mais saúde", "onde": "cena", "ve": "a fileira de rabanete brotou inteira e verde", "id": "vegetacao.plantio_Radishes_2"}]},
 "termos": []}
```

### T6 · extra · plantar certo não basta
| campo | decisão | motivo |
|---|---|---|
| fala | Mas tem uma parte que quase ninguém conta: plantar no mês certo não basta. | vira o vídeo para a causa do gancho |
| lugar | `cenario.horta`*, portão do canteiro (x 24, z 22) | todas as fileiras atrás dele |
| luz | 17 h 18 → 17 h 21; exterior; verão; sol baixo a oeste, dourado, sombra comprida nas fileiras | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | mão livre para o gesto de negação |
| animação | `animacao.s_emoteno` | a fala nega: gesto de negação de frente |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `vegetacao.plantio_Tomato_6` (fileira z 21, saudável); `vegetacao.plantio_Cabbages_6` (fileira z 23, saudável); `vegetacao.plantio_Corn_6` (fileira z 17, saudável) | horta viva: ainda parece tudo certo |
| chão | trilha de terra | passagem do mapa |
| câmera | perto, de frente, no rosto | a reação segura o re-gancho |
| transição | corte: largou o regador e foi até o portão | item largado fora de quadro |
| duração | 5,4 s (14 palavras ÷ 2,6) | estimada; a voz real manda |
| som | nenhum: gesto sem som do jogo | a voz carrega |
| modal | sem modal: a frase abre a pergunta e a T7 responde | não entregar a virada |
| fato | agr-mes-ruim-mata | a planta no mês certo também pega o mês ruim |

```tomada
{"fala": "Mas tem uma parte que quase ninguém conta: plantar no mês certo não basta.",
 "lugar": "cenario.horta:portao",
 "hora": [17.3, 17.35],
 "acoes": [{"acao": "Emote:no", "palavra": "não basta", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [],
 "sem_modal": "re-gancho: a resposta está na T7",
 "objetos": [{"id": "vegetacao.plantio_Tomato_6", "onde": "fileira z 21", "estado": "saudável"}, {"id": "vegetacao.plantio_Cabbages_6", "onde": "fileira z 23", "estado": "saudável"}, {"id": "vegetacao.plantio_Corn_6", "onde": "fileira z 17", "estado": "saudável"}],
 "sons": [],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "mês certo", "onde": "cena", "ve": "a horta viva atrás dele", "id": "vegetacao.plantio_Tomato_6"}, {"palavra": "não basta", "onde": "animacao", "ve": "ele nega de frente"}]},
 "termos": []}
```

### T7 · extra · o mês ruim mata
| campo | decisão | motivo |
|---|---|---|
| fala | No mês ruim dela, quase toda planta ao ar livre perde saúde a cada duas horas e morre em menos de dois dias. | a causa da batata morta |
| lugar | `cenario.horta`*, canteiro de batata (z 27) | o mesmo da T0 |
| luz | 17 h 30 → 17 h 36; exterior; verão; sol baixo a oeste, dourado, sombra comprida nas fileiras; já é agosto | a consequência |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | continua de mãos livres |
| animação | chega andando pelo deslocamento do kit (`seq`, clipe `animacao.s_walk`) → `animacao.s_lootlow`; em "morre", reação ao ver o pé morto | anda ao longo da fileira, abaixa e se assusta com a perda |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `vegetacao.plantio_Potatoes_5` (x 18–20, z 27, doente); `vegetacao.plantio_Potatoes_5` (x 21–23, z 27, morrendo); `vegetacao.plantio_Potatoes_5` (x 24–25, z 27, morta) | as três quedas lado a lado, como estágios |
| chão | terra escura | piso do mapa |
| câmera | segue ele pela fileira, do pé doente ao morto; leve aproximação em "morre" | a câmera conta a queda e fecha no susto |
| transição | passagem: virou agosto | mês ruim da batata |
| duração | 8,8 s (23 palavras ÷ 2,6) | estimada; a voz real manda |
| som | nenhum: a planta morre em silêncio, como no jogo | sem som inventado |
| modal | A · `Q.bloco` (cel): "MÊS RUIM: A CADA 2 H, −SAÚDE → MORTA EM MENOS DE 2 DIAS", vermelho; entra em "duas horas" e "dois dias" | a virada e a capa |
| fato | agr-mes-ruim-mata, agr-mes-ruim-excecao, agr-batata-mes-ruim | −6 de saúde a cada 2 h; de 100 a zero em cerca de 36 h; cenoura e couve crescidas resistem, por isso "quase toda" |

```tomada
{"fala": "No mês ruim dela, quase toda planta ao ar livre perde saúde a cada duas horas e morre em menos de dois dias.",
 "lugar": "cenario.horta:canteiro_batata",
 "hora": [17.5, 17.6],
 "acoes": [{"acao": "Loot:low", "palavra": "morre", "alvo": "batata_morta@24,27"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "vegetacao.plantio_Potatoes_5"],
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "duas horas", "numeros": ["2"], "nivel": "A"}, {"palavra": "dois dias", "numeros": ["2"], "nivel": "A"}],
 "objetos": [{"id": "vegetacao.plantio_Potatoes_5", "onde": "x 18–20, z 27", "estado": "doente"}, {"id": "vegetacao.plantio_Potatoes_5", "onde": "x 21–23, z 27", "estado": "morrendo"}, {"id": "vegetacao.plantio_Potatoes_5", "onde": "x 24–25, z 27", "estado": "morta"}],
 "passagem": "de julho para o começo de agosto",
 "sons": [],
 "entra_de": "corte",
 "reacoes": [{"tipo": "decepcao", "palavra": "morre"}],
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "perde saúde", "onde": "cena", "ve": "os pés doentes no começo da fileira", "id": "vegetacao.plantio_Potatoes_5"}, {"palavra": "duas horas", "onde": "modal", "ve": "A CADA 2 H, −SAÚDE"}, {"palavra": "morre", "onde": "animacao", "ve": "ele abaixa no pé morto, no fim da fileira"}, {"palavra": "dois dias", "onde": "modal", "ve": "MORTA EM MENOS DE 2 DIAS"}]},
 "termos": []}
```

### T8 · extra · mês de risco é sorteio
| campo | decisão | motivo |
|---|---|---|
| fala | E no mês de risco, com zero em Agricultura, a habilidade de plantar, mais da metade já nasce com menos saúde. | fecha a família: bom, melhor, risco, ruim |
| lugar | `cenario.horta`*, fileira da cenoura (z 25, trecho x 27–34) | cenoura em julho é mês de risco |
| luz | 17 h 39 → 17 h 45; exterior; verão; sol baixo a oeste, dourado, sombra comprida nas fileiras | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | só confere a planta |
| animação | `animacao.s_lootlow` → `animacao.s_emoteshrug` | olha a planta fraca; sorteio = dar de ombros |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `vegetacao.plantio_Carrots_3` (x 27–31, z 25, doente); `vegetacao.plantio_Carrots_3` (x 32–34, z 25, saudável); `objeto.gardenhoe` (26; 24,3) | mais da metade fraca: a chance vira contagem |
| chão | terra escura | piso do mapa |
| câmera | aberto, do alto, os oito pés inteiros | contar as plantas |
| transição | corte: outra fileira; volta a julho | outra cultura |
| duração | 8,1 s (21 palavras ÷ 2,6) | estimada; a voz real manda |
| som | nenhum: só o ambiente | sem ação com som próprio |
| modal | B · `Q.bloco` (barra): "MÊS DE RISCO · AGRICULTURA 0: MAIS DA METADE NASCE FRACA", vermelho; entra em "risco" e "zero em Agricultura" e "metade" | sorteio sem número novo |
| fato | agr-risco-sorteio, agr-melhor-mes-saude | 11 em 20 nascem condenadas com Agricultura 0; condenada nasce com saúde 37–43, contra 47–53 na lua comum; julho é o mês de risco da cenoura (referencias/dados-do-jogo/horta.md) |

```tomada
{"fala": "E no mês de risco, com zero em Agricultura, a habilidade de plantar, mais da metade já nasce com menos saúde.",
 "lugar": "cenario.horta:canteiro_cenoura",
 "hora": [17.65, 17.75],
 "acoes": [{"acao": "Loot:low", "de": 0, "alvo": "cenoura@29,25"}, {"acao": "Emote:shrug", "palavra": "menos saúde", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "camera": {"tipo": "alto", "excecao": "vista do alto: contar os 8 pés"},
 "modais": [{"palavra": "risco", "numeros": [], "nivel": "B"}, {"palavra": "zero em Agricultura", "numeros": ["0"], "nivel": "B"}, {"palavra": "metade", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "vegetacao.plantio_Carrots_3", "onde": "x 27–31, z 25", "estado": "doente"}, {"id": "vegetacao.plantio_Carrots_3", "onde": "x 32–34, z 25", "estado": "saudável"}, {"id": "objeto.gardenhoe", "onde": "26; 24,3"}],
 "passagem": "volta para julho: cenoura no mês de risco",
 "sons": [],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "zero em Agricultura", "onde": "modal", "ve": "AGRICULTURA 0"}, {"palavra": "metade", "onde": "cena", "ve": "5 dos 8 pés de cenoura fracos, 3 saudáveis", "id": "vegetacao.plantio_Carrots_3"}]},
 "termos": [{"termo": "Agricultura", "explica": "a habilidade de plantar", "mostra": "modal"}]}
```

### T9 · fecho · a batata espera março
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: em julho, plante rabanete e guarde a batata para março. | resumo prático |
| lugar | `cenario.horta`*, canteiro de batata novo (z 27) | o mesmo lugar da perda, agora verde |
| luz | 17 h 54 → 18 h 00; exterior; fim de tarde de março, sol quase se pondo | a estação mudou: é primavera |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.potatoseedbag_ground` na direita | a semente que ele guardou |
| animação | `animacao.s_lootlow` (Semear) | semear na hora certa |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `vegetacao.plantio_Potatoes_2` (x 18–22, z 27, saudável); `vegetacao.vegetation_farming_01_1` (x 23–25, z 27, arada); `objeto.potatoseedbag_ground` (mão direita); `objeto.gardenbasket_ground` (26; 27); `objeto.redradish_ground` (dentro do cesto, 26; 27) | cesto com rabanete colhido: a dica funcionou |
| chão | terra arada | plantio novo |
| câmera | médio, de lado, a fileira brotando | espelho da T0 |
| transição | passagem: de julho para março | estação nova |
| duração | 4,2 s (11 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.agricultura_e_pesca_player_farming_sow_seeds_01_ogg`* na semente caindo na terra | som do jogo |
| modal | B · `Q.bloco` (lista): "JULHO: RABANETE ✓ · MARÇO: BATATA ✓", verde; entra em "rabanete" e "março" | a regra para salvar |
| fato | agr-mes-rabanete, agr-mes-batata | os dois meses já foram ditos na T1 e na T4 |

```tomada
{"fala": "Resumindo: em julho, plante rabanete e guarde a batata para março.",
 "lugar": "cenario.horta:canteiro_batata",
 "hora": [17.9, 18.0],
 "acoes": [{"acao": "Lua:ISSeedActionNew", "de": 0, "alvo": "terra_arada@23,27"}],
 "maos_inicio": {"R": "objeto.potatoseedbag_ground", "L": null},
 "quem": ["S"],
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "rabanete", "numeros": [], "nivel": "B"}, {"palavra": "março", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "vegetacao.plantio_Potatoes_2", "onde": "x 18–22, z 27", "estado": "saudável"}, {"id": "vegetacao.vegetation_farming_01_1", "onde": "x 23–25, z 27", "estado": "arada"}, {"id": "objeto.potatoseedbag_ground", "onde": "mão direita"}, {"id": "objeto.gardenbasket_ground", "onde": "26; 27"}, {"id": "objeto.redradish_ground", "onde": "dentro do cesto, 26; 27"}],
 "passagem": "do verão para março: a estação da cena vira primavera",
 "sons": [{"id": "sow_seeds_01", "causa": "semente cai na terra"}],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "recap", "partes": [{"palavra": "rabanete", "onde": "cena", "ve": "os rabanetes colhidos no cesto", "id": "objeto.redradish_ground"}, {"palavra": "batata", "onde": "animacao", "ve": "ele semeia a batata em março"}, {"palavra": "março", "onde": "modal", "ve": "MARÇO: BATATA ✓"}]},
 "termos": []}
```

### T10 · fecho · pergunta e envio
| campo | decisão | motivo |
|---|---|---|
| fala | O que você plantou no primeiro dia? Manda pra quem plantou batata. | comentário e envio |
| lugar | `cenario.horta`*, beira do canteiro de batata (x 23, z 28) | horta inteira atrás |
| luz | 18 h 00 → 18 h 03; exterior; fim de tarde de março, sol quase se pondo | a estação mudou: é primavera |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | livre para acenar |
| animação | `animacao.s_emotewavehi` | despedida de frente |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `vegetacao.plantio_Potatoes_2` (x 18–22, z 27, saudável); `vegetacao.vegetation_farming_01_1` (x 23–25, z 27, semeada na T9, ainda sem broto); `objeto.gardenbasket_ground` (26; 27); `objeto.gardenhoe` (26; 24,3) | verde-broto no fim |
| chão | trilha de terra | piso do mapa |
| câmera | perto nele e sobe até a horta inteira | último plano sobe (G6) |
| transição | corte: levantou e guardou o pacote | mão livre |
| duração | 4,6 s (12 palavras ÷ 2,6) | estimada; a voz real manda |
| som | nenhum: só o ambiente | fim limpo |
| modal | sem modal: pergunta e envio | a pergunta fica com a voz |
| fato | nenhum: chamada final | não afirma regra do jogo |

```tomada
{"fala": "O que você plantou no primeiro dia? Manda pra quem plantou batata.",
 "lugar": "cenario.horta:canteiro_batata_beira",
 "hora": [18.0, 18.05],
 "acoes": [{"acao": "Emote:wavehi", "palavra": "Manda", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "camera": {"tipo": "sobe", "excecao": "fim no alto (G6)"},
 "modais": [],
 "sem_modal": "pergunta e envio",
 "objetos": [{"id": "vegetacao.plantio_Potatoes_2", "onde": "x 18–22, z 27", "estado": "saudável"}, {"id": "vegetacao.vegetation_farming_01_1", "onde": "x 23–25, z 27", "estado": "semeada na T9, sem broto"}, {"id": "objeto.gardenbasket_ground", "onde": "26; 27"}, {"id": "objeto.gardenhoe", "onde": "26; 24,3"}],
 "sons": [],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": "nenhum: pergunta e envio; a regra já foi recapitulada na T9",
 "termos": []}
```

## Voz (ElevenLabs)
Gerar só com o ok do Bruno. Um parágrafo por degrau.

[curioso] O jogo começa em julho. Plantou batata? Em agosto ela já está morta.

[calmo] Primeiro, o básico: cada planta tem seus meses. A batata, por exemplo, você planta em março.
O menu Semear deixa plantar no mês errado. Quem está começando não recebe nenhum aviso.

[direto] Agora, a saída: leia o pacote de sementes, e a época aparece ao plantar.
Em julho, vá de rabanete: é um dos melhores meses dele, e dá para colher em trinta dias.
No melhor mês, a planta costuma nascer com mais saúde.

[sério] Mas tem uma parte que quase ninguém conta: plantar no mês certo não basta.
No mês ruim dela, quase toda planta ao ar livre perde saúde a cada duas horas e morre em menos de dois dias.
E no mês de risco, com zero em Agricultura, a habilidade de plantar, mais da metade já nasce com menos saúde.

[confiante] Resumindo: em julho, plante rabanete e guarde a batata para março.
O que você plantou no primeiro dia? Manda pra quem plantou batata.

## Ideias para outros vídeos
- Cenoura e Couve resistem ao mês ruim depois de crescer: até quando dá para arriscar?
- Horta dentro de casa: por que a planta morre no quarto e vive na estufa.
- A lua muda a saúde da planta ao nascer.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- Kit: `luzDoJogo` fixa a estação na criação da luz, então verão e primavera no mesmo vídeo pedem suporte novo. Sem ele, T9 e T10 ficam na luz de verão e o "março" fica só na modal.
- Mapa: a fileira z 25 é cenoura no `horta.cena.json`. O rabanete entra na metade x 18–25 só no episódio e a cenoura segue em x 27–34 (T8); o mapa não muda.
- Kit: não há reação de susto; T7 usa `decepcao`, que existe. Se o susto entrar no kit, trocar o tipo em `reacoes`.
- Som de regar: o do jogo é `WaterCrops` (sounds_player_farming.txt); o evento existe, mas nenhuma amostra do banco traz esse nome (procurado em 22/12); segue o `pz_getwater` até achar.
- Aprovação pendente dos itens com `*`.
