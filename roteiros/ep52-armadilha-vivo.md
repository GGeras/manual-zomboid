---
ep: 52
tema: Armadilha: bicho vivo
responsavel: bruno
status: rascunho
nicho: armadilhas
build: B42.22
fatos: [arm-vivo, arm-presas, arm-tipos]
---

# EP52 — Armadilha: bicho vivo · ROTEIRO v3 (rascunho, 15/12/2026, críticas aplicadas)

Formato: `canal/processo/17-roteiro-profissional.md`. Plano: `canal/plano-ep48-55.md` §EP52 (número 52 = plano; "53" da pauta é o EP de batata). Objetivo: compartilhar.

**Ideia-guia:** cada armadilha diz se o bicho pode chegar vivo ou sempre morto. Vivo é relógio (fome e sede); então a ronda começa pelas que podem ter bicho vivo.
**Gancho:** abre no estado final (coelho morto já no 1º quadro) + perda concreta (`arm-vivo`): "Seu coelho estava vivo na armadilha. Você demorou."
**Virada (texto da capa):** "GRAVETOS: SÓ PÁSSARO, SEMPRE MORTO" (`arm-presas` + `arm-vivo`).
**Regra prática (conselho do canal, derivado de `arm-vivo`):** ronda começa pelas que podem pegar vivo (Ratoeira, Caixa, Gaiola, Laço); a de Gravetos por último.

## Por que este ângulo
- **Valor:** junta dois fatos do código (`arm-presas` × `arm-vivo`) numa decisão de toda manhã: a ordem da ronda.
- **Diferença:** o EP36 ensinou antes da captura (isca, hora, lugar, nível, barulho) e já usou os cartões CAIXA × LAÇO × GRAVETOS com pergunta; aqui o eixo é **qual armadilha olhar primeiro**, sem esses cartões e sem a pergunta "qual armadilha".
- **Custo:** 1 lugar, armadilha por sprite do jogo, animais 3D do catálogo; 5 modais do kit, sem tela nova.

## Lugar
**PENDENTE — perguntar ao Jose.** `cenario_para.py "armadilhas"` = sem cenário adaptado (CLAUDE.md 12). Candidato (só com o ok dele): `floresta` (nicho "Mata e sobrevivência", plano §EP52). Não criar cenário. Luz: manhã (ronda), fixa no vídeo todo.

## Elenco (conferir com `catalogo_aviso.py --ficha 52` no início e antes do final)
- Armadilha de Caixa e Ratoeira no chão: `armadilhaJogo(C, tipo, i, j)` (sprite do jogo, aberta/fechada; **sem tremor**: não validado) `*` (não está em `--aprovados`).
- Armadilha de Gravetos `*`: sem sprite conferido; extrair pelo pipeline (regra 14) antes do cfg. Sem ela, a virada fica bloqueada.
- `animal.rabbit`, `animacao.rabbit_dead`, `animal.rat`, `animal.raccoon` (aprovados). `objeto.deadsquirrel` `*` (não aprovado; nome não vai para a tela).
- Pássaro, Gaiola, Laço: sem 3D/sprite → não aparecem no mundo; só na fala.

## Folha de takes

