---
ep: 35
tema: Conservas
responsavel: jose
status: validado
nicho: conservas
build: B42.22
fatos: [cons-vegetais, cons-receita, cons-aprender, cons-quantidade, cons-podre, cons-sem-fogo, cons-cozido, cons-fogo-tempo, cons-tampa, cons-abrir]
luz: fim de tarde de verão, interior da cozinha, luz das janelas (16 h → 17 h 30)
estacao: verão
acao: MixingBowl
destaque: "730 DIAS" em verde (cozido) contra "60 DIAS" em vermelho (sem cozinhar)
variacoes: nenhuma: um tema só, a conserva de vegetais
tomadas: aprovadas 22/12 (revisor, achados corrigidos)
---

# EP35 — Conservas · ROTEIRO v2 (21/12: refeito no padrão novo; v1 em versoes/ep35-v1/)

**Gancho:** "Sem cozinhar, o pote de conserva que você guardou está podre em sessenta dias."
**Virada (capa):** SEM COZINHAR: 60 DIAS
**Regra prática:** cozinhe todo pote e abra só na hora de comer.

## Decupagem

### T0 · gancho · o pote que apodrece
| campo | decisão | motivo |
|---|---|---|
| fala | Sem cozinhar, o pote de conserva que você guardou está podre em sessenta dias. | gancho |
| lugar | cenario.casaDentro:bancada | cozinha aprovada mais próxima do nicho |
| luz | 16 h a 16.1 h, verão, luz das janelas | a hora só avança |
| roupa | fixa (PZ.SOBREVIVENTE) | regra P20 |
| mão | pote na mão direita | a ação pelo item |
| animação | mostra o pote no peito e `animacao.s_emotethumbsdown` em "podre" | ação do jogo |
| animais | nenhum: cena de cozinha | sem bicho no tema |
| objetos | `jogo:jarfoodtomatoes_ground` na mão | o que a fala cita |
| chão | piso de cozinha e madeira do jogo | lugar travado |
| câmera | alto que desce | muda a cada fala |
| transição | corte: início, depois da abertura | motivo |
| duração | 5 s | estimativa |
| som | nenhum: só a voz | só com causa |
| modal | A: POTE SEM COZINHAR → PODRE EM 60 DIAS | na palavra |
| fato | cons-sem-fogo | info-validada/conservas.md |

```tomada
{"fala": "Sem cozinhar, o pote de conserva que você guardou está podre em sessenta dias.", "lugar": "cenario.casaDentro:bancada", "hora": [16, 16.1], "bicho_acao": null, "costas": false, "acoes": [{"acao": "Emote:thumbsdown", "palavra": "podre"}], "maos_inicio": {"R": "jarfoodtomatoes_ground", "L": null}, "quem": ["S"], "camera": {"tipo": "alto-desce", "excecao": "vista do alto na abertura (C5)"}, "modais": [{"palavra": "sessenta", "numeros": ["60"], "nivel": "A"}], "objetos": [{"id": "jogo:jarfoodtomatoes_ground", "onde": "mão direita"}], "entra_de": "abertura"}
```

### T1 · fácil · o repolho cru
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, o básico: o repolho cru só fica fresco por dois dias e apodrece em quatro. | fácil |
| lugar | cenario.casaDentro:mesa | cozinha aprovada mais próxima do nicho |
| luz | 16.1 h a 16.2 h, verão, luz das janelas | a hora só avança |
| roupa | fixa (PZ.SOBREVIVENTE) | regra P20 |
| mão | repolho na mão direita | a ação pelo item |
| animação | `animacao.s_idle` mostrando o repolho no peito | ação do jogo |
| animais | nenhum: cena de cozinha | sem bicho no tema |
| objetos | `jogo:cabbage_ground` na mão | o que a fala cita |
| chão | piso de cozinha e madeira do jogo | lugar travado |
| câmera | plano médio | muda a cada fala |
| transição | corte: larga o pote, muda o ponto | motivo |
| duração | 6 s | estimativa |
| som | nenhum: só a voz | só com causa |
| modal | B: REPOLHO CRU · FRESCO 2 DIAS → PODRE EM 4 | na palavra |
| fato | cons-vegetais | info-validada/conservas.md |

