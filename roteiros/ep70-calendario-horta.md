---
ep: 70
tema: Calendário da horta (o mês certo, o de risco e o mês que mata)
responsavel: bruno
status: rascunho
nicho: Horta e plantio
build: B42.22
fatos: [agr-inicio-julho, agr-mes-batata, agr-batata-mes-ruim, agr-meses-plantio, agr-fora-do-mes, agr-menu-sem-aviso, agr-mes-ruim-mata, agr-mes-ruim-excecao, agr-pacotes-epoca, agr-mes-rabanete, bat-meses]
luz: fim de tarde na horta (16 h → 18 h 03), exterior, só sol baixo a oeste; quente até 17 h 06, dourado a partir da T7
estacao: verão (T0–T8: o jogo padrão começa em 9 de julho); T9 e T10 em primavera, com passagem declarada
acao: arar, semear e inspecionar (DigTrowel → Lua:ISSeedActionNew), fecho com forcado no portão; zumbis de fundo atrás da cerca
destaque: nível A em T0 (julho → agosto: morta) e T5 (mês ruim), vermelho; o resto B em verde-broto
variacoes: vegetacao.plantio_Potatoes_2, vegetacao.plantio_Potatoes_5, vegetacao.plantio_Tomato_6, vegetacao.plantio_Cabbages_6
tomadas: falas reescritas 22/12 (a revisar)
---

# EP70 — A batata de julho morre em agosto · ROTEIRO v1

> **Base para refazer** (Bruno, 25/12): era o EP67. Pesquisa e lugar valem; gancho, falas e tomadas passam pelo agente `roteirista` no formato novo (sem abertura, convite). Ângulo em `canal/pauta-ep67-76.md`.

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
| zumbi | `zumbi.traje_farmer_m`, `zumbi.traje_redneck_f`, `zumbi.14`, `zumbi.traje_generic02_m` | sim | cerca oeste (T0, T2–T5, T7) |
| zumbi | `zumbi.traje_farmer_f`, `zumbi.09`, `zumbi.traje_generic03_m` | sim | ao longe, vistos da bancada (T1, T6, T8) |
| zumbi | `zumbi.traje_redneck_m`, `zumbi.traje_generic04_f`, `zumbi.02` | sim | portão (T9 chegam, T10 morrem) |
| arma | `objeto.gardenfork` (Forcado de Jardim, lança no jogo) | sim | T10 |
| animação | `animacao.s_attackspear01_hit`, `s_attackspear02_hit`, `s_attackspear02_crithit`, `s_walkbwdaimspear`; `animacao.z_walk`, `z_walk3`, `z_fenceclaw`, `z_hitdeath_spear01`, `z_hitdeath_spear02` | sim | luta e fundo vivo |
| som | `som.zumbis_zombierand1_wav`, `_3`, `som.zumbis_zombiehit1_wav`, `_2`, `_3` | não * | zumbi ao fundo e estocada |
| efeito | nenhum: não achei efeito aprovado que o tema peça | — | a planta conta a história |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`, `som.agricultura_e_pesca_player_farming_dig_furrow_throwel_01_ogg`, `som.agricultura_e_pesca_player_farming_sow_seeds_01_ogg`, `som.jogo_b42_player_reading_book_page_flip_01_ogg` | não * | nenhum som do catálogo está aprovado hoje |

## Identidade
- **Paleta:** verde-broto sobre terra escura; vermelho só na perda (T0, T5).
- **Luz:** fim de tarde quente, dourado a partir da T7, sombra comprida; termina no quase pôr do sol de março.
- **Câmera:** paralela às fileiras: a fileira é a linha do tempo da planta.
- **Ação:** arar, semear; no fecho, forcado. **Objeto-símbolo:** o pacote de sementes. **Acessório:** Regador no chão.
- **Difere dos vizinhos:** EP66 é casa ao meio-dia, verde-mofo; EP69 é galinheiro de manhã, amarelo-gema.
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
| animação | `animacao.s_walk` → `animacao.s_lootlow` → `animacao.s_walk` → `animacao.s_lootlow`; zumbis `animacao.z_walk` e `animacao.z_fenceclaw` | anda pela fileira, confere o pé morto, anda ao seguinte e confere de novo; a decepção é só no rosto |
| linha do tempo | 0–1 s: anda pela fileira morta (câmera do alto); zumbis chegam andando à cerca oeste · 1–2 s: chega ao pé morto; 2 zumbis começam a raspar a cerca · 2–3 s: abaixa no pé; modal "JULHO: PLANTA BATATA" · 3–4 s: levanta; modal "AGOSTO: MORTA" em "morreu", rosto de decepção · 4–5 s: anda ao pé seguinte; zumbis ao fundo batem na cerca · 5–5,8 s: abaixa nele em "Por quê?" | cada segundo com ação do jogo |
| animais | `zumbi.traje_farmer_m`, `zumbi.traje_redneck_f`, `zumbi.14`, `zumbi.traje_generic02_m` — cerca oeste (x 16,4; z 25–30), do lado de fora: 2 andando, 2 raspando a cerca; galinhas fora do quadro | fundo vivo do jogo, skins diferentes |
| objetos | `vegetacao.plantio_Potatoes_3` (fileira x 18–25, z 27, morta); `objeto.wateringcanground` (26,1; 22); `objeto.gardenfork` (18; 24,8, junto do portão oeste) | a fileira inteira perdida |
| chão | terra escura do canteiro | piso do mapa |
| câmera | abre do alto com a fileira morta e desce até o médio nele | lugar antes do assunto (C5) |
| transição | corte (da abertura) | começo do vídeo |
| duração | 5,8 s (15 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.zumbis_zombierand1_wav`* no zumbi na cerca oeste; `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* no fundo da horta | ambiente de dia |
| modal | A · `Q.bloco` (cel): "JULHO: PLANTA BATATA → AGOSTO: MORTA", vermelho; entra em "planta batata" e "morreu" | a perda na tela |
| fato | agr-inicio-julho, agr-mes-batata, agr-batata-mes-ruim | começa em 9 de julho, fora do plantio da batata |

```tomada
{"fala": "O jogo começa em julho. Você planta batata, e em agosto ela morreu. Por quê?",
 "lugar": "cenario.horta:canteiro_batata",
 "hora": [16.0, 16.05],
 "acoes": [{"acao": "animacao.s_walk", "alvo": "batata_morta@21,27", "de": 0}, {"acao": "Loot:low", "palavra": "planta", "alvo": "batata_morta@21,27"}, {"acao": "animacao.s_walk", "alvo": "batata_morta@22,27", "palavra": "morreu"}, {"acao": "Loot:low", "palavra": "Por", "alvo": "batata_morta@22,27"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "vegetacao.plantio_Potatoes_3", "zumbi.traje_farmer_m", "zumbi.traje_redneck_f", "zumbi.14", "zumbi.traje_generic02_m"],
 "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"},
 "modais": [{"palavra": "planta batata", "numeros": [], "nivel": "A"}, {"palavra": "morreu", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "vegetacao.plantio_Potatoes_3", "onde": "fileira x 18–25, z 27", "estado": "morta"}, {"id": "objeto.wateringcanground", "onde": "26,1; 22"}, {"id": "objeto.gardenfork", "onde": "18; 24,8 (encostado junto do portão oeste)"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "fim de tarde na horta"}, {"id": "som.zumbis_zombierand1_wav", "causa": "zumbi na cerca oeste"}],
 "entra_de": "abertura",
 "bicho_acao": null,
 "costas": false,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "planta batata", "onde": "modal", "ve": "JULHO: PLANTA BATATA"}, {"palavra": "morreu", "onde": "cena", "ve": "a fileira inteira de batata seca", "id": "vegetacao.plantio_Potatoes_3"}]},
 "termos": [],
 "reacoes": [{"tipo": "decepcao", "palavra": "morreu"}]}