| # | fala | o que o personagem faz e por quê | objetos 3D | modal (peça, entra, sai) | som | fato |
|---|---|---|---|---|---|---|
| A | — (2 s) | `aberturaFogueira` ("Noite na mata"), `OFF: 2.0`; corte com o céu clareando (noite → manhã, reforça o "relógio") | — | — | ambiente da abertura | — |
| 0 | Seu coelho estava vivo na armadilha. | 1º quadro: plano fechado no coelho morto (`rabbit_dead`) no chão; personagem agacha ao lado (sem afirmar onde o corpo fica) | coelho morto | — | ambiente manhã (achar no jogo) | arm-vivo |
| 1 | Você demorou. Preso, bicho vivo passa fome e sede, e pode morrer. | Personagem levanta e olha a Caixa fechada parada; luz fixa dentro do take | Caixa | `Q.dias` 1 entrada com 2 barras sem escala e sem animação de tempo "FOME"/"SEDE" `Q.R` em `Q.fr(1,.5)`; sai `Q.esconde` em `Q.fr(2,0)` | — | arm-vivo |
| 2 | Coelho e guaxinim podem cair vivos na Caixa. | Corte: guaxinim vivo dentro da Caixa aberta; personagem aponta | Caixa, `animal.raccoon` | `Q.fila` 2 cartões: Armadilha de Caixa `Q.V` na palavra "Caixa"; fica (frase 3 completa) | guaxinim (som do jogo, achar) | arm-tipos, arm-vivo |
| 3 | Rato e camundongo, na Ratoeira. | Corte: Ratoeira fechada com um rato dentro | Ratoeira, `animal.rat` | 2º cartão Ratoeira `Q.V` na palavra; fila sai `Q.esconde` em `Q.fr(4,0)` | rato (som do jogo, achar) | arm-tipos, arm-vivo |
| 4 | Mas o esquilo já sai morto. | Corte: Caixa aberta, esquilo morto dentro; personagem pega | Caixa, `objeto.deadsquirrel*` | placa **no mundo** (peça do catálogo, não `Q.*`) "MORTO" | pegar item (som do jogo, achar) | arm-vivo |
| 5 | E a Armadilha de Gravetos só pega pássaro: sempre morto. | Personagem diante da Armadilha de Gravetos* no chão | Gravetos* | só `Q.selo` `Q.NAO` "SEMPRE MORTO" sobre a armadilha em `Q.fr(5,.6)` (fica até o corte) | passos na mata | arm-presas, arm-vivo |
| 6 | Então a ronda começa pelas que podem ter bicho vivo: Ratoeira, Caixa, Gaiola, Laço. A de Gravetos, por último. | Personagem anda da Ratoeira para a Caixa e passa pela de Gravetos sem parar | Ratoeira, Caixa, Gravetos* | `Q.esconde` selo em `Q.fr(6,0)`; 1 `Q.linha` "GRAVETOS POR ÚLTIMO" `Q.A` na palavra "último" | passos (som do jogo) | arm-tipos, arm-vivo |
| 7 | Sua ronda começa por onde? Manda pra quem deixa a ronda pra depois. | Personagem abre a Ratoeira, primeira da ronda, em primeiro plano | Ratoeira | `Q.esconde` linha em `Q.fr(7,0)`; chamada | abrir armadilha (som do jogo, achar) | — |

Fala para o ElevenLabs (~27 s): frases 0–7 em sequência.

## Cuidados com os fatos
- `arm-vivo` diz "podem sair vivos" e "podem morrer": nada de "sempre vivo" nem de prazo; barras sem escala e sem animação de tempo.
- Não mostrar tremor, som de armadilha batendo nem cadáver dentro da armadilha: não validados.
- Nomes em tela só de `nomes-ptbr.md` (nomes completos das armadilhas); Coelho/Guaxinim/Rato/Camundongo/Pássaro/Esquilo Morto só na fala. "Gravetos" sempre como "Armadilha de Gravetos"/"a de Gravetos".
- A regra da ronda é conselho do canal: a justificativa "ninguém sabe..." não vai para fala nem legenda.
- Sem repetir EP36: sem isca, horário, lugar, nível, barulho, cartões CAIXA × LAÇO × GRAVETOS.

## Modais (regra de saída, `canal/qualidade-de-take.md` §4)
Uma ideia por modal, máx. 1 novo a cada 3 s; sai antes da próxima ideia, fade 6 quadros por `Q.esconde(ids, Q.fr(próxima,0))`. Exceções: fila 2→3 (frase 3 completa); selo da virada (5) fica até o corte. Placa no mundo só na 4.

## Precisa do ok do Jose
- **Lugar** (sem cenário no nicho "armadilhas"; candidato `floresta`). Travado até a resposta: não seguir para cfg.
- Itens `*`: `armadilhaJogo` (sprite `constructedobjects_01_4/5`), `objeto.deadsquirrel`, Armadilha de Gravetos (extrair sprite pelo pipeline, regra 14). Sem a de Gravetos, a virada precisa ser reescrita.

## Pendências
- Sons do jogo de cada take (ambiente manhã, guaxinim, rato, pegar item, passos, abrir armadilha).
- Antes do cfg: `catalogo_aviso.py --ficha 52`, `node pipeline/inspect.mjs 52`, `validar.py` 0 erros, CHANGELOG.
