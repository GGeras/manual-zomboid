---
ep: 64
tema: Cogumelo venenoso (sorteio, como saber e efeito)
responsavel: bruno
status: validado
nicho: Mata e sobrevivência
estacao: outono
build: B42.22
fatos: [cog-veneno-chance, cog-tipos-iguais, cog-veneno-sorteio, cog-nome, cog-herbalista-fontes, cog-veneno-efeito, cog-prato-caveira, col-nivel]
luz: manhã 8 h → 11 h 06, exterior; sol baixo filtrado pela copa, neblina que abre ao longo do vídeo; fogueira do acampamento acesa
acao: `Forage` (coletar no chão)
destaque: roxo; nível A em T0 (4 em 10) e T7 (a salada denuncia)
variacoes: objeto.mushroomgeneric4, objeto.mushroomgeneric5, objeto.mushroomgeneric7, objeto.gardenbasket_ground
tomadas: falas reescritas 22/12; cena viva 22/12 (a revisar)
---

# EP64 — Cogumelo venenoso: 4 em 10 · ROTEIRO v2

**Gancho:** "No começo, de cada dez vezes que você acha cogumelo, quatro vêm com veneno."
**Virada (capa):** a salada denuncia o veneno
**Regra prática:** leia a revista Sobrevivência na Natureza antes de comer cogumelo da mata.
**Duração:** 166 palavras ÷ 2,6 = 64 s de voz + pausas ≈ 73 s; 10 tomadas.
**Aviso:** tudo aqui é regra do videogame. A legenda das três redes diz que não vale para cogumelo de verdade.

## Por que este ângulo
- **EP21 já disse e fica fora:** Investigar Área e a tecla End, raio de busca, clima, agachar, onde cada coisa nasce, estação e foco. Dele só volta o Herbalista, que lá era uma frase.
- **Novo:** o veneno é sorteado por achado, a aparência não diz nada, o nível reduz mas nunca zera, a revista faz o papel do traço (a curva de 25% e 10% saiu da fala em 22/12 para caber a explicação) e o prato que você monta mostra a caveira.
- **EP65 (pratos evoluídos) é vizinho:** a salada entra só como detector; receita e bônus de prato ficam lá.

## Curva de retenção
Segundos do vídeo (abertura de 0 a 2 s), estimados por palavras ÷ 2,6, sem as pausas entre degraus.

| s | o que prende |
|---|---|
| 2,0 | **gancho**: de cada dez achados, 4 vêm com veneno |
| 7,4 | quebra de crença: olhar não ajuda |
| 13,2 | sorteio por achado |
| 19,7 | o perigo: Mal-estar e vida caindo |
| 26,6 | **laço**: como saber? |
| 31,2 | a resposta: revista ou traço |
| 38,9 | recompensa: a caveira, até nos guardados |
| 45,4 | **virada**: a salada denuncia o veneno |
| 53,1 | como diminuir o risco, que nunca zera |
| 60,0 | regra, pergunta e envio |
| 66,2 | fim da voz |

## Elenco do catálogo
`*` = não aprovado na Central em 22/12. `jogo:` = existe no jogo, falta trazer pelo pipeline.

