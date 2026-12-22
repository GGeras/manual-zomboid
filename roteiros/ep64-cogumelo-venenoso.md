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
destaque: roxo; nível A em T0 (4 em 10) e T9 (a salada denuncia)
variacoes: objeto.mushroomgeneric4, objeto.mushroomgeneric5, objeto.mushroomgeneric7, objeto.gardenbasket_ground
tomadas: aguardando — revisor-roteiro SEM ACHADO em 22/12 (11 tomadas, T0–T10); falta conferir_roteiro.py, que roda com o cfg
---

# EP64 — Cogumelo venenoso: 4 em 10 · ROTEIRO v1

**Gancho:** "No começo, quatro em cada dez cogumelos que você acha são venenosos."
**Virada (capa):** a salada denuncia o veneno
**Regra prática:** leia a revista Sobrevivência na Natureza antes de comer cogumelo da mata.
**Duração:** 168 palavras ÷ 2,6 = 65 s de voz + 9,6 s de pausas = 74 s; 11 tomadas.
**Aviso:** tudo aqui é regra do videogame. A legenda das três redes diz que não vale para cogumelo de verdade.

## Por que este ângulo
- **EP21 já disse e fica fora:** Investigar Área e a tecla End, raio de busca, clima, agachar, onde cada coisa nasce, estação e foco. Dele só volta o Herbalista, que lá era uma frase.
- **Novo:** o veneno é sorteado por achado, a aparência não diz nada, o nível reduz mas nunca zera, a revista faz o papel do traço e o prato que você monta mostra a caveira.
- **EP65 (pratos evoluídos) é vizinho:** a salada entra só como detector; receita e bônus de prato ficam lá.

## Curva de retenção
Segundos do vídeo (abertura de 0 a 2 s), estimados por palavras ÷ 2,6, sem as pausas entre degraus.

