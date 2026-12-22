---
ep: 62
tema: Exercício certo (o que cada exercício treina, qual rende mais por fôlego e onde dói)
responsavel: bruno
status: validado
nicho: Academia e treino
build: B42.22
fatos: [exe-xp-repeticao, exe-folego-repeticao, perk-textos, xp-barra-nivel, exe-forca-por-folego, fad-exercicio-atraso, exe-regioes, exe-textos-distensao, exe-onde-treinar]
luz: 8 h a 10 h 06, interior, manhã clara; luz do dia pelas janelas; as T8 a T10 são na manhã seguinte
estacao: primavera
acao: os exercícios do jogo no salão, porta fechada e zumbis lá fora; no dia seguinte ele sai, luta devagar, recua e fecha a porta
destaque: nível A em T0 (Aptidão Física +0) e T6 (Força por fôlego gasto), ciano #5AD1E6
variacoes: objeto.dumbbell, objeto.barbell, objeto.soccerball
tomadas: aprovadas 22/12 (revisor) — 11 tomadas (T0–T10) em projeto/ep62.tomadas.json
---

# EP62 — Flexão não dá fôlego · ROTEIRO v1

**Gancho:** "Você fez flexão atrás de flexão para ganhar fôlego. Não ganhou nada. Por quê?"
**Virada (capa):** FLEXÃO GANHA DO HALTERE
**Regra prática:** faça flexão para Força e agachamento para fôlego.

## Por que este ângulo
- EP22 já disse: o que é Distensão Muscular, que bater, correr e carregar cansam o corpo, que Força reduz, que analgésico não cura e que treinar demais dói no dia seguinte. Fica fora, salvo a ponte da T7 (agora com a hora exata).
- EP61 fica com o preço dos níveis, a XP de luta e o peso: nada disso volta aqui.
- Inédito: o que cada exercício treina, a flexão ganhando do haltere por fôlego e a região que cada um castiga.
- Abdominais, Burpees e Barra de Pesos saíram da fala (22/12) para caber a explicação de quem nunca jogou.
- A virada compara só o fôlego gasto na repetição. Não vale como "XP por minuto": a duração de cada repetição no jogo solo não foi medida.

## Curva de retenção
T0 perda em cena · T1 as duas habilidades · T2 por que a flexão não deu fôlego · T3 o que fazer · T4 onde treinar · T5 expectativa (Haltere dá mais XP) · T6 virada · T7 a T9 risco (quando, onde, o que atrapalha e o que fazer) · T10 resumo e pergunta.

## Decupagem

### T0 · gancho · flexão não dá fôlego
| campo | decisão | motivo |
|---|---|---|
| fala | Você fez flexão atrás de flexão para ganhar fôlego. Não ganhou nada. Por quê? | derruba o que todo mundo acha |
| lugar | `cenario.academia`, canto de treino do salão de pesos, x 20,5 z 14 | salão de pesos com a porta fechada: treino seguro, rua lá fora |
| luz | 8 h 00 a 8 h 03; interior; manhã clara e fria pelo corte do prédio | a hora só avança; sol, cor e sombra andam juntos |
| roupa | roupa de treino do jogo: regata, short esportivo, tênis e munhequeira; suor, sujeira e sangue do jogo; sem mochila | combina com a academia (P20); mesma do começo ao fim |
| mão | vazia | mãos no chão |
| animação | `animacao.s_pushup_loop`; `animacao.s_emoteno` em "Não" | um gesto do jogo por segundo, sem pose parada |
| linha do tempo | 0–1 s: vista alta: ele faz flexão no salão, porta fechada, zumbis lá fora. 1–3 s: a câmera desce; repetições. 3–4 s: em "Não", olha a câmera; a modal entra em "nada". 4–5,4 s: segue a flexão. | o que acontece em cada segundo |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 13), colchonete no canto de treino do salão); `movel.recreational_sports_01_41`* ((17.6, 12.4), banco de musculação); `objeto.barbell` ((18.6, 15.2), no chão); `objeto.dumbbell` ((18.8, 13.2) e (21.6, 13.8), no chão); `objeto.baseballbat` ((21.7, 15.2), no chão, perto da saída); `cenario.porta_casa_e`* ((25, 18), porta dupla da entrada); `cenario.porta_casa_d`* ((26, 18), porta dupla da entrada); `zumbi.traje_streetsports_m` (do lado de fora, na porta); `zumbi.traje_fitnessinstructor_f` (do lado de fora, na porta); `zumbi.traje_boxingred_m` (no estacionamento) | academia, portão e zumbis variados |
| chão | colchonete sobre concreto escuro | é o piso do mapa nesse ponto |
| câmera | abre do alto com a porta fechada e os zumbis no quadro e desce até a flexão | lugar antes do assunto |
| transição | corte: sai da abertura | lugar novo |
| duração | 5,4 s | 14 palavras ÷ 2,6 |
| som | `som.personagem_jl_maleplayer_exercisegrunts_01_ogg`* (esforço dele na repetição); `som.portas_e_janelas_thump1_wav`* (mão do zumbi na porta) | som só com causa no quadro |
| modal | A · `Q.bloco` "FLEXÕES", cel: APTIDÃO FÍSICA +0, em "nada" | zero em vermelho, na palavra |
| fato | exe-xp-repeticao | flexão só dá Força: nada de Aptidão Física |

```tomada
{"fala": "Você fez flexão atrás de flexão para ganhar fôlego. Não ganhou nada. Por quê?", "lugar": "cenario.academia:colchonete@20.5,14", "hora": [8.0, 8.05], "acoes": [{"acao": "animacao.s_pushup_loop", "alvo": "colchonete", "pega": {}, "larga": {}}, {"acao": "animacao.s_emoteno", "alvo": "camera", "pega": {}, "larga": {}, "palavra": "Não"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"}, "modais": [{"palavra": "nada", "numeros": ["0"], "nivel": "A"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 13), colchonete no canto de treino do salão"}, {"id": "movel.recreational_sports_01_41", "onde": "(17.6, 12.4), banco de musculação"}, {"id": "objeto.barbell", "onde": "(18.6, 15.2), no chão"}, {"id": "objeto.dumbbell", "onde": "(18.8, 13.2) e (21.6, 13.8), no chão"}, {"id": "objeto.baseballbat", "onde": "(21.7, 15.2), no chão, perto da saída"}, {"id": "cenario.porta_casa_e", "onde": "(25, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "cenario.porta_casa_d", "onde": "(26, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "zumbi.traje_streetsports_m", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_fitnessinstructor_f", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_boxingred_m", "onde": "no estacionamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.personagem_jl_maleplayer_exercisegrunts_01_ogg", "causa": "esforço dele na repetição"}, {"id": "som.portas_e_janelas_thump1_wav", "causa": "mão do zumbi na porta"}], "derivados": [{"numero": "0", "motivo": "\"não ganhou nada\""}], "entra_de": "abertura", "transicao": {"tipo": "corte", "motivo": "sai da abertura"}, "fato": {"ids": ["exe-xp-repeticao"], "conta": "flexão só dá Força: 0 de Aptidão Física"}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "flexão", "onde": "animacao", "ve": "ele faz flexões no colchonete"}, {"palavra": "nada", "onde": "modal", "ve": "Aptidão Física +0"}]}, "termos": []}
```

