---
ep: 65
tema: Pratos que você monta (sopa, ensopado, salada)
responsavel: bruno
status: validado
nicho: Interior da casa
build: B42.22
fatos: [prato-variedade, prato-repetido, prato-limite-nivel, prato-tempero, prato-maximos, cozinha-panela, ted-tri-limiar]
luz: fim de tarde a anoitecer de inverno na cozinha (16 h 36 → 18 h 21), interior; Lampião aceso na mesa e boca do fogão
estacao: inverno
acao: cozinhar no fogão (`Fill_container_tap:pot` → `Making_Surface` na panela → `Eat:2handbowl`)
destaque: nível A em T0 (6 milhos → Triste, vermelho) e T7 (Culinária 0: o 5º piora, vermelho-tomate)
variacoes: objeto.cookingpotground, objeto.canopencorn, objeto.salt, objeto.lantern_hurricane
tomadas: falas reescritas 22/12 (a revisar)
---

# EP65 — O ensopado que deixa triste · ROTEIRO v1

**Gancho:** "Seis latas de milho no ensopado. Você comeu tudo e ficou mais triste. Por quê?"
**Virada (capa):** PARE NO / 3º INGREDIENTE
**Regra prática:** no começo, varie os ingredientes, pare no terceiro e ponha sal.
**Duração estimada:** 166 palavras ÷ 2,6 = 64 s de voz, mais cerca de 9 s de pausas = 73 s.

## Por que este ângulo
- **Já dito:** EP14 (onde cozinhar, carne crua, seis ingredientes, queimada, podre com Culinária 7), EP25 (ensopado tira tristeza; "Cozinhe para remover a penalidade"), EP26 (cozida é mais nutritiva, peso; o ganho do cozido fica fora deste vídeo). O limite de seis volta só como base de iniciante (T2). Podre, queimado e carne crua ficam fora da voz.
- **Novo, do código:** o humor do prato não é fixo. Cada ingrediente diferente tira 5 de tristeza; repetido soma; e com Culinária zero o quarto ingrediente já não alegra. Contraria o que o jogador acha ("quanto mais, melhor").
- **Cuidado com o EP25:** ele diz que ensopado tira tristeza. Vale para o ensopado bem montado; o valor −20 do arquivo é zerado quando você monta o prato. A ressalva já está em `tri-comida-bons`.
- **EP66** cuida de comida estragando: aqui nada disso é dito.

## Curva de retenção
Segundos estimados, com a abertura "Noite na mata" em 0–2 s.

| s | o que prende |
|---|---|
| 2 | **gancho**: comeu tudo e ficou mais triste. Por quê? |
| 8 | o que é: um prato que você monta |
| 14 | como começa: panela com água, até seis |
| 20 | diferente tira tristeza |
| 26 | o problema: repetir soma tristeza |
| 33 | **paga o gancho**: seis milhos = +25 |
| 42 | **VIRADA**: no nível zero, variar tem limite |
| 52 | o que fazer: três diferentes |
| 57 | depois, sal |
| 65 | regra que cabe na cabeça |
| 71 | pergunta + envio |

## Identidade
| item | EP65 |
|---|---|
| paleta | parede verde-clara, luz quente do lampião, laranja apagado de fora; destaque vermelho-tomate `#E5482F` |
| luz | fim de tarde de inverno que vira anoitecer; Lampião na mesa |
| câmera | panela vista de cima e médio na mesa; começa e termina na mesma mesa |
| ação-assinatura | cozinhar no fogão, um ingrediente por vez |
| objeto-símbolo | a Lata de Milho (Aberta): seis na T0, uma na T10 |
| acessório | nenhum; roupa fixa |
| difere do vizinho | EP64 é floresta de manhã com neblina; EP66 é cozinha ao meio-dia de verão, claro e em outra casa (`casaSuburbio`), com a geladeira. EP46 usou esta cozinha de dia |

## Elenco do catálogo
Conferido em 22/12 com `catalogo_aviso.py --aprovados` e no mapa `casaDentro.cena.json`.

| tipo | id | aprovado? | função |
|---|---|---|---|
| personagem | `personagem.sobrevivente` | sim | protagonista |
| cenário | `cenario.casaDentro`* | não | cozinha do nicho Interior da casa |
| móvel | `movel.appliances_cooking_01_5`* | não | Fogão Cinza (20, 3), já com panela em cima |
| móvel | `movel.fixtures_counters_01_45`, `movel.fixtures_counters_01_26` | sim | bancada (16–19, 3) |
| móvel | `movel.fixtures_sinks_01_22`* | não | Pia Bege (18, 3) |
| móvel | `movel.furniture_tables_high_01_8` | sim | mesa da cozinha (18, 6) |
| objeto | `objeto.canopencorn`, `objeto.canopenpeas`, `objeto.canopentomatoes` | sim | latas abertas |
| objeto | `objeto.cabbage_ground`, `objeto.knife` | sim | já na bancada do mapa |
| objeto | `objeto.salt` | sim | tempero |
| objeto | `objeto.cookingpotground`, `objeto.cookingpot` | sim | panela no fogão e na mão |
| objeto | `objeto.bowlground`, `objeto.bowlsoup_ground`, `objeto.spoon` | sim | tigelas, colher |
| objeto | `objeto.lantern_hurricane` | sim | Lampião aceso na mesa; pôr na cena da cozinha (no mapa está na sala) |
| animação | `animacao.s_eatbowl`, `animacao.s_fillpot`, `animacao.s_idleslicingfood_surface`, `animacao.s_idlemaking_surface`, `animacao.s_lootmid` | sim | comer, encher, cortar, juntar e temperar, pegar e pousar |
| animação | `animacao.s_emotethumbsdown`, `s_emoteno`, `s_emotestop`, `s_thumbsup`, `s_emotewavehi` | sim | reações |
| animação | `animacao.s_signal_1h_ok` | sim | ok da T3 |
| bicho | nenhum | — | cozinha fechada |
| efeito | `efeito.luz_lampiao` | sim | luz do Lampião |
| efeito | `jogo:vapor` | falta | vapor leve da panela (só se existir no jogo; senão sem vapor) |
| som | `som.itens_e_comida_pz_eating_wav`*, `som.itens_e_comida_pz_foodslicing_wav`*, `som.itens_e_comida_pz_getwater_wav`* | não | comer, cortar, água |
| som | `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`, `som.jogo_b42_player_cooking_boiling_ogg` | faltam | juntar ingrediente, panela fervendo |

