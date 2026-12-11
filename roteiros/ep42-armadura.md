---
ep: 42
tema: Armadura completa
responsavel: jose
status: rascunho
nicho: Armaduras
build: B42.22
fatos: [arm-corporais-defesa, arm-placas-receita, arm-corporal-receita, arm-placas-movimento, arm-forja-aprender, arm-capacete, arm-gorjal, arm-membros, cou-pecas-defesa]
video: ainda não montado (roteiro v1, 10/12)
---

# EP 42 — Armadura completa · ROTEIRO v1 (rascunho, 10/12/2026)

**Ideia-guia:** costura + couro + metal viram proteção, e a mais cara nem sempre protege mais.
**Gancho:** surpresa (`arm-corporais-defesa` + `arm-placas-receita`): a armadura de placas gasta 12 chapas e Ferraria 8, e segura a mordida igualzinho à de 8 chapas.
**Números:** só os de `info-validada/armadura.md` e `cou-pecas-defesa` (`couro.md`).
**Abertura:** padrão (`aberturaZumbi`). **Lugar:** `oficinaMetal()` (escolha do Jose, 10/12: forja, bigorna, bancada). Personagem anda entre forja → bigorna → bancada; cada estação com objetos (chapas, tiras de couro, fivelas, carvão) e modal da receita.
**Liga com:** EP37 (costura), EP39 (couro), EP40 (ferraria: chapa pequena de aço), EP41 (fundição).

## Narração (v1)

| # | lugar / take | fala | fato |
|---|---|---|---|
| 0 | abertura padrão | A armadura mais cara do jogo protege igual à barata. | arm-corporais-defesa |
| 1 | bigorna: duas armaduras lado a lado, chips 80 / 90 em ambas | Mordida 80, arranhão 90. Nas duas. | arm-corporais-defesa |
| 2 | bancada: pilha de 8 chapas × pilha de 12 chapas | A Armadura Corporal de Metal pede Ferraria 6 e Costura 3: 17 carvões, 8 chapas pequenas de aço, 6 tiras de couro e 4 fivelas. | arm-corporal-receita |
| 3 | mesma bancada, pilha cresce | A de Placas pede Ferraria 8 e Costura 4: 25 carvões e 12 chapas. | arm-placas-receita |
| 4 | personagem correndo com cada uma (barra de corrida) | O que muda é o corpo: com a de Placas você corre e bate mais rápido, e sente menos desconforto. | arm-placas-movimento |
| 5 | modal da receita com cadeado | E as duas precisam ser aprendidas. Sem isso, só em Ferraria 9 ou 10. | arm-forja-aprender |
| 6 | forja → personagem veste o capacete | Na cabeça, o Capacete Rudimentar de Metal bloqueia 100% da mordida e do arranhão. | arm-capacete |
| 7 | veste o gorjal | O Gorjal de Metal também: 100 e 100 no pescoço. | arm-gorjal |
| 8 | veste braçal e caneleira | Braçal e caneleira saem com Ferraria 4 e Costura 2: uma chapa cada. | arm-membros |
| 9 | painel couro × metal | Compare com o couro: a jaqueta de pele segura 10 de mordida. O metal, 80. | cou-pecas-defesa, arm-corporais-defesa |
| 10 | zumbi morde o braço, faísca no metal | Fecho: você vai de placas ou de metal? Comenta. | — |

## Pendências
- Catálogo (`catalogo_aviso.py --aprovados`) para malhas das armaduras/capacete/gorjal/braçal/caneleira, chapa pequena, fivela, tiras de couro; o que faltar vai à lista "avisar o Jose".
- Modal da receita: conferir print real em `referencias/telas-do-jogo/`.
- Ler `canal/qualidade-de-take.md` e `canal/processo/16-video-3d-qualidade-e-custo.md` antes de montar `projeto/ep42.*`.
