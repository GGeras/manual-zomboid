# Plano EP 43–45 — arco "Equipamento certo" (rascunho, 11/12/2026)

Status: rascunho. O Bruno escolheu o tema (11/12). Nenhum número daqui vai para vídeo antes de virar linha em `info-validada/` com id e fonte (o código do jogo manda). Os outros dois temas da mesma conversa estão guardados em `rascunho/ideias/temas-futuros.md`.

## Arco
O jogador já sabe fazer as coisas (EP34–42). Agora a pergunta é **o que levar no corpo**: o que carrega, o que veste e com o que bate.

| EP | Tema | Ideia-guia | Liga com |
|---|---|---|---|
| 43 | Mochila | Capacidade, redução de peso e espaço no corpo: qual levar e por quê | EP23 (carga) só deu o básico; EP37/39 (costura e couro) fazem as mochilas com armação |
| 44 | Roupa | Defesa contra mordida × desconforto × calor × velocidade | EP37 (camadas e remendo), EP42 (armadura de metal) |
| 45 | Arma corpo a corpo | Dano × durabilidade × alcance × peso × habilidade | Profissões (EP13), Ferraria (EP40) |

Ordem fixa: 43 → 44 → 45 (do mais "padrão" ao mais "de gosto").

## Regra do arco: sempre "o melhor PARA QUÊ"
O Zomboid deixa cada um jogar do seu jeito. Nenhum vídeo dá um vencedor único:
1. Mostra os **eixos** (o que o item troca por o quê).
2. Dá **o melhor de cada eixo** (campeão por perfil).
3. Mostra **o equilíbrio**: a escolha "segura" para quem não quer pensar.
4. Fecha **perguntando o estilo do jogador** ("você é tanque ou ágil?"), para gerar comentário.

Perfis que se repetem no arco (o personagem usa o mesmo visual, só muda o equipamento mostrado):
- **Tanque**: aceita peso e desconforto para não ser mordido.
- **Ágil**: corre e luta rápido; aceita menos defesa.
- **Saqueador**: carrega o máximo, entra e sai rápido.
- **Artesão/assentado**: faz o próprio equipamento (couro, armação, forja).

---

## EP43 — Mochila
**Gancho (perda concreta):** "Mochila guardada no inventário não reduz nada." (`carga-equipada`) ou "A maior mochila do jogo você mesmo costura." (`moc-armacao-receita`).

**Eixos:**
- **Capacidade** (quanto cabe) × **redução de peso** (quanto alivia) × **peso vazio** × **velocidade de corrida** (mochila grande segura a corrida).
- **Espaço no corpo**: costas + bolsa transversal (bornal) + colete/cinto + pochete. Dá para combinar (conferir as exclusões no jar).
- Traços **Organizado** e **Desorganizado** mudam a capacidade das bolsas.

**Campeões por eixo (dado bruto, `bolsas.md`):**
| eixo | item | número (conferir) |
|---|---|---|
| maior capacidade | Mochila Grande com Armação (feita: Costura 7) | 35 / 75%, pesa 4, corrida 0,96 |
| maior redução | Mochila Militar | 28 / 85%, pesa 2, corrida 0,94 |
| equilíbrio fácil de achar | Mochila Grande de Trilha | 22 / 80%, pesa 1,5, corrida 0,95 |
| começo de jogo | Mochila Pequena / Bolsa de Viagem | 15 / 70% · 18 / 65% |
| segunda bolsa | Bornal de Couro / Bolsa Transversal | 13 / 65% · 12 / 65% (corrida 0,99) |
| peito/cintura | Colete de Carga · Cinto e Suspensórios ALICE | 5 / 85% · 6 / 80% |
| saque na mão | Saco de Lixo / Saco de Juta | 20 / 50%, ocupa a mão |

**Pontos de equilíbrio para o roteiro:** a Mochila Militar carrega menos que a de armação, mas alivia mais e pesa metade. A de armação é de quem tem Costura e couro (liga com o EP39). O saco na mão serve para a volta do saque, mas tira a arma da mão.

