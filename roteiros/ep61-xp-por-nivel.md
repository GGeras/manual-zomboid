---
ep: 61
tema: Quanto XP cada nível pede (habilidade comum x Força e Aptidão Física)
responsavel: bruno
status: validado
nicho: Estrada e viagem
build: B42.22
fatos: [hab-xp-nivel, perso-forca-aptidao-inicial, armcc-nivel-arma, perk-textos, xp-barra-nivel, xp-fisico-ponto-partida, xp-corpo-a-corpo, xp-movimento]
luz: 7 h 18 a 8 h 02, exterior, sol baixo a leste, de lado, manhã clara de cor viva; sem fonte artificial
estacao: outono
acao: lutar recuando contra a horda e carregar peso (animacao.s_attackbat, animacao.s_walkbwdaimbatslow e animacao.s_walk_bag)
destaque: nível A em T0 (30.000 vs 32.775) e T6 (barra do nível 5), dourado #FFD166 só na modal
variacoes: objeto.barreira_concreto, objeto.barril_transito, veiculo.car_pickupvancrash_left
tomadas: aprovadas 22/12 (máquina: revisor-roteiro + revisar) — 11 tomadas (T0–T10) em projeto/ep61.tomadas.json
---

# EP61 — O nível que vale dez · ROTEIRO v1

**Gancho:** "O primeiro nível de Força que você sobe custa quase o mesmo que levar Machados do zero ao dez."
**Virada (capa):** NÍVEL 5 NÃO É METADE
**Regra prática:** lute e ande carregado; Força sobe aos poucos.

## Por que este ângulo
- EP13 (traços e profissões) e EP60 (bônus inicial) já trataram do que se escolhe na criação; o ×¼ do bônus fica fora daqui.
- EP19 e EP58 já trataram dos livros; ficam fora.
- EP23 explicou o peso como problema (lentidão, dano). Aqui o peso aparece só como fonte de XP.
- Proteína e Força ficam para outro vídeo: não couberam na duração.
- Inédito: o preço de cada nível, as duas tabelas e o engano do nível 5.
- O gancho da pauta "quinze vezes mais" (487.500 contra 32.775) foi trocado: o personagem começa no nível 5, então ninguém paga os 487.500 inteiros.
- O gancho vale para quem começa no nível 5. Com traço ou profissão o ponto de partida muda, e a T5 diz isso.

## Curva de retenção
T0 choque (um nível = dez níveis) · T1 os dois nomes do gancho · T2 e T3 a escada comum · T4 a tabela mais cara · T5 alívio (começa no 5) · T6 virada · T7 paga o gancho · T8 e T9 de onde vem a XP · T10 resumo e pergunta.

## Decupagem

### T0 · gancho · um nível pelo preço de dez
| campo | decisão | motivo |
|---|---|---|
| fala | O primeiro nível de Força que você sobe custa quase o mesmo que levar Machados do zero ao dez. | surpresa com comparação que qualquer um entende |
| lugar | `cenario.estrada`*, no engavetamento, x 22,6 z 14,6 | a luta não para: cada segundo é ação do jogo |
| luz | 7 h 18 a 7 h 19; sol baixo a leste, de lado para a câmera; exterior | sombra 3D longa de carro, cerca, cone e gente, no ângulo da hora |
| roupa | `personagem.sobrevivente`*: camisa xadrez vermelha, colete cáqui, jeans preto rasgado, coturno, luva sem dedos, joelheira e bandana no rosto; sangue e sujeira; sem mochila | roupa do episódio (Bruno 22/12), peças do jogo |
| mão | `objeto.fireaxe` na direita, com as duas mãos no cabo | a pegada do jogo (SwingAnim = Bat) |
| animação | `animacao.s_walkbwdaimbatslow` (zumbi.traje_farmer_m), `animacao.s_attackbat02_hit` (zumbi.traje_farmer_m); a horda vem do leste pela pista; ele mata recuando de costas, com as duas mãos no cabo | nunca parado ao lado do zumbi |
| animais | nenhum: a horda é a vida da cena | vida do lugar |
| objetos | `veiculo.car_pickupvancrash_left` ((31, 12), batida); `veiculo.car_carstationwagonsmash_front` ((26, 16), batida); `veiculo.car_suvcrash_rear` ((22, 12), batida); `objeto.duffelbag_ground` ((24.2, 18.3), no acostamento); `vegetacao.d_floorleaves_1_0` (folhas secas no acostamento) | estrada parada, outono |
| chão | asfalto rachado com manchas de sangue | é o piso do mapa nesse ponto |
| câmera | abre do alto e desce até o geral | a luta inteira cabe entre o título e a modal |
| transição | corte: sai da abertura | continuidade |
| duração | 7,3 s | 19 palavras ÷ 2,6 |
| som | `som.combate_melee_whoosh_axe_heavy_01`* (machado no ar); `som.combate_melee_hit_2h_axe_heavy_01`* (machado no zumbi); `som.personagem_pz_footsteps_concrete_01_wav`* (bota no asfalto) | som só com causa no quadro |
| modal | A · `Q.bloco` "XP PEDIDA", 2 cel: FORÇA, 1 NÍVEL: 30.000 "vs" MACHADOS, 0 A 10: 32.775 | o choque é o tamanho dos dois números |
| fato | hab-xp-nivel, perso-forca-aptidao-inicial, armcc-nivel-arma | nível 6 = 30.000; soma comum = 32.775; vale para quem começa no 5; Machados é a habilidade dos machados |

```tomada
{"fala": "O primeiro nível de Força que você sobe custa quase o mesmo que levar Machados do zero ao dez.", "lugar": "cenario.estrada:engavetamento@22.6,14.6", "hora": [7.3, 7.32], "acoes": [{"acao": "animacao.s_attackbat02_hit", "alvo": "zumbi.traje_farmer_m", "pega": {}, "larga": {}}, {"acao": "animacao.s_walkbwdaimbatslow", "alvo": "zumbi.traje_farmer_m", "pega": {}, "larga": {}}], "maos_inicio": {"R": "objeto.fireaxe", "L": null}, "quem": ["S", "zumbi.traje_farmer_m", "zumbi.traje_police_m", "zumbi.traje_waiter_diner_f", "zumbi.traje_biker_m", "zumbi.traje_nurse_f", "zumbi.traje_fireman_m", "zumbi.traje_chef_m", "zumbi.traje_bathrobe_f", "zumbi.traje_golfer_m", "zumbi.traje_honorstudent_f", "zumbi.traje_cook_spiffos_m", "zumbi.traje_hunter_m", "zumbi.traje_gigamart_employee_f", "zumbi.traje_classy_m", "zumbi.traje_cyclist_m", "zumbi.traje_dressnormal_f", "zumbi.traje_fossoil_m", "zumbi.traje_hobbo_m", "zumbi.traje_detective_m", "zumbi.traje_hospitalpatient_f", "zumbi.traje_baseballfan_ky_m", "zumbi.traje_clubgoer_f", "zumbi.traje_trucker_m", "zumbi.traje_postal_m", "zumbi.traje_constructionworker_m", "zumbi.traje_policestate_f", "zumbi.traje_camper_f", "zumbi.traje_doctor_m"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": "vista do alto no começo (C5)"}, "modais": [{"palavra": "Força", "numeros": ["30000"], "nivel": "A"}, {"palavra": "Machados", "numeros": ["32775"], "nivel": "A"}], "objetos": [{"id": "veiculo.car_pickupvancrash_left", "onde": "(31, 12), batida"}, {"id": "veiculo.car_carstationwagonsmash_front", "onde": "(26, 16), batida"}, {"id": "veiculo.car_suvcrash_rear", "onde": "(22, 12), batida"}, {"id": "objeto.duffelbag_ground", "onde": "(24.2, 18.3), no acostamento"}, {"id": "vegetacao.d_floorleaves_1_0", "onde": "folhas secas no acostamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_melee_whoosh_axe_heavy_01", "causa": "machado no ar"}, {"id": "som.combate_melee_hit_2h_axe_heavy_01", "causa": "machado no zumbi"}, {"id": "som.personagem_pz_footsteps_concrete_01_wav", "causa": "bota no asfalto"}], "derivados": [{"numero": "30000", "motivo": "custo do nível 6 (começa no 5)"}, {"numero": "32775", "motivo": "soma dos dez níveis de habilidade comum"}], "entra_de": "abertura", "transicao": {"tipo": "corte", "motivo": "sai da abertura"}, "fato": {"ids": ["hab-xp-nivel", "perso-forca-aptidao-inicial", "armcc-nivel-arma"], "conta": "nível 6 = 30.000; soma comum = 32.775; vale para quem começa no 5; Machados é a habilidade dos machados"}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Força", "onde": "modal", "ve": "um nível de Força: 30.000 de XP"}, {"palavra": "Machados", "onde": "modal", "ve": "do 0 ao 10 em Machados: 32.775, quase igual"}]}, "termos": []}
```