```

### T1 · fácil · cada planta tem sua época
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, o básico: cada planta tem a sua Época de Plantio, os meses certos. | o que é, antes de qualquer exemplo |
| lugar | `cenario.horta`*, bancada de mudas (x 24–26, z 5) | os pacotes lado a lado |
| luz | 16 h 06 → 16 h 12; exterior; verão; sol baixo a oeste, luz quente, sombra comprida nas fileiras | o vídeo volta ao começo do jogo |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia; pega `objeto.potatoseedbag_ground` na direita | o exemplo da próxima fala |
| animação | `animacao.s_walk` → `animacao.s_lootmid` (2×) → `animacao.s_walk`; zumbis `animacao.z_walk` | chega à bancada, mexe no pacote de rabanete, pega o de batata e já sai andando |
| linha do tempo | 0–1 s: chega andando à bancada; zumbis andam ao longe · 1–2 s: ajeita o pacote de rabanete; modal "CADA PLANTA" · 2–3 s: passa a mão ao pacote de cenoura · 3–4 s: pega o de batata em "Época"; modal "ÉPOCA DE PLANTIO" · 4–5,4 s: vira com o pacote na mão e sai andando para a horta | cada segundo com ação do jogo |
| animais | `zumbi.traje_farmer_f`, `zumbi.09`, `zumbi.traje_generic03_m` — longe, entre as árvores (x 12–15; z 3–10): andando, a mais de 10 ladrilhos dele | fundo vivo do jogo, skins diferentes |
| objetos | `movel.carpentry_02_54`* (x 24–26, z 5); `objeto.radishseedbag_ground` (tampo, x 24,3); `objeto.potatoseedbag_ground` (tampo, x 25; vai para a mão direita); `objeto.carrotseedbag_ground` (tampo, x 25,5) | três pacotes = cada planta com a sua época |
| chão | terra junto da bancada | piso do mapa |
| câmera | médio, de lado, os três pacotes inteiros na bancada | itens da fala legíveis |
| transição | passagem: volta de agosto para julho | a T0 foi a consequência; daqui em diante é a explicação |
| duração | 5,4 s (14 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.zumbis_zombierand3_wav`* nos zumbis andando ao longe entre as árvores; o ambiente da T0 continua | sem ação com som próprio forte |
| modal | B · `Q.bloco` (cel): "CADA PLANTA → ÉPOCA DE PLANTIO", osso e verde; entra em "cada planta" e "Época de Plantio" | o termo do jogo com o que significa |
| fato | agr-meses-plantio | cada planta tem sua Época de Plantio |