### T1 · fácil · as duas habilidades
| campo | decisão | motivo |
|---|---|---|
| fala | Porque são duas habilidades. Força aumenta seu golpe e o peso que carrega. Aptidão Física cuida do fôlego: você cansa mais devagar. | define as duas |
| lugar | `cenario.academia`, canto de treino do salão de pesos, x 20,5 z 14 | salão de pesos com a porta fechada: treino seguro, rua lá fora |
| luz | 8 h 06 a 8 h 12; interior; manhã clara e fria pelo corte do prédio | a hora só avança; sol, cor e sombra andam juntos |
| roupa | roupa de treino do jogo: regata, short esportivo, tênis e munhequeira; suor, sujeira e sangue do jogo; sem mochila | combina com a academia (P20); mesma do começo ao fim |
| mão | começa sem item; `objeto.baseballbat` na direita de "golpe" até antes da corrida, quando volta ao lado do colchonete | ensaia o golpe e leva o taco para perto da saída |
| animação | `animacao.s_pushup_out`; `animacao.s_attackbat` em "golpe"; `animacao.s_walkbat` em "peso"; `animacao.s_run` em "Aptidão"; `animacao.s_walk` em "devagar" | um gesto do jogo por segundo, sem pose parada |
| linha do tempo | 0–1 s: termina a flexão e levanta. 1–3 s: pega o taco ao lado do colchonete e, em "golpe", um golpe no ar. 3–5 s: em "peso", dois passos com o taco e o encosta de novo ali. 5–7 s: em "Aptidão", corre uma volta curta até o fundo. 7–8,5 s: em "devagar", passa da corrida ao passo até o colchonete. | o que acontece em cada segundo |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 13), colchonete no canto de treino do salão); `movel.recreational_sports_01_41`* ((17.6, 12.4), banco de musculação); `objeto.barbell` ((18.6, 15.2), no chão); `objeto.dumbbell` ((18.8, 13.2) e (21.6, 13.8), no chão); `objeto.baseballbat` ((21.7, 15.2), no chão, perto da saída); `cenario.porta_casa_e`* ((25, 18), porta dupla da entrada); `cenario.porta_casa_d`* ((26, 18), porta dupla da entrada); `zumbi.traje_streetsports_m` (do lado de fora, na porta); `zumbi.traje_fitnessinstructor_f` (do lado de fora, na porta); `zumbi.traje_boxingred_m` (no estacionamento) | academia, portão e zumbis variados |
| chão | colchonete sobre concreto escuro | é o piso do mapa nesse ponto |
| câmera | segue o levantar e o trajeto, de três quartos, com o portão no quadro | acompanha o levantar e a corrida |
| transição | mistura: a flexão termina e ele levanta | clipe de passagem do jogo |
| duração | 8,5 s | 22 palavras ÷ 2,6 |
| som | `som.combate_batswing_wav`* (taco no ar) | som só com causa no quadro |
| modal | B · `Q.bloco` "DUAS HABILIDADES", 2 cel: FORÇA: GOLPE E CARGA, em "Força"; APTIDÃO FÍSICA: FÔLEGO, em "Aptidão" | dois termos, dois cartões |
| fato | perk-textos | resumo do texto do jogo |

```tomada
{"fala": "Porque são duas habilidades. Força aumenta seu golpe e o peso que carrega. Aptidão Física cuida do fôlego: você cansa mais devagar.", "lugar": "cenario.academia:colchonete@20.5,14", "hora": [8.1, 8.2], "acoes": [{"acao": "animacao.s_pushup_out", "alvo": "colchonete", "pega": {}, "larga": {}}, {"acao": "animacao.s_attackbat", "alvo": "-", "pega": {"item": "objeto.baseballbat", "mao": "R"}, "larga": {}, "palavra": "golpe"}, {"acao": "animacao.s_walkbat", "alvo": "salao@24.9,15.2", "pega": {}, "larga": {}, "palavra": "peso"}, {"acao": "animacao.s_run", "alvo": "salao@24.6,13.8", "pega": {}, "larga": {"item": "objeto.baseballbat", "onde": "(24.6, 15.4), encostado ao lado do colchonete"}, "palavra": "Aptidão"}, {"acao": "animacao.s_walk", "alvo": "colchonete", "pega": {}, "larga": {}, "palavra": "devagar"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "Força", "numeros": [], "nivel": "B"}, {"palavra": "Aptidão", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 13), colchonete no canto de treino do salão"}, {"id": "movel.recreational_sports_01_41", "onde": "(17.6, 12.4), banco de musculação"}, {"id": "objeto.barbell", "onde": "(18.6, 15.2), no chão"}, {"id": "objeto.dumbbell", "onde": "(18.8, 13.2) e (21.6, 13.8), no chão"}, {"id": "objeto.baseballbat", "onde": "(21.7, 15.2), no chão, perto da saída"}, {"id": "cenario.porta_casa_e", "onde": "(25, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "cenario.porta_casa_d", "onde": "(26, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "zumbi.traje_streetsports_m", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_fitnessinstructor_f", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_boxingred_m", "onde": "no estacionamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_batswing_wav", "causa": "taco no ar"}], "derivados": [], "entra_de": "T0.fim", "transicao": {"tipo": "mistura", "motivo": "a flexão termina e ele levanta"}, "fato": {"ids": ["perk-textos"], "conta": "resumo do texto do jogo"}, "exemplo": {"tipo": "termo", "partes": [{"palavra": "Força", "onde": "modal", "ve": "o golpe de taco e o taco carregado"}, {"palavra": "Aptidão", "onde": "modal", "ve": "o ícone de fôlego"}, {"palavra": "devagar", "onde": "animacao", "ve": "ele passa da corrida ao passo"}]}, "termos": [{"termo": "Força", "explica": "Força aumenta seu golpe e o peso que carrega", "mostra": "modal"}, {"termo": "Aptidão Física", "explica": "Aptidão Física cuida do fôlego", "mostra": "modal"}]}
```

### T2 · fácil · por que a flexão não deu fôlego
| campo | decisão | motivo |
|---|---|---|
| fala | É que a flexão só treina Força. Cada uma vale seis de XP de base, a experiência que sobe o nível. | primeiro exercício; explica XP |
| lugar | `cenario.academia`, canto de treino do salão de pesos, x 20,5 z 14 | salão de pesos com a porta fechada: treino seguro, rua lá fora |
| luz | 8 h 18 a 8 h 24; interior; manhã clara e fria pelo corte do prédio | a hora só avança; sol, cor e sombra andam juntos |
| roupa | roupa de treino do jogo: regata, short esportivo, tênis e munhequeira; suor, sujeira e sangue do jogo; sem mochila | combina com a academia (P20); mesma do começo ao fim |
| mão | vazia | mãos no chão |
| animação | `animacao.s_pushup_in`; `animacao.s_pushup_loop02` em "flexão"; `animacao.s_pushup_loop` em "seis" | um gesto do jogo por segundo, sem pose parada |
| linha do tempo | 0–1 s: desce para o chão; A, B e F batem no portão. 1–3 s: em "flexão", repetição atrás de repetição; H vem pela calçada. 3–5 s: em "seis", uma repetição inteira e o contador sobe. 5–6 s: segue a série; o portão treme com a batida de B. 6–7,3 s: segue a série; H encosta no grupo. | o que acontece em cada segundo |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 13), colchonete no canto de treino do salão); `movel.recreational_sports_01_41`* ((17.6, 12.4), banco de musculação); `objeto.barbell` ((18.6, 15.2), no chão); `objeto.dumbbell` ((18.8, 13.2) e (21.6, 13.8), no chão); `objeto.baseballbat` ((21.7, 15.2), no chão, perto da saída); `cenario.porta_casa_e`* ((25, 18), porta dupla da entrada); `cenario.porta_casa_d`* ((26, 18), porta dupla da entrada); `zumbi.traje_streetsports_m` (do lado de fora, na porta); `zumbi.traje_fitnessinstructor_f` (do lado de fora, na porta); `zumbi.traje_boxingred_m` (no estacionamento) | academia, portão e zumbis variados |
| chão | colchonete sobre concreto escuro | é o piso do mapa nesse ponto |
| câmera | baixa e próxima, de perfil; o portão atrás/abaixo, desfocado só pela distância | vê braço e peito |
| transição | mistura: do passo para o chão | clipe de passagem do jogo |
| duração | 8,1 s | 21 palavras ÷ 2,6 |
| som | `som.personagem_jl_maleplayer_exercisegrunts_01_ogg`* (esforço dele na repetição) | som só com causa no quadro |
| modal | B · `Q.bloco` "FLEXÕES", `conta`: XP BASE DE FORÇA: 0 a 6, em "seis" | ganho em verde |
| fato | exe-xp-repeticao, xp-barra-nivel | braços 4 + peito 2; a XP enche a barra do nível |

