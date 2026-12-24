---
ep: 64
tema: Cogumelo venenoso (sorteio, como saber e efeito)
responsavel: bruno
status: validado
nicho: Mata e sobrevivência
estacao: outono
build: B42.22
fatos: [cog-veneno-chance, cog-tipos-iguais, cog-veneno-sorteio, cog-nome, cog-herbalista-fontes, cog-veneno-efeito, cog-prato-caveira, col-xp-achado, cog-fruto-veneno]
luz: manhã 8 h → 10 h, exterior; sol baixo de lado, filtrado pela copa, só sombra 3D; neblina no fundo que abre ao longo do vídeo; fogueira do acampamento acesa
acao: `Forage` (coletar no chão)
destaque: roxo; nível A em T0 (4 em 10) e T7 (a salada denuncia)
variacoes: objeto.mushroomgeneric4, objeto.mushroomgeneric5, objeto.mushroomgeneric7, objeto.gardenbasket_ground
tomadas: aprovadas 24/12 (revisor)
---

# EP64 — Cogumelo venenoso: 4 em 10 · ROTEIRO v4

**Gancho:** "No começo, de cada dez vezes que você acha cogumelo, quatro vêm com veneno."
**Virada (capa):** a salada denuncia o veneno
**Regra prática:** leia a revista Sobrevivência na Natureza antes de comer cogumelo da mata.
**Duração:** 199 palavras; voz provisória com as pausas + 2 s de abertura; 11 tomadas.
**Aviso:** tudo aqui é regra do videogame. A legenda das três redes diz que não vale para cogumelo de verdade.

## Por que este ângulo
- **EP21 já disse e fica fora:** Investigar Área e a tecla End, raio de busca, clima, agachar, onde cada coisa nasce, estação, foco. O traço Herbalista volta aqui só no fim, com a profissão e o outro traço que também revelam o veneno (pedido do Bruno, 24/12).
- **Novo:** o veneno é sorteado por achado, a aparência não diz nada, a revista mostra o venenoso e onde ela aparece, o prato que você monta mostra a caveira, e a Coleta reduz mas nunca zera.
- **EP65 (pratos evoluídos) é vizinho:** a salada entra só como detector; receita e bônus de prato ficam lá.

## Curva de retenção
Segundos do vídeo (abertura de 0 a 2 s), medidos na voz provisória.

| s | o que prende |
|---|---|
| 2,0 | **gancho**: de cada dez achados, 4 vêm com veneno |
| 8,6 | quebra de crença: olhar não ajuda |
| 14,2 | o porquê: sorteio a cada achado |
| 20,4 | o perigo: Mal-estar e vida caindo |
| 27,7 | **laço**: como saber? |
| 34,9 | a resposta: a revista e onde achar |
| 43,6 | recompensa: a caveira, até nos guardados |
| 51,0 | **virada**: a salada denuncia o veneno |
| 58,6 | como diminuir o risco, que nunca zera |
| 67,4 | quem já começa sabendo, com cogumelo e baga |
| 80,0 | regra, pergunta e envio |
| 87,2 | fim da voz |

## Elenco do catálogo
`*` = não aprovado na Central em 22/12. `jogo:` = desenho do jogo que não é item do catálogo.