### T1 · fácil · os dois nomes do gancho
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, o básico: Força é bater e carregar mais; Machados é lutar com machado. | explica Força e Machados logo depois do gancho |
| lugar | `cenario.estrada`*, no engavetamento, x 21,5 z 14,6 | a luta não para: cada segundo é ação do jogo |
| luz | 7 h 20 a 7 h 22; sol baixo a leste, de lado para a câmera; exterior | sombra 3D longa de carro, cerca, cone e gente, no ângulo da hora |
| roupa | `personagem.sobrevivente`*: camisa xadrez vermelha, colete cáqui, jeans preto rasgado, coturno, luva sem dedos, joelheira e bandana no rosto; sangue e sujeira; sem mochila | roupa do episódio (Bruno 22/12), peças do jogo |
| mão | `objeto.fireaxe` na direita, com as duas mãos no cabo | a pegada do jogo (SwingAnim = Bat) |
| animação | `animacao.s_walkbwdaimbatslow` (zumbi.traje_farmer_m), `animacao.s_attackbat01_hitb` (zumbi.traje_nurse_f) em "bater"; um cai em "bater", outro em "lutar"; ele recua entre um golpe e outro | nunca parado ao lado do zumbi |
| animais | nenhum: a horda é a vida da cena | vida do lugar |
| objetos | `veiculo.car_pickupvancrash_left` ((31, 12), batida); `veiculo.car_carstationwagonsmash_front` ((26, 16), batida); `veiculo.car_suvcrash_rear` ((22, 12), batida); `objeto.duffelbag_ground` ((24.2, 18.3), no acostamento); `vegetacao.d_floorleaves_1_0` (folhas secas no acostamento) | estrada parada, outono |
| chão | asfalto rachado com manchas de sangue | é o piso do mapa nesse ponto |
| câmera | mais perto, de lado | a luta inteira cabe entre o título e a modal |
| transição | mistura: a mesma luta segue sem corte de pose | continuidade |
| duração | 5,4 s | 14 palavras ÷ 2,6 |
| som | `som.combate_melee_whoosh_axe_heavy_01`* (machado no ar); `som.combate_melee_hit_2h_axe_heavy_01`* (machado no zumbi); `som.personagem_pz_footsteps_concrete_01_wav`* (bota no asfalto) | som só com causa no quadro |
| modal | B · `Q.bloco` "HABILIDADES", 3 cel: FORÇA: BATER · CARREGAR; MACHADOS: MACHADO | cada nome com o seu objeto |
| fato | perk-textos, armcc-nivel-arma | Força: "Aumenta o dano […] além da capacidade de carga"; Machados já citado na T0 |

```tomada
{"fala": "Primeiro, o básico: Força é bater e carregar mais; Machados é lutar com machado.", "lugar": "cenario.estrada:engavetamento@21.5,14.6", "hora": [7.34, 7.37], "acoes": [{"acao": "animacao.s_attackbat01_hitb", "alvo": "zumbi.traje_nurse_f", "pega": {}, "larga": {}, "palavra": "bater"}, {"acao": "animacao.s_walkbwdaimbatslow", "alvo": "zumbi.traje_farmer_m", "pega": {}, "larga": {}}], "maos_inicio": {"R": "objeto.fireaxe", "L": null}, "quem": ["S", "zumbi.traje_farmer_m", "zumbi.traje_police_m", "zumbi.traje_waiter_diner_f", "zumbi.traje_biker_m", "zumbi.traje_nurse_f", "zumbi.traje_fireman_m", "zumbi.traje_chef_m", "zumbi.traje_bathrobe_f", "zumbi.traje_golfer_m", "zumbi.traje_honorstudent_f", "zumbi.traje_cook_spiffos_m", "zumbi.traje_hunter_m", "zumbi.traje_gigamart_employee_f", "zumbi.traje_classy_m", "zumbi.traje_cyclist_m", "zumbi.traje_dressnormal_f", "zumbi.traje_fossoil_m", "zumbi.traje_hobbo_m", "zumbi.traje_detective_m", "zumbi.traje_hospitalpatient_f", "zumbi.traje_baseballfan_ky_m", "zumbi.traje_clubgoer_f", "zumbi.traje_trucker_m", "zumbi.traje_postal_m", "zumbi.traje_constructionworker_m", "zumbi.traje_policestate_f", "zumbi.traje_camper_f", "zumbi.traje_doctor_m"], "bicho_acao": null, "costas": false, "camera": {"tipo": "aberto", "excecao": null}, "modais": [{"palavra": "bater", "numeros": [], "nivel": "B"}, {"palavra": "carregar", "numeros": [], "nivel": "B"}, {"palavra": "machado", "numeros": [], "nivel": "B"}], "objetos": [{"id": "veiculo.car_pickupvancrash_left", "onde": "(31, 12), batida"}, {"id": "veiculo.car_carstationwagonsmash_front", "onde": "(26, 16), batida"}, {"id": "veiculo.car_suvcrash_rear", "onde": "(22, 12), batida"}, {"id": "objeto.duffelbag_ground", "onde": "(24.2, 18.3), no acostamento"}, {"id": "vegetacao.d_floorleaves_1_0", "onde": "folhas secas no acostamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_melee_whoosh_axe_heavy_01", "causa": "machado no ar"}, {"id": "som.combate_melee_hit_2h_axe_heavy_01", "causa": "machado no zumbi"}, {"id": "som.personagem_pz_footsteps_concrete_01_wav", "causa": "bota no asfalto"}], "derivados": [], "entra_de": "T0.fim", "transicao": {"tipo": "mistura", "motivo": "a mesma luta segue sem corte de pose"}, "fato": {"ids": ["perk-textos", "armcc-nivel-arma"], "conta": "Força: \"Aumenta o dano […] além da capacidade de carga\"; Machados já citado na T0"}, "exemplo": {"tipo": "termo", "partes": [{"palavra": "bater", "onde": "animacao", "ve": "ele acerta o zumbi.traje_farmer_m com o machado"}, {"palavra": "carregar", "onde": "modal", "ve": "a Bolsa de Viagem"}, {"palavra": "machado", "onde": "modal", "ve": "o Machado do jogo"}]}, "termos": [{"termo": "Força", "explica": "Força é bater e carregar mais", "mostra": "objeto.fireaxe"}, {"termo": "Machados", "explica": "Machados é lutar com machado", "mostra": "modal"}]}
```

### T2 · fácil · o que é XP
| campo | decisão | motivo |
|---|---|---|
| fala | XP é a experiência que você ganha fazendo. Encheu a barra, sobe um nível. | define XP, barra e nível |
| lugar | `cenario.estrada`*, no engavetamento, x 20 z 14,6 | a luta não para: cada segundo é ação do jogo |
| luz | 7 h 23 a 7 h 24; sol baixo a leste, de lado para a câmera; exterior | sombra 3D longa de carro, cerca, cone e gente, no ângulo da hora |
| roupa | `personagem.sobrevivente`*: camisa xadrez vermelha, colete cáqui, jeans preto rasgado, coturno, luva sem dedos, joelheira e bandana no rosto; sangue e sujeira; sem mochila | roupa do episódio (Bruno 22/12), peças do jogo |
| mão | `objeto.fireaxe` na direita, com as duas mãos no cabo | a pegada do jogo (SwingAnim = Bat) |
| animação | `animacao.s_walkbwdaimbatslow` (zumbi.traje_farmer_m), `animacao.s_attackbat` (zumbi.traje_honorstudent_f) em "fazendo"; um golpe em "fazendo" e outro em "sobe" | nunca parado ao lado do zumbi |
| animais | nenhum: a horda é a vida da cena | vida do lugar |
| objetos | `veiculo.car_pickupvancrash_left` ((31, 12), batida); `veiculo.car_carstationwagonsmash_front` ((26, 16), batida); `veiculo.car_suvcrash_rear` ((22, 12), batida); `objeto.duffelbag_ground` ((24.2, 18.3), no acostamento); `vegetacao.d_floorleaves_1_0` (folhas secas no acostamento) | estrada parada, outono |
| chão | asfalto rachado com manchas de sangue | é o piso do mapa nesse ponto |
| câmera | plano médio, vê a pegada no machado | a luta inteira cabe entre o título e a modal |
| transição | mistura: a mesma luta segue sem corte de pose | continuidade |
| duração | 5,4 s | 14 palavras ÷ 2,6 |
| som | `som.combate_melee_whoosh_axe_heavy_01`* (machado no ar); `som.combate_melee_hit_2h_axe_heavy_01`* (machado no zumbi); `som.personagem_pz_footsteps_concrete_01_wav`* (bota no asfalto) | som só com causa no quadro |
| modal | B · `Q.bloco` "XP", 3 cel com →: FAZER → BARRA CHEIA → +1 NÍVEL | três passos, cada um na sua palavra |
| fato | xp-barra-nivel | o nível sobe quando a XP chega ao mínimo do próximo |

