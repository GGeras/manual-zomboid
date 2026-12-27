---
ep: 70
tema: A batata de julho morre em agosto (o mês errado mata a horta)
responsavel: bruno
status: validado
nicho: Horta e plantio
build: B42.22
fatos: [agr-inicio-julho, agr-mes-batata, agr-batata-mes-ruim, agr-menu-sem-aviso, agr-fora-do-mes, agr-mes-ruim-mata, agr-mes-rabanete, cou-bezerro, bat-meses, agr-pacotes-epoca, agr-mes-ruim-excecao, agr-mes-tomate, agr-mes-repolho-cenoura, agr-mes-couve-alface, agr-condenada-dobro, agr-melhor-mes-saude, agr-sem-nov-dez, agr-inverno, agr-risco-sorteio, sem-inteiro, sem-uma, sem-nao-estraga, sem-estagio, sem-apodrece]
gancho_tipo: perda
serie: Renda o dobro
proximo: a pele de bezerro que rende o dobro sem pelo
luz: fim de tarde na horta (16 h → 17 h 21), exterior, só o sol da tarde a oeste
estacao: verão
acao: semear e arar (Lua:ISSeedActionNew → DigTrowel)
destaque: nível A em T0 (agosto: morta) e T6 (morre em menos de 2 dias), vermelho; o resto B em âmbar e verde
variacoes: vegetacao.plantio_Potatoes_4, vegetacao.plantio_Potatoes_6, vegetacao.plantio_Radishes_6, vegetacao.vegetation_farming_01_1
tomadas: aprovadas 26/12 (revisor)
---

# EP70 — A batata de julho morre em agosto · ROTEIRO v2

**Gancho:** "Sua batata de julho morre em agosto."
**Virada (capa):** no mês ruim dela, a planta ao ar livre quase sempre morre em menos de 2 dias, mesmo plantada na época certa
**Regra prática:** em julho, plante rabanete e deixe a batata para março.
**Convite:** "Segue o Manual: depois, a pele de bezerro que rende o dobro sem pelo." (T7, logo depois da virada)
**Duração:** 175 palavras, cerca de 70 s de voz; 14 tomadas.

## Por que este ângulo
- Já dito e fora daqui: EP12 (plante no mês certo, água, míldio), EP28 (lista de meses, planta condenada, mato, inverno), EP48 (pacote do repolho), EP53 (batata em março, rendimento).
- Novo na voz: o Apocalipse **começa em julho**, fora da época da batata; o menu Semear **deixa plantar** fora da época; o **mês ruim mata até planta plantada na época certa**, em menos de dois dias; o que plantar no lugar.
- Datas: o erro é do primeiro dia de jogo, então todo jogador novo passa por ele.
- Sem zumbi, sem luta e sem troca de estação em cena (o roteiro antigo pedia as três): o problema é a planta, e o kit monta tudo com pose em pé e uma tomada de arar.

## Ganchos testados
Nota de 0 a 5 em: 3 s (entende na hora) · só deste (não serve a outro vídeo) · 1º quadro (dá para ver sem som) · pergunta (só a virada fecha) · verdade (bate com o fato).

| # | gancho | tipo | 3 s | só deste | 1º quadro | pergunta | verdade | soma |
|---|---|---|---|---|---|---|---|---|
| 1 | **Sua batata de julho morre em agosto.** | perda | 5 | 5 | 5 | 5 | 5 | 25 |
| 2 | O jogo deixa você plantar uma batata condenada. | contradicao | 4 | 5 | 3 | 5 | 5 | 22 |
| 3 | Essa batata nasceu condenada no primeiro dia. | contradicao | 4 | 5 | 4 | 4 | 4 | 21 |
| 4 | Plantar batata em julho é o erro do primeiro dia. | erro | 5 | 5 | 3 | 3 | 5 | 21 |
| 5 | Você plantou certo e a batata morreu. Por quê? | misterio | 5 | 3 | 4 | 5 | 4 | 21 |

Também testados: Em julho, o rabanete rende e a batata morre (comparacao, 20; entrega a solução) · O menu Semear não avisa que a batata vai morrer (contradicao, 17; o aviso aparece para quem conhece a receita, e "menu Semear" não se entende sem jogar) · Em agosto, sua batata morre em dois dias (perda, 19; é a virada).
O EP69 abre com "misterio"; este, com "perda".

## Curva de retenção
| s | T | o que prende |
|---|---|---|
| 0 | T0 | perda: a fileira seca e o pacote na mão |
| 5 | T1 | a data: o jogo começa em julho |
| 9 | T2 | o termo e os meses certos |
| 16 | T3 | o jogo deixa errar |
| 22 | T4 | re-gancho: "Só que ela nasce condenada" |
| 26 | T5 | o agosto do gancho chega |
| 30 | T6 | virada: menos de dois dias, até quem plantou na época certa |
| 39 | T7 | convite com as tiras de couro na mão |
| 44 | T8 | o que fazer agora: arar e semear |
| 50 | T9 | por que julho é bom para o rabanete |
| 54 | T10 | o destino da batata |
| 58 | T11 | como descobrir a época |
| 62 | T12 | a regra em uma frase |
| 67 | T13 | pergunta que emenda na fileira seca do 1º quadro |

## Textos por rede
Título do YouTube: `O que plantar em julho no Project Zomboid (B42)` (`"sem_sufixo": true`).

```json
"youtube": {
  "resumo": "Por que a batata plantada em julho no Project Zomboid morre em agosto: julho está fora da Época de Plantio, o menu Semear aceita assim mesmo e agosto é mês ruim. Veja o que plantar quando o jogo começa e quando guardar a batata.",
  "tags": ["o que plantar em julho project zomboid", "batata project zomboid", "época de plantio project zomboid", "horta project zomboid", "planta morrendo project zomboid", "rabanete project zomboid", "agricultura project zomboid", "como plantar project zomboid", "project zomboid build 42 horta", "projeto zomboid plantar"],
  "hashtags": ["jogosdefazenda", "projectzomboidbuild42"]
}
```
```json
"redes": {
  "proximo": "a pele de bezerro que rende o dobro sem pelo",
  "fixado": "Na sua primeira horta você plantou batata ou rabanete?",
  "playlist": "Renda o dobro",
  "relacionado": "vídeo longo do caminho da comida",
  "instagram": {"abre": "Project Zomboid: a batata plantada em julho morre em agosto, e o jogo deixa plantar.", "envio": "Manda pra quem começou a horta plantando batata.", "hashtags": ["jogosdefazenda", "projectzomboidbuild42"]},
  "tiktok": {"busca": "Project Zomboid: por que a batata de julho morre em agosto.", "hashtags": ["jogosdefazenda", "projectzomboidbuild42"]}
}
```

## Capa
- **Título (2 linhas):** BATATA EM JULHO? / MORTA EM AGOSTO
- **Pose:** de frente, careta, pacote de batata na mão, fileira seca atrás.
- **Ícones:** `Item_Potato` grande. **Chip:** "MENOS DE 2 DIAS".

## Elenco do catálogo
`*` = não aprovado. A consulta de aprovados não respondeu (sem chave): tratar tudo como não aprovado e conferir antes de montar e antes do final.

| tipo | id | função |
|---|---|---|
| lugar | `cenario.horta`* | canteiros de batata (z 27, e a de março em z 29) e rabanete (z 25) e a mesa de sementes (26; 26) |
| planta | `vegetacao.plantio_Potatoes_4`*, `vegetacao.plantio_Potatoes_6`*, `vegetacao.plantio_Radishes_2`*, `vegetacao.plantio_Radishes_6`*, `vegetacao.vegetation_farming_01_1`* | estados da fileira |
| móvel | `movel.carpentry_02_21`* | mesa de sementes (tem tampo) |
| objeto | `objeto.potatoseedbag_ground`*, `objeto.radishseedbag_ground`*, `objeto.kaleseedbag_ground`*, `objeto.trowel`*, `objeto.redradish_ground`*, `objeto.leatherstrips`*, `objeto.keyring_spiffo`*, `objeto.gardenhoe`*, `objeto.wateringcanground`* | ação e cenário |
| bicho | `animal.hen`*, `animal.rabbit`* | fundo vivo |

## Cenário
- Fundo: casa de madeira com telhado, cerca de estacas e a mata da borda do mapa `horta.cena.json`.
- Meio: canteiro de batata (z 27), canteiro de rabanete (metade x 18–25 da fileira z 25) e fileira de batata plantada em março (x 18–25, z 29, no lugar dos morangos), as duas só no episódio e a mesa `movel.carpentry_02_21` em (26; 26), que apoia os pacotes, a pá e o chaveiro.
- Frente: os pés da própria fileira, baixos, sem tapar as mãos; nada alto entre a câmera e ele.
- Chão: terra escura nos canteiros, terra arada onde semeia, corredor de terra batida, grama e capim do mapa.
- Paredes: nenhuma: tudo é ao ar livre; a parede da casa só aparece ao fundo, com as ferramentas encostadas que o mapa já traz.
- Fora: mata, cerca, quintal e o coelho comendo a grama.
- Vivo: uma galinha ciscando ao lado do canteiro, um coelho fora da horta, vento nas plantas.
- Surpresa: chaveiro do Spiffo na mesa e o espantalho do mapa no corredor; a fala não cita.
- Não entra: os outros bichos do mapa perto da mesa, o forcado em (26; 30), maçãs da mesa do quintal, zumbis; a enxada sai de (26; 24,3) para (26,2; 23), fora do caminho dele.


## Decupagem