```tomada
{"fala": "É que a flexão só treina Força. Cada uma vale seis de XP de base, a experiência que sobe o nível.", "lugar": "cenario.academia:colchonete@20.5,14", "hora": [8.3, 8.4], "acoes": [{"acao": "animacao.s_pushup_in", "alvo": "colchonete", "pega": {}, "larga": {}}, {"acao": "animacao.s_pushup_loop02", "alvo": "colchonete", "pega": {}, "larga": {}, "palavra": "flexão"}, {"acao": "animacao.s_pushup_loop", "alvo": "colchonete", "pega": {}, "larga": {}, "palavra": "seis"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "seis", "numeros": ["6"], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 13), colchonete no canto de treino do salão"}, {"id": "movel.recreational_sports_01_41", "onde": "(17.6, 12.4), banco de musculação"}, {"id": "objeto.barbell", "onde": "(18.6, 15.2), no chão"}, {"id": "objeto.dumbbell", "onde": "(18.8, 13.2) e (21.6, 13.8), no chão"}, {"id": "objeto.baseballbat", "onde": "(21.7, 15.2), no chão, perto da saída"}, {"id": "cenario.porta_casa_e", "onde": "(25, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "cenario.porta_casa_d", "onde": "(26, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "zumbi.traje_streetsports_m", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_fitnessinstructor_f", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_boxingred_m", "onde": "no estacionamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.personagem_jl_maleplayer_exercisegrunts_01_ogg", "causa": "esforço dele na repetição"}], "derivados": [{"numero": "0", "motivo": "partida do contador"}], "entra_de": "T1.fim", "transicao": {"tipo": "mistura", "motivo": "do passo para o chão"}, "fato": {"ids": ["exe-xp-repeticao", "xp-barra-nivel"], "conta": "braços 4 + peito 2; a XP enche a barra do nível"}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "flexão", "onde": "animacao", "ve": "uma flexão completa"}, {"palavra": "seis", "onde": "modal", "ve": "o contador vai de 0 a 6 de XP"}]}, "termos": [{"termo": "XP", "explica": "a experiência que sobe o nível", "mostra": "modal"}]}
```

### T3 · fácil · agachamento
| campo | decisão | motivo |
|---|---|---|
| fala | Então, para ganhar fôlego, faça agachamento. Cada um dá quatro de XP de Aptidão Física. | a resposta do gancho |
| lugar | `cenario.academia`, canto de treino do salão de pesos, x 20,5 z 14 | salão de pesos com a porta fechada: treino seguro, rua lá fora |
| luz | 8 h 33 a 8 h 39; interior; manhã clara e fria pelo corte do prédio | a hora só avança; sol, cor e sombra andam juntos |
| roupa | roupa de treino do jogo: regata, short esportivo, tênis e munhequeira; suor, sujeira e sangue do jogo; sem mochila | combina com a academia (P20); mesma do começo ao fim |
| mão | vazia | livres |
| animação | `animacao.s_squat_in`; `animacao.s_squatloop` em "agachamento"; `animacao.s_squatloop02` em "quatro" | um gesto do jogo por segundo, sem pose parada |
| linha do tempo | 0–1 s: entra no agachamento; A, B e F no portão. 1–2 s: em "agachamento", primeira repetição completa. 2–3 s: desce de novo; G cruza o estacionamento. 3–4,6 s: em "quatro", sobe fechando a repetição e o contador vai a 4. | o que acontece em cada segundo |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 13), colchonete no canto de treino do salão); `movel.recreational_sports_01_41`* ((17.6, 12.4), banco de musculação); `objeto.barbell` ((18.6, 15.2), no chão); `objeto.dumbbell` ((18.8, 13.2) e (21.6, 13.8), no chão); `objeto.baseballbat` ((21.7, 15.2), no chão, perto da saída); `cenario.porta_casa_e`* ((25, 18), porta dupla da entrada); `cenario.porta_casa_d`* ((26, 18), porta dupla da entrada); `zumbi.traje_streetsports_m` (do lado de fora, na porta); `zumbi.traje_fitnessinstructor_f` (do lado de fora, na porta); `zumbi.traje_boxingred_m` (no estacionamento) | academia, portão e zumbis variados |
| chão | colchonete sobre concreto escuro | é o piso do mapa nesse ponto |
| câmera | plano médio, de perfil, corpo inteiro | as pernas são o assunto |
| transição | corte: já em pé, outra série | troca de exercício |
| duração | 5,8 s | 15 palavras ÷ 2,6 |
| som | nenhum: só voz e música | som só com causa no quadro |
| modal | B · `Q.bloco` "AGACHAMENTOS", `conta`: APTIDÃO FÍSICA, XP BASE: 0 a 4, em "quatro" | mesma moldura da T2 |
| fato | exe-xp-repeticao | pernas 4, por repetição |

```tomada
{"fala": "Então, para ganhar fôlego, faça agachamento. Cada um dá quatro de XP de Aptidão Física.", "lugar": "cenario.academia:colchonete@20.5,14", "hora": [8.55, 8.65], "acoes": [{"acao": "animacao.s_squat_in", "alvo": "colchonete", "pega": {}, "larga": {}}, {"acao": "animacao.s_squatloop", "alvo": "colchonete", "pega": {}, "larga": {}, "palavra": "agachamento"}, {"acao": "animacao.s_squatloop02", "alvo": "colchonete", "pega": {}, "larga": {}, "palavra": "quatro"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "quatro", "numeros": ["4"], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 13), colchonete no canto de treino do salão"}, {"id": "movel.recreational_sports_01_41", "onde": "(17.6, 12.4), banco de musculação"}, {"id": "objeto.barbell", "onde": "(18.6, 15.2), no chão"}, {"id": "objeto.dumbbell", "onde": "(18.8, 13.2) e (21.6, 13.8), no chão"}, {"id": "objeto.baseballbat", "onde": "(21.7, 15.2), no chão, perto da saída"}, {"id": "cenario.porta_casa_e", "onde": "(25, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "cenario.porta_casa_d", "onde": "(26, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "zumbi.traje_streetsports_m", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_fitnessinstructor_f", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_boxingred_m", "onde": "no estacionamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [{"numero": "0", "motivo": "partida do contador"}], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "já em pé, outra série"}, "fato": {"ids": ["exe-xp-repeticao"], "conta": "pernas 4"}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "agachamento", "onde": "animacao", "ve": "um agachamento completo"}, {"palavra": "quatro", "onde": "modal", "ve": "o contador vai de 0 a 4 de XP"}]}, "termos": []}
```

### T4 · fácil · onde treinar
| campo | decisão | motivo |
|---|---|---|
| fala | Abra a aba Saúde e clique em Exercitar-se. Ali, escolha o exercício. | a resposta do gancho |
| lugar | `cenario.academia`, canto de treino do salão de pesos, x 20,5 z 14 | salão de pesos com a porta fechada: treino seguro, rua lá fora |
| luz | 8 h 54 a 9 h 00; interior; manhã clara e fria pelo corte do prédio | a hora só avança; sol, cor e sombra andam juntos |
| roupa | roupa de treino do jogo: regata, short esportivo, tênis e munhequeira; suor, sujeira e sangue do jogo; sem mochila | combina com a academia (P20); mesma do começo ao fim |
| mão | vazia | livres |
| animação | `animacao.s_squat_out`; `animacao.s_emoteyes` em "Exercitar-se"; `animacao.s_squat_in` em "escolha" | um gesto do jogo por segundo, sem pose parada |
| linha do tempo | 0–1 s: sai do agachamento. 1–2 s: em "Saúde", ABA SAÚDE. 2–3 s: em "Exercitar-se", JANELA DE EXERCÍCIOS e um sim com a cabeça. 3–4,6 s: em "escolha", desce para o exercício. | o que acontece em cada segundo |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 13), colchonete no canto de treino do salão); `movel.recreational_sports_01_41`* ((17.6, 12.4), banco de musculação); `objeto.barbell` ((18.6, 15.2), no chão); `objeto.dumbbell` ((18.8, 13.2) e (21.6, 13.8), no chão); `objeto.baseballbat` ((21.7, 15.2), no chão, perto da saída); `cenario.porta_casa_e`* ((25, 18), porta dupla da entrada); `cenario.porta_casa_d`* ((26, 18), porta dupla da entrada); `zumbi.traje_streetsports_m` (do lado de fora, na porta); `zumbi.traje_fitnessinstructor_f` (do lado de fora, na porta); `zumbi.traje_boxingred_m` (no estacionamento) | academia, portão e zumbis variados |
| chão | colchonete sobre concreto escuro | é o piso do mapa nesse ponto |
| câmera | perto, de frente | muda o plano: ele fala com quem vai treinar |
| transição | corte: parou a série e ficou de frente | hora de dizer onde se faz |
| duração | 4,6 s | 12 palavras ÷ 2,6 |
| som | nenhum: só voz e música | som só com causa no quadro |
| modal | B · `Q.bloco` "ONDE TREINAR", 2 cel com →: ABA SAÚDE, em "Saúde"; JANELA DE EXERCÍCIOS, em "Exercitar-se" | o caminho do menu, sem réplica de tela |
| fato | exe-onde-treinar | o botão abre a janela de exercícios |