| tipo | id | aprovado? | função |
|---|---|---|---|
| cenário | `cenario.floresta`* | não consta como aprovado na Central; em uso desde o EP36 | mata e acampamento (`floresta.cena.json`) |
| clima | `clima.neblina` | sim | manhã de neblina, só ao fundo |
| objeto | `objeto.mushroomgeneric1`, `objeto.mushroomgeneric4`, `objeto.mushroomgeneric5`, `objeto.mushroomgeneric7` | sim | os cogumelos no chão, no toco e na mesa |
| objeto | `objeto.mushroomgeneric1_hand`, `objeto.mushroomgeneric4_hand`, `objeto.mushroomgeneric5_hand` | sim | na mão |
| objeto | `objeto.gardenbasket_ground` | sim | cesta do vídeo |
| objeto | `objeto.bowlground` → `objeto.bowlsalad_ground` | sim | a salada da virada |
| objeto | `objeto.cookingpotforgedground`, `objeto.lantern_hurricane`, `objeto.mug_metal`, `objeto.axe_old` | sim | acampamento do mapa |
| objeto | `objeto.fogueira`* | não | fogueira do mapa |
| objeto | `objeto.survivalmag1` (mesa), `objeto.magazine` (mão) | não * (importado 22/12) | a revista |
| ícone | `jogo:SkullPoison` (`media/ui/SkullPoison.png`), `jogo:trait_herbalist_prof` | não existe no catálogo | caveira e traço |
| animação | `animacao.s_forage`, `animacao.s_lootlow`, `animacao.s_lootmid`, `animacao.s_read`, `animacao.s_making`, `animacao.s_idleeating1h_small`, `animacao.s_emotepainstomach` | sim | ações do jogo |
| animação | `animacao.s_emoteno`, `animacao.s_emoteshrug`, `animacao.s_thumbsup`, `animacao.s_emotewavehi` | sim | reações |
| animal | `animal.doe` | sim | mata viva |
| objeto | `objeto.handaxe_old` | sim | arma dele (machadinha) |
| zumbi | `zumbi.03`, `zumbi.07`, `zumbi.11`, `zumbi.traje_camper_m`, `zumbi.traje_hunter_m`, `zumbi.traje_redneck_m`, `zumbi.traje_ranger_f`, `zumbi.traje_farmer_f`, `zumbi.traje_hobbo_m` | sim | mortos na T0 e T9; os outros ao fundo |
| animação | `animacao.s_walk`, `animacao.s_walkaim1h`, `animacao.s_shove`, `animacao.s_attackfloor1hand`, `animacao.s_attack1hand01_crithit`, `animacao.s_attack1hand02_crithit`, `animacao.s_attack1hand03_crithit` | sim | andar e lutar |
| animação | `animacao.z_walk`, `animacao.z_hitdeath_headright`, `animacao.z_death`, `animacao.z_death_2` | sim | zumbis |
| som | `som.zumbis_zombiehit1_wav`, `som.zumbis_pz_female_zombie_death_01_wav` | não * | golpe e queda |
| efeito | `efeito.luz_fogueira` | sim | luz da fogueira |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`*, `som.agricultura_e_pesca_bushes1_ogg`*, `som.ambiente_e_clima_campfire_wav`*, `som.jogo_b42_player_reading_book_open_01_ogg`*, `som.jogo_b42_player_reading_book_page_flip_01_ogg`*, `som.itens_e_comida_pz_eating_wav`*, `som.itens_e_comida_pz_openbag_wav`* | nenhum som está aprovado | ambiente e ações |
| som | `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg` | não * (importado 22/12) | o cogumelo entra na tigela (ISAddItemInRecipe) |

## Identidade
- **Paleta:** verde-musgo e ocre de outono, neblina clara ao fundo (cor do jogo, sem tinta), roxo só no veneno.
- **Luz:** a neblina abre junto com a informação: fechada no gancho, quase fora de cena na salada e na Coleta.
- **Câmera:** baixa e perto do chão nas coletas; de cima na mesa.
- **Ação:** coletar no chão (`Forage`), com zumbis de skins diferentes na mata e luta no fecho.
- **Objeto-símbolo:** a cesta de cogumelos. **Arma:** `objeto.handaxe_old`, na mão na mata e encostada na mesa no acampamento.
- **Diferença do vizinho:** EP63 é oficina, ferro e laranja; EP65 é cozinha fechada, noite e vermelho. Aqui é mata aberta, manhã e roxo.

## Decupagem
### T0 · gancho · quatro em dez
| campo | decisão | motivo |
|---|---|---|
| fala | No começo, de cada dez vezes que você acha cogumelo, quatro vêm com veneno. | a perda com número e a situação: você achando cogumelo |
| lugar | `cenario.floresta`*, canteiro de cogumelos@20.4,28.2 | o assunto e o lugar no mesmo quadro |
| luz | 8 h 00 → 8 h 06; sol baixo filtrado pela copa, neblina leve só no fundo (véu até 20%) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | `objeto.handaxe_old` na direita (arma da mata); pega `objeto.mushroomgeneric1_hand` na esquerda | quem colhe na mata anda armado; a outra mão fica livre |
| animação | `animacao.s_attack1hand01_crithit` → `animacao.s_walk` → `Forage` em "vez" → `Loot:low` em "cogumelo" | derruba o zumbi e já coleta: perigo e assunto no mesmo plano |
| animais | nenhum animal; `zumbi.traje_camper_m` chega andando (`animacao.z_walk`) e cai (`animacao.z_hitdeath_headright`); ao fundo `zumbi.03` e `zumbi.traje_hunter_m` andando longe | mata viva e perigosa; o corpo fica no chão |
| objetos | `objeto.mushroomgeneric1` chão@20.4,29; `objeto.mushroomgeneric4` chão@20,29.4; `vegetacao.f_bushes_1_102` chão@21.9,29.36; `vegetacao.d_floorleaves_1_11` chão@20.9,28.4 | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | folhas secas e terra com grama | piso real do mapa |
| câmera | abre do alto e desce até o médio: a mata inteira, depois o cogumelo na mão | tipo diferente da tomada anterior |
| transição | corte (da abertura) | troca com motivo |
| duração | 5,4 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* a tomada toda; `som.zumbis_zombiehit1_wav`* o golpe; `som.agricultura_e_pesca_bushes1_ogg`* a mão afasta as folhas | cada som no quadro da ação |
| modal | A · `Q.bloco`: NO COMEÇO · dez cogumelos em duas linhas de 5, quatro ficam roxos com caveira · contador 0 → 4 EM 10 em "quatro" | entra na palavra |
| fato | cog-veneno-chance | 10 + (10 − 0) × 3 = 40% |
| linha do tempo | 0–1 s: o campista zumbi chega andando e leva o golpe de machadinha; 1–2 s: cai, ele dá um passo e vira para o canteiro; 2–3 s: agacha e procura; 3–4 s: colhe o cogumelo em "cogumelo"; 4–5,4 s: levanta olhando o achado, modal conta até 4 em 10; ao fundo, sempre, dois zumbis andando longe | nenhum segundo sem ação |

```tomada
{"fala": "No começo, de cada dez vezes que você acha cogumelo, quatro vêm com veneno.",
 "lugar": "cenario.floresta:canteiro de cogumelos@20.4,28.2",
 "hora": [8, 8.1],
 "acoes": [{"acao": "animacao.s_attack1hand01_crithit", "alvo": "zumbi.traje_camper_m"}, {"acao": "animacao.s_walk", "alvo": "cogumelo@20.4,29"}, {"acao": "Forage", "palavra": "vez", "alvo": "cogumelo@20.4,29"}, {"acao": "Loot:low", "palavra": "cogumelo", "alvo": "cogumelo@20.4,29", "pega": {"item": "objeto.mushroomgeneric1_hand", "mao": "L"}}],
 "maos_inicio": {"R": "objeto.handaxe_old", "L": null},
 "quem": ["S", "zumbi.traje_camper_m"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto-desce", "excecao": null},
 "modais": [{"palavra": "quatro", "numeros": [4, 10], "nivel": "A"}],
 "objetos": [{"id": "objeto.mushroomgeneric1", "onde": "chão@20.4,29"}, {"id": "objeto.mushroomgeneric4", "onde": "chão@20,29.4"}, {"id": "vegetacao.f_bushes_1_102", "onde": "chão@21.9,29.36"}, {"id": "vegetacao.d_floorleaves_1_11", "onde": "chão@20.9,28.4"}, {"id": "zumbi.03", "onde": "chão@27,24", "estado": "ao fundo, andando entre as árvores"}, {"id": "zumbi.traje_hunter_m", "onde": "chão@14,23", "estado": "ao fundo, andando para o outro lado"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda"}, {"id": "som.agricultura_e_pesca_bushes1_ogg", "causa": "a mão afasta as folhas no contato do s_forage"}, {"id": "som.zumbis_zombiehit1_wav", "causa": "a lâmina da machadinha acerta o zumbi"}],
 "entra_de": "abertura",
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "cogumelo", "onde": "cena", "ve": "o cogumelo do canteiro que ele colhe logo depois de derrubar o zumbi", "id": "objeto.mushroomgeneric1"}, {"palavra": "quatro", "onde": "modal", "ve": "contador de 0 a 4 em 10: quatro dos dez achados ficam roxos com caveira"}]}}
```

### T1 · fácil · olhar não ajuda
| campo | decisão | motivo |
|---|---|---|
| fala | E olhar não ajuda. Os sete tipos de cogumelo da mata têm o mesmo risco. | primeira dúvida do novato: dá para ver qual é? |
| lugar | `cenario.floresta`*, beira do toco@21,33 | o assunto e o lugar no mesmo quadro |
| luz | 8 h 12 → 8 h 18; sol baixo filtrado pela copa, neblina leve só no fundo (véu até 20%) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | `objeto.handaxe_old` na direita; `objeto.mushroomgeneric1_hand` na esquerda, pousa no toco e pega `objeto.mushroomgeneric4_hand` | compara os tipos com as mãos |
| animação | `animacao.s_walk` → `Loot:low` em "tipos" → `Loot:low` em "mesmo" | anda até o toco, pousa e compara |
| animais | nenhum animal; `zumbi.07` andando longe (`animacao.z_walk`) | fundo vivo sem disputar o toco |
| objetos | `objeto.mushroomgeneric1` toco@20.8,33.8 (o que ele pousa); `objeto.mushroomgeneric4` toco@21.1,33.8; `objeto.mushroomgeneric5` toco@20.9,34.1; `objeto.mushroomgeneric7` toco@21.2,34.1; `vegetacao.e_stumps_JUMBOXL_11` chão@21,34 | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra com folhas | piso real do mapa |
| câmera | perto, item e mãos em destaque: os cogumelos lado a lado no toco | tipo diferente da tomada anterior |
| transição | corte: anda até o toco | troca com motivo |
| duração | 5,8 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda | no quadro da ação |
| modal | B · `Q.bloco`: 7 TIPOS · MESMO RISCO (linhas de 4 e 3 ícones) em "sete" | entra na palavra |
| fato | cog-tipos-iguais | sem conta |
| linha do tempo | 0–1,5 s: anda até o toco com o cogumelo; 1,5–3 s: agacha e pousa ao lado dos outros; 3–4,5 s: pega outro tipo em "mesmo", modal dos 7; 4,5–5,8 s: levanta com ele e olha; ao fundo um zumbi anda entre as árvores | a comparação é a ação |

```tomada
{"fala": "E olhar não ajuda. Os sete tipos de cogumelo da mata têm o mesmo risco.",
 "lugar": "cenario.floresta:beira do toco@21,33",
 "hora": [8.2, 8.3],
 "acoes": [{"acao": "animacao.s_walk", "alvo": "toco@20.8,33.8"}, {"acao": "Loot:low", "palavra": "tipos", "alvo": "toco@20.8,33.8", "larga": {"item": "objeto.mushroomgeneric1_hand", "mao": "L", "onde": "toco@20.8,33.8"}}, {"acao": "Loot:low", "palavra": "mesmo", "alvo": "toco@21.1,33.8", "pega": {"item": "objeto.mushroomgeneric4_hand", "mao": "L"}}],
 "maos_inicio": {"R": "objeto.handaxe_old", "L": "objeto.mushroomgeneric1_hand"},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "sete", "numeros": [7], "nivel": "B"}],
 "objetos": [{"id": "objeto.mushroomgeneric1", "onde": "toco@20.8,33.8", "estado": "o que ele pousa"}, {"id": "objeto.mushroomgeneric4", "onde": "toco@21.1,33.8"}, {"id": "objeto.mushroomgeneric5", "onde": "toco@20.9,34.1"}, {"id": "objeto.mushroomgeneric7", "onde": "toco@21.2,34.1"}, {"id": "vegetacao.e_stumps_JUMBOXL_11", "onde": "chão@21,34"}, {"id": "zumbi.07", "onde": "chão@30,30", "estado": "ao fundo, andando entre as árvores"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "olhar", "onde": "cena", "ve": "pousa um cogumelo no toco e pega outro bem diferente: olhar não separa", "id": "objeto.mushroomgeneric4"}, {"palavra": "sete", "onde": "modal", "ve": "os 7 ícones acendem juntos, com o mesmo risco"}]}}