**Fatos: VALIDADOS (11/12, `info-validada/mochila.md`)**
| fato | id |
|---|---|
| peso da bolsa equipada (vestida **ou na mão**): conteúdo × (1 − redução) + bolsa × 0,3; no inventário pesa tudo | `moc-peso-equipada` |
| tabela das mochilas (capacidade / redução / peso / corrida) | `moc-tabela` |
| bornal, transversal, colete, cinto ALICE, pochete, sacos | `moc-extras` |
| o que combina: costas + transversal + colete (ou pochete) + mãos; o colete não vai com pochete, casaco ou jaqueta volumosa; a mochila não vai com ombreiras | `moc-espacos` |
| Organizado +30%, Desorganizado −30% (Militar 36 / 19) | `moc-organizado` |
| cada bolsa deixa mais lento, cheia 1,5× mais (Militar −0,06 → −0,09; Armação −0,04 → −0,06) | `moc-lentidao` |
| receita da Mochila Grande com Armação (Carpintaria 6 + Costura 7) e como aprender (Alfaiate, Costureiro, revista, Pesquisar Receita) | `moc-armacao-receita`, `moc-armacao-aprender` |
| exemplo: os mesmos 20 pesam 3,6 na Militar, 6,2 na Armação, 10 no saco na mão e 20 no inventário | `moc-exemplo-20` |

**Correção:** o fato `carga-equipada` (EP23) dizia "só reduz vestida nas costas". O código mostra que **segurar na mão também reduz**. O fato foi corrigido. A fala 4 do roteiro do EP23 ("só funciona vestida nas costas") ficou imprecisa: rever se o EP23 ainda não saiu.

**Achados que mudam o roteiro (equilíbrio):**
- A Mochila Militar cheia (28) pesa 4,8 no corpo. A Grande com Armação cheia (35) pesa 9,95: leva 7 a mais e pesa o dobro.
- A Armação deixa **menos lento** que a Militar (corrida 0,96 contra 0,94). Isso é troca real, não só "a Militar é melhor".
- A Grande de Trilha cheia (22) pesa 4,85, quase igual à Militar cheia, mas leva 6 a menos.
- Organizado leva a Militar a 36, mais que a Armação sem o traço (35).
- O saco na mão reduz 50%, mas ocupa a mão da arma.
- A mochila tira a ombreira do EP42 (ponte para o EP44).

**Gancho candidato (validado):** "Os mesmos 20 de peso: 3,6 na mochila nas costas, 20 guardados no inventário." (`moc-exemplo-20`).
---

## EP44 — Roupa
**Gancho (surpresa, validado):** "A roupa mais forte do jogo não te deixa lento. Deixa seu golpe lento." (`rou-corrida` + `rou-combate`: Bombeiro + Receptor + Hóquei = ataque 30% mais lento) ou "Esse colete segura 80% da mordida, mas não protege o braço." (`rou-cobre`).

**Eixos:**
- **Mordida / arranhão** × **desconforto** × **isolamento** (calor no verão, salva no inverno) × **velocidade de corrida/combate** × **peso** × **tecido** (dá para remendar? couro remenda com couro).
- As camadas somam até 100 (`cost-defesa`, validado). Por isso "melhor roupa" é **conjunto**, não peça.
- **Dessensibilização ignora o desconforto** (`arm-desconforto-soma`, validado): para esse perfil, armadura pesada sai quase de graça.

**Campeões por perfil (dado bruto, `roupas.md`):**
| perfil | conjunto | troca (conferir) |
|---|---|---|
| tanque | Jaqueta de Bombeiro + Calça de Bombeiro + Colete de Receptor + Luvas de Hóquei | 50/70 no tronco, mais 80/100 do colete; ataque −30% (`rou-combate`); desconforto; muito quente |
| ágil | Jaqueta de Couro + Calça de Couro + Luvas de Couro | 20/40, desconforto 0, ataque −3% |
| militar (equilíbrio) | Jaqueta Militar + Calça de couro ou camuflada + botas | 30/50, desconforto 0, ataque −3% |
| inverno | Jaqueta Acolchoada / Pele de Ovelha | isolamento 1, defesa baixa (10–20) |
| artesão | peças de couro e pele feitas (EP39) + metal (EP42) | remenda com o mesmo tecido |
| colete balístico | Colete Balístico | 30/55 e bala 100, desconforto 0,25 (só vale contra arma de fogo) |

**Pontos de equilíbrio:** botas já seguram 100/100 nos pés (quase todas). Luvas fortes (hóquei, metal, osso) seguram bem a mão, mas sem dedos ou com desconforto. Calor demais vira problema no verão (conferir o efeito: suor e sede).