| s | o que prende |
|---|---|
| 2,0 | **gancho**: 4 em 10 são venenosos |
| 6,6 | quebra de crença: olhar não ajuda |
| 12,0 | sorteio por achado |
| 18,5 | ponte: dá para diminuir |
| 23,9 | a queda na tela; "nunca chegam a zero" |
| 32,0 | **laço 1**: como saber? |
| 35,5 | a resposta |
| 43,2 | recompensa: a cesta inteira se revela |
| 45,5 | o perigo real |
| 52,0 | **virada**: a salada denuncia o veneno |
| 60,1 | regra, pergunta e envio |
| 66,6 | fim da voz |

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
| efeito | `efeito.luz_fogueira` | sim | luz da fogueira |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`*, `som.agricultura_e_pesca_bushes1_ogg`*, `som.ambiente_e_clima_campfire_wav`*, `som.jogo_b42_player_reading_book_open_01_ogg`*, `som.jogo_b42_player_reading_book_page_flip_01_ogg`*, `som.itens_e_comida_pz_eating_wav`*, `som.itens_e_comida_pz_openbag_wav`* | nenhum som está aprovado | ambiente e ações |
| som | `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg` | não * (importado 22/12) | o cogumelo entra na tigela (ISAddItemInRecipe) |

## Identidade
- **Paleta:** verde-musgo e ocre de outono, neblina clara ao fundo (cor do jogo, sem tinta), roxo só no veneno.
- **Luz:** a neblina abre junto com a informação: fechada no gancho, quase fora de cena na salada.
- **Câmera:** baixa e perto do chão nas coletas; de cima na mesa.
- **Ação:** coletar no chão (`Forage`).
- **Objeto-símbolo:** a cesta de cogumelos. **Acessório:** nenhum; a cesta fica na mesa.
- **Diferença do vizinho:** EP63 é oficina, ferro e laranja; EP65 é cozinha fechada, noite e vermelho. Aqui é mata aberta, manhã e roxo.

## Decupagem
### T0 · gancho · quatro em cada dez
| campo | decisão | motivo |
|---|---|---|
| fala | No começo, quatro em cada dez cogumelos que você acha são venenosos. | perda com número no primeiro segundo |
| lugar | `cenario.floresta`*, canteiro de cogumelos@20.4,28.2 | o assunto e o lugar no mesmo quadro |
| luz | 8 h 00 → 8 h 06; sol baixo filtrado pela copa, neblina leve só no fundo (véu até 20%) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | vazia: vai colher; pega `objeto.mushroomgeneric1_hand` na esquerda | item pousado antes do gesto |
| animação | `Forage` → `Loot:low` em "cogumelos" | ação-assinatura: coletar no chão |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `objeto.mushroomgeneric1` chão@20.4,29; `objeto.mushroomgeneric4` chão@20,29.4; `vegetacao.f_bushes_1_102` chão@21.9,29.36; `vegetacao.d_floorleaves_1_11` chão@20.9,28.4 | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | folhas secas e terra com grama | piso real do mapa |
| câmera | abre do alto e desce até o médio: a mata inteira, depois o cogumelo na mão | tipo diferente da tomada anterior |
| transição | corte (da abertura) | troca com motivo |
| duração | 4,6 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda; `som.agricultura_e_pesca_bushes1_ogg`* a mão afasta as folhas no contato do s_forage | no quadro da ação |
| modal | A · `Q.bloco`: NO COMEÇO · dez cogumelos em duas linhas de 5, quatro ficam roxos com caveira · contador 0 → 4 EM 10 em "quatro" | entra na palavra |
| fato | cog-veneno-chance | 10 + (10 − 0) × 3 = 40% |

```tomada
{"fala": "No começo, quatro em cada dez cogumelos que você acha são venenosos.",
 "lugar": "cenario.floresta:canteiro de cogumelos@20.4,28.2",
 "hora": [8, 8.1],
 "acoes": [{"acao": "Forage", "alvo": "cogumelo@20.4,29"}, {"acao": "Loot:low", "palavra": "cogumelos", "alvo": "cogumelo@20.4,29", "pega": {"item": "objeto.mushroomgeneric1_hand", "mao": "L"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto-desce", "excecao": null},
 "modais": [{"palavra": "quatro", "numeros": [4, 10], "nivel": "A"}],
 "objetos": [{"id": "objeto.mushroomgeneric1", "onde": "chão@20.4,29"}, {"id": "objeto.mushroomgeneric4", "onde": "chão@20,29.4"}, {"id": "vegetacao.f_bushes_1_102", "onde": "chão@21.9,29.36"}, {"id": "vegetacao.d_floorleaves_1_11", "onde": "chão@20.9,28.4"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda"}, {"id": "som.agricultura_e_pesca_bushes1_ogg", "causa": "a mão afasta as folhas no contato do s_forage"}],
 "entra_de": "abertura",
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "quatro", "onde": "modal", "ve": "contador de 0 a 4 em 10: quatro dos dez cogumelos ficam roxos com caveira"}, {"palavra": "cogumelos", "onde": "cena", "id": "objeto.mushroomgeneric1", "ve": "o cogumelo do canteiro que ele colhe"}]}}
```

### T1 · fácil · a aparência engana
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro: não adianta decorar a aparência. Os sete cogumelos da mata têm chance igual. | derruba o que todo iniciante tenta |
| lugar | `cenario.floresta`*, beira do toco@21,33 | o assunto e o lugar no mesmo quadro |
| luz | 8 h 12 → 8 h 18; sol baixo filtrado pela copa, neblina leve só no fundo (véu até 20%) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | `objeto.mushroomgeneric1_hand` na esquerda; pousa no toco ao lado dos outros | item pousado antes do gesto |
| animação | `Emote:no` em "não" → `Loot:low` em "aparência" | nega com a cabeça junto do "não" (a mão do cogumelo fica parada); depois compara os cogumelos |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `objeto.mushroomgeneric1` toco@20.8,33.8 (o que ele pousa); `objeto.mushroomgeneric4` toco@21.1,33.8; `objeto.mushroomgeneric5` toco@20.9,34.1; `objeto.mushroomgeneric7` toco@21.2,34.1; `vegetacao.e_stumps_JUMBOXL_11` chão@21,34 | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra com folhas | piso real do mapa |
| câmera | perto, item e mãos em destaque: os cogumelos lado a lado no toco | tipo diferente da tomada anterior |
| transição | corte: anda até o toco | troca com motivo |
| duração | 5,4 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda | no quadro da ação |
| modal | B · `Q.bloco`: 7 TIPOS · CHANCE IGUAL (linhas de 4 e 3 ícones) em "sete" | entra na palavra |
| fato | cog-tipos-iguais | sem conta |

```tomada
{"fala": "Primeiro: não adianta decorar a aparência. Os sete cogumelos da mata têm chance igual.",
 "lugar": "cenario.floresta:beira do toco@21,33",
 "hora": [8.2, 8.3],
 "acoes": [{"acao": "Emote:no", "palavra": "não", "alvo": "camera"}, {"acao": "Loot:low", "palavra": "aparência", "alvo": "toco@20.8,33.8", "larga": {"item": "objeto.mushroomgeneric1_hand", "mao": "L", "onde": "toco@20.8,33.8"}}],
 "maos_inicio": {"R": null, "L": "objeto.mushroomgeneric1_hand"},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "sete", "numeros": [7], "nivel": "B"}],
 "objetos": [{"id": "objeto.mushroomgeneric1", "onde": "toco@20.8,33.8", "estado": "o que ele pousa"}, {"id": "objeto.mushroomgeneric4", "onde": "toco@21.1,33.8"}, {"id": "objeto.mushroomgeneric5", "onde": "toco@20.9,34.1"}, {"id": "objeto.mushroomgeneric7", "onde": "toco@21.2,34.1"}, {"id": "vegetacao.e_stumps_JUMBOXL_11", "onde": "chão@21,34"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "aparência", "onde": "cena", "id": "objeto.mushroomgeneric4", "ve": "cogumelos bem diferentes lado a lado no toco"}, {"palavra": "sete", "onde": "modal", "ve": "os 7 ícones acendem juntos, com a mesma chance"}]}}