```tomada
{"fala": "Abra a aba Saúde e clique em Exercitar-se. Ali, escolha o exercício.", "lugar": "cenario.academia:colchonete@20.5,14", "hora": [8.9, 9.0], "acoes": [{"acao": "animacao.s_squat_out", "alvo": "colchonete", "pega": {}, "larga": {}}, {"acao": "animacao.s_emoteyes", "alvo": "camera", "pega": {}, "larga": {}, "palavra": "Exercitar-se"}, {"acao": "animacao.s_squat_in", "alvo": "colchonete", "pega": {}, "larga": {}, "palavra": "escolha"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "Saúde", "numeros": [], "nivel": "B"}, {"palavra": "Exercitar-se", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 13), colchonete no canto de treino do salão"}, {"id": "movel.recreational_sports_01_41", "onde": "(17.6, 12.4), banco de musculação"}, {"id": "objeto.barbell", "onde": "(18.6, 15.2), no chão"}, {"id": "objeto.dumbbell", "onde": "(18.8, 13.2) e (21.6, 13.8), no chão"}, {"id": "objeto.baseballbat", "onde": "(21.7, 15.2), no chão, perto da saída"}, {"id": "cenario.porta_casa_e", "onde": "(25, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "cenario.porta_casa_d", "onde": "(26, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "zumbi.traje_streetsports_m", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_fitnessinstructor_f", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_boxingred_m", "onde": "no estacionamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "parou a série e ficou de frente"}, "fato": {"ids": ["exe-onde-treinar"], "conta": "aba Saúde, botão Exercitar-se abre a janela de exercícios"}, "exemplo": {"tipo": "passo", "partes": [{"palavra": "Saúde", "onde": "modal", "ve": "ABA SAÚDE"}, {"palavra": "Exercitar-se", "onde": "modal", "ve": "JANELA DE EXERCÍCIOS"}, {"palavra": "escolha", "onde": "animacao", "ve": "ele começa o exercício escolhido"}]}, "termos": []}
```

### T5 · médio · haltere
| campo | decisão | motivo |
|---|---|---|
| fala | E se você achar um Haltere, um peso de mão? No Desenvolvimento com Halteres, cada repetição vale sete vírgula dois. É XP de Força, mas cansa mais. | monta a expectativa que a virada quebra |
| lugar | `cenario.academia`, canto de treino do salão de pesos, x 20,5 z 14 | salão de pesos com a porta fechada: treino seguro, rua lá fora |
| luz | 9 h 09 a 9 h 15; interior; manhã clara e fria pelo corte do prédio | a hora só avança; sol, cor e sombra andam juntos |
| roupa | roupa de treino do jogo: regata, short esportivo, tênis e munhequeira; suor, sujeira e sangue do jogo; sem mochila | combina com a academia (P20); mesma do começo ao fim |
| mão | começa sem item; `objeto.dumbbell` na direita a partir de "Haltere" | Haltere na direita, como no jogo |
| animação | `animacao.s_squat_out`; `animacao.s_walk` em "achar"; `animacao.s_idle_dumbbellpress_rhand` em "Haltere"; `animacao.s_idle_dumbbellpress_rhand02` em "cansa" | um gesto do jogo por segundo, sem pose parada |
| linha do tempo | 0–1 s: levanta do agachamento; quatro zumbis no portão. 1–2 s: em "achar", vai até o Haltere. 2–3 s: em "Haltere", pega com a direita. 3–5 s: Desenvolvimento com Halteres; em "sete" o contador sobe. 5–7 s: repetições; H vem pela calçada. 7–8,1 s: em "cansa", a repetição sai mais pesada (segundo clipe) e entra CANSA MAIS. | o que acontece em cada segundo |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 13), colchonete no canto de treino do salão); `movel.recreational_sports_01_41`* ((17.6, 12.4), banco de musculação); `objeto.barbell` ((18.6, 15.2), no chão); `objeto.dumbbell` ((18.8, 13.2) e (21.6, 13.8), no chão); `objeto.baseballbat` ((21.7, 15.2), no chão, perto da saída); `cenario.porta_casa_e`* ((25, 18), porta dupla da entrada); `cenario.porta_casa_d`* ((26, 18), porta dupla da entrada); `zumbi.traje_streetsports_m` (do lado de fora, na porta); `zumbi.traje_fitnessinstructor_f` (do lado de fora, na porta); `zumbi.traje_boxingred_m` (no estacionamento) | academia, portão e zumbis variados |
| chão | concreto escuro | é o piso do mapa nesse ponto |
| câmera | plano médio, de perfil; vê o braço subir e o portão | vê o braço subir |
| transição | mistura: para o agachamento e vai pegar o Haltere | mesmo lugar |
| duração | 10,4 s | 27 palavras ÷ 2,6 |
| som | nenhum: só voz e música | som só com causa no quadro |
| modal | B · `Q.bloco` "XP BASE DE FORÇA", 2 cel: HALTERE: 0 a 7,2, em "sete", "vs" FLEXÕES: 6; etiqueta CANSA MAIS, em "cansa" | compara a mesma medida |
| fato | exe-xp-repeticao, exe-folego-repeticao | 7,2 de Força; gasta 30% a mais de fôlego |

```tomada
{"fala": "E se você achar um Haltere, um peso de mão? No Desenvolvimento com Halteres, cada repetição vale sete vírgula dois. É XP de Força, mas cansa mais.", "lugar": "cenario.academia:colchonete@20.5,14", "hora": [9.15, 9.25], "acoes": [{"acao": "animacao.s_squat_out", "alvo": "colchonete", "pega": {}, "larga": {}}, {"acao": "animacao.s_walk", "alvo": "salao@24.6,14.9", "pega": {}, "larga": {}, "palavra": "achar"}, {"acao": "animacao.s_idle_dumbbellpress_rhand", "alvo": "-", "pega": {"item": "objeto.dumbbell", "mao": "R"}, "larga": {}, "palavra": "Haltere"}, {"acao": "animacao.s_idle_dumbbellpress_rhand02", "alvo": "-", "pega": {}, "larga": {}, "palavra": "cansa"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "sete", "numeros": ["7.2", "6"], "nivel": "B"}, {"palavra": "cansa", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 13), colchonete no canto de treino do salão"}, {"id": "movel.recreational_sports_01_41", "onde": "(17.6, 12.4), banco de musculação"}, {"id": "objeto.barbell", "onde": "(18.6, 15.2), no chão"}, {"id": "objeto.dumbbell", "onde": "(18.8, 13.2) e (21.6, 13.8), no chão"}, {"id": "objeto.baseballbat", "onde": "(21.7, 15.2), no chão, perto da saída"}, {"id": "cenario.porta_casa_e", "onde": "(25, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "cenario.porta_casa_d", "onde": "(26, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "zumbi.traje_streetsports_m", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_fitnessinstructor_f", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_boxingred_m", "onde": "no estacionamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [{"numero": "6", "motivo": "dito na T2"}, {"numero": "0", "motivo": "partida do contador"}], "entra_de": "T4.fim", "transicao": {"tipo": "mistura", "motivo": "para o agachamento e vai pegar o Haltere"}, "fato": {"ids": ["exe-xp-repeticao", "exe-folego-repeticao"], "conta": "7,2 de Força; 1,95% contra 1,5% de fôlego por repetição"}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "Haltere", "onde": "cena", "ve": "o Haltere sobe na mão direita", "id": "objeto.dumbbell"}, {"palavra": "sete", "onde": "modal", "ve": "o contador vai de 0 a 7,2 de XP, ao lado dos 6 da flexão"}, {"palavra": "cansa", "onde": "modal", "ve": "a etiqueta CANSA MAIS no lado do Haltere"}]}, "termos": []}
```