### T0 · gancho · a batata morta de agosto
| campo | decisão | motivo |
|---|---|---|
| fala | Sua batata de julho morre em agosto. E o jogo deixa você plantar. | a ideia da tomada |
| lugar | `cenario.horta`*, canteiro de batata@21,26.1 | a fileira morta e quem plantou no mesmo quadro, de perto |
| luz | 16 h 00 → 16 h 03; exterior, verão; sol da tarde a oeste, de lado, sombra média; sem fonte acesa | a hora só avança, das 16 h às 17 h 21 |
| roupa | camisa xadrez, Jardineira, Botas de Trabalho e Chapéu de Palha, sem luva e sem mochila | por cenário (P20): horta no verão, igual no vídeo inteiro |
| mão | `objeto.potatoseedbag_ground` na esquerda, do começo ao fim; direita vazia | o pacote diz de que planta é a fileira morta |
| animação | `Emote:no` (nega olhando a fileira) e `Emote:thumbsdown` em "jogo" com a direita; em pé, sem andar | duas reações na mesma altura, sem transição de pose |
| animais | `animal.hen` cisca à esquerda do canteiro, (16,6; 27,4), inteira | fundo vivo, sem disputar a ação |
| objetos | `vegetacao.plantio_Potatoes_4` fileira x 18–25, z 27 (morta (desenho do jogo do estado)); `objeto.potatoseedbag_ground` mão esquerda; `objeto.wateringcanground` 26.1,22; `animal.hen` chão@16.6,27.4 (cisca) | o que a fala e a ação usam |
| chão | terra escura da fileira e grama do mapa | piso do mapa ou estado do jogo |
| câmera | perto: ele da cintura para cima e três pés secos grandes na frente; ele de frente para a câmera | plano diferente do anterior |
| transição | início do vídeo | sem abertura: o quadro 0 já é a fileira morta |
| duração | 4,8 s | estimada a 2,5 palavras por segundo; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* pássaros na horta de dia | som só com causa |
| modal | A · `Q.bloco` (cel), vermelho: "BATATA DE JULHO → AGOSTO: MORTA"; entra em "agosto" · nota lateral em "julho": OUTRAS ÉPOCAS: TOMATE ABRIL A JUNHO (`agr-mes-tomate`) · REPOLHO FEV. A JULHO (`agr-mes-repolho-cenoura`) | cada peça entra na sua palavra; a nota traz o que a voz não diz |
| gancho visual | até 1,5 s: a fileira verde seca de uma vez e ele recua (em "morre"); quadro 0 de perto (h ≤ 4,8) e a câmera fecha ≥ 10% no estalo |
| fato | agr-batata-mes-ruim | plantada em julho, fora da época, e agosto é mês ruim: não chega a setembro |

```tomada
{"fala": "Sua batata de julho morre em agosto. E o jogo deixa você plantar.", "lugar": "cenario.horta:canteiro de batata@21,26.1", "hora": [16.0, 16.05], "acoes": [{"acao": "Emote:no", "de": 0, "alvo": "camera"}, {"acao": "Emote:thumbsdown", "palavra": "jogo", "alvo": "camera"}], "maos_inicio": {"R": "objeto.potatoseedbag_ground", "L": null}, "quem": ["S", "vegetacao.plantio_Potatoes_4"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null, "texto": "perto: ele da cintura para cima e três pés secos grandes na frente; ele de frente para a câmera"}, "modais": [{"palavra": "agosto", "numeros": [], "nivel": "A"}], "notas": {"titulo": "OUTRAS ÉPOCAS", "palavra": "julho", "itens": [{"icone": "Item_Tomato", "rotulo": "TOMATE", "valor": "ABRIL A JUNHO", "fato": "agr-mes-tomate"}, {"icone": "Item_Cabbage", "rotulo": "REPOLHO", "valor": "FEV. A JULHO", "fato": "agr-mes-repolho-cenoura"}]}, "objetos": [{"id": "vegetacao.plantio_Potatoes_4", "onde": "fileira x 18–25, z 27", "estado": "morta (desenho do jogo do estado)"}, {"id": "objeto.potatoseedbag_ground", "onde": "mão direita"}, {"id": "objeto.wateringcanground", "onde": "26.1,22"}, {"id": "animal.hen", "onde": "chão@16.6,27.4", "estado": "cisca"}], "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "pássaros na horta de dia", "ambiente": true}], "derivados": [], "fato": {"ids": ["agr-batata-mes-ruim"], "conta": "plantada em julho, fora da época, e agosto é mês ruim: não chega a setembro"}, "transicao": {"tipo": "", "motivo": "sem abertura: o quadro 0 já é a fileira morta"}, "entra_de": "inicio", "exemplo": {"tipo": "causa", "partes": [{"palavra": "batata", "onde": "cena", "ve": "a fileira de batata seca na frente dele", "id": "vegetacao.plantio_Potatoes_4"}, {"palavra": "agosto", "onde": "modal", "ve": "AGOSTO: MORTA"}, {"palavra": "plantar", "onde": "animacao", "ve": "o polegar para baixo com o pacote na outra mão"}]}, "termos": [], "reacoes": [{"tipo": "decepcao", "palavra": "morre"}], "gancho_visual": {"muda": "a fileira verde seca de uma vez e ele recua", "palavra": "morre"}}
```

### T1 · fácil · o jogo começa em julho
| campo | decisão | motivo |
|---|---|---|
| fala | No modo Apocalipse, o jogo começa em nove de julho. | a ideia da tomada |
| lugar | `cenario.horta`*, mesa de sementes@26,25.25 | as sementes na mesa são o que o jogador encontra para plantar |
| luz | 16 h 06 → 16 h 08; exterior, verão; sol da tarde a oeste, de lado, sombra média; sem fonte acesa | a hora só avança, das 16 h às 17 h 21 |
| roupa | camisa xadrez, Jardineira, Botas de Trabalho e Chapéu de Palha, sem luva e sem mochila | por cenário (P20): horta no verão, igual no vídeo inteiro |
| mão | `objeto.potatoseedbag_ground` na direita, pego na mesa | a escolha do primeiro dia |
| animação | `Loot` (pega o pacote na mesa), em pé | pegar semente é a ação do começo do jogo |
| animais | `animal.hen` cisca atrás da mesa, ao longe | fundo vivo, sem disputar a ação |
| objetos | `movel.carpentry_02_21` mesa@26,26; `objeto.radishseedbag_ground` tampo@25.8,26; `objeto.kaleseedbag_ground` tampo@26.2,26; `objeto.keyring_spiffo` tampo@26.3,26.25 (surpresa: chaveiro do Spiffo); `objeto.trowel` tampo@25.75,26.25; `objeto.potatoseedbag_ground` tampo@26,26; vai para a mão direita; `animal.hen` chão@23,23.5 (cisca) | o que a fala e a ação usam |
| chão | terra batida do corredor entre os canteiros | piso do mapa ou estado do jogo |
| câmera | médio: ele inteiro, a mesa e os pacotes | plano diferente do anterior |
| transição | corte (volta para julho, dias antes) | a T0 foi a consequência; daqui em diante é a explicação |
| duração | 4,0 s | estimada a 2,5 palavras por segundo; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* pássaros na horta de dia | som só com causa |
| modal | B · `Q.bloco` (cel): "MODO APOCALIPSE: COMEÇA EM 9 DE JULHO"; entra em "nove" · nota lateral em "jogo": PARA PLANTAR: BATATA SERVE INTEIRA, CRUA (`sem-inteiro`) · POR QUADRADO 1 SEMENTE (`sem-uma`) | cada peça entra na sua palavra; a nota traz o que a voz não diz |
| fato | agr-inicio-julho | Apocalipse padrão: 9 de julho |

```tomada
{"fala": "No modo Apocalipse, o jogo começa em nove de julho.", "lugar": "cenario.horta:mesa de sementes@26,25.25", "hora": [16.1, 16.13], "acoes": [{"acao": "Loot", "de": 0, "palavra": "jogo", "alvo": "mesa@26,26", "pega": {"item": "objeto.potatoseedbag_ground", "mao": "R"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null, "texto": "médio: ele inteiro, a mesa e os pacotes"}, "modais": [{"palavra": "nove", "numeros": ["9"], "nivel": "B"}], "notas": {"titulo": "PARA PLANTAR", "palavra": "jogo", "itens": [{"icone": "Item_Potato", "rotulo": "BATATA SERVE", "valor": "INTEIRA, CRUA", "fato": "sem-inteiro"}, {"icone": "Item_Potato", "rotulo": "POR QUADRADO", "valor": "1 SEMENTE", "fato": "sem-uma"}]}, "objetos": [{"id": "movel.carpentry_02_21", "onde": "mesa@26,26"}, {"id": "objeto.radishseedbag_ground", "onde": "tampo@25.8,26"}, {"id": "objeto.kaleseedbag_ground", "onde": "tampo@26.2,26"}, {"id": "objeto.keyring_spiffo", "onde": "tampo@26.3,26.25", "estado": "surpresa: chaveiro do Spiffo"}, {"id": "objeto.trowel", "onde": "tampo@25.75,26.25"}, {"id": "objeto.potatoseedbag_ground", "onde": "tampo@26,26; vai para a mão direita"}, {"id": "animal.hen", "onde": "chão@23,23.5", "estado": "cisca"}], "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "pássaros na horta de dia", "ambiente": true}], "derivados": [], "fato": {"ids": ["agr-inicio-julho"], "conta": "Apocalipse padrão: 9 de julho"}, "transicao": {"tipo": "corte", "motivo": "a T0 foi a consequência; daqui em diante é a explicação"}, "entra_de": "corte (volta para julho, dias antes): a T0 foi a consequência; daqui em diante é a explicação", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "jogo", "onde": "animacao", "ve": "ele pega o pacote de batata na mesa"}, {"palavra": "nove", "onde": "modal", "ve": "9 DE JULHO"}]}, "termos": [], "passagem": "dias antes: volta de agosto para o primeiro dia, 9 de julho"}
```