```tomada
{"fala": "Primeiro, o básico: cada planta tem a sua Época de Plantio, os meses certos.",
 "lugar": "cenario.horta:bancada_mudas",
 "hora": [16.1, 16.2],
 "acoes": [{"acao": "animacao.s_walk", "alvo": "bancada@24.3,5", "de": 0}, {"acao": "Loot", "palavra": "cada", "alvo": "pacote_rabanete@24.3,5"}, {"acao": "Loot", "palavra": "Época", "alvo": "pacote_batata@25,5", "pega": {"item": "objeto.potatoseedbag_ground", "mao": "R"}}, {"acao": "animacao.s_walk", "alvo": "saida@25,7", "palavra": "meses"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "zumbi.traje_farmer_f", "zumbi.09", "zumbi.traje_generic03_m"],
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "cada planta", "numeros": [], "nivel": "B"}, {"palavra": "Época de Plantio", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.carpentry_02_54", "onde": "x 24–26, z 5"}, {"id": "objeto.radishseedbag_ground", "onde": "tampo, x 24,3"}, {"id": "objeto.potatoseedbag_ground", "onde": "tampo, x 25; vai para a mão direita"}, {"id": "objeto.carrotseedbag_ground", "onde": "tampo, x 25,5"}],
 "sons": [{"id": "som.zumbis_zombierand3_wav", "causa": "zumbis andando ao longe entre as árvores"}],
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
| animação | `animacao.s_walk` → `animacao.s_lootlow` (3 pés, andando entre eles); zumbis `animacao.z_fenceclaw` | inspeciona a fileira doente, pé por pé, com o pacote na mão |
| linha do tempo | 0–1 s: anda pela fileira com o pacote; zumbis encostam na cerca · 1–2 s: abaixa no 1º pé · 2–3 s: levanta; modal "BATATA: FEVEREIRO A ABRIL" · 3–4 s: anda ao 2º pé; zumbi raspa a cerca · 4–5 s: abaixa nele em "julho"; modal "JULHO: CONDENADA" · 5–6 s: levanta · 6–7 s: anda ao 3º pé · 7–8,1 s: abaixa nele em "perde saúde" | cada segundo com ação do jogo |
| animais | `zumbi.traje_farmer_m`, `zumbi.traje_redneck_f`, `zumbi.14`, `zumbi.traje_generic02_m` — cerca oeste (x 16,4; z 25–30), do lado de fora: raspando a cerca e andando atrás dela | fundo vivo do jogo, skins diferentes |
| objetos | `vegetacao.plantio_Potatoes_5` (x 18–25, z 27, doente); `objeto.potatoseedbag_ground` (mão direita); `objeto.wateringcanground` (26,1; 22) | a batata plantada em julho |
| chão | terra escura do canteiro | piso do mapa |
| câmera | perto, de lado, o pacote e o pé doente no mesmo quadro | causa e resultado juntos |
| transição | corte: foi até o canteiro | lugar novo |
| duração | 8,1 s (21 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.zumbis_zombierand1_wav`* no zumbi na cerca oeste; só o ambiente | sem ação com som próprio |
| modal | B · `Q.bloco` (cel): "BATATA: FEVEREIRO A ABRIL · JULHO: CONDENADA", âmbar; entra em "fevereiro" e "condenada" | os meses certos e o que acontece fora deles |
| fato | agr-mes-batata, agr-fora-do-mes | fora dos meses a planta nasce condenada e perde mais saúde |

