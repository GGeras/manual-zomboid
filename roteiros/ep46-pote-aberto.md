---
ep: 46
tema: Pote aberto
responsavel: bruno
status: aprovado
nicho: Interior da casa
build: B42.22
fatos: [cons-receita, cons-cozido, cons-abrir, cons-vegetais, cons-geladeira, cons-congelado, cons-quantidade, cons-soma, cons-tampa, cons-sem-fogo]
video: final (14/12); voz real ElevenLabs; capa v5 DESPENSA
---

# EP 46 — Pote aberto · ROTEIRO v1 (rascunho, 14/12/2026)

Pauta: terça 15/12, 12h (`canal/pauta-semana-2026-12-15.md`). Objetivo: compartilhar. Formato: `canal/processo/17-roteiro-profissional.md`.

**Ideia-guia:** o pote dura dois anos fechado e dois dias aberto. Abra só na hora de comer.
**Gancho:** surpresa (`cons-cozido` + `cons-abrir`). **Virada (texto da capa):** aberto, dura menos que o tomate cru.
**Ângulo novo:** o EP35 ensinou a fazer o pote. Este é sobre abrir. Nenhuma fala repete o EP35.
**Prazos:** dias de jogo, padrão Apocalipse, fora da geladeira (como em `info-validada/conservas.md`). Geladeira e congelador (v5, pedido do Bruno): fatos `cons-geladeira` e `cons-congelado`, validados no jar.
**Abertura:** nova (`aberturaFogueira`). **Lugar:** cozinha de `casaDentro()` (nicho "Interior da casa"). **Luz:** `interior-dia`, fixa.

## Folha de takes

| # | fala | take | objetos 3D | modal | som | fato |
|---|---|---|---|---|---|---|
| 0 | Setecentos e trinta dias fechado. Abriu o pote? Você tem dois. | Bancada da cozinha, plano fechado no pote. Ele chega e para ao alcance da mão (`s_idle`) | `objeto.jarfoodtomatoes_ground` na bancada | "730 dias" grande; no corte da 2ª frase troca para "2 dias" | — | cons-cozido, cons-abrir |
| 1 | No Zomboid, o pote de conserva que foi ao fogo fica fresco por setecentos e trinta dias. | Plano aberto: prateleira com a fileira de potes. Ele olha a fileira (`s_lookleft`) | 3 potes fechados no fundo do tampo livre da bancada (repolho, cenouras, batatas) + o Pote de Tomates do exemplo na frente, no meio | chip "Pote de Tomates" + "fresco 730 dias" | — | cons-cozido |
| 2 | Mas fechado não dá para comer. Você precisa abrir. | Volta à bancada, pega o pote (`s_lootmid`) | o mesmo pote | texto da receita "Abrir Pote de Conserva" | `PZ_OpenBag`* no gesto | cons-abrir |
| 3 | E aí o prazo muda: aberto, fica fresco só dois dias. No quarto, está podre. | Corte: pote aberto na bancada. Ele parado ao lado (`s_idle`) | `objeto.jarfoodred_open` (malha do Pote de Tomates aberto no jogo: `JarFoodRed_Open`) | barra de 4 dias: 2 verdes "fresco", 2 amarelos, fim "podre" | — | cons-abrir |
| 4 | É menos que o tomate cru, que leva doze dias para apodrecer. | Mesma bancada: tomate ao lado do pote aberto | `objeto.tomato_ground` | duas barras, uma sobre a outra: tomate cru 12 dias, pote aberto 4 dias | — | cons-vegetais, cons-abrir |
| 5 | Mas a geladeira ligada muda a conta: lá dentro, a comida envelhece cinco vezes mais devagar. | Ele leva o pote aberto da bancada até a geladeira (`s_walk`), a câmera acompanha | geladeira do cenário, pote aberto na mão | barra "fora" × "geladeira": 5× mais devagar | — | cons-geladeira |
| 6 | O pote aberto passa de dois para dez dias fresco. O fechado, de setecentos e trinta para três mil seiscentos e cinquenta. | Ele guarda o pote na geladeira (`s_lootmid`) | geladeira | aberto 2 → 10 dias; fechado 730 → 3650 (contadores) | — | cons-geladeira, cons-abrir, cons-cozido |
| 7 | No congelador ligado, ele congela em quatro horas, e congelado não envelhece nada. Sem energia, volta ao prazo normal. | No congelador (`s_loothigh`), depois parado | geladeira | 4 h → congelado (relógio parado); "sem energia: prazo normal" | — | cons-congelado, cons-geladeira |
| 8 | E cada pote é muita comida: um Pote de Tomates leva quatro tomates e soma a fome e as calorias dos quatro. | Na frente da geladeira, ele come do pote (`s_drink`: sem talher, o jogo usa `FoodType drink`, mão esquerda à boca) e volta à bancada | pote aberto na mão esquerda (malha presa ao osso) | 4 chips de tomate somando em 1 pote | `PZ_Eating`* | cons-quantidade, cons-soma |
| 9 | E não é só tomate: tem pote de repolho, batata, berinjela, alho-poró, cenoura, brócolis, pimentão, rabanete e até de ovas de peixe. Dez conservas, uma receita só. | De volta à bancada, vira para a câmera; a fileira de potes atrás | fileira de potes fechados | VITRINE (v6): 10 quadros com o ícone do vegetal, o nome e quantos vão em 1 pote (×4, ×2, ×3…), em cascata na ordem da fala | — | cons-quantidade, cons-receita |
| 10 | Então abra um por vez, e só na hora de comer. | De volta à bancada, vira para a câmera, joinha (`s_thumbsup`) logo no começo | estante com os potes fechados | "1 por vez" | — | (regra prática) |
| 11 | E nada vai para o lixo: abrir devolve a tampa, e quando você acaba de comer, o pote volta. | Bancada: tampa e pote vazio lado a lado | `objeto.lidjar`, `objeto.jarglass_ground` | chips "Tampa de Pote" e "Pote" | — | cons-abrir |
| 12 | Só cuide da tampa: preparar outra conserva pode gastar ela. Quanto maior a sua Culinária, menor a chance. | Plano fechado na tampa na bancada; ele ao lado | `objeto.lidjar` | barra de condição da tampa sem escala; "Culinária ↑ = chance ↓" | — | cons-tampa |
| 13 | E pote que não foi ao fogo dura bem menos: fresco trinta dias, podre em sessenta. | Fogão ao fundo; pote fechado na bancada | pote fechado | "sem fogo: 30 / 60 dias" ao lado de "com fogo: 730" | — | cons-sem-fogo, cons-cozido |
| 14 | Quantos potes você já perdeu abertos? Manda pra quem deixa a despensa apodrecer. | Ele de frente, estante cheia atrás | estante | pergunta na tela | — | — |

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
- v5: 3 falas novas de geladeira/congelador (frases 5–7); comer do pote com a animação do jogo sem talher (`EatType = Candrink` → `FoodType drink` em ISEatFoodAction.lua = `s_drink`); a faca do cenário vai para o meio do tampo, assentada (só neste episódio; o cenário compartilhado continua igual, ver com o Jose se corrige lá).
- v4: a faca do cenário (aprovado) fica em diagonal no meio do tampo: o pote do exemplo vai para a esquerda dela, recuado da borda; tomate e tampa à frente da faca, sem encostar. Modais com ícones do jogo, contadores e comparações na mesma escala (cenas 0–10).
- v3: a fileira tem 3 potes (não 6): o tampo livre da bancada (sem a pia) tem 0,9 m e cada pote ~0,25 m. Antes metade da fileira ficava sobre a pia.
- Sons `PZ_OpenBag` e `PZ_Eating`: "a revisar".
- Abertura nova depende da prévia aprovada pelo Jose; sem ok, volta `aberturaZumbi`.
- Legendas por rede e capa: depois da prévia.

