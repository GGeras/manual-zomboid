---
ep: 46
tema: Pote aberto
responsavel: bruno
status: rascunho
nicho: Interior da casa
build: B42.22
fatos: [cons-cozido, cons-abrir, cons-vegetais, cons-quantidade, cons-soma, cons-tampa, cons-sem-fogo]
video: rascunho v4 (14/12); voz provisória
---

# EP 46 — Pote aberto · ROTEIRO v1 (rascunho, 14/12/2026)

Pauta: terça 15/12, 12h (`canal/pauta-semana-2026-12-15.md`). Objetivo: compartilhar. Formato: `canal/processo/17-roteiro-profissional.md`.

**Ideia-guia:** o pote dura dois anos fechado e dois dias aberto. Abra só na hora de comer.
**Gancho:** surpresa (`cons-cozido` + `cons-abrir`). **Virada (texto da capa):** aberto, dura menos que o tomate cru.
**Ângulo novo:** o EP35 ensinou a fazer o pote. Este é sobre abrir. Nenhuma fala repete o EP35.
**Prazos:** dias de jogo, padrão Apocalipse, fora da geladeira (como em `info-validada/conservas.md`). O roteiro não fala de geladeira: sem fato.
**Abertura:** nova (`aberturaFogueira`). **Lugar:** cozinha de `casaDentro()` (nicho "Interior da casa"). **Luz:** `interior-dia`, fixa.

## Folha de takes

| # | fala | take | objetos 3D | modal | som | fato |
|---|---|---|---|---|---|---|
| 0 | Setecentos e trinta dias fechado. Abriu o pote? Você tem dois. | Bancada da cozinha, plano fechado no pote. Ele chega e para ao alcance da mão (`s_idle`) | `objeto.jarfoodtomatoes_ground` na bancada | "730 dias" grande; no corte da 2ª frase troca para "2 dias" | — | cons-cozido, cons-abrir |
| 1 | No Zomboid, o pote de conserva que foi ao fogo fica fresco por setecentos e trinta dias. | Plano aberto: prateleira com a fileira de potes. Ele olha a fileira (`s_lookleft`) | 3 potes fechados no fundo do tampo livre da bancada (repolho, cenouras, batatas) + o Pote de Tomates do exemplo na frente, no meio | chip "Pote de Tomates" + "fresco 730 dias" | — | cons-cozido |
| 2 | Mas fechado não dá para comer. Você precisa abrir. | Volta à bancada, pega o pote (`s_lootmid`) | o mesmo pote | texto da receita "Abrir Pote de Conserva" | `PZ_OpenBag`* no gesto | cons-abrir |
| 3 | E aí o prazo muda: aberto, fica fresco só dois dias. No quarto, está podre. | Corte: pote aberto na bancada. Ele parado ao lado (`s_idle`) | `objeto.jarfoodred_open` (malha do Pote de Tomates aberto no jogo: `JarFoodRed_Open`) | barra de 4 dias: 2 verdes "fresco", 2 amarelos, fim "podre" | — | cons-abrir |
| 4 | É menos que o tomate cru, que leva doze dias para apodrecer. | Mesma bancada: tomate ao lado do pote aberto | `objeto.tomato_ground` | duas barras, uma sobre a outra: tomate cru 12 dias, pote aberto 4 dias | — | cons-vegetais, cons-abrir |
| 5 | E cada pote é muita comida: um Pote de Tomates leva quatro tomates e soma a fome e as calorias dos quatro. | Ele come do pote (`s_eatcan`) | pote aberto na mão (malha presa ao osso) | 4 chips de tomate somando em 1 pote | `PZ_Eating`* | cons-quantidade, cons-soma |
| 6 | Então abra um por vez, e só na hora de comer. | Ele devolve o olhar para a estante cheia, joinha (`s_thumbsup`) | estante com os potes fechados | "1 por vez" | — | (regra prática) |
| 7 | E nada vai para o lixo: abrir devolve a tampa, e quando você acaba de comer, o pote volta. | Bancada: tampa e pote vazio lado a lado | `objeto.lidjar`, `objeto.jarglass_ground` | chips "Tampa de Pote" e "Pote" | — | cons-abrir |
| 8 | Só cuide da tampa: preparar outra conserva pode gastar ela. Quanto maior a sua Culinária, menor a chance. | Plano fechado na tampa na bancada; ele ao lado | `objeto.lidjar` | barra de condição da tampa sem escala; "Culinária ↑ = chance ↓" | — | cons-tampa |
| 9 | E pote que não foi ao fogo dura bem menos: fresco trinta dias, podre em sessenta. | Fogão ao fundo; pote fechado na bancada | pote fechado | "sem fogo: 30 / 60 dias" ao lado de "com fogo: 730" | — | cons-sem-fogo, cons-cozido |
| 10 | Quantos potes você já perdeu abertos? Manda pra quem deixa a despensa apodrecer. | Ele de frente, estante cheia atrás | estante | pergunta na tela | — | — |

`*` = item ainda "a revisar" no catálogo: só entra com o ok do Jose (ou sai o som).

## Exemplos que o vídeo mostra
- Fechado × aberto: 730 dias contra 2 (frases 0, 1, 3).
- Pote aberto × tomate cru: 4 dias contra 12 para apodrecer (frase 4).
- Um pote = quatro tomates (frase 5).

## Cuidados com os fatos
- 730 dias vale só para o pote cozido. A frase 9 fecha essa ponta.
- "Dois dias" é o prazo de fresco; podre é no quarto dia. Ovas de peixe têm outro prazo (3 e 5): o vídeo fala de vegetais.
- Frase 6 é conselho, não regra do jogo: não vai com número nem selo de fato.
- Frase 8: não dizer quanto gasta nem a chance. O fato só dá o sentido (mais Culinária, menos chance; no nível 0 sempre gasta).

## Pendências
- v4: a faca do cenário (aprovado) fica em diagonal no meio do tampo: o pote do exemplo vai para a esquerda dela, recuado da borda; tomate e tampa à frente da faca, sem encostar. Modais com ícones do jogo, contadores e comparações na mesma escala (cenas 0–10).
- v3: a fileira tem 3 potes (não 6): o tampo livre da bancada (sem a pia) tem 0,9 m e cada pote ~0,25 m. Antes metade da fileira ficava sobre a pia.
- Sons `PZ_OpenBag` e `PZ_Eating`: "a revisar".
- Abertura nova depende da prévia aprovada pelo Jose; sem ok, volta `aberturaZumbi`.
- Legendas por rede e capa: depois da prévia.
