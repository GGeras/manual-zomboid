---
ep: 42
tema: Armadura completa
responsavel: jose
status: aprovado
nicho: Armaduras
build: B42.22
fatos: [arm-corporais-defesa, arm-placas-receita, arm-corporal-receita, arm-placas-movimento, arm-forja-aprender, arm-capacete, arm-gorjal, arm-membros, arm-desconforto-soma, arm-conjunto-extremo, arm-custo-beneficio, arm-outras-pecas, cou-pecas-defesa]
video: rascunho v2 (10/12): sem zumbi, sem mochila, desfile de peças, olhar na câmera, luz do EP41; prévia pelo ferramentas\previa.bat 42
---

# EP 42 — Armadura completa · ROTEIRO v2 (rascunho, 10/12/2026; v2 = pedido do Jose: desconforto como balanceamento contra o "tanque de guerra" + custo-benefício por peça)

**Ideia-guia:** costura + couro + metal viram proteção, e a mais cara nem sempre protege mais.
**Gancho:** surpresa (`arm-corporais-defesa` + `arm-placas-receita`): a armadura de placas gasta 12 chapas e Ferraria 8, e segura a mordida igualzinho à de 8 chapas.
**Números:** só os de `info-validada/armadura.md` e `cou-pecas-defesa` (`couro.md`).
**Abertura:** padrão (`aberturaZumbi`). **Lugar:** `oficinaMetal()` (escolha do Jose, 10/12: forja, bigorna, bancada). Personagem anda entre forja → bigorna → bancada; cada estação com objetos (chapas, tiras de couro, fivelas, carvão) e modal da receita.
**Liga com:** EP37 (costura), EP39 (couro), EP40 (ferraria: chapa pequena de aço), EP41 (fundição).

## Narração (v2.1, 11/12: gancho e fecho mais diretos; tabela igual ao `ep42.ep.json`)

| # | lugar / take | fala | fato |
|---|---|---|---|
| 0 | abertura padrão | A armadura mais cara do jogo não protege nada a mais. | arm-corporais-defesa |
| 1 | bigorna: duas armaduras lado a lado, chips 80 / 90 em ambas | Mordida 80, arranhão 90. Nas duas. | arm-corporais-defesa |
| 2 | bancada: pilha de 8 chapas × pilha de 12 chapas | A Armadura Corporal de Metal pede Ferraria 6 e Costura 3: 17 carvões, 8 chapas pequenas de aço, 6 tiras de couro e 4 fivelas. | arm-corporal-receita |
| 3 | mesma bancada, pilha cresce | A de Placas pede Ferraria 8 e Costura 4: 25 carvões e 12 chapas. | arm-placas-receita |
| 4 | personagem correndo com cada uma (barra de corrida) | O que muda é o corpo: com a de Placas você corre e bate mais rápido, e sente menos desconforto. | arm-placas-movimento |
| 5 | modal da receita com cadeado | E as duas precisam ser aprendidas. Sem isso, só em Ferraria 9 ou 10. | arm-forja-aprender |
| 6 | forja → personagem veste o capacete | Na cabeça, o Capacete Rudimentar de Metal bloqueia 100% da mordida e do arranhão. | arm-capacete |
| 7 | veste o gorjal | O Gorjal de Metal também: 100 e 100 no pescoço. | arm-gorjal |
| 8 | veste braçal e caneleira | Braçal e caneleira saem com Ferraria 4 e Costura 2: uma chapa cada. | arm-membros |
| 9b | desfile: coxote, ombreira, braçal completo, coquilha | E tem mais: coxote, ombreira, braçal completo e coquilha. O braçal completo chega a cem, mas pede Ferraria oito. | arm-outras-pecas |
| 10 | painel couro × metal | Compare com o couro: a jaqueta de pele segura 10 de mordida. O metal, 80. | cou-pecas-defesa, arm-corporais-defesa |
| 10 | personagem de conjunto completo; moodle Desconforto sobe Leve → Extremo | Então é só vestir tudo e virar um tanque? Não. Cada peça soma desconforto. | arm-desconforto-soma |
| 11 | chips somando 0,15 + 0,2 + 0,3 + 0,05… = 0,85; texto do moodle na tela | O conjunto inteiro de metal chega a Desconforto Extremo: o jogo diz que você fica desconfortável e infeliz. É assim que ele equilibra a armadura. | arm-conjunto-extremo, arm-desconforto-soma |
| 12 | bancada: braçal com 1 chapa, chip "0,05" verde | Custo-benefício: o braçal é o melhor negócio. Uma chapa, 80 de mordida, quase nenhum desconforto, e não mexe na corrida. | arm-custo-beneficio |
| 13 | capacete na cabeça, chip 100 / 100 | O capacete vale as 4 chapas: 100 contra mordida e arranhão. | arm-capacete, arm-custo-beneficio |
| 14 | gorjal e caneleira com chip vermelho | Cuidado com o gorjal, a peça que mais incomoda, e com a caneleira, que deixa você mais lento. | arm-custo-beneficio |
| 15 | traço Dessensibilização em cartão | E quem tem Dessensibilização nem sente o desconforto das roupas. | arm-desconforto-soma |
| 16 | conjunto inteiro diante da bigorna, olhando para a câmera (v2: sem zumbi) | E você? Armadura completa, ou só as peças que valem? Comenta. | — |

**Nota (fora da fala):** não afirmar como as velocidades de corrida se combinam entre peças (não conferido no código); falar só do valor de cada peça.

## Pendências
- Catálogo (`catalogo_aviso.py --aprovados`) para malhas das armaduras/capacete/gorjal/braçal/caneleira, chapa pequena, fivela, tiras de couro; o que faltar vai à lista "avisar o Jose".
- Modal da receita: conferir print real em `referencias/telas-do-jogo/`.
- Ler `canal/qualidade-de-take.md` e `canal/processo/16-video-3d-qualidade-e-custo.md` antes de montar `projeto/ep42.*`.