```tomada
{"fala": "A da batata vai de fevereiro a abril. Plantou fora desses meses, como em julho? Ela perde saúde mais depressa.",
 "lugar": "cenario.horta:canteiro_batata",
 "hora": [16.25, 16.35],
 "acoes": [{"acao": "animacao.s_walk", "alvo": "batata_doente@20,27", "de": 0}, {"acao": "Loot:low", "palavra": "batata", "alvo": "batata_doente@20,27"}, {"acao": "animacao.s_walk", "alvo": "batata_doente@21,27", "palavra": "abril"}, {"acao": "Loot:low", "palavra": "julho", "alvo": "batata_doente@21,27"}, {"acao": "animacao.s_walk", "alvo": "batata_doente@22,27", "palavra": "Ela"}, {"acao": "Loot:low", "palavra": "perde", "alvo": "batata_doente@22,27"}],
 "maos_inicio": {"R": "objeto.potatoseedbag_ground", "L": null},
 "quem": ["S", "vegetacao.plantio_Potatoes_5", "zumbi.traje_farmer_m", "zumbi.traje_redneck_f", "zumbi.14", "zumbi.traje_generic02_m"],
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "fevereiro", "numeros": [], "nivel": "B"}, {"palavra": "condenada", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "vegetacao.plantio_Potatoes_5", "onde": "x 18–25, z 27", "estado": "doente"}, {"id": "objeto.potatoseedbag_ground", "onde": "mão direita"}, {"id": "objeto.wateringcanground", "onde": "26,1; 22"}],
 "sons": [{"id": "som.zumbis_zombierand1_wav", "causa": "zumbi na cerca oeste"}],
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
| animação | `animacao.s_lootmid` (Semear, 3 sulcos) com `animacao.s_walk` entre eles; zumbis `animacao.z_fenceclaw` | semeia sulco após sulco e o jogo aceita todos |
| linha do tempo | 0–1 s: semeia o 1º sulco (vista do alto); zumbis na cerca · 1–2 s: passo ao 2º sulco · 2–3 s: semeia em "terra arada"; modal "TERRA ARADA → SEMEAR" · 3–4 s: passo ao 3º sulco · 4–5,4 s: semeia em "sem avisar"; modal "AVISO: NENHUM" | cada segundo com ação do jogo |
| animais | `zumbi.traje_farmer_m`, `zumbi.traje_redneck_f`, `zumbi.14`, `zumbi.traje_generic02_m` — cerca oeste (x 16,4; z 25–30), do lado de fora: raspando a cerca | fundo vivo do jogo, skins diferentes |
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
 "acoes": [{"acao": "Lua:ISSeedActionNew", "de": 0, "alvo": "terra_arada@21,27"}, {"acao": "animacao.s_walk", "alvo": "terra_arada@22,27", "palavra": "errar"}, {"acao": "Lua:ISSeedActionNew", "palavra": "Semear", "alvo": "terra_arada@22,27"}, {"acao": "animacao.s_walk", "alvo": "terra_arada@23,27", "palavra": "aceita"}, {"acao": "Lua:ISSeedActionNew", "palavra": "sem", "alvo": "terra_arada@23,27"}],
 "maos_inicio": {"R": "objeto.potatoseedbag_ground", "L": null},
 "quem": ["S", "zumbi.traje_farmer_m", "zumbi.traje_redneck_f", "zumbi.14", "zumbi.traje_generic02_m"],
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
| lugar | `cenario.horta`*, corredor entre o tomate (z 21) e o repolho (z 23), x 19–22 | horta viva em volta dele |
| luz | 16 h 36 → 16 h 39; exterior; verão; sol baixo a oeste, luz quente, sombra comprida nas fileiras | continuidade |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | mão livre para o gesto de negação |
| animação | `animacao.s_lootlow` → `animacao.s_walk` → `animacao.s_emoteno` (andando) → `animacao.s_lootlow`; zumbis `animacao.z_walk` | confere os pés sadios entre as fileiras; nega em "não basta" sem parar de andar |
| linha do tempo | 0–1 s: abaixa e confere o tomate (z 21); zumbis andam atrás da cerca · 1–2 s: levanta e anda para o repolho · 2–3 s: nega com a cabeça e o braço em "não basta", ainda no passo · 3–4 s: abaixa no repolho (z 23) em "mês ruim" · 4–4,6 s: começa a levantar; zumbis seguem a cerca | cada segundo com ação do jogo |
| animais | `zumbi.traje_farmer_m`, `zumbi.traje_redneck_f`, `zumbi.14`, `zumbi.traje_generic02_m` — fora da cerca oeste (x 16,4; z 18–22), andando rente a ela, atrás da cerca | fundo vivo do jogo, skins diferentes |
| objetos | `vegetacao.plantio_Tomato_6` (fileira z 21, saudável); `vegetacao.plantio_Cabbages_6` (fileira z 23, saudável); `vegetacao.plantio_Corn_6` (fileira z 17, saudável) | horta viva: ainda parece tudo certo |
| chão | trilha de terra | passagem do mapa |
| câmera | perto, segue ele entre as fileiras, rosto de frente no "não basta" | a reação segura a virada |
| transição | corte: andou até as fileiras sadias, pacote guardado | mãos livres |
| duração | 4,6 s (12 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.zumbis_zombierand1_wav`* no zumbi atrás da cerca | som com causa no quadro |
| modal | sem modal: a frase apresenta o problema e a T5 explica | uma ideia por vez |
| fato | agr-mes-ruim-mata | a planta no mês certo também pega o mês ruim |

