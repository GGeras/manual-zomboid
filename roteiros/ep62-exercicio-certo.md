---
ep: 62
tema: Exercício certo (o que cada exercício treina, qual rende mais por fôlego e onde dói)
responsavel: bruno
status: validado
nicho: Academia e treino
build: B42.22
fatos: [exe-xp-repeticao, perk-textos, xp-barra-nivel, exe-forca-por-folego, fad-exercicio-atraso, exe-regioes, exe-textos-distensao]
luz: 8 h a 10 h 06, interior, manhã clara; Lampião aceso no chão a menos de 3 m; as T9 a T11 são na manhã seguinte
estacao: primavera
acao: os exercícios do jogo (animacao.s_pushup_loop, animacao.s_squatloop, animacao.s_situp_loop, animacao.s_burpees)
destaque: nível A em T0 (Aptidão Física +0) e T7 (Força por fôlego gasto), ciano #5AD1E6
variacoes: objeto.dumbbell, objeto.barbell, objeto.soccerball
tomadas: aguardando — revisor-roteiro SEM ACHADO em 22/12 (12 tomadas, T0–T11); falta conferir_roteiro.py, que roda com o cfg
---

# EP62 — Flexão não dá fôlego · ROTEIRO v1

**Gancho:** "Flexão não sobe sua Aptidão Física. Nem um ponto."
**Virada (capa):** FLEXÃO GANHA DO HALTERE
**Regra prática:** faça flexão para Força e agachamento para fôlego.

## Por que este ângulo
- EP22 já disse: o que é Distensão Muscular, que bater, correr e carregar cansam o corpo, que Força reduz, que analgésico não cura e que treinar demais dói no dia seguinte. Fica fora, salvo a ponte da T8 (agora com a hora exata).
- EP61 fica com o preço dos níveis, a XP de luta e o peso: nada disso volta aqui.
- Inédito: o que cada exercício treina, a flexão ganhando do haltere por fôlego e a região que cada um castiga.
- A virada compara só o fôlego gasto na repetição. Não vale como "XP por minuto": a duração de cada repetição no jogo solo não foi medida.

## Curva de retenção
T0 quebra de crença · T1 as duas habilidades · T2 e T3 a resposta · T4 e T5 comparação · T6 expectativa (haltere rende mais) · T7 virada · T8 a T10 risco (quando, onde, o que custa) · T11 resumo e pergunta.

## Decupagem

### T0 · gancho · flexão não dá fôlego
| campo | decisão | motivo |
|---|---|---|
| fala | Flexão não sobe sua Aptidão Física. Nem um ponto. | derruba o que todo mundo acha |
| lugar | `cenario.academia`, colchonete do salão, x 20 z 9 | o salão inteiro no 1º quadro |
| luz | 8 h 00 a 8 h 03; interior; manhã clara e fria pelo corte do prédio; Lampião aceso a menos de 3 m | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | mãos no chão |
| animação | `animacao.s_pushup_loop` (colchonete); `animacao.s_emoteno` (camera) em "Nem" | a ação que a fala cita; em "Nem", só a cabeça nega, sem parar a flexão |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 9), colchonete); `movel.recreational_sports_01_74`* (parede z 3, espelho); `movel.recreational_sports_01_41`* ((19, 6), banco de musculação com barra); `objeto.dumbbell` ((17.7, 6.3) e (20.8, 7.1), no chão); `objeto.soccerball` ((19.1, 10.6), bola); `objeto.lantern_hurricane` ((21.2, 10.4), aceso no chão) | academia reconhecível |
| chão | colchonete sobre concreto escuro | é o piso do mapa nesse ponto |
| câmera | abre do alto sobre o salão por 1,5 s e desce até o plano médio, de perfil | lugar antes do assunto |
| transição | corte: sai da abertura | lugar novo |
| duração | 3,5 s | 9 palavras ÷ 2,6 |
| som | `som.personagem_jl_maleplayer_exercisegrunts_01_ogg`* (esforço dele na repetição) | som só com causa no quadro |
| modal | A · `Q.bloco` "FLEXÕES", cel: APTIDÃO FÍSICA +0 | zero em vermelho, na palavra |
| fato | exe-xp-repeticao | braços e peito só dão Força |

```tomada
{"fala": "Flexão não sobe sua Aptidão Física. Nem um ponto.", "lugar": "cenario.academia:colchonete@20,9", "hora": [8.0, 8.05], "acoes": [{"acao": "animacao.s_pushup_loop", "alvo": "colchonete", "pega": {}, "larga": {}}, {"acao": "animacao.s_emoteno", "alvo": "camera", "pega": {}, "larga": {}, "palavra": "Nem"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"}, "modais": [{"palavra": "Aptidão", "numeros": ["0"], "nivel": "A"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 9), colchonete"}, {"id": "movel.recreational_sports_01_74", "onde": "parede z 3, espelho"}, {"id": "movel.recreational_sports_01_41", "onde": "(19, 6), banco de musculação com barra"}, {"id": "objeto.dumbbell", "onde": "(17.7, 6.3) e (20.8, 7.1), no chão"}, {"id": "objeto.soccerball", "onde": "(19.1, 10.6), bola"}, {"id": "objeto.lantern_hurricane", "onde": "(21.2, 10.4), aceso no chão"}], "fontes": [{"id": "objeto.lantern_hurricane@21.2,10.4", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.personagem_jl_maleplayer_exercisegrunts_01_ogg", "causa": "esforço dele na repetição"}], "derivados": [{"numero": "0", "motivo": "\"nem um ponto\""}], "entra_de": "abertura", "transicao": {"tipo": "corte", "motivo": "sai da abertura"}, "fato": {"ids": ["exe-xp-repeticao"], "conta": "braços e peito só dão Força"}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "Flexão", "onde": "animacao", "ve": "ele faz flexões no colchonete"}, {"palavra": "Aptidão", "onde": "modal", "ve": "Aptidão Física +0"}]}, "termos": []}
```