```

### T2 · fácil · sorteio a cada achado
| campo | decisão | motivo |
|---|---|---|
| fala | O veneno é sorteado a cada achado: o mesmo tipo pode ser bom hoje e venenoso amanhã. | a regra base |
| lugar | `cenario.floresta`*, outro canteiro@8.5,16.1 | o assunto e o lugar no mesmo quadro |
| luz | 8 h 36 → 8 h 42; sol baixo filtrado pela copa, neblina leve só no fundo (véu até 20%) | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | vazia: colhe; pega `objeto.mushroomgeneric1_hand` na esquerda | item pousado antes do gesto |
| animação | `Forage` → `Loot:low` em "bom" | novo achado, novo sorteio |
| animais | `animal.doe` ao fundo, pastando longe do quadro da mão | mata viva; sem cobrir com modal |
| objetos | `objeto.mushroomgeneric1` chão@8.5,15.3; `vegetacao.d_plants_1_26` chão@6.1,15.94; `vegetacao.arvore_dogwood_muda` chão@8,14.6 | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | folhas e terra | piso real do mapa |
| câmera | médio, de perfil, na altura do peito: ele agachado, cogumelo entre as mãos | tipo diferente da tomada anterior |
| transição | corte: outro canteiro, meia hora depois | troca com motivo |
| duração | 6,5 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda; `som.agricultura_e_pesca_bushes1_ogg`* a mão afasta as folhas no contato do s_forage | no quadro da ação |
| modal | B · `Q.bloco`: MESMO TIPO: HOJE BOM (verde) · AMANHÃ VENENOSO (roxo, em "venenoso") em "bom" | entra na palavra |
| fato | cog-veneno-sorteio | sem conta |

```tomada
{"fala": "O veneno é sorteado a cada achado: o mesmo tipo pode ser bom hoje e venenoso amanhã.",
 "lugar": "cenario.floresta:outro canteiro@8.5,16.1",
 "hora": [8.6, 8.7],
 "acoes": [{"acao": "Forage", "alvo": "cogumelo@8.5,15.3"}, {"acao": "Loot:low", "palavra": "bom", "alvo": "cogumelo@8.5,15.3", "pega": {"item": "objeto.mushroomgeneric1_hand", "mao": "L"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "bom", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.mushroomgeneric1", "onde": "chão@8.5,15.3"}, {"id": "vegetacao.d_plants_1_26", "onde": "chão@6.1,15.94"}, {"id": "vegetacao.arvore_dogwood_muda", "onde": "chão@8,14.6"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda"}, {"id": "som.agricultura_e_pesca_bushes1_ogg", "causa": "a mão afasta as folhas no contato do s_forage"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "achado", "onde": "animacao", "ve": "ele procura no canteiro: cada achado é um sorteio"}, {"palavra": "bom", "onde": "modal", "ve": "HOJE: o ícone do cogumelo com BOM, verde"}, {"palavra": "venenoso", "onde": "modal", "ve": "AMANHÃ: o mesmo ícone com a caveira, roxo"}]}}
```

### T3 · médio · como diminuir o risco
| campo | decisão | motivo |
|---|---|---|
| fala | Agora, como diminuir o risco: suba a Coleta, a habilidade de procurar na mata. | ponte e termo explicado |
| lugar | `cenario.floresta`*, clareira@20.5,20.2 | o assunto e o lugar no mesmo quadro |
| luz | 9 h 00 → 9 h 05; sol filtrado, neblina abrindo; fogueira acesa a 2,3 m | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | vazia: os cogumelos já estão na cesta da mesa | item pousado antes do gesto |
| animação | `Emote:thumbsup` em "Coleta" | aprova o caminho |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `objeto.gardenbasket_ground` mesa@20.1,16.8; `objeto.fogueira`* chão@19,22 (acesa); `objeto.cookingpotforgedground` chão@20,22.9; `objeto.lantern_hurricane` mesa@20.6,16.8 (apagado: é dia) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | do alto, parado: o acampamento inteiro com ele no centro, de frente | tipo diferente da tomada anterior |
| transição | corte: volta ao acampamento | troca com motivo |
| duração | 5,4 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_campfire_wav`* a fogueira acesa | no quadro da ação |
| modal | C · `Q.bloco`: COLETA · PROCURAR NA MATA em "Coleta" | entra na palavra |
| fato | col-nivel, cog-veneno-chance | subir a Coleta reduz a chance |

```tomada
{"fala": "Agora, como diminuir o risco: suba a Coleta, a habilidade de procurar na mata.",
 "lugar": "cenario.floresta:clareira@20.5,20.2",
 "hora": [9, 9.08],
 "acoes": [{"acao": "Emote:thumbsup", "palavra": "Coleta", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": null},
 "modais": [{"palavra": "Coleta", "numeros": [], "nivel": "C"}],
 "objetos": [{"id": "objeto.gardenbasket_ground", "onde": "mesa@20.1,16.8"}, {"id": "objeto.fogueira", "onde": "chão@19,22", "estado": "acesa"}, {"id": "objeto.cookingpotforgedground", "onde": "chão@20,22.9"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@20.6,16.8", "estado": "apagado: é dia"}],
 "fontes": [{"id": "objeto.fogueira", "acesa": true}, {"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "é dia"}],
 "sons": [{"id": "som.ambiente_e_clima_campfire_wav", "causa": "a fogueira acesa"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "termo", "partes": [{"palavra": "Coleta", "onde": "modal", "ve": "o nome da habilidade entra com o ícone do cogumelo"}, {"palavra": "procurar", "onde": "cena", "id": "objeto.gardenbasket_ground", "ve": "a cesta com o que ele achou na mata"}]},
 "termos": [{"termo": "Coleta", "explica": "a habilidade de procurar na mata", "mostra": "modal"}]}
```