```tomada
{"fala": "XP é a experiência que você ganha fazendo. Encheu a barra, sobe um nível.", "lugar": "cenario.estrada:engavetamento@20,14.6", "hora": [7.38, 7.4], "acoes": [{"acao": "animacao.s_attackbat", "alvo": "zumbi.traje_honorstudent_f", "pega": {}, "larga": {}, "palavra": "fazendo"}, {"acao": "animacao.s_walkbwdaimbatslow", "alvo": "zumbi.traje_farmer_m", "pega": {}, "larga": {}}], "maos_inicio": {"R": "objeto.fireaxe", "L": null}, "quem": ["S", "zumbi.traje_farmer_m", "zumbi.traje_police_m", "zumbi.traje_waiter_diner_f", "zumbi.traje_biker_m", "zumbi.traje_nurse_f", "zumbi.traje_fireman_m", "zumbi.traje_chef_m", "zumbi.traje_bathrobe_f", "zumbi.traje_golfer_m", "zumbi.traje_honorstudent_f", "zumbi.traje_cook_spiffos_m", "zumbi.traje_hunter_m", "zumbi.traje_gigamart_employee_f", "zumbi.traje_classy_m", "zumbi.traje_cyclist_m", "zumbi.traje_dressnormal_f", "zumbi.traje_fossoil_m", "zumbi.traje_hobbo_m", "zumbi.traje_detective_m", "zumbi.traje_hospitalpatient_f", "zumbi.traje_baseballfan_ky_m", "zumbi.traje_clubgoer_f", "zumbi.traje_trucker_m", "zumbi.traje_postal_m", "zumbi.traje_constructionworker_m", "zumbi.traje_policestate_f", "zumbi.traje_camper_f", "zumbi.traje_doctor_m"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "fazendo", "numeros": [], "nivel": "B"}, {"palavra": "barra", "numeros": [], "nivel": "B"}, {"palavra": "nível", "numeros": ["1"], "nivel": "B"}], "objetos": [{"id": "veiculo.car_pickupvancrash_left", "onde": "(31, 12), batida"}, {"id": "veiculo.car_carstationwagonsmash_front", "onde": "(26, 16), batida"}, {"id": "veiculo.car_suvcrash_rear", "onde": "(22, 12), batida"}, {"id": "objeto.duffelbag_ground", "onde": "(24.2, 18.3), no acostamento"}, {"id": "vegetacao.d_floorleaves_1_0", "onde": "folhas secas no acostamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_melee_whoosh_axe_heavy_01", "causa": "machado no ar"}, {"id": "som.combate_melee_hit_2h_axe_heavy_01", "causa": "machado no zumbi"}, {"id": "som.personagem_pz_footsteps_concrete_01_wav", "causa": "bota no asfalto"}], "derivados": [], "entra_de": "T1.fim", "transicao": {"tipo": "mistura", "motivo": "a mesma luta segue sem corte de pose"}, "fato": {"ids": ["xp-barra-nivel"], "conta": "o nível sobe quando a XP chega ao mínimo do próximo"}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "fazendo", "onde": "animacao", "ve": "o golpe derruba o zumbi.traje_farmer_m"}, {"palavra": "barra", "onde": "modal", "ve": "a barra enche"}, {"palavra": "nível", "onde": "modal", "ve": "+1 nível"}]}, "termos": [{"termo": "XP", "explica": "a experiência que você ganha fazendo", "mostra": "modal"}]}
```

### T3 · fácil · a barra recomeça
| campo | decisão | motivo |
|---|---|---|
| fala | A cada nível, a barra recomeça. Em Machados, o nível um pede setenta e cinco. | mostra que o preço é por nível |
| lugar | `cenario.estrada`*, no engavetamento, x 19 z 14,6 | a luta não para: cada segundo é ação do jogo |
| luz | 7 h 25 a 7 h 28; sol baixo a leste, de lado para a câmera; exterior | sombra 3D longa de carro, cerca, cone e gente, no ângulo da hora |
| roupa | `personagem.sobrevivente`*: camisa xadrez vermelha, colete cáqui, jeans preto rasgado, coturno, luva sem dedos, joelheira e bandana no rosto; sangue e sujeira; sem mochila | roupa do episódio (Bruno 22/12), peças do jogo |
| mão | `objeto.fireaxe` na direita, com as duas mãos no cabo | a pegada do jogo (SwingAnim = Bat) |
| animação | `animacao.s_walkbwdaimbatslow` (zumbi.traje_farmer_m), `animacao.s_shove_bat` (zumbi.traje_gigamart_employee_f) em "recomeça"; empurra um com o cabo e volta a bater | nunca parado ao lado do zumbi |
| objetos | `veiculo.car_pickupvancrash_left` ((31, 12), batida); `veiculo.car_carstationwagonsmash_front` ((26, 16), batida); `veiculo.car_suvcrash_rear` ((22, 12), batida); `objeto.duffelbag_ground` ((24.2, 18.3), no acostamento); `vegetacao.d_floorleaves_1_0` (folhas secas no acostamento) | estrada parada, outono |
| animais | `animal.raccoon` (`animacao.raccoon_run`), foge da luta pela beira da pista | vida do lugar |
| chão | asfalto rachado com manchas de sangue | é o piso do mapa nesse ponto |
| câmera | aberto: aparece o guaxinim fugindo | a luta inteira cabe entre o título e a modal |
| transição | mistura: a mesma luta segue sem corte de pose | continuidade |
| duração | 5,8 s | 15 palavras ÷ 2,6 |
| som | `som.combate_melee_whoosh_axe_heavy_01`* (machado no ar); `som.combate_melee_hit_2h_axe_heavy_01`* (machado no zumbi); `som.personagem_pz_footsteps_concrete_01_wav`* (bota no asfalto) | som só com causa no quadro |
| modal | B · `Q.bloco` "MACHADOS", `conta`: BARRA VOLTA AO 0; NÍVEL 1: 0 a 75 XP | a barra zera e o número sobe até 75 |
| fato | xp-barra-nivel, hab-xp-nivel | nível 1 comum = 75 |

```tomada
{"fala": "A cada nível, a barra recomeça. Em Machados, o nível um pede setenta e cinco.", "lugar": "cenario.estrada:engavetamento@19,14.6", "hora": [7.41, 7.46], "acoes": [{"acao": "animacao.s_shove_bat", "alvo": "zumbi.traje_gigamart_employee_f", "pega": {}, "larga": {}, "palavra": "recomeça"}, {"acao": "animacao.s_walkbwdaimbatslow", "alvo": "zumbi.traje_farmer_m", "pega": {}, "larga": {}}], "maos_inicio": {"R": "objeto.fireaxe", "L": null}, "quem": ["S", "animal.raccoon", "zumbi.traje_farmer_m", "zumbi.traje_police_m", "zumbi.traje_waiter_diner_f", "zumbi.traje_biker_m", "zumbi.traje_nurse_f", "zumbi.traje_fireman_m", "zumbi.traje_chef_m", "zumbi.traje_bathrobe_f", "zumbi.traje_golfer_m", "zumbi.traje_honorstudent_f", "zumbi.traje_cook_spiffos_m", "zumbi.traje_hunter_m", "zumbi.traje_gigamart_employee_f", "zumbi.traje_classy_m", "zumbi.traje_cyclist_m", "zumbi.traje_dressnormal_f", "zumbi.traje_fossoil_m", "zumbi.traje_hobbo_m", "zumbi.traje_detective_m", "zumbi.traje_hospitalpatient_f", "zumbi.traje_baseballfan_ky_m", "zumbi.traje_clubgoer_f", "zumbi.traje_trucker_m", "zumbi.traje_postal_m", "zumbi.traje_constructionworker_m", "zumbi.traje_policestate_f", "zumbi.traje_camper_f", "zumbi.traje_doctor_m"], "bicho_acao": null, "costas": false, "camera": {"tipo": "aberto", "excecao": null}, "modais": [{"palavra": "recomeça", "numeros": ["0"], "nivel": "B"}, {"palavra": "setenta", "numeros": ["75"], "nivel": "B"}], "objetos": [{"id": "veiculo.car_pickupvancrash_left", "onde": "(31, 12), batida"}, {"id": "veiculo.car_carstationwagonsmash_front", "onde": "(26, 16), batida"}, {"id": "veiculo.car_suvcrash_rear", "onde": "(22, 12), batida"}, {"id": "objeto.duffelbag_ground", "onde": "(24.2, 18.3), no acostamento"}, {"id": "vegetacao.d_floorleaves_1_0", "onde": "folhas secas no acostamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_melee_whoosh_axe_heavy_01", "causa": "machado no ar"}, {"id": "som.combate_melee_hit_2h_axe_heavy_01", "causa": "machado no zumbi"}, {"id": "som.personagem_pz_footsteps_concrete_01_wav", "causa": "bota no asfalto"}], "derivados": [{"numero": "0", "motivo": "a barra recomeça"}], "entra_de": "T2.fim", "transicao": {"tipo": "mistura", "motivo": "a mesma luta segue sem corte de pose"}, "fato": {"ids": ["xp-barra-nivel", "hab-xp-nivel"], "conta": "nível 1 comum = 75"}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "recomeça", "onde": "modal", "ve": "a barra volta ao começo"}, {"palavra": "setenta", "onde": "modal", "ve": "o contador vai de 0 a 75 de XP"}]}, "termos": []}
```