### T6 · extra · a virada
| campo | decisão | motivo |
|---|---|---|
| fala | Gastando o mesmo fôlego, a flexão rende mais Força que o Haltere. | quem não tem equipamento ganha |
| lugar | `cenario.academia`, canto de treino do salão de pesos, x 20,5 z 14 | salão de pesos com a porta fechada: treino seguro, rua lá fora |
| luz | 9 h 30 a 9 h 36; interior; manhã clara e fria pelo corte do prédio | a hora só avança; sol, cor e sombra andam juntos |
| roupa | roupa de treino do jogo: regata, short esportivo, tênis e munhequeira; suor, sujeira e sangue do jogo; sem mochila | combina com a academia (P20); mesma do começo ao fim |
| mão | larga o Haltere no começo; depois vazia | mãos no chão |
| animação | `animacao.s_pushup_in`; `animacao.s_pushup_loop` em "flexão"; `animacao.s_pushup_loop02` em "Haltere" | um gesto do jogo por segundo, sem pose parada |
| linha do tempo | 0–1 s: larga o Haltere e desce; A, B, F e G no portão. 1–3 s: em "flexão", série contínua e a barra FLEXÕES entra. 3–4 s: repetição; H chega ao grupo. 4–5,8 s: em "Haltere", a barra menor entra; ele não para a série. | o que acontece em cada segundo |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 13), colchonete no canto de treino do salão); `movel.recreational_sports_01_41`* ((17.6, 12.4), banco de musculação); `objeto.barbell` ((18.6, 15.2), no chão); `objeto.dumbbell` ((18.8, 13.2) e (21.6, 13.8), no chão); `objeto.baseballbat` ((21.7, 15.2), no chão, perto da saída); `cenario.porta_casa_e`* ((25, 18), porta dupla da entrada); `cenario.porta_casa_d`* ((26, 18), porta dupla da entrada); `zumbi.traje_streetsports_m` (do lado de fora, na porta); `zumbi.traje_fitnessinstructor_f` (do lado de fora, na porta); `zumbi.traje_boxingred_m` (no estacionamento) | academia, portão e zumbis variados |
| chão | colchonete sobre concreto escuro | é o piso do mapa nesse ponto |
| câmera | do alto, com os Halteres no chão ao lado dele e o portão cheio embaixo | os dois no quadro |
| transição | corte: largou o Haltere e voltou ao colchonete | fecha a comparação |
| duração | 4,6 s | 12 palavras ÷ 2,6 |
| som | `som.personagem_jl_maleplayer_exercisegrunts_01_ogg`* (esforço dele na repetição); `som.portas_e_janelas_thump1_wav`* (mão do zumbi na porta) | som só com causa no quadro |
| modal | A · `Q.bloco` "FORÇA POR FÔLEGO GASTO", 2 `barra`: FLEXÕES, em "flexão", maior que HALTERE, em "Haltere", sem número | a barra mostra quem ganha |
| fato | exe-forca-por-folego | 4,0 contra 3,7 de XP por 1% de fôlego (só o gasto da repetição) |

```tomada
{"fala": "Gastando o mesmo fôlego, a flexão rende mais Força que o Haltere.", "lugar": "cenario.academia:colchonete@20.5,14", "hora": [9.5, 9.6], "acoes": [{"acao": "animacao.s_pushup_in", "alvo": "colchonete", "pega": {}, "larga": {"item": "objeto.dumbbell", "onde": "(24.6, 14.9), no chão"}}, {"acao": "animacao.s_pushup_loop", "alvo": "colchonete", "pega": {}, "larga": {}, "palavra": "flexão"}, {"acao": "animacao.s_pushup_loop02", "alvo": "colchonete", "pega": {}, "larga": {}, "palavra": "Haltere"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": "compara os dois vistos do alto (C5)"}, "modais": [{"palavra": "flexão", "numeros": [], "nivel": "A"}, {"palavra": "Haltere", "numeros": [], "nivel": "A"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 13), colchonete no canto de treino do salão"}, {"id": "movel.recreational_sports_01_41", "onde": "(17.6, 12.4), banco de musculação"}, {"id": "objeto.barbell", "onde": "(18.6, 15.2), no chão"}, {"id": "objeto.dumbbell", "onde": "(18.8, 13.2) e (21.6, 13.8), no chão"}, {"id": "objeto.baseballbat", "onde": "(21.7, 15.2), no chão, perto da saída"}, {"id": "cenario.porta_casa_e", "onde": "(25, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "cenario.porta_casa_d", "onde": "(26, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "zumbi.traje_streetsports_m", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_fitnessinstructor_f", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_boxingred_m", "onde": "no estacionamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.personagem_jl_maleplayer_exercisegrunts_01_ogg", "causa": "esforço dele na repetição"}, {"id": "som.portas_e_janelas_thump1_wav", "causa": "mão do zumbi na porta"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "largou o Haltere e voltou ao colchonete"}, "fato": {"ids": ["exe-forca-por-folego"], "conta": "4,0 contra 3,7 de XP por 1% de fôlego (só o gasto da repetição)"}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "flexão", "onde": "animacao", "ve": "ele faz a flexão; a barra dela é a maior"}, {"palavra": "Haltere", "onde": "cena", "ve": "os Halteres parados no chão ao lado; a barra um pouco menor", "id": "objeto.dumbbell"}]}, "termos": []}
```

### T7 · extra · doze horas depois
| campo | decisão | motivo |
|---|---|---|
| fala | Mas o treino dá Distensão Muscular: uma dor que só começa doze horas de jogo depois. | o risco que chega tarde |
| lugar | `cenario.academia`, canto de treino do salão de pesos, x 20,5 z 14 | salão de pesos com a porta fechada: treino seguro, rua lá fora |
| luz | 9 h 42 a 9 h 45; interior; manhã clara e fria pelo corte do prédio | a hora só avança; sol, cor e sombra andam juntos |
| roupa | roupa de treino do jogo: regata, short esportivo, tênis e munhequeira; suor, sujeira e sangue do jogo; sem mochila | combina com a academia (P20); mesma do começo ao fim |
| mão | vazia | toalha depois da série |
| animação | `animacao.s_pushup_out`; `animacao.s_walk`; `animacao.s_emotewipebrow` em "Distensão"; `animacao.s_idle` em "doze" | um gesto do jogo por segundo, sem pose parada |
| linha do tempo | 0–1,5 s: termina a série e levanta. 1,5–2,5 s: caminha soltando o corpo. 2,5–4 s: em "Distensão", enxuga a testa. 4–5,4 s: em "doze", respira parado no salão; o contador vai a 12 H. | o que acontece em cada segundo |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 13), colchonete no canto de treino do salão); `movel.recreational_sports_01_41`* ((17.6, 12.4), banco de musculação); `objeto.barbell` ((18.6, 15.2), no chão); `objeto.dumbbell` ((18.8, 13.2) e (21.6, 13.8), no chão); `objeto.baseballbat` ((21.7, 15.2), no chão, perto da saída); `cenario.porta_casa_e`* ((25, 18), porta dupla da entrada); `cenario.porta_casa_d`* ((26, 18), porta dupla da entrada); `zumbi.traje_streetsports_m` (do lado de fora, na porta); `zumbi.traje_fitnessinstructor_f` (do lado de fora, na porta); `zumbi.traje_boxingred_m` (no estacionamento) | academia, portão e zumbis variados |
| chão | concreto escuro | é o piso do mapa nesse ponto |
| câmera | próxima, de frente; o portão atrás dele no fim do trajeto | rosto |
| transição | corte: levantou e pegou a toalha | fim do treino |
| duração | 6,2 s | 16 palavras ÷ 2,6 |
| som | nenhum: só voz e música | som só com causa no quadro |
| modal | B · `Q.bloco` "DEPOIS DO TREINO", `conta`: A DOR COMEÇA EM: 0 a 12 H, em "doze" | a hora em que a dor chega |
| fato | fad-exercicio-atraso | 72 × 10 min = 12 h |

```tomada
{"fala": "Mas o treino dá Distensão Muscular: uma dor que só começa doze horas de jogo depois.", "lugar": "cenario.academia:colchonete@20.5,14", "hora": [9.7, 9.75], "acoes": [{"acao": "animacao.s_pushup_out", "alvo": "colchonete", "pega": {}, "larga": {}}, {"acao": "animacao.s_walk", "alvo": "salao@24.6,13.8", "pega": {}, "larga": {}}, {"acao": "animacao.s_emotewipebrow", "alvo": "camera", "pega": {}, "larga": {}, "palavra": "Distensão"}, {"acao": "animacao.s_idle", "alvo": "-", "pega": {}, "larga": {}, "palavra": "doze"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "Distensão", "numeros": [], "nivel": "B"}, {"palavra": "doze", "numeros": ["12"], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 13), colchonete no canto de treino do salão"}, {"id": "movel.recreational_sports_01_41", "onde": "(17.6, 12.4), banco de musculação"}, {"id": "objeto.barbell", "onde": "(18.6, 15.2), no chão"}, {"id": "objeto.dumbbell", "onde": "(18.8, 13.2) e (21.6, 13.8), no chão"}, {"id": "objeto.baseballbat", "onde": "(21.7, 15.2), no chão, perto da saída"}, {"id": "cenario.porta_casa_e", "onde": "(25, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "cenario.porta_casa_d", "onde": "(26, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "zumbi.traje_streetsports_m", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_fitnessinstructor_f", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_boxingred_m", "onde": "no estacionamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [{"numero": "0", "motivo": "partida do contador"}], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "fim da série: levanta e pega a toalha"}, "fato": {"ids": ["fad-exercicio-atraso"], "conta": "72 × 10 min = 12 h"}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "treino", "onde": "animacao", "ve": "ele enxuga a testa: o treino acabou"}, {"palavra": "doze", "onde": "modal", "ve": "o contador vai de 0 a 12 horas"}]}, "termos": [{"termo": "Distensão Muscular", "explica": "uma dor que só começa", "mostra": "modal"}]}
```