## Modais
Nível A só em T0 e T7.

| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| 0 | Seis | Q.bloco | ENSOPADO DE MILHO: 6 → TRISTE | Item_CannedCornOpen, Mood_Sad | vermelho | A |
| 1 | ensopado | Q.bloco | VOCÊ MONTA: Ensopado · Sopa · Salada | Item_PotFull, Item_TZ_CraftSalat | tomate | B |
| 2 | seis | Q.bloco (contador) | PANELA DE ENSOPADO: ingredientes 0 → 6 | Item_Pot | osso | B |
| 3 | cinco | Q.bloco | INGREDIENTE DIFERENTE: tristeza −5 | Item_CannedPeasOpen, Mood_Sad | verde | B |
| 4 | segundo · terceiro | Q.bloco | MILHO DE NOVO: 1º −5 · 2º 0 · 3º +5 | Item_CannedCornOpen | verde → vermelho | B |
| 5 | vinte e cinco · Triste (ficha) | Q.bloco (contador) + Q.ficha | 6 MILHOS: 0 → +25 · TRISTE ACIMA DE 20 | Item_CannedCornOpen, Mood_Sad | vermelho | B |
| 6 | quarto · quinto | Q.bloco | CULINÁRIA 0: 3 BOM · 4 NADA · 5 PIORA | Item_PotFull | tomate | A |
| 7 | três | Q.bloco | TRÊS DIFERENTES: tristeza −15 | Item_PotFull, Mood_Sad | verde | B |
| 8 | Sal · tristeza · tédio | Q.bloco | TEMPERO FORA DO LIMITE: tristeza −2 · tédio −2 | Item_Salt, Mood_Sad, Mood_Bored | verde | B |
| 9 | varie · terceiro · salgue | Q.bloco (lista) | VARIE · PARE NO 3º · PONHA SAL | Item_BowlFull, Item_Salt | verde | B |
| 10 | — | sem modal: pergunta | — | — | — | — |

## Decupagem
### T0 · gancho · seis milhos e mais triste
| campo | decisão | motivo |
|---|---|---|
| fala | Seis latas de milho no ensopado. Você comeu tudo e ficou mais triste. Por quê? | contradição com número no 1º segundo e a pergunta que o vídeo responde |
| lugar | `cenario.casaDentro:mesa` · mesa da cozinha (18, 6) | prato e latas no mesmo quadro |
| luz | 16 h 36 → 16 h 39; fim de tarde de inverno, laranja apagado de fora; Lampião aceso na mesa a menos de 3 m, luz quente | fim de tarde da pauta; lampião pode acender (inverno) |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | Colher (direita) e Tigela de Ensopado (esquerda) | come de tigela, como no jogo |
| animação | `Eat:2handbowl` → `Emote:thumbsdown` em "triste" | come, faz careta (rosto, além do jogo) e reprova |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.furniture_tables_high_01_8` (cozinha@18,6); `objeto.canopencorn` (mesa@18.1,6.2); `objeto.lantern_hurricane` (mesa@18.7,5.8); `objeto.bowlsoup_ground` (mesa@18.3,5.9) | as seis latas contam a história |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | abre do alto na cozinha e desce até ele na mesa | lugar antes do assunto |
| transição | corte: da abertura para a cozinha | corte com motivo (G4) |
| duração | 6,6 s | palavras ÷ 2,6 + pausa |
| som | `som.itens_e_comida_pz_eating_wav`* (ele come a colherada) | som só com causa (S1) |
| modal | A · Q.bloco "ENSOPADO DE MILHO": Lata de Milho (Aberta) 6 → Mood_Sad TRISTE (vermelho), 2º elemento em "triste" | causa e efeito na tela |
| fato | `prato-repetido`, `ted-tri-limiar` | 6 iguais: +25 de tristeza (teto) |

```tomada
{"fala": "Seis latas de milho no ensopado. Você comeu tudo e ficou mais triste. Por quê?", "lugar": "cenario.casaDentro:mesa", "hora": [16.6, 16.65], "acoes": [{"acao": "Eat:2handbowl", "de": 0, "alvo": "tigela na mão esquerda"}, {"acao": "Emote:thumbsdown", "palavra": "triste", "alvo": "camera", "larga": {"item": "Base.StewBowl", "mao": "L", "onde": "mesa@18.3,5.9"}}], "maos_inicio": {"R": "Base.Spoon", "L": "Base.StewBowl"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"}, "modais": [{"palavra": "Seis", "numeros": ["6"], "nivel": "A"}], "objetos": [{"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@18,6"}, {"id": "objeto.canopencorn", "onde": "mesa@18.1,6.2", "estado": "6 latas abertas e vazias"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}, {"id": "objeto.bowlsoup_ground", "onde": "mesa@18.3,5.9", "estado": "entra ao pousar"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": false, "apagada": "fogão desligado: nada no fogo ainda"}], "sons": [{"id": "som.itens_e_comida_pz_eating_wav", "causa": "ele come a colherada"}], "derivados": [], "fato": {"ids": ["prato-repetido", "ted-tri-limiar"], "conta": "6 iguais: +25 de tristeza (teto)"}, "transicao": {"tipo": "corte", "motivo": "da abertura para a cozinha"}, "entra_de": "abertura", "exemplo": {"tipo": "causa", "partes": [{"palavra": "Seis", "onde": "cena", "ve": "as seis latas vazias na mesa", "id": "objeto.canopencorn"}, {"palavra": "comeu", "onde": "animacao", "ve": "ele come da tigela"}, {"palavra": "triste", "onde": "modal", "ve": "o ícone de Triste"}]}}
```

### T1 · fácil · prato que você monta
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, o básico: o ensopado você monta, escolhendo cada ingrediente. | diz o que é o prato montado antes de qualquer regra |
| lugar | `cenario.casaDentro:bancada` · bancada (17, 3), repolho e faca no tampo | onde se prepara |
| luz | 16 h 42 → 16 h 45; fim de tarde de inverno, laranja apagado de fora; Lampião aceso na mesa a menos de 3 m, luz quente | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | pega a Faca de Cozinha (direita), corta e devolve | faca que já está no mapa |
| animação | `Loot` em "ensopado" → `TA:SliceFood_Surface` em "monta" | cortar na bancada é ação do jogo |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.fixtures_counters_01_26` (parede@17,3); `objeto.cabbage_ground` (bancada@17.3,3); `objeto.knife` (bancada@17,3.1); `objeto.lantern_hurricane` (mesa@18.7,5.8) | repolho e faca do mapa |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | fechado de perfil nas mãos e no repolho | ação de perfil |
| transição | corte: muda de lugar: bancada | corte com motivo (G4) |
| duração | 5,4 s | palavras ÷ 2,6 + pausa |
| som | `som.itens_e_comida_pz_foodslicing_wav`* (cada corte da faca) | som só com causa (S1) |
| modal | B · Q.bloco "VOCÊ MONTA": Ensopado · Sopa · Salada, um por palavra (entra em "ensopado") | ícones do jogo |
| fato | `prato-maximos` | lista dos pratos em evolvedrecipes.txt |