### T1 · fácil · as duas habilidades
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, o básico: Força ajuda a bater e carregar. Aptidão Física é o seu fôlego. | define as duas |
| lugar | `cenario.academia`, colchonete do salão, x 20 z 9 | mesmo ponto |
| luz | 8 h 06 a 8 h 12; interior; manhã clara e fria pelo corte do prédio; Lampião aceso a menos de 3 m | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | livres |
| animação | `animacao.s_pushup_out` (colchonete); `animacao.s_emotetiredstretch2h` (camera) em "fôlego" | levanta e alonga |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 9), colchonete); `movel.recreational_sports_01_74`* (parede z 3, espelho); `objeto.dumbbell` ((17.7, 6.3) e (20.8, 7.1), no chão); `objeto.lantern_hurricane` ((21.2, 10.4), aceso no chão); `objeto.soccerball` ((19.1, 10.6), bola) | continuidade |
| chão | colchonete sobre concreto escuro | é o piso do mapa nesse ponto |
| câmera | segue o levantar, do chão ao em pé, de três quartos | acompanha o levantar |
| transição | mistura: a flexão termina e ele levanta | clipe de passagem do jogo |
| duração | 5,8 s | 15 palavras ÷ 2,6 |
| som | nenhum: só o ambiente do lugar | som só com causa no quadro |
| modal | B · `Q.bloco` "O QUE É", 2 cel: FORÇA: BATER E CARREGAR; APTIDÃO FÍSICA: FÔLEGO | dois termos, dois cartões |
| fato | perk-textos | resumo do texto do jogo |

```tomada
{"fala": "Primeiro, o básico: Força ajuda a bater e carregar. Aptidão Física é o seu fôlego.", "lugar": "cenario.academia:colchonete@20,9", "hora": [8.1, 8.2], "acoes": [{"acao": "animacao.s_pushup_out", "alvo": "colchonete", "pega": {}, "larga": {}}, {"acao": "animacao.s_emotetiredstretch2h", "alvo": "camera", "pega": {}, "larga": {}, "palavra": "fôlego"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "Força", "numeros": [], "nivel": "B"}, {"palavra": "Aptidão", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 9), colchonete"}, {"id": "movel.recreational_sports_01_74", "onde": "parede z 3, espelho"}, {"id": "objeto.dumbbell", "onde": "(17.7, 6.3) e (20.8, 7.1), no chão"}, {"id": "objeto.lantern_hurricane", "onde": "(21.2, 10.4), aceso no chão"}, {"id": "objeto.soccerball", "onde": "(19.1, 10.6), bola"}], "fontes": [{"id": "objeto.lantern_hurricane@21.2,10.4", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "T0.fim", "transicao": {"tipo": "mistura", "motivo": "a flexão termina e ele levanta"}, "fato": {"ids": ["perk-textos"], "conta": "resumo do texto do jogo"}, "exemplo": {"tipo": "termo", "partes": [{"palavra": "Força", "onde": "modal", "ve": "o Haltere: bater e carregar"}, {"palavra": "Aptidão", "onde": "modal", "ve": "o ícone de fôlego"}, {"palavra": "fôlego", "onde": "animacao", "ve": "ele alonga, recuperando o ar"}]}, "termos": [{"termo": "Força", "explica": "Força ajuda a bater e carregar", "mostra": "modal"}, {"termo": "Aptidão Física", "explica": "Aptidão Física é o seu fôlego", "mostra": "modal"}]}
```

### T2 · fácil · flexão é Força
| campo | decisão | motivo |
|---|---|---|
| fala | Flexão é só Força: cada uma dá seis de XP, a experiência que sobe o nível. | primeiro exercício; explica XP |
| lugar | `cenario.academia`, colchonete do salão, x 20 z 9 | mesmo ponto |
| luz | 8 h 18 a 8 h 24; interior; manhã clara e fria pelo corte do prédio; Lampião aceso a menos de 3 m | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | mãos no chão |
| animação | `animacao.s_pushup_in` (colchonete); `animacao.s_pushup_loop02` (colchonete) em "Flexão" | desce e repete |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 9), colchonete); `objeto.dumbbell` ((17.7, 6.3) e (20.8, 7.1), no chão); `objeto.soccerball` ((19.1, 10.6), bola); `objeto.lantern_hurricane` ((21.2, 10.4), aceso no chão) | halteres e bola parados ao lado |
| chão | colchonete sobre concreto escuro | é o piso do mapa nesse ponto |
| câmera | baixa e próxima, de perfil | vê braço e peito |
| transição | mistura: do alongar para o chão | clipe de passagem do jogo |
| duração | 6,2 s | 16 palavras ÷ 2,6 |
| som | `som.personagem_jl_maleplayer_exercisegrunts_01_ogg`* (esforço dele na repetição) | som só com causa no quadro |
| modal | B · `Q.bloco` "FLEXÕES", `conta`: FORÇA: 0 a 6 XP | ganho em verde |
| fato | exe-xp-repeticao, xp-barra-nivel | braços 4 + peito 2; a XP enche a barra do nível |

```tomada
{"fala": "Flexão é só Força: cada uma dá seis de XP, a experiência que sobe o nível.", "lugar": "cenario.academia:colchonete@20,9", "hora": [8.3, 8.4], "acoes": [{"acao": "animacao.s_pushup_in", "alvo": "colchonete", "pega": {}, "larga": {}}, {"acao": "animacao.s_pushup_loop02", "alvo": "colchonete", "pega": {}, "larga": {}, "palavra": "Flexão"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "seis", "numeros": ["6"], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 9), colchonete"}, {"id": "objeto.dumbbell", "onde": "(17.7, 6.3) e (20.8, 7.1), no chão"}, {"id": "objeto.soccerball", "onde": "(19.1, 10.6), bola"}, {"id": "objeto.lantern_hurricane", "onde": "(21.2, 10.4), aceso no chão"}], "fontes": [{"id": "objeto.lantern_hurricane@21.2,10.4", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.personagem_jl_maleplayer_exercisegrunts_01_ogg", "causa": "esforço dele na repetição"}], "derivados": [{"numero": "0", "motivo": "partida do contador"}], "entra_de": "T1.fim", "transicao": {"tipo": "mistura", "motivo": "do alongar para o chão"}, "fato": {"ids": ["exe-xp-repeticao", "xp-barra-nivel"], "conta": "braços 4 + peito 2; a XP enche a barra do nível"}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "Flexão", "onde": "animacao", "ve": "uma flexão completa"}, {"palavra": "seis", "onde": "modal", "ve": "o contador vai de 0 a 6 de XP"}]}, "termos": [{"termo": "XP", "explica": "a experiência que sobe o nível", "mostra": "modal"}]}
```