### T4 · médio · as duas mais caras
| campo | decisão | motivo |
|---|---|---|
| fala | Agora, Força e Aptidão Física, o seu fôlego, são mais caras: o nível um pede mil e quinhentos. | explica Aptidão Física e muda de degrau |
| lugar | `cenario.estrada`*, no engavetamento, x 17 z 14,6 | a luta não para: cada segundo é ação do jogo |
| luz | 7 h 33 a 7 h 35; sol baixo a leste, de lado para a câmera; exterior | sombra 3D longa de carro, cerca, cone e gente, no ângulo da hora |
| roupa | `personagem.sobrevivente`*: camisa xadrez vermelha, colete cáqui, jeans preto rasgado, coturno, luva sem dedos, joelheira e bandana no rosto; sangue e sujeira; sem mochila | roupa do episódio (Bruno 22/12), peças do jogo |
| mão | `objeto.fireaxe` na direita, com as duas mãos no cabo | a pegada do jogo (SwingAnim = Bat) |
| animação | `animacao.s_walkbwdaimbatslow` (zumbi.traje_farmer_m), `animacao.s_idle_heavybreathing_bat` (camera) em "fôlego", `animacao.s_attackbat01_hitb` (zumbi.traje_dressnormal_f); em "fôlego" a pista fica limpa por 2 s e ele ofega; o próximo chega e cai | nunca parado ao lado do zumbi |
| objetos | `veiculo.car_pickupvancrash_left` ((31, 12), batida); `veiculo.car_carstationwagonsmash_front` ((26, 16), batida); `veiculo.car_suvcrash_rear` ((22, 12), batida); `objeto.duffelbag_ground` ((24.2, 18.3), no acostamento); `vegetacao.d_floorleaves_1_0` (folhas secas no acostamento) | estrada parada, outono |
| animais | nenhum: a horda é a vida da cena | vida do lugar |
| chão | asfalto na beira do cascalho | é o piso do mapa nesse ponto |
| câmera | plano médio | a luta inteira cabe entre o título e a modal |
| transição | mistura: a mesma luta segue sem corte de pose | continuidade |
| duração | 6,9 s | 18 palavras ÷ 2,6 |
| som | `som.combate_melee_whoosh_axe_heavy_01`* (machado no ar); `som.combate_melee_hit_2h_axe_heavy_01`* (machado no zumbi); `som.personagem_pz_footsteps_concrete_01_wav`* (bota no asfalto) | som só com causa no quadro |
| modal | B · `Q.bloco` "NÍVEL 1", 2 cel: MACHADOS: 75 "vs" FORÇA E APTIDÃO: 1.500 | compara a mesma linha das tabelas; o 1.500 conta a partir de 75 |
| fato | hab-xp-nivel, perk-textos | nível 1 de Força e Aptidão Física = 1.500; fôlego = "cansar mais devagar" |

```tomada
{"fala": "Agora, Força e Aptidão Física, o seu fôlego, são mais caras: o nível um pede mil e quinhentos.", "lugar": "cenario.estrada:engavetamento@17,14.6", "hora": [7.55, 7.59], "acoes": [{"acao": "animacao.s_idle_heavybreathing_bat", "alvo": "camera", "pega": {}, "larga": {}, "palavra": "fôlego"}, {"acao": "animacao.s_attackbat01_hitb", "alvo": "zumbi.traje_dressnormal_f", "pega": {}, "larga": {}}, {"acao": "animacao.s_walkbwdaimbatslow", "alvo": "zumbi.traje_farmer_m", "pega": {}, "larga": {}}], "maos_inicio": {"R": "objeto.fireaxe", "L": null}, "quem": ["S", "zumbi.traje_farmer_m", "zumbi.traje_police_m", "zumbi.traje_waiter_diner_f", "zumbi.traje_biker_m", "zumbi.traje_nurse_f", "zumbi.traje_fireman_m", "zumbi.traje_chef_m", "zumbi.traje_bathrobe_f", "zumbi.traje_golfer_m", "zumbi.traje_honorstudent_f", "zumbi.traje_cook_spiffos_m", "zumbi.traje_hunter_m", "zumbi.traje_gigamart_employee_f", "zumbi.traje_classy_m", "zumbi.traje_cyclist_m", "zumbi.traje_dressnormal_f", "zumbi.traje_fossoil_m", "zumbi.traje_hobbo_m", "zumbi.traje_detective_m", "zumbi.traje_hospitalpatient_f", "zumbi.traje_baseballfan_ky_m", "zumbi.traje_clubgoer_f", "zumbi.traje_trucker_m", "zumbi.traje_postal_m", "zumbi.traje_constructionworker_m", "zumbi.traje_policestate_f", "zumbi.traje_camper_f", "zumbi.traje_doctor_m"], "bicho_acao": null, "reacoes": [{"tipo": "ofego", "palavra": "fôlego"}], "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "Força", "numeros": ["75"], "nivel": "B"}, {"palavra": "mil", "numeros": ["1500"], "nivel": "B"}], "objetos": [{"id": "veiculo.car_pickupvancrash_left", "onde": "(31, 12), batida"}, {"id": "veiculo.car_carstationwagonsmash_front", "onde": "(26, 16), batida"}, {"id": "veiculo.car_suvcrash_rear", "onde": "(22, 12), batida"}, {"id": "objeto.duffelbag_ground", "onde": "(24.2, 18.3), no acostamento"}, {"id": "vegetacao.d_floorleaves_1_0", "onde": "folhas secas no acostamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_melee_whoosh_axe_heavy_01", "causa": "machado no ar"}, {"id": "som.combate_melee_hit_2h_axe_heavy_01", "causa": "machado no zumbi"}, {"id": "som.personagem_pz_footsteps_concrete_01_wav", "causa": "bota no asfalto"}], "derivados": [{"numero": "75", "motivo": "dito na T3"}], "entra_de": "T3.fim", "transicao": {"tipo": "mistura", "motivo": "a mesma luta segue sem corte de pose"}, "fato": {"ids": ["hab-xp-nivel", "perk-textos"], "conta": "nível 1 de Força e Aptidão Física = 1.500; fôlego = \"cansar mais devagar\""}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "Força", "onde": "modal", "ve": "ao lado, os 75 de Machados"}, {"palavra": "fôlego", "onde": "animacao", "ve": "ele respira ofegante"}, {"palavra": "mil", "onde": "modal", "ve": "o contador vai de 75 a 1.500"}]}, "termos": [{"termo": "Aptidão Física", "explica": "o seu fôlego", "mostra": "S"}]}
```

### T5 · médio · começa no cinco
| campo | decisão | motivo |
|---|---|---|
| fala | A boa notícia: se você não mexer nisso ao criar o personagem, começa no nível cinco. | alívio antes da virada |
| lugar | `cenario.estrada`*, na barreira policial, x 38,7 z 14,5 | a luta não para: cada segundo é ação do jogo |
| luz | 7 h 38 a 7 h 41; sol baixo a leste, de lado para a câmera; exterior | sombra 3D longa de carro, cerca, cone e gente, no ângulo da hora |
| roupa | `personagem.sobrevivente`*: camisa xadrez vermelha, colete cáqui, jeans preto rasgado, coturno, luva sem dedos, joelheira e bandana no rosto; sangue e sujeira; sem mochila | roupa do episódio (Bruno 22/12), peças do jogo |
| mão | `objeto.fireaxe` na direita, com as duas mãos no cabo | a pegada do jogo (SwingAnim = Bat) |
| animação | `animacao.s_walkbwdaimbatslow` (zumbi.traje_dressnormal_f), `animacao.s_attackbat` (zumbi.traje_dressnormal_f) em "notícia"; a horda passa pelo vão da barreira; ele segura a passagem recuando | nunca parado ao lado do zumbi |
| objetos | `veiculo.car_carnormallights-vehicle_carlights_police` ((43, 11.6), viatura); `objeto.barreira_concreto` ((40, 13) e (40, 16)); `objeto.cone_transito` ((38.6, 18)); `vegetacao.d_floorleaves_1_0` (folhas secas no acostamento) | estrada parada, outono |
| animais | nenhum: a horda é a vida da cena | vida do lugar |
| chão | asfalto na beira do cascalho | é o piso do mapa nesse ponto |
| câmera | do alto, a barreira inteira | a luta inteira cabe entre o título e a modal |
| transição | corte: lugar novo: a barreira policial | continuidade |
| duração | 6,2 s | 16 palavras ÷ 2,6 |
| som | `som.combate_melee_whoosh_axe_heavy_01`* (machado no ar); `som.combate_melee_hit_2h_axe_heavy_01`* (machado no zumbi); `som.personagem_pz_footsteps_concrete_01_wav`* (bota no asfalto) | som só com causa no quadro |
| modal | C · `Q.bloco` "FORÇA E APTIDÃO FÍSICA", `conta`: COMEÇA NO NÍVEL: 0 a 5 | apoio curto |
| fato | perso-forca-aptidao-inicial | applyTraits: as duas começam em 5 |

