---
ep: 67
tema: Calendário da horta (o mês certo, o de risco e o mês que mata)
responsavel: bruno
status: validado
nicho: Horta e plantio
build: B42.22
fatos: [agr-inicio-julho, agr-mes-batata, agr-batata-mes-ruim, agr-meses-plantio, agr-fora-do-mes, agr-menu-sem-aviso, agr-mes-ruim-mata, agr-mes-ruim-excecao, agr-pacotes-epoca, agr-mes-rabanete, bat-meses]
luz: fim de tarde na horta (16 h → 18 h 03), exterior, só sol baixo a oeste; quente até 17 h 06, dourado a partir da T7
estacao: verão (T0–T8: o jogo padrão começa em 9 de julho); T9 e T10 em primavera, com passagem declarada
acao: arar e semear (DigTrowel → Lua:ISSeedActionNew)
destaque: nível A em T0 (julho → agosto: morta) e T5 (mês ruim), vermelho; o resto B em verde-broto
variacoes: vegetacao.plantio_Potatoes_2, vegetacao.plantio_Potatoes_5, vegetacao.plantio_Tomato_6, vegetacao.plantio_Cabbages_6
tomadas: falas reescritas 22/12 (a revisar)
---

# EP67 — A batata de julho morre em agosto · ROTEIRO v1

**Gancho:** "O jogo começa em julho. Você planta batata, e em agosto ela morreu. Por quê?"
**Virada (capa):** o mês ruim mata em menos de 2 dias
**Regra prática:** em julho, plante rabanete e guarde a batata para março.
**Duração:** 168 palavras ÷ 2,6 = 64,6 s, + 9,6 s de pausas = 74,2 s; 11 tomadas.

## Por que este ângulo
- Já dito e fora daqui: EP12 (plante no mês certo, água, míldio), EP28 (lista de meses, planta condenada, mato, inverno), EP34 (sementes do fruto), EP48 (pacote com 5 sementes, repolho), EP53 (batata em março, colheita), EP56 (composto e minhoca).
- Novo: o jogo começa em **julho**, e isso já decide o que plantar; o menu não avisa; o **mês ruim mata até planta plantada na época certa**, em menos de dois dias.
- Do EP48 volta só "leia o pacote", porque é a resposta de como descobrir a época.
- Repetição de hora evitada: EP53 foi manhã no canteiro de batata; EP56 terminou no fim da tarde na composteira. Aqui é só fim de tarde nas fileiras cercadas, sem composteira, cozinha nem galinhas.

## Curva de retenção
| s (estimado) | T | o que prende |
|---|---|---|
| 2,0 | T0 | perda no primeiro segundo e a pergunta "por quê?" |
| 9,0 | T1 | o termo Época de Plantio, o que é |
| 15,2 | T2 | a resposta do gancho: julho está fora da época |
| 24,0 | T3 | o jogo deixa errar calado |
| 30,6 | T4 | re-gancho: época certa não basta |
| 36,0 | T5 | virada: prazo curto e o agosto do gancho |
| 44,5 | T6 | a solução: onde a informação está |
| 51,9 | T7 | a resposta útil para o primeiro dia, com prazo |
| 59,2 | T8 | o que fazer com a batata |
| 67,3 | T9 | a regra inteira, na primavera |
| 71,6 | T10 | pergunta que todo jogador sabe responder |

## Elenco do catálogo
`*` = não aprovado (ou fora do catálogo). Consulta de 22/12; repetir antes de montar.