### T2 · fácil · a Época de Plantio da batata
| campo | decisão | motivo |
|---|---|---|
| fala | Época de Plantio são os meses certos para plantar. Os da batata vão de fevereiro a abril. | a ideia da tomada |
| lugar | `cenario.horta`*, mesa de sementes@26,25.25 | o mesmo ponto: ele lê o pacote que acabou de pegar |
| luz | 16 h 12 → 16 h 15; exterior, verão; sol da tarde a oeste, de lado, sombra média; sem fonte acesa | a hora só avança, das 16 h às 17 h 21 |
| roupa | camisa xadrez, Jardineira, Botas de Trabalho e Chapéu de Palha, sem luva e sem mochila | por cenário (P20): horta no verão, igual no vídeo inteiro |
| mão | `objeto.potatoseedbag_ground` na direita | é o pacote lido |
| animação | `Read:photo` (olha o pacote na mão), em pé | é a ação do jogo para ler o pacote |
| animais | `animal.hen` ao longe, atrás da mesa | fundo vivo, sem disputar a ação |
| objetos | `movel.carpentry_02_21` mesa@26,26; `objeto.radishseedbag_ground` tampo@25.8,26; `objeto.kaleseedbag_ground` tampo@26.2,26; `objeto.keyring_spiffo` tampo@26.3,26.25 (surpresa: chaveiro do Spiffo); `objeto.trowel` tampo@25.75,26.25; `objeto.potatoseedbag_ground` mão direita; `animal.hen` chão@23,23.5 (cisca) | o que a fala e a ação usam |
| chão | terra batida do corredor | piso do mapa ou estado do jogo |
| câmera | perto: o pacote na altura do peito e o rosto | plano diferente do anterior |
| transição | mistura | mesmo lugar, sem corte de ação |
| duração | 6,6 s | estimada a 2,5 palavras por segundo; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* pássaros na horta de dia; `som.jogo_b42_player_reading_book_page_flip_01_ogg`* o pacote virado na mão | som só com causa |
| modal | B · `Q.bloco` (cel): "ÉPOCA DE PLANTIO: OS MESES CERTOS" em "Época"; "FEVEREIRO A ABRIL" em "fevereiro" · nota lateral em "plantar": OUTROS MESES: CENOURA FEV. A JULHO (`agr-mes-repolho-cenoura`) · COUVE FEV. A AGOSTO (`agr-mes-couve-alface`) | cada peça entra na sua palavra; a nota traz o que a voz não diz |
| fato | agr-mes-batata | batata: fevereiro, março e abril |

```tomada
{"fala": "Época de Plantio são os meses certos para plantar. Os da batata vão de fevereiro a abril.", "lugar": "cenario.horta:mesa de sementes@26,25.25", "hora": [16.2, 16.25], "acoes": [{"acao": "Read:photo", "de": 0, "alvo": "mao"}], "maos_inicio": {"R": "objeto.potatoseedbag_ground", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null, "texto": "perto: o pacote na altura do peito e o rosto"}, "modais": [{"palavra": "Época", "numeros": [], "nivel": "B"}, {"palavra": "fevereiro", "numeros": [], "nivel": "B"}], "notas": {"titulo": "OUTROS MESES", "palavra": "plantar", "itens": [{"icone": "Item_Carrots", "rotulo": "CENOURA", "valor": "FEV. A JULHO", "fato": "agr-mes-repolho-cenoura"}, {"icone": "Item_Cabbage", "rotulo": "COUVE", "valor": "FEV. A AGOSTO", "fato": "agr-mes-couve-alface"}]}, "objetos": [{"id": "movel.carpentry_02_21", "onde": "mesa@26,26"}, {"id": "objeto.radishseedbag_ground", "onde": "tampo@25.8,26"}, {"id": "objeto.kaleseedbag_ground", "onde": "tampo@26.2,26"}, {"id": "objeto.keyring_spiffo", "onde": "tampo@26.3,26.25", "estado": "surpresa: chaveiro do Spiffo"}, {"id": "objeto.trowel", "onde": "tampo@25.75,26.25"}, {"id": "objeto.potatoseedbag_ground", "onde": "mão direita"}, {"id": "animal.hen", "onde": "chão@23,23.5", "estado": "cisca"}], "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "pássaros na horta de dia", "ambiente": true}, {"id": "som.jogo_b42_player_reading_book_page_flip_01_ogg", "causa": "o pacote virado na mão"}], "derivados": [], "fato": {"ids": ["agr-mes-batata"], "conta": "batata: fevereiro, março e abril"}, "transicao": {"tipo": "mistura", "motivo": "mesmo lugar, sem corte de ação"}, "entra_de": "mistura: mesmo lugar, sem corte de ação", "exemplo": {"tipo": "termo", "partes": [{"palavra": "Época de Plantio", "onde": "cena", "ve": "o pacote de batata na mão, sendo lido", "id": "objeto.potatoseedbag_ground"}, {"palavra": "fevereiro", "onde": "modal", "ve": "FEVEREIRO A ABRIL"}]}, "termos": [{"termo": "Época de Plantio", "explica": "são os meses certos para plantar", "mostra": "objeto.potatoseedbag_ground"}]}
```

### T3 · médio · o menu deixa plantar
| campo | decisão | motivo |
|---|---|---|
| fala | Julho fica fora. Mesmo assim, na terra arada, o menu Semear planta a batata sem reclamar. | a ideia da tomada |
| lugar | `cenario.horta`*, canteiro de batata@21,26.1 | terra arada: é onde se abre o menu Semear |
| luz | 16 h 18 → 16 h 21; exterior, verão; sol da tarde a oeste, de lado, sombra média; sem fonte acesa | a hora só avança, das 16 h às 17 h 21 |
| roupa | camisa xadrez, Jardineira, Botas de Trabalho e Chapéu de Palha, sem luva e sem mochila | por cenário (P20): horta no verão, igual no vídeo inteiro |
| mão | vazia: a direita semeia; o pacote ficou na mesa | a semente fora de época |
| animação | `Lua:ISSeedActionNew` (semeia o sulco à frente), em pé, no mesmo quadrado | é a ação do menu Semear; sem andar entre sulcos |
| animais | `animal.hen` cisca à esquerda | fundo vivo, sem disputar a ação |
| objetos | `vegetacao.vegetation_farming_01_1` fileira x 18–25, z 27 (terra arada); `objeto.gardenhoe` 26.2,23; `animal.hen` chão@16.6,27.4 (cisca) | o que a fala e a ação usam |
| chão | terra arada | piso do mapa ou estado do jogo |
| câmera | alto: a fileira arada inteira e ele | plano diferente do anterior |
| transição | corte | andou da mesa ao canteiro |
| duração | 6,2 s | estimada a 2,5 palavras por segundo; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* pássaros na horta de dia; `som.agricultura_e_pesca_player_farming_sow_seeds_01_ogg`* a semente cai na terra arada | som só com causa |
| modal | B · `Q.bloco` (cel), âmbar: "SEMEAR: ACEITA EM JULHO" em "Semear"; "PLANTIO: NÃO IMPEDE" em "reclamar" · nota lateral em "fora": COMO VER A ÉPOCA: AGRIC. NÍVEL 6 (`agr-menu-sem-aviso`) · OU A RECEITA DA PLANTA (`agr-menu-sem-aviso`) | cada peça entra na sua palavra; a nota traz o que a voz não diz |
| fato | agr-menu-sem-aviso | o rótulo de época só aparece no modo de trapaça; o plantio não é impedido |

```tomada
{"fala": "Julho fica fora. Mesmo assim, na terra arada, o menu Semear planta a batata sem reclamar.", "lugar": "cenario.horta:canteiro de batata@21,26.1", "hora": [16.3, 16.35], "acoes": [{"acao": "Lua:ISSeedActionNew", "de": 0, "alvo": "terra_arada@21,26.85"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": "vista do alto: a fileira inteira (C5)", "texto": "alto: a fileira arada inteira e ele"}, "modais": [{"palavra": "Semear", "numeros": [], "nivel": "B"}, {"palavra": "reclamar", "numeros": [], "nivel": "B"}], "notas": {"titulo": "COMO VER A ÉPOCA", "palavra": "fora", "itens": [{"icone": "Item_Potato", "rotulo": "AGRIC.", "valor": "NÍVEL 6", "fato": "agr-menu-sem-aviso"}, {"icone": "Item_Potato", "rotulo": "OU A RECEITA", "valor": "DA PLANTA", "fato": "agr-menu-sem-aviso"}]}, "objetos": [{"id": "vegetacao.vegetation_farming_01_1", "onde": "fileira x 18–25, z 27", "estado": "terra arada"}, {"id": "objeto.gardenhoe", "onde": "26.2,23"}, {"id": "animal.hen", "onde": "chão@16.6,27.4", "estado": "cisca"}], "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "pássaros na horta de dia", "ambiente": true}, {"id": "som.agricultura_e_pesca_player_farming_sow_seeds_01_ogg", "causa": "a semente cai na terra arada"}], "derivados": [], "fato": {"ids": ["agr-menu-sem-aviso"], "conta": "o rótulo de época só aparece no modo de trapaça; o plantio não é impedido"}, "transicao": {"tipo": "corte", "motivo": "andou da mesa ao canteiro"}, "entra_de": "corte: andou da mesa ao canteiro", "exemplo": {"tipo": "passo", "partes": [{"palavra": "Semear", "onde": "animacao", "ve": "ele semeia a batata no sulco"}, {"palavra": "reclamar", "onde": "modal", "ve": "PLANTIO: NÃO IMPEDE"}]}, "termos": [{"termo": "Semear", "explica": "o menu Semear planta a batata", "mostra": "modal"}]}
```

