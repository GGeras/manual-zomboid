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
acao: cozinhar no fogão (`Fill_container_tap:pot` → `Making_Surface` na panela → `Eat:2handbowl`), zumbis no quintal e fecho em combate
destaque: nível A em T0 (6 milhos → Triste, vermelho) e T7 (Culinária 0: o 5º piora, vermelho-tomate)
variacoes: objeto.cookingpotground, objeto.canopencorn, objeto.salt, objeto.lantern_hurricane
tomadas: falas reescritas 22/12 (a revisar); cena viva 22/12 (a revisar)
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
| zumbi | `zumbi.traje_postal_m`*, `zumbi.traje_bathrobe_f`*, `zumbi.traje_bathrobe_m`*, `zumbi.traje_redneck_m`*, `zumbi.traje_nurse_f`*, `zumbi.traje_police_m`*, `zumbi.traje_chef_f`*, `zumbi.traje_farmer_m`*, `zumbi.traje_mechanic_m`*, `zumbi.traje_student_f`*, `zumbi.traje_generic02_m`*, `zumbi.02`*, `zumbi.08`* | não | fundo vivo na janela (cozinha@18,3) e horda da T10 |
| arma | `objeto.fryingpan`* (Frigideira) | não | arma de cozinha: T9 pega, T10 luta |
| animação | `animacao.s_walk`*, `animacao.s_walkbwdaim1hand`*, `animacao.s_attack1hand01_crithit`*, `animacao.s_attack1hand01_hitb`*, `animacao.s_attackfloor1hand`*, `animacao.s_shove`* | não | andar, recuar, golpear, golpe no chão, empurrar |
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
| mão | começa com Colher (direita) e Tigela de Ensopado (esquerda); pousa a tigela e depois a colher na mesa | o item da mão segue a ação |
| animação | `Eat:2handbowl` → `Loot` em "triste" → `Loot` em "Por" | uma ação do jogo encadeada na outra, sem pausa |
| linha do tempo | 0–1 s: colherada; zumbi carteiro passa pela janela ao fundo · 1–2 s: mastiga e enche a colher; o carteiro segue andando · 2–3 s: segunda colherada; zumbi de roupão chega à janela; modal A entra em "Seis" · 3–4 s: terceira colherada; ela bate no vidro · 4–5 s: pousa a tigela em "triste", careta; Triste entra na modal · 5–6,6 s: larga a colher em "Por quê" e vira o rosto para a bancada; ela bate de novo | cada segundo com ação e fundo vivo |
| animais | nenhum bicho; fora da janela: carteiro zumbi passando e zumbi de roupão batendo no vidro | fundo vivo do jogo, skins variadas; ninguém entra na cozinha |
| objetos | `movel.furniture_tables_high_01_8` (cozinha@18,6); `objeto.canopencorn` (mesa@18.1,6.2); `objeto.lantern_hurricane` (mesa@18.7,5.8); `objeto.bowlsoup_ground` (mesa@18.3,5.9); `objeto.fryingpan` (mesa@18.6,6.3); `zumbi.traje_postal_m` (fora@17,2); `zumbi.traje_bathrobe_f` (fora@18,2) | o que a ação usa e o que se move lá fora |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | abre do alto na cozinha e desce até ele na mesa | lugar antes do assunto |
| transição | corte: da abertura para a cozinha | corte com motivo (G4) |
| duração | 6,6 s | palavras ÷ 2,6 + pausa |
| som | `som.portas_e_janelas_thump1_wav`* (o zumbi bate na janela) | som só com causa (S1) |
| modal | A · Q.bloco "ENSOPADO DE MILHO": Lata de Milho (Aberta) 6 → Mood_Sad TRISTE (vermelho), 2º elemento em "triste" | causa e efeito na tela |
| fato | `prato-repetido`, `ted-tri-limiar` | 6 iguais: +25 de tristeza (teto) |

```tomada
{"fala": "Seis latas de milho no ensopado. Você comeu tudo e ficou mais triste. Por quê?", "lugar": "cenario.casaDentro:mesa", "hora": [16.6, 16.65], "acoes": [{"acao": "Eat:2handbowl", "de": 0, "alvo": "tigela na mão esquerda"}, {"acao": "Loot", "palavra": "triste", "alvo": "mesa@18.3,5.9", "larga": {"item": "Base.StewBowl", "mao": "L", "onde": "mesa@18.3,5.9"}}, {"acao": "Loot", "palavra": "Por", "alvo": "mesa@18.4,6", "larga": {"item": "Base.Spoon", "mao": "R", "onde": "mesa@18.4,6"}}], "maos_inicio": {"R": "Base.Spoon", "L": "Base.StewBowl"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"}, "modais": [{"palavra": "Seis", "numeros": ["6"], "nivel": "A"}], "objetos": [{"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@18,6"}, {"id": "objeto.canopencorn", "onde": "mesa@18.1,6.2", "estado": "6 latas abertas e vazias"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}, {"id": "objeto.bowlsoup_ground", "onde": "mesa@18.3,5.9", "estado": "entra ao pousar"}, {"id": "objeto.fryingpan", "onde": "mesa@18.6,6.3"}, {"id": "zumbi.traje_postal_m", "onde": "fora@17,2", "estado": "anda rente à janela"}, {"id": "zumbi.traje_bathrobe_f", "onde": "fora@18,2", "estado": "bate na janela"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": false, "apagada": "fogão desligado: nada no fogo ainda"}], "sons": [{"id": "som.portas_e_janelas_thump1_wav", "causa": "o zumbi bate na janela"}], "derivados": [], "fato": {"ids": ["prato-repetido", "ted-tri-limiar"], "conta": "6 iguais: +25 de tristeza (teto)"}, "transicao": {"tipo": "corte", "motivo": "da abertura para a cozinha"}, "entra_de": "abertura", "exemplo": {"tipo": "causa", "partes": [{"palavra": "Seis", "onde": "cena", "ve": "as seis latas vazias na mesa", "id": "objeto.canopencorn"}, {"palavra": "comeu", "onde": "animacao", "ve": "ele come da tigela"}, {"palavra": "triste", "onde": "modal", "ve": "o ícone de Triste"}]}, "reacoes": [{"tipo": "decepcao", "palavra": "triste"}]}
```