| tipo | id | aprovado? | função |
|---|---|---|---|
| lugar | `cenario.horta` | não * | horta cercada, bancada de mudas, casa ao fundo |
| personagem | `personagem.sobrevivente` | sim | quem planta |
| planta | `vegetacao.plantio_Potatoes_2`, `_3`, `_5` | sim | batata: doente, morrendo, morta e broto novo |
| planta | `vegetacao.plantio_Tomato_6`, `vegetacao.plantio_Cabbages_6`, `vegetacao.plantio_Corn_6` | sim | horta viva atrás do portão |
| terra | `vegetacao.vegetation_farming_01_1` | sim | terra arada (sprite do jogo para o estado arado) |
| objeto | `objeto.potatoseedbag_ground`, `objeto.radishseedbag_ground`, `objeto.carrotseedbag_ground` | sim | pacotes de sementes |
| objeto | `objeto.trowel`, `objeto.wateringcanground`, `objeto.gardenhoe`, `objeto.gardenfork` | sim | arar e ferramentas do canteiro |
| objeto | `objeto.redradish_ground`, `objeto.gardenbasket_ground` | sim | colheita |
| móvel | `movel.carpentry_02_54` | não * | bancada de mudas do mapa |
| animação | `animacao.s_dig_trowel`, `s_lootlow`, `s_lootmid`, `s_lookphoto`, `s_walk` | sim | arar, semear, pegar, ler, andar |
| animação | `animacao.s_emotethumbsdown`, `s_emoteno`, `s_emotewavehi` | sim | reações |
| bicho | nenhum | — | as galinhas do mapa ficam fora do quadro |
| efeito | nenhum: não achei efeito aprovado que o tema peça | — | a planta conta a história |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`, `som.agricultura_e_pesca_player_farming_dig_furrow_throwel_01_ogg`, `som.agricultura_e_pesca_player_farming_sow_seeds_01_ogg`, `som.jogo_b42_player_reading_book_page_flip_01_ogg` | não * | nenhum som do catálogo está aprovado hoje |

## Identidade
- **Paleta:** verde-broto sobre terra escura; vermelho só na perda (T0, T5).
- **Luz:** fim de tarde quente, dourado a partir da T7, sombra comprida; termina no quase pôr do sol de março.
- **Câmera:** paralela às fileiras: a fileira é a linha do tempo da planta.
- **Ação:** arar, semear. **Objeto-símbolo:** o pacote de sementes. **Acessório:** Regador no chão.
- **Difere dos vizinhos:** EP66 é casa ao meio-dia, verde-mofo; EP68 é galinheiro de manhã, amarelo-gema.
- **Estação:** verão, como na pauta. O vídeo começa no verão porque o jogo padrão começa em 9 de julho e o gancho depende disso; a primavera fica no final.

## Modais
| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| 0 | planta batata / morreu | `Q.bloco` (cel) | JULHO: PLANTA BATATA → AGOSTO: MORTA | `Item_Potato` | vermelho | A |
| 1 | cada planta / Época de Plantio | `Q.bloco` (cel) | CADA PLANTA → ÉPOCA DE PLANTIO | `Item_Seeds_Radish` | osso e verde | B |
| 2 | fevereiro / condenada | `Q.bloco` (cel) | BATATA: FEVEREIRO A ABRIL · JULHO: CONDENADA | `Item_Potato` | âmbar | B |
| 3 | Semear / sem avisar | `Q.bloco` (cel) | TERRA ARADA → SEMEAR · AVISO: NENHUM | `Item_Potato` | âmbar | B |
| 5 | dois dias / agosto | `Q.bloco` (cel) | MÊS RUIM → MORTA EM MENOS DE 2 DIAS · BATATA: AGOSTO | `Item_Potato` | vermelho | A |
| 6 | pacote / época | `Q.bloco` (cel) | LER O PACOTE → ÉPOCA DE PLANTIO | `Item_Seeds_Radish` | verde | B |
| 7 | rabanete / trinta dias | `Q.bloco` (conta) | RABANETE · COLHE EM 30 DIAS | `Item_Radish` | verde | B |
| 8 | março / colheita extra | `Q.bloco` (cel) | BATATA → MARÇO: MELHOR MÊS · COLHEITA EXTRA (CHANCE) | `Item_Potato` | verde | B |
| 9 | rabanete / março | `Q.bloco` (lista) | JULHO: RABANETE ✓ · MARÇO: BATATA ✓ | `Item_Radish`, `Item_Potato` | verde | B |

Sem modal: T4 e T10. Saída por `Q.esconde` no começo da fala seguinte.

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
| fala | O jogo começa em julho. Você planta batata, e em agosto ela morreu. Por quê? | a perda do iniciante e a pergunta que o vídeo responde |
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
| duração | 5,8 s (15 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* no fundo da horta | ambiente de dia |
| modal | A · `Q.bloco` (cel): "JULHO: PLANTA BATATA → AGOSTO: MORTA", vermelho; entra em "planta batata" e "morreu" | a perda na tela |
| fato | agr-inicio-julho, agr-mes-batata, agr-batata-mes-ruim | começa em 9 de julho, fora do plantio da batata |

```tomada
{"fala": "O jogo começa em julho. Você planta batata, e em agosto ela morreu. Por quê?",
 "lugar": "cenario.horta:canteiro_batata",
 "hora": [16.0, 16.05],
 "acoes": [{"acao": "Loot:low", "de": 0, "alvo": "batata_morta@21,27"}, {"acao": "Emote:thumbsdown", "palavra": "morreu", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "vegetacao.plantio_Potatoes_3"],
 "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"},
 "modais": [{"palavra": "planta batata", "numeros": [], "nivel": "A"}, {"palavra": "morreu", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "vegetacao.plantio_Potatoes_3", "onde": "fileira x 18–25, z 27", "estado": "morta"}, {"id": "objeto.wateringcanground", "onde": "26,1; 22"}, {"id": "objeto.gardenfork", "onde": "26; 30"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "fim de tarde na horta"}],
 "entra_de": "abertura",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "planta batata", "onde": "modal", "ve": "JULHO: PLANTA BATATA"}, {"palavra": "morreu", "onde": "cena", "ve": "a fileira inteira de batata seca", "id": "vegetacao.plantio_Potatoes_3"}]},
 "termos": []}