### T8 · extra · onde dói
| campo | decisão | motivo |
|---|---|---|
| fala | No dia seguinte, o agachamento dói nas pernas. A flexão dói nos braços e no peito. | onde cada exercício dói |
| lugar | `cenario.academia`, canto de treino do salão de pesos, x 20,5 z 14 | salão de pesos com a porta fechada: treino seguro, rua lá fora |
| luz | 9 h 48 a 9 h 50; interior; manhã clara e fria pelo corte do prédio | a hora só avança; sol, cor e sombra andam juntos |
| roupa | roupa de treino do jogo: regata, short esportivo, tênis e munhequeira; suor, sujeira e sangue do jogo; sem mochila | combina com a academia (P20); mesma do começo ao fim |
| mão | vazia | livres |
| animação | `animacao.s_walklightlimpl`; `animacao.s_painleg` em "pernas"; `animacao.s_painarm` em "braços"; `animacao.s_walklightlimpl` | um gesto do jogo por segundo, sem pose parada |
| linha do tempo | 0–1 s: título NO DIA SEGUINTE; ele entra mancando; os zumbis esperam lá fora. 1–3 s: em "pernas", mão na perna. 3–5 s: em "braços", mão no braço. 5–6,2 s: manca na direção do taco. | o que acontece em cada segundo |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 13), colchonete no canto de treino do salão); `movel.recreational_sports_01_41`* ((17.6, 12.4), banco de musculação); `objeto.barbell` ((18.6, 15.2), no chão); `objeto.dumbbell` ((18.8, 13.2) e (21.6, 13.8), no chão); `objeto.baseballbat` ((21.7, 15.2), no chão, perto da saída); `cenario.porta_casa_e`* ((25, 18), porta dupla da entrada); `cenario.porta_casa_d`* ((26, 18), porta dupla da entrada); `zumbi.traje_streetsports_m` (do lado de fora, na porta); `zumbi.traje_fitnessinstructor_f` (do lado de fora, na porta); `zumbi.traje_boxingred_m` (no estacionamento) | academia, portão e zumbis variados |
| chão | concreto escuro | é o piso do mapa nesse ponto |
| câmera | segue o andar mancando, de frente, corpo inteiro; portão no quadro | muda o plano e acompanha |
| transição | passagem: manhã seguinte: a distensão já começou | a dor chega 12 h depois |
| duração | 6,2 s | 16 palavras ÷ 2,6 |
| som | nenhum: só voz e música | som só com causa no quadro |
| modal | B · `Q.bloco` "ONDE DÓI", 2 cel: AGACHAMENTOS: PERNAS, em "pernas"; FLEXÕES: BRAÇOS E PEITO, em "braços" | cada exercício e a sua região |
| fato | exe-regioes | Agachamentos: pernas; Flexões: braços e peito |

```tomada
{"fala": "No dia seguinte, o agachamento dói nas pernas. A flexão dói nos braços e no peito.", "lugar": "cenario.academia:colchonete@20.5,14", "hora": [9.8, 9.84], "acoes": [{"acao": "animacao.s_walklightlimpl", "alvo": "salao@25,15.4", "pega": {}, "larga": {}}, {"acao": "animacao.s_painleg", "alvo": "camera", "pega": {}, "larga": {}, "palavra": "pernas"}, {"acao": "animacao.s_painarm", "alvo": "camera", "pega": {}, "larga": {}, "palavra": "braços"}, {"acao": "animacao.s_walklightlimpl", "alvo": "entrada@24.7,16.2", "pega": {}, "larga": {}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "pernas", "numeros": [], "nivel": "B"}, {"palavra": "braços", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 13), colchonete no canto de treino do salão"}, {"id": "movel.recreational_sports_01_41", "onde": "(17.6, 12.4), banco de musculação"}, {"id": "objeto.barbell", "onde": "(18.6, 15.2), no chão"}, {"id": "objeto.dumbbell", "onde": "(18.8, 13.2) e (21.6, 13.8), no chão"}, {"id": "objeto.baseballbat", "onde": "(21.7, 15.2), no chão, perto da saída"}, {"id": "cenario.porta_casa_e", "onde": "(25, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "cenario.porta_casa_d", "onde": "(26, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "zumbi.traje_streetsports_m", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_fitnessinstructor_f", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_boxingred_m", "onde": "no estacionamento"}], "fontes": [], "primeiro_plano": null, "passagem": "manhã seguinte, porque a distensão só começa 12 h depois do treino", "sons": [], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "passagem", "motivo": "manhã seguinte: a distensão já começou"}, "fato": {"ids": ["exe-regioes"], "conta": "Agachamentos: pernas; Flexões: braços e peito"}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "pernas", "onde": "animacao", "ve": "a mão vai à perna"}, {"palavra": "braços", "onde": "animacao", "ve": "a mão vai ao braço"}]}, "termos": []}
```

### T9 · extra · o que a dor atrapalha
| campo | decisão | motivo |
|---|---|---|
| fala | Com a perna doendo, você anda mais devagar. Com o braço doendo, luta pior. Vai sair amanhã? Hoje, treine menos. | o que a dor custa |
| lugar | `cenario.academia`, porta da entrada e estacionamento, x 25,5 z 18 a 21 | salão de pesos com a porta fechada: treino seguro, rua lá fora |
| luz | 9 h 53 a 9 h 57; interior; manhã clara e fria pelo corte do prédio | a hora só avança; sol, cor e sombra andam juntos |
| roupa | roupa de treino do jogo: regata, short esportivo, tênis e munhequeira; suor, sujeira e sangue do jogo; sem mochila | combina com a academia (P20); mesma do começo ao fim |
| mão | começa sem item; `objeto.baseballbat` na direita no primeiro segundo | arma para sair |
| animação | `animacao.s_walklightlimpl_bat`; `animacao.s_attackbat` em "braço"; `animacao.s_attackbat_2` em "luta"; `animacao.s_shove_bat` em "Vai"; `animacao.s_walkbwdaimbatslow` em "menos" | um gesto do jogo por segundo, sem pose parada |
| linha do tempo | 0–1 s: abre a porta. 1–3 s: em "devagar", sai mancando com o taco. 3–5 s: em "braço" e "luta", dois golpes lentos, um zumbi cai. 5–6,5 s: em "Vai", empurra o segundo. 6,5–8 s: em "menos", recua para a porta. | o que acontece em cada segundo |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 13), colchonete no canto de treino do salão); `movel.recreational_sports_01_41`* ((17.6, 12.4), banco de musculação); `objeto.barbell` ((18.6, 15.2), no chão); `objeto.dumbbell` ((18.8, 13.2) e (21.6, 13.8), no chão); `objeto.baseballbat` ((21.7, 15.2), no chão, perto da saída); `cenario.porta_casa_e`* ((25, 18), porta dupla da entrada); `cenario.porta_casa_d`* ((26, 18), porta dupla da entrada); `zumbi.traje_streetsports_m` (do lado de fora, na porta); `zumbi.traje_fitnessinstructor_f` (do lado de fora, na porta); `zumbi.traje_boxingred_m` (no estacionamento) | academia, portão e zumbis variados |
| chão | concreto escuro | é o piso do mapa nesse ponto |
| câmera | segue ele para fora da porta; estacionamento e zumbis no quadro | mostra o recuo golpe a golpe |
| transição | mistura: o portão cede e ele pega o taco | mesma manhã |
| duração | 7,7 s | 20 palavras ÷ 2,6 |
| som | `som.combate_bathit_wav`* (taco no zumbi); `som.combate_bathit_wav`* (taco no zumbi) | som só com causa no quadro |
| modal | B · `Q.bloco` "DISTENSÃO", 3 linhas com →, `Mood_Pained`: PERNAS → MAIS LENTO, em "devagar"; BRAÇOS → LUTA PIOR, em "luta"; VAI SAIR AMANHÃ → TREINE MENOS, em "menos" | causa, efeito e o que fazer |
| fato | exe-textos-distensao | texto do menu Exercícios |