### T3 · fácil · agachamento
| campo | decisão | motivo |
|---|---|---|
| fala | Quem sobe Aptidão Física é o agachamento: quatro por repetição. | a resposta do gancho |
| lugar | `cenario.academia`, colchonete do salão, x 20 z 9 | mesmo ponto |
| luz | 8 h 33 a 8 h 39; interior; manhã clara e fria pelo corte do prédio; Lampião aceso a menos de 3 m | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | livres |
| animação | `animacao.s_squatloop` (colchonete) | o exercício da fala |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 9), colchonete); `movel.recreational_sports_01_74`* (parede z 3, espelho); `movel.recreational_sports_01_41`* ((19, 6), banco de musculação com barra); `objeto.lantern_hurricane` ((21.2, 10.4), aceso no chão) | espelhos atrás |
| chão | colchonete sobre concreto escuro | é o piso do mapa nesse ponto |
| câmera | plano médio, de perfil, corpo inteiro | as pernas são o assunto |
| transição | corte: já em pé, outra série | troca de exercício |
| duração | 3,8 s | 10 palavras ÷ 2,6 |
| som | nenhum: só o ambiente do lugar | som só com causa no quadro |
| modal | B · `Q.bloco` "AGACHAMENTOS", `conta`: APTIDÃO FÍSICA: 0 a 4 XP | mesma moldura da T2 |
| fato | exe-xp-repeticao | pernas 4 |

```tomada
{"fala": "Quem sobe Aptidão Física é o agachamento: quatro por repetição.", "lugar": "cenario.academia:colchonete@20,9", "hora": [8.55, 8.65], "acoes": [{"acao": "animacao.s_squatloop", "alvo": "colchonete", "pega": {}, "larga": {}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "quatro", "numeros": ["4"], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 9), colchonete"}, {"id": "movel.recreational_sports_01_74", "onde": "parede z 3, espelho"}, {"id": "movel.recreational_sports_01_41", "onde": "(19, 6), banco de musculação com barra"}, {"id": "objeto.lantern_hurricane", "onde": "(21.2, 10.4), aceso no chão"}], "fontes": [{"id": "objeto.lantern_hurricane@21.2,10.4", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [{"numero": "0", "motivo": "partida do contador"}], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "já em pé, outra série"}, "fato": {"ids": ["exe-xp-repeticao"], "conta": "pernas 4"}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "agachamento", "onde": "animacao", "ve": "um agachamento completo"}, {"palavra": "quatro", "onde": "modal", "ve": "o contador vai de 0 a 4 de XP"}]}, "termos": []}
```

### T4 · médio · abdominal
| campo | decisão | motivo |
|---|---|---|
| fala | Agora, compare: o abdominal também treina o fôlego, mas rende a metade. | compara com o agachamento |
| lugar | `cenario.academia`, colchonete do salão, x 20 z 9 | mesmo ponto |
| luz | 8 h 45 a 8 h 51; interior; manhã clara e fria pelo corte do prédio; Lampião aceso a menos de 3 m | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | livres |
| animação | `animacao.s_situp_loop` (colchonete) | o exercício da fala |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 9), colchonete); `objeto.lantern_hurricane` ((21.2, 10.4), aceso no chão); `objeto.soccerball` ((19.1, 10.6), bola) | bola ao lado |
| chão | colchonete sobre concreto escuro | é o piso do mapa nesse ponto |
| câmera | baixa e próxima, no tronco, do outro lado | o abdômen é o assunto |
| transição | corte: já deitado, outra série | troca de exercício |
| duração | 4,6 s | 12 palavras ÷ 2,6 |
| som | nenhum: só o ambiente do lugar | som só com causa no quadro |
| modal | B · `Q.bloco` "APTIDÃO FÍSICA", 2 `barra`: AGACHAMENTOS: 4; ABDOMINAIS: 2 | metade se vê na barra |
| fato | exe-xp-repeticao | abdômen 2 = metade de 4 |

```tomada
{"fala": "Agora, compare: o abdominal também treina o fôlego, mas rende a metade.", "lugar": "cenario.academia:colchonete@20,9", "hora": [8.75, 8.85], "acoes": [{"acao": "animacao.s_situp_loop", "alvo": "colchonete", "pega": {}, "larga": {}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "compare", "numeros": ["4"], "nivel": "B"}, {"palavra": "metade", "numeros": ["2"], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 9), colchonete"}, {"id": "objeto.lantern_hurricane", "onde": "(21.2, 10.4), aceso no chão"}, {"id": "objeto.soccerball", "onde": "(19.1, 10.6), bola"}], "fontes": [{"id": "objeto.lantern_hurricane@21.2,10.4", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [{"numero": "4", "motivo": "dito na T3"}, {"numero": "2", "motivo": "\"a metade\" de 4"}], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "já deitado, outra série"}, "fato": {"ids": ["exe-xp-repeticao"], "conta": "abdômen 2 = metade de 4"}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "compare", "onde": "modal", "ve": "a barra do agachamento: 4"}, {"palavra": "abdominal", "onde": "animacao", "ve": "ele faz um abdominal"}, {"palavra": "metade", "onde": "modal", "ve": "a barra do abdominal: 2, metade da outra"}]}, "termos": []}
```

