---
ep: 48
tema: Conservas: pote aberto
responsavel: bruno
status: rascunho
nicho: conservas
build: B42.22
fatos: [cons-cozido, cons-abrir, cons-geladeira]
---

# EP 48 — Pote Aberto · ROTEIRO v1 (rascunho, 15/12/2026)

Pauta: `canal/pauta-semana-2026-12-15.md`. Formato: `canal/processo/17-roteiro-profissional.md`.

**Ideia-guia:** o pote cozido dura anos fechado; o relógio dispara no instante em que você abre. Abrir é a decisão, não comer.
**Gancho:** perda concreta (`cons-cozido` + `cons-abrir`): "cozido" dito na frase, porque 730 dias só vale para o pote cozido.
**Virada (texto da capa):** "ABRIU, CORRE: 2 DIAS".
**Ângulo novo:** o EP35 ensinou a fazer o pote (receita, aprender, quantidade, fogo) e fechou com "só abra na hora de comer". Este parte do pote pronto e mostra **a troca de relógio ao abrir** (730 → 2), o que volta para a mão (tampa, depois o pote) e a saída da geladeira para o aberto (`cons-geladeira`, não usada no EP35 nesse sentido). Nenhuma fala repete o EP35.
**ALERTA (revisão 15/12): repete o EP46** (`ep46-pote-aberto.md`, status final, mesmo tema e mesmo título). O EP46 já falou 730 → 2 dias (falas 0, 3), "fechado não dá para comer" (2), podre no quarto dia (3), geladeira 2 → 10 dias e sem energia volta ao normal (6, 7), "abra um por vez, só na hora de comer" (10), tampa e pote voltam (11) e quase a mesma chamada (14). Todas as falas 0–9 deste rascunho repetem o EP46. Precisa de ângulo novo ou trocar o tema antes de seguir.
**Lugar:** PENDENTE — perguntar ao Jose (`cenario_para.py "conservas"`: sem cenário adaptado). Não criar cenário nem usar outro por conta própria. Precisa de: bancada de cozinha + geladeira com energia.
**Elenco do catálogo (aprovado, conferido 15/12):** `objeto.jarfoodtomatoes_ground`, `jarfoodcabbage_ground`, `jarfoodcarrots_ground` (fechados); `objeto.jarfoodred_open` (aberto, tomate); `objeto.lidjar` (Tampa de Pote); `objeto.jarcrafted_ground` (Pote vazio); geladeira `movel.appliances_refrigeration_01_0`. Personagem `PZ.SOBREVIVENTE` (sem mochila).
Abertura: "Noite na mata" (`await prepararAbertura(); window.EP.abertura = aberturaFogueira;`, `OFF: 2.0`).

## Folha de takes