```tomada
{"fala": "Com a perna doendo, você anda mais devagar. Com o braço doendo, luta pior. Vai sair amanhã? Hoje, treine menos.", "lugar": "cenario.academia:entrada@25.5,18", "hora": [9.88, 9.95], "acoes": [{"acao": "animacao.s_walklightlimpl_bat", "alvo": "-", "pega": {"item": "objeto.baseballbat", "mao": "R"}, "larga": {}}, {"acao": "animacao.s_attackbat", "alvo": "-", "pega": {}, "larga": {}, "palavra": "braço"}, {"acao": "animacao.s_attackbat_2", "alvo": "-", "pega": {}, "larga": {}, "palavra": "luta"}, {"acao": "animacao.s_shove_bat", "alvo": "-", "pega": {}, "larga": {}, "palavra": "Vai"}, {"acao": "animacao.s_walkbwdaimbatslow", "alvo": "-", "pega": {}, "larga": {}, "palavra": "menos"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S", "zumbi.traje_streetsports_m", "zumbi.traje_fitnessinstructor_f"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "devagar", "numeros": [], "nivel": "B"}, {"palavra": "luta", "numeros": [], "nivel": "B"}, {"palavra": "menos", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 13), colchonete no canto de treino do salão"}, {"id": "movel.recreational_sports_01_41", "onde": "(17.6, 12.4), banco de musculação"}, {"id": "objeto.barbell", "onde": "(18.6, 15.2), no chão"}, {"id": "objeto.dumbbell", "onde": "(18.8, 13.2) e (21.6, 13.8), no chão"}, {"id": "objeto.baseballbat", "onde": "(21.7, 15.2), no chão, perto da saída"}, {"id": "cenario.porta_casa_e", "onde": "(25, 18), porta dupla da entrada", "estado": "aberta"}, {"id": "cenario.porta_casa_d", "onde": "(26, 18), porta dupla da entrada", "estado": "aberta"}, {"id": "zumbi.traje_streetsports_m", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_fitnessinstructor_f", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_boxingred_m", "onde": "no estacionamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_bathit_wav", "causa": "taco no zumbi"}, {"id": "som.combate_bathit_wav", "causa": "taco no zumbi"}], "derivados": [], "entra_de": "T8.fim", "transicao": {"tipo": "mistura", "motivo": "o portão cede e ele pega o taco"}, "fato": {"ids": ["exe-textos-distensao"], "conta": "texto do menu Exercícios"}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "perna", "onde": "animacao", "ve": "ele manca e recua devagar"}, {"palavra": "devagar", "onde": "modal", "ve": "pernas: mais lento"}, {"palavra": "luta", "onde": "modal", "ve": "braços: luta pior; o golpe não derruba"}, {"palavra": "menos", "onde": "modal", "ve": "hoje: treine menos"}]}, "termos": []}
```

### T10 · fecho
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: faça flexão para Força, agachamento para fôlego. Qual você faz? Manda pra quem só faz flexão. | resumo, pergunta e envio |
| lugar | `cenario.academia`, porta da entrada e estacionamento, x 25,5 z 18 a 21 | salão de pesos com a porta fechada: treino seguro, rua lá fora |
| luz | 10 h 00 a 10 h 06; interior; manhã clara e fria pelo corte do prédio | a hora só avança; sol, cor e sombra andam juntos |
| roupa | roupa de treino do jogo: regata, short esportivo, tênis e munhequeira; suor, sujeira e sangue do jogo; sem mochila | combina com a academia (P20); mesma do começo ao fim |
| mão | `objeto.baseballbat` na direita; a esquerda acena | guarda o taco no fim |
| animação | `animacao.s_walkbwdaimbat`; `animacao.s_idle` em "agachamento"; `animacao.s_emotewavebye` em "Manda" | um gesto do jogo por segundo, sem pose parada |
| linha do tempo | 0–1 s: entra de costas pela porta. 1–3 s: a porta fecha; os zumbis batem do lado de fora. 3 s ao fim: em "Manda", acena; a câmera sobe. | o que acontece em cada segundo |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `movel.recreational_sports_01_35`* ((20, 13), colchonete no canto de treino do salão); `movel.recreational_sports_01_41`* ((17.6, 12.4), banco de musculação); `objeto.barbell` ((18.6, 15.2), no chão); `objeto.dumbbell` ((18.8, 13.2) e (21.6, 13.8), no chão); `objeto.baseballbat` ((21.7, 15.2), no chão, perto da saída); `cenario.porta_casa_e`* ((25, 18), porta dupla da entrada); `cenario.porta_casa_d`* ((26, 18), porta dupla da entrada); `zumbi.traje_streetsports_m` (do lado de fora, na porta); `zumbi.traje_fitnessinstructor_f` (do lado de fora, na porta); `zumbi.traje_boxingred_m` (no estacionamento) | academia, portão e zumbis variados |
| chão | concreto escuro | é o piso do mapa nesse ponto |
| câmera | segue a volta para dentro, a porta fecha e a câmera sobe | fecho aberto |
| transição | mistura: a mesma luta continua | mesmo lugar |
| duração | 6,5 s | 17 palavras ÷ 2,6 |
| som | `som.combate_bathit_wav`* (taco no zumbi); `som.portas_e_janelas_thump1_wav`* (a porta fecha) | som só com causa no quadro |
| modal | B · `Q.bloco` "TREINE CERTO", `lista`: FLEXÕES: FORÇA; AGACHAMENTOS: APTIDÃO FÍSICA | a lista para salvar |
| fato | exe-xp-repeticao | resumo das T2 e T3 |

```tomada
{"fala": "Resumindo: faça flexão para Força, agachamento para fôlego. Qual você faz? Manda pra quem só faz flexão.", "lugar": "cenario.academia:entrada@25.5,18", "hora": [10.0, 10.1], "acoes": [{"acao": "animacao.s_walkbwdaimbat", "alvo": "-", "pega": {}, "larga": {}}, {"acao": "animacao.s_idle", "alvo": "-", "pega": {}, "larga": {}, "palavra": "agachamento"}, {"acao": "animacao.s_emotewavebye", "alvo": "-", "pega": {}, "larga": {}, "palavra": "Manda"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "zumbi.traje_varsity_m"], "bicho_acao": null, "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [{"palavra": "flexão", "numeros": [], "nivel": "B"}, {"palavra": "agachamento", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.recreational_sports_01_35", "onde": "(20, 13), colchonete no canto de treino do salão"}, {"id": "movel.recreational_sports_01_41", "onde": "(17.6, 12.4), banco de musculação"}, {"id": "objeto.barbell", "onde": "(18.6, 15.2), no chão"}, {"id": "objeto.dumbbell", "onde": "(18.8, 13.2) e (21.6, 13.8), no chão"}, {"id": "objeto.baseballbat", "onde": "(21.7, 15.2), no chão, perto da saída"}, {"id": "cenario.porta_casa_e", "onde": "(25, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "cenario.porta_casa_d", "onde": "(26, 18), porta dupla da entrada", "estado": "fechada"}, {"id": "zumbi.traje_streetsports_m", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_fitnessinstructor_f", "onde": "do lado de fora, na porta"}, {"id": "zumbi.traje_boxingred_m", "onde": "no estacionamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_bathit_wav", "causa": "taco no zumbi"}, {"id": "som.portas_e_janelas_thump1_wav", "causa": "a porta fecha"}], "derivados": [], "entra_de": "T9.fim", "transicao": {"tipo": "mistura", "motivo": "a mesma luta continua"}, "fato": {"ids": ["exe-xp-repeticao"], "conta": "resumo das T2 e T3"}, "exemplo": {"tipo": "recap", "partes": [{"palavra": "flexão", "onde": "modal", "ve": "flexões: Força"}, {"palavra": "agachamento", "onde": "modal", "ve": "agachamentos: Aptidão Física"}]}, "termos": []}
```

## Voz (ElevenLabs)
Um parágrafo por degrau; pausa de até 1,2 s entre degraus e 0,8 s dentro deles. 192 palavras.

[curioso] Você fez flexão atrás de flexão para ganhar fôlego. Não ganhou nada. Por quê?

[calmo] Porque são duas habilidades. Força aumenta seu golpe e o peso que carrega. Aptidão Física cuida do fôlego: você cansa mais devagar. É que a flexão só treina Força. Cada uma vale seis de XP de base, a experiência que sobe o nível. Então, para ganhar fôlego, faça agachamento. Cada um dá quatro de XP de Aptidão Física. Abra a aba Saúde e clique em Exercitar-se. Ali, escolha o exercício.

[sério] E se você achar um Haltere, um peso de mão? No Desenvolvimento com Halteres, cada repetição vale sete vírgula dois. É XP de Força, mas cansa mais. Gastando o mesmo fôlego, a flexão rende mais Força que o Haltere. Mas o treino dá Distensão Muscular: uma dor que só começa doze horas de jogo depois. No dia seguinte, o agachamento dói nas pernas. A flexão dói nos braços e no peito. Com a perna doendo, você anda mais devagar. Com o braço doendo, luta pior. Vai sair amanhã? Hoje, treine menos.