```tomada
{"fala": "A boa notícia: se você não mexer nisso ao criar o personagem, começa no nível cinco.", "lugar": "cenario.estrada:barreira@38.7,14.5", "hora": [7.64, 7.68], "acoes": [{"acao": "animacao.s_attackbat", "alvo": "zumbi.traje_dressnormal_f", "pega": {}, "larga": {}, "palavra": "notícia"}, {"acao": "animacao.s_walkbwdaimbatslow", "alvo": "zumbi.traje_dressnormal_f", "pega": {}, "larga": {}}], "maos_inicio": {"R": "objeto.fireaxe", "L": null}, "quem": ["S", "zumbi.traje_cyclist_m", "zumbi.traje_dressnormal_f", "zumbi.traje_fossoil_m", "zumbi.traje_hobbo_m", "zumbi.traje_detective_m", "zumbi.traje_hospitalpatient_f", "zumbi.traje_baseballfan_ky_m", "zumbi.traje_clubgoer_f", "zumbi.traje_farmer_m", "zumbi.traje_police_m", "zumbi.traje_waiter_diner_f", "zumbi.traje_biker_m", "zumbi.traje_nurse_f", "zumbi.traje_fireman_m", "zumbi.traje_chef_m", "zumbi.traje_bathrobe_f", "zumbi.traje_trucker_m", "zumbi.traje_postal_m", "zumbi.traje_constructionworker_m", "zumbi.traje_policestate_f", "zumbi.traje_camper_f", "zumbi.traje_doctor_m"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": "lugar novo visto do alto (C5)"}, "modais": [{"palavra": "cinco", "numeros": ["5"], "nivel": "C"}], "objetos": [{"id": "veiculo.car_carnormallights-vehicle_carlights_police", "onde": "(43, 11.6), viatura"}, {"id": "objeto.barreira_concreto", "onde": "(40, 13) e (40, 16)"}, {"id": "objeto.cone_transito", "onde": "(38.6, 18)"}, {"id": "vegetacao.d_floorleaves_1_0", "onde": "folhas secas no acostamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_melee_whoosh_axe_heavy_01", "causa": "machado no ar"}, {"id": "som.combate_melee_hit_2h_axe_heavy_01", "causa": "machado no zumbi"}, {"id": "som.personagem_pz_footsteps_concrete_01_wav", "causa": "bota no asfalto"}], "derivados": [{"numero": "0", "motivo": "partida do contador"}], "entra_de": "corte: chegou à barreira, tempo depois", "transicao": {"tipo": "corte", "motivo": "lugar novo: a barreira policial"}, "fato": {"ids": ["perso-forca-aptidao-inicial"], "conta": "applyTraits: as duas começam em 5"}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "notícia", "onde": "animacao", "ve": "joinha para a câmera"}, {"palavra": "cinco", "onde": "modal", "ve": "o contador vai de 0 a 5"}]}, "termos": []}
```

### T6 · extra · a virada
| campo | decisão | motivo |
|---|---|---|
| fala | Mas o detalhe: cinco de dez parece metade, e não é nem um décimo da XP. | a ideia que ninguém espera |
| lugar | `cenario.estrada`*, na barreira policial, x 37,5 z 14,5 | a luta não para: cada segundo é ação do jogo |
| luz | 7 h 43 a 7 h 44; sol baixo a leste, de lado para a câmera; exterior | sombra 3D longa de carro, cerca, cone e gente, no ângulo da hora |
| roupa | `personagem.sobrevivente`*: camisa xadrez vermelha, colete cáqui, jeans preto rasgado, coturno, luva sem dedos, joelheira e bandana no rosto; sangue e sujeira; sem mochila | roupa do episódio (Bruno 22/12), peças do jogo |
| mão | `objeto.fireaxe` na direita, com as duas mãos no cabo | a pegada do jogo (SwingAnim = Bat) |
| animação | `animacao.s_walkbwdaimbatslow` (zumbi.traje_dressnormal_f), `animacao.s_attackfloorbat` (zumbi.traje_hobbo_m), `animacao.s_attackbat02_hit` (zumbi.traje_detective_m) em "não é"; acerta o caído no chão e derruba o próximo em "não é" | nunca parado ao lado do zumbi |
| animais | nenhum: a horda é a vida da cena | vida do lugar |
| objetos | `veiculo.car_carnormallights-vehicle_carlights_police` ((43, 11.6), viatura); `objeto.barreira_concreto` ((40, 13) e (40, 16)); `objeto.cone_transito` ((38.6, 18)); `vegetacao.d_floorleaves_1_0` (folhas secas no acostamento) | estrada parada, outono |
| chão | asfalto na beira do cascalho | é o piso do mapa nesse ponto |
| câmera | o mais perto do vídeo: a virada | a luta inteira cabe entre o título e a modal |
| transição | mistura: a mesma luta segue sem corte de pose | continuidade |
| duração | 6,2 s | 16 palavras ÷ 2,6 |
| som | `som.combate_melee_whoosh_axe_heavy_01`* (machado no ar); `som.combate_melee_hit_2h_axe_heavy_01`* (machado no zumbi); `som.personagem_pz_footsteps_concrete_01_wav`* (bota no asfalto) | som só com causa no quadro |
| modal | A · `Q.bloco` "NÍVEL 5 DE 10", 2 `barra`: NÍVEIS: 5 e 5; XP: 37.500 e 450.000 | a barra mostra o engano |
| fato | hab-xp-nivel, xp-fisico-ponto-partida | 37.500 ÷ 487.500 = 7,7% |

```tomada
{"fala": "Mas o detalhe: cinco de dez parece metade, e não é nem um décimo da XP.", "lugar": "cenario.estrada:barreira@37.5,14.5", "hora": [7.71, 7.73], "acoes": [{"acao": "animacao.s_attackfloorbat", "alvo": "zumbi.traje_hobbo_m", "pega": {}, "larga": {}}, {"acao": "animacao.s_attackbat02_hit", "alvo": "zumbi.traje_detective_m", "pega": {}, "larga": {}, "palavra": "não é"}, {"acao": "animacao.s_walkbwdaimbatslow", "alvo": "zumbi.traje_dressnormal_f", "pega": {}, "larga": {}}], "maos_inicio": {"R": "objeto.fireaxe", "L": null}, "quem": ["S", "zumbi.traje_cyclist_m", "zumbi.traje_dressnormal_f", "zumbi.traje_fossoil_m", "zumbi.traje_hobbo_m", "zumbi.traje_detective_m", "zumbi.traje_hospitalpatient_f", "zumbi.traje_baseballfan_ky_m", "zumbi.traje_clubgoer_f", "zumbi.traje_farmer_m", "zumbi.traje_police_m", "zumbi.traje_waiter_diner_f", "zumbi.traje_biker_m", "zumbi.traje_nurse_f", "zumbi.traje_fireman_m", "zumbi.traje_chef_m", "zumbi.traje_bathrobe_f", "zumbi.traje_trucker_m", "zumbi.traje_postal_m", "zumbi.traje_constructionworker_m", "zumbi.traje_policestate_f", "zumbi.traje_camper_f", "zumbi.traje_doctor_m"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "metade", "numeros": ["5", "10"], "nivel": "A"}, {"palavra": "décimo", "numeros": ["37500", "450000"], "nivel": "A"}], "objetos": [{"id": "veiculo.car_carnormallights-vehicle_carlights_police", "onde": "(43, 11.6), viatura"}, {"id": "objeto.barreira_concreto", "onde": "(40, 13) e (40, 16)"}, {"id": "objeto.cone_transito", "onde": "(38.6, 18)"}, {"id": "vegetacao.d_floorleaves_1_0", "onde": "folhas secas no acostamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_melee_whoosh_axe_heavy_01", "causa": "machado no ar"}, {"id": "som.combate_melee_hit_2h_axe_heavy_01", "causa": "machado no zumbi"}, {"id": "som.personagem_pz_footsteps_concrete_01_wav", "causa": "bota no asfalto"}], "derivados": [{"numero": "37500", "motivo": "1.500+3.000+6.000+9.000+18.000"}, {"numero": "450000", "motivo": "487.500 − 37.500"}], "entra_de": "T5.fim", "transicao": {"tipo": "mistura", "motivo": "a mesma luta segue sem corte de pose"}, "fato": {"ids": ["hab-xp-nivel", "xp-fisico-ponto-partida"], "conta": "37.500 ÷ 487.500 = 7,7%"}, "exemplo": {"tipo": "certo-errado", "partes": [{"palavra": "metade", "onde": "modal", "ve": "o que parece: a barra de níveis cheia até o meio"}, {"palavra": "décimo", "onde": "modal", "ve": "o que é: a barra de XP com um pedaço pequeno"}]}, "termos": []}
```