```tomada
{"fala": "Primeiro, o básico: o repolho cru só fica fresco por dois dias e apodrece em quatro.", "lugar": "cenario.casaDentro:mesa", "hora": [16.1, 16.2], "bicho_acao": null, "costas": false, "sem_acao": "mostra o repolho, parado menos de 3 s antes do gesto de fala", "maos_inicio": {"R": "cabbage_ground", "L": null}, "quem": ["S"], "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "dois", "numeros": ["2"], "nivel": "B"}, {"palavra": "quatro", "numeros": ["4"], "nivel": "C"}], "objetos": [{"id": "jogo:cabbage_ground", "onde": "mão direita"}], "entra_de": "corte: pegou o repolho"}
```

### T2 · fácil · o que vai no pote
| campo | decisão | motivo |
|---|---|---|
| fala | A saída é a conserva, o vegetal guardado no pote: junte tampa, vinagre, sal, água e uma faca. | fácil |
| lugar | cenario.casaDentro:bancada | cozinha aprovada mais próxima do nicho |
| luz | 16.2 h a 16.35 h, verão, luz das janelas | a hora só avança |
| roupa | fixa (PZ.SOBREVIVENTE) | regra P20 |
| mão | faca na mão direita | a ação pelo item |
| animação | `animacao.s_emoteyes` com a mão livre, ao lado dos ingredientes | ação do jogo |
| animais | nenhum: cena de cozinha | sem bicho no tema |
| objetos | faca na mão; pote, tampa, vinagre, sal, água e tomate no balcão | o que a fala cita |
| chão | piso de cozinha e madeira do jogo | lugar travado |
| câmera | perto | muda a cada fala |
| transição | corte: volta ao balcão | motivo |
| duração | 7 s | estimativa |
| som | nenhum: só a voz | só com causa |
| modal | B: POTE + TAMPA + VINAGRE + SAL + ÁGUA + FACA (a faca não é consumida) | na palavra |
| fato | cons-receita | info-validada/conservas.md |

```tomada
{"fala": "A saída é a conserva, o vegetal guardado no pote: junte tampa, vinagre, sal, água e uma faca.", "lugar": "cenario.casaDentro:bancada", "hora": [16.2, 16.35], "bicho_acao": null, "costas": false, "acoes": [{"acao": "Emote:yes", "palavra": "conserva"}], "maos_inicio": {"R": "w_kitchenknife", "L": null}, "quem": ["S"], "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "pote", "numeros": [], "nivel": "B"}, {"palavra": "tampa", "numeros": [], "nivel": "C"}, {"palavra": "vinagre", "numeros": [], "nivel": "C"}, {"palavra": "sal", "numeros": [], "nivel": "C"}, {"palavra": "água", "numeros": [], "nivel": "C"}, {"palavra": "faca", "numeros": [], "nivel": "C"}], "objetos": [{"id": "jogo:jarempty", "onde": "balcão"}, {"id": "jogo:lidjar", "onde": "balcão"}, {"id": "jogo:vinegar", "onde": "balcão"}, {"id": "jogo:salt", "onde": "balcão"}, {"id": "jogo:waterbottlefull", "onde": "balcão"}, {"id": "objeto.tomato_ground", "onde": "balcão"}, {"id": "jogo:w_kitchenknife", "onde": "mão direita"}, {"id": "objeto.cabbage_ground", "onde": "balcão"}], "entra_de": "corte: pega a faca"}
```