```tomada
{"fala": "Só que plantar na época certa não basta. Cada planta também tem um mês ruim.",
 "lugar": "cenario.horta:corredor_tomate_repolho",
 "hora": [16.6, 16.65],
 "acoes": [{"acao": "Loot:low", "de": 0, "alvo": "tomate@20,21"}, {"acao": "animacao.s_walk", "alvo": "repolho@21,23", "palavra": "certa"}, {"acao": "Emote:no", "palavra": "não basta", "alvo": "camera"}, {"acao": "Loot:low", "palavra": "mês", "alvo": "repolho@21,23"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "zumbi.traje_farmer_m", "zumbi.traje_redneck_f", "zumbi.14", "zumbi.traje_generic02_m"],
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [],
 "sem_modal": "apresenta o problema; a resposta está na T5",
 "objetos": [{"id": "vegetacao.plantio_Tomato_6", "onde": "fileira z 21", "estado": "saudável"}, {"id": "vegetacao.plantio_Cabbages_6", "onde": "fileira z 23", "estado": "saudável"}, {"id": "vegetacao.plantio_Corn_6", "onde": "fileira z 17", "estado": "saudável"}],
 "sons": [{"id": "som.zumbis_zombierand1_wav", "causa": "zumbi na cerca oeste"}],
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
| animação | `animacao.s_walk` → `animacao.s_lootlow` (pé doente, morrendo e morto) → `animacao.s_walk`; zumbis `animacao.z_fenceclaw` | anda pelas três quedas, abaixa em cada uma e sai andando ao ver a última |
| linha do tempo | 0–1 s: abaixa no pé doente (x 19); zumbis raspam a cerca · 1–2 s: levanta e anda · 2–3 s: abaixa no pé morrendo (x 22) · 3–4 s: levanta e anda; modal "MORTA EM MENOS DE 2 DIAS" em "dois dias" · 4–5 s: chega ao pé morto (x 24) · 5–6 s: abaixa nele; rosto de decepção · 6–7,3 s: levanta e anda de volta; modal "BATATA: AGOSTO" em "agosto" | cada segundo com ação do jogo |
| animais | `zumbi.traje_farmer_m`, `zumbi.traje_redneck_f`, `zumbi.14`, `zumbi.traje_generic02_m` — cerca oeste (x 16,4; z 25–30), do lado de fora: raspando a cerca | fundo vivo do jogo, skins diferentes |
| objetos | `vegetacao.plantio_Potatoes_5` (x 18–20, z 27, doente); `vegetacao.plantio_Potatoes_5` (x 21–23, z 27, morrendo); `vegetacao.plantio_Potatoes_5` (x 24–25, z 27, morta) | as três quedas lado a lado, como estágios |
| chão | terra escura | piso do mapa |
| câmera | segue ele pela fileira, do pé doente ao morto; leve aproximação em "morre" | a câmera conta a queda |
| transição | passagem: virou agosto | mês ruim da batata |
| duração | 7,3 s (19 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.zumbis_zombierand1_wav`* no zumbi na cerca oeste; a planta morre em silêncio, como no jogo | sem som inventado |
| modal | A · `Q.bloco` (cel): "MÊS RUIM → MORTA EM MENOS DE 2 DIAS · BATATA: AGOSTO", vermelho; entra em "dois dias" e "agosto" | a virada, a capa e a resposta do gancho |
| fato | agr-mes-ruim-mata, agr-mes-ruim-excecao, agr-batata-mes-ruim | de 100 a zero em cerca de 36 h; cenoura e couve crescidas resistem, por isso "quase toda" |