### T5 · médio · burpee
| campo | decisão | motivo |
|---|---|---|
| fala | Já o burpee, aquele que deita, levanta e pula, é o único que treina as duas. | explica o nome e o papel |
| lugar | `cenario.academia`, colchonete do salão, x 20 z 9 | mesmo ponto |
| luz | 8 h 57 a 9 h 03; interior; manhã clara e fria pelo corte do prédio; Lampião aceso a menos de 3 m | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | livres |
| animação | `animacao.s_burpees` (colchonete) | o exercício da fala |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 9), colchonete); `movel.recreational_sports_01_74`* (parede z 3, espelho); `movel.recreational_sports_01_41`* ((19, 6), banco de musculação com barra); `objeto.lantern_hurricane` ((21.2, 10.4), aceso no chão) | salão inteiro |
| chão | colchonete sobre concreto escuro | é o piso do mapa nesse ponto |
| câmera | do alto, de três quartos, com folga para o pulo | corpo inteiro no salto |
| transição | corte: já em pé, outra série | troca de exercício |
| duração | 6,2 s | 16 palavras ÷ 2,6 |
| som | `som.personagem_jl_maleplayer_exercisegrunts_02_ogg`* (esforço dele no salto) | som só com causa no quadro |
| modal | B · `Q.bloco` "BURPEES", 2 cel com `Q.SIM`: FORÇA ✓; APTIDÃO FÍSICA ✓ | os dois lados marcados |
| fato | exe-xp-repeticao | 4,8 de Força e 3,2 de Aptidão Física |

```tomada
{"fala": "Já o burpee, aquele que deita, levanta e pula, é o único que treina as duas.", "lugar": "cenario.academia:colchonete@20,9", "hora": [8.95, 9.05], "acoes": [{"acao": "animacao.s_burpees", "alvo": "colchonete", "pega": {}, "larga": {}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": "pulo inteiro no quadro (C5)"}, "modais": [{"palavra": "único", "numeros": [], "nivel": "B"}, {"palavra": "duas", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 9), colchonete"}, {"id": "movel.recreational_sports_01_74", "onde": "parede z 3, espelho"}, {"id": "movel.recreational_sports_01_41", "onde": "(19, 6), banco de musculação com barra"}, {"id": "objeto.lantern_hurricane", "onde": "(21.2, 10.4), aceso no chão"}], "fontes": [{"id": "objeto.lantern_hurricane@21.2,10.4", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.personagem_jl_maleplayer_exercisegrunts_02_ogg", "causa": "esforço dele no salto"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "já em pé, outra série"}, "fato": {"ids": ["exe-xp-repeticao"], "conta": "4,8 de Força e 3,2 de Aptidão Física"}, "exemplo": {"tipo": "passo", "partes": [{"palavra": "deita", "onde": "animacao", "ve": "desce ao colchonete"}, {"palavra": "levanta", "onde": "animacao", "ve": "volta a ficar em pé"}, {"palavra": "pula", "onde": "animacao", "ve": "o salto do burpee"}, {"palavra": "duas", "onde": "modal", "ve": "Força e Aptidão Física marcadas"}]}, "termos": []}
```