### T7 · extra · a conta do gancho
| campo | decisão | motivo |
|---|---|---|
| fala | Só o nível seis pede trinta mil. É a conta do começo. | paga o gancho |
| lugar | `cenario.estrada`*, na barreira policial, x 36,8 z 14,5 | a luta não para: cada segundo é ação do jogo |
| luz | 7 h 45 a 7 h 46; sol baixo a leste, de lado para a câmera; exterior | sombra 3D longa de carro, cerca, cone e gente, no ângulo da hora |
| roupa | `personagem.sobrevivente`*: camisa xadrez vermelha, colete cáqui, jeans preto rasgado, coturno, luva sem dedos, joelheira e bandana no rosto; sangue e sujeira; sem mochila | roupa do episódio (Bruno 22/12), peças do jogo |
| mão | `objeto.fireaxe` na direita, com as duas mãos no cabo | a pegada do jogo (SwingAnim = Bat) |
| animação | `animacao.s_walkbwdaimbatslow` (zumbi.traje_dressnormal_f), `animacao.s_attackbat` (zumbi.traje_detective_m) em "trinta"; um golpe em "trinta", recuando | nunca parado ao lado do zumbi |
| animais | nenhum: a horda é a vida da cena | vida do lugar |
| objetos | `veiculo.car_carnormallights-vehicle_carlights_police` ((43, 11.6), viatura); `objeto.barreira_concreto` ((40, 13) e (40, 16)); `objeto.cone_transito` ((38.6, 18)); `vegetacao.d_floorleaves_1_0` (folhas secas no acostamento) | estrada parada, outono |
| chão | asfalto na beira do cascalho | é o piso do mapa nesse ponto |
| câmera | plano médio | a luta inteira cabe entre o título e a modal |
| transição | mistura: a mesma luta segue sem corte de pose | continuidade |
| duração | 4,6 s | 12 palavras ÷ 2,6 |
| som | `som.combate_melee_whoosh_axe_heavy_01`* (machado no ar); `som.combate_melee_hit_2h_axe_heavy_01`* (machado no zumbi); `som.personagem_pz_footsteps_concrete_01_wav`* (bota no asfalto) | som só com causa no quadro |
| modal | B · `Q.bloco` "FORÇA", `conta`: NÍVEL 5 → 6: 0 a 30.000 XP | o número do gancho volta explicado |
| fato | hab-xp-nivel | nível 6 = 30.000 |

```tomada
{"fala": "Só o nível seis pede trinta mil. É a conta do começo.", "lugar": "cenario.estrada:barreira@36.8,14.5", "hora": [7.75, 7.77], "acoes": [{"acao": "animacao.s_attackbat", "alvo": "zumbi.traje_detective_m", "pega": {}, "larga": {}, "palavra": "trinta"}, {"acao": "animacao.s_walkbwdaimbatslow", "alvo": "zumbi.traje_dressnormal_f", "pega": {}, "larga": {}}], "maos_inicio": {"R": "objeto.fireaxe", "L": null}, "quem": ["S", "zumbi.traje_cyclist_m", "zumbi.traje_dressnormal_f", "zumbi.traje_fossoil_m", "zumbi.traje_hobbo_m", "zumbi.traje_detective_m", "zumbi.traje_hospitalpatient_f", "zumbi.traje_baseballfan_ky_m", "zumbi.traje_clubgoer_f", "zumbi.traje_farmer_m", "zumbi.traje_police_m", "zumbi.traje_waiter_diner_f", "zumbi.traje_biker_m", "zumbi.traje_nurse_f", "zumbi.traje_fireman_m", "zumbi.traje_chef_m", "zumbi.traje_bathrobe_f", "zumbi.traje_trucker_m", "zumbi.traje_postal_m", "zumbi.traje_constructionworker_m", "zumbi.traje_policestate_f", "zumbi.traje_camper_f", "zumbi.traje_doctor_m"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "seis", "numeros": ["5", "6"], "nivel": "B"}, {"palavra": "trinta", "numeros": ["30000"], "nivel": "B"}], "objetos": [{"id": "veiculo.car_carnormallights-vehicle_carlights_police", "onde": "(43, 11.6), viatura"}, {"id": "objeto.barreira_concreto", "onde": "(40, 13) e (40, 16)"}, {"id": "objeto.cone_transito", "onde": "(38.6, 18)"}, {"id": "vegetacao.d_floorleaves_1_0", "onde": "folhas secas no acostamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_melee_whoosh_axe_heavy_01", "causa": "machado no ar"}, {"id": "som.combate_melee_hit_2h_axe_heavy_01", "causa": "machado no zumbi"}, {"id": "som.personagem_pz_footsteps_concrete_01_wav", "causa": "bota no asfalto"}], "derivados": [{"numero": "5", "motivo": "nível inicial, dito na T5"}, {"numero": "0", "motivo": "partida do contador"}], "entra_de": "T6.fim", "transicao": {"tipo": "mistura", "motivo": "a mesma luta segue sem corte de pose"}, "fato": {"ids": ["hab-xp-nivel"], "conta": "nível 6 = 30.000"}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "seis", "onde": "modal", "ve": "nível 5 → 6"}, {"palavra": "trinta", "onde": "modal", "ve": "o contador vai de 0 a 30.000, o número do gancho"}]}, "termos": []}
```

### T8 · extra · a luta paga pouco
| campo | decisão | motivo |
|---|---|---|
| fala | E de onde vem XP? Acertar um zumbi dá só um de Força. | mostra por que demora |
| lugar | `cenario.estrada`*, na barreira policial, x 36 z 14,5 | a luta não para: cada segundo é ação do jogo |
| luz | 7 h 50 a 7 h 52; sol baixo a leste, de lado para a câmera; exterior | sombra 3D longa de carro, cerca, cone e gente, no ângulo da hora |
| roupa | `personagem.sobrevivente`*: camisa xadrez vermelha, colete cáqui, jeans preto rasgado, coturno, luva sem dedos, joelheira e bandana no rosto; sangue e sujeira; sem mochila | roupa do episódio (Bruno 22/12), peças do jogo |
| mão | `objeto.fireaxe` na direita, com as duas mãos no cabo | a pegada do jogo (SwingAnim = Bat) |
| animação | `animacao.s_walkbwdaimbatslow` (zumbi.traje_dressnormal_f), `animacao.s_attackbat01_hitb` (zumbi.traje_baseballfan_ky_m) em "Acertar"; o golpe em "Acertar"; os outros seguem chegando | nunca parado ao lado do zumbi |
| animais | nenhum: a horda é a vida da cena | vida do lugar |
| objetos | `veiculo.car_carnormallights-vehicle_carlights_police` ((43, 11.6), viatura); `objeto.barreira_concreto` ((40, 13) e (40, 16)); `objeto.cone_transito` ((38.6, 18)); `vegetacao.d_floorleaves_1_0` (folhas secas no acostamento) | estrada parada, outono |
| chão | asfalto | é o piso do mapa nesse ponto |
| câmera | abre: mostra quantos ainda vêm | a luta inteira cabe entre o título e a modal |
| transição | mistura: a mesma luta segue sem corte de pose | continuidade |
| duração | 5,0 s | 13 palavras ÷ 2,6 |
| som | `som.combate_melee_whoosh_axe_heavy_01`* (machado no ar); `som.combate_melee_hit_2h_axe_heavy_01`* (machado no zumbi); `som.personagem_pz_footsteps_concrete_01_wav`* (bota no asfalto) | som só com causa no quadro |
| modal | B · `Q.bloco` "1 ZUMBI ACERTADO", cel: +1 XP DE FORÇA | ganho em verde |
| fato | xp-corpo-a-corpo | golpe em alvo único: +1 de Força |

```tomada
{"fala": "E de onde vem XP? Acertar um zumbi dá só um de Força.", "lugar": "cenario.estrada:barreira@36,14.5", "hora": [7.84, 7.86], "acoes": [{"acao": "animacao.s_attackbat01_hitb", "alvo": "zumbi.traje_baseballfan_ky_m", "pega": {}, "larga": {}, "palavra": "Acertar"}, {"acao": "animacao.s_walkbwdaimbatslow", "alvo": "zumbi.traje_dressnormal_f", "pega": {}, "larga": {}}], "maos_inicio": {"R": "objeto.fireaxe", "L": null}, "quem": ["S", "zumbi.traje_cyclist_m", "zumbi.traje_dressnormal_f", "zumbi.traje_fossoil_m", "zumbi.traje_hobbo_m", "zumbi.traje_detective_m", "zumbi.traje_hospitalpatient_f", "zumbi.traje_baseballfan_ky_m", "zumbi.traje_clubgoer_f", "zumbi.traje_farmer_m", "zumbi.traje_police_m", "zumbi.traje_waiter_diner_f", "zumbi.traje_biker_m", "zumbi.traje_nurse_f", "zumbi.traje_fireman_m", "zumbi.traje_chef_m", "zumbi.traje_bathrobe_f", "zumbi.traje_trucker_m", "zumbi.traje_postal_m", "zumbi.traje_constructionworker_m", "zumbi.traje_policestate_f", "zumbi.traje_camper_f", "zumbi.traje_doctor_m"], "bicho_acao": null, "costas": false, "camera": {"tipo": "aberto", "excecao": null}, "modais": [{"palavra": "Força", "numeros": ["1"], "nivel": "B"}], "objetos": [{"id": "veiculo.car_carnormallights-vehicle_carlights_police", "onde": "(43, 11.6), viatura"}, {"id": "objeto.barreira_concreto", "onde": "(40, 13) e (40, 16)"}, {"id": "objeto.cone_transito", "onde": "(38.6, 18)"}, {"id": "vegetacao.d_floorleaves_1_0", "onde": "folhas secas no acostamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_melee_whoosh_axe_heavy_01", "causa": "machado no ar"}, {"id": "som.combate_melee_hit_2h_axe_heavy_01", "causa": "machado no zumbi"}, {"id": "som.personagem_pz_footsteps_concrete_01_wav", "causa": "bota no asfalto"}], "derivados": [], "entra_de": "T7.fim", "transicao": {"tipo": "mistura", "motivo": "a mesma luta segue sem corte de pose"}, "fato": {"ids": ["xp-corpo-a-corpo"], "conta": "golpe em alvo único: +1 de Força"}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "Acertar", "onde": "animacao", "ve": "o machado acerta o zumbi.traje_police_m"}, {"palavra": "Força", "onde": "modal", "ve": "+1 XP de Força, e ele balança a cabeça: é pouco"}]}, "termos": []}
```