```

### T1 · fácil · cada planta tem sua época
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, o básico: cada planta tem a sua Época de Plantio, os meses certos. | o que é, antes de qualquer exemplo |
| lugar | `cenario.horta`*, bancada de mudas (x 24–26, z 5) | os pacotes lado a lado |
| luz | 16 h 06 → 16 h 12; exterior; verão; sol baixo a oeste, luz quente, sombra comprida nas fileiras | o vídeo volta ao começo do jogo |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia; pega `objeto.potatoseedbag_ground` na direita | o exemplo da próxima fala |
| animação | `animacao.s_lootmid` | pega o pacote na bancada |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `movel.carpentry_02_54`* (x 24–26, z 5); `objeto.radishseedbag_ground` (tampo, x 24,3); `objeto.potatoseedbag_ground` (tampo, x 25; vai para a mão direita); `objeto.carrotseedbag_ground` (tampo, x 25,5) | três pacotes = cada planta com a sua época |
| chão | terra junto da bancada | piso do mapa |
| câmera | médio, de lado, os três pacotes inteiros na bancada | itens da fala legíveis |
| transição | passagem: volta de agosto para julho | a T0 foi a consequência; daqui em diante é a explicação |
| duração | 5,4 s (14 palavras ÷ 2,6) | estimada; a voz real manda |
| som | nenhum: o ambiente da T0 continua | sem ação com som próprio forte |
| modal | B · `Q.bloco` (cel): "CADA PLANTA → ÉPOCA DE PLANTIO", osso e verde; entra em "cada planta" e "Época de Plantio" | o termo do jogo com o que significa |
| fato | agr-meses-plantio | cada planta tem sua Época de Plantio |

```tomada
{"fala": "Primeiro, o básico: cada planta tem a sua Época de Plantio, os meses certos.",
 "lugar": "cenario.horta:bancada_mudas",
 "hora": [16.1, 16.2],
 "acoes": [{"acao": "Loot", "palavra": "Época", "alvo": "pacote_batata@25,5", "pega": {"item": "objeto.potatoseedbag_ground", "mao": "R"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "cada planta", "numeros": [], "nivel": "B"}, {"palavra": "Época de Plantio", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.carpentry_02_54", "onde": "x 24–26, z 5"}, {"id": "objeto.radishseedbag_ground", "onde": "tampo, x 24,3"}, {"id": "objeto.potatoseedbag_ground", "onde": "tampo, x 25; vai para a mão direita"}, {"id": "objeto.carrotseedbag_ground", "onde": "tampo, x 25,5"}],
 "sons": [],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "cada planta", "onde": "cena", "ve": "três pacotes de sementes diferentes na bancada", "id": "objeto.radishseedbag_ground"}, {"palavra": "Época de Plantio", "onde": "modal", "ve": "ÉPOCA DE PLANTIO"}]},
 "termos": [],
 "passagem": "de agosto (consequência) de volta ao começo de julho; a hora do dia segue andando"}
```

### T2 · fácil · julho está fora da época da batata
| campo | decisão | motivo |
|---|---|---|
| fala | A da batata vai de fevereiro a abril. Plantou fora desses meses, como em julho? Ela perde saúde mais depressa. | o que acontece com a batata do gancho e por quê |
| lugar | `cenario.horta`*, canteiro de batata (z 27) | o resultado de plantar fora da época |
| luz | 16 h 15 → 16 h 21; exterior; verão; sol baixo a oeste, luz quente, sombra comprida nas fileiras | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.potatoseedbag_ground` na direita | veio da bancada |
| animação | `animacao.s_lootlow` | abaixa e confere o pé doente |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `vegetacao.plantio_Potatoes_5` (x 18–25, z 27, doente); `objeto.potatoseedbag_ground` (mão direita); `objeto.wateringcanground` (26,1; 22) | a batata plantada em julho |
| chão | terra escura do canteiro | piso do mapa |
| câmera | perto, de lado, o pacote e o pé doente no mesmo quadro | causa e resultado juntos |
| transição | corte: foi até o canteiro | lugar novo |
| duração | 8,1 s (21 palavras ÷ 2,6) | estimada; a voz real manda |
| som | nenhum: só o ambiente | sem ação com som próprio |
| modal | B · `Q.bloco` (cel): "BATATA: FEVEREIRO A ABRIL · JULHO: CONDENADA", âmbar; entra em "fevereiro" e "condenada" | os meses certos e o que acontece fora deles |
| fato | agr-mes-batata, agr-fora-do-mes | fora dos meses a planta nasce condenada e perde mais saúde |