```

### T2 · fácil · sorteio a cada achado
| campo | decisão | motivo |
|---|---|---|
| fala | Isso porque o jogo sorteia o veneno a cada achado. O mesmo tipo pode ser bom ou venenoso. | responde o porquê: o sorteio |
| lugar | `cenario.floresta`*, outro canteiro@8.5,16.1 | o assunto e o lugar no mesmo quadro |
| luz | 8 h 36 → 8 h 42; sol baixo filtrado pela copa, neblina leve só no fundo (véu até 20%) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | `objeto.handaxe_old` na direita; pega `objeto.mushroomgeneric1_hand`, guarda, pega `objeto.mushroomgeneric4_hand` na esquerda | dois achados, dois sorteios |
| animação | `Forage` → `Loot:low` em "achado" → `Loot:mid` em "mesmo" → `animacao.s_walk` → `Loot:low` em "venenoso" | acha, guarda, anda e acha outro |
| animais | `animal.doe` ao fundo, pastando; `zumbi.traje_redneck_m` andando longe (`animacao.z_walk`) | mata viva; sem cobrir com modal |
| objetos | `objeto.mushroomgeneric1` chão@8.5,15.3; `vegetacao.d_plants_1_26` chão@6.1,15.94; `vegetacao.arvore_dogwood_muda` chão@8,14.6 | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | folhas e terra | piso real do mapa |
| câmera | médio, de perfil, na altura do peito: ele agachado, cogumelo entre as mãos | tipo diferente da tomada anterior |
| transição | corte: outro canteiro, meia hora depois | troca com motivo |
| duração | 6,5 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda; `som.agricultura_e_pesca_bushes1_ogg`* a mão afasta as folhas no contato do s_forage | no quadro da ação |
| modal | B · `Q.bloco`: MESMO TIPO: BOM (verde, em "bom") · VENENOSO (roxo, em "venenoso") | entra na palavra |
| fato | cog-veneno-sorteio | sem conta |
| linha do tempo | 0–1 s: procura no canteiro; 1–2 s: colhe em "achado"; 2–3 s: guarda; 3–4 s: passo até o outro; 4–5,5 s: colhe o segundo, modal BOM; 5,5–6,5 s: olha o segundo, modal VENENOSO; ao fundo corça pastando e zumbi andando longe | sorteio repetido à vista |

```tomada
{"fala": "Isso porque o jogo sorteia o veneno a cada achado. O mesmo tipo pode ser bom ou venenoso.",
 "lugar": "cenario.floresta:outro canteiro@8.5,16.1",
 "hora": [8.6, 8.7],
 "acoes": [{"acao": "Forage", "alvo": "cogumelo@8.5,15.3"}, {"acao": "Loot:low", "palavra": "achado", "alvo": "cogumelo@8.5,15.3", "pega": {"item": "objeto.mushroomgeneric1_hand", "mao": "L"}}, {"acao": "Loot:mid", "palavra": "mesmo", "alvo": "-", "larga": {"item": "objeto.mushroomgeneric1_hand", "mao": "L", "onde": "inventário (some no fim do clipe)"}}, {"acao": "animacao.s_walk", "palavra": "tipo", "alvo": "cogumelo@9.3,15.8"}, {"acao": "Loot:low", "palavra": "venenoso", "alvo": "cogumelo@9.3,15.8", "pega": {"item": "objeto.mushroomgeneric4_hand", "mao": "L"}}],
 "maos_inicio": {"R": "objeto.handaxe_old", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "bom", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.mushroomgeneric1", "onde": "chão@8.5,15.3"}, {"id": "vegetacao.d_plants_1_26", "onde": "chão@6.1,15.94"}, {"id": "vegetacao.arvore_dogwood_muda", "onde": "chão@8,14.6"}, {"id": "objeto.mushroomgeneric4", "onde": "chão@9.3,15.8"}, {"id": "zumbi.traje_redneck_m", "onde": "chão@16,10", "estado": "ao fundo, andando entre as árvores"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda"}, {"id": "som.agricultura_e_pesca_bushes1_ogg", "causa": "a mão afasta as folhas no contato do s_forage"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "achado", "onde": "animacao", "ve": "ele acha um, guarda e acha outro: cada achado é um sorteio"}, {"palavra": "bom", "onde": "modal", "ve": "o ícone do cogumelo com BOM, verde"}, {"palavra": "venenoso", "onde": "modal", "ve": "o mesmo ícone com a caveira, roxo"}]}}
```

### T3 · médio · o que o veneno faz
| campo | decisão | motivo |
|---|---|---|
| fala | E se comer um com bastante veneno? Aparece o Mal-estar, um aviso de doença, e sua vida cai. | por que o risco importa, sem número |
| lugar | `cenario.floresta`*, beira do tronco@17.8,24.2 | o assunto e o lugar no mesmo quadro |
| luz | 9 h 00 → 9 h 15; sol filtrado; fogueira a 2,5 m | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | `objeto.handaxe_old` na direita; `objeto.mushroomgeneric1_hand` na esquerda (o que ele acabou de colher); come | a arma continua na mão principal |
| animação | `Eat:eatsmall` em "comer" → `animacao.s_emotepainstomach` em "Mal-estar" → `animacao.s_walk` em "vida" | come, sente a barriga e procura o acampamento |
| animais | nenhum animal; `zumbi.11` andando longe (`animacao.z_walk`) | fundo vivo; ninguém chega perto dele nesta tomada |
| objetos | `vegetacao.e_stumps_JUMBOXXL_8` chão@17,25; `objeto.axe_old` chão@16,24; `objeto.fogueira`* chão@19,22 (acesa) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra com folhas | piso real do mapa |
| câmera | perto: rosto, peito e a mão na barriga, de frente | tipo diferente da tomada anterior |
| transição | corte: ele junto ao tronco, com o cogumelo na mão | troca com motivo |
| duração | 6,9 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.itens_e_comida_pz_eating_wav`* a mordida | no quadro da ação |
| modal | B · `Q.bloco`: VENENO → MAL-ESTAR → VIDA CAINDO (barra sem escala) em "Mal-estar" | entra na palavra |
| fato | cog-veneno-efeito | sem número na fala: depende da força sorteada e da porção |
| linha do tempo | 0–1 s: leva o cogumelo à boca; 1–3 s: come em "comer"; 3–5 s: mão na barriga em "Mal-estar", modal entra; 5–6,9 s: sai andando devagar para a fogueira enquanto a barra de vida desce na modal; ao fundo zumbi andando longe | causa e efeito sem pausa |