### T4 · extra · nasce condenada
| campo | decisão | motivo |
|---|---|---|
| fala | Só que ela nasce condenada e perde saúde mais depressa. | a ideia da tomada |
| lugar | `cenario.horta`*, canteiro de batata@21,26.1 | o mesmo quadrado, agora com o broto doente |
| luz | 16 h 24 → 16 h 26; exterior, verão; sol da tarde a oeste, de lado, sombra média; sem fonte acesa | a hora só avança, das 16 h às 17 h 21 |
| roupa | camisa xadrez, Jardineira, Botas de Trabalho e Chapéu de Palha, sem luva e sem mochila | por cenário (P20): horta no verão, igual no vídeo inteiro |
| mão | vazia | o pacote ficou no inventário |
| animação | `Emote:undecided` (estranha o broto), em pé | reação curta, sem trocar de altura |
| animais | `animal.hen` à esquerda | fundo vivo, sem disputar a ação |
| objetos | `vegetacao.plantio_Potatoes_4` fileira x 18–25, z 27 (doente (desenho do jogo do estado)); `objeto.gardenhoe` 26.2,23; `animal.hen` chão@16.6,27.4 (cisca) | o que a fala e a ação usam |
| chão | terra escura | piso do mapa ou estado do jogo |
| câmera | perto: os brotos doentes na frente e o rosto dele | plano diferente do anterior |
| transição | corte (dias depois, ainda julho) | a semente já brotou |
| duração | 4,4 s | estimada a 2,5 palavras por segundo; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* pássaros na horta de dia | som só com causa |
| modal | B · `Q.bloco` (cel), âmbar: "FORA DA ÉPOCA: CONDENADA"; entra em "condenada" · nota lateral em "saúde": PLANTA CONDENADA: GANHA SAÚDE PELA METADE (`agr-condenada-dobro`) · NASCE COM 37 A 43 (`agr-melhor-mes-saude`) | cada peça entra na sua palavra; a nota traz o que a voz não diz |
| fato | agr-fora-do-mes | fora dos meses: cursed, perdas em dobro |

```tomada
{"fala": "Só que ela nasce condenada e perde saúde mais depressa.", "lugar": "cenario.horta:canteiro de batata@21,26.1", "hora": [16.4, 16.43], "acoes": [{"acao": "Emote:undecided", "de": 0, "alvo": "camera"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S", "vegetacao.plantio_Potatoes_4"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null, "texto": "perto: os brotos doentes na frente e o rosto dele"}, "modais": [{"palavra": "condenada", "numeros": [], "nivel": "B"}], "notas": {"titulo": "PLANTA CONDENADA", "palavra": "saúde", "itens": [{"icone": "Item_Potato", "rotulo": "GANHA SAÚDE", "valor": "PELA METADE", "fato": "agr-condenada-dobro"}, {"icone": "Item_Potato", "rotulo": "NASCE COM", "valor": "37 A 43", "fato": "agr-melhor-mes-saude"}]}, "objetos": [{"id": "vegetacao.plantio_Potatoes_4", "onde": "fileira x 18–25, z 27", "estado": "doente (desenho do jogo do estado)"}, {"id": "objeto.gardenhoe", "onde": "26.2,23"}, {"id": "animal.hen", "onde": "chão@16.6,27.4", "estado": "cisca"}], "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "pássaros na horta de dia", "ambiente": true}], "derivados": [], "fato": {"ids": ["agr-fora-do-mes"], "conta": "fora dos meses: cursed, perdas em dobro"}, "transicao": {"tipo": "corte", "motivo": "a semente já brotou"}, "entra_de": "corte (dias depois, ainda julho): a semente já brotou", "exemplo": {"tipo": "causa", "partes": [{"palavra": "condenada", "onde": "cena", "ve": "o broto doente no quadrado semeado", "id": "vegetacao.plantio_Potatoes_4"}, {"palavra": "perde saúde", "onde": "modal", "ve": "FORA DA ÉPOCA: CONDENADA"}]}, "termos": [], "passagem": "dias depois, ainda em julho: a batata brotou doente"}
```

### T5 · extra · agosto chega
| campo | decisão | motivo |
|---|---|---|
| fala | E o pior: agosto é o mês ruim dela. | a ideia da tomada |
| lugar | `cenario.horta`*, canteiro de batata@21,26.1 | o mesmo quadrado vira agosto |
| luz | 16 h 30 → 16 h 31; exterior, verão; sol da tarde a oeste, de lado, sombra média; sem fonte acesa | a hora só avança, das 16 h às 17 h 21 |
| roupa | camisa xadrez, Jardineira, Botas de Trabalho e Chapéu de Palha, sem luva e sem mochila | por cenário (P20): horta no verão, igual no vídeo inteiro |
| mão | vazia | mão livre para o polegar |
| animação | `Emote:thumbsdown` (polegar para baixo), em pé | veredito sobre o mês |
| animais | `animal.hen` à esquerda | fundo vivo, sem disputar a ação |
| objetos | `vegetacao.plantio_Potatoes_4` fileira x 18–25, z 27 (morrendo (desenho do jogo do estado)); `objeto.gardenhoe` 26.2,23; `animal.hen` chão@16.6,27.4 (cisca) | o que a fala e a ação usam |
| chão | terra escura | piso do mapa ou estado do jogo |
| câmera | médio: ele e a fileira murchando | plano diferente do anterior |
| transição | corte (dias depois: virou agosto) | o mês muda o desenho da planta |
| duração | 3,2 s | estimada a 2,5 palavras por segundo; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* pássaros na horta de dia | som só com causa |
| modal | B · `Q.bloco` (cel), vermelho: "AGOSTO: MÊS RUIM DA BATATA"; entra em "agosto" · nota lateral em "agosto": DEPOIS DE AGOSTO: BATATA RUIM ATÉ JANEIRO (`agr-batata-mes-ruim`) · NOV. E DEZ. NADA SE PLANTA (`agr-sem-nov-dez`) | cada peça entra na sua palavra; a nota traz o que a voz não diz |
| fato | agr-batata-mes-ruim | batata: mês ruim de agosto a janeiro |

```tomada
{"fala": "E o pior: agosto é o mês ruim dela.", "lugar": "cenario.horta:canteiro de batata@21,26.1", "hora": [16.5, 16.52], "acoes": [{"acao": "Emote:thumbsdown", "de": 0, "alvo": "camera"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S", "vegetacao.plantio_Potatoes_4"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null, "texto": "médio: ele e a fileira murchando"}, "modais": [{"palavra": "agosto", "numeros": [], "nivel": "B"}], "notas": {"titulo": "DEPOIS DE AGOSTO", "palavra": "agosto", "itens": [{"icone": "Item_Potato", "rotulo": "BATATA RUIM", "valor": "ATÉ JANEIRO", "fato": "agr-batata-mes-ruim"}, {"icone": "Item_Potato", "rotulo": "NOV. E DEZ.", "valor": "NADA SE PLANTA", "fato": "agr-sem-nov-dez"}]}, "objetos": [{"id": "vegetacao.plantio_Potatoes_4", "onde": "fileira x 18–25, z 27", "estado": "morrendo (desenho do jogo do estado)"}, {"id": "objeto.gardenhoe", "onde": "26.2,23"}, {"id": "animal.hen", "onde": "chão@16.6,27.4", "estado": "cisca"}], "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "pássaros na horta de dia", "ambiente": true}], "derivados": [], "fato": {"ids": ["agr-batata-mes-ruim"], "conta": "batata: mês ruim de agosto a janeiro"}, "transicao": {"tipo": "corte", "motivo": "o mês muda o desenho da planta"}, "entra_de": "corte (dias depois: virou agosto): o mês muda o desenho da planta", "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "agosto", "onde": "cena", "ve": "os pés passam de doentes a murchos", "id": "vegetacao.plantio_Potatoes_4"}, {"palavra": "mês ruim", "onde": "modal", "ve": "AGOSTO = MÊS RUIM"}]}, "termos": [], "passagem": "dias depois: de julho para agosto"}
```