```tomada
{"fala": "A da batata vai de fevereiro a abril. Plantou fora desses meses, como em julho? Ela perde saúde mais depressa.",
 "lugar": "cenario.horta:canteiro_batata",
 "hora": [16.25, 16.35],
 "acoes": [{"acao": "Loot:low", "palavra": "julho", "alvo": "batata_doente@21,27"}],
 "maos_inicio": {"R": "objeto.potatoseedbag_ground", "L": null},
 "quem": ["S", "vegetacao.plantio_Potatoes_5"],
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "fevereiro", "numeros": [], "nivel": "B"}, {"palavra": "condenada", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "vegetacao.plantio_Potatoes_5", "onde": "x 18–25, z 27", "estado": "doente"}, {"id": "objeto.potatoseedbag_ground", "onde": "mão direita"}, {"id": "objeto.wateringcanground", "onde": "26,1; 22"}],
 "sons": [],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "fevereiro", "onde": "modal", "ve": "BATATA: FEVEREIRO A ABRIL"}, {"palavra": "julho", "onde": "animacao", "ve": "ele abaixa no pé plantado em julho"}, {"palavra": "perde saúde", "onde": "cena", "ve": "o pé de batata doente", "id": "vegetacao.plantio_Potatoes_5"}]},
 "termos": [],
 "passagem": "alguns dias de julho: a batata brotou doente"}
```

### T3 · médio · o jogo deixa errar
| campo | decisão | motivo |
|---|---|---|
| fala | O jogo deixa você errar. Na terra arada, o menu Semear aceita sem avisar. | onde o erro acontece |
| lugar | `cenario.horta`*, canteiro de batata arado (z 27) | onde se planta |
| luz | 16 h 24 → 16 h 30; exterior; verão; sol baixo a oeste, luz quente, sombra comprida nas fileiras | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.potatoseedbag_ground` na direita | a semente fora de época |
| animação | `animacao.s_lootlow` (Semear) | clipe de semear do jogo |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `vegetacao.vegetation_farming_01_1` (fileira x 18–25, z 27, arada); `objeto.potatoseedbag_ground` (mão direita); `objeto.gardenhoe` (26; 24,3); `objeto.wateringcanground` (26,1; 22) | terra pronta e ferramentas do nicho |
| chão | terra arada | estado do jogo antes de semear |
| câmera | aberto, do alto, a fileira arada inteira e ele abaixado | mostra que nada acusa o erro |
| transição | corte: a fileira agora arada, antes de semear | volta ao momento do erro |
| duração | 5,4 s (14 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.agricultura_e_pesca_player_farming_sow_seeds_01_ogg`* na semente caindo na terra | som do jogo para Semear |
| modal | B · `Q.bloco` (cel): "TERRA ARADA → SEMEAR · AVISO: NENHUM", âmbar; entra em "Semear" e "sem avisar" | onde se faz e o silêncio do menu |
| fato | agr-menu-sem-aviso | o rótulo de época só aparece no modo de trapaça |

```tomada
{"fala": "O jogo deixa você errar. Na terra arada, o menu Semear aceita sem avisar.",
 "lugar": "cenario.horta:canteiro_batata",
 "hora": [16.4, 16.5],
 "acoes": [{"acao": "Lua:ISSeedActionNew", "palavra": "Semear", "alvo": "terra_arada@21,27"}],
 "maos_inicio": {"R": "objeto.potatoseedbag_ground", "L": null},
 "quem": ["S"],
 "camera": {"tipo": "alto", "excecao": "vista do alto: a fileira inteira (C5)"},
 "modais": [{"palavra": "Semear", "numeros": [], "nivel": "B"}, {"palavra": "sem avisar", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "vegetacao.vegetation_farming_01_1", "onde": "fileira x 18–25, z 27", "estado": "arada"}, {"id": "objeto.potatoseedbag_ground", "onde": "mão direita"}, {"id": "objeto.gardenhoe", "onde": "26; 24,3"}, {"id": "objeto.wateringcanground", "onde": "26,1; 22"}],
 "sons": [{"id": "sow_seeds_01", "causa": "semente cai na terra"}],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "terra arada", "onde": "cena", "ve": "a fileira arada onde ele planta", "id": "vegetacao.vegetation_farming_01_1"}, {"palavra": "Semear", "onde": "animacao", "ve": "ele semeia a batata em julho, e o jogo aceita"}, {"palavra": "sem avisar", "onde": "modal", "ve": "AVISO: NENHUM"}]},
 "termos": [],
 "passagem": "volta ao dia do plantio, em julho"}
```