**Fatos: VALIDADOS (11/12, `info-validada/roupa.md` + fatos antigos)**
| fato | id |
|---|---|
| o que cada peça cobre (jaqueta: tronco, braços, pescoço; calça: virilha e pernas; colete: só tronco) | `rou-cobre` |
| números das peças (mordida/arranhão, isolamento, combate, desconforto) | `rou-tabela` |
| roupa pesada deixa o ataque mais lento, e soma (tanque: −30%) | `rou-combate` |
| **"velocidade de corrida" da roupa não faz nada na B42.22**; só descalço ou com o calçado destruído: −15% | `rou-corrida` |
| roupa vestida pesa 30% | `rou-peso-vestida` |
| couro, jeans e algodão remendam; Bombeiro, Receptor, Hóquei, Acolchoada e Balístico não | `rou-tecido` |
| defesa = chance de não ferir; camadas somam até 100; segurou ainda pode furar | `cost-defesa`, `cost-segurou-furou` |
| desconforto soma, moodle 20/40/60/80; Dessensibilização ignora | `arm-desconforto-soma` |
| roupa isola; no calor tirar camadas | `temp-roupa` |

**Achados que mudam o roteiro:**
- O tanque **não fica lento para andar**: o preço dele é o ataque (−30%), o desconforto e o calor.
- O Colete de Receptor (80/100) só cobre tronco e costas; o braço mordido depende da jaqueta.
- Jaqueta de Bombeiro: 50/70 e a única com valor alto que ainda cobre braço e pescoço, mas não remenda.
- Couro (jaqueta + calça + luvas): defesa média, ataque quase normal (−3%), remenda com couro (liga com EP37/EP39).
- Inverno: Pele de Ovelha (iso 0,7 a 1) dá 20/40 e aquece; a Acolchoada aquece mais, mas só 10/20.
- Escolha por perfil: tanque = bloquear mordida a qualquer custo; ágil = couro; equilíbrio = Jaqueta Militar 30/50 com só −3%.

**Conflito com o EP42 (do Jose, prévia v3):** as falas 4 ("com a de Placas você corre... mais rápido") e 14 ("a caneleira, que deixa você mais lento") e os fatos `arm-placas-movimento`, `arm-custo-beneficio`, `arm-outras-pecas` falam da corrida da roupa. Pelo código B42.22 (`rou-corrida`), esse valor não tem efeito. O combate (`arm-placas-movimento`, 0,97 × 0,95) vale. Avisar o Jose antes do final do EP42.
---

## EP45 — Arma corpo a corpo
**Gancho (surpresa):** "O pé de cabra dura mais que o machado." (desgaste 1 em 70 contra 1 em 35, já validado em `ficha-armas.md`).

**Eixos:**
- **Dano** × **durabilidade** (condição × desgaste: quantos golpes, na média, até quebrar) × **alcance** × **alvos por golpe** × **velocidade** × **peso** × **uma ou duas mãos** × **categoria** (a habilidade que sobe: Machados, Contundentes Longos/Curtos, Lâminas Longas/Curtas, Lanças).
- **Manutenção** soma ao desgaste (`arma-desgaste`, validado): Lenhador, Ferreiro, Técnico e Faz-tudo começam com Manutenção (profissoes.md/tracos.md).
- A profissão empurra a categoria: Lenhador → Machados +2; Pedreiro → Contundentes Curtos +2 (conferir em `profissoes.md`).

**Campeões por eixo (já validados em `ficha-armas.md`):**
| eixo | arma | número |
|---|---|---|
| durabilidade | Pé de Cabra | condição 15, desgaste 1 em 70, até 3 alvos |
| dano por golpe (duas mãos) | Machado para Lenha | 1,3–3, crítico 50% (x12), até 3 alvos, 1 em 40 |
| equilíbrio fácil de achar | Machado de Bombeiro | 0,8–2, 1 em 35 |
| uma mão | Facão | 2–3, 1 em 25 |
| controle de grupo | Marreta | 2–3, até 3 alvos, 1 em 40, mas pesa 6 e é lenta (0,9) |
| silêncio/precisão | Faca de Caça | crítico 50%, 1 alvo, 1 em 15 |
| começo de jogo | Taco de Beisebol / de Metal | 1 em 20 / 1 em 25 |
| feita na hora | Lança de Madeira | dura pouco (1 em 2), alcance 0,98–1,4 |