| # | fala | take | objetos 3D | modal | som | fato |
|---|---|---|---|---|---|---|
| A | — | Abertura "Noite na mata" (2 s), fecha na capa do manual | — | — | ambiente noturno | — |
| 0 | Pote cozido: setecentos e trinta dias fresco. Abriu, você tem dois. | Ele parado na bancada, pote de tomate fechado na frente; corte: o mesmo pote aberto, tampa ao lado | jarfoodtomatoes_ground → jarfoodred_open, lidjar | `Q.fila`: cartão Pote de Tomates "730 DIAS" (Q.V, conta `de 0 ate 730` em `Q.fr(0,.2)`) `→` cartão "(Aberto)" "2 DIAS" (Q.R, `Q.fr(0,.75)`) | abrir pote (jogo), no corte | cons-cozido, cons-abrir |
| 1 | Fechado, nem dá pra comer. | Ele com o pote fechado na mão (preso ao osso) | jarfoodtomatoes_ground | `Q.selo` "FECHADO" + `Q.NAO` em `Q.fr(1,.5)` | — | cons-abrir |
| 2 | Mas é só abrir que o prazo cai pra dois dias. | Corte: pote aberto apoiado na bancada | jarfoodred_open | `Q.dias`: barra "FECHADO" longa (Q.V) × barra "ABERTO" curta (Q.A), mesmo total, em `Q.fr(2,.6)` | — | cons-cozido, cons-abrir |
| 3 | No quarto dia, apodreceu. | Mesma bancada, câmera parada | jarfoodred_open | `Q.dias` ganha segmento vermelho "PODRE EM 4" em `Q.fr(3,.3)` | — | cons-abrir |
| 4 | Abrir devolve a Tampa de Pote. | Tampa apoiada ao lado do pote; `setaObjeto` na tampa | lidjar | `Q.card` Tampa de Pote (Q.V) em `Q.fr(4,.6)` | tampa na bancada | cons-abrir |
| 5 | E quando esvazia, volta o Pote. | Corte: pote vazio no lugar do aberto | jarcrafted_ground, lidjar | `Q.fila`: Pote de Tomates (Aberto) `→` Pote + Tampa de Pote, `Q.fr(5,.3/.7)` | comer (jogo) | cons-abrir |
| 6 | Sobrou? Geladeira ligada: fresco por dez dias. | Ele de frente para a geladeira (ao alcance), pote aberto dentro | geladeira, jarfoodred_open | `Q.fila`: ícone geladeira "2 DIAS" `→` "10 DIAS" (Q.V, conta em `Q.fr(6,.8)`) | porta da geladeira (jogo) | cons-geladeira |
| 7 | Sem energia, volta pros dois dias. | Mesma geladeira, câmera parada (luz fixa) | geladeira | `Q.card` "SEM ENERGIA" (Q.R) + `Q.linha` "2 DIAS" em `Q.fr(7,.5)` | — | cons-geladeira |
| 8 | Então abra um pote por vez, só na hora de comer. | Plano: fila de potes fechados na bancada, um aberto na frente | jarfoodtomatoes/cabbage/carrots_ground, jarfoodred_open | `Q.tituloAlto` "ABRIU, CORRE: 2 DIAS" (virada = capa) em `Q.fr(8,.2)` | — | cons-abrir |
| 9 | Quantos potes você já perdeu? Manda pra quem abre tudo de uma vez. | Ele de frente, potes atrás | fila de potes | chamada | — | — |

## Cuidados com os fatos
- 730 dias só para pote **cozido** (`cons-cozido`); a fala 0 diz "cozido". Não citar 1560.
- 2/4 dias é para pote de **vegetais** aberto; ovas são 3/5 (não citar). Mostrar pote de tomate (vegetal).
- Fala 1: "Fechado não dá para comer" (`cons-abrir`, CantEat).
- Fala 6: 10 dias = pote aberto de vegetais na geladeira com energia (`cons-geladeira`); não citar o 20.
- Fala 7: sem energia envelhece no ritmo normal → volta ao prazo de 2 dias.
- 1 número novo por frase; todo número falado aparece na tela na mesma palavra.
- Nome de tela: "Pote de Tomates", "(Aberto)", "Tampa de Pote", "Pote" (`nomes-ptbr.md`). "Abrir Pote de Conserva" se mostrar a receita.

## Pendências
- **Repete o EP46 inteiro:** decidir com o Jose novo ângulo/tema (não seguir para cfg).
- Lugar: o EP46 usou o nicho "Interior da casa" para o mesmo tema; ver com o Jose se vale para conservas.
- **Lugar:** sem cenário do nicho "conservas" → perguntar ao Jose antes de montar.
- Som "abrir pote" e "porta da geladeira": conferir nomes em `media/sound` antes do cfg.
- Ícone da geladeira no modal: confirmar sprite/ícone do jogo.
- Personagem segurando pote: conferir se o pote tem malha de mão (preso ao osso).
- Voz real (ElevenLabs) e `check_vo.py` para os tempos; prévia para o Jose.