### T3 · médio · aprender a receita
| campo | decisão | motivo |
|---|---|---|
| fala | Agora, como fazer: aprenda a receita na revista American Homesteading ou no nível oito de Culinária. | médio |
| lugar | cenario.casaDentro:sala | cozinha aprovada mais próxima do nicho |
| luz | 16.35 h a 16.5 h, verão, luz das janelas | a hora só avança |
| roupa | fixa (PZ.SOBREVIVENTE) | regra P20 |
| mão | revista na mão esquerda | a ação pelo item |
| animação | `animacao.s_read` lendo em pé (ação Read:book) | ação do jogo |
| animais | nenhum: cena de cozinha | sem bicho no tema |
| objetos | revista na mão | o que a fala cita |
| chão | piso de cozinha e madeira do jogo | lugar travado |
| câmera | plano aberto | muda a cada fala |
| transição | corte: muda o ponto (balcão → sala) | motivo |
| duração | 7 s | estimativa |
| som | `som.jogo_b42_player_reading_book_open_01_ogg` ao abrir | só com causa |
| modal | B: AMERICAN HOMESTEADING ou NÍVEL 8 DE CULINÁRIA | na palavra |
| fato | cons-aprender | info-validada/conservas.md |

```tomada
{"fala": "Agora, como fazer: aprenda a receita na revista American Homesteading ou no nível oito de Culinária.", "lugar": "cenario.casaDentro:sala", "hora": [16.35, 16.5], "bicho_acao": null, "costas": false, "acoes": [{"acao": "Read:book"}], "maos_inicio": {"R": null, "L": "w_bookhand"}, "quem": ["S"], "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "revista", "numeros": [], "nivel": "B"}, {"palavra": "oito", "numeros": ["8"], "nivel": "C"}], "sons": [{"id": "player_reading_book_open_01", "causa": "S"}], "entra_de": "corte: muda o ponto"}
```

### T4 · médio · quem já sabe
| campo | decisão | motivo |
|---|---|---|
| fala | Chef, Fazendeiro, Cozinheiro e Jardineiro já começam sabendo a receita. | médio |
| lugar | cenario.casaDentro:sala | cozinha aprovada mais próxima do nicho |
| luz | 16.5 h a 16.55 h, verão, luz das janelas | a hora só avança |
| roupa | fixa (PZ.SOBREVIVENTE) | regra P20 |
| mão | vazia | a ação pelo item |
| animação | `animacao.s_thumbsup` joinha | ação do jogo |
| animais | nenhum: cena de cozinha | sem bicho no tema |
| objetos | nenhum: a modal mostra os ícones do jogo | o que a fala cita |
| chão | piso de cozinha e madeira do jogo | lugar travado |
| câmera | plano médio | muda a cada fala |
| transição | corte: larga a revista | motivo |
| duração | 5 s | estimativa |
| som | nenhum: só a voz | só com causa |
| modal | B: CHEF, FAZENDEIRO (profissões) · COZINHEIRO, JARDINEIRO (traços) | na palavra |
| fato | cons-aprender | info-validada/conservas.md |

```tomada
{"fala": "Chef, Fazendeiro, Cozinheiro e Jardineiro já começam sabendo a receita.", "lugar": "cenario.casaDentro:sala", "hora": [16.5, 16.55], "bicho_acao": null, "costas": false, "acoes": [{"acao": "Emote:thumbsup", "palavra": "sabendo"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "Chef", "numeros": [], "nivel": "B"}, {"palavra": "Fazendeiro", "numeros": [], "nivel": "C"}, {"palavra": "Cozinheiro", "numeros": [], "nivel": "C"}, {"palavra": "Jardineiro", "numeros": [], "nivel": "C"}], "entra_de": "corte: guardou a revista"}
```

### T5 · médio · a quantidade
| campo | decisão | motivo |
|---|---|---|
| fala | Cada pote pede uma quantidade certa, como quatro tomates ou dois repolhos, e o vegetal não pode estar podre. | médio |
| lugar | cenario.casaDentro:bancada | cozinha aprovada mais próxima do nicho |
| luz | 16.6 h a 16.8 h, verão, luz das janelas | a hora só avança |
| roupa | fixa (PZ.SOBREVIVENTE) | regra P20 |
| mão | vazia | a ação pelo item |
| animação | `animacao.s_idlemixingbowl` preparando e `animacao.s_emoteno` em "não" | ação do jogo |
| animais | nenhum: cena de cozinha | sem bicho no tema |
| objetos | pote, tomates, repolhos e repolho podre no balcão | o que a fala cita |
| chão | piso de cozinha e madeira do jogo | lugar travado |
| câmera | alto | muda a cada fala |
| transição | corte: volta ao balcão | motivo |
| duração | 7 s | estimativa |
| som | nenhum: só a voz | só com causa |
| modal | B: 4 TOMATES ou 2 REPOLHOS; PODRE NÃO ENTRA | na palavra |
| fato | cons-quantidade, cons-podre | info-validada/conservas.md |