| tipo | id | aprovado? | função |
|---|---|---|---|
| cenário | `cenario.floresta`* | não consta como aprovado na Central; em uso desde o EP36 | mata e acampamento (`floresta.cena.json`) |
| clima | `clima.neblina` | sim | manhã de neblina, só ao fundo |
| objeto | `objeto.mushroomgeneric1`, `objeto.mushroomgeneric4`, `objeto.mushroomgeneric5`, `objeto.mushroomgeneric7` | sim | os cogumelos no chão, no toco e na mesa |
| objeto | `objeto.mushroomgeneric1_hand`, `objeto.mushroomgeneric4_hand` | sim | na mão |
| objeto | `objeto.gardenbasket_ground` | sim | cesta do vídeo |
| objeto | `objeto.bowlground` → `objeto.bowlsalad_ground` | sim | a salada da virada |
| objeto | `objeto.lantern_hurricane`, `objeto.mug_metal`, `objeto.axe_old` | sim | acampamento do mapa |
| objeto | `objeto.fogueira`* | não | fogueira do mapa |
| objeto | `objeto.survivalmag1`* (mesa), `objeto.magazine`* (mão) | não (importados 22/12) | a revista |
| objeto | `objeto.hollyberries_ground`* | não | a baga venenosa (azevinho), no pé e na mão (T9) |
| vegetação | `vegetacao.arvore_americanholly_muda`* | não | o pé de azevinho (T9) |
| ícone | `profession_parkranger2`, `trait_herbalist`, `trait_wildernessknowledge`, `Item_HollyBerries` (`projeto/assets/items/`) | já no projeto | profissão, traços e baga (T9) |
| roupa | `Hat_Beany`, `Jumper_PoloNeck`, `Vest_Hunting_Orange`, `Trousers_Denim`, `Shoes_HikingBoots` | peças do jogo (Touca, Suéter - Gola Alta, Colete de Caça - Laranja, Jeans, Botas de Trilha) | `EP.visual.itens`, um conjunto só |
| ícone | `jogo:SkullPoison` (`projeto/assets/ui-jogo/saude/SkullPoison.png`) | já no projeto, fora do catálogo | caveira |
| vegetação | `vegetacao.f_bushes_1_102`, `vegetacao.d_plants_1_26`, `vegetacao.arvore_dogwood_muda`, `vegetacao.e_stumps_JUMBOXL_11`, `vegetacao.e_stumps_JUMBOXXL_8`, `vegetacao.d_floorleaves_1_11` | sim | mata do mapa |
| animação | `animacao.s_forage`, `animacao.s_lootlow`, `animacao.s_lootmid`, `animacao.s_read`, `animacao.s_making`, `animacao.s_idleeating1hand`, `animacao.s_emotepainstomach` | sim | ações do jogo |
| animação | `animacao.s_emoteno`, `animacao.s_emotewavehi` | sim | reações |
| animal | `animal.rabbit` | sim | mata viva ao lado (T2) |
| efeito | `efeito.luz_fogueira` | sim | luz da fogueira |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`*, `som.agricultura_e_pesca_bushes1_ogg`*, `som.jogo_b42_player_reading_book_page_flip_01_ogg`*, `som.itens_e_comida_pz_eating_wav`*, `som.itens_e_comida_pz_openbag_wav`* | nenhum som está aprovado | ambiente e ações |
| som | `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`* | não (importado 22/12) | o cogumelo entra na tigela (ISAddItemInRecipe) |

## Identidade
- **Paleta:** verde-musgo e ocre de outono, neblina clara ao fundo (cor do jogo, sem tinta), roxo só no veneno, verde na revista; o colete laranja separa o personagem da mata.
- **Luz:** a neblina abre junto com a informação: fechada no gancho, quase fora de cena na salada e na Coleta. Sol de lado, de 15° a 40° de altura.
- **Câmera:** baixa e perto do chão nas coletas; de cima na mesa.
- **Ação:** coletar no chão (`Forage`), uma ação clara por tomada, sem luta e sem zumbi.
- **Objeto-símbolo:** a cesta de cogumelos. Mãos livres: quem colhe usa a mão, e a fala não cita arma.
- **Diferença do vizinho:** EP63 é oficina, ferro e laranja; EP65 é cozinha fechada, noite e vermelho. Aqui é mata aberta, manhã e roxo.

## Decupagem
### T0 · gancho · quatro em dez
| campo | decisão | motivo |
|---|---|---|
| fala | No começo, de cada dez vezes que você acha cogumelo, quatro vêm com veneno. | a perda com número e a situação: você achando cogumelo |
| lugar | `cenario.floresta`*, canteiro de cogumelos@20.4,28.2 | o assunto e o lugar no mesmo quadro |
| luz | 8 h 00 → 8 h 03; sol baixo de lado, filtrado pela copa; só sombra 3D; neblina leve só no fundo (véu até 20%) | a hora só avança; o sol fica entre 15° e 40°, de lado para a câmera |
| roupa | touca, suéter de gola alta claro, colete de caça laranja, jeans e botas de trilha, com terra e folha nos joelhos; sem mochila | roupa por cenário: manhã fria de outono na mata; igual no vídeo inteiro |
| mão | as duas livres; pega `objeto.mushroomgeneric1_hand` na direita | a mão que toca o chão no clipe do jogo é a direita |
| animação | `Forage` → `Loot:low` em "cogumelo" | uma ação só: procura no chão e colhe; as duas são agachadas, sem salto de pose |
| animais | nenhum animal nem zumbi; névoa e mato em movimento | nada disputa a mão no cogumelo |
| objetos | `objeto.mushroomgeneric1` chão@20.4,29; `objeto.mushroomgeneric4` chão@20,29.4; `vegetacao.f_bushes_1_102` chão@22.7,27.4; `vegetacao.d_floorleaves_1_11` chão@20.9,28.4; `vegetacao.e_stumps_JUMBOXXL_8` chão@17,25 (ao fundo) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | folhas secas e terra com grama | piso real do mapa |
| câmera | abre mais longe e desce até perto: ele na mata, depois agachado com a mão no cogumelo | tipo diferente da tomada anterior |
| transição | corte: da abertura para o canteiro, já com ele procurando no chão | troca com motivo |
| duração | 6,6 s | medido na voz provisória, com a pausa |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda; `som.agricultura_e_pesca_bushes1_ogg`* a mão afasta as folhas no contato do s_forage | cada som no quadro da ação |
| modal | A · `Q.bloco` em "quatro": NO COMEÇO, A CADA 10 ACHADOS (os dez cogumelos em "dez") · quatro ficam roxos com caveira em "quatro" · contador 0 → 4 COM VENENO | cada peça entra na sua palavra |
| fato | cog-veneno-chance | 10 + (10 − 0) × 3 = 40%, ou 4 em 10, com Coleta 0 |
| linha do tempo | 0–3,2 s: agachado, afasta as folhas e procura; 3,2–5,4 s: colhe em "cogumelo" e sobe a mão com ele; em "quatro" a modal conta até 4 em 10; névoa passando na mata | a mão começa a mexer no primeiro quadro |

```tomada
{"fala": "No começo, de cada dez vezes que você acha cogumelo, quatro vêm com veneno.",
 "lugar": "cenario.floresta:canteiro de cogumelos@20.4,28.2",
 "hora": [8, 8.05],
 "acoes": [{"acao": "Forage", "alvo": "cogumelo@20.4,29"}, {"acao": "Loot:low", "palavra": "cogumelo", "alvo": "cogumelo@20.4,29", "pega": {"item": "objeto.mushroomgeneric1_hand", "mao": "R"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto-desce", "excecao": null},
 "modais": [{"palavra": "quatro", "numeros": [4, 10], "nivel": "A"}],
 "objetos": [{"id": "objeto.mushroomgeneric1", "onde": "chão@20.4,29"}, {"id": "objeto.mushroomgeneric4", "onde": "chão@20,29.4"}, {"id": "vegetacao.f_bushes_1_102", "onde": "chão@22.7,27.4"}, {"id": "vegetacao.d_floorleaves_1_11", "onde": "chão@20.9,28.4"}, {"id": "vegetacao.e_stumps_JUMBOXXL_8", "onde": "chão@17,25", "estado": "ao fundo"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda", "ambiente": true}, {"id": "som.agricultura_e_pesca_bushes1_ogg", "causa": "a mão afasta as folhas no contato do s_forage"}],
 "entra_de": "abertura",
 "transicao": {"tipo": "corte", "motivo": "da abertura para o canteiro, já com ele procurando no chão"},
 "fato": {"ids": ["cog-veneno-chance"], "conta": "10 + (10 − 0) × 3 = 40%, ou 4 em 10, com Coleta 0"},
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "cogumelo", "onde": "cena", "ve": "o cogumelo do canteiro que ele colhe", "id": "objeto.mushroomgeneric1"}, {"palavra": "quatro", "onde": "modal", "ve": "contador de 0 a 4 em 10: quatro dos dez achados ficam roxos com caveira"}]}}
```

### T1 · fácil · olhar não ajuda
| campo | decisão | motivo |
|---|---|---|
| fala | E olhar não ajuda. Os sete tipos de cogumelo da mata têm o mesmo risco. | primeira dúvida do novato: dá para ver qual é? |
| lugar | `cenario.floresta`*, beira do toco, a 5 m do canteiro@21.18,33.5 | o assunto e o lugar no mesmo quadro |
| luz | 8 h 06 → 8 h 09; sol baixo de lado, filtrado pela copa; só sombra 3D; neblina leve só no fundo (véu até 20%) | a hora só avança; o sol fica entre 15° e 40°, de lado para a câmera |
| roupa | touca, suéter de gola alta claro, colete de caça laranja, jeans e botas de trilha, com terra e folha nos joelhos; sem mochila | roupa por cenário: manhã fria de outono na mata; igual no vídeo inteiro |
| mão | `objeto.mushroomgeneric1_hand` na esquerda, pousa no toco; pega `objeto.mushroomgeneric4_hand` com a mesma mão | troca um pelo outro na mesma mão: a comparação fica clara |
| animação | `Loot` em "olhar" → `Loot` em "tipos" | uma ação: troca um cogumelo pelo outro, de pé ao lado do toco, curvado sobre ele |
| animais | nenhum animal; copas e mato no vento | fundo vivo sem disputar o toco |
| objetos | `objeto.mushroomgeneric1` toco@20.93,33.8 (o que ele pousa); `objeto.mushroomgeneric4` toco@21.11,33.73; `objeto.mushroomgeneric5` toco@20.9,34.1; `objeto.mushroomgeneric7` toco@21.2,34.1; `vegetacao.e_stumps_JUMBOXL_11` chão@21,34 | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra com folhas | piso real do mapa |
| câmera | perto, item e mãos em destaque: os cogumelos lado a lado no toco | tipo diferente da tomada anterior |
| transição | corte: muda o lugar: chega ao toco, a 5 m do canteiro, com o mesmo cogumelo na mão | troca com motivo |
| duração | 5,6 s | medido na voz provisória, com a pausa |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda | cada som no quadro da ação |
| modal | B · `Q.bloco` em "sete": 7 TIPOS DE COGUMELO, lado a lado · os sete acendem iguais, em roxo, em "têm o mesmo risco" | cada peça entra na sua palavra |
| fato | cog-tipos-iguais | sem conta |
| linha do tempo | 0–2,3 s: já curvado sobre o toco, pousa o cogumelo ao lado dos outros; 2,3–4,6 s: pega um bem diferente em "tipos" e a modal acende os 7; 4,6–5,8 s: ergue o segundo à altura do peito e compara com o do toco, até 5,8 s; o mato balança no vento | a comparação é a ação |

```tomada
{"fala": "E olhar não ajuda. Os sete tipos de cogumelo da mata têm o mesmo risco.",
 "lugar": "cenario.floresta:beira do toco, a 5 m do canteiro@21.18,33.5",
 "hora": [8.1, 8.15],
 "acoes": [{"acao": "Loot", "palavra": "olhar", "alvo": "toco@20.93,33.8", "larga": {"item": "objeto.mushroomgeneric1_hand", "mao": "L", "onde": "toco@20.93,33.8"}}, {"acao": "Loot", "palavra": "tipos", "alvo": "toco@21.11,33.73", "pega": {"item": "objeto.mushroomgeneric4_hand", "mao": "L"}}],
 "maos_inicio": {"R": null, "L": "objeto.mushroomgeneric1_hand"},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "sete", "numeros": [7], "nivel": "B"}],
 "objetos": [{"id": "objeto.mushroomgeneric1", "onde": "toco@20.93,33.8", "estado": "o que ele pousa"}, {"id": "objeto.mushroomgeneric4", "onde": "toco@21.11,33.73"}, {"id": "objeto.mushroomgeneric5", "onde": "toco@20.9,34.1"}, {"id": "objeto.mushroomgeneric7", "onde": "toco@21.2,34.1"}, {"id": "vegetacao.e_stumps_JUMBOXL_11", "onde": "chão@21,34"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda", "ambiente": true}],
 "entra_de": "corte",
 "transicao": {"tipo": "corte", "motivo": "muda o lugar: chega ao toco, a 5 m do canteiro, com o mesmo cogumelo na mão"},
 "fato": {"ids": ["cog-tipos-iguais"], "conta": "sem conta"},
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "olhar", "onde": "cena", "ve": "pousa um cogumelo no toco e pega outro bem diferente: olhar não separa", "id": "objeto.mushroomgeneric4"}, {"palavra": "sete", "onde": "modal", "ve": "os 7 ícones acendem juntos, com o mesmo risco"}]}}
```

### T2 · fácil · sorteio a cada achado
| campo | decisão | motivo |
|---|---|---|
| fala | É que o mesmo tipo pode ser bom ou venenoso. O jogo sorteia o veneno a cada achado. | responde o porquê: o sorteio; o exemplo vem antes da causa para ficar tempo na tela |
| lugar | `cenario.floresta`*, outro canteiro@8.5,16.1 | o assunto e o lugar no mesmo quadro |
| luz | 8 h 24 → 8 h 30; sol baixo de lado, filtrado pela copa; só sombra 3D; neblina leve só no fundo (véu até 20%) | a hora só avança; o sol fica entre 15° e 40°, de lado para a câmera |
| roupa | touca, suéter de gola alta claro, colete de caça laranja, jeans e botas de trilha, com terra e folha nos joelhos; sem mochila | roupa por cenário: manhã fria de outono na mata; igual no vídeo inteiro |
| mão | as duas livres; pega `objeto.mushroomgeneric1_hand` na direita e fica com ele | o anterior já foi para o inventário no corte |
| animação | `Forage` → `Loot:low` em "sorteia" | uma ação só: mais um achado, mais um sorteio |
| animais | `animal.rabbit` parado perto da folhagem, comendo (`rabbit_eat`) | o coelho dá vida ao lado, longe da modal e do título |
| objetos | `objeto.mushroomgeneric1` chão@8.5,15.3; `vegetacao.d_plants_1_26` chão@6.1,15.94; `vegetacao.arvore_dogwood_muda` chão@8,14.6 | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | folhas e terra | piso real do mapa |
| câmera | médio, de perfil, na altura do peito: ele agachado, a mão nas folhas | tipo diferente da tomada anterior |
| transição | corte: muda o lugar e a hora: outro canteiro, 15 minutos depois, com o primeiro já guardado | troca com motivo |
| duração | 6,2 s | medido na voz provisória, com a pausa |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda; `som.agricultura_e_pesca_bushes1_ogg`* a mão afasta as folhas no contato do s_forage | cada som no quadro da ação |
| modal | B · `Q.bloco` em "bom": MESMO TIPO: BOM (verde, em "bom") · VENENOSO (roxo, em "venenoso") | cada peça entra na sua palavra |
| fato | cog-veneno-sorteio | sem conta |
| linha do tempo | 0–3,8 s: procura no canteiro, e a modal abre os dois resultados, um em cada palavra; 3,8–6,9 s: colhe em "sorteia" e levanta a mão com ele, ainda agachado; ao lado um coelho come | o segundo achado prova o sorteio |

```tomada
{"fala": "É que o mesmo tipo pode ser bom ou venenoso. O jogo sorteia o veneno a cada achado.",
 "lugar": "cenario.floresta:outro canteiro@8.5,16.1",
 "hora": [8.4, 8.5],
 "acoes": [{"acao": "Forage", "alvo": "cogumelo@8.5,15.3"}, {"acao": "Loot:low", "palavra": "sorteia", "alvo": "cogumelo@8.5,15.3", "pega": {"item": "objeto.mushroomgeneric1_hand", "mao": "R"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "bom", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.mushroomgeneric1", "onde": "chão@8.5,15.3"}, {"id": "vegetacao.d_plants_1_26", "onde": "chão@6.1,15.94"}, {"id": "vegetacao.arvore_dogwood_muda", "onde": "chão@8,14.6"}, {"id": "animal.rabbit", "onde": "chão@7.35,15.05", "estado": "comendo perto da folhagem"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda", "ambiente": true}, {"id": "som.agricultura_e_pesca_bushes1_ogg", "causa": "a mão afasta as folhas no contato do s_forage"}],
 "entra_de": "corte",
 "transicao": {"tipo": "corte", "motivo": "muda o lugar e a hora: outro canteiro, 15 minutos depois, com o primeiro já guardado"},
 "fato": {"ids": ["cog-veneno-sorteio"], "conta": "sem conta"},
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "bom", "onde": "modal", "ve": "o ícone do cogumelo com BOM, verde"}, {"palavra": "venenoso", "onde": "modal", "ve": "o mesmo ícone com a caveira, roxo"}, {"palavra": "achado", "onde": "animacao", "ve": "ele procura e acha mais um: cada achado é um sorteio"}]}}
```

### T3 · médio · o que o veneno faz
| campo | decisão | motivo |
|---|---|---|
| fala | E se comer um com bastante veneno? Aparece o Mal-estar, um aviso de doença, e sua vida começa a cair. | por que o risco importa, sem número |
| lugar | `cenario.floresta`*, beira do tronco@17.8,24.2 | o assunto e o lugar no mesmo quadro |
| luz | 8 h 42 → 8 h 54; sol baixo de lado, filtrado pela copa; só sombra 3D; neblina leve só no fundo (véu até 20%) | a hora só avança; o sol fica entre 15° e 40°, de lado para a câmera |
| roupa | touca, suéter de gola alta claro, colete de caça laranja, jeans e botas de trilha, com terra e folha nos joelhos; sem mochila | roupa por cenário: manhã fria de outono na mata; igual no vídeo inteiro |
| mão | `objeto.mushroomgeneric1_hand` na esquerda (o que ele acabou de colher); come | o clipe de comer leva a esquerda à boca (Prop2, a mão do modelo do jogo) |
| animação | `Eat` em "comer" → `animacao.s_emotepainstomach` em "Mal-estar" | duas ações em causa e efeito: come e passa mal; as duas em pé |
| animais | nenhum animal; folhas caindo e mato no vento | fundo vivo; nada disputa o enjoo |
| objetos | `vegetacao.e_stumps_JUMBOXXL_8` chão@17,25; `objeto.axe_old` chão@16,24; `objeto.fogueira`* chão@19,22 (acesa) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra com folhas | piso real do mapa |
| câmera | perto: rosto, peito e a mão na barriga, de frente | tipo diferente da tomada anterior |
| transição | corte: muda o lugar: do canteiro ao tronco do acampamento, com o mesmo cogumelo na mão | troca com motivo |
| duração | 7,3 s | medido na voz provisória, com a pausa |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda; `som.itens_e_comida_pz_eating_wav`* a mordida | cada som no quadro da ação |
| modal | B · `Q.bloco` em "Mal-estar": O QUE ACONTECE: MAL-ESTAR, com o ícone do jogo, em "Mal-estar" · a barra de VIDA desce, sem escala, em "vida" | cada peça entra na sua palavra |
| fato | cog-veneno-efeito | sem número na fala: depende da força sorteada e da porção |
| linha do tempo | 0–3 s: leva o cogumelo à boca em "comer", ele some na mordida, e mastiga; 3–7,7 s: dobra o corpo com a mão na barriga em "Mal-estar"; logo depois a barra de vida desce na modal em "vida"; fica curvado até o corte; ao fundo fogueira acesa e folhas caindo | causa e efeito sem pausa |

```tomada
{"fala": "E se comer um com bastante veneno? Aparece o Mal-estar, um aviso de doença, e sua vida começa a cair.",
 "lugar": "cenario.floresta:beira do tronco@17.8,24.2",
 "hora": [8.7, 8.9],
 "acoes": [{"acao": "Eat", "palavra": "comer", "alvo": "-", "larga": {"item": "objeto.mushroomgeneric1_hand", "mao": "L", "onde": "comido (some na mordida, com a mão na boca)"}}, {"acao": "animacao.s_emotepainstomach", "palavra": "Mal-estar", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": "objeto.mushroomgeneric1_hand"},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "Mal-estar", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "vegetacao.e_stumps_JUMBOXXL_8", "onde": "chão@17,25"}, {"id": "objeto.axe_old", "onde": "chão@16,24"}, {"id": "objeto.fogueira", "onde": "chão@19,22", "estado": "acesa"}],
 "fontes": [{"id": "objeto.fogueira", "acesa": true}],
 "passagem": "o enjoo leva um tempo: minutos dentro da tomada",
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda", "ambiente": true}, {"id": "som.itens_e_comida_pz_eating_wav", "causa": "a mordida"}],
 "entra_de": "corte",
 "transicao": {"tipo": "corte", "motivo": "muda o lugar: do canteiro ao tronco do acampamento, com o mesmo cogumelo na mão"},
 "fato": {"ids": ["cog-veneno-efeito"], "conta": "sem número na fala: depende da força sorteada e da porção"},
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "comer", "onde": "animacao", "ve": "come o cogumelo"}, {"palavra": "Mal-estar", "onde": "animacao", "ve": "dobra o corpo com a mão na barriga"}, {"palavra": "vida", "onde": "modal", "ve": "a barra de vida, sem escala, desce"}]},
 "termos": [{"termo": "Mal-estar", "explica": "um aviso de doença", "mostra": "modal"}]}
