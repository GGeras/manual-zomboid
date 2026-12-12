---
ep: 44
tema: Roupa
responsavel: bruno
status: rascunho
nicho: Interior da casa
build: B42.22
fatos: [rou-cobre, rou-tabela, cost-defesa, rou-combate, arm-desconforto-soma, temp-roupa, rou-tecido, cost-segurou-furou, rou-peso-vestida, rou-lenta-peso, rou-desconforto-soma]
video: rascunho v1 (12/12): projeto/ep44.cfg.js + ep44.js, quarto do casaDentro, voz provisória (Piper)
---

# EP 44 — Roupa · ROTEIRO v1 (rascunho, 11/12/2026)

**Arco:** "Equipamento certo" (EP43 mochila → EP44 roupa → EP45 arma), plano em `rascunho/plano-ep43-45.md`.
**Ideia-guia:** defesa não é tudo: cada roupa troca proteção por golpe, conforto, calor ou conserto. Escolha pelo seu jeito de jogar.
**Gancho:** surpresa (`rou-cobre` + `rou-tabela`): o colete que segura 80% da mordida não protege o braço.
**Números:** só de `info-validada/roupa.md`, `cost-defesa`, `cost-segurou-furou`, `arm-desconforto-soma`, `temp-roupa`.
**Abertura:** padrão (`aberturaZumbi`). **Lugar:** `casaDentro()` (aprovado), quarto com guarda-roupa e cômoda; peças dobradas na cama e na cômoda, botas no chão. **Luz:** `interior-dia` (facho da janela).
**Perfis:** tanque (cenas 4–9), ágil (10), equilíbrio (11), inverno (12), Dessensibilização (14).

## Narração

| # | lugar / take | fala | fato |
|---|---|---|---|
| 0 | abertura padrão; corte: Colete de Receptor na cama, chip 80; zumbi morde o braço do personagem | Esse colete segura oitenta por cento da mordida. E não protege o seu braço. | rou-tabela, rou-cobre |
| 1 | silhueta do corpo na tela; chip "defesa = chance de não ferir"; duas camadas somando até 100 | No Zomboid, a defesa da roupa é a chance de a mordida ou o arranhão não passar. E as camadas somam, até cem. | cost-defesa |
| 2 | silhueta: jaqueta acende tronco, braços e pescoço; calça acende virilha e pernas; colete só o tronco | Mas cada peça só protege onde cobre. Jaqueta: tronco, braços e pescoço. Calça: virilha e pernas. Colete: só o tronco. | rou-cobre |
| 3 | personagem veste a Jaqueta de Bombeiro (pega da cômoda); chips 50 · 70 | Quer bloquear tudo? Jaqueta de Bombeiro: cinquenta de mordida, setenta de arranhão, com braço e pescoço. | rou-tabela, rou-cobre |
| 4 | veste o Colete de Receptor por cima; barra do tronco enche até 100 | Com o Colete de Receptor por cima, o tronco chega no máximo: cem. | rou-tabela, cost-defesa |
| 5 | Luvas de Hóquei no Gelo da cômoda para as mãos; chips 80 · 100 | Nas mãos, as Luvas de Hóquei no Gelo: oitenta e cem. | rou-tabela |
| 6 | personagem bate num zumbi; chip "−10%" em cada peça, somando "−30%" | O preço: cada uma dessas três deixa o seu golpe dez por cento mais lento. Juntas, trinta. | rou-combate |
| 7 | moodle Desconforto aparece no canto | E elas somam desconforto. O jogo avisa: você fica desconfortável e infeliz. | arm-desconforto-soma |
| 8 | janela com sol forte; personagem enxuga o suor | Esquentam também: no calor, roupa grossa pede tirar camadas. | temp-roupa |
| 9 | cartões das três peças com ✗ "não remenda"; furo aparece na jaqueta | E nenhuma delas pode ser remendada. Mesmo quando segura a mordida, a roupa pode furar. | rou-tecido, cost-segurou-furou |
| 10 | troca: Jaqueta de Couro e Calça de Couro da cama; chips 20 · 40, "golpe −3%", "remenda ✓" | O outro lado é o couro. Jaqueta e calça de couro: vinte e quarenta. Golpe só três por cento mais lento, sem desconforto, e remenda com tiras de couro. | rou-tabela, rou-combate, rou-tecido |
| 11 | Jaqueta Militar no cabide/cômoda; chips 30 · 50, "golpe −3%" | No meio, a Jaqueta Militar: trinta e cinquenta, sem desconforto, os mesmos três por cento, e remenda com pano. | rou-tabela, rou-combate, rou-tecido |
| 12 | neve lá fora pela janela; Jaqueta e Calça de Pele de Ovelha; Jaqueta Acolchoada ao lado com chip 10 | No frio, Pele de Ovelha: vinte e quarenta, e a calça isola ao máximo. A Acolchoada esquenta mais, mas segura só dez de mordida. | rou-tabela |
| 13 | Jaqueta de Bombeiro na balança: 4 → 1,2 vestida | E o peso? Roupa vestida pesa só trinta por cento: a Jaqueta de Bombeiro, de quatro, vira um vírgula dois. | rou-peso-vestida |
| 13b | personagem com o conjunto todo + mochila; moodle Carga aparece; barra de velocidade sem escala encurta | O que deixa lento é o peso: com muita peça e mochila cheia, o moodle de Carga aparece, e cada nível dele tira velocidade do seu passo. | rou-lenta-peso |
| 14 | cartão do traço Dessensibilização; moodle Desconforto some | Quem tem Dessensibilização ignora o desconforto. Para esse, o tanque sai mais barato. | rou-desconforto-soma |
| 15 | três manequins de conjunto na tela (tanque · couro · militar) e o personagem no meio | Tanque, couro ou militar? Comenta qual você veste. | — |