### T4 · médio · nunca chegam a zero
| campo | decisão | motivo |
|---|---|---|
| fala | No nível cinco, os quarenta por cento caem para vinte e cinco; no dez, para dez, e nunca chegam a zero. | a curva real, com verbo |
| lugar | `cenario.floresta`*, clareira@20.5,20.2 | o assunto e o lugar no mesmo quadro |
| luz | 9 h 06 → 9 h 12; sol filtrado, neblina abrindo; fogueira acesa a 2,3 m | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | vazia: os cogumelos já estão na cesta da mesa | item pousado antes do gesto |
| animação | `Emote:no` em "nunca" | nega o zero; antes ele olha a modal, parado |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `objeto.gardenbasket_ground` mesa@20.1,16.8; `objeto.fogueira`* chão@19,22 (acesa); `objeto.cookingpotforgedground` chão@20,22.9; `objeto.lantern_hurricane` mesa@20.6,16.8 (apagado: é dia) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | perto: rosto e peito, de frente | tipo diferente da tomada anterior |
| transição | mistura: do polegar para parado | mesma conversa |
| duração | 8,1 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_campfire_wav`* a fogueira acesa | no quadro da ação |
| modal | B · `Q.bloco`: contadores COLETA 5: 40% → 25% em "vinte" · COLETA 10: 25% → 10% em "para dez" em "cinco" | entra na palavra |
| fato | cog-veneno-chance | nível 5: 10 + 15 = 25%; nível 10: 10% |

```tomada
{"fala": "No nível cinco, os quarenta por cento caem para vinte e cinco; no dez, para dez, e nunca chegam a zero.",
 "lugar": "cenario.floresta:clareira@20.5,20.2",
 "hora": [9.1, 9.2],
 "acoes": [{"acao": "Emote:no", "palavra": "nunca", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "cinco", "numeros": [40, 5, 25, 10], "nivel": "B"}],
 "objetos": [{"id": "objeto.gardenbasket_ground", "onde": "mesa@20.1,16.8"}, {"id": "objeto.fogueira", "onde": "chão@19,22", "estado": "acesa"}, {"id": "objeto.cookingpotforgedground", "onde": "chão@20,22.9"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@20.6,16.8", "estado": "apagado: é dia"}],
 "fontes": [{"id": "objeto.fogueira", "acesa": true}, {"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "é dia"}],
 "sons": [{"id": "som.ambiente_e_clima_campfire_wav", "causa": "a fogueira acesa"}],
 "entra_de": "T3.fim",
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "vinte", "onde": "modal", "ve": "COLETA 5: contador desce de 40% a 25%"}, {"palavra": "para dez", "onde": "modal", "ve": "COLETA 10: contador desce de 25% a 10%"}, {"palavra": "nunca", "onde": "animacao", "ve": "nega com a cabeça: o zero não chega"}]}}
```

### T5 · médio · nome sem resposta
| campo | decisão | motivo |
|---|---|---|
| fala | Então, como saber? O jogo só mostra Cogumelo Desconhecido. | o que o jogador vê na tela |
| lugar | `cenario.floresta`*, mesa do acampamento@20,18.2 | o assunto e o lugar no mesmo quadro |
| luz | 9 h 18 → 9 h 24; sol de lado na mesa, neblina só ao fundo | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | vazia: o cogumelo está na mesa | item pousado antes do gesto |
| animação | `Emote:shrug` em "como" | dúvida: dá de ombros |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `objeto.survivalmag1` mesa@20.9,17.2; `objeto.mushroomgeneric1` mesa@20.4,17.2; `objeto.gardenbasket_ground` mesa@20.1,16.8; `objeto.mug_metal` mesa@21.2,16.8; `objeto.lantern_hurricane` mesa@20.6,16.8 (apagado: é dia) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | médio, de perfil, na altura do peito: ele atrás da mesa, cogumelo na frente | tipo diferente da tomada anterior |
| transição | corte: foi até a mesa | troca com motivo |
| duração | 3,5 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda | no quadro da ação |
| modal | C · `Q.bloco`: COGUMELO DESCONHECIDO em "Desconhecido" | entra na palavra |
| fato | cog-nome | sem conta |

```tomada
{"fala": "Então, como saber? O jogo só mostra Cogumelo Desconhecido.",
 "lugar": "cenario.floresta:mesa do acampamento@20,18.2",
 "hora": [9.3, 9.4],
 "acoes": [{"acao": "Emote:shrug", "palavra": "como", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "Desconhecido", "numeros": [], "nivel": "C"}],
 "objetos": [{"id": "objeto.survivalmag1", "onde": "mesa@20.9,17.2"}, {"id": "objeto.mushroomgeneric1", "onde": "mesa@20.4,17.2"}, {"id": "objeto.gardenbasket_ground", "onde": "mesa@20.1,16.8"}, {"id": "objeto.mug_metal", "onde": "mesa@21.2,16.8"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@20.6,16.8", "estado": "apagado: é dia"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda"}],
 "entra_de": "corte",
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "é dia"}],
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "como", "onde": "animacao", "ve": "dá de ombros: não dá para saber olhando"}, {"palavra": "Desconhecido", "onde": "modal", "ve": "o nome que o jogo mostra, com o ícone do cogumelo"}]}}
```

### T6 · médio · Herbalista ou revista
| campo | decisão | motivo |
|---|---|---|
| fala | O traço Herbalista, vantagem da criação do personagem, ou a revista Sobrevivência na Natureza resolve: o venenoso ganha uma caveira. | a resposta, com o termo explicado; a fala não diz que são as únicas fontes |
| lugar | `cenario.floresta`*, mesa do acampamento@20,18.2 | o assunto e o lugar no mesmo quadro |
| luz | 9 h 30 → 9 h 48; sol de lado na mesa | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | pega `objeto.survivalmag1` da mesa com a esquerda (modelo de mão do jogo: Magazine) | item pousado antes do gesto |
| animação | `Loot` em "vantagem" → `Read:book` em "revista" | o jogo usa Read:book e a revista na mão secundária (ISReadABook) |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `objeto.mug_metal` mesa@21.2,16.8; `objeto.survivalmag1` mesa@20.9,17.2; `objeto.mushroomgeneric1` mesa@20.4,17.2; `objeto.gardenbasket_ground` mesa@20.1,16.8; `objeto.lantern_hurricane` mesa@20.6,16.8 (apagado: é dia) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | perto, item e mãos em destaque: a revista aberta, a capa legível | tipo diferente da tomada anterior |
| transição | mistura: da dúvida para a revista | troca com motivo |
| duração | 7,7 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.jogo_b42_player_reading_book_open_01_ogg`* abre a revista; `som.jogo_b42_player_reading_book_page_flip_01_ogg`* vira a página | no quadro da ação |
| modal | B · `Q.bloco`: TRAÇO HERBALISTA · ou · REVISTA → CAVEIRA (cada parte na sua palavra) em "traço" | entra na palavra |
| fato | cog-herbalista-fontes, cog-nome | sem conta |