[animado] Resumindo: faça flexão para Força, agachamento para fôlego. Qual você faz? Manda pra quem só faz flexão.

## Elenco do catálogo
Conferido em 22/12 na lista de aprovados da Central. `*` = ainda não aprovado.

| tipo | id | aprovado? | função |
|---|---|---|---|
| cenário | `cenario.academia` | sim | lugar do vídeo |
| personagem | `personagem.sobrevivente`* | não | protagonista |
| móvel | `movel.recreational_sports_01_35`*, `movel.recreational_sports_01_41`*, `movel.recreational_sports_01_39`*, `movel.recreational_sports_01_74`* | não | colchonete, banco de musculação, esteira, espelho (já estão no mapa aprovado) |
| objeto | `objeto.dumbbell`, `objeto.barbell`, `objeto.soccerball`, `objeto.bathtowel_hand` | sim | Haltere, barra no chão, bola, toalha |
| objeto | `objeto.baseballbat` | sim | Taco de Beisebol (T1, T9 e T10) |
| móvel | `movel.fixtures_doors_fences_01_128`* | não | portão de cerca no vão da entrada |
| zumbi | `zumbi.traje_streetsports_m`, `zumbi.traje_fitnessinstructor_f`, `zumbi.traje_varsity_m`, `zumbi.traje_officeworker_m`, `zumbi.traje_generic02_f`, `zumbi.03`, `zumbi.07`, `zumbi.traje_boxingred_m` | sim | portão, corpos do lado de fora e luta na T9 e T10 (mais `zumbi.traje_farmer_m`, `zumbi.traje_police_m`, `zumbi.traje_nurse_f`) |
| animação | `animacao.s_attackbat`, `animacao.s_attackbat_2`, `animacao.s_shove_bat`, `animacao.s_attackfloorstamp_bat`, `animacao.s_walkbwdaimbat`, `animacao.s_walkbwdaimbatslow`, `animacao.s_walklightlimpl_bat`, `animacao.s_run`, `animacao.s_walk` | sim | luta recuando e deslocamento |
| animação | `animacao.z_doorbang`, `animacao.z_doorclaw`, `animacao.z_walk2`, `animacao.z_walk3`, `animacao.z_walk4`, `animacao.z_staggerback`, `animacao.z_hit`, `animacao.z_shovefall`, `animacao.z_death`, `animacao.z_death_2`, `animacao.z_hitdeath_headright` | sim | zumbis |
| animação | `animacao.s_pushup_in`, `animacao.s_pushup_loop`, `animacao.s_pushup_loop02`, `animacao.s_pushup_out` | sim | Flexões |
| animação | `animacao.s_squatloop` | sim | Agachamentos |
| animação | `animacao.s_idle_dumbbellpress_rhand` | sim | Desenvolvimento com Halteres |
| animação | `animacao.s_emotewipebrow`, `animacao.s_walklightlimpl`, `animacao.s_painleg`, `animacao.s_painarm`, `animacao.s_emoteno`, `animacao.s_emoteyes`, `animacao.s_emotewavebye` | sim | alongar, enxugar, mancar, dor, gestos |
| bicho | nenhum: os zumbis são o fundo vivo | - | - |
| efeito | nenhum: só o dia | - | - |
| som | `som.personagem_jl_maleplayer_exercisegrunts_01_ogg`* | não | esforço do personagem |

## Identidade
| item | escolha |
|---|---|
| paleta | ciano `#5AD1E6`, concreto escuro, azul do ringue ao fundo |
| luz | manhã clara e de cor viva pelas janelas |
| câmera | de perfil e baixa, como quem conta repetições |
| ação | um exercício do jogo por tomada, com zumbis no portão; no fim, luta recuando |
| objeto-símbolo | Haltere |
| acessório | toalha na mão no fim do treino |
| diferença do EP61 | aqui é academia, ciano, treino com zumbis presos no portão e luta só no fim; lá é estrada, lilás frio, andando e lutando |

## Modais
| T | palavra | componente e conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|
| 0 | nada | `Q.bloco` "FLEXÕES", cel: APTIDÃO FÍSICA +0, em "nada" | `Status_DifficultyBreathing` | vermelho | A |
| 1 | Força / Aptidão | `Q.bloco` "DUAS HABILIDADES", 2 cel: FORÇA: GOLPE E CARGA, em "Força"; APTIDÃO FÍSICA: FÔLEGO, em "Aptidão" | `Item_Dumbbell`, `Status_DifficultyBreathing` | ciano | B |
| 2 | seis | `Q.bloco` "FLEXÕES", `conta`: XP BASE DE FORÇA: 0 a 6, em "seis" | `Item_Dumbbell` | verde | B |
| 3 | quatro | `Q.bloco` "AGACHAMENTOS", `conta`: APTIDÃO FÍSICA, XP BASE: 0 a 4, em "quatro" | `Status_DifficultyBreathing` | verde | B |
| 4 | Saúde / Exercitar-se | `Q.bloco` "ONDE TREINAR", 2 cel com →: ABA SAÚDE, em "Saúde"; JANELA DE EXERCÍCIOS, em "Exercitar-se" | nenhum: chips | ciano | B |
| 5 | sete / cansa | `Q.bloco` "XP BASE DE FORÇA", 2 cel: HALTERE: 0 a 7,2, em "sete", "vs" FLEXÕES: 6; etiqueta CANSA MAIS, em "cansa" | `Item_Dumbbell` | verde e osso | B |
| 6 | flexão / Haltere | `Q.bloco` "FORÇA POR FÔLEGO GASTO", 2 `barra`: FLEXÕES, em "flexão", maior que HALTERE, em "Haltere", sem número | `Item_Dumbbell` | ciano e osso | A |
| 7 | Distensão / doze | `Q.bloco` "DEPOIS DO TREINO", `conta`: A DOR COMEÇA EM: 0 a 12 H, em "doze" | `Mood_Pained` | vermelho | B |
| 8 | pernas / braços | `Q.bloco` "ONDE DÓI", 2 cel: AGACHAMENTOS: PERNAS, em "pernas"; FLEXÕES: BRAÇOS E PEITO, em "braços" | `Mood_Pained` | vermelho | B |
| 9 | devagar / luta / leve | `Q.bloco` "DISTENSÃO", 3 linhas com →, `Mood_Pained`: PERNAS → MAIS LENTO, em "devagar"; BRAÇOS → LUTA PIOR, em "luta"; VAI SAIR AMANHÃ → TREINE MENOS, em "menos" | `Mood_Pained` | vermelho | B |
| 10 | flexão / agachamento | `Q.bloco` "TREINE CERTO", `lista`: FLEXÕES: FORÇA; AGACHAMENTOS: APTIDÃO FÍSICA | `Item_Dumbbell`, `Status_DifficultyBreathing` | ciano | B |

Na T6 as barras seguem a proporção 4,0 e 3,7: a diferença é pequena e tem de parecer pequena.

## Capa
- Título: FLEXÃO GANHA / DO HALTERE
- Pose: em flexão no colchonete, de perfil, rosto virado para a câmera.
- Item na mão: nenhum; um Haltere no chão, à frente.
- Ícones: `Item_Dumbbell`, `Item_Barbell`.
- Chip: MESMO FÔLEGO. Grupo EVOLUÇÃO, cor `#FFD166`, degraus de nível: o do meio dos três.

## Textos por rede
**Instagram**
Fez flexão para ganhar fôlego e não ganhou nada?
▪ Flexões: só Força
▪ Agachamentos: só Aptidão Física
▪ Onde treinar: aba Saúde, Exercitar-se
▪ Haltere: mais XP de Força, mas cansa mais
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
- O mapa da academia não tem luminária: o vídeo acrescenta um colchonete (25.5, 15) e o portão de cerca no vão da entrada (25–26, 18), sem mexer no resto.
- Criar na montagem: portão que segura zumbi e cede; luta pelo `combate.js`; aceno com a mão livre.
- Aprovar: `personagem.sobrevivente`*, os quatro móveis de academia e os dois sons.
- `acao-clipe.json` não tem os exercícios (faltam os clipes de `AnimSets/player/fitness`); as fichas usam `animacao.*`. Conferir se o kit aceita antes de montar.
- Medir em cena: portão e zumbis visíveis acima da modal (mais de 2,5 ladrilhos para o sul do colchonete), mãos no colchonete, Haltere na mão direita; na T0, o "não" só com a cabeça (camada por cima da flexão): se torcer o corpo, deixar só a flexão.