### T6 · virada · morre até quem plantou certo
| campo | decisão | motivo |
|---|---|---|
| fala | Ao ar livre, planta no mês ruim dela quase sempre morre em menos de dois dias. Até a plantada na época certa. | a ideia da tomada |
| lugar | `cenario.horta`*, fileira de batata de março@19,28.1 → 23,28.1 | outra fileira, plantada em março (época certa): começa verde e morre |
| luz | 16 h 36 → 16 h 41; exterior, verão; sol da tarde a oeste, de lado, sombra média; sem fonte acesa | a hora só avança, das 16 h às 17 h 21 |
| roupa | camisa xadrez, Jardineira, Botas de Trabalho e Chapéu de Palha, sem luva e sem mochila | por cenário (P20): horta no verão, igual no vídeo inteiro |
| mão | vazia | caminha conferindo a fileira |
| animação | `animacao.s_walk` devagar, 4 quadrados em linha reta; para e faz `Emote:shrug` em "certa"; sem agachar | andar e gesto em pé: nenhuma troca de altura |
| animais | `animal.hen` à esquerda | fundo vivo, sem disputar a ação |
| objetos | `vegetacao.plantio_Potatoes_6` fileira x 18–25, z 29 (outra fileira, plantada em março: verde no começo e morta em "dois" (desenhos do jogo dos estados)); `objeto.gardenhoe` 26.2,23; `animal.hen` chão@16.6,27.4 (cisca) | o que a fala e a ação usam |
| chão | terra escura | piso do mapa ou estado do jogo |
| câmera | segue: desliza com ele ao longo da fileira, ele de três quartos | plano diferente do anterior |
| transição | corte | outra fileira, a de batata plantada em março, já em agosto |
| duração | 7,8 s | estimada a 2,5 palavras por segundo; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* pássaros na horta de dia | som só com causa |
| modal | A · `Q.bloco` (cel), vermelho: "MORTA EM MENOS DE 2 DIAS" em "dois"; "MESMO PLANTADA NA ÉPOCA" em "certa" · nota lateral em "planta": QUEM RESISTE: CENOURA DA FASE 4 (`agr-mes-ruim-excecao`) · COUVE DA FASE 3 (`agr-mes-ruim-excecao`) | cada peça entra na sua palavra; a nota traz o que a voz não diz |
| fato | agr-mes-ruim-mata | −6 de saúde a cada 2 h: de 100 a zero em cerca de 36 h |

```tomada
{"fala": "Ao ar livre, planta no mês ruim dela quase sempre morre em menos de dois dias. Até a plantada na época certa.", "lugar": "cenario.horta:fileira de batata de março@19,28.1 → 23,28.1", "hora": [16.6, 16.68], "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "fileira@23,28.1"}, {"acao": "Emote:shrug", "palavra": "certa", "alvo": "camera"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S", "vegetacao.plantio_Potatoes_6"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null, "texto": "segue: desliza com ele ao longo da fileira, ele de três quartos"}, "modais": [{"palavra": "dois", "numeros": ["2"], "nivel": "A"}, {"palavra": "certa", "numeros": [], "nivel": "A"}], "notas": {"titulo": "QUEM RESISTE", "palavra": "planta", "itens": [{"icone": "Item_Carrots", "rotulo": "CENOURA", "valor": "DA FASE 4", "fato": "agr-mes-ruim-excecao"}, {"icone": "Item_Cabbage", "rotulo": "COUVE", "valor": "DA FASE 3", "fato": "agr-mes-ruim-excecao"}]}, "objetos": [{"id": "vegetacao.plantio_Potatoes_6", "onde": "fileira x 18–25, z 29", "estado": "outra fileira, plantada em março: verde no começo e morta em \"dois\" (desenhos do jogo dos estados)"}, {"id": "objeto.gardenhoe", "onde": "26.2,23"}, {"id": "animal.hen", "onde": "chão@16.6,27.4", "estado": "cisca"}], "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "pássaros na horta de dia", "ambiente": true}], "derivados": [{"numero": "2", "motivo": "cerca de 36 horas = menos de dois dias (agr-mes-ruim-mata)"}], "fato": {"ids": ["agr-mes-ruim-mata"], "conta": "−6 de saúde a cada 2 h: de 100 a zero em cerca de 36 h"}, "transicao": {"tipo": "corte", "motivo": "outra fileira, a de batata plantada em março, já em agosto"}, "entra_de": "corte: outra fileira, a de batata plantada em março, já em agosto; ele chega andando", "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "planta", "onde": "cena", "ve": "o pé grande e verde de batata plantado em março", "id": "vegetacao.plantio_Potatoes_6"}, {"palavra": "dois dias", "onde": "modal", "ve": "MORTA EM MENOS DE 2 DIAS"}]}, "termos": [], "reacoes": [{"tipo": "decepcao", "palavra": "morre"}]}
```

### T7 · convite
| campo | decisão | motivo |
|---|---|---|
| fala | Segue o Manual: depois, a pele de bezerro que rende o dobro sem pelo. | a ideia da tomada |
| lugar | `cenario.horta`*, mesa de sementes@26,25.25 | mesa livre para mostrar as tiras sem mexer no canteiro |
| luz | 16 h 45 → 16 h 48; exterior, verão; sol da tarde a oeste, de lado, sombra média; sem fonte acesa | a hora só avança, das 16 h às 17 h 21 |
| roupa | camisa xadrez, Jardineira, Botas de Trabalho e Chapéu de Palha, sem luva e sem mochila | por cenário (P20): horta no verão, igual no vídeo inteiro |
| mão | `objeto.leatherstrips` na direita, pego na mesa | o assunto do próximo vídeo na mão |
| animação | `Loot` (pega as Tiras de Couro na mesa), em pé | mostra o que rende |
| animais | `animal.hen` ao longe | fundo vivo, sem disputar a ação |
| objetos | `movel.carpentry_02_21` mesa@26,26; `objeto.radishseedbag_ground` tampo@25.8,26; `objeto.kaleseedbag_ground` tampo@26.2,26; `objeto.keyring_spiffo` tampo@26.3,26.25 (surpresa: chaveiro do Spiffo); `objeto.trowel` tampo@25.75,26.25; `objeto.leatherstrips` tampo@26,26; vai para a mão direita; `animal.hen` chão@23,23.5 (cisca) | o que a fala e a ação usam |
| chão | terra batida do corredor | piso do mapa ou estado do jogo |
| câmera | alto-desce: começa acima da mesa e desce às tiras na mão | plano diferente do anterior |
| transição | corte | andou da fileira de batata de março à mesa |
| duração | 5,2 s | estimada a 2,5 palavras por segundo; a voz real manda |
| som | `som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg`* cigarras no fim da tarde de verão | som só com causa |
| modal | B · `Q.bloco` (lados), sem número, título RENDA O DOBRO: "COM PELO: RENDE MENOS" em "bezerro" × "SEM PELO: O DOBRO" em "pelo" · nota lateral em "Manual": NO INVERNO: AO AR LIVRE SÓ FORTES (`agr-inverno`) · REPOLHO AGUENTA FRIO (`agr-inverno`) | cada peça entra na sua palavra; a nota traz o que a voz não diz |
| fato | cou-bezerro | com pelo conta como pequena (6 tiras); sem pelo vira média (12) |

```tomada
{"fala": "Segue o Manual: depois, a pele de bezerro que rende o dobro sem pelo.", "lugar": "cenario.horta:mesa de sementes@26,25.25", "hora": [16.75, 16.8], "acoes": [{"acao": "Loot", "de": 0, "palavra": "bezerro", "alvo": "mesa@26,26", "pega": {"item": "objeto.leatherstrips", "mao": "R"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": null, "texto": "alto-desce: começa acima da mesa e desce às tiras na mão"}, "modais": [{"palavra": "bezerro", "numeros": [], "nivel": "B"}, {"palavra": "pelo", "numeros": [], "nivel": "B"}], "notas": {"titulo": "NO INVERNO", "palavra": "Manual", "itens": [{"icone": "Item_Cabbage", "rotulo": "AO AR LIVRE", "valor": "SÓ FORTES", "fato": "agr-inverno"}, {"icone": "Item_Cabbage", "rotulo": "REPOLHO", "valor": "AGUENTA FRIO", "fato": "agr-inverno"}]}, "objetos": [{"id": "movel.carpentry_02_21", "onde": "mesa@26,26"}, {"id": "objeto.radishseedbag_ground", "onde": "tampo@25.8,26"}, {"id": "objeto.kaleseedbag_ground", "onde": "tampo@26.2,26"}, {"id": "objeto.keyring_spiffo", "onde": "tampo@26.3,26.25", "estado": "surpresa: chaveiro do Spiffo"}, {"id": "objeto.trowel", "onde": "tampo@25.75,26.25"}, {"id": "objeto.leatherstrips", "onde": "tampo@26,26; vai para a mão direita"}, {"id": "animal.hen", "onde": "chão@23,23.5", "estado": "cisca"}], "sons": [{"id": "som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg", "causa": "cigarras no fim da tarde de verão", "ambiente": true}], "derivados": [], "fato": {"ids": ["cou-bezerro"], "conta": "com pelo conta como pequena (6 tiras); sem pelo vira média (12)"}, "transicao": {"tipo": "corte", "motivo": "andou da fileira de batata de março à mesa"}, "entra_de": "corte: chega à mesa, vindo da fileira de batata de março", "exemplo": {"tipo": "certo-errado", "partes": [{"palavra": "bezerro", "onde": "modal", "ve": "COM PELO: RENDE MENOS"}, {"palavra": "pelo", "onde": "modal", "ve": "SEM PELO: O DOBRO"}]}, "termos": []}
```