```tomada
{"fala": "Primeiro, o básico: o ensopado você monta, escolhendo cada ingrediente.", "lugar": "cenario.casaDentro:bancada", "hora": [16.7, 16.75], "acoes": [{"acao": "Loot", "palavra": "ensopado", "alvo": "faca@17,3.1", "pega": {"item": "Base.KitchenKnife", "mao": "R"}}, {"acao": "TA:SliceFood_Surface", "palavra": "monta", "alvo": "repolho@17.3,3", "larga": {"item": "Base.KitchenKnife", "mao": "R", "onde": "bancada@17,3.1"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "ensopado", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.fixtures_counters_01_26", "onde": "parede@17,3"}, {"id": "objeto.cabbage_ground", "onde": "bancada@17.3,3"}, {"id": "objeto.knife", "onde": "bancada@17,3.1"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": false, "apagada": "fogão desligado: nada no fogo ainda"}], "sons": [{"id": "som.itens_e_comida_pz_foodslicing_wav", "causa": "cada corte da faca"}], "derivados": [], "fato": {"ids": ["prato-maximos"], "conta": "lista dos pratos em evolvedrecipes.txt"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar: bancada"}, "entra_de": "corte (deixou a colher na mesa)", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "ensopado", "onde": "modal", "ve": "os três pratos, um por palavra"}, {"palavra": "monta", "onde": "animacao", "ve": "ele corta na bancada"}, {"palavra": "ingrediente", "onde": "cena", "ve": "o repolho cortado", "id": "objeto.cabbage_ground"}]}}
```