```tomada
{"fala": "E se comer um com bastante veneno? Aparece o Mal-estar, um aviso de doença, e sua vida cai.",
 "lugar": "cenario.floresta:beira do tronco@17.8,24.2",
 "hora": [9, 9.25],
 "acoes": [{"acao": "Eat:eatsmall", "palavra": "comer", "alvo": "-", "larga": {"item": "objeto.mushroomgeneric1_hand", "mao": "L", "onde": "comido (some na boca, no fim do clipe)"}}, {"acao": "animacao.s_emotepainstomach", "palavra": "Mal-estar", "alvo": "camera"}, {"acao": "animacao.s_walk", "palavra": "vida", "alvo": "fogueira@19,22"}],
 "maos_inicio": {"R": "objeto.handaxe_old", "L": "objeto.mushroomgeneric1_hand"},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "Mal-estar", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "vegetacao.e_stumps_JUMBOXXL_8", "onde": "chão@17,25"}, {"id": "objeto.axe_old", "onde": "chão@16,24"}, {"id": "objeto.fogueira", "onde": "chão@19,22", "estado": "acesa"}, {"id": "zumbi.11", "onde": "chão@28,31", "estado": "ao fundo, andando entre as árvores"}],
 "fontes": [{"id": "objeto.fogueira", "acesa": true}],
 "passagem": "o enjoo leva um tempo: minutos dentro da tomada",
 "sons": [{"id": "som.itens_e_comida_pz_eating_wav", "causa": "a mordida"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "comer", "onde": "animacao", "ve": "come o cogumelo"}, {"palavra": "Mal-estar", "onde": "animacao", "ve": "dobra o corpo com a mão na barriga e sai andando devagar"}, {"palavra": "vida", "onde": "modal", "ve": "a barra de vida, sem escala, desce"}]},
 "termos": [{"termo": "Mal-estar", "explica": "um aviso de doença", "mostra": "modal"}]}
```

### T4 · médio · nome sem resposta
| campo | decisão | motivo |
|---|---|---|
| fala | Então, como saber qual é qual? Seu inventário mostra só Cogumelo Desconhecido. | o problema: a tela não entrega a resposta |
| lugar | `cenario.floresta`*, mesa do acampamento@20,18.2 | o assunto e o lugar no mesmo quadro |
| luz | 9 h 18 → 9 h 24; sol de lado na mesa, neblina só ao fundo | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | chega com `objeto.handaxe_old` na direita e encosta na mesa; pega `objeto.mushroomgeneric1_hand` na esquerda e põe na cesta | no acampamento ele larga a arma ao alcance |
| animação | `animacao.s_walk` → `Loot` em "saber" → `Loot` em "inventário" → `Loot` em "Desconhecido" | chega, larga a machadinha, pega o cogumelo e guarda na cesta |
| animais | nenhum animal; `zumbi.traje_farmer_f` andando longe (`animacao.z_walk`) | fundo vivo |
| objetos | `objeto.survivalmag1` mesa@20.9,17.2; `objeto.mushroomgeneric1` mesa@20.4,17.2; `objeto.gardenbasket_ground` mesa@20.1,16.8; `objeto.mug_metal` mesa@21.2,16.8; `objeto.lantern_hurricane` mesa@20.6,16.8 (apagado: é dia) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | médio, de perfil, na altura do peito: ele atrás da mesa, cogumelo na frente | tipo diferente da tomada anterior |
| transição | corte: foi até a mesa | troca com motivo |
| duração | 4,6 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda | no quadro da ação |
| modal | C · `Q.bloco`: COGUMELO DESCONHECIDO em "Desconhecido" | entra na palavra |
| fato | cog-nome | sem conta |
| linha do tempo | 0–1 s: anda até a mesa; 1–2 s: encosta a machadinha em "saber"; 2–3 s: pega o cogumelo em "inventário"; 3–4,6 s: olha e põe na cesta, modal DESCONHECIDO; ao fundo zumbi andando longe | a dúvida aparece com as mãos ocupadas |

```tomada
{"fala": "Então, como saber qual é qual? Seu inventário mostra só Cogumelo Desconhecido.",
 "lugar": "cenario.floresta:mesa do acampamento@20,18.2",
 "hora": [9.3, 9.4],
 "acoes": [{"acao": "animacao.s_walk", "alvo": "mesa@20,18.2"}, {"acao": "Loot", "palavra": "saber", "alvo": "chão@21.6,17.8", "larga": {"item": "objeto.handaxe_old", "mao": "R", "onde": "chão@21.6,17.8"}}, {"acao": "Loot", "palavra": "inventário", "alvo": "mesa@20.4,17.2", "pega": {"item": "objeto.mushroomgeneric1_hand", "mao": "L"}}, {"acao": "Loot", "palavra": "Desconhecido", "alvo": "cesta@20.1,16.8", "larga": {"item": "objeto.mushroomgeneric1_hand", "mao": "L", "onde": "cesta@20.1,16.8"}}],
 "maos_inicio": {"R": "objeto.handaxe_old", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "Desconhecido", "numeros": [], "nivel": "C"}],
 "objetos": [{"id": "objeto.survivalmag1", "onde": "mesa@20.9,17.2"}, {"id": "objeto.mushroomgeneric1", "onde": "mesa@20.4,17.2"}, {"id": "objeto.gardenbasket_ground", "onde": "mesa@20.1,16.8"}, {"id": "objeto.mug_metal", "onde": "mesa@21.2,16.8"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@20.6,16.8", "estado": "apagado: é dia"}, {"id": "objeto.handaxe_old", "onde": "chão@21.6,17.8", "estado": "o que ele encosta na mesa"}, {"id": "zumbi.traje_farmer_f", "onde": "chão@29,9", "estado": "ao fundo, andando entre as árvores"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda"}],
 "entra_de": "corte",
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "é dia"}],
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "como", "onde": "animacao", "ve": "pega o cogumelo da mesa e olha: não dá para saber"}, {"palavra": "Desconhecido", "onde": "modal", "ve": "o nome que o jogo mostra, com o ícone do cogumelo"}]}}
```