### T6 · médio · haltere
| campo | decisão | motivo |
|---|---|---|
| fala | Haltere e barra também são só Força: sete vírgula dois por repetição, mais que a flexão. | monta a expectativa que a virada quebra |
| lugar | `cenario.academia`, mesinha dos halteres, x 18 z 4,9 | onde ficam os halteres |
| luz | 9 h 09 a 9 h 15; interior; manhã clara e fria pelo corte do prédio; Lampião aceso a menos de 3 m | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.dumbbell` na direita | Haltere na direita, como no jogo |
| animação | `animacao.s_idle_dumbbellpress_rhand` (espelho) | Desenvolvimento com Halteres |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `objeto.dumbbell` ((18, 4), na mesinha); `objeto.barbell` ((19, 6.05), altura 0,55, apoiada no banco: a do mapa); `movel.recreational_sports_01_74`* (parede z 3, espelho); `movel.recreational_sports_01_41`* ((19, 6), banco de musculação com barra); `objeto.lantern_hurricane` ((20.2, 5), aceso no chão) | a fala cita os dois: Haltere na mão, barra no banco |
| chão | concreto escuro | é o piso do mapa nesse ponto |
| câmera | plano médio, de perfil | vê o braço subir |
| transição | corte: foi até a mesinha e pegou o Haltere | lugar novo |
| duração | 6,2 s | 16 palavras ÷ 2,6 |
| som | nenhum: só o ambiente do lugar | som só com causa no quadro |
| modal | B · `Q.bloco` "XP DE FORÇA", 2 cel: HALTERE: 0 a 7,2 "vs" FLEXÕES: 6 | compara a mesma medida |
| fato | exe-xp-repeticao | (4 ou 4 + 2) × xpMod = 7,2 |

```tomada
{"fala": "Haltere e barra também são só Força: sete vírgula dois por repetição, mais que a flexão.", "lugar": "cenario.academia:halteres@18,4.9", "hora": [9.15, 9.25], "acoes": [{"acao": "animacao.s_idle_dumbbellpress_rhand", "alvo": "espelho", "pega": {}, "larga": {}}], "maos_inicio": {"R": "objeto.dumbbell", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "sete", "numeros": ["7.2"], "nivel": "B"}, {"palavra": "flexão", "numeros": ["6"], "nivel": "B"}], "objetos": [{"id": "objeto.dumbbell", "onde": "(18, 4), na mesinha"}, {"id": "objeto.barbell", "onde": "(19, 6.05), altura 0,55, apoiada no banco: a do mapa"}, {"id": "movel.recreational_sports_01_74", "onde": "parede z 3, espelho"}, {"id": "movel.recreational_sports_01_41", "onde": "(19, 6), banco de musculação com barra"}, {"id": "objeto.lantern_hurricane", "onde": "(20.2, 5), aceso no chão"}], "fontes": [{"id": "objeto.lantern_hurricane@20.2,5", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [{"numero": "6", "motivo": "dito na T2"}, {"numero": "0", "motivo": "partida do contador"}], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "foi até a mesinha e pegou o Haltere"}, "fato": {"ids": ["exe-xp-repeticao"], "conta": "(4 ou 4 + 2) × xpMod = 7,2"}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "Haltere", "onde": "cena", "id": "objeto.dumbbell", "ve": "o Haltere sobe na mão direita"}, {"palavra": "barra", "onde": "cena", "id": "objeto.barbell", "ve": "a Barra de Pesos no banco, ao lado dele"}, {"palavra": "sete", "onde": "modal", "ve": "o contador vai de 0 a 7,2 de XP, ao lado dos 6 da flexão"}]}, "termos": []}
```

### T7 · extra · a virada
| campo | decisão | motivo |
|---|---|---|
| fala | Mas o detalhe: pelo mesmo fôlego gasto, a flexão rende mais Força que o haltere. | quem não tem equipamento ganha |
| lugar | `cenario.academia`, colchonete do salão, x 20 z 9 | volta ao colchonete |
| luz | 9 h 30 a 9 h 36; interior; manhã clara e fria pelo corte do prédio; Lampião aceso a menos de 3 m | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | mãos no chão |
| animação | `animacao.s_pushup_loop` (colchonete) | a vencedora em ação |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 9), colchonete); `objeto.dumbbell` ((17.7, 6.3) e (20.8, 7.1), no chão); `objeto.lantern_hurricane` ((21.2, 10.4), aceso no chão) | halteres largados ao lado |
| chão | colchonete sobre concreto escuro | é o piso do mapa nesse ponto |
| câmera | do alto, com os halteres no chão ao lado dele | os dois no quadro |
| transição | corte: largou o Haltere e voltou ao colchonete | fecha a comparação |
| duração | 5,8 s | 15 palavras ÷ 2,6 |
| som | `som.personagem_jl_maleplayer_exercisegrunts_01_ogg`* (esforço dele na repetição) | som só com causa no quadro |
| modal | A · `Q.bloco` "FORÇA POR FÔLEGO GASTO", 2 `barra`: FLEXÕES maior que HALTERE, sem número | a barra mostra quem ganha |
| fato | exe-forca-por-folego | 4,0 contra 3,7 de XP por 1% de fôlego (só o gasto da repetição) |

```tomada
{"fala": "Mas o detalhe: pelo mesmo fôlego gasto, a flexão rende mais Força que o haltere.", "lugar": "cenario.academia:colchonete@20,9", "hora": [9.5, 9.6], "acoes": [{"acao": "animacao.s_pushup_loop", "alvo": "colchonete", "pega": {}, "larga": {}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": "compara os dois vistos do alto (C5)"}, "modais": [{"palavra": "flexão", "numeros": [], "nivel": "A"}, {"palavra": "haltere", "numeros": [], "nivel": "A"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 9), colchonete"}, {"id": "objeto.dumbbell", "onde": "(17.7, 6.3) e (20.8, 7.1), no chão"}, {"id": "objeto.lantern_hurricane", "onde": "(21.2, 10.4), aceso no chão"}], "fontes": [{"id": "objeto.lantern_hurricane@21.2,10.4", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.personagem_jl_maleplayer_exercisegrunts_01_ogg", "causa": "esforço dele na repetição"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "largou o Haltere e voltou ao colchonete"}, "fato": {"ids": ["exe-forca-por-folego"], "conta": "4,0 contra 3,7 de XP por 1% de fôlego (só o gasto da repetição)"}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "flexão", "onde": "animacao", "ve": "ele faz a flexão; a barra dela é a maior"}, {"palavra": "haltere", "onde": "cena", "id": "objeto.dumbbell", "ve": "os Halteres parados no chão ao lado; a barra um pouco menor"}]}, "termos": []}
```

### T8 · extra · doze horas depois
| campo | decisão | motivo |
|---|---|---|
| fala | E tem a conta: a Distensão Muscular, a dor do treino, só começa doze horas depois. | o risco que chega tarde |
| lugar | `cenario.academia`, lado sul do colchonete, x 18,6 z 11,6 | descansa ao sul do colchonete |
| luz | 9 h 42 a 9 h 45; interior; manhã clara e fria pelo corte do prédio; Lampião aceso a menos de 3 m | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.bathtowel_hand` na direita | toalha |
| animação | `animacao.s_emotewipebrow` (camera) | treino acabou, enxuga a testa |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 9), colchonete); `objeto.soccerball` ((19.1, 10.6), bola); `objeto.lantern_hurricane` ((21.2, 10.4), aceso no chão) | fim do treino |
| chão | concreto escuro | é o piso do mapa nesse ponto |
| câmera | próxima, de frente | rosto |
| transição | corte: levantou e pegou a toalha | fim do treino |
| duração | 6,2 s | 16 palavras ÷ 2,6 |
| som | nenhum: só o ambiente do lugar | som só com causa no quadro |
| modal | B · `Q.bloco` "DEPOIS DO TREINO", `conta`: A DOR COMEÇA EM: 0 a 12 H | a hora em que a dor chega |
| fato | fad-exercicio-atraso | 72 × 10 min = 12 h |

```tomada
{"fala": "E tem a conta: a Distensão Muscular, a dor do treino, só começa doze horas depois.", "lugar": "cenario.academia:salao@18.6,11.6", "hora": [9.7, 9.75], "acoes": [{"acao": "animacao.s_emotewipebrow", "alvo": "camera", "pega": {}, "larga": {}}], "maos_inicio": {"R": "objeto.bathtowel_hand", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "Distensão", "numeros": [], "nivel": "B"}, {"palavra": "doze", "numeros": ["12"], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 9), colchonete"}, {"id": "objeto.soccerball", "onde": "(19.1, 10.6), bola"}, {"id": "objeto.lantern_hurricane", "onde": "(21.2, 10.4), aceso no chão"}], "fontes": [{"id": "objeto.lantern_hurricane@21.2,10.4", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [{"numero": "0", "motivo": "partida do contador"}], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "levantou e pegou a toalha"}, "fato": {"ids": ["fad-exercicio-atraso"], "conta": "72 × 10 min = 12 h"}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "treino", "onde": "cena", "id": "objeto.bathtowel_hand", "ve": "ele enxuga a testa com a toalha: o treino acabou"}, {"palavra": "doze", "onde": "modal", "ve": "o contador vai de 0 a 12 horas"}]}, "termos": [{"termo": "Distensão Muscular", "explica": "a dor do treino", "mostra": "modal"}]}
```

### T9 · extra · onde dói
| campo | decisão | motivo |
|---|---|---|
| fala | Agachamento dói nas pernas. Flexão dói nos braços e no peito. | onde cada exercício dói |
| lugar | `cenario.academia`, lado sul do colchonete, x 18,6 z 11,6 | mesmo ponto, no dia seguinte |
| luz | 9 h 48 a 9 h 50; interior; manhã clara e fria pelo corte do prédio; Lampião aceso a menos de 3 m | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | livres |
| animação | `animacao.s_painleg` (camera); `animacao.s_painarm` (camera) em "braços" | leva a mão à perna, depois ao braço |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 9), colchonete); `objeto.soccerball` ((19.1, 10.6), bola); `objeto.lantern_hurricane` ((21.2, 10.4), aceso no chão) | continuidade |
| chão | concreto escuro | é o piso do mapa nesse ponto |
| câmera | plano médio, de frente, corpo inteiro | perna e braço no quadro |
| transição | passagem: manhã seguinte: a distensão já começou | a dor chega 12 h depois |
| duração | 4,2 s | 11 palavras ÷ 2,6 |
| som | nenhum: só o ambiente do lugar | som só com causa no quadro |
| modal | B · `Q.bloco` "ONDE DÓI", 2 cel: AGACHAMENTOS: PERNAS; FLEXÕES: BRAÇOS E PEITO | cada exercício e a sua região |
| fato | exe-regioes | Agachamentos: pernas; Flexões: braços e peito |