### T1 · fácil · prato que você monta
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, o básico: o ensopado você monta, escolhendo cada ingrediente. | diz o que é o prato montado antes de qualquer regra |
| lugar | `cenario.casaDentro:bancada` · bancada (17, 3), repolho e faca no tampo | onde se prepara |
| luz | 16 h 42 → 16 h 45; fim de tarde de inverno, laranja apagado de fora; Lampião aceso na mesa a menos de 3 m, luz quente | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | pega a Faca de Cozinha (direita) na bancada, corta e devolve | o item da mão segue a ação |
| animação | `animacao.s_walk` → `Loot` em "ensopado" → `TA:SliceFood_Surface` em "monta" → `Loot` em "ingrediente" | uma ação do jogo encadeada na outra, sem pausa |
| linha do tempo | 0–1 s: anda da mesa até a bancada; zumbi caipira atravessa o quintal · 1–2 s: pega a faca em "ensopado"; modal com os três pratos · 2–3 s: começa a cortar o repolho · 3–4 s: corta; o caipira para na janela e olha · 4–5,4 s: último corte, pousa a faca em "ingrediente"; o caipira segue | cada segundo com ação e fundo vivo |
| animais | nenhum bicho; fora: zumbi caipira atravessando o quintal | fundo vivo do jogo, skins variadas; ninguém entra na cozinha |
| objetos | `movel.fixtures_counters_01_26` (parede@17,3); `objeto.cabbage_ground` (bancada@17.3,3); `objeto.knife` (bancada@17,3.1); `objeto.lantern_hurricane` (mesa@18.7,5.8); `zumbi.traje_redneck_m` (fora@17.5,2) | o que a ação usa e o que se move lá fora |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | fechado de perfil nas mãos e no repolho | ação de perfil |
| transição | corte: muda de lugar: bancada | corte com motivo (G4) |
| duração | 5,4 s | palavras ÷ 2,6 + pausa |
| som | `som.itens_e_comida_pz_foodslicing_wav`* (cada corte da faca) | som só com causa (S1) |
| modal | B · Q.bloco "VOCÊ MONTA": Ensopado · Sopa · Salada, um por palavra (entra em "ensopado") | ícones do jogo |
| fato | `prato-maximos` | lista dos pratos em evolvedrecipes.txt |

```tomada
{"fala": "Primeiro, o básico: o ensopado você monta, escolhendo cada ingrediente.", "lugar": "cenario.casaDentro:bancada", "hora": [16.7, 16.75], "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "bancada@17,4"}, {"acao": "Loot", "palavra": "ensopado", "alvo": "faca@17,3.1", "pega": {"item": "Base.KitchenKnife", "mao": "R"}}, {"acao": "TA:SliceFood_Surface", "palavra": "monta", "alvo": "repolho@17.3,3"}, {"acao": "Loot", "palavra": "ingrediente", "alvo": "bancada@17,3.1", "larga": {"item": "Base.KitchenKnife", "mao": "R", "onde": "bancada@17,3.1"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "ensopado", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.fixtures_counters_01_26", "onde": "parede@17,3"}, {"id": "objeto.cabbage_ground", "onde": "bancada@17.3,3"}, {"id": "objeto.knife", "onde": "bancada@17,3.1"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}, {"id": "zumbi.traje_redneck_m", "onde": "fora@17.5,2", "estado": "atravessa o quintal"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": false, "apagada": "fogão desligado: nada no fogo ainda"}], "sons": [{"id": "som.itens_e_comida_pz_foodslicing_wav", "causa": "cada corte da faca"}], "derivados": [], "fato": {"ids": ["prato-maximos"], "conta": "lista dos pratos em evolvedrecipes.txt"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar: bancada"}, "entra_de": "corte (largou a tigela e a colher na mesa)", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "ensopado", "onde": "modal", "ve": "os três pratos, um por palavra"}, {"palavra": "monta", "onde": "animacao", "ve": "ele corta na bancada"}, {"palavra": "ingrediente", "onde": "cena", "ve": "o repolho cortado", "id": "objeto.cabbage_ground"}]}}
```

### T2 · fácil · água e seis ingredientes
| campo | decisão | motivo |
|---|---|---|
| fala | Encha uma panela com água. No ensopado, cabem até seis ingredientes. | primeiro passo do prato do gancho e quanto cabe nele |
| lugar | `cenario.casaDentro:pia` · pia (18, 3) | a água da panela |
| luz | 16 h 48 → 16 h 51; fim de tarde de inverno, laranja apagado de fora; Lampião aceso na mesa a menos de 3 m, luz quente | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | Panela (direita): enche na torneira e sai com ela cheia | o item da mão segue a ação |
| animação | `Fill_container_tap:pot` → `animacao.s_walk` em "seis" | uma ação do jogo encadeada na outra, sem pausa |
| linha do tempo | 0–1 s: põe a panela sob a torneira; a água corre · 1–2 s: panela enchendo; zumbi enfermeira passa do outro lado do vidro, acima da pia · 2–3 s: enchendo; ela encosta as mãos no vidro · 3–4 s: fecha e levanta a panela; contador 0→6 em "seis" · 4–5 s: leva a panela cheia para o fogão; a enfermeira acompanha por fora | cada segundo com ação e fundo vivo |
| animais | nenhum bicho; fora: zumbi enfermeira na janela da pia | fundo vivo do jogo, skins variadas; ninguém entra na cozinha |
| objetos | `movel.fixtures_sinks_01_22` (parede@18,3); `objeto.cookingpot` (mão direita); `objeto.lantern_hurricane` (mesa@18.7,5.8); `zumbi.traje_nurse_f` (fora@18,2) | o que a ação usa e o que se move lá fora |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | do alto, de 3/4: pia, torneira e panela no quadro | torneira e panela visíveis |
| transição | corte: muda de lugar: pia | corte com motivo (G4) |
| duração | 5,0 s | palavras ÷ 2,6 + pausa |
| som | `som.itens_e_comida_pz_getwater_wav`* (a água cai na panela) | som só com causa (S1) |
| modal | B · Q.bloco "PANELA DE ENSOPADO": ingredientes de 0 a 6 (contador) em "seis" | o número anda até o limite |
| fato | `cozinha-panela` | Stew: MinimumWater, MaxItems 6 |

```tomada
{"fala": "Encha uma panela com água. No ensopado, cabem até seis ingredientes.", "lugar": "cenario.casaDentro:pia", "hora": [16.8, 16.85], "acoes": [{"acao": "Fill_container_tap:pot", "de": 0, "alvo": "torneira@18,3"}, {"acao": "animacao.s_walk", "palavra": "seis", "alvo": "fogao@20,3"}], "maos_inicio": {"R": "Base.Pot", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "seis", "numeros": ["6"], "nivel": "B"}], "objetos": [{"id": "movel.fixtures_sinks_01_22", "onde": "parede@18,3"}, {"id": "objeto.cookingpot", "onde": "mão direita"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}, {"id": "zumbi.traje_nurse_f", "onde": "fora@18,2", "estado": "acompanha ele pela janela"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": false, "apagada": "fogão desligado: nada no fogo ainda"}], "sons": [{"id": "som.itens_e_comida_pz_getwater_wav", "causa": "a água cai na panela"}], "derivados": [], "fato": {"ids": ["cozinha-panela"], "conta": "Stew: MinimumWater, MaxItems 6"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar: pia"}, "entra_de": "corte (pegou a panela limpa)", "exemplo": {"tipo": "numero", "partes": [{"palavra": "panela", "onde": "cena", "ve": "a panela na mão direita", "id": "objeto.cookingpot"}, {"palavra": "água", "onde": "animacao", "ve": "a panela enche na torneira"}, {"palavra": "seis", "onde": "modal", "ve": "ingredientes: contador de 0 a 6"}]}}
```

