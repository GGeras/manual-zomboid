---
ep: 61
tema: Quanto XP cada nível pede (habilidade comum x Força e Aptidão Física)
responsavel: bruno
status: validado
nicho: Estrada e viagem
build: B42.22
fatos: [hab-xp-nivel, xp-barra-nivel, perso-forca-aptidao-inicial, xp-fisico-ponto-partida, perk-textos, xp-corpo-a-corpo, xp-movimento]
luz: 6 h 36 a 8 h 15, exterior, sol nascendo a leste, amanhecer frio, lilás; sem fonte artificial
estacao: outono
acao: carregar peso e lutar (animacao.s_walk_bag e animacao.s_attackbat)
destaque: nível A em T0 (30.000 vs 32.775) e T5 (barra do nível 5), dourado #FFD166 só na modal
variacoes: objeto.barreira_concreto, objeto.barril_transito, veiculo.car_pickupvancrash_left
tomadas: aguardando — revisor-roteiro SEM ACHADO em 22/12 (10 tomadas, T0–T9); falta conferir_roteiro.py, que roda com o cfg
---

# EP61 — O nível que vale dez · ROTEIRO v1

**Gancho:** "O primeiro nível de Força que você sobe custa quase o mesmo que levar a habilidade Machados do zero ao dez."
**Virada (capa):** NÍVEL 5 NÃO É METADE
**Regra prática:** lute e ande carregado; Força sobe aos poucos.

## Por que este ângulo
- EP13 (traços e profissões) e EP60 (bônus inicial) já trataram do que se escolhe na criação; o ×¼ do bônus fica fora daqui.
- EP19 e EP58 já trataram dos livros; ficam fora.
- EP23 explicou o peso como problema (lentidão, dano). Aqui o peso aparece só como fonte de XP.
- Proteína e Força ficam para outro vídeo: não couberam na duração.
- Inédito: o preço de cada nível, as duas tabelas e o engano do nível 5.
- O gancho da pauta "quinze vezes mais" (487.500 contra 32.775) foi trocado: o personagem começa no nível 5, então ninguém paga os 487.500 inteiros.
- O gancho vale para quem começa no nível 5. Com traço ou profissão o ponto de partida muda, e a T4 diz isso.

## Curva de retenção
T0 choque (um nível = dez níveis) · T1 e T2 a escada comum · T3 segunda tabela, mais cara · T4 alívio (começa no 5) · T5 virada · T6 paga o gancho · T7 e T8 de onde vem a XP · T9 resumo e pergunta.

## Decupagem