### T9 · extra · peso treina
| campo | decisão | motivo |
|---|---|---|
| fala | Andar carregado, com mais da metade do peso máximo, também dá Força, às vezes. | a fonte passiva |
| lugar | `cenario.estrada`*, no engavetamento, x 14,2 z 17,1 | a luta não para: cada segundo é ação do jogo |
| luz | 7 h 56 a 7 h 58; sol baixo a leste, de lado para a câmera; exterior | sombra 3D longa de carro, cerca, cone e gente, no ângulo da hora |
| roupa | `personagem.sobrevivente`*: camisa xadrez vermelha, colete cáqui, jeans preto rasgado, coturno, luva sem dedos, joelheira e bandana no rosto; sangue e sujeira; sem mochila | roupa do episódio (Bruno 22/12), peças do jogo |
| mão | `objeto.roupa_bag_duffelbag_rhand` na direita | carga na mão, sem mochila |
| animação | `animacao.s_walk_bag` (engavetamento@21.6,17.1); anda com a bolsa na mão; sete zumbis vêm atrás; passa pelos que derrubou | nunca parado ao lado do zumbi |
| animais | nenhum: a horda é a vida da cena | vida do lugar |
| objetos | `veiculo.car_pickupvancrash_left` ((31, 12), batida); `veiculo.car_carstationwagonsmash_front` ((26, 16), batida); `veiculo.car_suvcrash_rear` ((22, 12), batida); `vegetacao.d_floorleaves_1_0` (folhas secas no acostamento) | estrada parada, outono |
| chão | asfalto | é o piso do mapa nesse ponto |
| câmera | segue de lado, com a horda no quadro | a luta inteira cabe entre o título e a modal |
| transição | corte: salto curto: guardou o machado e pegou a bolsa | continuidade |
| duração | 5,4 s | 14 palavras ÷ 2,6 |
| som | `som.personagem_pz_footsteps_concrete_01_wav`* (bota no asfalto) | som só com causa no quadro |
| modal | B · `Q.bloco`, 2 cel com →: MAIS DA METADE DO PESO → FORÇA, ÀS VEZES | condição e resultado |
| fato | xp-movimento | acima de 50% do peso máximo; chance de 1 em 20, no máximo 1 por segundo |

```tomada
{"fala": "Andar carregado, com mais da metade do peso máximo, também dá Força, às vezes.", "lugar": "cenario.estrada:engavetamento@14.2,17.1", "hora": [7.93, 7.97], "acoes": [{"acao": "animacao.s_walk_bag", "alvo": "engavetamento@21.6,17.1", "pega": {}, "larga": {}}], "maos_inicio": {"R": "objeto.roupa_bag_duffelbag_rhand", "L": null}, "quem": ["S", "zumbi.traje_cyclist_m", "zumbi.traje_dressnormal_f", "zumbi.traje_fossoil_m", "zumbi.traje_hobbo_m", "zumbi.traje_detective_m", "zumbi.traje_hospitalpatient_f", "zumbi.traje_baseballfan_ky_m", "zumbi.traje_farmer_m", "zumbi.traje_police_m", "zumbi.traje_waiter_diner_f", "zumbi.traje_biker_m", "zumbi.traje_nurse_f", "zumbi.traje_fireman_m", "zumbi.traje_chef_m", "zumbi.traje_bathrobe_f", "zumbi.traje_golfer_m", "zumbi.traje_honorstudent_f", "zumbi.traje_cook_spiffos_m", "zumbi.traje_hunter_m", "zumbi.traje_gigamart_employee_f", "zumbi.traje_classy_m", "zumbi.traje_trucker_m", "zumbi.traje_postal_m", "zumbi.traje_constructionworker_m", "zumbi.traje_policestate_f", "zumbi.traje_camper_f", "zumbi.traje_doctor_m"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "metade", "numeros": [], "nivel": "B"}, {"palavra": "Força", "numeros": [], "nivel": "B"}], "objetos": [{"id": "veiculo.car_pickupvancrash_left", "onde": "(31, 12), batida"}, {"id": "veiculo.car_carstationwagonsmash_front", "onde": "(26, 16), batida"}, {"id": "veiculo.car_suvcrash_rear", "onde": "(22, 12), batida"}, {"id": "vegetacao.d_floorleaves_1_0", "onde": "folhas secas no acostamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.personagem_pz_footsteps_concrete_01_wav", "causa": "bota no asfalto"}], "derivados": [], "entra_de": "corte: anda com a bolsa, tempo depois", "transicao": {"tipo": "corte", "motivo": "salto curto: guardou o machado e pegou a bolsa"}, "fato": {"ids": ["xp-movimento"], "conta": "acima de 50% do peso máximo; chance de 1 em 20, no máximo 1 por segundo"}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "carregado", "onde": "cena", "id": "objeto.roupa_bag_duffelbag_rhand", "ve": "a Bolsa de Viagem na mão, andando"}, {"palavra": "metade", "onde": "modal", "ve": "mais da metade do peso"}, {"palavra": "Força", "onde": "modal", "ve": "a Força sobe"}]}, "termos": []}
```

### T10 · fecho
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: lute e carregue peso. Em que nível está sua Força? Manda pra quem só treina machado. | resumo, pergunta e envio |
| lugar | `cenario.estrada`*, no engavetamento, x 21,2 z 17 | a luta não para: cada segundo é ação do jogo |
| luz | 8 h 00 a 8 h 02; sol baixo a leste, de lado para a câmera; exterior | sombra 3D longa de carro, cerca, cone e gente, no ângulo da hora |
| roupa | `personagem.sobrevivente`*: camisa xadrez vermelha, colete cáqui, jeans preto rasgado, coturno, luva sem dedos, joelheira e bandana no rosto; sangue e sujeira; sem mochila | roupa do episódio (Bruno 22/12), peças do jogo |
| mão | `objeto.fireaxe` na direita, com as duas mãos no cabo | a pegada do jogo (SwingAnim = Bat) |
| animação | `animacao.s_walkbwdaimbatslow` (zumbi.traje_cyclist_m), `animacao.s_attackbat` (zumbi.traje_fossoil_m) em "lute"; a horda chega e ele volta a lutar; um cai em "lute" | nunca parado ao lado do zumbi |
| animais | nenhum: a horda é a vida da cena | vida do lugar |
| objetos | `veiculo.car_pickupvancrash_left` ((31, 12), batida); `veiculo.car_carstationwagonsmash_front` ((26, 16), batida); `veiculo.car_suvcrash_rear` ((22, 12), batida); `objeto.duffelbag_ground` ((23.6, 17.6), no chão ao lado dele); `vegetacao.d_floorleaves_1_0` (folhas secas no acostamento) | estrada parada, outono |
| chão | asfalto | é o piso do mapa nesse ponto |
| câmera | sobe no fim e mostra a estrada cheia | a luta inteira cabe entre o título e a modal |
| transição | corte: salto curto: a bolsa no chão, o machado na mão | continuidade |
| duração | 6,5 s | 17 palavras ÷ 2,6 |
| som | `som.combate_melee_whoosh_axe_heavy_01`* (machado no ar); `som.combate_melee_hit_2h_axe_heavy_01`* (machado no zumbi); `som.personagem_pz_footsteps_concrete_01_wav`* (bota no asfalto) | som só com causa no quadro |
| modal | B · `Q.bloco` "FORÇA", `lista`: LUTE; CARREGUE PESO | a lista para salvar |
| fato | xp-corpo-a-corpo, xp-movimento | resumo das T8 e T9 |