**Conta "golpes até quebrar" (derivada, validar antes de usar):** Pé de Cabra 15×70 ≈ 1.050; Machado para Lenha 15×40 ≈ 600; Taco de Metal 20×25 ≈ 500; Machado de Bombeiro 13×35 ≈ 455; Marreta 10×40 ≈ 400; Facão 13×25 ≈ 325; Katana 10×15 ≈ 150. Só entra se virar fato com a fórmula do `CombatManager.processMaintenanceCheck` (1 ponto por falha no sorteio, condição 0 = quebrada).

**Pontos de equilíbrio:** dano alto com pouca durabilidade (Katana) ou durabilidade alta com dano médio (Pé de Cabra). A Marreta derruba grupo, mas cansa (peso 6). Arma de uma mão deixa a outra livre (lanterna). A Katana tem dano 8 no script, fora da escala das outras: **conferir no jar** antes de citar.

**Fatos: VALIDADOS (11/12, `info-validada/arma-corpo-a-corpo.md` + `ficha-armas.md`)**
| fato | id |
|---|---|
| ficha de ~30 armas | `arma-*` (ficha-armas.md) |
| golpes até quebrar = condição × (desgaste + Manutenção + nível da arma ÷ 2); Pé de Cabra 1.050, Katana 150 | `armcc-desgaste-conta` |
| velocidade de ataque: +3%/nível da arma, +2%/nível de Aptidão Física, −7% por nível de cansaço ou carga, roupa | `armcc-velocidade` |
| Força: dano × 0,75 (nível 0) até × 1,25 (nível 10) | `armcc-forca` |
| Contundentes Longos, Machados e Lanças: dano × 1,1 (nível 3–6), × 1,2 (7+) | `armcc-nivel-dano` |
| duas mãos com uma mão só: perde o dano mínimo, −23% no ataque, cansa mais | `armcc-duas-maos` |
| cansaço por golpe = peso × custo de fôlego: Marreta 24, Machado para Lenha 9, Bombeiro 3, Pé de Cabra 2 | `armcc-cansaco` |
| conserto: fita/cola (machados, marreta, taco, cassetete, lança), epóxi (taco de metal); Pé de Cabra e Katana não consertam | `armcc-reparo` |

**Achados que mudam o roteiro (equilíbrio):**
- **Pé de Cabra:** dura mais que tudo (1.050 golpes), cansa pouco, pega até 3; mas dano médio e **não conserta**: quando acabar, acabou.
- **Machado para Lenha:** o que mais bate (crítico 50% x12, até 3 alvos), mas **cansa 3× o de Bombeiro**. O Machado de Bombeiro é o equilíbrio: cansa pouco, conserta com fita.
- **Marreta:** dano alto e 3 alvos, mas cansa **12× o Pé de Cabra**: arma de quem tem Força e Aptidão Física.
- **Katana:** dano 8 no script (o maior), dura pouco (150) e não conserta nem afia: arma de "último recurso" ou de quem acha várias.
- **Facão:** uma mão, dano 2–3, afiável: livre para a lanterna. Mas Lâminas Longas não ganham o × 1,1/1,2 de dano pelo nível.
- **Build:** o Lenhador começa com Machados 2 (e Manutenção 1): falta 1 nível para o dano subir × 1,1. Força 10 dá +25% em qualquer arma; Força 0 tira 25%. (`profissoes.md` ainda é dado bruto: validar antes de citar o Lenhador.)
- **Gancho validado:** "O pé de cabra aguenta mil golpes. A katana, cento e cinquenta." (`armcc-desgaste-conta`).
---

## Catálogo — o que já existe (11/12, `catalogo_aviso.py --aprovados` + `catalogo.json`)
Regra: reusar o aprovado. O que faltar sai da malha e da textura do jogo (`add_worlditems.py`/`add_meshes.py`), nunca de caixa colorida.