```tomada
{"fala": "Nele, quase toda planta ao ar livre morre em menos de dois dias. O da batata começa em agosto.",
 "lugar": "cenario.horta:canteiro_batata",
 "hora": [16.8, 16.9],
 "acoes": [{"acao": "Loot:low", "de": 0, "alvo": "batata_doente@19,27"}, {"acao": "animacao.s_walk", "alvo": "batata_morrendo@22,27", "palavra": "quase"}, {"acao": "Loot:low", "palavra": "morre", "alvo": "batata_morrendo@22,27"}, {"acao": "animacao.s_walk", "alvo": "batata_morta@24,27", "palavra": "dois"}, {"acao": "Loot:low", "palavra": "batata", "alvo": "batata_morta@24,27"}, {"acao": "animacao.s_walk", "alvo": "batata_morta@22,27", "palavra": "agosto"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "vegetacao.plantio_Potatoes_5", "zumbi.traje_farmer_m", "zumbi.traje_redneck_f", "zumbi.14", "zumbi.traje_generic02_m"],
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "dois dias", "numeros": ["2"], "nivel": "A"}, {"palavra": "agosto", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "vegetacao.plantio_Potatoes_5", "onde": "x 18–20, z 27", "estado": "doente"}, {"id": "vegetacao.plantio_Potatoes_5", "onde": "x 21–23, z 27", "estado": "morrendo"}, {"id": "vegetacao.plantio_Potatoes_5", "onde": "x 24–25, z 27", "estado": "morta"}],
 "sons": [{"id": "som.zumbis_zombierand1_wav", "causa": "zumbi na cerca oeste"}],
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
| animação | `animacao.s_walk` → `animacao.s_lootmid` → `animacao.s_lookphoto` → `animacao.s_walk`; zumbis `animacao.z_walk` | volta à bancada, pega o pacote, lê e já sai andando para plantar |
| linha do tempo | 0–1 s: anda até a bancada; zumbis ao longe · 1–2 s: pega o pacote de rabanete · 2–3 s: vira o pacote e começa a ler em "leia"; modal "LER O PACOTE" · 3–4 s: lê (folha virando) · 4–5 s: lê; modal "ÉPOCA DE PLANTIO" em "época" · 5–6,5 s: sai andando para o canteiro com o pacote na mão | cada segundo com ação do jogo |
| animais | `zumbi.traje_farmer_f`, `zumbi.09`, `zumbi.traje_generic03_m` — longe, entre as árvores (x 12–15; z 3–10): andando, a mais de 10 ladrilhos dele | fundo vivo do jogo, skins diferentes |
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
 "acoes": [{"acao": "animacao.s_walk", "alvo": "bancada@24.3,5", "de": 0}, {"acao": "Loot", "palavra": "Antes", "alvo": "bancada@24.3,5", "pega": {"item": "objeto.radishseedbag_ground", "mao": "R"}}, {"acao": "Read:photo", "palavra": "leia", "alvo": "pacote_rabanete@mao"}, {"acao": "animacao.s_walk", "alvo": "saida@25,7", "palavra": "daquela"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "zumbi.traje_farmer_f", "zumbi.09", "zumbi.traje_generic03_m"],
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
| animação | `animacao.s_dig_trowel` (2 sulcos) com `animacao.s_walk` entre eles; zumbis `animacao.z_fenceclaw` e `animacao.z_walk` | arar é a ação-assinatura; dois sulcos seguidos |
| linha do tempo | 0–1 s: crava a pá no 1º sulco; zumbis na cerca · 1–2 s: abre o sulco · 2–3 s: termina em "julho" · 3–4 s: passo ao 2º ladrilho; modal "RABANETE" · 4–5 s: crava a pá; contador de 0 a 30 em "trinta dias" · 5–6,5 s: abre o 2º sulco, zumbi raspa a cerca | cada segundo com ação do jogo |
| animais | `zumbi.traje_farmer_m`, `zumbi.traje_redneck_f`, `zumbi.14`, `zumbi.traje_generic02_m` — cerca oeste (x 16,4; z 25–30), do lado de fora: 2 raspando a cerca, 2 andando | fundo vivo do jogo, skins diferentes |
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
 "acoes": [{"acao": "DigTrowel", "de": 0, "alvo": "terra@21,25"}, {"acao": "animacao.s_walk", "alvo": "terra@22,25", "palavra": "rabanete"}, {"acao": "DigTrowel", "palavra": "trinta", "alvo": "terra@22,25"}],
 "maos_inicio": {"R": "objeto.trowel", "L": null},
 "quem": ["S", "zumbi.traje_farmer_m", "zumbi.traje_redneck_f", "zumbi.14", "zumbi.traje_generic02_m"],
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
| animação | `animacao.s_walk` → `animacao.s_lootmid` (guarda o pacote e arruma a bancada) → `animacao.s_walk`; zumbis `animacao.z_walk` | chega, guarda a batata, ajeita o pacote de cenoura e volta para a horta |
| linha do tempo | 0–1 s: chega andando à bancada com o pacote; zumbis ao longe · 1–2 s: põe o pacote de batata no tampo em "Guarde" · 2–3 s: empurra o pacote para junto do de cenoura · 3–4 s: modal "BATATA → MARÇO: MELHOR MÊS" · 4–5 s: pega de volta o pacote para conferir o mês · 5–6 s: devolve ao tampo; modal "COLHEITA EXTRA (CHANCE)" · 6–6,9 s: sai andando para a horta | cada segundo com ação do jogo |
| animais | `zumbi.traje_farmer_f`, `zumbi.09`, `zumbi.traje_generic03_m` — longe, entre as árvores (x 12–15; z 3–10): andando, a mais de 10 ladrilhos dele | fundo vivo do jogo, skins diferentes |
| objetos | `movel.carpentry_02_54`* (x 24–26, z 5); `objeto.potatoseedbag_ground` (mão direita; larga no tampo, x 25); `objeto.carrotseedbag_ground` (tampo, x 25,5); `objeto.gardenbasket_ground` (26; 6) | a batata guardada |
| chão | terra junto da bancada | piso do mapa |
| câmera | perto, de lado, o pacote descendo até o tampo | o gesto de guardar legível |
| transição | corte: voltou à bancada com o pacote de batata | outra planta |
| duração | 6,9 s (18 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.zumbis_zombierand3_wav`* nos zumbis andando ao longe entre as árvores; só o ambiente | sem ação com som próprio forte |
| modal | B · `Q.bloco` (cel): "BATATA → MARÇO: MELHOR MÊS · COLHEITA EXTRA (CHANCE)", verde; entra em "março" e "colheita extra" | quando plantar e o que se ganha |
| fato | bat-meses | março é o melhor mês da batata: chance de colheita extra |