```

### T4 · médio · nome sem resposta
| campo | decisão | motivo |
|---|---|---|
| fala | Então, como saber qual é qual? O inventário, sua lista de itens, mostra só Cogumelo Desconhecido. | o problema: a tela não entrega a resposta; inventário explicado para quem nunca jogou |
| lugar | `cenario.floresta`*, mesa do acampamento@19.42,17 | o assunto e o lugar no mesmo quadro |
| luz | 9 h 00 → 9 h 06; sol baixo de lado, filtrado pela copa; só sombra 3D; neblina leve só no fundo (véu até 20%) | a hora só avança; o sol fica entre 15° e 40°, de lado para a câmera |
| roupa | touca, suéter de gola alta claro, colete de caça laranja, jeans e botas de trilha, com terra e folha nos joelhos; sem mochila | roupa por cenário: manhã fria de outono na mata; igual no vídeo inteiro |
| mão | pega `objeto.mushroomgeneric1_hand` da mesa com a esquerda e põe na cesta | o clipe de pegar à altura da mesa usa a esquerda |
| animação | `Loot` em "qual" → `Loot` em "itens" | uma ação: pega, olha e guarda na cesta, em pé diante da mesa |
| animais | nenhum animal; névoa e mato em movimento | nada disputa a mesa |
| objetos | `objeto.mushroomgeneric1` mesa@19.79,16.98; `objeto.gardenbasket_ground` mesa@19.86,17.29; `objeto.mushroomgeneric4` cesta@19.86,17.29 (dentro da cesta); `objeto.survivalmag1`* mesa@20.5,17.15 (fechada); `objeto.mug_metal` mesa@21.2,16.8; `objeto.lantern_hurricane` mesa@20.6,16.8 (apagado: é dia) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | médio, de perfil, na altura do peito: ele na ponta da mesa, o cogumelo e a cesta no tampo | tipo diferente da tomada anterior |
| transição | corte: muda o lugar: do tronco à mesa, com os cogumelos já descarregados | troca com motivo |
| duração | 7,3 s | medido na voz provisória, com a pausa |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda | cada som no quadro da ação |
| modal | C · `Q.bloco` em "sua lista": INVENTÁRIO, SUA LISTA DE ITENS em "sua lista" · COGUMELO DESCONHECIDO em "só" | cada peça entra na sua palavra |
| fato | cog-nome | sem conta |
| linha do tempo | 0–2,7 s: solta o ar (passou o enjoo), pega o cogumelo da mesa em "qual" e olha; 2,7–5 s: põe na cesta em "itens"; a modal abre o INVENTÁRIO e traz o nome em "mostra"; 5–6,2 s: ele segue olhando para a cesta; a névoa passa ao fundo | a dúvida aparece com o cogumelo na mão |

```tomada
{"fala": "Então, como saber qual é qual? O inventário, sua lista de itens, mostra só Cogumelo Desconhecido.",
 "lugar": "cenario.floresta:mesa do acampamento@19.42,17",
 "hora": [9, 9.1],
 "acoes": [{"acao": "Loot", "palavra": "qual", "alvo": "mesa@19.79,16.98", "pega": {"item": "objeto.mushroomgeneric1_hand", "mao": "L"}}, {"acao": "Loot", "palavra": "itens", "alvo": "cesta@19.86,17.29", "larga": {"item": "objeto.mushroomgeneric1_hand", "mao": "L", "onde": "cesta@19.86,17.29"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "sua lista", "numeros": [], "nivel": "C"}],
 "objetos": [{"id": "objeto.mushroomgeneric1", "onde": "mesa@19.79,16.98"}, {"id": "objeto.gardenbasket_ground", "onde": "mesa@19.86,17.29"}, {"id": "objeto.mushroomgeneric4", "onde": "cesta@19.86,17.29", "estado": "dentro da cesta", "dentro": "objeto.gardenbasket_ground"}, {"id": "objeto.survivalmag1", "onde": "mesa@20.5,17.15", "estado": "fechada"}, {"id": "objeto.mug_metal", "onde": "mesa@21.2,16.8"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@20.6,16.8", "estado": "apagado: é dia"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "é dia"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda", "ambiente": true}],
 "entra_de": "corte",
 "transicao": {"tipo": "corte", "motivo": "muda o lugar: do tronco à mesa, com os cogumelos já descarregados"},
 "reacoes": [{"tipo": "suspiro", "palavra": "Então"}],
 "fato": {"ids": ["cog-nome"], "conta": "sem conta"},
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "qual", "onde": "animacao", "ve": "pega o cogumelo da mesa e olha: não dá para saber"}, {"palavra": "só", "onde": "modal", "ve": "o nome que o jogo mostra, com o ícone do cogumelo"}]},
 "termos": [{"termo": "inventário", "explica": "sua lista de itens", "mostra": "modal"}]}