**Aprovados (dá para usar já):**
- Mochilas/bolsas: `objeto.bag_alice`, `bag_bighiking`, `bag_hiking`, `bag_school`, `bag_duffel`, `chestrig_ground`, `chestrigtarp_ground`, `satchel_leather_ground`, `satchel_military_ground`, `satchel_medical_ground`, `satchel_mail_ground`, `satchel_fishing_ground`, `crudeleatherbag_ground`, `bag_gunny_ground`, `bag_mail_ground`, `bag_laundry_ground`, `garbagebag_ground`, `ammostrap_ground_*`, `objeto.itBags`. Mochila nas costas: `modelo.M_hikingbag`, `M_schoolbag`.
- Roupas vestidas: `modelo.M_jacket`, `M_hoodie`, `F_trousers` (o `PZ.SOBREVIVENTE` já veste jaqueta, jeans, bota e mochila).
- Armas: `objeto.w_axe`, `w_bat`, `w_hammer`, `w_knife`, `w_shovel`; animações `s_attackbat`, `s_idlebat`, `acao.swing`, `acao.machadoNaMao`. Peças forjadas do EP40 (cabeças de machado, lâminas de facão/espada/katana) para o gancho do "dá para fazer".
- Móveis e lugar: `movel.furniture_tables_high_01_8`, `furniture_tables_low_01_13`, `furniture_shelving_01_40`, `furniture_storage_01_12/13`, `fixtures_counters_01_26/45`, `crafted_05_132`; cenários `casaDentro`, `oficinaMetal`, `sprites_moveis`.

**A revisar (já feitos, esperando o Jose):** `objeto.w_crowbar`, animações `s_crowbar_*`, `s_takerack`, mesas `furniture_tables_high_01_*`/`_low_01_*`, `som.combate_sledgehammer_wav`, `som.itens_e_comida_pz_openbag_wav`/`putinbag_wav`/`clothesripping_wav`.

**Falta criar (malha + textura do jogo):**
- EP43: Mochila Militar nas costas (modelo vestido), Mochila Grande com Armação (feita), Pochete, Cinto ALICE vestido, Bornal vestido.
- EP44: peças no chão/na mesa e vestidas: Jaqueta de Bombeiro, Calça de Bombeiro, Jaqueta Militar, Jaqueta de Couro, Calça de Couro, Colete de Receptor, Colete Balístico, Luvas de Hóquei/Couro, Botas Militares. Ícones `Item_*` já existem para quase todas (`roupas.md`, coluna ícone).
- EP45: Pé de Cabra (está a revisar), Machado para Lenha, Machado de Bombeiro, Facão, Marreta, Taco de Metal, Katana, Faca de Caça, Lança de Madeira (malhas em `media/models_X/weapons`).

## Cenário — imersão (pedido do Bruno)
Itens **postos no mundo** (mesa, chão, bancada, prateleira, gancho), não flutuando:
- **EP43 (casa, `casaDentro`)**: mesa com as mochilas lado a lado, abertas, e os itens saindo (lata, garrafa, curativo); um saco de lixo cheio no chão perto da porta; o personagem vestindo uma e conferindo o peso.
- **EP44 (casa, quarto ou depósito)**: arara ou prateleira com jaquetas dobradas; botas no chão; colete na cadeira; a mesa de costura do EP37 com o remendo de couro ao lado.
- **EP45 (`oficinaMetal`, já aprovada)**: armas na bancada e na parede (machado na tora, pé de cabra encostado na bancada, facão sobre a mesa); afiação/reparo na bancada; zumbi para o teste de golpe.
- Lugar novo (depósito, arara): primeiro em `canal/lugares-de-gravacao.md`, com detalhe fiel ao jogo.

## Pendências antes de escrever roteiro
1. Checar no jar os itens marcados **checar jar** e abrir as linhas em `info-validada/` (ids `moc-`, `rou-`, `arm2-` ou ampliar `carga.md` / `ficha-armas.md`) → `python ferramentas/validar.py --gerar`.
2. Nomes PT-BR de tela: só os de `nomes-ptbr.md`; acrescentar o que faltar (bolsas, roupas e armas novas) com fonte.
3. Rodar `python ferramentas/catalogo_aviso.py --ficha 43` (44, 45) depois de criar os `epNN.ep.json`.
4. Música dos três: falta a aprovação do Jose.
5. Gancho e texto por rede: seguir `canal/regras-conteudo-redes.md` (título do YouTube com "como" ou "melhor" + tema + "(B42)").