### T3 · médio · diferente tira tristeza
| campo | decisão | motivo |
|---|---|---|
| fala | E o humor? No começo, cada ingrediente diferente tira cinco de tristeza. | responde o que muda no humor |
| lugar | `cenario.casaDentro:fogao` · fogão (20, 3) e balcão ao lado (19, 3) | panela no fogo |
| luz | 17 h 00 → 17 h 03; fim de tarde de inverno, laranja apagado de fora; Lampião aceso na mesa a menos de 3 m, luz quente; boca do fogão acesa | ele acendeu a boca no corte |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | chega com a Panela (direita) e pousa no fogão; pega a Lata de Ervilhas (Aberta), vira na panela e pousa a lata vazia | o item da mão segue a ação |
| animação | `Loot` → `Loot` em "humor" → `Making_Surface` em "diferente" → `Loot` em "cinco" | uma ação do jogo encadeada na outra, sem pausa |
| linha do tempo | 0–1 s: pousa a panela na boca; zumbi policial entra no quintal · 1–2 s: acende a boca e pega as ervilhas em "humor" · 2–3 s: leva a lata sobre a panela; o policial anda rente à cerca · 3–4 s: vira as ervilhas em "diferente"; a água começa a ferver · 4–5,4 s: pousa a lata vazia em "cinco"; modal −5; o policial passa pela janela | cada segundo com ação e fundo vivo |
| animais | nenhum bicho; fora: zumbi policial rondando o quintal | fundo vivo do jogo, skins variadas; ninguém entra na cozinha |
| objetos | `movel.appliances_cooking_01_5` (parede@20,3); `objeto.cookingpotground` (fogao@20,3); `movel.fixtures_counters_01_45` (parede@19,3); `objeto.canopenpeas` (balcao@19.3,3.1); `objeto.canopencorn` (balcao@19.1,3.1); `objeto.canopencorn` (balcao@19.1,3.3); `objeto.cabbage_ground` (balcao@18.9,3.1); `objeto.lantern_hurricane` (mesa@18.7,5.8); `zumbi.traje_police_m` (fora@19,2) | o que a ação usa e o que se move lá fora |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | fechado na panela, de cima para baixo leve, janela no alto do quadro | mostra o ingrediente entrando |
| transição | corte: muda de lugar: fogão, com a panela já no fogo | corte com motivo (G4) |
| duração | 5,4 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`* (o ingrediente cai na panela); `som.jogo_b42_player_cooking_boiling_ogg`* (a água ferve na boca acesa) | som só com causa (S1) |
| modal | B · Q.bloco "INGREDIENTE DIFERENTE": Lata de Ervilhas (Aberta) · Mood_Sad "−5" (verde) | ganho em verde |
| fato | `prato-variedade` | −5 por ingrediente novo |

```tomada
{"fala": "E o humor? No começo, cada ingrediente diferente tira cinco de tristeza.", "lugar": "cenario.casaDentro:fogao", "hora": [17.0, 17.05], "acoes": [{"acao": "Loot", "de": 0, "alvo": "fogao@20,3", "larga": {"item": "Base.Pot", "mao": "R", "onde": "fogao@20,3"}}, {"acao": "Loot", "palavra": "humor", "alvo": "ervilha@19.3,3.1", "pega": {"item": "Base.CannedPeasOpen", "mao": "R"}}, {"acao": "Making_Surface", "palavra": "diferente", "alvo": "panela@20,3"}, {"acao": "Loot", "palavra": "cinco", "alvo": "balcao@19.3,3.1", "larga": {"item": "Base.CannedPeasOpen", "mao": "R", "onde": "balcao@19.3,3.1"}}], "maos_inicio": {"R": "Base.Pot", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "cinco", "numeros": ["5"], "nivel": "B"}], "objetos": [{"id": "movel.appliances_cooking_01_5", "onde": "parede@20,3"}, {"id": "objeto.cookingpotground", "onde": "fogao@20,3"}, {"id": "movel.fixtures_counters_01_45", "onde": "parede@19,3"}, {"id": "objeto.canopenpeas", "onde": "balcao@19.3,3.1", "estado": "entra vazia, ao pousar"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.1", "estado": "cheia"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.3", "estado": "cheia, a repetida"}, {"id": "objeto.cabbage_ground", "onde": "balcao@18.9,3.1", "estado": "cortado na T1"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}, {"id": "zumbi.traje_police_m", "onde": "fora@19,2", "estado": "ronda o quintal"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": true, "acende": "humor"}], "sons": [{"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "o ingrediente cai na panela"}, {"id": "som.jogo_b42_player_cooking_boiling_ogg", "causa": "a água ferve na boca acesa"}], "derivados": [], "fato": {"ids": ["prato-variedade"], "conta": "−5 por ingrediente novo"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar: fogão"}, "entra_de": "corte (chegou ao fogão com a panela cheia)", "exemplo": {"tipo": "causa", "partes": [{"palavra": "ingrediente", "onde": "animacao", "ve": "ele vira as ervilhas na panela"}, {"palavra": "cinco", "onde": "modal", "ve": "tristeza −5"}]}}
```

### T4 · médio · repetido piora
| campo | decisão | motivo |
|---|---|---|
| fala | Só que repetir estraga. O segundo milho não muda nada. Do terceiro em diante, soma tristeza. | o problema em dois passos: o 2º e o 3º igual |
| lugar | `cenario.casaDentro:fogao` · mesmo fogão, balcão (19, 3) | continua a panela |
| luz | 17 h 03 → 17 h 06; fim de tarde de inverno, laranja apagado de fora; Lampião aceso na mesa a menos de 3 m, luz quente; boca acesa | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | mexe a panela; pega a segunda Lata de Milho (Aberta), cheia (direita), leva até a panela, desiste e devolve | o item da mão segue a ação |
| animação | `Making_Surface` → `Loot` em "repetir" → `animacao.s_walk` em "segundo" → `Loot` em "terceiro" → `Making_Surface` em "soma" | uma ação do jogo encadeada na outra, sem pausa |
| linha do tempo | 0–1 s: mexe a panela · 1–2 s: pega a segunda lata de milho em "repetir" · 2–3 s: leva a lata para cima da panela; modal 1º −5 · 2º 0 em "segundo" · 3–4 s: segura a lata sem virar e recolhe o braço; zumbi cozinheira bate na janela · 4–5 s: volta um passo ao balcão · 5–6 s: devolve a lata em "terceiro"; 3º +5 · 6–7 s: volta a mexer em "soma"; careta; ela bate de novo | cada segundo com ação e fundo vivo |
| animais | nenhum bicho; fora: zumbi cozinheira batendo na janela | fundo vivo do jogo, skins variadas; ninguém entra na cozinha |
| objetos | `movel.appliances_cooking_01_5` (parede@20,3); `objeto.cookingpotground` (fogao@20,3); `movel.fixtures_counters_01_45` (parede@19,3); `objeto.canopencorn` (balcao@19.1,3.1); `objeto.canopencorn` (balcao@19.1,3.3); `objeto.canopenpeas` (balcao@19.3,3.1); `objeto.cabbage_ground` (balcao@18.9,3.1); `objeto.lantern_hurricane` (mesa@18.7,5.8); `zumbi.traje_chef_f` (fora@18,2) | o que a ação usa e o que se move lá fora |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | médio de frente, lata na altura do peito | rosto lê a negação |
| transição | corte: muda o enquadramento: dele | corte com motivo (G4) |
| duração | 7,0 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_cooking_boiling_ogg`* (a panela ferve atrás dele); `som.portas_e_janelas_thump1_wav`* (o zumbi bate na janela) | som só com causa (S1) |
| modal | B · Q.bloco "MILHO DE NOVO": 1º "−5" (verde) · 2º "0" · 3º "+5" (vermelho), um por palavra | a escada da repetição |
| fato | `prato-repetido` | −5 + 5 por cópia que já está no prato |

```tomada
{"fala": "Só que repetir estraga. O segundo milho não muda nada. Do terceiro em diante, soma tristeza.", "lugar": "cenario.casaDentro:fogao", "hora": [17.05, 17.1], "acoes": [{"acao": "Making_Surface", "de": 0, "alvo": "panela@20,3"}, {"acao": "Loot", "palavra": "repetir", "alvo": "lata@19.1,3.3", "pega": {"item": "Base.CannedCornOpen", "mao": "R"}}, {"acao": "animacao.s_walk", "palavra": "segundo", "alvo": "panela@20,3"}, {"acao": "Loot", "palavra": "terceiro", "alvo": "balcao@19.1,3.3", "larga": {"item": "Base.CannedCornOpen", "mao": "R", "onde": "balcao@19.1,3.3"}}, {"acao": "Making_Surface", "palavra": "soma", "alvo": "panela@20,3"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "segundo", "numeros": ["2", "3"], "nivel": "B"}], "objetos": [{"id": "movel.appliances_cooking_01_5", "onde": "parede@20,3"}, {"id": "objeto.cookingpotground", "onde": "fogao@20,3"}, {"id": "movel.fixtures_counters_01_45", "onde": "parede@19,3"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.1", "estado": "vazia: o primeiro milho já foi para a panela"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.3", "estado": "cheia, a que ele pega e devolve"}, {"id": "objeto.canopenpeas", "onde": "balcao@19.3,3.1", "estado": "vazia"}, {"id": "objeto.cabbage_ground", "onde": "balcao@18.9,3.1", "estado": "cortado na T1"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}, {"id": "zumbi.traje_chef_f", "onde": "fora@18,2", "estado": "bate na janela"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_cooking_boiling_ogg", "causa": "a panela ferve atrás dele"}, {"id": "som.portas_e_janelas_thump1_wav", "causa": "o zumbi bate na janela"}], "derivados": [{"numero": "1", "motivo": "1º milho, contraponto dos citados"}, {"numero": "5", "motivo": "valor da fala anterior; o 3º igual dá +5"}, {"numero": "0", "motivo": "\"não muda nada\""}], "fato": {"ids": ["prato-repetido"], "conta": "−5 + 5 por cópia que já está no prato"}, "transicao": {"tipo": "corte", "motivo": "muda o enquadramento: dele"}, "entra_de": "corte (ervilha e o primeiro milho já na panela)", "exemplo": {"tipo": "causa", "partes": [{"palavra": "repetir", "onde": "cena", "ve": "a segunda lata de milho na mão", "id": "objeto.canopencorn"}, {"palavra": "segundo", "onde": "modal", "ve": "2º milho: 0"}, {"palavra": "não", "onde": "animacao", "ve": "ele nega e devolve a lata"}, {"palavra": "terceiro", "onde": "modal", "ve": "3º milho: +5"}]}, "reacoes": [{"tipo": "decepcao", "palavra": "tristeza"}]}
```

### T5 · médio · por que o milho deixou triste
| campo | decisão | motivo |
|---|---|---|
| fala | Por isso, seis milhos dão vinte e cinco de tristeza. Passou de vinte, aparece o Triste, um aviso na tela. | responde o "por quê" do gancho e explica o Triste |
| lugar | `cenario.casaDentro:mesa` · mesa com as seis latas (18, 6) | volta às latas da T0 |
| luz | 17 h 09 → 17 h 12; fim de tarde de inverno, laranja apagado de fora; Lampião aceso na mesa a menos de 3 m, luz quente; boca do fogão acesa | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | pega uma lata vazia da mesa (direita), leva à lixeira e joga fora | o item da mão segue a ação |
| animação | `animacao.s_walk` → `Loot` em "milhos" → `animacao.s_walk` em "Passou" → `Loot` em "aviso" | uma ação do jogo encadeada na outra, sem pausa |
| linha do tempo | 0–1 s: sai do fogão rumo à mesa · 1–2 s: chega às seis latas; zumbi fazendeiro cruza o quintal · 2–3 s: pega uma lata vazia em "milhos" · 3–4 s: vira a lata e olha dentro; contador 0→25 em "vinte e cinco" · 4–5 s: recolhe a lata junto ao corpo · 5–6 s: anda para a lixeira em "Passou" · 6–7 s: anda; o fazendeiro passa pela janela · 7–8,5 s: joga a lata em "aviso"; ficha com o ícone de Triste; careta | cada segundo com ação e fundo vivo |
| animais | nenhum bicho; fora: zumbi fazendeiro cruzando o quintal | fundo vivo do jogo, skins variadas; ninguém entra na cozinha |
| objetos | `movel.furniture_tables_high_01_8` (cozinha@18,6); `objeto.canopencorn` (mesa@18.1,6.2); `objeto.lantern_hurricane` (mesa@18.7,5.8); `objeto.bowlground` (mesa@18.3,5.9); `movel.appliances_cooking_01_5` (parede@20,3); `objeto.cookingpotground` (fogao@20,3); `objeto.fryingpan` (mesa@18.6,6.3); `movel.trashcontainers_01_20` (cozinha@21,5); `zumbi.traje_farmer_m` (fora@18,2) | o que a ação usa e o que se move lá fora |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | de cima na mesa, as seis latas legíveis; desce ao rosto | número visível |
| transição | corte: muda de lugar: mesa | corte com motivo (G4) |
| duração | 8,5 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_rummage_in_inventory_loop_02_ogg`* (a lata sai e volta à mesa) | som só com causa (S1) |
| modal | B · Q.bloco "6 MILHOS": tristeza de 0 a "+25" (contador, vermelho) em "vinte e cinco" · "TRISTE ACIMA DE 20"; Q.ficha com Mood_Sad em "Triste" | a conta fecha o gancho |
| fato | `prato-repetido`, `ted-tri-limiar` | teto de +25; Triste acima de 20 |

```tomada
{"fala": "Por isso, seis milhos dão vinte e cinco de tristeza. Passou de vinte, aparece o Triste, um aviso na tela.", "lugar": "cenario.casaDentro:mesa", "hora": [17.15, 17.2], "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "mesa@18,6"}, {"acao": "Loot", "palavra": "milhos", "alvo": "lata@18.1,6.2", "pega": {"item": "Base.CannedCornOpen", "mao": "R"}}, {"acao": "animacao.s_walk", "palavra": "Passou", "alvo": "lixeira@21,5"}, {"acao": "Loot", "palavra": "aviso", "alvo": "lixeira@21,5", "larga": {"item": "Base.CannedCornOpen", "mao": "R", "onde": "lixeira@21,5"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": "de cima: contar as seis latas"}, "modais": [{"palavra": "vinte e cinco", "numeros": ["6", "25", "20"], "nivel": "B"}], "objetos": [{"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@18,6"}, {"id": "objeto.canopencorn", "onde": "mesa@18.1,6.2", "estado": "6 latas abertas e vazias"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}, {"id": "objeto.bowlground", "onde": "mesa@18.3,5.9", "estado": "vazia, a da T0"}, {"id": "movel.appliances_cooking_01_5", "onde": "parede@20,3"}, {"id": "objeto.cookingpotground", "onde": "fogao@20,3"}, {"id": "objeto.fryingpan", "onde": "mesa@18.6,6.3"}, {"id": "movel.trashcontainers_01_20", "onde": "cozinha@21,5"}, {"id": "zumbi.traje_farmer_m", "onde": "fora@18,2", "estado": "cruza o quintal"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_rummage_in_inventory_loop_02_ogg", "causa": "a lata sai e volta à mesa"}], "derivados": [], "fato": {"ids": ["prato-repetido", "ted-tri-limiar"], "conta": "teto de +25; Triste acima de 20"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar: mesa"}, "entra_de": "corte", "ficha": {"palavra": "Triste", "item": "Mood_Sad"}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "seis", "onde": "cena", "ve": "as seis latas vazias na mesa", "id": "objeto.canopencorn"}, {"palavra": "vinte e cinco", "onde": "modal", "ve": "tristeza: contador de 0 a 25"}, {"palavra": "Triste", "onde": "modal", "ve": "o ícone de Triste na ficha"}]}, "termos": [{"termo": "Triste", "explica": "um aviso na tela", "mostra": "modal"}], "reacoes": [{"tipo": "decepcao", "palavra": "aviso"}]}
```

### T6 · extra · o limite do iniciante
| campo | decisão | motivo |
|---|---|---|
| fala | Então é só variar até seis? Não com zero em Culinária, a habilidade de cozinhar. O quarto diferente não tira nada. O quinto devolve tristeza. | virada: variar tem limite para quem começa; explica Culinária |
| lugar | `cenario.casaDentro:fogao` · fogão (20, 3), balcão com o tomate (19, 3) | panela já com três |
| luz | 17 h 18 → 17 h 21; sol já posto, ainda claro; Lampião aceso na mesa a menos de 3 m, luz quente; boca acesa | a tabela de inverno ainda dá claro depois do pôr do sol |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | mãos livres ao voltar; mexe; pega a Lata de Tomate (Aberta) (direita), leva à panela, devolve e volta a mexer | o item da mão segue a ação |
| animação | `animacao.s_walk` → `Emote:no` em "Não" → `Making_Surface` em "Culinária" → `Loot` em "quarto" → `Loot` em "nada" → `Making_Surface` em "quinto" | uma ação do jogo encadeada na outra, sem pausa |
| linha do tempo | 0–1 s: volta ao fogão; zumbi mecânico aparece no quintal · 1–2 s: chega à panela · 2–3 s: nega com a cabeça em "Não" · 3–4 s: mexe em "Culinária"; a panela ferve · 4–5 s: mexe; o mecânico bate na janela · 5–6 s: pega o tomate em "quarto" · 6–7 s: leva a lata até a panela e para · 7–8 s: devolve ao balcão em "nada"; 4 NADA · 8–9 s: volta a mexer em "quinto"; 5 PIORA · 9–10,4 s: mexe; zumbi de pijama chega e os dois batem na janela | cada segundo com ação e fundo vivo |
| animais | nenhum bicho; fora: zumbi mecânico e zumbi de roupão na janela | fundo vivo do jogo, skins variadas; ninguém entra na cozinha |
| objetos | `movel.appliances_cooking_01_5` (parede@20,3); `objeto.cookingpotground` (fogao@20,3); `movel.fixtures_counters_01_45` (parede@19,3); `objeto.canopentomatoes` (balcao@19.5,3.1); `objeto.canopenpeas` (balcao@19.3,3.1); `objeto.canopencorn` (balcao@19.1,3.1); `objeto.canopencorn` (balcao@19.1,3.3); `objeto.lantern_hurricane` (mesa@18.7,5.8); `zumbi.traje_mechanic_m` (fora@18,2); `zumbi.traje_bathrobe_m` (fora@19,2) | o que a ação usa e o que se move lá fora |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | segue a mão: da panela para o tomate e de volta | mostra a desistência; plano diferente da T3 e da T5 |
| transição | corte: passa um instante: o repolho também já entrou, são três na panela | corte com motivo (G4) |
| duração | 10,4 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_cooking_boiling_ogg`* (a panela ferve); `som.portas_e_janelas_thump1_wav`* (o zumbi bate na janela) | som só com causa (S1) |
| modal | A · Q.bloco "CULINÁRIA 0" (tomate): 3 "BOM" · 4 "NADA" · 5 "PIORA" (vermelho), um por palavra | a informação mais forte |
| fato | `prato-limite-nivel` | nível 0: 4º soma 0, 5º soma +5, mesmo diferentes |