### T5 · médio · revista ou Herbalista
| campo | decisão | motivo |
|---|---|---|
| fala | Para descobrir, leia a Revista: Sobrevivência na Natureza. Ou, ao criar o personagem, escolha o traço Herbalista, uma qualidade dele. | a solução, com onde e o que é o traço; não diz que são as únicas fontes |
| lugar | `cenario.floresta`*, mesa do acampamento@20,18.2 | o assunto e o lugar no mesmo quadro |
| luz | 9 h 30 → 9 h 48; sol de lado na mesa | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | pega `objeto.survivalmag1` da mesa com a esquerda (modelo de mão do jogo: Magazine) | item pousado antes do gesto |
| animação | `Loot` em "descobrir" → `Read:book` em "Revista" | o jogo usa Read:book e a revista na mão secundária (ISReadABook) |
| animais | nenhum animal; `zumbi.traje_hobbo_m` andando longe (`animacao.z_walk`) | fundo vivo enquanto ele lê |
| objetos | `objeto.mug_metal` mesa@21.2,16.8; `objeto.survivalmag1` mesa@20.9,17.2; `objeto.mushroomgeneric1` mesa@20.4,17.2; `objeto.gardenbasket_ground` mesa@20.1,16.8; `objeto.lantern_hurricane` mesa@20.6,16.8 (apagado: é dia) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | perto, item e mãos em destaque: a revista aberta, a capa legível | tipo diferente da tomada anterior |
| transição | mistura: da dúvida para a revista | troca com motivo |
| duração | 7,7 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.jogo_b42_player_reading_book_open_01_ogg`* abre a revista; `som.jogo_b42_player_reading_book_page_flip_01_ogg`* vira a página | no quadro da ação |
| modal | B · `Q.bloco`: REVISTA · ou · TRAÇO HERBALISTA (cada parte na sua palavra) em "Revista" | entra na palavra |
| fato | cog-herbalista-fontes, cog-nome | sem conta |
| linha do tempo | 0–1 s: estende a mão à revista; 1–2,5 s: pega e abre em "Revista", modal entra; 2,5–5 s: lê; 5–6,5 s: vira a página enquanto entra TRAÇO HERBALISTA; 6,5–7,7 s: segue lendo; ao fundo zumbi andando longe e folhas | leitura é a ação do jogo |

```tomada
{"fala": "Para descobrir, leia a Revista: Sobrevivência na Natureza. Ou, ao criar o personagem, escolha o traço Herbalista, uma qualidade dele.",
 "lugar": "cenario.floresta:mesa do acampamento@20,18.2",
 "hora": [9.5, 9.8],
 "acoes": [{"acao": "Loot", "palavra": "descobrir", "alvo": "mesa@20.9,17.2", "pega": {"item": "objeto.magazine", "mao": "L"}}, {"acao": "Read:book", "palavra": "Revista", "alvo": "-"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "Revista", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.mug_metal", "onde": "mesa@21.2,16.8"}, {"id": "objeto.survivalmag1", "onde": "mesa@20.9,17.2"}, {"id": "objeto.mushroomgeneric1", "onde": "mesa@20.4,17.2"}, {"id": "objeto.gardenbasket_ground", "onde": "mesa@20.1,16.8"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@20.6,16.8", "estado": "apagado: é dia"}, {"id": "objeto.handaxe_old", "onde": "chão@21.6,17.8"}, {"id": "zumbi.traje_hobbo_m", "onde": "chão@9,12", "estado": "ao fundo, andando entre as árvores"}],
 "sons": [{"id": "som.jogo_b42_player_reading_book_open_01_ogg", "causa": "abre a revista"}, {"id": "som.jogo_b42_player_reading_book_page_flip_01_ogg", "causa": "vira a página"}],
 "entra_de": "T4.fim",
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "é dia"}],
 "exemplo": {"tipo": "termo", "partes": [{"palavra": "Revista", "onde": "animacao", "ve": "abre a revista e lê"}, {"palavra": "traço", "onde": "modal", "ve": "o ícone do traço Herbalista"}]},
 "termos": [{"termo": "traço", "explica": "uma qualidade dele", "mostra": "modal"}, {"termo": "Herbalista", "explica": "uma qualidade dele", "mostra": "modal"}]}
```

### T6 · médio · caveira no nome
| campo | decisão | motivo |
|---|---|---|
| fala | Aí o venenoso ganha o nome Cogumelo Venenoso e uma caveira. Vale até para os já guardados. | o que muda na tela depois de saber, inclusive no que já estava na cesta |
| lugar | `cenario.floresta`*, mesa do acampamento@20,18.2 | o assunto e o lugar no mesmo quadro |
| luz | 9 h 54 → 10 h 00; sol de lado na mesa | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | revista já na mesa; tira `objeto.mushroomgeneric4_hand` da cesta com a esquerda e devolve | item pousado antes do gesto |
| animação | `Loot` em "venenoso" (tira da cesta) → `Loot` em "guardados" (devolve); reação do kit: decepcao em "caveira" | tira da cesta o que já estava lá e se surpreende (o modelo do jogo não tem pálpebra: reação de cabeça e peito) |
| animais | nenhum animal; `zumbi.traje_ranger_f` andando longe (`animacao.z_walk`) | fundo vivo |
| objetos | `objeto.gardenbasket_ground` mesa@20.1,16.8; `objeto.survivalmag1` mesa@20.9,17.2 (fechada); `objeto.mushroomgeneric1` mesa@20.4,17.2; `objeto.lantern_hurricane` mesa@20.6,16.8 (apagado: é dia) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | do alto, parado: a mesa de cima: cesta, revista e a mão | tipo diferente da tomada anterior |
| transição | corte: alguns minutos depois, a revista pousada | troca com motivo |
| duração | 6,5 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.itens_e_comida_pz_openbag_wav`* a mão entra na cesta | no quadro da ação |
| modal | B · `Q.bloco`: COGUMELO DESCONHECIDO → COGUMELO VENENOSO, com caveira em "caveira" | entra na palavra |
| fato | cog-nome | sem conta |
| linha do tempo | 0–1 s: leva a mão à cesta; 1–2,5 s: tira o cogumelo em "venenoso"; 2,5–4 s: segura, o nome muda na modal com a caveira; 4–5,5 s: devolve em "guardados"; 5,5–6,5 s: solta e recolhe a mão; ao fundo um zumbi cruza a mata | o que já estava guardado muda |

```tomada
{"fala": "Aí o venenoso ganha o nome Cogumelo Venenoso e uma caveira. Vale até para os já guardados.",
 "lugar": "cenario.floresta:mesa do acampamento@20,18.2",
 "hora": [9.9, 10],
 "acoes": [{"acao": "Loot", "palavra": "venenoso", "alvo": "cesta@20.1,16.8", "pega": {"item": "objeto.mushroomgeneric4_hand", "mao": "L"}}, {"acao": "Loot", "palavra": "guardados", "alvo": "cesta@20.1,16.8", "larga": {"item": "objeto.mushroomgeneric4_hand", "mao": "L", "onde": "cesta@20.1,16.8"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": null},
 "modais": [{"palavra": "caveira", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.gardenbasket_ground", "onde": "mesa@20.1,16.8"}, {"id": "objeto.survivalmag1", "onde": "mesa@20.9,17.2", "estado": "fechada"}, {"id": "objeto.mushroomgeneric1", "onde": "mesa@20.4,17.2"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@20.6,16.8", "estado": "apagado: é dia"}, {"id": "objeto.handaxe_old", "onde": "chão@21.6,17.8"}, {"id": "zumbi.traje_ranger_f", "onde": "chão@30,14", "estado": "ao fundo, andando entre as árvores"}],
 "sons": [{"id": "som.itens_e_comida_pz_openbag_wav", "causa": "a mão entra na cesta"}],
 "entra_de": "corte",
 "reacoes": [{"tipo": "decepcao", "palavra": "caveira"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "é dia"}],
 "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "caveira", "onde": "modal", "ve": "o nome muda de Cogumelo Desconhecido para Cogumelo Venenoso, com caveira"}, {"palavra": "guardados", "onde": "cena", "ve": "o cogumelo que já estava na cesta", "id": "objeto.mushroomgeneric4_hand"}]}}
```