### T8 · solução · arar e semear
| campo | decisão | motivo |
|---|---|---|
| fala | O que fazer em julho? Are a terra, escolha Semear e plante rabanete. | a ideia da tomada |
| lugar | `cenario.horta`*, canteiro de rabanete@21,24.1 | terra ainda não arada: o passo começa do zero |
| luz | 16 h 51 → 16 h 54; exterior, verão; sol da tarde a oeste, de lado, sombra média; sem fonte acesa | a hora só avança, das 16 h às 17 h 21 |
| roupa | camisa xadrez, Jardineira, Botas de Trabalho e Chapéu de Palha, sem luva e sem mochila | por cenário (P20): horta no verão, igual no vídeo inteiro |
| mão | `objeto.trowel` (Pá de Jardinagem) na direita | é a ferramenta de arar |
| animação | `DigTrowel` (ara o sulco), a tomada inteira na mesma pose baixa, já começando nela | ação-assinatura; o corte evita a descida em cena |
| animais | `animal.rabbit` come a grama fora da horta | fundo vivo, sem disputar a ação |
| objetos | `vegetacao.vegetation_farming_01_1` fileira x 18–25, z 25 (começa sem arar (grama); vira terra arada em "Are"); `objeto.radishseedbag_ground` chão@20.3,24.4; `objeto.trowel` mão direita; `animal.rabbit` chão@15.5,24 (come) | o que a fala e a ação usam |
| chão | terra não arada que vira sulco | piso do mapa ou estado do jogo |
| câmera | médio: ele, a pá no chão e a fileira | plano diferente do anterior |
| transição | corte (volta a julho) | de agosto de volta a julho, outra fileira |
| duração | 5,2 s | estimada a 2,5 palavras por segundo; a voz real manda |
| som | `som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg`* cigarras no fim da tarde de verão; `som.agricultura_e_pesca_player_farming_dig_furrow_throwel_01_ogg`* a pá entra na terra | som só com causa |
| modal | B · `Q.bloco` (cel): "ARAR A TERRA" em "Are"; "→ SEMEAR: RABANETE" em "Semear" · nota lateral em "julho": ATENÇÃO: DESFAVORÁVEL AGOSTO (`agr-mes-rabanete`) · MÊS RUIM SET. A JAN. (`agr-mes-rabanete`) | cada peça entra na sua palavra; a nota traz o que a voz não diz |
| fato | agr-mes-rabanete | rabanete planta de fevereiro a agosto |

```tomada
{"fala": "O que fazer em julho? Are a terra, escolha Semear e plante rabanete.", "lugar": "cenario.horta:canteiro de rabanete@21,24.1", "hora": [16.85, 16.9], "acoes": [{"acao": "DigTrowel", "de": 0, "alvo": "terra@21,25"}], "maos_inicio": {"R": "objeto.trowel", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null, "texto": "médio: ele, a pá no chão e a fileira"}, "modais": [{"palavra": "Are", "numeros": [], "nivel": "B"}, {"palavra": "Semear", "numeros": [], "nivel": "B"}], "notas": {"titulo": "ATENÇÃO", "palavra": "julho", "itens": [{"icone": "Item_Radish", "rotulo": "RABANETE", "valor": "AGOSTO", "fato": "agr-mes-rabanete"}, {"icone": "Item_Radish", "rotulo": "MÊS RUIM", "valor": "SET. A JAN.", "fato": "agr-mes-rabanete"}]}, "objetos": [{"id": "vegetacao.vegetation_farming_01_1", "onde": "fileira x 18–25, z 25", "estado": "começa sem arar (grama); vira terra arada em \"Are\""}, {"id": "objeto.radishseedbag_ground", "onde": "chão@20.3,24.4"}, {"id": "objeto.trowel", "onde": "mão direita"}, {"id": "animal.rabbit", "onde": "chão@15.5,24", "estado": "come"}], "sons": [{"id": "som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg", "causa": "cigarras no fim da tarde de verão", "ambiente": true}, {"id": "som.agricultura_e_pesca_player_farming_dig_furrow_throwel_01_ogg", "causa": "a pá entra na terra"}], "derivados": [], "fato": {"ids": ["agr-mes-rabanete"], "conta": "rabanete planta de fevereiro a agosto"}, "transicao": {"tipo": "corte", "motivo": "de agosto de volta a julho, outra fileira"}, "entra_de": "corte (volta a julho): de agosto de volta a julho, outra fileira", "exemplo": {"tipo": "passo", "partes": [{"palavra": "Are", "onde": "animacao", "ve": "ele ara a terra com a pá"}, {"palavra": "Semear", "onde": "modal", "ve": "SEMEAR: RABANETE"}, {"palavra": "rabanete", "onde": "cena", "ve": "o pacote de rabanete na beira da fileira", "id": "objeto.radishseedbag_ground"}]}, "termos": [], "passagem": "volta a julho, depois do trecho de agosto"}
```

### T9 · solução · o Melhor Mês
| campo | decisão | motivo |
|---|---|---|
| fala | É o Melhor Mês dele: a planta nasce com mais saúde. | a ideia da tomada |
| lugar | `cenario.horta`*, canteiro de rabanete@21,24.1 | o broto nasce na terra que ele arou |
| luz | 16 h 55 → 16 h 58; exterior, verão; sol da tarde a oeste, de lado, sombra média; sem fonte acesa | a hora só avança, das 16 h às 17 h 21 |
| roupa | camisa xadrez, Jardineira, Botas de Trabalho e Chapéu de Palha, sem luva e sem mochila | por cenário (P20): horta no verão, igual no vídeo inteiro |
| mão | vazia | mão livre para o polegar |
| animação | `Emote:thumbsup`, em pé | julho é o mês bom |
| animais | `animal.rabbit` fora da horta | fundo vivo, sem disputar a ação |
| objetos | `vegetacao.plantio_Radishes_2` fileira x 18–25, z 25 (brotos saudáveis); `objeto.radishseedbag_ground` chão@20.3,24.4; `animal.rabbit` chão@15.5,24 (come) | o que a fala e a ação usam |
| chão | terra arada com brotos | piso do mapa ou estado do jogo |
| câmera | perto: o rosto e os brotos verdes | plano diferente do anterior |
| transição | corte | já semeado: ele de pé |
| duração | 4,4 s | estimada a 2,5 palavras por segundo; a voz real manda |
| som | `som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg`* cigarras no fim da tarde de verão | som só com causa |
| modal | B · `Q.bloco` (cel), verde: "MELHOR MÊS: MAIS SAÚDE"; entra em "saúde" · nota lateral em "Mês": RABANETE DE JULHO: NASCE COM 57 A 63 (`agr-melhor-mes-saude`) · COLHE EM CERCA DE 30 DIAS (`agr-mes-rabanete`) | cada peça entra na sua palavra; a nota traz o que a voz não diz |
| fato | agr-melhor-mes-saude | plantada no melhor mês, nasce com mais saúde |

```tomada
{"fala": "É o Melhor Mês dele: a planta nasce com mais saúde.", "lugar": "cenario.horta:canteiro de rabanete@21,24.1", "hora": [16.92, 16.96], "acoes": [{"acao": "Emote:thumbsup", "de": 0, "alvo": "camera"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S", "vegetacao.plantio_Radishes_2"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null, "texto": "perto: o rosto e os brotos verdes"}, "modais": [{"palavra": "saúde", "numeros": [], "nivel": "B"}], "notas": {"titulo": "RABANETE DE JULHO", "palavra": "Mês", "itens": [{"icone": "Item_Radish", "rotulo": "NASCE COM", "valor": "57 A 63", "fato": "agr-melhor-mes-saude"}, {"icone": "Item_Radish", "rotulo": "COLHE EM", "valor": "CERCA DE 30 DIAS", "fato": "agr-mes-rabanete"}]}, "objetos": [{"id": "vegetacao.plantio_Radishes_2", "onde": "fileira x 18–25, z 25", "estado": "brotos saudáveis"}, {"id": "objeto.radishseedbag_ground", "onde": "chão@20.3,24.4"}, {"id": "animal.rabbit", "onde": "chão@15.5,24", "estado": "come"}], "sons": [{"id": "som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg", "causa": "cigarras no fim da tarde de verão", "ambiente": true}], "derivados": [], "fato": {"ids": ["agr-melhor-mes-saude"], "conta": "plantada no melhor mês, nasce com mais saúde"}, "transicao": {"tipo": "corte", "motivo": "já semeado: ele de pé"}, "entra_de": "corte: já semeado, volta a ficar de pé na fileira", "exemplo": {"tipo": "termo", "partes": [{"palavra": "Melhor Mês", "onde": "cena", "ve": "os brotos verdes de rabanete", "id": "vegetacao.plantio_Radishes_2"}, {"palavra": "saúde", "onde": "modal", "ve": "MAIS SAÚDE"}]}, "termos": [{"termo": "Melhor Mês", "explica": "a planta nasce com mais saúde", "mostra": "modal"}]}
```

### T10 · solução · a batata espera março
| campo | decisão | motivo |
|---|---|---|
| fala | Guarde a batata para março e colha antes de agosto. | a ideia da tomada |
| lugar | `cenario.horta`*, mesa de sementes@26,25.25 | é onde a semente fica guardada |
| luz | 17 h 00 → 17 h 03; exterior, verão; sol da tarde a oeste, de lado, sombra média; sem fonte acesa | a hora só avança, das 16 h às 17 h 21 |
| roupa | camisa xadrez, Jardineira, Botas de Trabalho e Chapéu de Palha, sem luva e sem mochila | por cenário (P20): horta no verão, igual no vídeo inteiro |
| mão | `objeto.potatoseedbag_ground` na direita; larga na mesa em "Guarde" | guardar é a ação da fala |
| animação | `Loot` (põe o pacote na mesa) e `Emote:yes` em "colha", em pé | mesma altura do começo ao fim |
| animais | `animal.hen` ao longe | fundo vivo, sem disputar a ação |
| objetos | `movel.carpentry_02_21` mesa@26,26; `objeto.radishseedbag_ground` tampo@25.8,26; `objeto.kaleseedbag_ground` tampo@26.2,26; `objeto.keyring_spiffo` tampo@26.3,26.25 (surpresa: chaveiro do Spiffo); `objeto.trowel` tampo@25.75,26.25; `objeto.potatoseedbag_ground` mão direita; larga no tampo@26,26; `animal.hen` chão@23,23.5 (cisca) | o que a fala e a ação usam |
| chão | terra batida do corredor | piso do mapa ou estado do jogo |
| câmera | médio: ele e o pacote descendo à mesa | plano diferente do anterior |
| transição | corte | voltou à mesa com o pacote de batata |
| duração | 4,0 s | estimada a 2,5 palavras por segundo; a voz real manda |
| som | `som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg`* cigarras no fim da tarde de verão | som só com causa |
| modal | B · `Q.bloco` (cel), verde: "BATATA: MARÇO, MELHOR MÊS" em "março"; "COLHA ANTES DE AGOSTO" em "antes" · nota lateral em "batata": GUARDANDO: SEMENTE NÃO VENCE (`sem-nao-estraga`) · ABRIL DESFAVORÁVEL (`bat-meses`) | cada peça entra na sua palavra; a nota traz o que a voz não diz |
| fato | bat-meses | março é o melhor mês; agosto começa o mês ruim |