### T4 · extra · época certa não basta
| campo | decisão | motivo |
|---|---|---|
| fala | Só que plantar na época certa não basta. Cada planta também tem um mês ruim. | a virada |
| lugar | `cenario.horta`*, portão do canteiro (x 24, z 22) | todas as fileiras atrás dele |
| luz | 16 h 36 → 16 h 39; exterior; verão; sol baixo a oeste, luz quente, sombra comprida nas fileiras | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | mão livre para o gesto de negação |
| animação | `animacao.s_emoteno` | a fala nega: gesto de negação de frente |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `vegetacao.plantio_Tomato_6` (fileira z 21, saudável); `vegetacao.plantio_Cabbages_6` (fileira z 23, saudável); `vegetacao.plantio_Corn_6` (fileira z 17, saudável) | horta viva: ainda parece tudo certo |
| chão | trilha de terra | passagem do mapa |
| câmera | perto, de frente, no rosto | a reação segura a virada |
| transição | corte: foi até o portão | mãos livres |
| duração | 4,6 s (12 palavras ÷ 2,6) | estimada; a voz real manda |
| som | nenhum: gesto sem som do jogo | a voz carrega |
| modal | sem modal: a frase apresenta o problema e a T5 explica | uma ideia por vez |
| fato | agr-mes-ruim-mata | a planta no mês certo também pega o mês ruim |

```tomada
{"fala": "Só que plantar na época certa não basta. Cada planta também tem um mês ruim.",
 "lugar": "cenario.horta:portao",
 "hora": [16.6, 16.65],
 "acoes": [{"acao": "Emote:no", "palavra": "não basta", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [],
 "sem_modal": "apresenta o problema; a resposta está na T5",
 "objetos": [{"id": "vegetacao.plantio_Tomato_6", "onde": "fileira z 21", "estado": "saudável"}, {"id": "vegetacao.plantio_Cabbages_6", "onde": "fileira z 23", "estado": "saudável"}, {"id": "vegetacao.plantio_Corn_6", "onde": "fileira z 17", "estado": "saudável"}],
 "sons": [],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "época certa", "onde": "cena", "ve": "a horta viva atrás dele", "id": "vegetacao.plantio_Tomato_6"}, {"palavra": "não basta", "onde": "animacao", "ve": "ele nega de frente"}]},
 "termos": []}
```

### T5 · extra · o mês ruim mata
| campo | decisão | motivo |
|---|---|---|
| fala | Nele, quase toda planta ao ar livre morre em menos de dois dias. O da batata começa em agosto. | explica a virada e responde o agosto do gancho |
| lugar | `cenario.horta`*, canteiro de batata (z 27) | o mesmo da T0 |
| luz | 16 h 48 → 16 h 54; exterior; verão; sol baixo a oeste, luz quente, sombra comprida nas fileiras; já é agosto | a consequência |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | continua de mãos livres |
| animação | chega andando pelo deslocamento do kit (`seq`, clipe `animacao.s_walk`) → `animacao.s_lootlow`; em "morre", reação ao ver o pé morto | anda ao longo da fileira, abaixa e sente a perda |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `vegetacao.plantio_Potatoes_5` (x 18–20, z 27, doente); `vegetacao.plantio_Potatoes_5` (x 21–23, z 27, morrendo); `vegetacao.plantio_Potatoes_5` (x 24–25, z 27, morta) | as três quedas lado a lado, como estágios |
| chão | terra escura | piso do mapa |
| câmera | segue ele pela fileira, do pé doente ao morto; leve aproximação em "morre" | a câmera conta a queda |
| transição | passagem: virou agosto | mês ruim da batata |
| duração | 7,3 s (19 palavras ÷ 2,6) | estimada; a voz real manda |
| som | nenhum: a planta morre em silêncio, como no jogo | sem som inventado |
| modal | A · `Q.bloco` (cel): "MÊS RUIM → MORTA EM MENOS DE 2 DIAS · BATATA: AGOSTO", vermelho; entra em "dois dias" e "agosto" | a virada, a capa e a resposta do gancho |
| fato | agr-mes-ruim-mata, agr-mes-ruim-excecao, agr-batata-mes-ruim | de 100 a zero em cerca de 36 h; cenoura e couve crescidas resistem, por isso "quase toda" |

```tomada
{"fala": "Nele, quase toda planta ao ar livre morre em menos de dois dias. O da batata começa em agosto.",
 "lugar": "cenario.horta:canteiro_batata",
 "hora": [16.8, 16.9],
 "acoes": [{"acao": "Loot:low", "palavra": "morre", "alvo": "batata_morta@24,27"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "vegetacao.plantio_Potatoes_5"],
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "dois dias", "numeros": ["2"], "nivel": "A"}, {"palavra": "agosto", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "vegetacao.plantio_Potatoes_5", "onde": "x 18–20, z 27", "estado": "doente"}, {"id": "vegetacao.plantio_Potatoes_5", "onde": "x 21–23, z 27", "estado": "morrendo"}, {"id": "vegetacao.plantio_Potatoes_5", "onde": "x 24–25, z 27", "estado": "morta"}],
 "sons": [],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "ao ar livre", "onde": "cena", "ve": "os pés de batata do canteiro aberto", "id": "vegetacao.plantio_Potatoes_5"}, {"palavra": "morre", "onde": "animacao", "ve": "ele abaixa no pé morto, no fim da fileira"}, {"palavra": "dois dias", "onde": "modal", "ve": "MORTA EM MENOS DE 2 DIAS"}, {"palavra": "agosto", "onde": "modal", "ve": "BATATA: AGOSTO"}]},
 "termos": [],
 "passagem": "de julho para o começo de agosto",
 "reacoes": [{"tipo": "decepcao", "palavra": "morre"}],
 "derivados": [{"numero": "2", "motivo": "cerca de 36 horas = menos de dois dias (agr-mes-ruim-mata)"}]}
```