```tomada
{"fala": "O traço Herbalista, vantagem da criação do personagem, ou a revista Sobrevivência na Natureza resolve: o venenoso ganha uma caveira.",
 "lugar": "cenario.floresta:mesa do acampamento@20,18.2",
 "hora": [9.5, 9.8],
 "acoes": [{"acao": "Loot", "palavra": "vantagem", "alvo": "mesa@20.9,17.2", "pega": {"item": "objeto.magazine", "mao": "L"}}, {"acao": "Read:book", "palavra": "revista", "alvo": "-"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "traço", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.mug_metal", "onde": "mesa@21.2,16.8"}, {"id": "objeto.survivalmag1", "onde": "mesa@20.9,17.2"}, {"id": "objeto.mushroomgeneric1", "onde": "mesa@20.4,17.2"}, {"id": "objeto.gardenbasket_ground", "onde": "mesa@20.1,16.8"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@20.6,16.8", "estado": "apagado: é dia"}],
 "sons": [{"id": "som.jogo_b42_player_reading_book_open_01_ogg", "causa": "abre a revista"}, {"id": "som.jogo_b42_player_reading_book_page_flip_01_ogg", "causa": "vira a página"}],
 "entra_de": "T5.fim",
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "é dia"}],
 "exemplo": {"tipo": "termo", "partes": [{"palavra": "traço", "onde": "modal", "ve": "o ícone do traço Herbalista"}, {"palavra": "revista", "onde": "animacao", "ve": "abre a revista e lê"}, {"palavra": "caveira", "onde": "modal", "ve": "a caveira entra no ícone do cogumelo venenoso"}]},
 "termos": [{"termo": "traço", "explica": "vantagem da criação do personagem", "mostra": "modal"}, {"termo": "Herbalista", "explica": "o venenoso ganha uma caveira", "mostra": "modal"}]}
```