```tomada
{"fala": "Guarde a batata para março e colha antes de agosto.", "lugar": "cenario.horta:mesa de sementes@26,25.25", "hora": [17.0, 17.05], "acoes": [{"acao": "Loot", "de": 0, "palavra": "Guarde", "alvo": "mesa@26,26", "larga": {"item": "objeto.potatoseedbag_ground", "mao": "R", "onde": "tampo@26,26"}}, {"acao": "Emote:yes", "palavra": "colha", "alvo": "camera"}], "maos_inicio": {"R": "objeto.potatoseedbag_ground", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null, "texto": "médio: ele e o pacote descendo à mesa"}, "modais": [{"palavra": "março", "numeros": [], "nivel": "B"}, {"palavra": "antes", "numeros": [], "nivel": "B"}], "notas": {"titulo": "GUARDANDO", "palavra": "batata", "itens": [{"icone": "Item_Potato", "rotulo": "SEMENTE", "valor": "NÃO VENCE", "fato": "sem-nao-estraga"}, {"icone": "Item_Potato", "rotulo": "ÉPOCA", "valor": "FEV. A ABRIL", "fato": "bat-meses"}]}, "objetos": [{"id": "movel.carpentry_02_21", "onde": "mesa@26,26"}, {"id": "objeto.radishseedbag_ground", "onde": "tampo@25.8,26"}, {"id": "objeto.kaleseedbag_ground", "onde": "tampo@26.2,26"}, {"id": "objeto.keyring_spiffo", "onde": "tampo@26.3,26.25", "estado": "surpresa: chaveiro do Spiffo"}, {"id": "objeto.trowel", "onde": "tampo@25.75,26.25"}, {"id": "objeto.potatoseedbag_ground", "onde": "mão direita; larga no tampo@26,26"}, {"id": "animal.hen", "onde": "chão@23,23.5", "estado": "cisca"}], "sons": [{"id": "som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg", "causa": "cigarras no fim da tarde de verão", "ambiente": true}], "derivados": [], "fato": {"ids": ["bat-meses"], "conta": "março é o melhor mês; agosto começa o mês ruim"}, "transicao": {"tipo": "corte", "motivo": "voltou à mesa com o pacote de batata"}, "entra_de": "corte: chega à mesa com o pacote de batata", "exemplo": {"tipo": "passo", "partes": [{"palavra": "Guarde", "onde": "animacao", "ve": "ele põe o pacote na mesa"}, {"palavra": "março", "onde": "modal", "ve": "MARÇO: MELHOR MÊS"}, {"palavra": "colha", "onde": "modal", "ve": "COLHA ANTES DE AGOSTO"}]}, "termos": []}
```

### T11 · solução · os pacotes ensinam
| campo | decisão | motivo |
|---|---|---|
| fala | Os pacotes de batata, rabanete, couve e alface ensinam a época. | a ideia da tomada |
| lugar | `cenario.horta`*, mesa de sementes@26,25.25 | os pacotes estão na mesa |
| luz | 17 h 06 → 17 h 09; exterior, verão; sol da tarde a oeste, de lado, sombra média; sem fonte acesa | a hora só avança, das 16 h às 17 h 21 |
| roupa | camisa xadrez, Jardineira, Botas de Trabalho e Chapéu de Palha, sem luva e sem mochila | por cenário (P20): horta no verão, igual no vídeo inteiro |
| mão | `objeto.kaleseedbag_ground` na direita, pego na mesa | um dos pacotes citados na mão |
| animação | `Loot` (pega o pacote) e `Read:photo` em "couve", em pé | é a ação do jogo para ler o pacote |
| animais | `animal.hen` ao longe | fundo vivo, sem disputar a ação |
| objetos | `movel.carpentry_02_21` mesa@26,26; `objeto.potatoseedbag_ground` tampo@26,26; `objeto.radishseedbag_ground` tampo@25.8,26; `objeto.kaleseedbag_ground` tampo@26.2,26; vai para a mão direita; `objeto.trowel` tampo@25.75,26.25; `objeto.keyring_spiffo` tampo@26.3,26.25; `animal.hen` chão@23,23.5 (cisca) | o que a fala e a ação usam |
| chão | terra batida do corredor | piso do mapa ou estado do jogo |
| câmera | perto: os pacotes na mesa e o da mão | plano diferente do anterior |
| transição | corte: passo ao lado na mesa | mesma mesa |
| duração | 4,4 s | estimada a 2,5 palavras por segundo; a voz real manda |
| som | `som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg`* cigarras no fim da tarde de verão; `som.jogo_b42_player_reading_book_page_flip_01_ogg`* o pacote virado na mão | som só com causa |
| modal | B · `Q.bloco` (cel): "BATATA · RABANETE · COUVE · ALFACE" em "batata"; "ENSINAM A ÉPOCA" em "ensinam" · nota lateral em "pacotes": MÊS DESFAVORÁVEL: AGRICULTURA 0 55% CONDENADAS (`agr-risco-sorteio`) · CADA NÍVEL −5 PONTOS (`agr-risco-sorteio`) | cada peça entra na sua palavra; a nota traz o que a voz não diz |
| fato | agr-pacotes-epoca | pacotes de batata, rabanete, couve e alface ensinam a época |

```tomada
{"fala": "Os pacotes de batata, rabanete, couve e alface ensinam a época.", "lugar": "cenario.horta:mesa de sementes@26,25.25", "hora": [17.1, 17.15], "acoes": [{"acao": "Loot", "de": 0, "alvo": "mesa@26,26", "pega": {"item": "objeto.kaleseedbag_ground", "mao": "R"}}, {"acao": "Read:photo", "palavra": "couve", "alvo": "mao"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null, "texto": "perto: os pacotes na mesa e o da mão"}, "modais": [{"palavra": "batata", "numeros": [], "nivel": "B"}, {"palavra": "ensinam", "numeros": [], "nivel": "B"}], "notas": {"titulo": "MÊS DESFAVORÁVEL", "palavra": "pacotes", "itens": [{"icone": "Item_Cabbage", "rotulo": "CONDENADA", "valor": "55%", "fato": "agr-risco-sorteio"}, {"icone": "Item_Cabbage", "rotulo": "CADA NÍVEL", "valor": "−5 PONTOS", "fato": "agr-risco-sorteio"}]}, "objetos": [{"id": "movel.carpentry_02_21", "onde": "mesa@26,26"}, {"id": "objeto.potatoseedbag_ground", "onde": "tampo@26,26"}, {"id": "objeto.radishseedbag_ground", "onde": "tampo@25.8,26"}, {"id": "objeto.kaleseedbag_ground", "onde": "tampo@26.2,26; vai para a mão direita"}, {"id": "objeto.trowel", "onde": "tampo@25.75,26.25"}, {"id": "objeto.keyring_spiffo", "onde": "tampo@26.3,26.25"}, {"id": "animal.hen", "onde": "chão@23,23.5", "estado": "cisca"}], "sons": [{"id": "som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg", "causa": "cigarras no fim da tarde de verão", "ambiente": true}, {"id": "som.jogo_b42_player_reading_book_page_flip_01_ogg", "causa": "o pacote virado na mão"}], "derivados": [], "fato": {"ids": ["agr-pacotes-epoca"], "conta": "pacotes de batata, rabanete, couve e alface ensinam a época"}, "transicao": {"tipo": "mistura", "motivo": "mesma mesa"}, "entra_de": "corte", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "batata", "onde": "cena", "ve": "o pacote de batata na mesa", "id": "objeto.potatoseedbag_ground"}, {"palavra": "couve", "onde": "cena", "ve": "o pacote de couve na mão", "id": "objeto.kaleseedbag_ground"}, {"palavra": "ensinam", "onde": "modal", "ve": "ENSINAM A ÉPOCA"}]}, "termos": []}
```