```tomada
{"fala": "Então é só variar até seis? Não com zero em Culinária, a habilidade de cozinhar. O quarto diferente não tira nada. O quinto devolve tristeza.", "lugar": "cenario.casaDentro:fogao", "hora": [17.3, 17.35], "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "fogao@20,3"}, {"acao": "Emote:no", "palavra": "Não", "alvo": "camera"}, {"acao": "Making_Surface", "palavra": "Culinária", "alvo": "panela@20,3"}, {"acao": "Loot", "palavra": "quarto", "alvo": "lata@19.5,3.1", "pega": {"item": "Base.CannedTomatoOpen", "mao": "R"}}, {"acao": "Loot", "palavra": "nada", "alvo": "balcao@19.5,3.1", "larga": {"item": "Base.CannedTomatoOpen", "mao": "R", "onde": "balcao@19.5,3.1"}}, {"acao": "Making_Surface", "palavra": "quinto", "alvo": "panela@20,3"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "quarto", "numeros": ["0", "4", "5"], "nivel": "A"}], "objetos": [{"id": "movel.appliances_cooking_01_5", "onde": "parede@20,3"}, {"id": "objeto.cookingpotground", "onde": "fogao@20,3"}, {"id": "movel.fixtures_counters_01_45", "onde": "parede@19,3"}, {"id": "objeto.canopentomatoes", "onde": "balcao@19.5,3.1"}, {"id": "objeto.canopenpeas", "onde": "balcao@19.3,3.1", "estado": "vazia"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.1", "estado": "vazia"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.3", "estado": "cheia, a repetida que não entrou"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}, {"id": "zumbi.traje_mechanic_m", "onde": "fora@18,2", "estado": "bate na janela"}, {"id": "zumbi.traje_bathrobe_m", "onde": "fora@19,2", "estado": "chega e bate"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_cooking_boiling_ogg", "causa": "a panela ferve"}, {"id": "som.portas_e_janelas_thump1_wav", "causa": "o zumbi bate na janela"}], "derivados": [{"numero": "3", "motivo": "o que vem antes do quarto"}], "fato": {"ids": ["prato-limite-nivel"], "conta": "nível 0: 4º soma 0, 5º soma +5, mesmo diferentes"}, "transicao": {"tipo": "corte", "motivo": "passa um instante: o repolho também já entrou, são três na panela"}, "entra_de": "corte (ervilha, milho e repolho na panela)", "exemplo": {"tipo": "causa", "partes": [{"palavra": "variar", "onde": "animacao", "ve": "ele mexe a panela com os três que entraram"}, {"palavra": "quarto", "onde": "cena", "ve": "o tomate que ele pega e não vira", "id": "objeto.canopentomatoes"}, {"palavra": "quinto", "onde": "modal", "ve": "5: PIORA"}]}, "termos": [{"termo": "Culinária", "explica": "a habilidade de cozinhar", "mostra": "objeto.cookingpotground"}]}
```