## Cenário e catálogo (itens apoiados, nunca flutuando)
- **Quarto** em `casaDentro()`: cama do jogo (`furniture_bedding_01_8/9`), cômoda e guarda-roupa (sprites do jogo; conferir em `catalogo_aviso.py --aprovados movel`), janela com cortina (regra 4.8), abajur.
- **Na cama, dobradas:** Jaqueta de Bombeiro, Jaqueta de Couro, Calça de Couro, Jaqueta Militar. **Na cômoda:** Luvas de Hóquei no Gelo, Luvas de Couro, Colete de Receptor. **No chão, ao pé da cama:** Botas Militares.
- **Vestidas no personagem:** `modelo.M_jacket` (aprovado) é a base; peças por cima com `PZ.vestir` como no EP42.
- **Criar** (malha `.x/.fbx` + textura do jogo; ícones `Item_*` já existem em `roupas.md`): Jaqueta de Bombeiro (`Item_JacketFireman`), Calça de Bombeiro, Colete de Receptor (`Item_BaseballCatcherVest_Blue`), Luvas de Hóquei no Gelo, Jaqueta de Couro (`Item_JacketLeatherBrown2`), Calça de Couro (`Item_Trousers_Leather`), Jaqueta Militar (`Item_Jacket_CamoGreen`), Jaqueta e Calça de Pele de Ovelha (`Item_Jacket_Sheepskin`, `Item_Trousers_Sheepskin`), Jaqueta Acolchoada (`Item_JacketPadded_White`), Botas Militares (`Item_BootsARmy`); versão dobrada no chão/cama de cada uma.
- **Sons:** `som.itens_e_comida_pz_clothesripping_wav` (a revisar) no furo da cena 9.
- **Zumbi:** mordida no braço (cena 0) com `acao.bite` (aprovado).

## Pendências
- ~~Silhueta do corpo~~ (12/12): réplica da aba Proteção feita do print `referencias/telas-do-jogo/aba-protecao-en.png` (regiões do próprio print em `projeto/assets/ui/protecao/`, textos de IG_UI.json PTBR); catálogo `tela.aba-protecao-en`.
- Botas Militares: no jogo são só textura do corpo (`armyboots`), usadas no conjunto tanque. Calça de Couro tem malha (`Bob_Trousers`, textura `Trousers_Leather_Black`).
- Cena 8 (calor) e 12 (frio): sem sol/neve na janela (luz constante, sem filtro global); moodle Calor e as peças de frio no modal.
- Voz provisória (Piper) → prévia pelo `ferramentas\previa.bat 44`.