```tomada
{"fala": "Cada pote pede uma quantidade certa, como quatro tomates ou dois repolhos, e o vegetal não pode estar podre.", "lugar": "cenario.casaDentro:bancada", "hora": [16.6, 16.8], "bicho_acao": null, "costas": false, "acoes": [{"acao": "MixingBowl"}, {"acao": "Emote:no", "palavra": "não"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "quatro", "numeros": ["4"], "nivel": "B"}, {"palavra": "dois", "numeros": ["2"], "nivel": "C"}, {"palavra": "podre", "numeros": [], "nivel": "C"}], "objetos": [{"id": "jogo:jarempty", "onde": "balcão"}, {"id": "objeto.tomato_ground", "onde": "balcão"}, {"id": "objeto.cabbage_ground", "onde": "balcão"}, {"id": "jogo:cabbage_groundrotten", "onde": "balcão"}], "entra_de": "corte: volta ao balcão"}
```

### T6 · médio · cozinhar o pote
| campo | decisão | motivo |
|---|---|---|
| fala | Depois, cozinhe o pote fechado no fogão por sessenta minutos, e ele fica fresco por setecentos e trinta dias. | médio |
| lugar | cenario.casaDentro:fogao | cozinha aprovada mais próxima do nicho |
| luz | 16.8 h a 17 h, verão, luz das janelas | a hora só avança |
| roupa | fixa (PZ.SOBREVIVENTE) | regra P20 |
| mão | pote na mão direita → larga no fogão | a ação pelo item |
| animação | `animacao.s_lootmid` põe o pote no fogão | ação do jogo |
| animais | nenhum: cena de cozinha | sem bicho no tema |
| objetos | pote fechado, fogão do jogo | o que a fala cita |
| chão | piso de cozinha e madeira do jogo | lugar travado |
| câmera | perto | muda a cada fala |
| transição | corte: pegou o pote, muda o ponto | motivo |
| duração | 7 s | estimativa |
| som | nenhum: só a voz | só com causa |
| modal | A: COZIDO 60 MIN → FRESCO 730 DIAS | na palavra |
| fato | cons-cozido, cons-fogo-tempo | info-validada/conservas.md |

```tomada
{"fala": "Depois, cozinhe o pote fechado no fogão por sessenta minutos, e ele fica fresco por setecentos e trinta dias.", "lugar": "cenario.casaDentro:fogao", "hora": [16.8, 17], "bicho_acao": null, "costas": false, "acoes": [{"acao": "Loot", "alvo": "fogao", "larga": {"item": "jarfoodtomatoes_ground", "mao": "R", "onde": "fogão"}}], "maos_inicio": {"R": "jarfoodtomatoes_ground", "L": null}, "quem": ["S"], "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "sessenta", "numeros": ["60"], "nivel": "B"}, {"palavra": "setecentos", "numeros": ["730"], "nivel": "C"}], "objetos": [{"id": "jogo:jarfoodtomatoes_ground", "onde": "fogão"}, {"id": "jogo:appliances_cooking_01_13", "onde": "cozinha"}, {"id": "objeto.tomato_ground", "onde": "balcão"}, {"id": "objeto.cabbage_ground", "onde": "balcão"}], "entra_de": "corte: anda até o fogão (1,2 m)"}
```