### T0 · gancho · um nível pelo preço de dez
| campo | decisão | motivo |
|---|---|---|
| fala | O primeiro nível de Força que você sobe custa quase o mesmo que levar a habilidade Machados do zero ao dez. | surpresa com comparação que qualquer um entende |
| lugar | `cenario.estrada`*, no meio do engavetamento, x 28,6 z 14,6 | o lugar inteiro no 1º quadro |
| luz | 6 h 36 a 6 h 39; sol nascendo a leste, rasteiro; amanhecer frio, lilás; exterior | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.baseballbat` na direita | arma da luta |
| animação | `animacao.s_attackbat` (zumbi.02) | a luta é uma das fontes de Força |
| animais | nenhum: o `zumbi.02` é o alvo | nada tira o olho dele |
| objetos | `veiculo.car_pickupvancrash_left` ((31, 12), batida); `veiculo.car_carstationwagonsmash_front` ((26, 16), batida); `veiculo.car_suvcrash_rear` ((22, 12), batida); `vegetacao.d_floorleaves_1_0` (folhas secas no acostamento) | estrada parada, outono |
| chão | asfalto rachado com manchas de sangue | é o piso do mapa nesse ponto |
| câmera | abre do alto sobre os carros por 1,5 s e desce até o plano médio, de lado | lugar antes do assunto |
| transição | corte: sai da abertura | lugar novo |
| duração | 8,1 s | 21 palavras ÷ 2,6 |
| som | `som.combate_bathit_wav`* (taco no zumbi) | som só com causa no quadro |
| modal | A · `Q.bloco` "XP PEDIDA": FORÇA, 1 NÍVEL 30.000 "vs" MACHADOS, 0 A 10 32.775 | o choque é o tamanho dos dois números |
| fato | hab-xp-nivel, perso-forca-aptidao-inicial | nível 6 = 30.000; soma comum = 32.775; vale para quem começa no 5 |

```tomada
{"fala": "O primeiro nível de Força que você sobe custa quase o mesmo que levar a habilidade Machados do zero ao dez.", "lugar": "cenario.estrada:engavetamento@28.6,14.6", "hora": [6.6, 6.65], "acoes": [{"acao": "animacao.s_attackbat", "alvo": "zumbi.02", "pega": {}, "larga": {}}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "zumbi.02"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"}, "modais": [{"palavra": "Força", "numeros": ["30000"], "nivel": "A"}, {"palavra": "Machados", "numeros": ["32775"], "nivel": "A"}], "objetos": [{"id": "veiculo.car_pickupvancrash_left", "onde": "(31, 12), batida"}, {"id": "veiculo.car_carstationwagonsmash_front", "onde": "(26, 16), batida"}, {"id": "veiculo.car_suvcrash_rear", "onde": "(22, 12), batida"}, {"id": "vegetacao.d_floorleaves_1_0", "onde": "folhas secas no acostamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_bathit_wav", "causa": "taco no zumbi"}], "derivados": [{"numero": "30000", "motivo": "custo do nível 6 (começa no 5)"}, {"numero": "32775", "motivo": "soma dos dez níveis de habilidade comum"}], "entra_de": "abertura", "transicao": {"tipo": "corte", "motivo": "sai da abertura"}, "fato": {"ids": ["hab-xp-nivel", "perso-forca-aptidao-inicial"], "conta": "nível 6 = 30.000; soma comum = 32.775; vale para quem começa no 5"}}
```

### T1 · fácil · o que é XP
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, o básico: XP é a experiência que você ganha fazendo. Encheu a barra, sobe um nível. | define XP, barra e nível |
| lugar | `cenario.estrada`*, no meio do engavetamento, x 28,6 z 14,6 | a mesma luta termina |
| luz | 6 h 42 a 6 h 45; sol nascendo a leste, rasteiro; amanhecer frio, lilás; exterior | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.baseballbat` na direita | continua da T0 |
| animação | `animacao.s_attackbat_2` (zumbi.02) | a experiência vem de fazer |
| animais | nenhum: o `zumbi.02` cai (`animacao.z_death`) | nada tira o olho dele |
| objetos | `veiculo.car_pickupvancrash_left` ((31, 12), batida); `veiculo.car_carstationwagonsmash_front` ((26, 16), batida); `vegetacao.d_floorleaves_1_0` (folhas secas no acostamento) | mesmo ponto |
| chão | asfalto rachado com manchas de sangue | é o piso do mapa nesse ponto |
| câmera | plano médio, de perfil | vê o golpe e a queda |
| transição | mistura: a pose da T0 emenda no golpe seguinte | mesma luta |
| duração | 6,5 s | 17 palavras ÷ 2,6 |
| som | `som.combate_batswing_wav`* (taco no ar) | som só com causa no quadro |
| modal | B · `Q.bloco` "XP": FAZER → BARRA CHEIA → +1 NÍVEL | três passos, cada um na sua palavra |
| fato | xp-barra-nivel, hab-xp-nivel | AddXP sobe o nível quando a XP chega ao mínimo do próximo |

```tomada
{"fala": "Primeiro, o básico: XP é a experiência que você ganha fazendo. Encheu a barra, sobe um nível.", "lugar": "cenario.estrada:engavetamento@28.6,14.6", "hora": [6.7, 6.75], "acoes": [{"acao": "animacao.s_attackbat_2", "alvo": "zumbi.02", "pega": {}, "larga": {}}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "zumbi.02"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "XP", "numeros": [], "nivel": "B"}, {"palavra": "barra", "numeros": [], "nivel": "B"}, {"palavra": "nível", "numeros": ["1"], "nivel": "B"}], "objetos": [{"id": "veiculo.car_pickupvancrash_left", "onde": "(31, 12), batida"}, {"id": "veiculo.car_carstationwagonsmash_front", "onde": "(26, 16), batida"}, {"id": "vegetacao.d_floorleaves_1_0", "onde": "folhas secas no acostamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_batswing_wav", "causa": "taco no ar"}], "derivados": [], "entra_de": "T0.fim", "transicao": {"tipo": "mistura", "motivo": "a pose da T0 emenda no golpe seguinte"}, "fato": {"ids": ["xp-barra-nivel", "hab-xp-nivel"], "conta": "AddXP sobe o nível quando a XP chega ao mínimo do próximo"}}
```

### T2 · fácil · a barra recomeça
| campo | decisão | motivo |
|---|---|---|
| fala | Depois a barra recomeça, mais cara. Na habilidade Machados, o nível um pede setenta e cinco. | mostra que o preço é por nível |
| lugar | `cenario.estrada`*, no meio do engavetamento, x 28,6 z 14,6 | sai da luta rumo à bolsa |
| luz | 6 h 51 a 6 h 57; sol nascendo a leste, rasteiro; amanhecer frio, lilás; exterior | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.baseballbat` na direita | continua da T1 |
| animação | `animacao.s_walkbat` (bolsa@24.2,17.6); `animacao.s_lootlow` (chao@23.6,17.9), larga `objeto.baseballbat` (chão, x 23,6 z 17,9) | anda até a bolsa e, no fim, deita o taco inteiro no chão |
| animais | `animal.raccoon` (28.4, 19.6) | entra no quadro antes da T3 |
| objetos | `veiculo.car_carstationwagonsmash_front` ((26, 16), batida); `objeto.duffelbag_ground` ((24.2, 18.3), no acostamento); `vegetacao.d_floorleaves_1_0` (folhas secas no acostamento) | a bolsa já aparece à frente |
| chão | asfalto rachado com manchas de sangue | é o piso do mapa nesse ponto |
| câmera | segue de lado e para quando ele agacha | deslocamento de verdade |
| transição | mistura: ele baixa o taco e sai andando | mesmo lugar |
| duração | 6,2 s | 16 palavras ÷ 2,6 |
| som | `som.personagem_pz_footsteps_concrete_01_wav`* (bota no asfalto) | som só com causa no quadro |
| modal | B · `Q.bloco` com `Item_Axe`, "MACHADOS": NÍVEL 1 · 75 XP | o número na palavra |
| fato | xp-barra-nivel, hab-xp-nivel | nível 1 comum = 75 |

```tomada
{"fala": "Depois a barra recomeça, mais cara. Na habilidade Machados, o nível um pede setenta e cinco.", "lugar": "cenario.estrada:engavetamento@28.6,14.6", "hora": [6.85, 6.95], "acoes": [{"acao": "animacao.s_walkbat", "alvo": "bolsa@24.2,17.6", "pega": {}, "larga": {}}, {"acao": "animacao.s_lootlow", "alvo": "chao@23.6,17.9", "pega": {}, "larga": {"item": "objeto.baseballbat", "mao": "R", "onde": "chão, x 23,6 z 17,9"}}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "animal.raccoon"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "setenta", "numeros": ["75"], "nivel": "B"}], "objetos": [{"id": "veiculo.car_carstationwagonsmash_front", "onde": "(26, 16), batida"}, {"id": "objeto.duffelbag_ground", "onde": "(24.2, 18.3), no acostamento"}, {"id": "vegetacao.d_floorleaves_1_0", "onde": "folhas secas no acostamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.personagem_pz_footsteps_concrete_01_wav", "causa": "bota no asfalto"}], "derivados": [], "entra_de": "T1.fim", "transicao": {"tipo": "mistura", "motivo": "ele baixa o taco e sai andando"}, "fato": {"ids": ["xp-barra-nivel", "hab-xp-nivel"], "conta": "nível 1 comum = 75"}}
```

### T3 · médio · outra tabela
| campo | decisão | motivo |
|---|---|---|
| fala | Agora, Força e Aptidão Física, o seu fôlego, têm outra tabela: o nível um já pede mil e quinhentos. | explica Aptidão Física e muda de degrau |
| lugar | `cenario.estrada`*, acostamento, ao lado da bolsa, x 24,2 z 17,6 | mesmo ponto |
| luz | 7 h 09 a 7 h 15; sol nascendo a leste, rasteiro; amanhecer frio, lilás; exterior | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | o taco ficou no chão |
| animação | `animacao.s_emoteundecided` (camera) | pesa as duas tabelas |
| animais | `animal.raccoon` (28.4, 19.6) | já estava na T2; inteiro no quadro |
| objetos | `objeto.duffelbag_ground` ((24.2, 18.3), no acostamento); `objeto.baseballbat` ((23.6, 17.9), deitado no chão); `veiculo.car_carstationwagonsmash_front` ((26, 16), batida) | continuidade |
| chão | asfalto na beira do cascalho | é o piso do mapa nesse ponto |
| câmera | plano médio, de frente | gesto de frente |
| transição | mistura: levanta e olha para a câmera | mesmo lugar |
| duração | 7,3 s | 19 palavras ÷ 2,6 |
| som | nenhum: só o ambiente do lugar | som só com causa no quadro |
| modal | B · `Q.bloco` "NÍVEL 1": MACHADOS 75 "vs" FORÇA 1.500 | compara a mesma linha das tabelas |
| fato | hab-xp-nivel, perk-textos | nível 1 de Força e Aptidão Física = 1.500; fôlego = "cansar mais devagar" |

```tomada
{"fala": "Agora, Força e Aptidão Física, o seu fôlego, têm outra tabela: o nível um já pede mil e quinhentos.", "lugar": "cenario.estrada:bolsa@24.2,17.6", "hora": [7.15, 7.25], "acoes": [{"acao": "animacao.s_emoteundecided", "alvo": "camera", "pega": {}, "larga": {}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S", "animal.raccoon"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "Força", "numeros": ["75"], "nivel": "B"}, {"palavra": "mil", "numeros": ["1500"], "nivel": "B"}], "objetos": [{"id": "objeto.duffelbag_ground", "onde": "(24.2, 18.3), no acostamento"}, {"id": "objeto.baseballbat", "onde": "(23.6, 17.9), deitado no chão"}, {"id": "veiculo.car_carstationwagonsmash_front", "onde": "(26, 16), batida"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [{"numero": "75", "motivo": "dito na T2"}], "entra_de": "T2.fim", "transicao": {"tipo": "mistura", "motivo": "levanta e olha para a câmera"}, "fato": {"ids": ["hab-xp-nivel", "perk-textos"], "conta": "nível 1 de Força e Aptidão Física = 1.500; fôlego = \"cansar mais devagar\""}}
```

### T4 · médio · começa no cinco
| campo | decisão | motivo |
|---|---|---|
| fala | A boa notícia: se você não mexer nisso ao criar o personagem, começa no nível cinco. | alívio antes da virada |
| lugar | `cenario.estrada`*, acostamento, ao lado da bolsa, x 24,2 z 17,6 | mesmo ponto |
| luz | 7 h 21 a 7 h 27; sol baixo a leste; claro frio, lilás; exterior | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | gesto pede mão livre |
| animação | `animacao.s_thumbsup` (camera) | boa notícia = joinha |
| animais | `animal.raccoon` (28.4, 19.6) | continua da T3 |
| objetos | `objeto.duffelbag_ground` ((24.2, 18.3), no acostamento); `objeto.baseballbat` ((23.6, 17.9), deitado no chão); `veiculo.car_carstationwagonsmash_front` ((26, 16), batida); `veiculo.car_suvcrash_rear` ((22, 12), batida) | a estrada toda |
| chão | asfalto na beira do cascalho | é o piso do mapa nesse ponto |
| câmera | do alto, com a fila de carros atrás | respiro; outro plano |
| transição | mistura: o gesto muda no mesmo lugar | mesmo lugar |
| duração | 6,2 s | 16 palavras ÷ 2,6 |
| som | nenhum: só o ambiente do lugar | som só com causa no quadro |
| modal | C · `Q.bloco` "FORÇA E APTIDÃO FÍSICA": COMEÇA NO NÍVEL 5 | apoio curto |
| fato | perso-forca-aptidao-inicial | applyTraits: as duas começam em 5 |

```tomada
{"fala": "A boa notícia: se você não mexer nisso ao criar o personagem, começa no nível cinco.", "lugar": "cenario.estrada:bolsa@24.2,17.6", "hora": [7.35, 7.45], "acoes": [{"acao": "animacao.s_thumbsup", "alvo": "camera", "pega": {}, "larga": {}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S", "animal.raccoon"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": "respiro do alto (C5)"}, "modais": [{"palavra": "cinco", "numeros": ["5"], "nivel": "C"}], "objetos": [{"id": "objeto.duffelbag_ground", "onde": "(24.2, 18.3), no acostamento"}, {"id": "objeto.baseballbat", "onde": "(23.6, 17.9), deitado no chão"}, {"id": "veiculo.car_carstationwagonsmash_front", "onde": "(26, 16), batida"}, {"id": "veiculo.car_suvcrash_rear", "onde": "(22, 12), batida"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "T3.fim", "transicao": {"tipo": "mistura", "motivo": "o gesto muda no mesmo lugar"}, "fato": {"ids": ["perso-forca-aptidao-inicial"], "conta": "applyTraits: as duas começam em 5"}}
```

### T5 · extra · a virada
| campo | decisão | motivo |
|---|---|---|
| fala | Mas o detalhe: cinco de dez parece metade, e não é nem um décimo da XP. | a ideia que ninguém espera |
| lugar | `cenario.estrada`*, acostamento, ao lado da bolsa, x 24,2 z 17,6 | mesmo ponto |
| luz | 7 h 30 a 7 h 33; sol baixo a leste; claro frio, lilás; exterior | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | gesto pede mão livre |
| animação | `animacao.s_emoteno` (camera) | a fala nega |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `objeto.duffelbag_ground` ((24.2, 18.3), no acostamento); `objeto.baseballbat` ((23.6, 17.9), deitado no chão); `veiculo.car_carstationwagonsmash_front` ((26, 16), batida) | continuidade |
| chão | asfalto na beira do cascalho | é o piso do mapa nesse ponto |
| câmera | fecha no peito e no rosto, de frente | a virada pede o rosto |
| transição | corte: salto curto de tempo, mesmo lugar | muda de degrau |
| duração | 6,2 s | 16 palavras ÷ 2,6 |
| som | nenhum: só o ambiente do lugar | som só com causa no quadro |
| modal | A · `Q.bloco` "NÍVEL 5 DE 10", duas linhas `barra`: NÍVEIS meio a meio; XP com 37.500 contra 450.000 | a barra mostra o engano |
| fato | hab-xp-nivel, xp-fisico-ponto-partida | 37.500 ÷ 487.500 = 7,7% |

```tomada
{"fala": "Mas o detalhe: cinco de dez parece metade, e não é nem um décimo da XP.", "lugar": "cenario.estrada:bolsa@24.2,17.6", "hora": [7.5, 7.55], "acoes": [{"acao": "animacao.s_emoteno", "alvo": "camera", "pega": {}, "larga": {}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "metade", "numeros": ["5", "10"], "nivel": "A"}, {"palavra": "décimo", "numeros": ["37500", "450000"], "nivel": "A"}], "objetos": [{"id": "objeto.duffelbag_ground", "onde": "(24.2, 18.3), no acostamento"}, {"id": "objeto.baseballbat", "onde": "(23.6, 17.9), deitado no chão"}, {"id": "veiculo.car_carstationwagonsmash_front", "onde": "(26, 16), batida"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [{"numero": "37500", "motivo": "1.500+3.000+6.000+9.000+18.000"}, {"numero": "450000", "motivo": "487.500 − 37.500"}], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "salto curto de tempo, mesmo lugar"}, "fato": {"ids": ["hab-xp-nivel", "xp-fisico-ponto-partida"], "conta": "37.500 ÷ 487.500 = 7,7%"}}
```

### T6 · extra · a conta do gancho
| campo | decisão | motivo |
|---|---|---|
| fala | Só o nível seis pede trinta mil. É a conta lá do começo. | paga o gancho |
| lugar | `cenario.estrada`*, acostamento, ao lado da bolsa, x 24,2 z 17,6 | mesmo ponto |
| luz | 7 h 36 a 7 h 39; sol baixo a leste; claro frio, lilás; exterior | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | vazia | começa vazia e termina com o taco |
| animação | `animacao.s_lootlow` (chao@23.6,17.9), pega `objeto.baseballbat` (R) | pega o taco: vai trabalhar |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `objeto.duffelbag_ground` ((24.2, 18.3), no acostamento); `objeto.baseballbat` ((23.6, 17.9), deitado no chão); `veiculo.car_carstationwagonsmash_front` ((26, 16), batida) | o taco sai do chão |
| chão | asfalto na beira do cascalho | é o piso do mapa nesse ponto |
| câmera | plano médio, de lado | vê a mão e o taco |
| transição | mistura: do gesto para o agachar | mesmo lugar |
| duração | 5,0 s | 13 palavras ÷ 2,6 |
| som | nenhum: só o ambiente do lugar | som só com causa no quadro |
| modal | B · `Q.bloco` "FORÇA": NÍVEL 5 → 6 · 30.000 XP | o número do gancho volta explicado |
| fato | hab-xp-nivel | nível 6 = 30.000 |

```tomada
{"fala": "Só o nível seis pede trinta mil. É a conta lá do começo.", "lugar": "cenario.estrada:bolsa@24.2,17.6", "hora": [7.6, 7.65], "acoes": [{"acao": "animacao.s_lootlow", "alvo": "chao@23.6,17.9", "pega": {"item": "objeto.baseballbat", "mao": "R"}, "larga": {}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "seis", "numeros": ["5", "6"], "nivel": "B"}, {"palavra": "trinta", "numeros": ["30000"], "nivel": "B"}], "objetos": [{"id": "objeto.duffelbag_ground", "onde": "(24.2, 18.3), no acostamento"}, {"id": "objeto.baseballbat", "onde": "(23.6, 17.9), deitado no chão"}, {"id": "veiculo.car_carstationwagonsmash_front", "onde": "(26, 16), batida"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [{"numero": "5", "motivo": "nível inicial, dito na T4"}], "entra_de": "T5.fim", "transicao": {"tipo": "mistura", "motivo": "do gesto para o agachar"}, "fato": {"ids": ["hab-xp-nivel"], "conta": "nível 6 = 30.000"}}
```

### T7 · extra · a luta paga pouco
| campo | decisão | motivo |
|---|---|---|
| fala | E de onde vem essa XP? Na luta, acertar um zumbi dá só um de Força. | mostra por que demora |
| lugar | `cenario.estrada`*, diante da barreira policial, x 37 z 14,4 | lugar novo, ação nova |
| luz | 7 h 48 a 7 h 51; sol a leste, mais alto; claro frio, ainda azulado; exterior | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.baseballbat` na direita | o taco pego na T6 |
| animação | `animacao.s_attackbat01_hitb` (zumbi.05); `animacao.s_emoteno` (camera) em "Força" | o golpe que dá a XP; depois do +1, balança a cabeça, decepcionado (taco baixo na mão) |
| animais | nenhum: o `zumbi.05` é o alvo (`animacao.z_hitleft`) | nada tira o olho dele |
| objetos | `veiculo.car_carnormallights-vehicle_carlights_police` ((42, 12), viatura); `objeto.barreira_concreto` ((40, 13) e (40, 16)); `objeto.cone_transito`* ((38.6, 18)) | barreira policial |
| chão | asfalto | é o piso do mapa nesse ponto |
| câmera | do alto, de lado, com a barreira atrás | mostra o lugar novo |
| transição | corte: andou da bolsa até a barreira | lugar novo |
| duração | 6,2 s | 16 palavras ÷ 2,6 |
| som | `som.combate_bathit_wav`* (taco no zumbi) | som só com causa no quadro |
| modal | B · `Q.bloco` com `Item_BaseballBat`, "1 ZUMBI ACERTADO": +1 FORÇA | ganho em verde |
| fato | xp-corpo-a-corpo | golpe em alvo único: +1 de Força |

```tomada
{"fala": "E de onde vem essa XP? Na luta, acertar um zumbi dá só um de Força.", "lugar": "cenario.estrada:barreira@37,14.4", "hora": [7.8, 7.85], "acoes": [{"acao": "animacao.s_attackbat01_hitb", "alvo": "zumbi.05", "pega": {}, "larga": {}}, {"acao": "animacao.s_emoteno", "alvo": "camera", "pega": {}, "larga": {}, "palavra": "Força"}], "maos_inicio": {"R": "objeto.baseballbat", "L": null}, "quem": ["S", "zumbi.05"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": "lugar novo visto do alto (C5)"}, "modais": [{"palavra": "Força", "numeros": ["1"], "nivel": "B"}], "objetos": [{"id": "veiculo.car_carnormallights-vehicle_carlights_police", "onde": "(42, 12), viatura"}, {"id": "objeto.barreira_concreto", "onde": "(40, 13) e (40, 16)"}, {"id": "objeto.cone_transito", "onde": "(38.6, 18)"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_bathit_wav", "causa": "taco no zumbi"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "andou da bolsa até a barreira"}, "fato": {"ids": ["xp-corpo-a-corpo"], "conta": "golpe em alvo único: +1 de Força"}}
```

### T8 · extra · peso treina
| campo | decisão | motivo |
|---|---|---|
| fala | Andar com mais da metade do peso máximo também treina: às vezes, pinga um pouco de Força. | a fonte passiva |
| lugar | `cenario.estrada`*, diante da barreira policial, x 37 z 14,4 | cruza a barreira rumo à viatura |
| luz | 8 h 00 a 8 h 06; sol a leste, mais alto; claro frio, ainda azulado; exterior | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.roupa_bag_duffelbag_rhand` na direita | carga na mão, sem mochila |
| animação | `animacao.s_walk_bag` (viatura@43.5,15) | carregar peso é a ação do vídeo |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `veiculo.car_carnormallights-vehicle_carlights_police` ((42, 12), viatura); `objeto.barreira_concreto` ((40, 13) e (40, 16)); `objeto.cone_transito`* ((38.6, 18)) | passa pelo vão entre as barreiras, z 14,5 |
| chão | asfalto | é o piso do mapa nesse ponto |
| câmera | segue de lado, atravessando a barreira | deslocamento de verdade |
| transição | corte: salto curto: guardou o taco e voltou com a bolsa | troca de item fora do quadro |
| duração | 6,5 s | 17 palavras ÷ 2,6 |
| som | `som.personagem_pz_footsteps_concrete_01_wav`* (bota no asfalto) | som só com causa no quadro |
| modal | B · `Q.bloco` com `Item_Duffelbag`: MAIS DA METADE DO PESO → XP DE FORÇA | condição e resultado |
| fato | xp-movimento | acima de 50% do peso máximo; chance de 1 em 20, no máximo 1 por segundo |

```tomada
{"fala": "Andar com mais da metade do peso máximo também treina: às vezes, pinga um pouco de Força.", "lugar": "cenario.estrada:barreira@37,14.4", "hora": [8.0, 8.1], "acoes": [{"acao": "animacao.s_walk_bag", "alvo": "viatura@43.5,15", "pega": {}, "larga": {}}], "maos_inicio": {"R": "objeto.roupa_bag_duffelbag_rhand", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "metade", "numeros": [], "nivel": "B"}, {"palavra": "Força", "numeros": [], "nivel": "B"}], "objetos": [{"id": "veiculo.car_carnormallights-vehicle_carlights_police", "onde": "(42, 12), viatura"}, {"id": "objeto.barreira_concreto", "onde": "(40, 13) e (40, 16)"}, {"id": "objeto.cone_transito", "onde": "(38.6, 18)"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.personagem_pz_footsteps_concrete_01_wav", "causa": "bota no asfalto"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "salto curto: guardou o taco e voltou com a bolsa"}, "fato": {"ids": ["xp-movimento"], "conta": "acima de 50% do peso máximo; chance de 1 em 20, no máximo 1 por segundo"}}
```

### T9 · fecho
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: lute e carregue peso. Em que nível está sua Força? Manda pra quem só treina machado. | resumo, pergunta e envio |
| lugar | `cenario.estrada`*, depois da barreira, junto da viatura, x 43,5 z 15 | o caminho todo atrás |
| luz | 8 h 09 a 8 h 15; sol a leste, mais alto; claro frio, ainda azulado; exterior | a hora só avança; sol, cor e sombra andam juntos |
| roupa | `personagem.sobrevivente`*: jaqueta verde, camiseta clara, jeans e bota marrom, sem mochila | personagem fixo dos vídeos de dicas |
| mão | `objeto.roupa_bag_duffelbag_rhand` na direita | chega com a bolsa e a pousa |
| animação | `animacao.s_lootlow` (chao@44.3,15.4), larga `objeto.roupa_bag_duffelbag_rhand` (chão, x 44,3 z 15,4); `animacao.s_emotewavebye` (camera) em "Manda" | pousa a bolsa e se despede de mão livre |
| animais | nenhum: a ação é o assunto | nada tira o olho dele |
| objetos | `veiculo.car_carnormallights-vehicle_carlights_police` ((42, 12), viatura); `objeto.barril_transito` ((47, 11)); `objeto.barreira_concreto` ((40, 13) e (40, 16)); `objeto.duffelbag_ground` ((44.3, 15.4), depois de pousada) | continuidade |
| chão | asfalto | é o piso do mapa nesse ponto |
| câmera | começa no médio, sobe e segura 1 s com a estrada inteira | fecha como abriu |
| transição | mistura: para de andar e pousa a bolsa | mesmo caminho |
| duração | 6,5 s | 17 palavras ÷ 2,6 |
| som | nenhum: só o ambiente do lugar | som só com causa no quadro |
| modal | B · `Q.bloco` "FORÇA": `Item_BaseballBat` LUTE · `Item_Duffelbag` CARREGUE | a lista para salvar |
| fato | xp-corpo-a-corpo, xp-movimento | resumo das T7 e T8 |

```tomada
{"fala": "Resumindo: lute e carregue peso. Em que nível está sua Força? Manda pra quem só treina machado.", "lugar": "cenario.estrada:viatura@43.5,15", "hora": [8.15, 8.25], "acoes": [{"acao": "animacao.s_lootlow", "alvo": "chao@44.3,15.4", "pega": {}, "larga": {"item": "objeto.roupa_bag_duffelbag_rhand", "mao": "R", "onde": "chão, x 44,3 z 15,4"}}, {"acao": "animacao.s_emotewavebye", "alvo": "camera", "pega": {}, "larga": {}, "palavra": "Manda"}], "maos_inicio": {"R": "objeto.roupa_bag_duffelbag_rhand", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [{"palavra": "lute", "numeros": [], "nivel": "B"}, {"palavra": "peso", "numeros": [], "nivel": "B"}], "objetos": [{"id": "veiculo.car_carnormallights-vehicle_carlights_police", "onde": "(42, 12), viatura"}, {"id": "objeto.barril_transito", "onde": "(47, 11)"}, {"id": "objeto.barreira_concreto", "onde": "(40, 13) e (40, 16)"}, {"id": "objeto.duffelbag_ground", "onde": "(44.3, 15.4), depois de pousada"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [], "derivados": [], "entra_de": "T8.fim", "transicao": {"tipo": "mistura", "motivo": "para de andar e pousa a bolsa"}, "fato": {"ids": ["xp-corpo-a-corpo", "xp-movimento"], "conta": "resumo das T7 e T8"}}
```

## Voz (ElevenLabs)
Um parágrafo por degrau; pausa de 1,2 s entre degraus e de 0,8 s dentro deles. 168 palavras: cerca de 64 s de voz.

[curioso] O primeiro nível de Força que você sobe custa quase o mesmo que levar a habilidade Machados do zero ao dez.

[calmo] Primeiro, o básico: XP é a experiência que você ganha fazendo. Encheu a barra, sobe um nível. Depois a barra recomeça, mais cara. Na habilidade Machados, o nível um pede setenta e cinco.

[sério] Agora, Força e Aptidão Física, o seu fôlego, têm outra tabela: o nível um já pede mil e quinhentos. A boa notícia: se você não mexer nisso ao criar o personagem, começa no nível cinco.

[animado] Mas o detalhe: cinco de dez parece metade, e não é nem um décimo da XP. Só o nível seis pede trinta mil. É a conta lá do começo.

[confiante] E de onde vem essa XP? Na luta, acertar um zumbi dá só um de Força. Andar com mais da metade do peso máximo também treina: às vezes, pinga um pouco de Força.

[animado] Resumindo: lute e carregue peso. Em que nível está sua Força? Manda pra quem só treina machado.

## Elenco do catálogo
Conferido em 22/12 na lista de aprovados da Central. `*` = ainda não aprovado.

| tipo | id | aprovado? | função |
|---|---|---|---|
| cenário | `cenario.estrada`* | não | lugar do vídeo |
| personagem | `personagem.sobrevivente`* | não | protagonista |
| zumbi | `zumbi.02`, `zumbi.05` | sim | alvos da T0, T1 e T7 |
| animal | `animal.raccoon` | sim | fundo da T2 à T4 |
| veículo | `veiculo.car_pickupvancrash_left`, `veiculo.car_suvcrash_rear`, `veiculo.car_carstationwagonsmash_front`, `veiculo.car_carnormallights-vehicle_carlights_police` | sim | engavetamento e viatura |
| objeto | `objeto.baseballbat`, `objeto.duffelbag_ground`, `objeto.roupa_bag_duffelbag_rhand` | sim | arma, bolsa no chão, bolsa na mão |
| objeto | `objeto.barreira_concreto`, `objeto.barril_transito` | sim | barreira policial |
| objeto | `objeto.cone_transito`* | não | barreira policial (já está no mapa) |
| vegetação | `vegetacao.d_floorleaves_1_0` | sim | folhas de outono, a acrescentar no acostamento |
| animação | `animacao.s_attackbat`, `animacao.s_attackbat_2`, `animacao.s_attackbat01_hitb`, `animacao.z_hitleft`, `animacao.z_death` | sim | luta |
| animação | `animacao.s_walkbat`, `animacao.s_walk_bag`, `animacao.s_lootlow` | sim | andar, pousar, pegar |
| animação | `animacao.s_emoteundecided`, `animacao.s_thumbsup`, `animacao.s_emoteno`, `animacao.s_emotewavebye` | sim | gestos |
| efeito | nenhum: a luz do amanhecer basta | - | - |
| som | `som.combate_bathit_wav`*, `som.combate_batswing_wav`*, `som.personagem_pz_footsteps_concrete_01_wav`* | não | golpe e passos |

## Identidade
| item | escolha |
|---|---|
| paleta | lilás frio do amanhecer, asfalto cinza, folhas secas; dourado `#FFD166` só na modal |
| luz | amanhecer frio, lilás; sol rasteiro de leste para oeste ao longo da pista |
| câmera | acompanha a caminhada de oeste para leste: o vídeo é uma viagem |
| ação | bater, andar, carregar |
| objeto-símbolo | Taco de Beisebol |
| acessório | Bolsa de Viagem na mão (sem mochila) |
| diferença do EP62 | aqui é exterior, lilás frio, em movimento e com zumbi; lá é interior, ciano, parado no mesmo salão e sem zumbi |

## Modais
| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| 0 | Força / Machados | `Q.bloco` cel | 30.000 "vs" 32.775 | `Item_BaseballBat`, `Item_Axe` | dourado | A |
| 1 | XP / barra / nível | `Q.bloco` cel com → | FAZER → BARRA CHEIA → +1 NÍVEL | `Item_Axe` | dourado | B |
| 2 | setenta | `Q.bloco` cel | NÍVEL 1 · 75 XP | `Item_Axe` | osso | B |
| 3 | Força / mil | `Q.bloco` cel | 75 "vs" 1.500 | `Item_Axe`, `Item_BaseballBat` | vermelho no 1.500 | B |
| 4 | cinco | `Q.bloco` frase | COMEÇA NO NÍVEL 5 | `Item_BaseballBat` | verde | C |
| 5 | metade / décimo | `Q.bloco` duas `barra` | níveis meio a meio; XP 37.500 e 450.000 | `Item_BaseballBat` | verde e vermelho | A |
| 6 | seis / trinta | `Q.bloco` cel com → | NÍVEL 5 → 6 · 30.000 XP | `Item_BaseballBat` | dourado | B |
| 7 | Força | `Q.bloco` cel | 1 ZUMBI ACERTADO · +1 | `Item_BaseballBat` | verde | B |
| 8 | metade / Força | `Q.bloco` cel com → | MAIS DA METADE DO PESO → XP DE FORÇA | `Item_Duffelbag` | verde | B |
| 9 | lute / peso | `Q.bloco` 2 cel | LUTE · CARREGUE | `Item_BaseballBat`, `Item_Duffelbag` | dourado | B |

O jogo não tem ícone próprio para Força; o Taco de Beisebol faz esse papel no vídeo todo.

## Capa
- Título: NÍVEL 5 NÃO / É METADE
- Pose: parado de frente na pista, taco apoiado no ombro, sol atrás e de lado.
- Item na mão: Taco de Beisebol.
- Ícones: `Item_BaseballBat`, `Item_Axe`.
- Chip: 30.000 XP. Grupo EVOLUÇÃO, cor `#FFD166`, degraus de nível: este é o mais baixo dos três.

## Textos por rede
**Instagram**
O primeiro nível de Força que você sobe custa quase o mesmo que levar a habilidade Machados do zero ao dez.
▪ Habilidade comum: 75 de XP no nível 1, e cada nível é mais caro
▪ Força e Aptidão Física: outra tabela, 1.500 já no nível 1
▪ Você começa no 5, mas isso é menos de um décimo da XP
▪ Lute e ande carregado
Em que nível está a sua Força?
Salva e manda pra quem joga com você.
Conteúdo de fã, sem vínculo com a The Indie Stone. Build 42.22.

**TikTok**
Por que sua Força nunca sobe no Project Zomboid? O nível 5 não é metade do caminho. Em que nível está a sua?

**YouTube**
Título: Project Zomboid: quanto XP cada nível pede (B42)
Descrição: quanto custa subir uma habilidade comum e por que Força e Aptidão Física demoram tanto na Build 42.

## Ideias para outros vídeos
- Proteína: a reserva que faz a Força render uma vez e meia.
- Quanto vale cada traço físico em XP: Atlético e Musculoso pulam 300.000.
- Peso corporal que trava a Aptidão Física no nível 6 ou no 9.
- Quando Força e Aptidão Física começam a cair por falta de treino.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- `cenario_para.py` responde "SEM CENÁRIO ADAPTADO" para "Estrada e viagem": falta marcar o nicho na Central. O lugar foi travado pela pauta de 22/12.
- Aprovar: `cenario.estrada`*, `personagem.sobrevivente`*, `objeto.cone_transito`* e os três sons.
- `acao-clipe.json` não tem chave de ataque nem de andar; as fichas usam `animacao.*`. Conferir se o kit aceita antes de montar.
- Folhas secas não estão no mapa: acrescentar no acostamento sem mexer no que já existe.
- Medir em cena: distância do golpe, taco inteiro deitado no chão, bolsa na mão sem arrastar.