### T7 · médio · vale para o que já colheu
| campo | decisão | motivo |
|---|---|---|
| fala | Vale até para cogumelo já guardado. | surpresa útil: não jogar fora |
| lugar | `cenario.floresta`*, mesa do acampamento@20,18.2 | o assunto e o lugar no mesmo quadro |
| luz | 9 h 54 → 10 h 00; sol de lado na mesa | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | revista já na mesa; tira `objeto.mushroomgeneric4_hand` da cesta com a esquerda | item pousado antes do gesto |
| animação | `Loot` em "cogumelo"; reação do kit: decepcao em "guardado" | tira da cesta o que já estava lá e se surpreende (o modelo do jogo não tem pálpebra: reação de cabeça e peito) |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `objeto.gardenbasket_ground` mesa@20.1,16.8; `objeto.survivalmag1` mesa@20.9,17.2 (fechada); `objeto.mushroomgeneric1` mesa@20.4,17.2; `objeto.lantern_hurricane` mesa@20.6,16.8 (apagado: é dia) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | do alto, parado: a mesa de cima: cesta, revista e a mão | tipo diferente da tomada anterior |
| transição | corte: alguns minutos depois, a revista pousada | troca com motivo |
| duração | 2,3 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.itens_e_comida_pz_openbag_wav`* a mão entra na cesta | no quadro da ação |
| modal | B · `Q.bloco`: COGUMELO DESCONHECIDO → COGUMELO VENENOSO em "guardado" | entra na palavra |
| fato | cog-nome | sem conta |

```tomada
{"fala": "Vale até para cogumelo já guardado.",
 "lugar": "cenario.floresta:mesa do acampamento@20,18.2",
 "hora": [9.9, 10],
 "acoes": [{"acao": "Loot", "palavra": "cogumelo", "alvo": "cesta@20.1,16.8", "pega": {"item": "objeto.mushroomgeneric4_hand", "mao": "L"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": null},
 "modais": [{"palavra": "guardado", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "objeto.gardenbasket_ground", "onde": "mesa@20.1,16.8"}, {"id": "objeto.survivalmag1", "onde": "mesa@20.9,17.2", "estado": "fechada"}, {"id": "objeto.mushroomgeneric1", "onde": "mesa@20.4,17.2"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@20.6,16.8", "estado": "apagado: é dia"}],
 "sons": [{"id": "som.itens_e_comida_pz_openbag_wav", "causa": "a mão entra na cesta"}],
 "entra_de": "corte",
 "reacoes": [{"tipo": "decepcao", "palavra": "guardado"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "é dia"}],
 "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "cogumelo", "onde": "cena", "id": "objeto.mushroomgeneric4_hand", "ve": "tira da cesta um que já estava lá"}, {"palavra": "guardado", "onde": "modal", "ve": "o nome muda de Cogumelo Desconhecido para Cogumelo Venenoso, com caveira"}]}}
```

### T8 · extra · o que ele faz
| campo | decisão | motivo |
|---|---|---|
| fala | E se você comer um com muito veneno? Dá mal-estar, e a vida começa a cair. | a consequência, sem número inventado |
| lugar | `cenario.floresta`*, beira do tronco@17.8,24.2 | o assunto e o lugar no mesmo quadro |
| luz | 10 h 06 → 10 h 24; sol filtrado; fogueira a 2,5 m | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | `objeto.mushroomgeneric4_hand` na esquerda; come | item pousado antes do gesto |
| animação | `Eat:eatsmall` em "comer" → `animacao.s_emotepainstomach` em "mal-estar" | come e sente a barriga |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `vegetacao.e_stumps_JUMBOXXL_8` chão@17,25; `objeto.axe_old` chão@16,24; `objeto.fogueira`* chão@19,22 (acesa) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra com folhas | piso real do mapa |
| câmera | médio, de perfil, na altura do peito: aproxima quando a dor começa | tipo diferente da tomada anterior |
| transição | corte: ele de pé junto ao tronco, longe da mesa | troca com motivo |
| duração | 6,5 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.itens_e_comida_pz_eating_wav`* a mordida | no quadro da ação |
| modal | B · `Q.bloco`: VENENO → MAL-ESTAR → VIDA CAINDO (barra sem escala) em "mal-estar" | entra na palavra |
| fato | cog-veneno-efeito | sem número na fala: depende da força sorteada e da porção |

```tomada
{"fala": "E se você comer um com muito veneno? Dá mal-estar, e a vida começa a cair.",
 "lugar": "cenario.floresta:beira do tronco@17.8,24.2",
 "hora": [10.1, 10.4],
 "acoes": [{"acao": "Eat:eatsmall", "palavra": "comer", "alvo": "-", "larga": {"item": "objeto.mushroomgeneric4_hand", "mao": "L", "onde": "comido (some na boca, no fim do clipe)"}}, {"acao": "animacao.s_emotepainstomach", "palavra": "mal-estar", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": "objeto.mushroomgeneric4_hand"},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "mal-estar", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "vegetacao.e_stumps_JUMBOXXL_8", "onde": "chão@17,25"}, {"id": "objeto.axe_old", "onde": "chão@16,24"}, {"id": "objeto.fogueira", "onde": "chão@19,22", "estado": "acesa"}],
 "fontes": [{"id": "objeto.fogueira", "acesa": true}],
 "passagem": "o enjoo leva um tempo: minutos dentro da tomada",
 "sons": [{"id": "som.itens_e_comida_pz_eating_wav", "causa": "a mordida"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "comer", "onde": "animacao", "ve": "come o cogumelo"}, {"palavra": "mal-estar", "onde": "animacao", "ve": "dobra o corpo com a mão na barriga"}, {"palavra": "vida", "onde": "modal", "ve": "a barra de vida, sem escala, desce"}]}}
```

### T9 · extra · a salada denuncia
| campo | decisão | motivo |
|---|---|---|
| fala | Mas tem um truque: faça uma salada com o cogumelo. Se a caveira aparecer, ele tem veneno, e o prato também. | virada: detector de graça |
| lugar | `cenario.floresta`*, mesa do acampamento@20,18.2 | o assunto e o lugar no mesmo quadro |
| luz | 10 h 36 → 10 h 48; sol de lado na mesa, neblina quase fora | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | pega `objeto.mushroomgeneric5_hand` da mesa com a direita; põe na tigela | item pousado antes do gesto |
| animação | `Loot` em "truque" → `Craft` em "salada"; reação do kit: nojo em "caveira" | monta o prato e recua o rosto quando a caveira aparece |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `objeto.bowlground` mesa@20.8,17.2 (vira `objeto.bowlsalad_ground` em "salada"); `objeto.mushroomgeneric5` mesa@20.4,17.2; `objeto.gardenbasket_ground` mesa@20.1,16.8; `objeto.lantern_hurricane` mesa@20.6,16.8 (apagado: é dia) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | perto, item e mãos em destaque: a tigela e as mãos; em "caveira", aproximação curta enquanto o rosto recua | tipo diferente da tomada anterior |
| transição | corte: volta à mesa | troca com motivo |
| duração | 8,1 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg` o cogumelo entra na tigela | no quadro da ação |
| modal | A · `Q.bloco`: TIGELA + COGUMELO → SALADA COM VENENO, caveira em "caveira" · SEM HERBALISTA em "salada" | entra na palavra |
| fato | cog-prato-caveira | isKnownPoison do prato compara addedPoisonBy com o seu nome |

```tomada
{"fala": "Mas tem um truque: faça uma salada com o cogumelo. Se a caveira aparecer, ele tem veneno, e o prato também.",
 "lugar": "cenario.floresta:mesa do acampamento@20,18.2",
 "hora": [10.6, 10.8],
 "acoes": [{"acao": "Loot", "palavra": "truque", "alvo": "mesa@20.4,17.2", "pega": {"item": "objeto.mushroomgeneric5_hand", "mao": "R"}}, {"acao": "Craft", "palavra": "salada", "alvo": "tigela@20.8,17.2", "larga": {"item": "objeto.mushroomgeneric5_hand", "mao": "R", "onde": "tigela@20.8,17.2"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "salada", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "objeto.bowlground", "onde": "mesa@20.8,17.2", "estado": "vira `objeto.bowlsalad_ground` em \"salada\""}, {"id": "objeto.mushroomgeneric5", "onde": "mesa@20.4,17.2"}, {"id": "objeto.gardenbasket_ground", "onde": "mesa@20.1,16.8"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@20.6,16.8", "estado": "apagado: é dia"}],
 "sons": [{"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "o cogumelo entra na tigela"}],
 "entra_de": "corte",
 "reacoes": [{"tipo": "nojo", "palavra": "caveira"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "é dia"}],
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "salada", "onde": "cena", "id": "objeto.bowlground", "ve": "o cogumelo entra na tigela e ela vira salada"}, {"palavra": "caveira", "onde": "modal", "ve": "a caveira aparece no ícone da salada"}]}}
```

### T10 · fecho · regra e envio
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: leia a revista antes de comer cogumelo. Você arriscaria? Manda pra quem come tudo que acha. | regra + pergunta + envio |
| lugar | `cenario.floresta`*, clareira@22.5,20.8 | o assunto e o lugar no mesmo quadro |
| luz | 11 h 00 → 11 h 06; sol alto filtrado, fogueira acesa | a hora só avança; fonte do jogo |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo (CLAUDE.md 4.3) |
| mão | vazia: tudo ficou na mesa | item pousado antes do gesto |
| animação | `Emote:shrug` em "arriscaria" → `Emote:wavehi` em "Manda" | pergunta e despedida |
| animais | nenhum: o item é o assunto | não disputa o olho |
| objetos | `objeto.gardenbasket_ground` mesa@20.1,16.8; `objeto.survivalmag1` mesa@20.9,17.2 (fechada); `objeto.fogueira`* chão@19,22 (acesa) | 3 ou mais objetos do lugar, apoiados na superfície |
| chão | terra batida | piso real do mapa |
| câmera | sobe e abre até o lugar inteiro: do personagem ao acampamento cercado de mata | tipo diferente da tomada anterior |
| transição | corte: volta ao acampamento | troca com motivo |
| duração | 6,5 s | palavras ÷ 2,6; acertar pela voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* ambiente da mata de manhã, a tomada toda | no quadro da ação |
| modal | C · `Q.bloco`: LEIA ANTES DE COMER em "revista" | entra na palavra |
| fato | cog-herbalista-fontes | sem conta |

```tomada
{"fala": "Resumindo: leia a revista antes de comer cogumelo. Você arriscaria? Manda pra quem come tudo que acha.",
 "lugar": "cenario.floresta:clareira@22.5,20.8",
 "hora": [11, 11.1],
 "acoes": [{"acao": "Emote:shrug", "palavra": "arriscaria", "alvo": "camera"}, {"acao": "Emote:wavehi", "palavra": "Manda", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "sobe", "excecao": null},
 "modais": [{"palavra": "revista", "numeros": [], "nivel": "C"}],
 "objetos": [{"id": "objeto.gardenbasket_ground", "onde": "mesa@20.1,16.8"}, {"id": "objeto.survivalmag1", "onde": "mesa@20.9,17.2", "estado": "fechada"}, {"id": "objeto.fogueira", "onde": "chão@19,22", "estado": "acesa"}],
 "fontes": [{"id": "objeto.fogueira", "acesa": true}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "ambiente da mata de manhã, a tomada toda"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "recap", "partes": [{"palavra": "revista", "onde": "cena", "id": "objeto.survivalmag1", "ve": "a revista já lida, na mesa"}, {"palavra": "cogumelo", "onde": "cena", "id": "objeto.gardenbasket_ground", "ve": "a cesta de cogumelos ao lado"}]}}
```

## Modais
Todas com `Q.bloco` (ícone + título). Máximo de 2 nível A: T0 e T9.

| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| T0 | quatro | `Q.bloco` | NO COMEÇO · dez cogumelos em duas linhas de 5, quatro ficam roxos com caveira · contador 0 → 4 EM 10 | `Item_MushroomGeneric1` + `jogo:SkullPoison` | roxo #C77DFF | A |
| T1 | sete | `Q.bloco` | 7 TIPOS · CHANCE IGUAL (linhas de 4 e 3 ícones) | `Item_MushroomGeneric1` a `Item_MushroomGeneric7` | osso | B |
| T2 | bom | `Q.bloco` | MESMO TIPO: HOJE BOM (verde) · AMANHÃ VENENOSO (roxo, em "venenoso") | `Item_MushroomGeneric1` + `jogo:SkullPoison` | verde / roxo | B |
| T3 | Coleta | `Q.bloco` | COLETA · PROCURAR NA MATA | `Item_MushroomGeneric1` | osso | C |
| T4 | cinco | `Q.bloco` | contadores COLETA 5: 40% → 25% em "vinte" · COLETA 10: 25% → 10% em "para dez" | `Item_MushroomGeneric1` | roxo que diminui | B |
| T5 | Desconhecido | `Q.bloco` | COGUMELO DESCONHECIDO | `Item_MushroomGeneric1` | osso | C |
| T6 | traço | `Q.bloco` | TRAÇO HERBALISTA · ou · REVISTA → CAVEIRA (cada parte na sua palavra) | `jogo:trait_herbalist_prof` + `Item_Magazine_Survival1` + `jogo:SkullPoison` | roxo | B |
| T7 | guardado | `Q.bloco` | COGUMELO DESCONHECIDO → COGUMELO VENENOSO | `Item_MushroomGeneric4` + `jogo:SkullPoison` | roxo | B |
| T8 | mal-estar | `Q.bloco` | VENENO → MAL-ESTAR → VIDA CAINDO (barra sem escala) | `Mood_Nauseous` + `Status_InjuredMajor` | roxo → vermelho | B |
| T9 | salada | `Q.bloco` | TIGELA + COGUMELO → SALADA COM VENENO, caveira em "caveira" · SEM HERBALISTA | `Item_Bowl` + `Item_MushroomGeneric5` + `jogo:SkullPoison` | roxo | A |
| T10 | revista | `Q.bloco` | LEIA ANTES DE COMER | `Item_Magazine_Survival1` | verde | C |

## Capa
- **Título:** linha 1 `A SALADA MOSTRA`, linha 2 `O VENENO`.
- **Pose:** rosto recuado, olhando a tigela que segura; o cogumelo na outra mão.
- **Item na mão:** `objeto.bowlsalad_ground` e `objeto.mushroomgeneric4_hand`.
- **Ícones:** `Item_MushroomGeneric1`, `Item_MushroomGeneric5`, caveira do jogo, `Mood_Nauseous`.
- **Chip:** `4 EM 10`. Grupo PRATO, 1º de 3, roxo `#C77DFF`.

## Textos por rede
**Instagram**
```text
Quatro em cada dez cogumelos que um iniciante acha no Project Zomboid têm veneno. E olhar não ajuda.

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
[curioso] No começo, quatro em cada dez cogumelos que você acha são venenosos.

[calmo] Primeiro: não adianta decorar a aparência. Os sete cogumelos da mata têm chance igual.
O veneno é sorteado a cada achado: o mesmo tipo pode ser bom hoje e venenoso amanhã.

[didático] Agora, como diminuir o risco: suba a Coleta, a habilidade de procurar na mata.
No nível cinco, os quarenta por cento caem para vinte e cinco; no dez, para dez, e nunca chegam a zero.
Então, como saber? O jogo só mostra Cogumelo Desconhecido.
O traço Herbalista, vantagem da criação do personagem, ou a revista Sobrevivência na Natureza resolve: o venenoso ganha uma caveira.
Vale até para cogumelo já guardado.

[sério] E se você comer um com muito veneno? Dá mal-estar, e a vida começa a cair.
Mas tem um truque: faça uma salada com o cogumelo. Se a caveira aparecer, ele tem veneno, e o prato também.

[confiante] Resumindo: leia a revista antes de comer cogumelo. Você arriscaria? Manda pra quem come tudo que acha.

## Ideias para outros vídeos
- Passou mal? Capim-limão tira 12 de veneno e 12 de enjoo (`cog-capim-limao`), e cozinhar não resolve (`cog-cozinhar`).
- As frutas silvestres seguem a mesma regra? (conferir `Berries.lua` por tipo.)
- Tudo o que a Revista: Sobrevivência na Natureza ensina além do veneno.
- Estômago de Ferro × Estômago Fraco: metade ou dobro do veneno.

## Pendências
- **Teste no jogo:** a caveira na salada (T9) está confirmada só por leitura do código (`EvolvedRecipe.addPoison` + `IsoGameCharacter.isKnownPoison`). Se o teste falhar, T9 sai e a virada passa para T7 (a revista revela o que já estava guardado).
- Trazer pelo pipeline: `objeto.survivalmag1`, `objeto.magazine`, `jogo:SkullPoison`, `jogo:trait_herbalist_prof` e `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`.
- `cenario_para.py "Coleta"` não achou cenário adaptado; lugar definido pela pauta. O nicho do cabeçalho é o que o Jose já marcou para `floresta`.
- Fora do mapa, pôr na montagem: cogumelos do toco (T1), o 2º cogumelo do chão (T0), cesta, tigela e revista. Em T2 a muda e o cogumelo do mapa dividem o mesmo ladrilho: separar como na ficha.