### T7 · extra · a tampa
| campo | decisão | motivo |
|---|---|---|
| fala | Agora, o detalhe: preparar pode desgastar a tampa, e no nível zero de Culinária desgasta sempre. | extra |
| lugar | cenario.casaDentro:mesa | cozinha aprovada mais próxima do nicho |
| luz | 17 h a 17.15 h, verão, luz das janelas | a hora só avança |
| roupa | fixa (PZ.SOBREVIVENTE) | regra P20 |
| mão | tampa na mão direita | a ação pelo item |
| animação | mostra a tampa e `animacao.s_emotestop` de alerta em "desgastar" | ação do jogo |
| animais | nenhum: cena de cozinha | sem bicho no tema |
| objetos | tampa na mão | o que a fala cita |
| chão | piso de cozinha e madeira do jogo | lugar travado |
| câmera | plano médio | muda a cada fala |
| transição | corte: muda o ponto (fogão → mesa) | motivo |
| duração | 7 s | estimativa |
| som | nenhum: só a voz | só com causa |
| modal | B: TAMPA PODE DESGASTAR · NÍVEL 0 → SEMPRE | na palavra |
| fato | cons-tampa | info-validada/conservas.md |

```tomada
{"fala": "Agora, o detalhe: preparar pode desgastar a tampa, e no nível zero de Culinária desgasta sempre.", "lugar": "cenario.casaDentro:mesa", "hora": [17, 17.15], "bicho_acao": null, "costas": false, "acoes": [{"acao": "Emote:stop", "palavra": "desgastar"}], "maos_inicio": {"R": "lidjar", "L": null}, "quem": ["S"], "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "tampa", "numeros": [], "nivel": "B"}, {"palavra": "zero", "numeros": ["0"], "nivel": "C"}], "objetos": [{"id": "jogo:lidjar", "onde": "mão direita"}], "entra_de": "corte: pegou a tampa"}
```

### T8 · extra · aberto
| campo | decisão | motivo |
|---|---|---|
| fala | E depois de aberto o prazo muda: fresco só dois dias e podre em quatro. | extra |
| lugar | cenario.casaDentro:bancada | cozinha aprovada mais próxima do nicho |
| luz | 17.15 h a 17.3 h, verão, luz das janelas | a hora só avança |
| roupa | fixa (PZ.SOBREVIVENTE) | regra P20 |
| mão | vazia | a ação pelo item |
| animação | `animacao.s_making` abrindo o pote (ação do jogo para Abrir Pote) | ação do jogo |
| animais | nenhum: cena de cozinha | sem bicho no tema |
| objetos | pote aberto, tampa ao lado e pote fechado no balcão | o que a fala cita |
| chão | piso de cozinha e madeira do jogo | lugar travado |
| câmera | perto | muda a cada fala |
| transição | corte: volta ao balcão | motivo |
| duração | 6 s | estimativa |
| som | nenhum: só a voz | só com causa |
| modal | B: ABERTO · FRESCO 2 DIAS → PODRE EM 4 | na palavra |
| fato | cons-abrir | info-validada/conservas.md |

```tomada
{"fala": "E depois de aberto o prazo muda: fresco só dois dias e podre em quatro.", "lugar": "cenario.casaDentro:bancada", "hora": [17.15, 17.3], "bicho_acao": null, "costas": false, "acoes": [{"acao": "Making"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "dois", "numeros": ["2"], "nivel": "B"}, {"palavra": "quatro", "numeros": ["4"], "nivel": "C"}], "objetos": [{"id": "jogo:jarfoodred_open", "onde": "balcão"}, {"id": "jogo:lidjar", "onde": "balcão"}, {"id": "jogo:jarfoodtomatoes_ground", "onde": "balcão"}], "entra_de": "corte: volta ao balcão"}
```

### T9 · fecho · a regra
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: cozinhe todo pote e abra só na hora de comer. | fecho |
| lugar | cenario.casaDentro:fogao | cozinha aprovada mais próxima do nicho |
| luz | 17.3 h a 17.4 h, verão, luz das janelas | a hora só avança |
| roupa | fixa (PZ.SOBREVIVENTE) | regra P20 |
| mão | vazia | a ação pelo item |
| animação | `animacao.s_emoteyes` confirma | ação do jogo |
| animais | nenhum: cena de cozinha | sem bicho no tema |
| objetos | potes fechados no balcão e no fogão | o que a fala cita |
| chão | piso de cozinha e madeira do jogo | lugar travado |
| câmera | plano médio | muda a cada fala |
| transição | corte: muda o ponto | motivo |
| duração | 5 s | estimativa |
| som | nenhum: só a voz | só com causa |
| modal | B: COZINHE → ABRA SÓ PARA COMER | na palavra |
| fato | cons-cozido, cons-abrir | info-validada/conservas.md |