### T12 · fecho · a regra
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: em julho, plante rabanete e deixe a batata para março. | a ideia da tomada |
| lugar | `cenario.horta`*, canteiro de rabanete@21,24.1 | o que deu certo, em quadro |
| luz | 17 h 12 → 17 h 14; exterior, verão; sol da tarde a oeste, de lado, sombra média; sem fonte acesa | a hora só avança, das 16 h às 17 h 21 |
| roupa | camisa xadrez, Jardineira, Botas de Trabalho e Chapéu de Palha, sem luva e sem mochila | por cenário (P20): horta no verão, igual no vídeo inteiro |
| mão | `objeto.redradish_ground` na esquerda | o resultado da regra |
| animação | `Emote:thumbsup` com o rabanete na outra mão, em pé | fecha a solução |
| animais | `animal.rabbit` fora da horta | fundo vivo, sem disputar a ação |
| objetos | `vegetacao.plantio_Radishes_6` fileira x 18–25, z 25 (crescido); `objeto.redradish_ground` mão esquerda; `objeto.radishseedbag_ground` chão@20.3,24.4; `animal.rabbit` chão@15.5,24 (come) | o que a fala e a ação usam |
| chão | terra da fileira | piso do mapa ou estado do jogo |
| câmera | médio: o rabanete na mão e a fileira | plano diferente do anterior |
| transição | corte | voltou à fileira de rabanete |
| duração | 5,0 s | estimada a 2,5 palavras por segundo; a voz real manda |
| som | `som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg`* cigarras no fim da tarde de verão | som só com causa |
| modal | B · `Q.bloco` (lista): "JULHO: RABANETE ✓" em "rabanete"; "MARÇO: BATATA ✓" em "março" · nota lateral em "Resumindo": LEMBRE: BATATA EM JULHO CONDENADA (`agr-fora-do-mes`) · EM AGOSTO MÊS RUIM (`agr-batata-mes-ruim`) | cada peça entra na sua palavra; a nota traz o que a voz não diz |
| fato | agr-mes-rabanete | repete os dois meses já ditos |

```tomada
{"fala": "Resumindo: em julho, plante rabanete e deixe a batata para março.", "lugar": "cenario.horta:canteiro de rabanete@21,24.1", "hora": [17.2, 17.23], "acoes": [{"acao": "Emote:thumbsup", "de": 0, "alvo": "camera"}], "maos_inicio": {"R": null, "L": "objeto.redradish_ground"}, "quem": ["S", "vegetacao.plantio_Radishes_6"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null, "texto": "médio: o rabanete na mão e a fileira"}, "modais": [{"palavra": "rabanete", "numeros": [], "nivel": "B"}, {"palavra": "março", "numeros": [], "nivel": "B"}], "notas": {"titulo": "LEMBRE", "palavra": "Resumindo", "itens": [{"icone": "Item_Potato", "rotulo": "BATATA EM JULHO", "valor": "CONDENADA", "fato": "agr-fora-do-mes"}, {"icone": "Item_Potato", "rotulo": "EM AGOSTO", "valor": "MÊS RUIM", "fato": "agr-batata-mes-ruim"}]}, "objetos": [{"id": "vegetacao.plantio_Radishes_6", "onde": "fileira x 18–25, z 25", "estado": "crescido"}, {"id": "objeto.redradish_ground", "onde": "mão esquerda"}, {"id": "objeto.radishseedbag_ground", "onde": "chão@20.3,24.4"}, {"id": "animal.rabbit", "onde": "chão@15.5,24", "estado": "come"}], "sons": [{"id": "som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg", "causa": "cigarras no fim da tarde de verão", "ambiente": true}], "derivados": [], "fato": {"ids": ["agr-mes-rabanete"], "conta": "repete os dois meses já ditos"}, "transicao": {"tipo": "corte", "motivo": "voltou à fileira de rabanete"}, "entra_de": "corte: voltou à fileira de rabanete", "exemplo": {"tipo": "recap", "partes": [{"palavra": "rabanete", "onde": "cena", "ve": "o rabanete na mão", "id": "objeto.redradish_ground"}, {"palavra": "março", "onde": "modal", "ve": "MARÇO: BATATA ✓"}]}, "termos": []}
```

### T13 · fecho · a pergunta
| campo | decisão | motivo |
|---|---|---|
| fala | E a sua primeira batata, passou de agosto? | a ideia da tomada |
| lugar | `cenario.horta`*, canteiro de batata@21,26.1 | volta à fileira morta do 1º quadro: o vídeo recomeça sem emenda |
| luz | 17 h 18 → 17 h 21; exterior, verão; sol da tarde a oeste, de lado, sombra média; sem fonte acesa | a hora só avança, das 16 h às 17 h 21 |
| roupa | camisa xadrez, Jardineira, Botas de Trabalho e Chapéu de Palha, sem luva e sem mochila | por cenário (P20): horta no verão, igual no vídeo inteiro |
| mão | o pacote de batata, como no 1º quadro | o vídeo recomeça sem emenda |
| animação | `Emote:shrug` (dá de ombros), em pé | a pergunta, sem aceno (G6) |
| animais | `animal.hen` à esquerda | fundo vivo, sem disputar a ação |
| objetos | `vegetacao.plantio_Potatoes_4` fileira x 18–25, z 27 (morta (desenho do jogo do estado)); `objeto.wateringcanground` 26.1,22; `movel.location_farm_accesories_01_36` 26,19 (surpresa: espantalho do mapa); `animal.hen` chão@16.6,27.4 (cisca) | o que a fala e a ação usam |
| chão | terra escura | piso do mapa ou estado do jogo |
| câmera | perto: o mesmo enquadramento do 1º quadro | loop (G6) |
| transição | corte | volta ao lugar do gancho |
| duração | 4,0 s | estimada a 2,5 palavras por segundo; a voz real manda |
| som | `som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg`* cigarras no fim da tarde de verão | som só com causa |
| modal | sem modal: a pergunta fica com a voz e a fileira morta · nota lateral em "batata": SEMENTE DA COLHEITA: SÓ SAI FLORESCENDO (`sem-estagio`) · PASSOU DISSO APODRECE (`sem-apodrece`) | cada peça entra na sua palavra; a nota traz o que a voz não diz |
| fato | nenhum: pergunta | não afirma regra do jogo |

```tomada
{"fala": "E a sua primeira batata, passou de agosto?", "lugar": "cenario.horta:canteiro de batata@21,26.1", "hora": [17.3, 17.35], "acoes": [{"acao": "Emote:shrug", "de": 0, "alvo": "camera"}], "maos_inicio": {"R": "objeto.potatoseedbag_ground", "L": null}, "quem": ["S", "vegetacao.plantio_Potatoes_4"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null, "texto": "perto: o mesmo enquadramento do 1º quadro (loop)"}, "modais": [], "sem_modal": "pergunta: a fila seca e o rosto ficam limpos para emendar no 1º quadro", "notas": {"titulo": "SEMENTE DA COLHEITA", "palavra": "batata", "itens": [{"icone": "Item_Potato", "rotulo": "SÓ SAI", "valor": "NA FLOR", "fato": "sem-estagio"}, {"icone": "Item_Potato", "rotulo": "PASSOU DISSO", "valor": "APODRECE", "fato": "sem-apodrece"}]}, "objetos": [{"id": "vegetacao.plantio_Potatoes_4", "onde": "fileira x 18–25, z 27", "estado": "morta (desenho do jogo do estado)"}, {"id": "objeto.potatoseedbag_ground", "onde": "mão direita"}, {"id": "objeto.wateringcanground", "onde": "26.1,22"}, {"id": "movel.location_farm_accesories_01_36", "onde": "26,19", "estado": "surpresa: espantalho do mapa"}, {"id": "animal.hen", "onde": "chão@16.6,27.4", "estado": "cisca"}], "sons": [{"id": "som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg", "causa": "cigarras no fim da tarde de verão", "ambiente": true}], "derivados": [], "fato": {"ids": [], "conta": "nenhum: pergunta"}, "transicao": {"tipo": "corte", "motivo": "volta ao lugar do gancho"}, "entra_de": "corte: volta ao lugar do gancho", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "batata", "onde": "cena", "ve": "a fileira de batata seca", "id": "vegetacao.plantio_Potatoes_4"}]}, "termos": []}
```

## Voz (ElevenLabs)
Gerar só com o SIM do Bruno ou do Jose para este uso. Um parágrafo por degrau.

[curioso] Sua batata de julho morre em agosto. E o jogo deixa você plantar.

[calmo] No modo Apocalipse, o jogo começa em nove de julho.
Época de Plantio são os meses certos para plantar. Os da batata vão de fevereiro a abril.

[sério] Julho fica fora. Mesmo assim, na terra arada, o menu Semear planta a batata sem reclamar.
Só que ela nasce condenada e perde saúde mais depressa.

[sério] E o pior: agosto é o mês ruim dela.
Ao ar livre, planta no mês ruim dela quase sempre morre em menos de dois dias. Até a plantada na época certa.

[animado] Segue o Manual: depois, a pele de bezerro que rende o dobro sem pelo.

[confiante] O que fazer em julho? Are a terra, escolha Semear e plante rabanete.
É o Melhor Mês dele: a planta nasce com mais saúde.
Guarde a batata para março e colha antes de agosto.
Os pacotes de batata, rabanete, couve e alface ensinam a época.

[animado] Resumindo: em julho, plante rabanete e deixe a batata para março.
E a sua primeira batata, passou de agosto?

## Ideias para outros vídeos
- Cenoura e Couve resistem ao mês ruim depois de crescer: até quando dá para arriscar?
- Horta dentro de casa no inverno: o que muda.
- Mês Desfavorável: com Agricultura 0, o plantio vira sorteio.
- Melhor Mês: a planta nasce com mais saúde.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- **Mapa (só no episódio):** fileira de batata trocada de desenho por tomada (arada, doente, morrendo, morta, grande), rabanete em x 18–25 da fileira z 25, fileira z 29 de morango trocada por batata (T6), barris não usados, mesa nova em (26; 26), enxada movida, forcado e bichos do mapa escondidos.
- **Fileiras:** conferir na prévia se o desenho do estado morto no estágio 4 é grande o bastante no 1º quadro; se não, subir para o 6.
- **Sons:** semear, arar e virar página não estão aprovados no catálogo.
- **EP71:** o convite promete "a pele de bezerro que rende o dobro sem pelo"; o EP71 tem de sair com esse tema.
- Aprovação pendente dos itens com `*`.