### T2 · fácil · água e seis ingredientes
| campo | decisão | motivo |
|---|---|---|
| fala | Encha uma panela com água. No ensopado, cabem até seis ingredientes. | primeiro passo do prato do gancho e quanto cabe nele |
| lugar | `cenario.casaDentro:pia` · pia (18, 3) | a água da panela |
| luz | 16 h 48 → 16 h 51; fim de tarde de inverno, laranja apagado de fora; Lampião aceso na mesa a menos de 3 m, luz quente | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | Panela (direita) | vai encher |
| animação | `Fill_container_tap:pot` | encher a panela é o começo real do ensopado |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.fixtures_sinks_01_22`* (parede@18,3); `objeto.cookingpot` (mão direita); `objeto.lantern_hurricane` (mesa@18.7,5.8) | panela na torneira |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | do alto, de 3/4: pia, torneira e panela no quadro | torneira e panela visíveis |
| transição | corte: muda de lugar: pia | corte com motivo (G4) |
| duração | 5,0 s | palavras ÷ 2,6 + pausa |
| som | `som.itens_e_comida_pz_getwater_wav`* (a água cai na panela) | som só com causa (S1) |
| modal | B · Q.bloco "PANELA DE ENSOPADO": ingredientes de 0 a 6 (contador) em "seis" | o número anda até o limite |
| fato | `cozinha-panela` | Stew: MinimumWater, MaxItems 6 |

```tomada
{"fala": "Encha uma panela com água. No ensopado, cabem até seis ingredientes.", "lugar": "cenario.casaDentro:pia", "hora": [16.8, 16.85], "acoes": [{"acao": "Fill_container_tap:pot", "de": 0, "alvo": "torneira@18,3"}], "maos_inicio": {"R": "Base.Pot", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "seis", "numeros": ["6"], "nivel": "B"}], "objetos": [{"id": "movel.fixtures_sinks_01_22", "onde": "parede@18,3"}, {"id": "objeto.cookingpot", "onde": "mão direita"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": false, "apagada": "fogão desligado: nada no fogo ainda"}], "sons": [{"id": "som.itens_e_comida_pz_getwater_wav", "causa": "a água cai na panela"}], "derivados": [], "fato": {"ids": ["cozinha-panela"], "conta": "Stew: MinimumWater, MaxItems 6"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar: pia"}, "entra_de": "corte (pegou a panela limpa)", "exemplo": {"tipo": "numero", "partes": [{"palavra": "panela", "onde": "cena", "ve": "a panela na mão direita", "id": "objeto.cookingpot"}, {"palavra": "água", "onde": "animacao", "ve": "a panela enche na torneira"}, {"palavra": "seis", "onde": "modal", "ve": "ingredientes: contador de 0 a 6"}]}}
```

### T3 · médio · diferente tira tristeza
| campo | decisão | motivo |
|---|---|---|
| fala | E o humor? No começo, cada ingrediente diferente tira cinco de tristeza. | responde o que muda no humor |
| lugar | `cenario.casaDentro:fogao` · fogão (20, 3) e balcão ao lado (19, 3) | panela no fogo |
| luz | 17 h 00 → 17 h 03; fim de tarde de inverno, laranja apagado de fora; Lampião aceso na mesa a menos de 3 m, luz quente; boca do fogão acesa | ele acendeu a boca no corte |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | Lata de Ervilhas (Aberta) (direita): vira na panela e pousa a lata vazia no balcão | 1 ingrediente por vez |
| animação | `Making_Surface` em "ingrediente" → `Loot` em "cinco" | trabalho de mão sobre a panela (o jogo não tem clipe de juntar ingrediente) e depois pousa a lata |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.appliances_cooking_01_5`* (parede@20,3); `objeto.cookingpotground` (fogao@20,3); `movel.fixtures_counters_01_45` (parede@19,3); `objeto.canopenpeas` (balcao@19.3,3.1); `objeto.canopencorn` (2 latas: balcao@19.1,3.1 e balcao@19.1,3.3); `objeto.cabbage_ground` (balcao@18.9,3.1); `objeto.lantern_hurricane` (mesa@18.7,5.8) | três diferentes e um milho repetido à espera |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | fechado na panela, de cima para baixo leve | mostra o ingrediente entrando |
| transição | corte: muda de lugar: fogão, com a panela já no fogo | corte com motivo (G4) |
| duração | 5,4 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`* (o ingrediente cai na panela); `som.jogo_b42_player_cooking_boiling_ogg`* (a água ferve na boca acesa) | som só com causa (S1) |
| modal | B · Q.bloco "INGREDIENTE DIFERENTE": Lata de Ervilhas (Aberta) · Mood_Sad "−5" (verde) | ganho em verde |
| fato | `prato-variedade` | −5 por ingrediente novo |

```tomada
{"fala": "E o humor? No começo, cada ingrediente diferente tira cinco de tristeza.", "lugar": "cenario.casaDentro:fogao", "hora": [17.0, 17.05], "acoes": [{"acao": "Making_Surface", "palavra": "ingrediente", "alvo": "panela@20,3"}, {"acao": "Loot", "palavra": "cinco", "alvo": "balcao@19.3,3.1", "larga": {"item": "Base.CannedPeasOpen", "mao": "R", "onde": "balcao@19.3,3.1"}}], "maos_inicio": {"R": "Base.CannedPeasOpen", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "cinco", "numeros": ["5"], "nivel": "B"}], "objetos": [{"id": "movel.appliances_cooking_01_5", "onde": "parede@20,3"}, {"id": "objeto.cookingpotground", "onde": "fogao@20,3"}, {"id": "movel.fixtures_counters_01_45", "onde": "parede@19,3"}, {"id": "objeto.canopenpeas", "onde": "balcao@19.3,3.1", "estado": "entra vazia, ao pousar"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.1", "estado": "cheia"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.3", "estado": "cheia, a repetida"}, {"id": "objeto.cabbage_ground", "onde": "balcao@18.9,3.1", "estado": "cortado na T1"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": true, "acende": "humor"}], "sons": [{"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "o ingrediente cai na panela"}, {"id": "som.jogo_b42_player_cooking_boiling_ogg", "causa": "a água ferve na boca acesa"}], "derivados": [], "fato": {"ids": ["prato-variedade"], "conta": "−5 por ingrediente novo"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar: fogão"}, "entra_de": "corte (pôs a panela no fogo, acendeu a boca e pegou a lata de ervilhas aberta)", "exemplo": {"tipo": "causa", "partes": [{"palavra": "ingrediente", "onde": "animacao", "ve": "ele vira as ervilhas na panela"}, {"palavra": "cinco", "onde": "modal", "ve": "tristeza −5"}]}}
```

### T4 · médio · repetido piora
| campo | decisão | motivo |
|---|---|---|
| fala | Só que repetir estraga. O segundo milho não muda nada. Do terceiro em diante, soma tristeza. | o problema em dois passos: o 2º e o 3º igual |
| lugar | `cenario.casaDentro:fogao` · mesmo fogão, balcão (19, 3) | continua a panela |
| luz | 17 h 03 → 17 h 06; fim de tarde de inverno, laranja apagado de fora; Lampião aceso na mesa a menos de 3 m, luz quente; boca acesa | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | pega a segunda Lata de Milho (Aberta), cheia (direita), e devolve sem virar | o primeiro milho já está na panela; quase repete e desiste |
| animação | `Loot` em "repetir" → `Emote:no` em "não" | pega de novo e nega (P14) |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.appliances_cooking_01_5`* (parede@20,3); `objeto.cookingpotground` (fogao@20,3); `movel.fixtures_counters_01_45` (parede@19,3); `objeto.canopencorn` (vazia em balcao@19.1,3.1; cheia em balcao@19.1,3.3); `objeto.canopenpeas` (vazia, balcao@19.3,3.1); `objeto.cabbage_ground` (balcao@18.9,3.1); `objeto.lantern_hurricane` (mesa@18.7,5.8) | milho usado e milho repetido lado a lado |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | médio de frente, lata na altura do peito | rosto lê a negação |
| transição | corte: muda o enquadramento: dele | corte com motivo (G4) |
| duração | 7,0 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_cooking_boiling_ogg`* (a panela ferve atrás dele) | som só com causa (S1) |
| modal | B · Q.bloco "MILHO DE NOVO": 1º "−5" (verde) · 2º "0" · 3º "+5" (vermelho), um por palavra | a escada da repetição |
| fato | `prato-repetido` | −5 + 5 por cópia que já está no prato |

```tomada
{"fala": "Só que repetir estraga. O segundo milho não muda nada. Do terceiro em diante, soma tristeza.", "lugar": "cenario.casaDentro:fogao", "hora": [17.05, 17.1], "acoes": [{"acao": "Loot", "palavra": "repetir", "alvo": "lata@19.1,3.3", "pega": {"item": "Base.CannedCornOpen", "mao": "R"}}, {"acao": "Emote:no", "palavra": "não", "alvo": "camera", "larga": {"item": "Base.CannedCornOpen", "mao": "R", "onde": "balcao@19.1,3.3"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "segundo", "numeros": ["2", "3"], "nivel": "B"}], "objetos": [{"id": "movel.appliances_cooking_01_5", "onde": "parede@20,3"}, {"id": "objeto.cookingpotground", "onde": "fogao@20,3"}, {"id": "movel.fixtures_counters_01_45", "onde": "parede@19,3"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.1", "estado": "vazia: o primeiro milho já foi para a panela"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.3", "estado": "cheia, a que ele pega e devolve"}, {"id": "objeto.canopenpeas", "onde": "balcao@19.3,3.1", "estado": "vazia"}, {"id": "objeto.cabbage_ground", "onde": "balcao@18.9,3.1", "estado": "cortado na T1"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_cooking_boiling_ogg", "causa": "a panela ferve atrás dele"}], "derivados": [{"numero": "1", "motivo": "1º milho, contraponto dos citados"}, {"numero": "5", "motivo": "valor da fala anterior; o 3º igual dá +5"}, {"numero": "0", "motivo": "\"não muda nada\""}], "fato": {"ids": ["prato-repetido"], "conta": "−5 + 5 por cópia que já está no prato"}, "transicao": {"tipo": "corte", "motivo": "muda o enquadramento: dele"}, "entra_de": "corte (ervilha e o primeiro milho já na panela)", "exemplo": {"tipo": "causa", "partes": [{"palavra": "repetir", "onde": "cena", "ve": "a segunda lata de milho na mão", "id": "objeto.canopencorn"}, {"palavra": "segundo", "onde": "modal", "ve": "2º milho: 0"}, {"palavra": "não", "onde": "animacao", "ve": "ele nega e devolve a lata"}, {"palavra": "terceiro", "onde": "modal", "ve": "3º milho: +5"}]}}
```

### T5 · médio · por que o milho deixou triste
| campo | decisão | motivo |
|---|---|---|
| fala | Por isso, seis milhos dão vinte e cinco de tristeza. Passou de vinte, aparece o Triste, um aviso na tela. | responde o "por quê" do gancho e explica o Triste |
| lugar | `cenario.casaDentro:mesa` · mesa com as seis latas (18, 6) | volta às latas da T0 |
| luz | 17 h 09 → 17 h 12; fim de tarde de inverno, laranja apagado de fora; Lampião aceso na mesa a menos de 3 m, luz quente; boca do fogão acesa | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | pega uma lata vazia (direita) e pousa | a prova na mão |
| animação | `Loot` em "milhos" → `Emote:thumbsdown` em "Triste" | mostra e reprova |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.furniture_tables_high_01_8` (cozinha@18,6); `objeto.canopencorn` (mesa@18.1,6.2); `objeto.bowlground` (mesa@18.3,5.9); `objeto.lantern_hurricane` (mesa@18.7,5.8); `movel.appliances_cooking_01_5`* (parede@20,3); `objeto.cookingpotground` (fogao@20,3) | as mesmas seis latas e a tigela já vazia da T0 (N4); a panela segue no fogo |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | de cima na mesa, as seis latas legíveis; desce ao rosto | número visível |
| transição | corte: muda de lugar: mesa | corte com motivo (G4) |
| duração | 8,5 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_rummage_in_inventory_loop_02_ogg`* (a lata sai e volta à mesa) | som só com causa (S1) |
| modal | B · Q.bloco "6 MILHOS": tristeza de 0 a "+25" (contador, vermelho) em "vinte e cinco" · "TRISTE ACIMA DE 20"; Q.ficha com Mood_Sad em "Triste" | a conta fecha o gancho |
| fato | `prato-repetido`, `ted-tri-limiar` | teto de +25; Triste acima de 20 |

```tomada
{"fala": "Por isso, seis milhos dão vinte e cinco de tristeza. Passou de vinte, aparece o Triste, um aviso na tela.", "lugar": "cenario.casaDentro:mesa", "hora": [17.15, 17.2], "acoes": [{"acao": "Loot", "palavra": "milhos", "alvo": "lata@18.1,6.2", "pega": {"item": "Base.CannedCornOpen", "mao": "R"}}, {"acao": "Emote:thumbsdown", "palavra": "Triste", "alvo": "camera", "larga": {"item": "Base.CannedCornOpen", "mao": "R", "onde": "mesa@18.1,6.2"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": "de cima: contar as seis latas"}, "modais": [{"palavra": "vinte e cinco", "numeros": ["6", "25", "20"], "nivel": "B"}], "objetos": [{"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@18,6"}, {"id": "objeto.canopencorn", "onde": "mesa@18.1,6.2", "estado": "6 latas abertas e vazias"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}, {"id": "objeto.bowlground", "onde": "mesa@18.3,5.9", "estado": "vazia, a da T0"}, {"id": "movel.appliances_cooking_01_5", "onde": "parede@20,3"}, {"id": "objeto.cookingpotground", "onde": "fogao@20,3"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_rummage_in_inventory_loop_02_ogg", "causa": "a lata sai e volta à mesa"}], "derivados": [], "fato": {"ids": ["prato-repetido", "ted-tri-limiar"], "conta": "teto de +25; Triste acima de 20"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar: mesa"}, "entra_de": "corte", "ficha": {"palavra": "Triste", "item": "Mood_Sad"}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "seis", "onde": "cena", "ve": "as seis latas vazias na mesa", "id": "objeto.canopencorn"}, {"palavra": "vinte e cinco", "onde": "modal", "ve": "tristeza: contador de 0 a 25"}, {"palavra": "Triste", "onde": "modal", "ve": "o ícone de Triste na ficha"}]}, "termos": [{"termo": "Triste", "explica": "um aviso na tela", "mostra": "modal"}]}
```

### T6 · extra · o limite do iniciante
| campo | decisão | motivo |
|---|---|---|
| fala | Então é só variar até seis? Não com zero em Culinária, a habilidade de cozinhar. O quarto diferente não tira nada. O quinto devolve tristeza. | virada: variar tem limite para quem começa; explica Culinária |
| lugar | `cenario.casaDentro:fogao` · fogão (20, 3), balcão com o tomate (19, 3) | panela já com três |
| luz | 17 h 18 → 17 h 21; sol já posto, ainda claro; Lampião aceso na mesa a menos de 3 m, luz quente; boca acesa | a tabela de inverno ainda dá claro depois do pôr do sol |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | mexe na panela; pega a Lata de Tomate (Aberta) (direita), para antes da panela e devolve | o quarto que não entra |
| animação | `Making_Surface` em "variar" → `Loot` em "quarto" → `Emote:stop` em "quinto" | mexe os três que já entraram; a mão para antes do quarto |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.appliances_cooking_01_5`* (parede@20,3); `objeto.cookingpotground` (fogao@20,3); `movel.fixtures_counters_01_45` (parede@19,3); `objeto.canopentomatoes` (balcao@19.5,3.1); `objeto.canopenpeas` (vazia, balcao@19.3,3.1); `objeto.canopencorn` (vazia em balcao@19.1,3.1; cheia em balcao@19.1,3.3); `objeto.lantern_hurricane` (mesa@18.7,5.8) | dentro: ervilha, milho e repolho; sobram o tomate e o milho repetido |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | segue a mão: da panela para o tomate e de volta | mostra a desistência; plano diferente da T3 e da T5 |
| transição | corte: passa um instante: o repolho também já entrou, são três na panela | corte com motivo (G4) |
| duração | 10,4 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_cooking_boiling_ogg`* (a panela ferve) | som só com causa (S1) |
| modal | A · Q.bloco "CULINÁRIA 0" (tomate): 3 "BOM" · 4 "NADA" · 5 "PIORA" (vermelho), um por palavra | a informação mais forte |
| fato | `prato-limite-nivel` | nível 0: 4º soma 0, 5º soma +5, mesmo diferentes |

```tomada
{"fala": "Então é só variar até seis? Não com zero em Culinária, a habilidade de cozinhar. O quarto diferente não tira nada. O quinto devolve tristeza.", "lugar": "cenario.casaDentro:fogao", "hora": [17.3, 17.35], "acoes": [{"acao": "Making_Surface", "palavra": "variar", "alvo": "panela@20,3"}, {"acao": "Loot", "palavra": "quarto", "alvo": "lata@19.5,3.1", "pega": {"item": "Base.CannedTomatoOpen", "mao": "R"}}, {"acao": "Emote:stop", "palavra": "quinto", "alvo": "camera", "larga": {"item": "Base.CannedTomatoOpen", "mao": "R", "onde": "balcao@19.5,3.1"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "quarto", "numeros": ["0", "4", "5"], "nivel": "A"}], "objetos": [{"id": "movel.appliances_cooking_01_5", "onde": "parede@20,3"}, {"id": "objeto.cookingpotground", "onde": "fogao@20,3"}, {"id": "movel.fixtures_counters_01_45", "onde": "parede@19,3"}, {"id": "objeto.canopentomatoes", "onde": "balcao@19.5,3.1"}, {"id": "objeto.canopenpeas", "onde": "balcao@19.3,3.1", "estado": "vazia"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.1", "estado": "vazia"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.3", "estado": "cheia, a repetida que não entrou"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_cooking_boiling_ogg", "causa": "a panela ferve"}], "derivados": [{"numero": "3", "motivo": "o que vem antes do quarto"}], "fato": {"ids": ["prato-limite-nivel"], "conta": "nível 0: 4º soma 0, 5º soma +5, mesmo diferentes"}, "transicao": {"tipo": "corte", "motivo": "passa um instante: o repolho também já entrou, são três na panela"}, "entra_de": "corte (ervilha, milho e repolho na panela)", "exemplo": {"tipo": "causa", "partes": [{"palavra": "variar", "onde": "animacao", "ve": "ele mexe a panela com os três que entraram"}, {"palavra": "quarto", "onde": "cena", "ve": "o tomate que ele pega e não vira", "id": "objeto.canopentomatoes"}, {"palavra": "quinto", "onde": "modal", "ve": "5: PIORA"}]}, "termos": [{"termo": "Culinária", "explica": "a habilidade de cozinhar", "mostra": "objeto.cookingpotground"}]}
```

### T7 · extra · o que fazer: pare no terceiro
| campo | decisão | motivo |
|---|---|---|
| fala | Na prática, com zero, ponha três diferentes e pare: quinze de tristeza a menos. | o passo que resolve, com o ganho |
| lugar | `cenario.casaDentro:fogao` · fogão (20, 3), balcão com o tomate (19, 3) | panela já com três |
| luz | 17 h 21 → 17 h 23; sol já posto, ainda claro; Lampião aceso na mesa a menos de 3 m, luz quente; boca acesa | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | mãos livres: mexe a panela e confirma | a decisão é parar |
| animação | `Making_Surface` em "três" → `Emote:signalok` em "quinze" | fica nos três e confirma |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.appliances_cooking_01_5`* (parede@20,3); `objeto.cookingpotground` (fogao@20,3); `movel.fixtures_counters_01_45` (parede@19,3); `objeto.canopentomatoes` (balcao@19.5,3.1); `objeto.canopenpeas` (vazia, balcao@19.3,3.1); `objeto.canopencorn` (vazia em balcao@19.1,3.1; cheia em balcao@19.1,3.3); `objeto.lantern_hurricane` (mesa@18.7,5.8) | o tomate fica no balcão, fora da panela |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | médio de 3/4, panela no terço direito | rosto e panela |
| transição | corte: muda o enquadramento: ele de frente | corte com motivo (G4) |
| duração | 6,2 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_cooking_boiling_ogg`* (a panela ferve) | som só com causa (S1) |
| modal | B · Q.bloco "TRÊS DIFERENTES": tristeza "−15" (verde), entra em "três" | o ganho na tela |
| fato | `prato-limite-nivel` | nível 0: três diferentes somam −15 |

```tomada
{"fala": "Na prática, com zero, ponha três diferentes e pare: quinze de tristeza a menos.", "lugar": "cenario.casaDentro:fogao", "hora": [17.36, 17.38], "acoes": [{"acao": "Making_Surface", "palavra": "três", "alvo": "panela@20,3"}, {"acao": "Emote:signalok", "palavra": "quinze", "alvo": "camera"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "três", "numeros": ["3", "15"], "nivel": "B"}], "objetos": [{"id": "movel.appliances_cooking_01_5", "onde": "parede@20,3"}, {"id": "objeto.cookingpotground", "onde": "fogao@20,3"}, {"id": "movel.fixtures_counters_01_45", "onde": "parede@19,3"}, {"id": "objeto.canopentomatoes", "onde": "balcao@19.5,3.1"}, {"id": "objeto.canopenpeas", "onde": "balcao@19.3,3.1", "estado": "vazia"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.1", "estado": "vazia"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.3", "estado": "cheia, a repetida que não entrou"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_cooking_boiling_ogg", "causa": "a panela ferve"}], "derivados": [], "fato": {"ids": ["prato-limite-nivel"], "conta": "nível 0: três diferentes somam −15"}, "transicao": {"tipo": "corte", "motivo": "muda o enquadramento: ele de frente"}, "entra_de": "corte", "exemplo": {"tipo": "causa", "partes": [{"palavra": "três", "onde": "animacao", "ve": "ele mexe a panela com os três ingredientes"}, {"palavra": "quinze", "onde": "modal", "ve": "três diferentes: tristeza −15"}]}}
```

### T8 · extra · depois, o sal
| campo | decisão | motivo |
|---|---|---|
| fala | Depois, ponha Sal. Tempero não conta como ingrediente e tira dois de tristeza e dois de tédio. | passo seguinte: o que ainda dá para pôr |
| lugar | `cenario.casaDentro:fogao` · fogão (20, 3) | tempera na panela |
| luz | 17 h 24 → 17 h 27; sol já posto, ainda claro; Lampião aceso na mesa a menos de 3 m, luz quente; boca acesa | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | pega o Sal do balcão (direita), tempera e devolve | um item, um gesto |
| animação | `Loot` em "ponha" → `Making_Surface` em "Sal" | trabalho de mão sobre a panela; o jogo não tem clipe de temperar |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.appliances_cooking_01_5`* (parede@20,3); `objeto.cookingpotground` (fogao@20,3); `movel.fixtures_counters_01_45` (parede@19,3); `objeto.salt` (balcao@19.7,3.1); `objeto.canopentomatoes` (balcao@19.5,3.1); `objeto.canopenpeas` (vazia, balcao@19.3,3.1); `objeto.canopencorn` (vazia em balcao@19.1,3.1; cheia em balcao@19.1,3.3); `objeto.lantern_hurricane` (mesa@18.7,5.8) | sal ao lado da panela; as latas ficam onde estavam (N4) |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | fechado na mão e na panela | sal legível |
| transição | corte: muda o enquadramento: mão com o sal | corte com motivo (G4) |
| duração | 7,3 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`* (o sal cai na panela) | som só com causa (S1) |
| modal | B · Q.bloco "TEMPERO FORA DO LIMITE" em "Sal": tristeza "−2" em "tristeza" · tédio "−2" em "tédio" (verde) | dois ganhos lado a lado |
| fato | `prato-tempero` | uso 1 × 2 em tristeza e em tédio; uma vez por tempero |

```tomada
{"fala": "Depois, ponha Sal. Tempero não conta como ingrediente e tira dois de tristeza e dois de tédio.", "lugar": "cenario.casaDentro:fogao", "hora": [17.4, 17.45], "acoes": [{"acao": "Loot", "palavra": "ponha", "alvo": "sal@19.7,3.1", "pega": {"item": "Base.Salt", "mao": "R"}}, {"acao": "Making_Surface", "palavra": "Sal", "alvo": "panela@20,3", "larga": {"item": "Base.Salt", "mao": "R", "onde": "balcao@19.7,3.1"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "sal", "numeros": ["2"], "nivel": "B"}], "objetos": [{"id": "movel.appliances_cooking_01_5", "onde": "parede@20,3"}, {"id": "objeto.cookingpotground", "onde": "fogao@20,3"}, {"id": "movel.fixtures_counters_01_45", "onde": "parede@19,3"}, {"id": "objeto.salt", "onde": "balcao@19.7,3.1"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}, {"id": "objeto.canopentomatoes", "onde": "balcao@19.5,3.1", "estado": "cheia"}, {"id": "objeto.canopenpeas", "onde": "balcao@19.3,3.1", "estado": "vazia"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.1", "estado": "vazia"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.3", "estado": "cheia"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "o sal cai na panela"}], "derivados": [], "fato": {"ids": ["prato-tempero"], "conta": "uso 1 × 2 em tristeza e em tédio; uma vez por tempero"}, "transicao": {"tipo": "corte", "motivo": "muda o enquadramento: mão com o sal"}, "entra_de": "corte", "exemplo": {"tipo": "causa", "partes": [{"palavra": "ponha", "onde": "cena", "ve": "o sal no balcão, que ele pega", "id": "objeto.salt"}, {"palavra": "Sal", "onde": "animacao", "ve": "ele salga a panela"}, {"palavra": "tristeza", "onde": "modal", "ve": "tristeza −2"}, {"palavra": "tédio", "onde": "modal", "ve": "tédio −2"}]}}
```

### T9 · fecho · regra prática
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: no começo, varie, pare no terceiro ingrediente e salgue o ensopado. | regra no imperativo; "ensopado" volta do gancho |
| lugar | `cenario.casaDentro:mesa` · mesa (18, 6) | o mesmo lugar da T0, com final bom |
| luz | 18 h 12 → 18 h 15; anoitecer de inverno; Lampião aceso na mesa | passou o tempo de cozinhar |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | Colher (direita) e Tigela de Ensopado (esquerda); pousa a tigela | espelha a T0 |
| animação | `Eat:2handbowl` → `Emote:thumbsup` em "salgue" | come e aprova, com um sorriso (rosto, além do jogo): o contrário da T0 |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.furniture_tables_high_01_8` (cozinha@18,6); `objeto.lantern_hurricane` (mesa@18.7,5.8); `objeto.bowlsoup_ground` (mesa@18.3,5.9) | sem as latas vazias: outra refeição |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | médio de frente na mesa | compara com a T0 |
| transição | corte: passa o tempo de cozinhar; muda para a mesa | corte com motivo (G4) |
| duração | 5,4 s | palavras ÷ 2,6 + pausa |
| som | `som.itens_e_comida_pz_eating_wav`* (ele come) | som só com causa (S1) |
| modal | B · Q.bloco (lista) "VARIE" em "varie" · "PARE NO 3º" em "terceiro" · "PONHA SAL" em "salgue" (verde) | regra escrita, um passo por palavra |
| fato | `prato-limite-nivel`, `prato-tempero` | −15 dos três e −2 do sal |

```tomada
{"fala": "Resumindo: no começo, varie, pare no terceiro ingrediente e salgue o ensopado.", "lugar": "cenario.casaDentro:mesa", "hora": [18.2, 18.25], "acoes": [{"acao": "Eat:2handbowl", "de": 0, "alvo": "tigela na mão esquerda"}, {"acao": "Emote:thumbsup", "palavra": "salgue", "alvo": "camera", "larga": {"item": "Base.StewBowl", "mao": "L", "onde": "mesa@18.3,5.9"}}], "maos_inicio": {"R": "Base.Spoon", "L": "Base.StewBowl"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "varie", "numeros": ["3"], "nivel": "B"}], "objetos": [{"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@18,6"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}, {"id": "objeto.bowlsoup_ground", "onde": "mesa@18.3,5.9", "estado": "entra ao pousar"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": false, "apagada": "desligou depois de servir"}], "sons": [{"id": "som.itens_e_comida_pz_eating_wav", "causa": "ele come"}], "derivados": [], "fato": {"ids": ["prato-limite-nivel", "prato-tempero"], "conta": "−15 dos três e −2 do sal"}, "transicao": {"tipo": "corte", "motivo": "passa o tempo de cozinhar; muda para a mesa"}, "entra_de": "corte (o ensopado ficou pronto: serviu, desligou o fogão e limpou a mesa)", "passagem": "o ensopado cozinha", "exemplo": {"tipo": "recap", "partes": [{"palavra": "varie", "onde": "modal", "ve": "VARIE"}, {"palavra": "terceiro", "onde": "modal", "ve": "PARE NO 3º"}, {"palavra": "salgue", "onde": "animacao", "ve": "joinha com o ensopado pronto"}]}}
```

### T10 · fecho · pergunta
| campo | decisão | motivo |
|---|---|---|
| fala | O que vai no seu ensopado? Manda pra quem só põe milho. | pergunta fácil e envio com a piada do gancho |
| lugar | `cenario.casaDentro:mesa` · ao lado da mesa (17, 7) | cozinha inteira no plano final |
| luz | 18 h 18 → 18 h 21; anoitecer de inverno; Lampião aceso | fim da janela de hora |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | pega a Lata de Milho (Aberta) (direita) da mesa | a lata que sobrou fecha a piada |
| animação | `Loot` em "ensopado" → `Emote:wavehi` em "Manda" | mostra a lata, sorri (rosto, além do jogo) e se despede |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.furniture_tables_high_01_8` (cozinha@18,6); `objeto.canopencorn` (mesa@18.1,6.2); `objeto.lantern_hurricane` (mesa@18.7,5.8) | uma lata só: a repetida que não entrou na panela |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | médio de frente; sobe no fim e segura 1 s | último plano sobe (G6) |
| transição | corte: muda o enquadramento e fecha o vídeo | corte com motivo (G4) |
| duração | 5,4 s | palavras ÷ 2,6 + pausa |
| som | só o ambiente do lugar: nenhuma ação sonora na fala | som só com causa (S1) |
| modal | sem modal: pergunta ao público, sem dado novo | tela limpa para o comentário |
| fato | nenhum: fala sem dado do jogo | pergunta |

```tomada
{"fala": "O que vai no seu ensopado? Manda pra quem só põe milho.", "lugar": "cenario.casaDentro:mesa", "hora": [18.3, 18.35], "acoes": [{"acao": "Loot", "palavra": "ensopado", "alvo": "lata@18.1,6.2", "pega": {"item": "Base.CannedCornOpen", "mao": "R"}}, {"acao": "Emote:wavehi", "palavra": "Manda", "alvo": "camera"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [], "objetos": [{"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@18,6"}, {"id": "objeto.canopencorn", "onde": "mesa@18.1,6.2", "estado": "1 lata, a repetida que não entrou na panela"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": false, "apagada": "desligado desde a T9"}], "sons": [], "derivados": [], "fato": {"ids": [], "conta": "pergunta"}, "transicao": {"tipo": "corte", "motivo": "muda o enquadramento e fecha o vídeo"}, "entra_de": "corte (largou a colher na mesa)", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "ensopado", "onde": "animacao", "ve": "ele pega a lata que sobrou"}, {"palavra": "milho", "onde": "cena", "ve": "a lata de milho na mão", "id": "objeto.canopencorn"}]}}
```

## Voz (ElevenLabs)
Pausas: 1,2 s entre degraus, 0,8 s dentro. Provisória primeiro; ElevenLabs só com o ok do Bruno.

[curioso] Seis latas de milho no ensopado. Você comeu tudo e ficou mais triste. Por quê?

[calmo] Primeiro, o básico: o ensopado você monta, escolhendo cada ingrediente.
Encha uma panela com água. No ensopado, cabem até seis ingredientes.
E o humor? No começo, cada ingrediente diferente tira cinco de tristeza.

[sério] Só que repetir estraga. O segundo milho não muda nada. Do terceiro em diante, soma tristeza.
Por isso, seis milhos dão vinte e cinco de tristeza. Passou de vinte, aparece o Triste, um aviso na tela.
Então é só variar até seis? Não com zero em Culinária, a habilidade de cozinhar. O quarto diferente não tira nada. O quinto devolve tristeza.

[confiante] Na prática, com zero, ponha três diferentes e pare: quinze de tristeza a menos.
Depois, ponha Sal. Tempero não conta como ingrediente e tira dois de tristeza e dois de tédio.

[animado] Resumindo: no começo, varie, pare no terceiro ingrediente e salgue o ensopado.
O que vai no seu ensopado? Manda pra quem só põe milho.

## Capa
- **Título (2 linhas):** PARE NO / 3º INGREDIENTE
- **Pose:** ele no fogão, de 3/4, lata de milho erguida na mão direita e cara de dúvida, panela à frente.
- **Item na mão:** `objeto.canopencorn`.
- **Ícones:** Item_PotFull, Item_CannedCornOpen, Mood_Sad.
- **Chip:** CULINÁRIA 0. Grupo PRATO `#C77DFF`, bolhas de panela no meio do caminho para esporos. Só no render final.

## Textos por rede
**Instagram**
Seis latas de milho no ensopado. Você comeu tudo e ficou mais triste.
▪ No começo, ingrediente diferente tira tristeza; do 3º igual em diante, põe
▪ Culinária 0: pare no terceiro ingrediente
▪ Sal fica fora da conta e ainda tira tédio
O que vai no seu ensopado?
Salva e manda pra quem joga com você.
Canal de fã, não oficial.
#projectzomboid #zomboid #pzdicas #build42 #sobrevivencia

**TikTok**
Repetir demais o mesmo ingrediente deixa seu personagem triste no Project Zomboid. Com quantos ingredientes você faz o ensopado? #projectzomboid #zomboid #pzdicas #build42

**YouTube**
Título: Como fazer ensopado sem ficar triste, para iniciantes (B42) | Project Zomboid
Descrição: Quantos ingredientes pôr na panela, por que repetir é ruim e por que parar no terceiro com Culinária zero, na B42.22. Canal de fã, não oficial. #projectzomboid #zomboid #shorts

## Ideias para outros vídeos
- **Lata não é igual a fresco:** o jogo compara o item exato; Lata de Milho e Milho contam como diferentes.
- **Cubo de Caldo × sal:** o tempero vale o dobro do que ele "usa"; Cubo de Caldo tira 6, sal tira 2.
- **Culinária 10:** o ingrediente gasta 30% menos e passa mais calorias (`cozinha-nivel-nutricao`, nunca usado).
- **Quente ou frio:** ensopado quente tira mais 2 de tristeza; frio devolve 2.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- Pôr o Lampião (Aceso) na mesa da cozinha: no mapa ele está na sala. É a luminária da cena.
- O jogo não tem clipe para juntar ingrediente nem temperar: usamos mão à panela (`Making_Surface`).
- Careta (T0) e sorriso (T9, T10) são expressão além do jogo: não há clipe próprio.
- T0: Triste aparece sozinho só se a tristeza passar de 20. Tigela única e quente dá menos que o prato inteiro; por isso a voz diz "comeu tudo".
- Níveis 1 e 2 de Culinária têm uma conta torta no código (o 5º ou o 6º diferente tira mais que 5). A voz fala só do zero.
- "Triste acima de 20" e os valores do prato são do código; testar no jogo não foi feito.