### T7 · extra · o que fazer: pare no terceiro
| campo | decisão | motivo |
|---|---|---|
| fala | Na prática, com zero, ponha três diferentes e pare: quinze de tristeza a menos. | o passo que resolve, com o ganho |
| lugar | `cenario.casaDentro:fogao` · fogão (20, 3), balcão com o tomate (19, 3) | panela já com três |
| luz | 17 h 21 → 17 h 23; sol já posto, ainda claro; Lampião aceso na mesa a menos de 3 m, luz quente; boca acesa | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | mexe; pega a Lata de Tomate (Aberta) (direita), guarda na geladeira e volta à panela | o item da mão segue a ação |
| animação | `Making_Surface` → `Loot` em "três" → `animacao.s_walk` em "pare" → `Loot` em "quinze" → `animacao.s_walk` em "menos" | uma ação do jogo encadeada na outra, sem pausa |
| linha do tempo | 0–1 s: mexe a panela · 1–2 s: pega o tomate em "três"; modal −15 · 2–3 s: passa com a lata pela panela sem virar; zumbi estudante corre os olhos pela janela · 3–4 s: anda até a geladeira em "pare" · 4–5 s: guarda o tomate em "quinze" · 5–6,2 s: volta para a panela, alegre; a estudante segue andando | cada segundo com ação e fundo vivo |
| animais | nenhum bicho; fora: zumbi estudante passando | fundo vivo do jogo, skins variadas; ninguém entra na cozinha |
| objetos | `movel.appliances_cooking_01_5` (parede@20,3); `objeto.cookingpotground` (fogao@20,3); `movel.fixtures_counters_01_45` (parede@19,3); `objeto.canopenpeas` (balcao@19.3,3.1); `objeto.canopencorn` (balcao@19.1,3.1); `objeto.canopencorn` (balcao@19.1,3.3); `objeto.lantern_hurricane` (mesa@18.7,5.8); `movel.appliances_refrigeration_01_0` (parede@21,3); `objeto.canopentomatoes` (balcao@19.5,3.1); `zumbi.traje_student_f` (fora@18,2) | o que a ação usa e o que se move lá fora |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | médio de 3/4, panela no terço direito | rosto e panela |
| transição | corte: muda o enquadramento: ele de frente | corte com motivo (G4) |
| duração | 6,2 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_cooking_boiling_ogg`* (a panela ferve) | som só com causa (S1) |
| modal | B · Q.bloco "TRÊS DIFERENTES": tristeza "−15" (verde), entra em "três" | o ganho na tela |
| fato | `prato-limite-nivel` | nível 0: três diferentes somam −15 |

```tomada
{"fala": "Na prática, com zero, ponha três diferentes e pare: quinze de tristeza a menos.", "lugar": "cenario.casaDentro:fogao", "hora": [17.36, 17.38], "acoes": [{"acao": "Making_Surface", "de": 0, "alvo": "panela@20,3"}, {"acao": "Loot", "palavra": "três", "alvo": "lata@19.5,3.1", "pega": {"item": "Base.CannedTomatoOpen", "mao": "R"}}, {"acao": "animacao.s_walk", "palavra": "pare", "alvo": "geladeira@21,3"}, {"acao": "Loot", "palavra": "quinze", "alvo": "geladeira@21,3", "larga": {"item": "Base.CannedTomatoOpen", "mao": "R", "onde": "geladeira@21,3"}}, {"acao": "animacao.s_walk", "palavra": "menos", "alvo": "panela@20,3"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "três", "numeros": ["3", "15"], "nivel": "B"}], "objetos": [{"id": "movel.appliances_cooking_01_5", "onde": "parede@20,3"}, {"id": "objeto.cookingpotground", "onde": "fogao@20,3"}, {"id": "movel.fixtures_counters_01_45", "onde": "parede@19,3"}, {"id": "objeto.canopenpeas", "onde": "balcao@19.3,3.1", "estado": "vazia"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.1", "estado": "vazia"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.3", "estado": "cheia, a repetida que não entrou"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}, {"id": "movel.appliances_refrigeration_01_0", "onde": "parede@21,3"}, {"id": "objeto.canopentomatoes", "onde": "balcao@19.5,3.1", "estado": "ele leva para a geladeira"}, {"id": "zumbi.traje_student_f", "onde": "fora@18,2", "estado": "passa pela janela"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_cooking_boiling_ogg", "causa": "a panela ferve"}], "derivados": [], "fato": {"ids": ["prato-limite-nivel"], "conta": "nível 0: três diferentes somam −15"}, "transicao": {"tipo": "corte", "motivo": "muda o enquadramento: ele de frente"}, "entra_de": "corte", "exemplo": {"tipo": "causa", "partes": [{"palavra": "três", "onde": "animacao", "ve": "ele mexe a panela com os três ingredientes"}, {"palavra": "quinze", "onde": "modal", "ve": "três diferentes: tristeza −15"}]}, "reacoes": [{"tipo": "alegria", "palavra": "quinze"}]}
```

### T8 · extra · depois, o sal
| campo | decisão | motivo |
|---|---|---|
| fala | Depois, ponha Sal. Tempero não conta como ingrediente e tira dois de tristeza e dois de tédio. | passo seguinte: o que ainda dá para pôr |
| lugar | `cenario.casaDentro:fogao` · fogão (20, 3) | tempera na panela |
| luz | 17 h 24 → 17 h 27; sol já posto, ainda claro; Lampião aceso na mesa a menos de 3 m, luz quente; boca acesa | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | pega o Sal do balcão (direita), tempera, devolve e mexe | o item da mão segue a ação |
| animação | `Loot` em "ponha" → `Making_Surface` em "Sal" → `Loot` em "conta" → `Making_Surface` em "tristeza" | uma ação do jogo encadeada na outra, sem pausa |
| linha do tempo | 0–1 s: pega o sal em "ponha" · 1–2 s: salga a panela em "Sal" · 2–3 s: sacode o sal; zumbi de camiseta entra no quintal · 3–4 s: devolve o sal em "conta" · 4–5 s: mexe em "tristeza"; tristeza −2 · 5–6 s: mexe; tédio −2 · 6–7,3 s: mexe; o zumbi encosta na janela | cada segundo com ação e fundo vivo |
| animais | nenhum bicho; fora: zumbi de camiseta se aproximando da janela | fundo vivo do jogo, skins variadas; ninguém entra na cozinha |
| objetos | `movel.appliances_cooking_01_5` (parede@20,3); `objeto.cookingpotground` (fogao@20,3); `movel.fixtures_counters_01_45` (parede@19,3); `objeto.salt` (balcao@19.7,3.1); `objeto.lantern_hurricane` (mesa@18.7,5.8); `objeto.canopenpeas` (balcao@19.3,3.1); `objeto.canopencorn` (balcao@19.1,3.1); `objeto.canopencorn` (balcao@19.1,3.3); `zumbi.traje_generic02_m` (fora@19,2) | o que a ação usa e o que se move lá fora |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | fechado na mão e na panela | sal legível |
| transição | corte: muda o enquadramento: mão com o sal | corte com motivo (G4) |
| duração | 7,3 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`* (o sal cai na panela) | som só com causa (S1) |
| modal | B · Q.bloco "TEMPERO FORA DO LIMITE" em "Sal": tristeza "−2" em "tristeza" · tédio "−2" em "tédio" (verde) | dois ganhos lado a lado |
| fato | `prato-tempero` | uso 1 × 2 em tristeza e em tédio; uma vez por tempero |

```tomada
{"fala": "Depois, ponha Sal. Tempero não conta como ingrediente e tira dois de tristeza e dois de tédio.", "lugar": "cenario.casaDentro:fogao", "hora": [17.4, 17.45], "acoes": [{"acao": "Loot", "palavra": "ponha", "alvo": "sal@19.7,3.1", "pega": {"item": "Base.Salt", "mao": "R"}}, {"acao": "Making_Surface", "palavra": "Sal", "alvo": "panela@20,3"}, {"acao": "Loot", "palavra": "conta", "alvo": "balcao@19.7,3.1", "larga": {"item": "Base.Salt", "mao": "R", "onde": "balcao@19.7,3.1"}}, {"acao": "Making_Surface", "palavra": "tristeza", "alvo": "panela@20,3"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "sal", "numeros": ["2"], "nivel": "B"}], "objetos": [{"id": "movel.appliances_cooking_01_5", "onde": "parede@20,3"}, {"id": "objeto.cookingpotground", "onde": "fogao@20,3"}, {"id": "movel.fixtures_counters_01_45", "onde": "parede@19,3"}, {"id": "objeto.salt", "onde": "balcao@19.7,3.1"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}, {"id": "objeto.canopenpeas", "onde": "balcao@19.3,3.1", "estado": "vazia"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.1", "estado": "vazia"}, {"id": "objeto.canopencorn", "onde": "balcao@19.1,3.3", "estado": "cheia"}, {"id": "zumbi.traje_generic02_m", "onde": "fora@19,2", "estado": "se aproxima da janela"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "o sal cai na panela"}], "derivados": [], "fato": {"ids": ["prato-tempero"], "conta": "uso 1 × 2 em tristeza e em tédio; uma vez por tempero"}, "transicao": {"tipo": "corte", "motivo": "muda o enquadramento: mão com o sal"}, "entra_de": "corte", "exemplo": {"tipo": "causa", "partes": [{"palavra": "ponha", "onde": "cena", "ve": "o sal no balcão, que ele pega", "id": "objeto.salt"}, {"palavra": "Sal", "onde": "animacao", "ve": "ele salga a panela"}, {"palavra": "tristeza", "onde": "modal", "ve": "tristeza −2"}, {"palavra": "tédio", "onde": "modal", "ve": "tédio −2"}]}}
```

### T9 · fecho · regra prática
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: no começo, varie, pare no terceiro ingrediente e salgue o ensopado. | regra no imperativo; "ensopado" volta do gancho |
| lugar | `cenario.casaDentro:mesa` · mesa (18, 6) | o mesmo lugar da T0, com final bom |
| luz | 18 h 12 → 18 h 15; anoitecer de inverno; Lampião aceso na mesa | passou o tempo de cozinhar |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | chega com Colher (direita) e Tigela de Ensopado (esquerda); come, pousa a tigela e a colher e pega a Frigideira na mesa | o item da mão segue a ação |
| animação | `animacao.s_walk` → `Eat:2handbowl` em "varie" → `Loot` em "terceiro" → `Loot` em "salgue" → `Loot` em "ensopado" | uma ação do jogo encadeada na outra, sem pausa |
| linha do tempo | 0–1 s: traz a tigela do fogão para a mesa; três zumbis já rondam a janela · 1–2 s: colherada em "varie"; VARIE · 2–3 s: come, sorrindo; eles batem no vidro · 3–4 s: pousa a tigela em "terceiro"; PARE NO 3º · 4–4,6 s: larga a colher em "salgue"; PONHA SAL; pancada forte · 4,6–5,4 s: pega a Frigideira em "ensopado" e vira para a saída | cada segundo com ação e fundo vivo |
| animais | nenhum bicho; fora: carteiro, roupão e mecânico batendo na janela | fundo vivo do jogo, skins variadas; ninguém entra na cozinha |
| objetos | `movel.furniture_tables_high_01_8` (cozinha@18,6); `objeto.lantern_hurricane` (mesa@18.7,5.8); `objeto.bowlsoup_ground` (mesa@18.3,5.9); `objeto.fryingpan` (mesa@18.6,6.3); `zumbi.traje_postal_m` (fora@17,2); `zumbi.traje_bathrobe_f` (fora@18,2); `zumbi.traje_mechanic_m` (fora@19,2) | o que a ação usa e o que se move lá fora |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | médio de frente na mesa | compara com a T0 |
| transição | corte: passa o tempo de cozinhar; muda para a mesa | corte com motivo (G4) |
| duração | 5,4 s | palavras ÷ 2,6 + pausa |
| som | `som.itens_e_comida_pz_eating_wav`* (ele come); `som.portas_e_janelas_thump1_wav`* (o zumbi bate na janela) | som só com causa (S1) |
| modal | B · Q.bloco (lista) "VARIE" em "varie" · "PARE NO 3º" em "terceiro" · "PONHA SAL" em "salgue" (verde) | regra escrita, um passo por palavra |
| fato | `prato-limite-nivel`, `prato-tempero` | −15 dos três e −2 do sal |

```tomada
{"fala": "Resumindo: no começo, varie, pare no terceiro ingrediente e salgue o ensopado.", "lugar": "cenario.casaDentro:mesa", "hora": [18.2, 18.25], "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "mesa@18,6"}, {"acao": "Eat:2handbowl", "palavra": "varie", "alvo": "tigela na mão esquerda"}, {"acao": "Loot", "palavra": "terceiro", "alvo": "mesa@18.3,5.9", "larga": {"item": "Base.StewBowl", "mao": "L", "onde": "mesa@18.3,5.9"}}, {"acao": "Loot", "palavra": "salgue", "alvo": "mesa@18.4,6", "larga": {"item": "Base.Spoon", "mao": "R", "onde": "mesa@18.4,6"}}, {"acao": "Loot", "palavra": "ensopado", "alvo": "frigideira@18.6,6.3", "pega": {"item": "Base.Pan", "mao": "R"}}], "maos_inicio": {"R": "Base.Spoon", "L": "Base.StewBowl"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "varie", "numeros": ["3"], "nivel": "B"}], "objetos": [{"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@18,6"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.7,5.8", "estado": "aceso"}, {"id": "objeto.bowlsoup_ground", "onde": "mesa@18.3,5.9", "estado": "entra ao pousar"}, {"id": "objeto.fryingpan", "onde": "mesa@18.6,6.3", "estado": "ele pega no fim"}, {"id": "zumbi.traje_postal_m", "onde": "fora@17,2", "estado": "na janela"}, {"id": "zumbi.traje_bathrobe_f", "onde": "fora@18,2", "estado": "bate na janela"}, {"id": "zumbi.traje_mechanic_m", "onde": "fora@19,2", "estado": "na janela"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": false, "apagada": "desligou depois de servir"}], "sons": [{"id": "som.itens_e_comida_pz_eating_wav", "causa": "ele come"}, {"id": "som.portas_e_janelas_thump1_wav", "causa": "o zumbi bate na janela"}], "derivados": [], "fato": {"ids": ["prato-limite-nivel", "prato-tempero"], "conta": "−15 dos três e −2 do sal"}, "transicao": {"tipo": "corte", "motivo": "passa o tempo de cozinhar; muda para a mesa"}, "entra_de": "corte (o ensopado ficou pronto: serviu, desligou o fogão e limpou as latas da mesa)", "passagem": "o ensopado cozinha", "exemplo": {"tipo": "recap", "partes": [{"palavra": "varie", "onde": "modal", "ve": "VARIE"}, {"palavra": "terceiro", "onde": "modal", "ve": "PARE NO 3º"}, {"palavra": "salgue", "onde": "animacao", "ve": "joinha com o ensopado pronto"}]}, "reacoes": [{"tipo": "alegria", "palavra": "varie"}]}
```

### T10 · fecho · pergunta
| campo | decisão | motivo |
|---|---|---|
| fala | O que vai no seu ensopado? Manda pra quem só põe milho. | pergunta fácil e envio com a piada do gancho |
| lugar | `cenario.casaDentro:entrada` · caminho entre a porta da frente (13, 18) e o portão (14, 24) | espaço para recuar lutando e fechar o vídeo |
| luz | 18 h 18 → 18 h 21; anoitecer de inverno, lado de fora da casa; Lampião aceso dentro, na mesa | fim da janela de hora |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | Frigideira (direita) o tempo todo; a mão esquerda livre empurra e acena | o item da mão segue a ação |
| animação | `animacao.s_attack1hand01_crithit` → `animacao.s_attackfloor1hand` em "vai" → `animacao.s_walkbwdaim1hand` em "seu" → `animacao.s_attack1hand01_hitb` em "ensopado" → `animacao.s_attackfloor1hand` em "Manda" → `animacao.s_shove` em "quem" → `Emote:wavehi` em "milho" | uma ação do jogo encadeada na outra, sem pausa |
| linha do tempo | 0–1 s: golpe de Frigideira no primeiro zumbi (zumbi.02) no caminho; ele cai; outros entram pelo portão · 1–2 s: golpe no chão em "vai"; morre · 2–3 s: recua dois passos para a porta em "seu"; zumbi.08 avança · 3–4 s: golpe em "ensopado"; zumbi.08 cambaleia e cai · 4–5 s: golpe no chão em "Manda"; morre · 5–6 s: empurra o carteiro em "quem"; ele cai sobre o roupão · 6–7,2 s: já no vão da porta, horda a 3 tiles, acena em "milho"; câmera sobe e mostra o portão cheio | cada segundo com ação e fundo vivo |
| animais | nenhum bicho; horda na frente da casa: zumbi.02, zumbi.08, carteiro, roupão, caipira e policial, entrando pelo portão um atrás do outro | um por vez, recuando (Apocalipse: um zumbi por golpe) |
| objetos | `objeto.fryingpan` (mão direita); `zumbi.02` (caminho@13.5,22); `zumbi.08` (caminho@14,23); `zumbi.traje_postal_m` (caminho@13.5,23.5); `zumbi.traje_bathrobe_f` (portao@14,24); `zumbi.traje_redneck_m` (rua@13,25); `zumbi.traje_police_m` (rua@15,25) | o que a ação usa e o que se move lá fora |
| chão | caminho de concreto e grama do mapa | o do mapa |
| câmera | médio de 3/4 seguindo o recuo; sobe no fim e segura 1 s | último plano sobe (G6) |
| transição | corte: as pancadas o levam para fora | corte com motivo (G4) |
| duração | 7,2 s | três zumbis e o aceno |
| som | `som.zumbis_zombieimpact_wav`* (a frigideira acerta o zumbi); `som.zumbis_zombierand1_wav`* (os zumbis que avançam pelo portão) | som só com causa (S1) |
| modal | sem modal: pergunta ao público, sem dado novo | tela limpa para o comentário |
| fato | nenhum: fala sem dado do jogo | pergunta |

```tomada
{"fala": "O que vai no seu ensopado? Manda pra quem só põe milho.", "lugar": "cenario.casaDentro:entrada", "hora": [18.3, 18.35], "acoes": [{"acao": "animacao.s_attack1hand01_crithit", "de": 0, "alvo": "zumbi.02"}, {"acao": "animacao.s_attackfloor1hand", "palavra": "vai", "alvo": "zumbi.02"}, {"acao": "animacao.s_walkbwdaim1hand", "palavra": "seu", "alvo": "zumbi.08"}, {"acao": "animacao.s_attack1hand01_hitb", "palavra": "ensopado", "alvo": "zumbi.08"}, {"acao": "animacao.s_attackfloor1hand", "palavra": "Manda", "alvo": "zumbi.08"}, {"acao": "animacao.s_shove", "palavra": "quem", "alvo": "zumbi.traje_postal_m"}, {"acao": "Emote:wavehi", "palavra": "milho", "alvo": "camera"}], "maos_inicio": {"R": "Base.Pan", "L": null}, "quem": ["S", "zumbi.02", "zumbi.08"], "bicho_acao": null, "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [], "objetos": [{"id": "objeto.fryingpan", "onde": "mão direita"}, {"id": "zumbi.02", "onde": "caminho@13.5,22", "estado": "morre em 2 s"}, {"id": "zumbi.08", "onde": "caminho@14,23", "estado": "morre em 5 s"}, {"id": "zumbi.traje_postal_m", "onde": "caminho@13.5,23.5", "estado": "empurrado, cai"}, {"id": "zumbi.traje_bathrobe_f", "onde": "portao@14,24", "estado": "vem atrás"}, {"id": "zumbi.traje_redneck_m", "onde": "rua@13,25", "estado": "chega pelo portão"}, {"id": "zumbi.traje_police_m", "onde": "rua@15,25", "estado": "chega pelo portão"}], "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_5", "acesa": false, "apagada": "desligado desde a T9"}], "sons": [{"id": "som.zumbis_zombieimpact_wav", "causa": "a frigideira acerta o zumbi"}, {"id": "som.zumbis_zombierand1_wav", "causa": "os zumbis que avançam pelo portão"}], "derivados": [], "fato": {"ids": [], "conta": "pergunta"}, "transicao": {"tipo": "corte", "motivo": "as pancadas: ele sai para a frente da casa com a frigideira"}, "entra_de": "corte (saiu pela porta da frente com a frigideira)", "exemplo": "nenhum: pergunta ao público; a cena é o fecho em combate"}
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
- Careta (T0, T4, T5) e sorriso (T7, T9) são expressão além do jogo: não há clipe próprio.
- Montagem: zumbis atrás da janela (bater, passar), horda que anda pelo portão, queda e morte no golpe, câmera que mostra quintal e cozinha no mesmo quadro.
- T10: no jogo, quantos golpes a Frigideira leva para matar varia; a cena mostra golpe, queda e golpe no chão.
- T0: Triste aparece sozinho só se a tristeza passar de 20. Tigela única e quente dá menos que o prato inteiro; por isso a voz diz "comeu tudo".
- Níveis 1 e 2 de Culinária têm uma conta torta no código (o 5º ou o 6º diferente tira mais que 5). A voz fala só do zero.
- "Triste acima de 20" e os valores do prato são do código; testar no jogo não foi feito.