```tomada
{"fala": "Agachamento dói nas pernas. Flexão dói nos braços e no peito.", "lugar": "cenario.academia:salao@18.6,11.6", "hora": [9.8, 9.84], "acoes": [{"acao": "animacao.s_painleg", "alvo": "camera", "pega": {}, "larga": {}}, {"acao": "animacao.s_painarm", "alvo": "camera", "pega": {}, "larga": {}, "palavra": "braços"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "pernas", "numeros": [], "nivel": "B"}, {"palavra": "braços", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 9), colchonete"}, {"id": "objeto.soccerball", "onde": "(19.1, 10.6), bola"}, {"id": "objeto.lantern_hurricane", "onde": "(21.2, 10.4), aceso no chão"}], "fontes": [{"id": "objeto.lantern_hurricane@21.2,10.4", "acesa": true}], "primeiro_plano": null, "passagem": "manhã seguinte, porque a distensão só começa 12 h depois do treino", "sons": [], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "passagem", "motivo": "manhã seguinte: a distensão já começou"}, "fato": {"ids": ["exe-regioes"], "conta": "Agachamentos: pernas; Flexões: braços e peito"}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "pernas", "onde": "animacao", "ve": "a mão vai à perna"}, {"palavra": "braços", "onde": "animacao", "ve": "a mão vai ao braço"}]}, "termos": []}
```

### T10 · extra · o que a dor custa
| campo | decisão | motivo |
|---|---|---|
| fala | Com a perna doendo, você anda mais devagar. Com o braço doendo, luta pior. | o que a dor custa |
| lugar | `cenario.academia`, lado sul do colchonete, x 18,6 z 11,6 | sai do mesmo ponto |
| luz | 9 h 53 a 9 h 57; interior; manhã clara e fria pelo corte do prédio; Lampião aceso a menos de 3 m | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | livres |
| animação | `animacao.s_walklightlimpl` (salao@20.8,11.6) | manca: anda mais devagar |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 9), colchonete); `objeto.soccerball` ((19.1, 10.6), bola); `objeto.lantern_hurricane` ((21.2, 10.4), aceso no chão) | continuidade |
| chão | concreto escuro | é o piso do mapa nesse ponto |
| câmera | segue de lado enquanto ele manca | deslocamento curto; a bola (z 10,6) fica fora do trajeto (z 11,6) |
| transição | mistura: solta o braço e sai mancando | mesma manhã |
| duração | 5,4 s | 14 palavras ÷ 2,6 |
| som | nenhum: só o ambiente do lugar | som só com causa no quadro |
| modal | B · `Q.bloco` "DISTENSÃO", 2 linhas com →, `Mood_Pained` nas duas: PERNAS → MAIS LENTO; BRAÇOS → LUTA PIOR | causa e efeito |
| fato | exe-textos-distensao | texto do menu Exercícios |

```tomada
{"fala": "Com a perna doendo, você anda mais devagar. Com o braço doendo, luta pior.", "lugar": "cenario.academia:salao@18.6,11.6", "hora": [9.88, 9.95], "acoes": [{"acao": "animacao.s_walklightlimpl", "alvo": "salao@20.8,11.6", "pega": {}, "larga": {}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "devagar", "numeros": [], "nivel": "B"}, {"palavra": "luta", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 9), colchonete"}, {"id": "objeto.soccerball", "onde": "(19.1, 10.6), bola"}, {"id": "objeto.lantern_hurricane", "onde": "(21.2, 10.4), aceso no chão"}], "fontes": [{"id": "objeto.lantern_hurricane@21.2,10.4", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "T9.fim", "transicao": {"tipo": "mistura", "motivo": "solta o braço e sai mancando"}, "fato": {"ids": ["exe-textos-distensao"], "conta": "texto do menu Exercícios"}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "perna", "onde": "animacao", "ve": "ele manca"}, {"palavra": "devagar", "onde": "modal", "ve": "pernas: mais lento"}, {"palavra": "luta", "onde": "modal", "ve": "braços: luta pior"}]}, "termos": []}
```