```tomada
{"fala": "Resumindo: lute e carregue peso. Em que nível está sua Força? Manda pra quem só treina machado.", "lugar": "cenario.estrada:engavetamento@21.2,17", "hora": [8, 8.04], "acoes": [{"acao": "animacao.s_attackbat", "alvo": "zumbi.traje_fossoil_m", "pega": {}, "larga": {}, "palavra": "lute"}, {"acao": "animacao.s_walkbwdaimbatslow", "alvo": "zumbi.traje_cyclist_m", "pega": {}, "larga": {}}], "maos_inicio": {"R": "objeto.fireaxe", "L": null}, "quem": ["S", "zumbi.traje_farmer_m", "zumbi.traje_police_m", "zumbi.traje_waiter_diner_f", "zumbi.traje_biker_m", "zumbi.traje_nurse_f", "zumbi.traje_fireman_m", "zumbi.traje_chef_m", "zumbi.traje_bathrobe_f", "zumbi.traje_golfer_m", "zumbi.traje_honorstudent_f", "zumbi.traje_cook_spiffos_m", "zumbi.traje_hunter_m", "zumbi.traje_gigamart_employee_f", "zumbi.traje_classy_m", "zumbi.traje_cyclist_m", "zumbi.traje_dressnormal_f", "zumbi.traje_fossoil_m", "zumbi.traje_hobbo_m", "zumbi.traje_detective_m", "zumbi.traje_hospitalpatient_f", "zumbi.traje_baseballfan_ky_m", "zumbi.traje_clubgoer_f", "zumbi.traje_trucker_m", "zumbi.traje_postal_m", "zumbi.traje_constructionworker_m", "zumbi.traje_policestate_f", "zumbi.traje_camper_f", "zumbi.traje_doctor_m"], "bicho_acao": null, "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [{"palavra": "lute", "numeros": [], "nivel": "B"}, {"palavra": "peso", "numeros": [], "nivel": "B"}], "objetos": [{"id": "veiculo.car_pickupvancrash_left", "onde": "(31, 12), batida"}, {"id": "veiculo.car_carstationwagonsmash_front", "onde": "(26, 16), batida"}, {"id": "veiculo.car_suvcrash_rear", "onde": "(22, 12), batida"}, {"id": "objeto.duffelbag_ground", "onde": "(23.6, 17.6), no chão ao lado dele"}, {"id": "vegetacao.d_floorleaves_1_0", "onde": "folhas secas no acostamento"}], "fontes": [], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.combate_melee_whoosh_axe_heavy_01", "causa": "machado no ar"}, {"id": "som.combate_melee_hit_2h_axe_heavy_01", "causa": "machado no zumbi"}, {"id": "som.personagem_pz_footsteps_concrete_01_wav", "causa": "bota no asfalto"}], "derivados": [], "entra_de": "corte: largou a bolsa e pegou o machado", "transicao": {"tipo": "corte", "motivo": "salto curto: a bolsa no chão, o machado na mão"}, "fato": {"ids": ["xp-corpo-a-corpo", "xp-movimento"], "conta": "resumo das T8 e T9"}, "exemplo": {"tipo": "recap", "partes": [{"palavra": "lute", "onde": "cena", "id": "objeto.fireaxe", "ve": "o machado derruba um zumbi"}, {"palavra": "peso", "onde": "cena", "id": "objeto.duffelbag_ground", "ve": "a bolsa que ele carregou, no chão ao lado dele"}]}, "termos": []}
```

## Voz (ElevenLabs)
Um parágrafo por degrau; pausa de 1,2 s entre degraus e de 0,8 s dentro deles. 168 palavras: cerca de 65 s de voz.

[curioso] O primeiro nível de Força que você sobe custa quase o mesmo que levar Machados do zero ao dez.

[calmo] Primeiro, o básico: Força é bater e carregar mais; Machados é lutar com machado. XP é a experiência que você ganha fazendo. Encheu a barra, sobe um nível. A cada nível, a barra recomeça. Em Machados, o nível um pede setenta e cinco.

[sério] Agora, Força e Aptidão Física, o seu fôlego, são mais caras: o nível um pede mil e quinhentos. A boa notícia: se você não mexer nisso ao criar o personagem, começa no nível cinco.

[animado] Mas o detalhe: cinco de dez parece metade, e não é nem um décimo da XP. Só o nível seis pede trinta mil. É a conta do começo.

[confiante] E de onde vem XP? Acertar um zumbi dá só um de Força. Andar carregado, com mais da metade do peso máximo, também dá Força, às vezes.

[animado] Resumindo: lute e carregue peso. Em que nível está sua Força? Manda pra quem só treina machado.

## Elenco do catálogo
Conferido em 22/12 na lista de aprovados da Central. `*` = ainda não aprovado.

| tipo | id | aprovado? | função |
|---|---|---|---|
| cenário | `cenario.estrada`* | não | lugar do vídeo |
| personagem | `personagem.sobrevivente`* | não | protagonista |
| zumbi | `zumbi.traje_farmer_m`, `zumbi.traje_police_m` | sim | alvos da T0 à T2 e da T8 |
| veículo | `veiculo.car_pickupvancrash_left`, `veiculo.car_suvcrash_rear`, `veiculo.car_carstationwagonsmash_front`, `veiculo.car_carnormallights-vehicle_carlights_police` | sim | engavetamento e viatura |
| objeto | `objeto.fireaxe`, `objeto.duffelbag_ground`, `objeto.roupa_bag_duffelbag_rhand` | sim | arma, bolsa no chão, bolsa na mão |
| objeto | `objeto.barreira_concreto`, `objeto.barril_transito` | sim | barreira policial |
| objeto | `objeto.cone_transito`* | não | barreira policial (já está no mapa) |
| vegetação | `vegetacao.d_floorleaves_1_0` | sim | folhas de outono, a acrescentar no acostamento |
| animação | `animacao.s_attackbat`, `animacao.s_attackbat_2`, `animacao.s_attackbat02_hit`, `animacao.s_attackbat01_hitb`, `animacao.z_hit`, `animacao.z_hitleft`, `animacao.z_death` | sim | luta |
| animação | `animacao.s_walk`, `animacao.s_walk_bag`, `animacao.s_lootlow` | sim | andar, pousar, pegar |
| animação | `animacao.s_emoteheavybreathing`, `animacao.s_thumbsup`, `animacao.s_emoteno`, `animacao.s_emotewavebye` | sim | gestos |
| efeito | nenhum: moscas nos corpos; a luz da manhã basta | - | - |
| som | `som.combate_melee_hit_2h_axe_heavy_01`*, `som.combate_melee_whoosh_axe_heavy_01`*, `som.personagem_pz_footsteps_concrete_01_wav`* | não | golpe e passos |

## Identidade
| item | escolha |
|---|---|
| paleta | manhã clara, xadrez vermelho e sangue, asfalto cinza, folhas secas; dourado `#FFD166` só na modal |
| luz | manhã clara e viva; sol de leste para oeste ao longo da pista |
| câmera | de lado, acompanha a luta que recua pela pista |
| ação | matar recuando, empurrar, carregar |
| objeto-símbolo | Machado de Bombeiro |
| acessório | Bolsa de Viagem na mão (sem mochila) |
| diferença do EP62 | aqui é exterior, manhã clara, em movimento e com zumbi; lá é interior, ciano, parado no mesmo salão e sem zumbi |

## Modais
| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| 0 | Força / Machados | `Q.bloco` "XP PEDIDA", 2 cel | FORÇA, 1 NÍVEL: 30.000 "vs" MACHADOS, 0 A 10: 32.775 | `Item_BaseballBat`, `Item_Axe` | dourado | A |
| 1 | bater / carregar / machado | `Q.bloco` "HABILIDADES", 3 cel | FORÇA: BATER · CARREGAR; MACHADOS: MACHADO | `Item_BaseballBat`, `Item_Duffelbag`, `Item_Axe` | dourado | B |
| 2 | fazendo / barra / nível | `Q.bloco` "XP", 3 cel com → | FAZER → BARRA CHEIA → +1 NÍVEL | `Item_BaseballBat` | dourado | B |
| 3 | recomeça / setenta | `Q.bloco` "MACHADOS", `conta` | BARRA VOLTA AO 0; NÍVEL 1: 0 a 75 XP | `Item_Axe` | osso | B |
| 4 | Força / mil | `Q.bloco` "NÍVEL 1", 2 cel | MACHADOS: 75 "vs" FORÇA E APTIDÃO: 1.500 | `Item_Axe`, `Item_BaseballBat` | vermelho no 1.500 | B |
| 5 | cinco | `Q.bloco` "FORÇA E APTIDÃO FÍSICA", `conta` | COMEÇA NO NÍVEL: 0 a 5 | `Item_BaseballBat` | verde | C |
| 6 | metade / décimo | `Q.bloco` "NÍVEL 5 DE 10", 2 `barra` + frase | NÍVEIS: 5 e 5; XP: 37.500 e 450.000; NEM UM DÉCIMO DA XP | `Item_BaseballBat` | verde e vermelho | A |
| 7 | seis / trinta | `Q.bloco` "FORÇA", `conta` | NÍVEL 5 → 6: 0 a 30.000 XP | `Item_BaseballBat` | dourado | B |
| 8 | Força | `Q.bloco` "1 ZUMBI ACERTADO", cel | +1 XP DE FORÇA | `Item_BaseballBat` | verde | B |
| 9 | metade / Força | `Q.bloco`, 2 cel com → | MAIS DA METADE DO PESO → FORÇA, ÀS VEZES | `Item_Duffelbag` | verde | B |
| 10 | lute / peso | `Q.bloco` "FORÇA", `lista` | LUTE; CARREGUE PESO | `Item_BaseballBat`, `Item_Duffelbag` | dourado | B |

O jogo não tem ícone próprio para Força; o Taco de Beisebol faz esse papel no vídeo todo.

## Capa
- Título: NÍVEL 5 NÃO / É METADE
- Pose: parado de frente na pista, machado apoiado no ombro, sol atrás e de lado.
- Item na mão: Machado de Bombeiro.
- Ícones: `Item_BaseballBat`, `Item_Axe`.
- Chip: 30.000 XP. Grupo EVOLUÇÃO, cor `#FFD166`, degraus de nível: este é o mais baixo dos três.

## Textos por rede
**Instagram**
O primeiro nível de Força que você sobe custa quase o mesmo que levar Machados do zero ao dez.
▪ Habilidade comum: 75 de XP no nível 1, e cada nível é mais caro
▪ Força e Aptidão Física: mais caras, 1.500 já no nível 1
▪ Você começa no 5, mas isso é menos de um décimo da XP
▪ Lute e ande carregado: os dois dão Força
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