```tomada
{"fala": "E a batata? Guarde o pacote e plante em março, o Melhor Mês dela: pode vir colheita extra.",
 "lugar": "cenario.horta:bancada_mudas",
 "hora": [17.45, 17.55],
 "acoes": [{"acao": "animacao.s_walk", "alvo": "bancada@25,5", "de": 0}, {"acao": "Loot", "palavra": "Guarde", "alvo": "bancada@25,5", "larga": {"item": "objeto.potatoseedbag_ground", "mao": "R", "onde": "tampo da bancada x 25"}}, {"acao": "Loot", "palavra": "março", "alvo": "pacote_cenoura@25.5,5"}, {"acao": "Loot", "palavra": "Melhor", "alvo": "pacote_batata@25,5", "pega": {"item": "objeto.potatoseedbag_ground", "mao": "R"}}, {"acao": "Loot", "palavra": "colheita", "alvo": "bancada@25,5", "larga": {"item": "objeto.potatoseedbag_ground", "mao": "R", "onde": "tampo da bancada x 25"}}, {"acao": "animacao.s_walk", "alvo": "saida@25,7", "palavra": "extra"}],
 "maos_inicio": {"R": "objeto.potatoseedbag_ground", "L": null},
 "quem": ["S", "zumbi.traje_farmer_f", "zumbi.09", "zumbi.traje_generic03_m"],
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "março", "numeros": [], "nivel": "B"}, {"palavra": "colheita extra", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.carpentry_02_54", "onde": "x 24–26, z 5"}, {"id": "objeto.potatoseedbag_ground", "onde": "mão direita; larga no tampo, x 25"}, {"id": "objeto.carrotseedbag_ground", "onde": "tampo, x 25,5"}, {"id": "objeto.gardenbasket_ground", "onde": "26; 6"}],
 "sons": [{"id": "som.zumbis_zombierand3_wav", "causa": "zumbis andando ao longe entre as árvores"}],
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
| animação | `animacao.s_lootmid` (Semear, 2 sulcos) com `animacao.s_walk` entre eles; zumbis `animacao.z_walk` e `animacao.z_walk3` | semeia na época certa enquanto 3 zumbis vêm de fora rumo ao portão: prepara o fecho |
| linha do tempo | 0–1 s: semeia o sulco x 23; modal "JULHO: RABANETE ✓"; 3 zumbis andam lá fora · 1–2 s: passo ao sulco x 24 · 2–3 s: semeia em "março"; modal "MARÇO: BATATA ✓" · 3–3,5 s: os zumbis chegam ao portão | cada segundo com ação do jogo |
| animais | `zumbi.traje_redneck_m`, `zumbi.traje_generic04_f`, `zumbi.02` — fora da cerca oeste (x 13–15; z 22–25), andando rumo ao portão aberto (x 17; z 23–24) | fundo vivo do jogo, skins diferentes |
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
 "acoes": [{"acao": "Lua:ISSeedActionNew", "de": 0, "alvo": "terra_arada@23,27"}, {"acao": "animacao.s_walk", "alvo": "terra_arada@24,27", "palavra": "rabanete"}, {"acao": "Lua:ISSeedActionNew", "palavra": "batata", "alvo": "terra_arada@24,27"}],
 "maos_inicio": {"R": "objeto.potatoseedbag_ground", "L": null},
 "quem": ["S", "zumbi.traje_redneck_m", "zumbi.traje_generic04_f", "zumbi.02"],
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
| lugar | `cenario.horta`*, portão oeste (x 17, z 23–24) para dentro da horta | os zumbis entram por onde o mapa é aberto |
| luz | 18 h 00 → 18 h 03; exterior; fim de tarde de março, sol quase se pondo | a estação mudou: é primavera |
| roupa | `personagem.sobrevivente`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.gardenfork` na direita → larga no chão antes do aceno | Forcado de Jardim: ferramenta da horta que é lança no jogo |
| animação | `animacao.s_attackspear02_crithit` → `animacao.s_walkbwdaimspear` → `animacao.s_attackspear01_hit` → `animacao.s_walkbwdaimspear` → `animacao.s_attackspear02_hit` → `animacao.s_emotewavehi`; zumbis `animacao.z_walk` → `animacao.z_hitdeath_spear01`/`z_hitdeath_spear02` | mata os três no portão, um por golpe, recuando para dentro da horta; só acena com os três no chão |
| linha do tempo | 0–1,2 s: estocada no 1º, no vão do portão; ele cai · 1,2–1,6 s: passo para trás, para dentro da horta; o 2º passa pelo corpo · 1,6–2,4 s: estocada no 2º; cai · 2,4–2,8 s: passo para trás · 2,8–3,6 s: estocada no 3º; cai · 3,6–3,8 s: larga o forcado · 3,8–4,6 s: acena, três corpos no portão, câmera sobe até a horta inteira | cada segundo com ação do jogo |
| animais | `zumbi.traje_redneck_m`, `zumbi.traje_generic04_f`, `zumbi.02` — entrando pelo portão oeste, um atrás do outro; caem e ficam no chão | o perigo da rua, um de cada vez |
| objetos | `vegetacao.plantio_Potatoes_2` (x 18–22, z 27, saudável); `vegetacao.vegetation_farming_01_1` (x 23–25, z 27, semeada na T9, ainda sem broto); `objeto.potatoseedbag_ground` (26; 27,4); `objeto.gardenbasket_ground` (26; 27); `objeto.gardenhoe` (26; 24,3); `objeto.gardenfork` (mão direita; larga no chão junto dele) | verde-broto no fim |
| chão | trilha de terra | piso do mapa |
| câmera | médio, de lado, nele e no portão; sobe até a horta inteira no aceno | último plano sobe (G6) |
| transição | corte: viu os zumbis, largou o pacote e pegou o forcado junto do portão | arma na mão |
| duração | 4,6 s (12 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.zumbis_zombiehit1_wav`*, `_2`*, `_3`* em cada estocada que acerta | som do jogo no contato |
| modal | sem modal: pergunta e envio | a pergunta fica com a voz |
| fato | nenhum: chamada final | não afirma regra do jogo |

```tomada
{"fala": "O que você plantou no primeiro dia? Manda pra quem plantou batata.",
 "lugar": "cenario.horta:portao_oeste",
 "hora": [18.0, 18.05],
 "acoes": [{"acao": "animacao.s_attackspear02_crithit", "de": 0, "alvo": "zumbi.traje_redneck_m@17.4,23.8"}, {"acao": "animacao.s_walkbwdaimspear", "palavra": "plantou", "alvo": "recuo@19,24"}, {"acao": "animacao.s_attackspear01_hit", "palavra": "primeiro", "alvo": "zumbi.traje_generic04_f@18,24"}, {"acao": "animacao.s_walkbwdaimspear", "palavra": "dia", "alvo": "recuo@20,24"}, {"acao": "animacao.s_attackspear02_hit", "palavra": "Manda", "alvo": "zumbi.02@19,24"}, {"acao": "Emote:wavehi", "palavra": "batata", "alvo": "camera", "larga": {"item": "objeto.gardenfork", "mao": "R", "onde": "no chão, x 20,4; 24,6"}}],
 "maos_inicio": {"R": "objeto.gardenfork", "L": null},
 "quem": ["S", "zumbi.traje_redneck_m", "zumbi.traje_generic04_f", "zumbi.02"],
 "camera": {"tipo": "medio-sobe", "excecao": "fim no alto (G6)"},
 "modais": [],
 "sem_modal": "pergunta e envio",
 "objetos": [{"id": "vegetacao.plantio_Potatoes_2", "onde": "x 18–22, z 27", "estado": "saudável"}, {"id": "vegetacao.vegetation_farming_01_1", "onde": "x 23–25, z 27", "estado": "semeada na T9, sem broto"}, {"id": "objeto.potatoseedbag_ground", "onde": "26; 27,4"}, {"id": "objeto.gardenbasket_ground", "onde": "26; 27"}, {"id": "objeto.gardenhoe", "onde": "26; 24,3"}, {"id": "objeto.gardenfork", "onde": "mão direita; larga no chão, x 20,4; 24,6"}],
 "sons": [{"id": "som.zumbis_zombiehit1_wav", "causa": "forcado acerta o zumbi"}, {"id": "som.zumbis_zombiehit2_wav", "causa": "forcado acerta o zumbi"}, {"id": "som.zumbis_zombiehit3_wav", "causa": "forcado acerta o zumbi"}],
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
- Kit: não tem zumbi (surgir, andar, raspar a cerca, cair morto e o corpo ficar, variar skin). Criar para T0–T10.
- Kit: ataque de lança preso à palavra, contato da ponta do forcado no alvo, recuo com `s_walkbwdaimspear`, forcado em duas mãos e largado no chão.
- Kit: várias ações andando em sequência na mesma tomada; na T4 o gesto de negação sem parar o passo (só braço e cabeça).
- Mapa: o forcado sai de (26; 30) para junto do portão oeste só neste episódio.
- Som: o `GardenForkHit` do jogo não está no catálogo; usa-se o impacto de zumbi até importar.
- Kit: `luzDoJogo` fixa a estação na criação da luz, então verão e primavera no mesmo vídeo pedem suporte novo. Sem ele, T9 e T10 ficam na luz de verão e o "março" fica só na modal.
- Mapa: a fileira z 25 é cenoura no `horta.cena.json`. O rabanete entra na metade x 18–25 só no episódio; o mapa não muda.
- Kit: não há reação de susto; T5 usa `decepcao`, que existe. Se o susto entrar no kit, trocar o tipo em `reacoes`.
- Aprovação pendente dos itens com `*`.