### T11 · fecho
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: faça flexão pra Força e agachamento pro fôlego. Qual você faz? Manda pra quem só faz flexão. | resumo, pergunta e envio |
| lugar | `cenario.academia`, lado sul do colchonete, x 20,8 z 11,6 | o salão atrás |
| luz | 10 h 00 a 10 h 06; interior; manhã clara e fria pelo corte do prédio; Lampião aceso a menos de 3 m | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | livres para o aceno |
| animação | `animacao.s_thumbsup` (camera); `animacao.s_emotewavebye` (camera) em "Manda" | dica boa e despedida |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 9), colchonete); `movel.recreational_sports_01_74`* (parede z 3, espelho); `movel.recreational_sports_01_39`* ((27, 8), esteira); `objeto.lantern_hurricane` ((21.2, 10.4), aceso no chão) | salão inteiro |
| chão | concreto escuro | é o piso do mapa nesse ponto |
| câmera | começa no médio, sobe e segura 1 s | fecha como abriu |
| transição | mistura: para de andar e olha para a câmera | mesmo lugar |
| duração | 6,9 s | 18 palavras ÷ 2,6 |
| som | nenhum: só o ambiente do lugar | som só com causa no quadro |
| modal | B · `Q.bloco` "TREINE CERTO", `lista`: FLEXÕES: FORÇA; AGACHAMENTOS: APTIDÃO FÍSICA | a lista para salvar |
| fato | exe-xp-repeticao | resumo das T2 e T3 |

```tomada
{"fala": "Resumindo: faça flexão pra Força e agachamento pro fôlego. Qual você faz? Manda pra quem só faz flexão.", "lugar": "cenario.academia:salao@20.8,11.6", "hora": [10.0, 10.1], "acoes": [{"acao": "animacao.s_thumbsup", "alvo": "camera", "pega": {}, "larga": {}}, {"acao": "animacao.s_emotewavebye", "alvo": "camera", "pega": {}, "larga": {}, "palavra": "Manda"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [{"palavra": "flexão", "numeros": [], "nivel": "B"}, {"palavra": "agachamento", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 9), colchonete"}, {"id": "movel.recreational_sports_01_74", "onde": "parede z 3, espelho"}, {"id": "movel.recreational_sports_01_39", "onde": "(27, 8), esteira"}, {"id": "objeto.lantern_hurricane", "onde": "(21.2, 10.4), aceso no chão"}], "fontes": [{"id": "objeto.lantern_hurricane@21.2,10.4", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "T10.fim", "transicao": {"tipo": "mistura", "motivo": "para de andar e olha para a câmera"}, "fato": {"ids": ["exe-xp-repeticao"], "conta": "resumo das T2 e T3"}, "exemplo": {"tipo": "recap", "partes": [{"palavra": "flexão", "onde": "modal", "ve": "flexões: Força"}, {"palavra": "agachamento", "onde": "modal", "ve": "agachamentos: Aptidão Física"}]}, "termos": []}
```

## Voz (ElevenLabs)
Um parágrafo por degrau; pausa de 1,2 s entre degraus e de 0,8 s dentro deles. 168 palavras: cerca de 65 s de voz.

[sério] Flexão não sobe sua Aptidão Física. Nem um ponto.

[calmo] Primeiro, o básico: Força ajuda a bater e carregar. Aptidão Física é o seu fôlego. Flexão é só Força: cada uma dá seis de XP, a experiência que sobe o nível. Quem sobe Aptidão Física é o agachamento: quatro por repetição.

[confiante] Agora, compare: o abdominal também treina o fôlego, mas rende a metade. Já o burpee, aquele que deita, levanta e pula, é o único que treina as duas. Haltere e barra também são só Força: sete vírgula dois por repetição, mais que a flexão.

[curioso] Mas o detalhe: pelo mesmo fôlego gasto, a flexão rende mais Força que o haltere.

[sério] E tem a conta: a Distensão Muscular, a dor do treino, só começa doze horas depois. Agachamento dói nas pernas. Flexão dói nos braços e no peito. Com a perna doendo, você anda mais devagar. Com o braço doendo, luta pior.

[animado] Resumindo: faça flexão pra Força e agachamento pro fôlego. Qual você faz? Manda pra quem só faz flexão.

## Elenco do catálogo
Conferido em 22/12 na lista de aprovados da Central. `*` = ainda não aprovado.

| tipo | id | aprovado? | função |
|---|---|---|---|
| cenário | `cenario.academia` | sim | lugar do vídeo |
| personagem | `personagem.sobrevivente`* | não | protagonista |
| móvel | `movel.recreational_sports_01_35`*, `movel.recreational_sports_01_41`*, `movel.recreational_sports_01_39`*, `movel.recreational_sports_01_74`* | não | colchonete, banco de musculação, esteira, espelho (já estão no mapa aprovado) |
| objeto | `objeto.dumbbell`, `objeto.barbell`, `objeto.soccerball`, `objeto.bathtowel_hand` | sim | Haltere, Barra de Pesos (no banco, T6), bola, toalha |
| objeto | `objeto.lantern_hurricane` | sim | Lampião aceso, a acrescentar em dois pontos |
| animação | `animacao.s_pushup_in`, `animacao.s_pushup_loop`, `animacao.s_pushup_loop02`, `animacao.s_pushup_out` | sim | Flexões |
| animação | `animacao.s_squatloop`, `animacao.s_situp_loop`, `animacao.s_burpees` | sim | Agachamentos, Abdominais, Burpees |
| animação | `animacao.s_idle_dumbbellpress_rhand` | sim | Desenvolvimento com Halteres |
| animação | `animacao.s_emotetiredstretch2h`, `animacao.s_emotewipebrow`, `animacao.s_walklightlimpl`, `animacao.s_painleg`, `animacao.s_painarm`, `animacao.s_emoteno`, `animacao.s_thumbsup`, `animacao.s_emotewavebye` | sim | alongar, enxugar, mancar, dor, gestos |
| bicho | nenhum: academia fechada | - | - |
| efeito | nenhum: o Lampião já é a fonte | - | - |
| som | `som.personagem_jl_maleplayer_exercisegrunts_01_ogg`*, `som.personagem_jl_maleplayer_exercisegrunts_02_ogg`* | não | esforço do personagem |