```

### T5 · médio · a revista responde
| campo | decisão | motivo |
|---|---|---|
| fala | Para descobrir, leia a Revista: Sobrevivência na Natureza. Ela pode aparecer em livraria, biblioteca e loja de camping. | a solução com o caminho: o que ler e onde procurar; não diz que é a única fonte nem que é garantido |
| lugar | `cenario.floresta`*, diante da barraca@16.4,19.4 | o assunto e o lugar no mesmo quadro |
| luz | 9 h 12 → 9 h 24; sol baixo de lado, filtrado pela copa; só sombra 3D; neblina leve só no fundo (véu até 20%) | a hora só avança; o sol fica entre 15° e 40°, de lado para a câmera |
| roupa | touca, suéter de gola alta claro, colete de caça laranja, jeans e botas de trilha, com terra e folha nos joelhos; sem mochila | roupa por cenário: manhã fria de outono na mata; igual no vídeo inteiro |
| mão | `objeto.magazine` na esquerda, já aberta (modelo de mão do jogo) | a revista aberta só aparece na mão enquanto ele lê ou acaba de ler (lição do EP63) |
| animação | `Read:book` | uma ação só, a do jogo: ler com a revista na mão secundária (ISReadABook) |
| animais | nenhum animal; mato e copas balançando ao vento | nada disputa a leitura |
| objetos | `movel.camping_04_112` chão@14,17 (barraca montada, atrás dele); `objeto.fogueira`* chão@19,22 (acesa) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | perto, item e mãos em destaque: a revista aberta e o rosto lendo | tipo diferente da tomada anterior |
| transição | corte: muda o lugar: da mesa para a frente da barraca, com a revista já aberta na mão | troca com motivo |
| duração | 8,7 s | medido na voz provisória, com a pausa |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda; `som.jogo_b42_player_reading_book_page_flip_01_ogg`* vira a página | cada som no quadro da ação |
| modal | B · `Q.bloco` em "Revista": REVISTA: SOBREVIVÊNCIA NA NATUREZA · MOSTRA QUAL TEM VENENO, que vira ONDE PROCURAR em "Ela" · LIVRARIA · BIBLIOTECA · CAMPING (juntos, em "livraria") | cada peça entra na sua palavra |
| fato | cog-herbalista-fontes | sem conta |
| linha do tempo | 0–3,4 s: lê, e a modal traz a revista em "Revista"; 3,4–6,9 s: vira a página e segue lendo; os três lugares entram juntos em "livraria" e ficam até o fim; ao fundo o mato balança | ler é a ação do jogo e o conselho da fala |

```tomada
{"fala": "Para descobrir, leia a Revista: Sobrevivência na Natureza. Ela pode aparecer em livraria, biblioteca e loja de camping.",
 "lugar": "cenario.floresta:diante da barraca@16.4,19.4",
 "hora": [9.2, 9.4],
 "acoes": [{"acao": "Read:book", "alvo": "-"}],
 "maos_inicio": {"R": null, "L": "objeto.magazine"},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "Revista", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.camping_04_112", "onde": "chão@14,17", "estado": "barraca montada, atrás dele"}, {"id": "objeto.fogueira", "onde": "chão@19,22", "estado": "acesa"}],
 "fontes": [{"id": "objeto.fogueira", "acesa": true}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda", "ambiente": true}, {"id": "som.jogo_b42_player_reading_book_page_flip_01_ogg", "causa": "vira a página"}],
 "entra_de": "corte",
 "transicao": {"tipo": "corte", "motivo": "muda o lugar: da mesa para a frente da barraca, com a revista já aberta na mão"},
 "fato": {"ids": ["cog-herbalista-fontes"], "conta": "sem conta"},
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "leia", "onde": "animacao", "ve": "lê a revista aberta na mão"}, {"palavra": "Revista", "onde": "modal", "ve": "a capa e o nome da revista"}, {"palavra": "livraria", "onde": "modal", "ve": "os três lugares, juntos"}]}}
```

### T6 · médio · caveira no nome
| campo | decisão | motivo |
|---|---|---|
| fala | Depois de ler, o venenoso aparece como Cogumelo Venenoso, com caveira. Vale até para os já guardados. | o que muda na tela depois de ler, inclusive no que já estava na cesta |
| lugar | `cenario.floresta`*, mesa do acampamento@19.42,17 | o assunto e o lugar no mesmo quadro |
| luz | 9 h 27 → 9 h 30; sol baixo de lado, filtrado pela copa; só sombra 3D; neblina leve só no fundo (véu até 20%) | a hora só avança; o sol fica entre 15° e 40°, de lado para a câmera |
| roupa | touca, suéter de gola alta claro, colete de caça laranja, jeans e botas de trilha, com terra e folha nos joelhos; sem mochila | roupa por cenário: manhã fria de outono na mata; igual no vídeo inteiro |
| mão | revista já na mesa; tira `objeto.mushroomgeneric1_hand` da cesta com a esquerda e devolve | item pousado antes do gesto; mesma mão da T4 |
| animação | `Loot` em "venenoso" → `Loot` em "guardados" | uma ação: tira da cesta, vê e devolve; reação do kit: decepcao em "caveira" (o modelo do jogo não tem pálpebra: reação de cabeça e peito) |
| animais | nenhum animal; mato e copas balançando ao vento | a mesa de cima é o assunto |
| objetos | `objeto.gardenbasket_ground` mesa@19.86,17.29; `objeto.mushroomgeneric4` cesta@19.86,17.29 (dentro da cesta); `objeto.mushroomgeneric1` cesta@19.86,17.29 (dentro da cesta); `objeto.survivalmag1`* mesa@19.86,16.88 (fechada); `objeto.mug_metal` mesa@21.2,16.8; `objeto.lantern_hurricane` mesa@20.6,16.8 (apagado: é dia); `movel.camping_04_112` chão@14,17 (barraca, ao fundo) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | do alto, parado: a mesa, com cesta, revista e a mão; o rosto inteiro no quadro para a reação | tipo diferente da tomada anterior |
| transição | corte: muda o lugar: volta à mesa, com a revista já lida e fechada ao lado da cesta | troca com motivo |
| duração | 7,4 s | medido na voz provisória, com a pausa |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda; `som.itens_e_comida_pz_openbag_wav`* a mão entra na cesta | cada som no quadro da ação |
| modal | B · `Q.bloco` em "ler": NOME NO INVENTÁRIO: COGUMELO DESCONHECIDO em "ler" → COGUMELO VENENOSO, com caveira, em "Cogumelo" · VALE PARA OS JÁ GUARDADOS em "Vale" | cada peça entra na sua palavra |
| fato | cog-nome | sem conta |
| linha do tempo | 0–1,5 s: leva a mão à cesta; 1,5–3,8 s: tira o cogumelo em "venenoso" e segura; 3,8–5 s: em "caveira" o nome muda na modal e ele recua a cabeça; 5–6,5 s: devolve em "guardados"; ao fundo o mato balança | o que já estava guardado muda |

```tomada
{"fala": "Depois de ler, o venenoso aparece como Cogumelo Venenoso, com caveira. Vale até para os já guardados.",
 "lugar": "cenario.floresta:mesa do acampamento@19.42,17",
 "hora": [9.45, 9.5],
 "acoes": [{"acao": "Loot", "palavra": "venenoso", "alvo": "cesta@19.86,17.29", "pega": {"item": "objeto.mushroomgeneric1_hand", "mao": "L"}}, {"acao": "Loot", "palavra": "guardados", "alvo": "cesta@19.86,17.29", "larga": {"item": "objeto.mushroomgeneric1_hand", "mao": "L", "onde": "cesta@19.86,17.29"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": null},
 "modais": [{"palavra": "ler", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.gardenbasket_ground", "onde": "mesa@19.86,17.29"}, {"id": "objeto.mushroomgeneric4", "onde": "cesta@19.86,17.29", "estado": "dentro da cesta", "dentro": "objeto.gardenbasket_ground"}, {"id": "objeto.mushroomgeneric1", "onde": "cesta@19.86,17.29", "estado": "dentro da cesta", "dentro": "objeto.gardenbasket_ground"}, {"id": "objeto.survivalmag1", "onde": "mesa@19.86,16.88", "estado": "fechada"}, {"id": "objeto.mug_metal", "onde": "mesa@21.2,16.8"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@20.6,16.8", "estado": "apagado: é dia"}, {"id": "movel.camping_04_112", "onde": "chão@14,17", "estado": "barraca, ao fundo"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "é dia"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda", "ambiente": true}, {"id": "som.itens_e_comida_pz_openbag_wav", "causa": "a mão entra na cesta"}],
 "entra_de": "corte",
 "transicao": {"tipo": "corte", "motivo": "muda o lugar: volta à mesa, com a revista já lida e fechada ao lado da cesta"},
 "reacoes": [{"tipo": "decepcao", "palavra": "caveira"}],
 "fato": {"ids": ["cog-nome"], "conta": "sem conta"},
 "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "Cogumelo", "onde": "modal", "ve": "o nome muda de Cogumelo Desconhecido para Cogumelo Venenoso, com caveira"}, {"palavra": "guardados", "onde": "cena", "ve": "o cogumelo que já estava na cesta", "id": "objeto.mushroomgeneric1_hand"}]}}
```

### T7 · extra · a salada denuncia
| campo | decisão | motivo |
|---|---|---|
| fala | Não tem a revista? Monte uma salada com o cogumelo numa tigela. Se aparecer caveira nela, não coma. | virada: saída para quem ainda não achou a revista, passo a passo |
| lugar | `cenario.floresta`*, outro ponto da mesa do acampamento@19.42,16.7 | o assunto e o lugar no mesmo quadro |
| luz | 9 h 36 → 9 h 42; sol baixo de lado, filtrado pela copa; só sombra 3D; neblina leve só no fundo (véu até 20%) | a hora só avança; o sol fica entre 15° e 40°, de lado para a câmera |
| roupa | touca, suéter de gola alta claro, colete de caça laranja, jeans e botas de trilha, com terra e folha nos joelhos; sem mochila | roupa por cenário: manhã fria de outono na mata; igual no vídeo inteiro |
| mão | `objeto.mushroomgeneric1_hand` na esquerda; põe na tigela e depois mistura | a esquerda leva o cogumelo até a tigela; o clipe de montar mistura com a direita; o gesto de negar sai com as mãos livres |
| animação | `Loot` em "Monte" → `Craft` em "com" → `animacao.s_emoteno` em "não" | duas ações: monta a salada e recusa; as duas em pé; reação do kit: nojo em "caveira" |
| animais | nenhum animal; névoa e mato em movimento | nada disputa a tigela |
| objetos | `objeto.mushroomgeneric1` tigela@19.76,16.7 (dentro da tigela até virar salada); `objeto.bowlground` mesa@19.76,16.7 (vira `objeto.bowlsalad_ground` depois de "tigela"); `objeto.gardenbasket_ground` mesa@19.86,17.29; `objeto.mushroomgeneric4` cesta@19.86,17.29 (dentro da cesta); `objeto.mug_metal` mesa@21.2,16.8; `objeto.lantern_hurricane` mesa@20.6,16.8 (apagado: é dia); `objeto.bowlsalad_ground` mesa@19.76,16.7 (aparece quando a tigela vira salada) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | perto, item e mãos em destaque: a tigela e as mãos; em "caveira", aproximação curta enquanto o rosto recua | tipo diferente da tomada anterior |
| transição | corte: muda a situação: agora é quem não tem a revista (ela sai da mesa) e entra a tigela; o cogumelo da mão já saiu da cesta | troca com motivo |
| duração | 7,6 s | medido na voz provisória, com a pausa |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda; `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`* o cogumelo entra na tigela | cada som no quadro da ação |
| modal | A · `Q.bloco` em "cogumelo": TESTE SEM REVISTA (título) · COGUMELO NA TIGELA em "cogumelo" · → SE TEM CAVEIRA, NÃO COMA, em "caveira" | cada peça entra na sua palavra |
| fato | cog-prato-caveira | isKnownPoison do prato compara addedPoisonBy com o seu nome |
| linha do tempo | 0–1,2 s: segura o cogumelo sobre a tigela; 1,2–4 s: em "Monte" põe o cogumelo na tigela, à vista, e mistura até virar salada; 5–5,8 s: a caveira aparece e o rosto recua; 5,8–6,9 s: gesto de não com as mãos em "não", longe da tigela; a névoa passa ao fundo | monta, vê e recusa |

```tomada
{"fala": "Não tem a revista? Monte uma salada com o cogumelo numa tigela. Se aparecer caveira nela, não coma.",
 "lugar": "cenario.floresta:outro ponto da mesa do acampamento@19.42,16.7",
 "hora": [9.6, 9.7],
 "acoes": [{"acao": "Loot", "palavra": "Monte", "alvo": "tigela@19.76,16.7", "larga": {"item": "objeto.mushroomgeneric1_hand", "mao": "L", "onde": "tigela@19.76,16.7"}}, {"acao": "Craft", "palavra": "com", "alvo": "tigela@19.76,16.7"}, {"acao": "animacao.s_emoteno", "palavra": "não", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": "objeto.mushroomgeneric1_hand"},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "cogumelo", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "objeto.mushroomgeneric1", "onde": "tigela@19.76,16.7", "estado": "dentro da tigela até virar salada", "dentro": "objeto.bowlground"}, {"id": "objeto.bowlground", "onde": "mesa@19.76,16.7", "estado": "vira `objeto.bowlsalad_ground` depois de \"tigela\""}, {"id": "objeto.gardenbasket_ground", "onde": "mesa@19.86,17.29"}, {"id": "objeto.mushroomgeneric4", "onde": "cesta@19.86,17.29", "estado": "dentro da cesta", "dentro": "objeto.gardenbasket_ground"}, {"id": "objeto.mug_metal", "onde": "mesa@21.2,16.8"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@20.6,16.8", "estado": "apagado: é dia"}, {"id": "objeto.bowlsalad_ground", "onde": "mesa@19.76,16.7", "estado": "aparece quando a tigela vira salada"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "é dia"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda", "ambiente": true}, {"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "o cogumelo entra na tigela"}],
 "entra_de": "corte",
 "transicao": {"tipo": "corte", "motivo": "muda a situação: agora é quem não tem a revista (ela sai da mesa) e entra a tigela; o cogumelo da mão já saiu da cesta"},
 "reacoes": [{"tipo": "nojo", "palavra": "caveira"}],
 "fato": {"ids": ["cog-prato-caveira"], "conta": "isKnownPoison do prato compara addedPoisonBy com o seu nome"},
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "salada", "onde": "cena", "ve": "o cogumelo entra na tigela e ela vira salada", "id": "objeto.bowlground"}, {"palavra": "caveira", "onde": "modal", "ve": "a caveira aparece no ícone da salada"}]}}
```

### T8 · extra · menos veneno, nunca zero
| campo | decisão | motivo |
|---|---|---|
| fala | Quer achar menos veneno? Suba a Coleta, a habilidade de procurar na mata: cada achado treina. Mas o risco nunca zera. | como diminuir o risco, com o termo explicado, o caminho e o limite |
| lugar | `cenario.floresta`*, canteiro de cogumelos@20.4,28.2 | o assunto e o lugar no mesmo quadro |
| luz | 9 h 48 → 9 h 51; sol baixo de lado, filtrado pela copa; só sombra 3D; neblina leve só no fundo (véu até 20%) | a hora só avança; o sol fica entre 15° e 40°, de lado para a câmera |
| roupa | touca, suéter de gola alta claro, colete de caça laranja, jeans e botas de trilha, com terra e folha nos joelhos; sem mochila | roupa por cenário: manhã fria de outono na mata; igual no vídeo inteiro |
| mão | as duas livres; pega `objeto.mushroomgeneric1_hand` na direita | mesma ação e mesma mão do gancho |
| animação | `Forage` → `Loot:low` em "achado" | uma ação só, a do vídeo: procurar e colher é o que treina a Coleta |
| animais | nenhum animal; copas e mato no vento | mata viva sem zumbi perto |
| objetos | `objeto.mushroomgeneric1` chão@20.8,29; `vegetacao.f_bushes_1_102` chão@22.7,27.4; `vegetacao.d_floorleaves_1_11` chão@20.9,28.4; `vegetacao.e_stumps_JUMBOXXL_8` chão@17,25 (ao fundo) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | folhas secas e terra com grama | piso real do mapa |
| câmera | médio, de perfil, na altura do peito: ele agachado no canteiro do gancho | tipo diferente da tomada anterior |
| transição | corte: muda o lugar: da mesa de volta ao canteiro do gancho | troca com motivo |
| duração | 8,8 s | medido na voz provisória, com a pausa |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda; `som.agricultura_e_pesca_bushes1_ogg`* a mão afasta as folhas no contato do s_forage | cada som no quadro da ação |
| modal | B · `Q.bloco` em "Coleta": COLETA sobe e RISCO desce, as barras em "Coleta", sem escala · CADA ACHADO TREINA em "cada" · troca por O RISCO NUNCA ZERA, em roxo, em "Mas" | cada peça entra na sua palavra |
| fato | col-xp-achado, cog-veneno-chance | cada nível tira 3 pontos da chance; no nível 10 ainda sobram 10% |
| linha do tempo | 0–5,3 s: procura nas folhas; a modal abre em "Coleta"; 5,3–8,1 s: colhe em "achado" e levanta a mão com ele, ainda agachado; a barra do veneno para antes do zero; o mato balança no vento | ele faz o que a fala manda fazer |

```tomada
{"fala": "Quer achar menos veneno? Suba a Coleta, a habilidade de procurar na mata: cada achado treina. Mas o risco nunca zera.",
 "lugar": "cenario.floresta:canteiro de cogumelos@20.4,28.2",
 "hora": [9.8, 9.85],
 "acoes": [{"acao": "Forage", "alvo": "cogumelo@20.8,29"}, {"acao": "Loot:low", "palavra": "achado", "alvo": "cogumelo@20.8,29", "pega": {"item": "objeto.mushroomgeneric1_hand", "mao": "R"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "Coleta", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.mushroomgeneric1", "onde": "chão@20.8,29"}, {"id": "vegetacao.f_bushes_1_102", "onde": "chão@22.7,27.4"}, {"id": "vegetacao.d_floorleaves_1_11", "onde": "chão@20.9,28.4"}, {"id": "vegetacao.e_stumps_JUMBOXXL_8", "onde": "chão@17,25", "estado": "ao fundo"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda", "ambiente": true}, {"id": "som.agricultura_e_pesca_bushes1_ogg", "causa": "a mão afasta as folhas no contato do s_forage"}],
 "entra_de": "corte",
 "transicao": {"tipo": "corte", "motivo": "muda o lugar: da mesa de volta ao canteiro do gancho"},
 "fato": {"ids": ["col-xp-achado", "cog-veneno-chance"], "conta": "cada nível tira 3 pontos da chance; no nível 10 ainda sobram 10%"},
 "exemplo": {"tipo": "termo", "partes": [{"palavra": "Coleta", "onde": "modal", "ve": "o nome da habilidade com a barra subindo"}, {"palavra": "achado", "onde": "animacao", "ve": "ele colhe mais um: é o achado que treina"}]},
 "termos": [{"termo": "Coleta", "explica": "a habilidade de procurar na mata", "mostra": "modal"}]}
```

### T9 · extra · quem já começa sabendo
| campo | decisão | motivo |
|---|---|---|
| fala | Quer começar já sabendo? Pegue a profissão Guarda Florestal. Ou um traço, característica do personagem: Herbalista ou Sobrevivencialista. Eles revelam cogumelo e baga com veneno. | pedido do Bruno (24/12): quem não quer depender da revista resolve na criação do personagem; vale também para as bagas |
| lugar | `cenario.floresta`*, pé de azevinho, na beira da mata@26.6,23.7 | o assunto e o lugar no mesmo quadro |
| luz | 9 h 52 → 9 h 55; sol baixo de lado, filtrado pela copa; só sombra 3D; neblina leve só no fundo (véu até 20%) | a hora só avança; o sol fica entre 15° e 40°, de lado para a câmera |
| roupa | touca, suéter de gola alta claro, colete de caça laranja, jeans e botas de trilha, com terra e folha nos joelhos; sem mochila | roupa por cenário: manhã fria de outono na mata; igual no vídeo inteiro |
| mão | as duas livres; pega `objeto.hollyberries_ground` com a esquerda | o clipe de olhar o item em pé usa a esquerda; o modelo da baga é o mesmo do chão |
| animação | `Loot:low` em "sabendo" → `animacao.s_idleeating1hand` em "profissão" → `Loot:low` em "baga" | abaixa, pega a baga do chão ao pé do azevinho, levanta, olha e devolve ao chão em "baga": com veneno, não leva |
| animais | nenhum animal; copas e mato no vento | nada disputa a baga na mão |
| objetos | `objeto.hollyberries_ground`* chão@26.7,24; `objeto.hollyberries_ground`* chão@27.3,24.15; `vegetacao.arvore_americanholly_muda`* chão@27.2,23.4; `vegetacao.d_generic_1_24` chão@29,23.2 (ao fundo) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | grama e terra | piso real do mapa |
| câmera | perto: rosto, mãos e a baga; o pé de azevinho ao lado | tipo diferente da tomada anterior |
| transição | corte: muda o lugar: do canteiro ao pé de azevinho, na beira da mata, com o cogumelo já guardado | troca com motivo |
| duração | 12,6 s | medido na voz provisória, com a pausa |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda; `som.agricultura_e_pesca_bushes1_ogg`* a mão afasta as folhas | cada som no quadro da ação |
| modal | B · `Q.bloco` em "Pegue": AO CRIAR O PERSONAGEM: PROFISSÃO · GUARDA FLORESTAL em "Guarda" · TRAÇO · HERBALISTA em "Herbalista" · TRAÇO · SOBREVIVENCIALISTA em "Sobrevivencialista" · COGUMELO VENENOSO e FRUTO VENENOSO (nome da baga no jogo), com a caveira, em "cogumelo" e "baga" | cada peça entra na sua palavra |
| fato | cog-herbalista-fontes, cog-fruto-veneno | sem conta |
| linha do tempo | 0–2 s: abaixa e pega a baga do chão em "sabendo"; 2–10 s: de pé, olha para ela enquanto entram a profissão e os dois traços, um em cada palavra; 10–12,6 s: entram os dois venenosos com a caveira e ele devolve a baga ao chão em "baga"; o mato balança no vento | a baga na mão mostra que a regra vale também para ela |

```tomada
{"fala": "Quer começar já sabendo? Pegue a profissão Guarda Florestal. Ou um traço, característica do personagem: Herbalista ou Sobrevivencialista. Eles revelam cogumelo e baga com veneno.",
 "lugar": "cenario.floresta:pé de azevinho, na beira da mata@26.6,23.7",
 "hora": [9.87, 9.92],
 "acoes": [{"acao": "Loot:low", "palavra": "sabendo", "alvo": "baga@26.7,24", "pega": {"item": "objeto.hollyberries_ground", "mao": "L"}}, {"acao": "animacao.s_idleeating1hand", "palavra": "profissão", "alvo": "-"}, {"acao": "Loot:low", "palavra": "baga", "alvo": "baga@26.7,24", "larga": {"item": "objeto.hollyberries_ground", "mao": "L", "onde": "baga@26.7,24"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "Pegue", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.hollyberries_ground", "onde": "chão@26.7,24"}, {"id": "objeto.hollyberries_ground", "onde": "chão@27.3,24.15"}, {"id": "vegetacao.arvore_americanholly_muda", "onde": "chão@27.2,23.4"}, {"id": "vegetacao.d_generic_1_24", "onde": "chão@29,23.2", "estado": "ao fundo"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda", "ambiente": true}, {"id": "som.agricultura_e_pesca_bushes1_ogg", "causa": "a mão afasta as folhas"}],
 "entra_de": "corte",
 "transicao": {"tipo": "corte", "motivo": "muda o lugar: do canteiro ao pé de azevinho, na beira da mata, com o cogumelo já guardado"},
 "fato": {"ids": ["cog-herbalista-fontes", "cog-fruto-veneno"], "conta": "sem conta"},
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Guarda", "onde": "modal", "ve": "o ícone da profissão no jogo"}, {"palavra": "Herbalista", "onde": "modal", "ve": "o ícone do traço no jogo"}, {"palavra": "baga", "onde": "cena", "ve": "a baga de azevinho na mão dele", "id": "objeto.hollyberries_ground"}]},
 "termos": [{"termo": "traço", "explica": "traço, característica do personagem", "mostra": "modal"}, {"termo": "Herbalista", "explica": "traço, característica do personagem", "mostra": "modal"}]}
```

### T10 · fecho · regra e envio
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: leia a revista antes de comer cogumelo. Você arriscaria um? Manda pra quem já passou mal. | resumo com a palavra do gancho, pergunta curta e envio ligado ao tema |
| lugar | `cenario.floresta`*, mesa do acampamento@19.42,16.77 | o assunto e o lugar no mesmo quadro |
| luz | 9 h 57 → 10 h 00; sol baixo de lado, filtrado pela copa; só sombra 3D; neblina leve só no fundo (véu até 20%) | a hora só avança; o sol fica entre 15° e 40°, de lado para a câmera |
| roupa | touca, suéter de gola alta claro, colete de caça laranja, jeans e botas de trilha, com terra e folha nos joelhos; sem mochila | roupa por cenário: manhã fria de outono na mata; igual no vídeo inteiro |
| mão | `objeto.magazine` na esquerda, pousa na mesa; mãos livres para o aceno | o conselho vai para a mesa, ao lado da cesta |
| animação | `Loot` em "antes" → `animacao.s_emotewavehi` em "Manda" | duas ações: pousa a revista e acena, em pé, sem zumbi por perto |
| animais | nenhum animal nem zumbi; névoa e mato em movimento | o fecho é dele, com a revista e a cesta |
| objetos | `objeto.gardenbasket_ground` mesa@19.86,17.29; `objeto.mushroomgeneric4` cesta@19.86,17.29 (dentro da cesta); `objeto.mushroomgeneric1` cesta@19.86,17.29 (dentro da cesta); `objeto.bowlsalad_ground` mesa@20.4,17.1 (a salada que ele não comeu); `objeto.survivalmag1`* mesa@19.86,16.88 (a que ele pousa em "antes"); `objeto.fogueira`* chão@19,22 (acesa); `objeto.lantern_hurricane` mesa@20.6,16.8 (apagado: é dia); `objeto.mug_metal` mesa@21.2,16.8; `movel.camping_04_112` chão@14,17 (barraca, ao fundo) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | sobe e abre até o lugar inteiro: ele na mesa e o acampamento cercado de mata | tipo diferente da tomada anterior |
| transição | corte: muda o lugar: do pé de azevinho à mesa, com a revista que acabou de reler na mão; a baga ficou no chão, o cogumelo da T8 já está na cesta e a salada foi afastada para dar lugar à revista | troca com motivo |
| duração | 7,2 s | medido na voz provisória, com a pausa |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda | cada som no quadro da ação |
| modal | C · `Q.bloco` em "leia": PRIMEIRO LEIA em "leia" → SEM CAVEIRA, COMA em "comer" · VOCÊ ARRISCARIA UM? em "Você" | cada peça entra na sua palavra |
| fato | cog-herbalista-fontes | sem conta |
| linha do tempo | 0–0,8 s: em pé, revista já lida na mão; 0,8–3,4 s: pousa ao lado da cesta em "antes"; 3,4–5 s: olha para a câmera na pergunta; 5–6,5 s: acena em "Manda" enquanto a câmera sobe; cesta, revista e salada à vista; a névoa abre | revista e cesta ficam lado a lado: a regra em um quadro |

```tomada
{"fala": "Resumindo: leia a revista antes de comer cogumelo. Você arriscaria um? Manda pra quem já passou mal.",
 "lugar": "cenario.floresta:mesa do acampamento@19.42,16.77",
 "hora": [9.95, 10],
 "acoes": [{"acao": "Loot", "palavra": "antes", "alvo": "mesa@19.86,16.88", "larga": {"item": "objeto.magazine", "mao": "L", "onde": "mesa@19.86,16.88"}}, {"acao": "animacao.s_emotewavehi", "palavra": "Manda", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": "objeto.magazine"},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "sobe", "excecao": null},
 "modais": [{"palavra": "leia", "numeros": [], "nivel": "C"}],
 "objetos": [{"id": "objeto.gardenbasket_ground", "onde": "mesa@19.86,17.29"}, {"id": "objeto.mushroomgeneric4", "onde": "cesta@19.86,17.29", "estado": "dentro da cesta", "dentro": "objeto.gardenbasket_ground"}, {"id": "objeto.mushroomgeneric1", "onde": "cesta@19.86,17.29", "estado": "dentro da cesta", "dentro": "objeto.gardenbasket_ground"}, {"id": "objeto.bowlsalad_ground", "onde": "mesa@20.4,17.1", "estado": "a salada que ele não comeu"}, {"id": "objeto.survivalmag1", "onde": "mesa@19.86,16.88", "estado": "a que ele pousa em \"antes\""}, {"id": "objeto.fogueira", "onde": "chão@19,22", "estado": "acesa"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@20.6,16.8", "estado": "apagado: é dia"}, {"id": "objeto.mug_metal", "onde": "mesa@21.2,16.8"}, {"id": "movel.camping_04_112", "onde": "chão@14,17", "estado": "barraca, ao fundo"}],
 "fontes": [{"id": "objeto.fogueira", "acesa": true}, {"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "é dia"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda", "ambiente": true}],
 "entra_de": "corte",
 "transicao": {"tipo": "corte", "motivo": "muda o lugar: do pé de azevinho à mesa, com a revista que acabou de reler na mão; a baga ficou no chão, o cogumelo da T8 já está na cesta e a salada foi afastada para dar lugar à revista"},
 "fato": {"ids": ["cog-herbalista-fontes"], "conta": "sem conta"},
 "exemplo": {"tipo": "recap", "partes": [{"palavra": "revista", "onde": "cena", "ve": "a revista já lida, que ele pousa na mesa", "id": "objeto.magazine"}, {"palavra": "cogumelo", "onde": "cena", "ve": "a cesta com os cogumelos ao lado", "id": "objeto.gardenbasket_ground"}]}}
```

## Modais
Todas com `Q.bloco` (ícone + título). Máximo de 2 nível A: T0 e T7.

| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| T0 | quatro | `Q.bloco` | NO COMEÇO, A CADA 10 ACHADOS (os dez cogumelos em "dez") · quatro ficam roxos com caveira em "quatro" · contador 0 → 4 COM VENENO | `Item_MushroomGeneric1` + `jogo:SkullPoison` | roxo #C77DFF | A |
| T1 | sete | `Q.bloco` | 7 TIPOS DE COGUMELO, lado a lado · os sete acendem iguais, em roxo, em "têm o mesmo risco" | `Item_MushroomGeneric1` a `Item_MushroomGeneric7` | osso | B |
| T2 | bom | `Q.bloco` | MESMO TIPO: BOM (verde, em "bom") · VENENOSO (roxo, em "venenoso") | `Item_MushroomGeneric1` + `jogo:SkullPoison` | verde / roxo | B |
| T3 | Mal-estar | `Q.bloco` | O QUE ACONTECE: MAL-ESTAR, com o ícone do jogo, em "Mal-estar" · a barra de VIDA desce, sem escala, em "vida" | `Mood_Nauseous` + `Status_InjuredMajor` | roxo → vermelho | B |
| T4 | sua lista | `Q.bloco` | INVENTÁRIO, SUA LISTA DE ITENS em "sua lista" · COGUMELO DESCONHECIDO em "só" | `Item_MushroomGeneric1` | osso | C |
| T5 | Revista | `Q.bloco` | REVISTA: SOBREVIVÊNCIA NA NATUREZA · MOSTRA QUAL TEM VENENO, que vira ONDE PROCURAR em "Ela" · LIVRARIA · BIBLIOTECA · CAMPING (juntos, em "livraria") | `Item_Magazine_Survival1` | verde | B |
| T6 | ler | `Q.bloco` | NOME NO INVENTÁRIO: COGUMELO DESCONHECIDO em "ler" → COGUMELO VENENOSO, com caveira, em "Cogumelo" · VALE PARA OS JÁ GUARDADOS em "Vale" | `Item_MushroomGeneric1` + `jogo:SkullPoison` | roxo | B |
| T7 | cogumelo | `Q.bloco` | TESTE SEM REVISTA (título) · COGUMELO NA TIGELA em "cogumelo" · → SE TEM CAVEIRA, NÃO COMA, em "caveira" | `Item_Magazine_Survival1` + `Item_Bowl` + `Item_MushroomGeneric1` + `jogo:SkullPoison` | roxo | A |
| T8 | Coleta | `Q.bloco` | COLETA sobe e RISCO desce, as barras em "Coleta", sem escala · CADA ACHADO TREINA em "cada" · troca por O RISCO NUNCA ZERA, em roxo, em "Mas" | `Item_MushroomGeneric1` + `jogo:SkullPoison` | verde / roxo | B |
| T9 | Pegue | `Q.bloco` | AO CRIAR O PERSONAGEM: PROFISSÃO · GUARDA FLORESTAL em "Guarda" · TRAÇO · HERBALISTA em "Herbalista" · TRAÇO · SOBREVIVENCIALISTA em "Sobrevivencialista" · COGUMELO VENENOSO e FRUTO VENENOSO (nome da baga no jogo), com a caveira, em "cogumelo" e "baga" | `profession_parkranger2`, `trait_herbalist`, `trait_wildernessknowledge`, `Item_MushroomGeneric1`, `Item_HollyBerries`, `jogo:SkullPoison` | verde / roxo | B |
| T10 | leia | `Q.bloco` | PRIMEIRO LEIA em "leia" → SEM CAVEIRA, COMA em "comer" · VOCÊ ARRISCARIA UM? em "Você" | `Item_Magazine_Survival1` | verde | C |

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
▪ A Revista: Sobrevivência na Natureza mostra a caveira, até nos já guardados (livraria, biblioteca, loja de camping)
▪ Guarda Florestal, Herbalista e Sobrevivencialista já começam sabendo, também das bagas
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
3. A Revista: Sobrevivência na Natureza, os traços Herbalista e Sobrevivencialista ou a profissão Guarda Florestal mostram a caveira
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
É que o mesmo tipo pode ser bom ou venenoso. O jogo sorteia o veneno a cada achado.

[sério] E se comer um com bastante veneno? Aparece o Mal-estar, um aviso de doença, e sua vida começa a cair.
Então, como saber qual é qual? O inventário, sua lista de itens, mostra só Cogumelo Desconhecido.
Para descobrir, leia a Revista: Sobrevivência na Natureza. Ela pode aparecer em livraria, biblioteca e loja de camping.
Depois de ler, o venenoso aparece como Cogumelo Venenoso, com caveira. Vale até para os já guardados.

[confiante] Não tem a revista? Monte uma salada com o cogumelo numa tigela. Se aparecer caveira nela, não coma.
Quer achar menos veneno? Suba a Coleta, a habilidade de procurar na mata: cada achado treina. Mas o risco nunca zera.
Quer começar já sabendo? Pegue a profissão Guarda Florestal. Ou um traço, característica do personagem: Herbalista ou Sobrevivencialista. Eles revelam cogumelo e baga com veneno.

[animado] Resumindo: leia a revista antes de comer cogumelo. Você arriscaria um? Manda pra quem já passou mal.

## Ideias para outros vídeos
- A curva da Coleta: 40% no começo, 25% no nível 5 e 10% no nível 10 (`cog-veneno-chance`).
- Passou mal? Capim-limão tira 12 de veneno e 12 de enjoo (`cog-capim-limao`), e cozinhar não resolve (`cog-cozinhar`).
- Bagas: quais tipos nunca têm veneno, quais podem ter e quais sempre têm (`Berries.lua`).
- Tudo o que a Revista: Sobrevivência na Natureza ensina além do veneno.
- Estômago de Ferro × Estômago Fraco: metade ou dobro do veneno.

## Pendências
- **Caveira na salada (T7): confirmada no código da B42.22 em 24/12.** `EvolvedRecipe.addItem` → `addPoison` passa o veneno para o prato e grava quem montou (`addedPoisonBy`); a Salada não tem `HerbalistType`, então `IsoGameCharacter.isKnownPoison` devolve verdadeiro para quem montou, mesmo sem a revista; `ISInventoryPane.lua` desenha `SkullPoison.png`. O teste vale para o cogumelo que entrou na tigela, não para o resto da pilha. Não foi rodado com o jogo aberto.
- **Mesa (montagem):** a faca, a carne e a bússola do mapa saem do tampo para dar lugar à cesta, à tigela e à revista; mesa, caneca, lampião e lugar ficam iguais.
- **Fora do mapa, pôr na montagem:** cogumelos do toco (T1), o 2º cogumelo do chão (T0 e T8), as folhas `d_floorleaves_1_11` do canteiro, cesta com os cogumelos, tigela e revista. Em T2 a muda e o cogumelo do mapa dividem o mesmo ladrilho: separar como na ficha.
- **Roupa:** conferir `Hat_Beany` e `Jumper_PoloNeck` claros no `visual.itens` (no jogo a cor é sorteada).
- `cenario_para.py "Coleta"` não achou cenário adaptado; lugar definido pela pauta. O nicho do cabeçalho é o que o Jose já marcou para `floresta`.