```tomada
{"fala": "Resumindo: cozinhe todo pote e abra só na hora de comer.", "lugar": "cenario.casaDentro:fogao", "hora": [17.3, 17.4], "bicho_acao": null, "costas": false, "acoes": [{"acao": "Emote:yes", "palavra": "cozinhe"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "cozinhe", "numeros": [], "nivel": "B"}, {"palavra": "abra", "numeros": [], "nivel": "C"}], "objetos": [{"id": "jogo:jarfoodtomatoes_ground", "onde": "fogão"}], "entra_de": "corte: anda até o fogão (2,8 m)"}
```

### T10 · fecho · a pergunta
| campo | decisão | motivo |
|---|---|---|
| fala | Você guarda primeiro o tomate ou o repolho? Manda pra quem deixa a colheita apodrecer. | fecho |
| lugar | cenario.casaDentro:mesa | cozinha aprovada mais próxima do nicho |
| luz | 17.4 h a 17.5 h, verão, luz das janelas | a hora só avança |
| roupa | fixa (PZ.SOBREVIVENTE) | regra P20 |
| mão | vazia | a ação pelo item |
| animação | `animacao.s_emotewavehi` aceno | ação do jogo |
| animais | nenhum: cena de cozinha | sem bicho no tema |
| objetos | tomate e repolho no balcão atrás dele | o que a fala cita |
| chão | piso de cozinha e madeira do jogo | lugar travado |
| câmera | alto que sobe (vista do alto, R11: o último plano abre a cozinha inteira) | muda a cada fala |
| transição | corte: muda o ponto | motivo |
| duração | 6 s | estimativa |
| som | nenhum: só a voz | só com causa |
| modal | sem modal: pergunta ao público | na palavra |
| fato | nenhum: chamada final | info-validada/conservas.md |

```tomada
{"fala": "Você guarda primeiro o tomate ou o repolho? Manda pra quem deixa a colheita apodrecer.", "lugar": "cenario.casaDentro:mesa", "hora": [17.4, 17.5], "bicho_acao": null, "costas": false, "acoes": [{"acao": "Emote:wavehi", "palavra": "Manda"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "camera": {"tipo": "sobe", "excecao": "o último plano sobe (G6)"}, "modais": [], "objetos": [{"id": "objeto.tomato_ground", "onde": "balcão"}, {"id": "objeto.cabbage_ground", "onde": "balcão"}], "entra_de": "corte: anda até a mesa (3 m)"}
```

## Voz (ElevenLabs)
Só com SIM do Bruno ou do Jose (CLAUDE.md). A prévia usa a voz provisória.

Sem cozinhar, o pote de conserva que você guardou está podre em sessenta dias.

Primeiro, o básico: o repolho cru só fica fresco por dois dias e apodrece em quatro. A saída é a conserva, o vegetal guardado no pote: junte tampa, vinagre, sal, água e uma faca.

Agora, como fazer: aprenda a receita na revista American Homesteading ou no nível oito de Culinária. Chef, Fazendeiro, Cozinheiro e Jardineiro já começam sabendo a receita. Cada pote pede uma quantidade certa, como quatro tomates ou dois repolhos, e o vegetal não pode estar podre. Depois, cozinhe o pote fechado no fogão por sessenta minutos, e ele fica fresco por setecentos e trinta dias.

Agora, o detalhe: preparar pode desgastar a tampa, e no nível zero de Culinária desgasta sempre. E depois de aberto o prazo muda: fresco só dois dias e podre em quatro.

Resumindo: cozinhe todo pote e abra só na hora de comer. Você guarda primeiro o tomate ou o repolho? Manda pra quem deixa a colheita apodrecer.

## Ideias para outros vídeos
- Geladeira e congelador para a conserva (EP46 já trata do pote aberto).

## Pendências
- Capa v5 só no final.