### Rascunho v6 (14/12, Bruno)
- **Vitrine das conservas** (cena 9, frase nova): as 10 do jogo, só com `cons-quantidade` e `cons-receita`. Nomes de `nomes-ptbr.md`.
- **Modais num padrão único** (`ep46.cfg.js`): um cartão (ícone 80 · rótulo 28 · número 44 ou texto 34), fileira centrada com sinal no vão, mesma barra de dias, mesma linha de conclusão.
- **Câmera** 16% mais perto, pés travados em y 1268 (logo acima das modais) em qualquer distância; título 45 px mais alto. Potes maiores, sem sobra de cadeira e grama nas laterais.
- **Luz e sombra da Sandbox** (`animacoes.js luzSandbox`): piso e parede recebem a luz da cena e a sombra real do personagem; sol da janela (fundo à esquerda), céu da cozinha 0,3. Móvel em sprite fica como era (a caixa de projeção dele torceria a sombra).
- **Panela do fogão** só no EP46: a do cenário tinha 0,69 m e a face de dentro sem desenho; agora a mesma malha do jogo com 0,30 m, na boca da frente, com sombra. Perguntar ao Jose se corrige no `casaDentro()` (cenário travado).
- **Seta no pote** (`animacoes.js setaObjeto`, melhoria extra): nas cenas 0, 2, 3 e 4 uma seta âmbar balança em cima do pote de que a fala trata.

### Rascunho v7 (14/12, Bruno: "refinar tudo que já existe")
- Abertura nova `aberturaFogueira` v14 (PR 273).
- Pés nunca atrás das modais: se ele anda ou fica mais perto da câmera (geladeira), a câmera desce o que falta.
- Borda dos móveis em sprite sem degrau (alphaToCoverage); ✕/✓ desenhados dentro do cartão; sombra nos ícones; seta do pote mais viva.

### Rascunho v8 (14/12, Bruno)
- Câmera mais aberta (título, cena e modais com respiro); na geladeira, menos grama de fora.
- Cozinha um pouco mais clara. "OVAS DE PEIXE" cabe no quadro da vitrine.

### Final (14/12, Bruno)
- Roteiro aprovado pelo Bruno para o final (pedido no chat: "gere a versão final, com capa").
- Voz real do ElevenLabs (`audio/n46_elevenlabs.mp3`, 92,8 s): 15 falas alinhadas (`tools/align.py`), tempos em `audio/n46.tempos.txt`. Modais e cenas seguem a fração de cada fala.
- Capa v5: grupo novo **DESPENSA** (EP46–48, cor #E8C547, calendário de prazos com dias vencidos riscados; aguarda ok do Jose). EP46 à direita: "POTE ABERTO / PERDE PRO TOMATE" (cons-abrir + cons-vegetais), Pote de Tomates aberto do jogo na mão (`s_drink`), ícones do pote aberto e do tomate, chip "4 DIAS × 12".