### T7 · extra · a salada denuncia
| campo | decisão | motivo |
|---|---|---|
| fala | Sem revista nem traço? Monte uma salada com o cogumelo numa tigela. Se aparecer uma caveira na salada, não coma. | virada: saída para quem não tem o conhecimento; o que fazer passo a passo |
| lugar | `cenario.floresta`*, mesa do acampamento@20,18.2 | o assunto e o lugar no mesmo quadro |
| luz | 10 h 36 → 10 h 48; sol de lado na mesa, neblina quase fora | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | pega `objeto.mushroomgeneric5_hand` da mesa com a direita; põe na tigela | item pousado antes do gesto |
| animação | `animacao.s_walk` → `Loot` em "revista" → `Craft` em "salada" → `animacao.s_emoteno` em "não"; reação do kit: nojo em "caveira" | chega à mesa, monta o prato e recusa |
| animais | nenhum animal; `zumbi.03` ao longe, andando na direção do acampamento (`animacao.z_walk`) | prepara o fecho sem chegar perto |
| objetos | `objeto.bowlground` mesa@20.8,17.2 (vira `objeto.bowlsalad_ground` em "salada"); `objeto.mushroomgeneric5` mesa@20.4,17.2; `objeto.gardenbasket_ground` mesa@20.1,16.8; `objeto.lantern_hurricane` mesa@20.6,16.8 (apagado: é dia) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | perto, item e mãos em destaque: a tigela e as mãos; em "caveira", aproximação curta enquanto o rosto recua | tipo diferente da tomada anterior |
| transição | corte: volta à mesa | troca com motivo |
| duração | 7,7 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg` o cogumelo entra na tigela | no quadro da ação |
| modal | A · `Q.bloco`: TIGELA + COGUMELO → SALADA em "salada" · caveira em "caveira" · NÃO COMA | entra na palavra |
| fato | cog-prato-caveira | isKnownPoison do prato compara addedPoisonBy com o seu nome |
| linha do tempo | 0–1 s: passo até a mesa; 1–2 s: pega o cogumelo em "revista"; 2–5 s: monta a salada, modal TIGELA + COGUMELO; 5–6,5 s: caveira, o rosto recua; 6,5–7,7 s: nega em "não", mão longe da tigela; ao fundo zumbi vindo devagar, ainda longe | monta, vê e recusa |

```tomada
{"fala": "Sem revista nem traço? Monte uma salada com o cogumelo numa tigela. Se aparecer uma caveira na salada, não coma.",
 "lugar": "cenario.floresta:mesa do acampamento@20,18.2",
 "hora": [10.6, 10.8],
 "acoes": [{"acao": "animacao.s_walk", "alvo": "mesa@20,18.2"}, {"acao": "Loot", "palavra": "revista", "alvo": "mesa@20.4,17.2", "pega": {"item": "objeto.mushroomgeneric5_hand", "mao": "R"}}, {"acao": "Craft", "palavra": "salada", "alvo": "tigela@20.8,17.2", "larga": {"item": "objeto.mushroomgeneric5_hand", "mao": "R", "onde": "tigela@20.8,17.2"}}, {"acao": "animacao.s_emoteno", "palavra": "não", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "salada", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "objeto.bowlground", "onde": "mesa@20.8,17.2", "estado": "vira `objeto.bowlsalad_ground` em \"salada\""}, {"id": "objeto.mushroomgeneric5", "onde": "mesa@20.4,17.2"}, {"id": "objeto.gardenbasket_ground", "onde": "mesa@20.1,16.8"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@20.6,16.8", "estado": "apagado: é dia"}, {"id": "objeto.handaxe_old", "onde": "chão@21.6,17.8"}, {"id": "zumbi.03", "onde": "chão@27,12", "estado": "ao fundo, andando para o acampamento, a mais de 8 m"}],
 "sons": [{"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "o cogumelo entra na tigela"}],
 "entra_de": "corte",
 "reacoes": [{"tipo": "nojo", "palavra": "caveira"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "é dia"}],
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "salada", "onde": "cena", "ve": "o cogumelo entra na tigela e ela vira salada", "id": "objeto.bowlground"}, {"palavra": "caveira", "onde": "modal", "ve": "a caveira aparece no ícone da salada"}]}}
```

### T8 · extra · menos veneno, nunca zero
| campo | decisão | motivo |
|---|---|---|
| fala | Para achar menos veneno, suba a Coleta, a habilidade de procurar na mata. Mas o risco nunca zera. | como diminuir o risco, com o termo explicado e o limite |
| lugar | `cenario.floresta`*, clareira@20.5,20.2 | o assunto e o lugar no mesmo quadro |
| luz | 10 h 51 → 10 h 57; sol filtrado, neblina quase fora; fogueira acesa a 2,3 m | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | direita vazia; colhe `objeto.mushroomgeneric4_hand` na esquerda, põe na cesta e retoma `objeto.handaxe_old` na direita | colhe e se prepara para o que vem |
| animação | `Forage` → `Loot:low` em "Coleta" → `animacao.s_walk` em "mata" → `Loot` em "risco" → `Loot:low` em "nunca" | coletar é o que sobe a Coleta |
| animais | nenhum animal; `zumbi.traje_hunter_m` e `zumbi.traje_redneck_m` vindo devagar (`animacao.z_walk`), a mais de 6 m | o perigo se aproxima para o fecho |
| objetos | `objeto.gardenbasket_ground` mesa@20.1,16.8; `objeto.fogueira`* chão@19,22 (acesa); `objeto.cookingpotforgedground` chão@20,22.9; `objeto.lantern_hurricane` mesa@20.6,16.8 (apagado: é dia) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | do alto, parado: o acampamento inteiro com ele no centro, de frente | tipo diferente da tomada anterior |
| transição | corte: volta ao acampamento | troca com motivo |
| duração | 6,9 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_campfire_wav`* a fogueira acesa | no quadro da ação |
| modal | C · `Q.bloco`: COLETA · PROCURAR NA MATA em "Coleta" | entra na palavra |
| fato | col-nivel, cog-veneno-chance | subir a Coleta reduz a chance, que nunca zera |
| linha do tempo | 0–1,5 s: procura na clareira; 1,5–2,5 s: colhe em "Coleta", modal entra; 2,5–3,8 s: leva à mesa; 3,8–5 s: põe na cesta; 5–6,9 s: pega a machadinha em "nunca" e vira para os dois zumbis que chegam | ação real e ponte para o fecho |

```tomada
{"fala": "Para achar menos veneno, suba a Coleta, a habilidade de procurar na mata. Mas o risco nunca zera.",
 "lugar": "cenario.floresta:clareira@20.5,20.2",
 "hora": [10.85, 10.95],
 "acoes": [{"acao": "Forage", "alvo": "cogumelo@21.2,21.5"}, {"acao": "Loot:low", "palavra": "Coleta", "alvo": "cogumelo@21.2,21.5", "pega": {"item": "objeto.mushroomgeneric4_hand", "mao": "L"}}, {"acao": "animacao.s_walk", "palavra": "mata", "alvo": "mesa@20,18.2"}, {"acao": "Loot", "palavra": "risco", "alvo": "cesta@20.1,16.8", "larga": {"item": "objeto.mushroomgeneric4_hand", "mao": "L", "onde": "cesta@20.1,16.8"}}, {"acao": "Loot:low", "palavra": "nunca", "alvo": "chão@21.6,17.8", "pega": {"item": "objeto.handaxe_old", "mao": "R"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": null},
 "modais": [{"palavra": "Coleta", "numeros": [], "nivel": "C"}],
 "objetos": [{"id": "objeto.gardenbasket_ground", "onde": "mesa@20.1,16.8"}, {"id": "objeto.fogueira", "onde": "chão@19,22", "estado": "acesa"}, {"id": "objeto.cookingpotforgedground", "onde": "chão@20,22.9"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@20.6,16.8", "estado": "apagado: é dia"}, {"id": "objeto.mushroomgeneric4", "onde": "chão@21.2,21.5"}, {"id": "objeto.handaxe_old", "onde": "chão@21.6,17.8"}, {"id": "zumbi.traje_hunter_m", "onde": "chão@28,16", "estado": "ao fundo, andando para o acampamento, a mais de 6 m"}, {"id": "zumbi.traje_redneck_m", "onde": "chão@27,27", "estado": "ao fundo, andando para o acampamento, a mais de 6 m"}],
 "fontes": [{"id": "objeto.fogueira", "acesa": true}, {"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "é dia"}],
 "sons": [{"id": "som.ambiente_e_clima_campfire_wav", "causa": "a fogueira acesa"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "termo", "partes": [{"palavra": "Coleta", "onde": "modal", "ve": "o nome da habilidade entra com o ícone do cogumelo"}, {"palavra": "mata", "onde": "cena", "ve": "a cesta com o que ele achou na mata", "id": "objeto.gardenbasket_ground"}, {"palavra": "nunca", "onde": "animacao", "ve": "mesmo colhendo ele pega a arma de volta: o risco continua"}]},
 "termos": [{"termo": "Coleta", "explica": "a habilidade de procurar na mata", "mostra": "modal"}]}
```

### T9 · fecho · regra e envio
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: leia a revista antes de comer cogumelo. Você arriscaria? Manda pra quem come sem olhar. | resumo com a palavra do gancho, pergunta e envio |
| lugar | `cenario.floresta`*, clareira@22.5,20.8 | o assunto e o lugar no mesmo quadro |
| luz | 11 h 00 → 11 h 06; sol alto filtrado, fogueira acesa | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | `objeto.handaxe_old` na direita, até o fim | a arma que ele pegou no fim da anterior |
| animação | `animacao.s_attack1hand02_crithit` → `animacao.s_walkaim1h` em "leia" → `animacao.s_shove` em "antes" → `animacao.s_attackfloor1hand` em "cogumelo" → `animacao.s_attack1hand03_crithit` em "arriscaria" → `animacao.s_emotewavehi` em "Manda" | mata um por vez recuando; só acena com o perto já caído |
| animais | nenhum animal; `zumbi.traje_hunter_m`, `zumbi.traje_redneck_m` e `zumbi.traje_ranger_f` chegam um por vez (`animacao.z_walk`) e caem (`animacao.z_hitdeath_headright`, `animacao.z_death`, `animacao.z_death_2`); `zumbi.11` e `zumbi.traje_hobbo_m` longe | três skins perto, duas ao fundo |
| objetos | `objeto.gardenbasket_ground` mesa@20.1,16.8; `objeto.survivalmag1` mesa@20.9,17.2 (fechada); `objeto.fogueira`* chão@19,22 (acesa) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | sobe e abre até o lugar inteiro: ele recuando, os corpos e o acampamento cercado de mata | tipo diferente da tomada anterior |
| transição | corte: os zumbis chegaram ao acampamento | troca com motivo |
| duração | 6,2 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* a tomada toda; `som.zumbis_zombiehit1_wav`* cada golpe; `som.zumbis_pz_female_zombie_death_01_wav`* a última queda | cada som no quadro da ação |
| modal | C · `Q.bloco`: LEIA ANTES DE COMER em "revista" | entra na palavra |
| fato | cog-herbalista-fontes | sem conta |
| linha do tempo | 0–1 s: golpe no primeiro, que cai; 1–1,7 s: passo para trás; 1,7–2,5 s: empurra o segundo, que vai ao chão; 2,5–3,3 s: golpe no chão; 3,3–3,8 s: recua; 3,8–4,7 s: golpe no terceiro em "arriscaria", cai; 4,7–6,2 s: acena em "Manda" com os três no chão e os outros dois ainda longe; revista e cesta visíveis na mesa | um zumbi por golpe, um por vez |

```tomada
{"fala": "Resumindo: leia a revista antes de comer cogumelo. Você arriscaria? Manda pra quem come sem olhar.",
 "lugar": "cenario.floresta:clareira@22.5,20.8",
 "hora": [11, 11.1],
 "acoes": [{"acao": "animacao.s_attack1hand02_crithit", "alvo": "zumbi.traje_hunter_m"}, {"acao": "animacao.s_walkaim1h", "palavra": "leia", "alvo": "mesa@20,18.2"}, {"acao": "animacao.s_shove", "palavra": "antes", "alvo": "zumbi.traje_redneck_m"}, {"acao": "animacao.s_attackfloor1hand", "palavra": "cogumelo", "alvo": "zumbi.traje_redneck_m"}, {"acao": "animacao.s_attack1hand03_crithit", "palavra": "arriscaria", "alvo": "zumbi.traje_ranger_f"}, {"acao": "animacao.s_emotewavehi", "palavra": "Manda", "alvo": "camera"}],
 "maos_inicio": {"R": "objeto.handaxe_old", "L": null},
 "quem": ["S", "zumbi.traje_hunter_m", "zumbi.traje_redneck_m", "zumbi.traje_ranger_f"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "sobe", "excecao": null},
 "modais": [{"palavra": "revista", "numeros": [], "nivel": "C"}],
 "objetos": [{"id": "objeto.gardenbasket_ground", "onde": "mesa@20.1,16.8"}, {"id": "objeto.survivalmag1", "onde": "mesa@20.9,17.2", "estado": "fechada"}, {"id": "objeto.fogueira", "onde": "chão@19,22", "estado": "acesa"}, {"id": "zumbi.11", "onde": "chão@31,17", "estado": "ao fundo, andando, a mais de 8 m"}, {"id": "zumbi.traje_hobbo_m", "onde": "chão@30,27", "estado": "ao fundo, andando, a mais de 8 m"}],
 "fontes": [{"id": "objeto.fogueira", "acesa": true}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda"}, {"id": "som.zumbis_zombiehit1_wav", "causa": "a lâmina da machadinha acerta o zumbi"}, {"id": "som.zumbis_pz_female_zombie_death_01_wav", "causa": "a zumbi guarda-florestal cai morta"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "recap", "partes": [{"palavra": "revista", "onde": "cena", "id": "objeto.survivalmag1", "ve": "a revista já lida, na mesa"}, {"palavra": "cogumelo", "onde": "cena", "id": "objeto.gardenbasket_ground", "ve": "a cesta de cogumelos ao lado"}]}}
```

## Modais
Todas com `Q.bloco` (ícone + título). Máximo de 2 nível A: T0 e T7.

| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| T0 | quatro | `Q.bloco` | NO COMEÇO · dez cogumelos em duas linhas de 5, quatro ficam roxos com caveira · contador 0 → 4 EM 10 | `Item_MushroomGeneric1` + `jogo:SkullPoison` | roxo #C77DFF | A |
| T1 | sete | `Q.bloco` | 7 TIPOS · MESMO RISCO (linhas de 4 e 3 ícones) | `Item_MushroomGeneric1` a `Item_MushroomGeneric7` | osso | B |
| T2 | bom | `Q.bloco` | MESMO TIPO: BOM (verde) · VENENOSO (roxo, em "venenoso") | `Item_MushroomGeneric1` + `jogo:SkullPoison` | verde / roxo | B |
| T3 | Mal-estar | `Q.bloco` | VENENO → MAL-ESTAR → VIDA CAINDO (barra sem escala) | `Mood_Nauseous` + `Status_InjuredMajor` | roxo → vermelho | B |
| T4 | Desconhecido | `Q.bloco` | COGUMELO DESCONHECIDO | `Item_MushroomGeneric1` | osso | C |
| T5 | Revista | `Q.bloco` | REVISTA · ou · TRAÇO HERBALISTA (cada parte na sua palavra) | `Item_Magazine_Survival1` + `jogo:trait_herbalist_prof` | roxo | B |
| T6 | caveira | `Q.bloco` | COGUMELO DESCONHECIDO → COGUMELO VENENOSO | `Item_MushroomGeneric4` + `jogo:SkullPoison` | roxo | B |
| T7 | salada | `Q.bloco` | TIGELA + COGUMELO → SALADA, caveira em "caveira" · NÃO COMA | `Item_Bowl` + `Item_MushroomGeneric5` + `jogo:SkullPoison` | roxo | A |
| T8 | Coleta | `Q.bloco` | COLETA · PROCURAR NA MATA | `Item_MushroomGeneric1` | osso | C |
| T9 | revista | `Q.bloco` | LEIA ANTES DE COMER | `Item_Magazine_Survival1` | verde | C |

## Capa
- **Título:** linha 1 `A SALADA MOSTRA`, linha 2 `O VENENO`.
- **Pose:** rosto recuado, olhando a tigela que segura; o cogumelo na outra mão.
- **Item na mão:** `objeto.bowlsalad_ground` e `objeto.mushroomgeneric4_hand`.
- **Ícones:** `Item_MushroomGeneric1`, `Item_MushroomGeneric5`, caveira do jogo, `Mood_Nauseous`.
- **Chip:** `4 EM 10`. Grupo PRATO, 1º de 3, roxo `#C77DFF`.

## Textos por rede
**Instagram**
```text
De cada dez vezes que um iniciante acha cogumelo no Project Zomboid, quatro vêm com veneno. E olhar não ajuda.

▪ O veneno é sorteado a cada achado: 40% no começo, 25% com Coleta 5, 10% com Coleta 10
▪ Os 7 cogumelos da mata têm chance igual
▪ Traço Herbalista ou a Revista: Sobrevivência na Natureza mostram a caveira, até nos já guardados
▪ Faça uma salada com ele: se tiver veneno, a caveira aparece no prato (e o prato fica com o veneno)

Você já passou mal por causa de cogumelo no jogo?
Salva e manda pra quem joga com você.

Isto é só a regra do videogame. Nunca use para cogumelo de verdade.
Tierlists e Comunidade no nosso site: link na bio.
Canal de fã, sem ligação com a The Indie Stone.
#projectzomboid #zomboid #pzdicas #build42 #sobrevivencia
```
**TikTok**
```text
Começou agora? 4 em cada 10 cogumelos têm veneno. Você comeria? Vale só no jogo, nunca na vida real.
Tierlists e Comunidade: manualzomboid.site
Canal de fã, sem ligação com a The Indie Stone.
#projectzomboid #zomboid #pzdicas #iniciante
```
**YouTube**
```text
Título: Como saber se o cogumelo é venenoso: Coleta para iniciantes (B42)

No começo, 4 em cada 10 cogumelos achados têm veneno.
1. O veneno é sorteado a cada achado
2. Os 7 tipos têm chance igual
3. Herbalista ou a Revista: Sobrevivência na Natureza mostram a caveira
4. Um com muito veneno dá mal-estar e a vida começa a cair
5. Na salada que você monta, a caveira aparece

Isto é só a regra do videogame. Nunca use para cogumelo de verdade.
Inscreva-se para mais dicas. Jogo: https://projectzomboid.com
Canal de fã, sem ligação com a The Indie Stone.
#projectzomboid #zomboid #pzdicas #shorts
```

## Voz (ElevenLabs)
[curioso] No começo, de cada dez vezes que você acha cogumelo, quatro vêm com veneno.

[calmo] E olhar não ajuda. Os sete tipos de cogumelo da mata têm o mesmo risco.
Isso porque o jogo sorteia o veneno a cada achado. O mesmo tipo pode ser bom ou venenoso.

[sério] E se comer um com bastante veneno? Aparece o Mal-estar, um aviso de doença, e sua vida cai.
Então, como saber qual é qual? Seu inventário mostra só Cogumelo Desconhecido.

[confiante] Para descobrir, leia a Revista: Sobrevivência na Natureza. Ou, ao criar o personagem, escolha o traço Herbalista, uma qualidade dele.
Aí o venenoso ganha o nome Cogumelo Venenoso e uma caveira. Vale até para os já guardados.
Sem revista nem traço? Monte uma salada com o cogumelo numa tigela. Se aparecer uma caveira na salada, não coma.
Para achar menos veneno, suba a Coleta, a habilidade de procurar na mata. Mas o risco nunca zera.

[animado] Resumindo: leia a revista antes de comer cogumelo. Você arriscaria? Manda pra quem come sem olhar.

## Ideias para outros vídeos
- A curva da Coleta: 40% no começo, 25% no nível 5 e 10% no nível 10 (`cog-veneno-chance`).
- Passou mal? Capim-limão tira 12 de veneno e 12 de enjoo (`cog-capim-limao`), e cozinhar não resolve (`cog-cozinhar`).
- As frutas silvestres seguem a mesma regra? (conferir `Berries.lua` por tipo.)
- Tudo o que a Revista: Sobrevivência na Natureza ensina além do veneno.
- Estômago de Ferro × Estômago Fraco: metade ou dobro do veneno.

## Pendências
- **Kit (montagem):** recuo de frente para o zumbi (andar para trás, T9), zumbi que chega, apanha, cai e fica no chão (T0, T9), empurrão que derruba + golpe no chão, e zumbis de fundo andando sozinhos.
- **Teste no jogo:** a caveira na salada (T7) está confirmada só por leitura do código (`EvolvedRecipe.addPoison` + `IsoGameCharacter.isKnownPoison`). Se o teste falhar, T7 sai e a virada passa para T6 (a revista revela o que já estava guardado).
- Trazer pelo pipeline: `objeto.survivalmag1`, `objeto.magazine`, `jogo:SkullPoison`, `jogo:trait_herbalist_prof` e `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`.
- `cenario_para.py "Coleta"` não achou cenário adaptado; lugar definido pela pauta. O nicho do cabeçalho é o que o Jose já marcou para `floresta`.
- Fora do mapa, pôr na montagem: cogumelos do toco (T1), o 2º cogumelo do chão (T0), cesta, tigela e revista. Em T2 a muda e o cogumelo do mapa dividem o mesmo ladrilho: separar como na ficha.
