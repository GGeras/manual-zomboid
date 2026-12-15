---
ep: 51
tema: Curativo Sujo
responsavel: bruno
status: rascunho
nicho: medicina
build: B42.22
fatos: [med-curativo-sujo-pior, med-vida-curativo, med-infeccao-sorteio]
---

# EP51 — Curativo Sujo · ROTEIRO v3 (rascunho, 15/12/2026)

Formato: `canal/processo/17-roteiro-profissional.md`. Abertura "Noite na mata" (`await prepararAbertura(); window.EP.abertura = aberturaFogueira;`, `OFF: 2.0`). Modais só pelo kit `H.modal` (molde EP47). Saída de modal pela regra nova (`canal/qualidade-de-take.md` §4): sai em 6 quadros com `Q.esconde(ids, at)` no início da frase seguinte; no máximo 2 na tela.

**TRAVADO: aguarda o Jose (lugar, regra 12).** Nada é montado antes do ok.

**Ideia-guia:** num arranhão, curativo sujo infecciona mais que ferida aberta.
**Gancho (perda concreta):** "Curativo sujo infecciona o arranhão mais que ferida aberta." (`med-curativo-sujo-pior`)
**Virada (texto da capa):** "SUJO É PIOR QUE NADA".
**Regra prática:** arranhão com curativo sujo: tira na hora; pano sujo nunca vira curativo.

## Por que este ângulo
- **Valor:** o jogador acha que qualquer curativo ajuda. O jar diz que, no arranhão, o sujo é pior que nada (risco 4× contra 2× sem curativo) e que pano sujo já entra como curativo sujo. Muda a decisão: arrancar é melhor que deixar.
- **Diferença:** o EP15 já disse "todo curativo suja com o tempo… troca, ou lava" (por isso saíram as falas de "vence" e de "troca"). Aqui só o que o EP15 não disse: sujo pior que nenhum, e pano sujo nasce sujo.
- **Custo:** 1 cenário, 5 takes de fala, modais do kit (`Q.fila`, `Q.selo`, `Q.card`) e 1 réplica de tela já existente (`aba-saude-ferido.png`).
- **Sem números absolutos na fala:** "1 em 20.000" é por atualização (`med-infeccao-sorteio`) e soa desprezível; a fala usa só a comparação relativa do fato (1×, 2×, 4×).
- **Sem nome de item fora de `nomes-ptbr.md`:** fala e cartões dizem "curativo" e "Pano" (validado); "Bandagem"/"Bandagem Suja" fora até entrarem no `nomes-ptbr.md`.

**Lugar:** PENDENTE — `cenario_para.py "medicina"` = sem cenário adaptado. Candidato: `quarto` (plano EP48–55), sentado na cama. Não criar nem adaptar cenário sem o ok.
**Elenco do catálogo:** `catalogo_aviso.py --ficha 51` = 0 itens (15/12). Itens marcados * = não aprovados no catálogo; só entram com o ok do Jose. Preferência (regra 14): extrair a malha da bandagem e do pano do jogo antes da prévia.

## Folha de takes

| # | fala | o que ele faz e por quê | objeto 3D | modal (peça · entra · sai) | som | fato |
|---|---|---|---|---|---|---|
| 0 | (abertura, 2 s) | Noite na mata, fecha na capa do manual | `aberturaFogueira` | — | ambiente da abertura | — |
| 1 | Curativo sujo infecciona o arranhão mais que ferida aberta. | Sentado, olha o antebraço: a câmera fecha no braço antes de "sujo" | cama*, bandagem suja* no braço (sem malha/overlay: o take abre no card, braço fora de quadro) | `Q.card` curativo sujo (`Item_*`, rótulo "SUJO"), borda `Q.R`, entra `Q.fr(1,.4)` em "sujo"; sai `Q.esconde` no início da 2 | UI do jogo na entrada* | med-curativo-sujo-pior |
| 2 | Sem curativo, o risco dobra. Com curativo sujo, dobra de novo. | Mostra o braço descoberto (gesto aberto da ferida) e depois aponta o braço enfaixado | pano* na cabeceira | `Q.fila` "ARRANHÃO · RISCO": cartão LIMPO 1× (`Q.V`, entra sem fala no início), SEM 2× (`Q.A`) em "dobra", SUJO 4× (`Q.R`) em "de novo". Sai no início da 3 | UI do jogo por cartão* | med-curativo-sujo-pior, med-infeccao-sorteio |
| 3 | Sujo é pior que nada. | Baixa o braço e olha a câmera: a pausa é a virada | personagem | `Q.selo` "ARRANHÃO: SUJO É PIOR QUE NADA" sozinho (fila já saiu); sai no início da 4 | UI do jogo* | med-curativo-sujo-pior |
| 4 | E enfaixar com pano sujo já começa sujo. | Pega o pano da cabeceira e o mostra | pano* | `Q.card` Pano (`Item_*`) com tarja "SUJO" e barra "VIDA" vazia sem número, `Q.R`; sai no início da 5 | som do pano do jogo* | med-vida-curativo |
| 5 | No arranhão, curativo sujo: tira na hora. | Puxa o curativo do braço (clipe a conferir; sem clipe: baixa o braço) | bandagem suja* | réplica de `referencias/telas-do-jogo/aba-saude-ferido.png` (painel de saúde, a conferir se mostra curativo sujo; senão só a linha) + `Q.linha` "SUJO → TIRA", `Q.V`; máx. 2 peças; saem no início da 6 | som de curativo do jogo* | med-curativo-sujo-pior |
| 6 | Você arranca ou deixa? Manda pra quem enfaixa com pano sujo. | De frente | personagem | chamada padrão | — | — |

Voz (prompt ElevenLabs): "Curativo sujo infecciona o arranhão mais que ferida aberta. Sem curativo, o risco dobra. Com curativo sujo, dobra de novo. Sujo é pior que nada. E enfaixar com pano sujo já começa sujo. No arranhão, curativo sujo: tira na hora. Você arranca ou deixa? Manda pra quem enfaixa com pano sujo."

## Cuidados com os fatos
- Tudo só para **arranhão** (`med-curativo-sujo-pior`); no corte sem e sujo empatam. Selo e fila dizem "ARRANHÃO".
- "Dobra / dobra de novo" = 2× e 4× do fato, contra o limpo. Sem números absolutos (são por atualização, `med-infeccao-sorteio`).
- "Pano sujo já começa sujo" = item sujo entra com vida 0 (`med-vida-curativo`) = curativo sujo (`med-infeccao-sorteio`).
- "Tira" vem do jar (sem curativo < sujo). Nada de lavar/trocar (EP15; `med-sujo` é só web e saiu do cabeçalho).
- Sem comparação Bandagem × Pano (depende do nível de Primeiros Socorros).

## Precisa do ok do Jose
- **Lugar:** sem cenário do nicho "medicina". Candidato `quarto` (sentado na cama). Ok ou outro?
- **Malha:** extrair bandagem e pano do jogo (regra 14) ou aceitar ícone `Item_*` só nas modais? Sem curativo no braço, o take 1 abre no card.
- **Nomes:** "Bandagem"/"Bandagem Suja" fora de `nomes-ptbr.md`; conferir em `Translate/PTBR/ItemName` se quiser o nome no cartão.
- **Tela:** `aba-saude-ferido.png` mostra curativo sujo? Se não, take 5 fica só com a linha.
- Clipe de tirar curativo e sons (UI, pano, curativo): conferir no catálogo.