## Identidade
| item | escolha |
|---|---|
| paleta | ciano `#5AD1E6`, concreto escuro, azul do ringue ao fundo |
| luz | manhã fria e clara, com o calor do Lampião perto dele |
| câmera | de perfil e baixa, como quem conta repetições |
| ação | um exercício do jogo por tomada |
| objeto-símbolo | Haltere |
| acessório | toalha na mão no fim do treino |
| diferença do EP61 | aqui é interior, ciano, num salão só e sem zumbi; lá é estrada, lilás frio, andando e lutando |

## Modais
| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| 0 | Aptidão | `Q.bloco` "FLEXÕES", cel | APTIDÃO FÍSICA +0 | `Status_DifficultyBreathing` | vermelho | A |
| 1 | Força / Aptidão | `Q.bloco` "O QUE É", 2 cel | FORÇA: BATER E CARREGAR; APTIDÃO FÍSICA: FÔLEGO | `Item_Dumbbell`, `Status_DifficultyBreathing` | ciano | B |
| 2 | seis | `Q.bloco` "FLEXÕES", `conta` | FORÇA: 0 a 6 XP | `Item_Dumbbell` | verde | B |
| 3 | quatro | `Q.bloco` "AGACHAMENTOS", `conta` | APTIDÃO FÍSICA: 0 a 4 XP | `Status_DifficultyBreathing` | verde | B |
| 4 | compare / metade | `Q.bloco` "APTIDÃO FÍSICA", 2 `barra` | AGACHAMENTOS: 4; ABDOMINAIS: 2 | `Status_DifficultyBreathing` | verde e âmbar | B |
| 5 | único / duas | `Q.bloco` "BURPEES", 2 cel com `Q.SIM` | FORÇA ✓; APTIDÃO FÍSICA ✓ | `Item_Dumbbell`, `Status_DifficultyBreathing` | verde | B |
| 6 | sete / flexão | `Q.bloco` "XP DE FORÇA", 2 cel | HALTERE: 0 a 7,2 "vs" FLEXÕES: 6 | `Item_Dumbbell` | verde e osso | B |
| 7 | flexão / haltere | `Q.bloco` "FORÇA POR FÔLEGO GASTO", 2 `barra` | FLEXÕES maior que HALTERE, sem número | `Item_Dumbbell` | ciano e osso | A |
| 8 | Distensão / doze | `Q.bloco` "DEPOIS DO TREINO", `conta` | A DOR COMEÇA EM: 0 a 12 H | `Mood_Pained` | vermelho | B |
| 9 | pernas / braços | `Q.bloco` "ONDE DÓI", 2 cel | AGACHAMENTOS: PERNAS; FLEXÕES: BRAÇOS E PEITO | `Mood_Pained` | vermelho | B |
| 10 | devagar / luta | `Q.bloco` "DISTENSÃO", 2 linhas com → | PERNAS → MAIS LENTO; BRAÇOS → LUTA PIOR | `Mood_Pained` nas duas linhas | vermelho | B |
| 11 | flexão / agachamento | `Q.bloco` "TREINE CERTO", `lista` | FLEXÕES: FORÇA; AGACHAMENTOS: APTIDÃO FÍSICA | `Item_Dumbbell`, `Status_DifficultyBreathing` | ciano | B |

Na T7 as barras seguem a proporção 4,0 e 3,7: a diferença é pequena e tem de parecer pequena.

## Capa
- Título: FLEXÃO GANHA / DO HALTERE
- Pose: em flexão no colchonete, de perfil, rosto virado para a câmera.
- Item na mão: nenhum; um Haltere no chão, à frente.
- Ícones: `Item_Dumbbell`, `Item_Barbell`.
- Chip: MESMO FÔLEGO. Grupo EVOLUÇÃO, cor `#FFD166`, degraus de nível: o do meio dos três.

## Textos por rede
**Instagram**
Flexão não sobe sua Aptidão Física. Nem um ponto.
▪ Flexões: só Força
▪ Agachamentos e Abdominais: só Aptidão Física
▪ Burpees: as duas
▪ Haltere e barra: só Força
▪ Pelo mesmo fôlego gasto, a flexão rende mais Força que o haltere
▪ A dor do treino só começa 12 horas depois
Qual você faz?
Salva e manda pra quem joga com você.
Conteúdo de fã, sem vínculo com a The Indie Stone. Build 42.22.

**TikTok**
Você treina errado no Project Zomboid: flexão não dá fôlego nenhum. Qual exercício você faz?

**YouTube**
Título: Project Zomboid: qual exercício sobe Força e Aptidão Física (B42)
Descrição: o que cada exercício treina, qual rende mais por fôlego e onde dói na Build 42.

## Ideias para outros vídeos
- Quanto cada exercício cansa: haltere e barra gastam 30% mais fôlego por repetição.
- Véspera de sair: a dor chega 12 horas depois; qual é a melhor hora de treinar pesado?
- Regularidade: repetir o mesmo exercício faz a distensão diminuir até seis vezes.
- Personal Trainer começa com Regularidade alta em todos os exercícios.
- Quando o jogo não deixa treinar: fôlego, carga e dor.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- `cenario_para.py` responde "SEM CENÁRIO ADAPTADO" para "Academia e treino": falta marcar o nicho na Central. O lugar foi travado pela pauta de 22/12.
- O mapa da academia não tem luminária nem janela: o vídeo acrescenta dois Lampiões acesos no chão, (21.2, 10.4) e (20.2, 5), sem mexer no resto.
- Aprovar: `personagem.sobrevivente`*, os quatro móveis de academia e os dois sons.
- `acao-clipe.json` não tem os exercícios (faltam os clipes de `AnimSets/player/fitness`); as fichas usam `animacao.*`. Conferir se o kit aceita antes de montar.
- Medir em cena: mãos no colchonete, Haltere na mão direita; na T0, o "não" só com a cabeça (camada por cima da flexão): se torcer o corpo, deixar só a flexão.