### T6 · médio · o pacote ensina a época
| campo | decisão | motivo |
|---|---|---|
| fala | O que fazer? Antes de plantar, leia o pacote de sementes. Ele ensina a época daquela planta. | primeiro passo da solução |
| lugar | `cenario.horta`*, bancada de mudas (x 24, z 5) | volta aos pacotes |
| luz | 17 h 00 → 17 h 06; exterior; verão; sol baixo a oeste, luz quente, sombra comprida nas fileiras | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia; pega `objeto.radishseedbag_ground` na direita | o pacote que ele vai ler |
| animação | `animacao.s_lootmid` → `animacao.s_lookphoto` | o jogo lê o pacote com o clipe de olhar foto |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `movel.carpentry_02_54`* (x 24–26, z 5); `objeto.radishseedbag_ground` (tampo, x 24,3; vai para a mão direita); `objeto.potatoseedbag_ground` (tampo, x 25); `objeto.carrotseedbag_ground` (tampo, x 25,5) | pacotes na bancada |
| chão | terra junto da bancada | piso do mapa |
| câmera | perto, de lado, o pacote inteiro na altura do peito | a leitura é o assunto |
| transição | corte: voltou à bancada | lugar da T1; volta a julho |
| duração | 6,5 s (17 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.jogo_b42_player_reading_book_page_flip_01_ogg`* no pacote virado na mão | leitura |
| modal | B · `Q.bloco` (cel): "LER O PACOTE → ÉPOCA DE PLANTIO", verde; entra em "pacote" e "época" | nomes do jogo |
| fato | agr-pacotes-epoca | cada pacote ensina a época da própria planta |

```tomada
{"fala": "O que fazer? Antes de plantar, leia o pacote de sementes. Ele ensina a época daquela planta.",
 "lugar": "cenario.horta:bancada_mudas",
 "hora": [17.0, 17.1],
 "acoes": [{"acao": "Loot", "de": 0, "alvo": "bancada@24.3,5", "pega": {"item": "objeto.radishseedbag_ground", "mao": "R"}}, {"acao": "Read:photo", "palavra": "leia", "alvo": "pacote_rabanete@mao"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "pacote", "numeros": [], "nivel": "B"}, {"palavra": "época", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.carpentry_02_54", "onde": "x 24–26, z 5"}, {"id": "objeto.radishseedbag_ground", "onde": "tampo, x 24,3; vai para a mão direita"}, {"id": "objeto.potatoseedbag_ground", "onde": "tampo, x 25"}, {"id": "objeto.carrotseedbag_ground", "onde": "tampo, x 25,5"}],
 "sons": [{"id": "page_flip_01", "causa": "pacote virado na mão"}],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "passo", "partes": [{"palavra": "leia", "onde": "animacao", "ve": "ele lê o pacote de rabanete na mão"}, {"palavra": "época", "onde": "modal", "ve": "ÉPOCA DE PLANTIO"}]},
 "termos": [],
 "passagem": "volta para julho, antes de plantar"}
```

### T7 · médio · julho é de rabanete
| campo | decisão | motivo |
|---|---|---|
| fala | Se o seu jogo começou em julho, plante rabanete. Em cerca de trinta dias, dá para colher. | o que plantar no começo do jogo |
| lugar | `cenario.horta`*, canteiro do rabanete (x 18–25, z 25) | fileira ao lado da batata |
| luz | 17 h 12 → 17 h 18; exterior; verão; sol baixo a oeste, dourado, sombra comprida nas fileiras | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.trowel` na direita | Pá de Jardinagem, ferramenta de arar |
| animação | `animacao.s_dig_trowel` | ação-assinatura: arar |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `vegetacao.vegetation_farming_01_1` (fileira x 18–25, z 25, arada); `objeto.trowel` (mão direita); `objeto.radishseedbag_ground` (beira do canteiro, 20,4; 24,4); `objeto.redradish_ground` (beira do canteiro, 21,8; 24,4) | pacote e rabanete na beira do canteiro |
| chão | terra virando sulco | resultado da ação |
| câmera | médio, de perfil, ele e a fileira, com a pá entrando na terra | o contato aparece e o plano muda |
| transição | corte: guardou o pacote e pegou a pá | item trocado fora de quadro |
| duração | 6,5 s (17 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.agricultura_e_pesca_player_farming_dig_furrow_throwel_01_ogg`* na pá entrando na terra | som do jogo para arar com a pá |
| modal | B · `Q.bloco` (conta): "RABANETE · COLHE EM 30 DIAS", verde; entra em "rabanete" e "trinta dias" | a dica prática; o contador vai de 0 a 30 |
| fato | agr-mes-rabanete, agr-inicio-julho | plantio de fevereiro a agosto; 144 h × 5 fases = 30 dias |

```tomada
{"fala": "Se o seu jogo começou em julho, plante rabanete. Em cerca de trinta dias, dá para colher.",
 "lugar": "cenario.horta:canteiro_rabanete",
 "hora": [17.2, 17.3],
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

### T8 · extra · a batata fica guardada
| campo | decisão | motivo |
|---|---|---|
| fala | E a batata? Guarde o pacote e plante em março, o Melhor Mês dela: pode vir colheita extra. | o destino da batata |
| lugar | `cenario.horta`*, bancada de mudas (x 25, z 5) | onde a semente fica guardada |
| luz | 17 h 27 → 17 h 33; exterior; verão; sol baixo a oeste, dourado, sombra comprida nas fileiras | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.potatoseedbag_ground` na direita → larga na bancada | a semente que espera |
| animação | `animacao.s_lootmid` | põe o pacote de batata de volta na bancada |
| animais | nenhum: a planta é o assunto; galinhas do mapa ficam fora do quadro | nada tira o olho da planta |
| objetos | `movel.carpentry_02_54`* (x 24–26, z 5); `objeto.potatoseedbag_ground` (mão direita; larga no tampo, x 25); `objeto.carrotseedbag_ground` (tampo, x 25,5); `objeto.gardenbasket_ground` (26; 6) | a batata guardada |
| chão | terra junto da bancada | piso do mapa |
| câmera | perto, de lado, o pacote descendo até o tampo | o gesto de guardar legível |
| transição | corte: voltou à bancada com o pacote de batata | outra planta |
| duração | 6,9 s (18 palavras ÷ 2,6) | estimada; a voz real manda |
| som | nenhum: só o ambiente | sem ação com som próprio forte |
| modal | B · `Q.bloco` (cel): "BATATA → MARÇO: MELHOR MÊS · COLHEITA EXTRA (CHANCE)", verde; entra em "março" e "colheita extra" | quando plantar e o que se ganha |
| fato | bat-meses | março é o melhor mês da batata: chance de colheita extra |

```tomada
{"fala": "E a batata? Guarde o pacote e plante em março, o Melhor Mês dela: pode vir colheita extra.",
 "lugar": "cenario.horta:bancada_mudas",
 "hora": [17.45, 17.55],
 "acoes": [{"acao": "Loot", "palavra": "Guarde", "alvo": "bancada@25,5", "larga": {"item": "objeto.potatoseedbag_ground", "mao": "R", "onde": "tampo da bancada x 25"}}],
 "maos_inicio": {"R": "objeto.potatoseedbag_ground", "L": null},
 "quem": ["S"],
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "março", "numeros": [], "nivel": "B"}, {"palavra": "colheita extra", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.carpentry_02_54", "onde": "x 24–26, z 5"}, {"id": "objeto.potatoseedbag_ground", "onde": "mão direita; larga no tampo, x 25"}, {"id": "objeto.carrotseedbag_ground", "onde": "tampo, x 25,5"}, {"id": "objeto.gardenbasket_ground", "onde": "26; 6"}],
 "sons": [],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "passo", "partes": [{"palavra": "Guarde", "onde": "animacao", "ve": "ele põe o pacote de batata na bancada"}, {"palavra": "março", "onde": "modal", "ve": "MARÇO: MELHOR MÊS"}, {"palavra": "colheita extra", "onde": "modal", "ve": "COLHEITA EXTRA (CHANCE)"}]},
 "termos": []}
```

### T9 · fecho · a regra inteira
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: em julho, plante rabanete. A batata espera março. | resumo prático |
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
| duração | 3,5 s (9 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.agricultura_e_pesca_player_farming_sow_seeds_01_ogg`* na semente caindo na terra | som do jogo |
| modal | B · `Q.bloco` (lista): "JULHO: RABANETE ✓ · MARÇO: BATATA ✓", verde; entra em "rabanete" e "março" | a regra para salvar |
| fato | agr-mes-rabanete, agr-mes-batata | os dois meses já foram ditos |

```tomada
{"fala": "Resumindo: em julho, plante rabanete. A batata espera março.",
 "lugar": "cenario.horta:canteiro_batata",
 "hora": [17.9, 18.0],
 "acoes": [{"acao": "Lua:ISSeedActionNew", "de": 0, "alvo": "terra_arada@23,27"}],
 "maos_inicio": {"R": "objeto.potatoseedbag_ground", "L": null},
 "quem": ["S"],
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "rabanete", "numeros": [], "nivel": "B"}, {"palavra": "março", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "vegetacao.plantio_Potatoes_2", "onde": "x 18–22, z 27", "estado": "saudável"}, {"id": "vegetacao.vegetation_farming_01_1", "onde": "x 23–25, z 27", "estado": "arada"}, {"id": "objeto.potatoseedbag_ground", "onde": "mão direita"}, {"id": "objeto.gardenbasket_ground", "onde": "26; 27"}, {"id": "objeto.redradish_ground", "onde": "dentro do cesto, 26; 27"}],
 "sons": [{"id": "sow_seeds_01", "causa": "semente cai na terra"}],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "recap", "partes": [{"palavra": "rabanete", "onde": "cena", "ve": "os rabanetes colhidos no cesto", "id": "objeto.redradish_ground"}, {"palavra": "batata", "onde": "animacao", "ve": "ele semeia a batata em março"}, {"palavra": "março", "onde": "modal", "ve": "MARÇO: BATATA ✓"}]},
 "termos": [],
 "passagem": "do verão para março: a estação da cena vira primavera"}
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
| objetos | `vegetacao.plantio_Potatoes_2` (x 18–22, z 27, saudável); `vegetacao.vegetation_farming_01_1` (x 23–25, z 27, semeada na T9, ainda sem broto); `objeto.potatoseedbag_ground` (26; 27,4); `objeto.gardenbasket_ground` (26; 27); `objeto.gardenhoe` (26; 24,3) | verde-broto no fim |
| chão | trilha de terra | piso do mapa |
| câmera | perto nele e sobe até a horta inteira | último plano sobe (G6) |
| transição | corte: levantou e largou o pacote | mão livre |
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
 "objetos": [{"id": "vegetacao.plantio_Potatoes_2", "onde": "x 18–22, z 27", "estado": "saudável"}, {"id": "vegetacao.vegetation_farming_01_1", "onde": "x 23–25, z 27", "estado": "semeada na T9, sem broto"}, {"id": "objeto.potatoseedbag_ground", "onde": "26; 27,4"}, {"id": "objeto.gardenbasket_ground", "onde": "26; 27"}, {"id": "objeto.gardenhoe", "onde": "26; 24,3"}],
 "sons": [],
 "entra_de": "corte",
 "bicho_acao": null,
 "costas": false,
 "exemplo": "nenhum: pergunta e envio; a regra já foi recapitulada na T9",
 "termos": []}
```

## Voz (ElevenLabs)
Gerar só com o ok do Bruno. Um parágrafo por degrau.

[curioso] O jogo começa em julho. Você planta batata, e em agosto ela morreu. Por quê?

[calmo] Primeiro, o básico: cada planta tem a sua Época de Plantio, os meses certos.
A da batata vai de fevereiro a abril. Plantou fora desses meses, como em julho? Ela perde saúde mais depressa.
O jogo deixa você errar. Na terra arada, o menu Semear aceita sem avisar.

[sério] Só que plantar na época certa não basta. Cada planta também tem um mês ruim.
Nele, quase toda planta ao ar livre morre em menos de dois dias. O da batata começa em agosto.

[confiante] O que fazer? Antes de plantar, leia o pacote de sementes. Ele ensina a época daquela planta.
Se o seu jogo começou em julho, plante rabanete. Em cerca de trinta dias, dá para colher.
E a batata? Guarde o pacote e plante em março, o Melhor Mês dela: pode vir colheita extra.

[animado] Resumindo: em julho, plante rabanete. A batata espera março.
O que você plantou no primeiro dia? Manda pra quem plantou batata.

## Ideias para outros vídeos
- Cenoura e Couve resistem ao mês ruim depois de crescer: até quando dá para arriscar?
- Horta dentro de casa: por que a planta morre no quarto e vive na estufa.
- A lua muda a saúde da planta ao nascer.
- Mês Desfavorável: com Agricultura 0, o plantio vira sorteio (cortado deste episódio).
- Melhor Mês: a planta nasce com mais saúde (cortado deste episódio).

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- Kit: `luzDoJogo` fixa a estação na criação da luz, então verão e primavera no mesmo vídeo pedem suporte novo. Sem ele, T9 e T10 ficam na luz de verão e o "março" fica só na modal.
- Mapa: a fileira z 25 é cenoura no `horta.cena.json`. O rabanete entra na metade x 18–25 só no episódio; o mapa não muda.
- Kit: não há reação de susto; T5 usa `decepcao`, que existe. Se o susto entrar no kit, trocar o tipo em `reacoes`.
- Aprovação pendente dos itens com `*`.
