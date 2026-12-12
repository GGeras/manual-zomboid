---
ep: 44
tema: Roupa
responsavel: bruno
status: rascunho
nicho: Interior da casa
build: B42.22
fatos: [rou-cobre, rou-tabela, cost-defesa, rou-combate, arm-desconforto-soma, temp-roupa, rou-tecido, cost-segurou-furou, rou-peso-vestida, rou-lenta-peso, rou-desconforto-soma, rou-capacete, rou-visao, rou-conjunto-bombeiro, rou-conjunto-militar]
video: rascunho v3 (12/12): conjuntos Bombeiro e Militar com prós e contras, sem zumbi, Machado de Bombeiro, peças no tapete (tamanho real); voz provisória (Piper)
---

# EP 44 — Roupa · ROTEIRO v3 (rascunho, 12/12/2026)

v3 (Bruno 12/12): sem zumbi; conjuntos inteiros (Bombeiro: capacete + jaqueta + calça; Militar: capacete + colete balístico + jaqueta + botas) com vantagens e desvantagens; Jaqueta Militar sozinha saiu (entra no conjunto). Fecho: Bombeiro, militar ou couro?

**Arco:** "Equipamento certo" (EP43 mochila → EP44 roupa → EP45 arma), plano em `rascunho/plano-ep43-45.md`.
**Ideia-guia:** defesa não é tudo: cada roupa troca proteção por golpe, conforto, calor ou conserto. Escolha pelo seu jeito de jogar.
**Gancho:** surpresa (`rou-cobre` + `rou-tabela`): o colete que segura 80% da mordida não protege o braço.
**Números:** só de `info-validada/roupa.md`, `cost-defesa`, `cost-segurou-furou`, `arm-desconforto-soma`, `temp-roupa`.
**Abertura:** padrão (`aberturaZumbi`). **Lugar:** `casaDentro()` (aprovado), quarto com guarda-roupa e cômoda; peças dobradas na cama e na cômoda, botas no chão. **Luz:** `interior-dia` (facho da janela).
**Perfis:** bombeiro (3–4), tanque (5–9), militar (10–11), couro (12), frio (13), Dessensibilização (16).

## Narração

| # | lugar / take | fala | fato |
|---|---|---|---|
| 0 | só o Colete de Receptor; olha e segura o braço (dor); aba Proteção: tronco 80, braço 0 | Esse colete segura oitenta por cento da mordida. E não protege o seu braço. | rou-tabela, rou-cobre |
| 1 | já no tapete (sem entrar pela porta), confere a jaqueta e ajeita na cintura | No Zomboid, a defesa da roupa é a chance de a mordida ou o arranhão não passar. E as camadas somam, até cem. | cost-defesa |
| 2 | conjunto de bombeiro aberto no tapete; aba Proteção acende jaqueta, calça e cabeça | Mas cada peça só protege onde cobre. Jaqueta: tronco, braços e pescoço. Calça: virilha e pernas. E a cabeça? Só o capacete. | rou-cobre, rou-capacete |
| 3 | veste jaqueta e calça do tapete (gesto de vestir do jogo), vai à cômoda e põe o capacete; quadro 70·80 / 50·70 / 20·30 | O conjunto de bombeiro: capacete, setenta e oitenta. Jaqueta, cinquenta e setenta. Calça, vinte e trinta. | rou-conjunto-bombeiro, rou-capacete, rou-tabela |
| 4 | olha para os lados (visão), abaixa e pega o Machado de Bombeiro do chão, ao lado da cômoda e golpeia; quadro ✗ visão −25%, golpe −10%, desconforto leve | O preço: o capacete fecha um quarto da sua visão, a jaqueta deixa o golpe dez por cento mais lento, e o conjunto já dá desconforto leve. | rou-visao, rou-combate, rou-conjunto-bombeiro |
| 5 | devolve o machado; na cômoda veste Colete de Receptor e Luvas de Hóquei; aba Proteção: tronco 100, mãos 80 | Quer o máximo? Colete de Receptor por cima, e o tronco chega a cem. Nas mãos, Luvas de Hóquei no Gelo: oitenta e cem. | rou-tabela, cost-defesa |
| 6 | golpes com o machado bem mais lentos; quadro −10% ×3 = −30% | Mas jaqueta, colete e luvas tiram dez por cento cada do golpe. Juntas, trinta. | rou-combate |
| 7 | tenta se alongar e bufa; moodle Desconforto | E o desconforto soma. O jogo avisa: você fica desconfortável e infeliz. | arm-desconforto-soma |
| 8 | tira o capacete e enxuga o suor; moodle Calor | Esquentam também: no calor, roupa grossa pede tirar camadas. | temp-roupa |
| 9 | caixa de costura na cômoda, tenta costurar (em pé) e desiste (som de rasgo); quadro TANQUE ✓/✗ | E nenhuma dessas peças pode ser remendada. Mesmo quando segura a mordida, a roupa pode furar. | rou-tecido, cost-segurou-furou |
| 10 | vai ao tapete e veste jaqueta militar, colete balístico e botas; volta e põe o capacete na cômoda; quadro 70·80 / 100 / bala 100 | O conjunto militar: capacete, setenta e oitenta. Botas militares, cem nos pés. E o colete balístico segura cem contra bala. | rou-conjunto-militar, rou-capacete, rou-tabela |
| 11 | pega o machado, golpe quase normal, devolve e olha para os lados; quadro ✓ golpe −3% ✗ visão ✗ desconforto | A vantagem: o golpe perde só três por cento. A desvantagem: o capacete também fecha a visão, e capacete e colete juntos já dão desconforto. | rou-combate, rou-visao, rou-conjunto-militar |
| 12 | vai ao tapete, veste o couro e anda leve, ida e volta; quadro ✓/✗ couro | O outro lado é o couro. Jaqueta e calça de couro: vinte e quarenta. Golpe só três por cento mais lento, sem desconforto, e remenda com tiras de couro. | rou-tabela, rou-combate, rou-tecido |
| 13 | de camiseta tremendo; veste a Pele de Ovelha; Acolchoada no chão; quadro frio | No frio, Pele de Ovelha: vinte e quarenta, e a calça isola ao máximo. A Acolchoada esquenta mais, mas segura só dez de mordida. | rou-tabela |
| 14 | Jaqueta de Bombeiro vestida, põe a mochila nas costas; 4 → 1,2 | E o peso? Roupa vestida pesa só trinta por cento: a Jaqueta de Bombeiro, de quatro, vira um vírgula dois. | rou-peso-vestida |
| 15 | conjunto todo + mochila: anda no tapete, fica lento e para sem fôlego onde começou; moodle Carga | O que deixa lento é o peso: com muita peça e mochila cheia, o moodle de Carga aparece, e cada nível dele tira velocidade do seu passo. | rou-lenta-peso |
| 16 | alonga à vontade e joinha; traço Dessensibilização | Quem tem Dessensibilização ignora o desconforto. Para esse, o tanque sai mais barato. | rou-desconforto-soma |
| 17 | tabela Bombeiro × Militar × Couro (cabeça, tronco, golpe, conforto) | Bombeiro, militar ou couro? Comenta qual você veste. | rou-conjunto-bombeiro, rou-conjunto-militar, rou-tabela |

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
