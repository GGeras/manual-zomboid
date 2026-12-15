---
ep: 53
tema: Plantar a própria batata
responsavel: bruno
status: rascunho
nicho: Horta e plantio
build: B42.22
fatos: [sem-proprio, sem-inteiro, cons-vegetais, agr-mes-batata]
---

# EP53 — Plantar a própria batata · ROTEIRO v3 (rascunho, 15/12/2026, após 3 críticas)

Formato: `canal/processo/17-roteiro-profissional.md`. Molde de modais: EP47 (kit `H.modal`). Abertura "Noite na mata" (`aberturaFogueira`, `OFF: 2.0`).

**Ideia-guia:** a batata crua é estoque de muda de longo prazo: só deixa de servir quando apodrece, e isso leva 280 dias.
**Gancho:** perda. "Comeu todas as batatas? Comeu a sua horta." (`sem-proprio`)
**Virada (capa):** "280 DIAS": é o tempo da batata crua até apodrecer (`cons-vegetais`), e só a podre não planta (`sem-inteiro`).
**Regra prática:** separar umas batatas cruas na despensa e esperar a época (fevereiro a abril, `agr-mes-batata`).

## Por que este ângulo
- **Valor:** junta dois fatos que ninguém liga (só a podre não planta + batata crua leva 280 dias para apodrecer) numa decisão: guardar crua em vez de cozinhar tudo.
- **Diferença:** EP34 = de onde vem a semente (cartões INTEIRA/CRUA/PODRE); EP28 = lista de meses; EP48 = 1 semente por quadrado e o ponto da semente. Aqui não entra "1 por quadrado" (`sem-uma`, já é do EP48), nem plantio com a mão, nem cartões: o eixo é **tempo de estoque**.
- **Custo:** mesmo lugar e luz do EP48 (`horta`, montar no mesmo dia); só objetos do jogo parados (`potato_ground`, `potato_groundrotten`, caixa do cenário); personagem de pé, sem item na mão nem gesto de plantar; 7 takes, 3 modais.

**Lugar:** `horta` (nicho "Horta e plantio", `cenario_para.py`), dia, luz e clima fixos, travado.
**Elenco:** personagem fixo (sem mochila); canteiro arado vazio da `horta`; `objeto.potato_ground` ×3 numa caixa junto ao canteiro; `objeto.potato_groundrotten` ×1 no chão. Nada de Batata na mão nem gesto de plantar (não aprovados).

## Folha de takes

| # | fala | take (o que faz e por quê) | objeto 3D de exemplo | modal (peça · entra · sai) | som | fato |
|---|---|---|---|---|---|---|
| 0 | (abertura) | Noite na mata, 2 s, fecha na capa do manual | cenário da abertura | — | fogueira | — |
| 1 | Comeu todas as batatas? Comeu a sua horta. | Horta de dia; close na caixa com 3 batatas, a câmera abre para o canteiro vazio ao lado (alimento → terra vazia: a perda) | caixa com `potato_ground` ×3, canteiro vazio | nenhuma (a imagem fala) | ambiente da horta (vento/pássaro do jogo) | sem-proprio |
| 2 | A batata planta, e só deixa de servir quando apodrece. | Corte: plano baixo, batata boa e podre lado a lado no chão; seta **no mundo** sobre a podre em "apodrece" | `potato_ground`, `potato_groundrotten` | — (seta no mundo, não modal) | ambiente da horta | sem-proprio, sem-inteiro |
| 3 | Crua, isso leva 280 dias: quase um ano. | Mesmo plano, parado na batata boa (a podre sai de quadro com leve pan) | `potato_ground` | `Q.num` "280 DIAS" entra em "280" (`Q.fr(3,.3)`); sai com `Q.esconde` em `Q.fr(4,0)` | clique de UI | cons-vegetais |
| 4 | A época de plantar é de fevereiro a abril. | Corte: ele de pé olhando o canteiro vazio | canteiro vazio | `Q.dias` 12 meses, fev–abr acendem em "fevereiro a abril" (`Q.fr(4,.4)`); sai com `Q.esconde` em `Q.fr(5,0)` | clique de UI | agr-mes-batata |
| 5 | Então não cozinha tudo: separa umas cruas e espera. | Mesmo plano; corte para a caixa com as 3 batatas (o estoque) | caixa com `potato_ground` ×3 | `Q.selo` "GUARDA CRUA · PLANTA EM FEV" em "separa" (`Q.fr(5,.3)`); conclusão, fica até o corte | ambiente da horta | conselho (cons-vegetais + agr-mes-batata) |
| 6 | Até quando sua batata dura aí? Comenta. | Reusa o plano da 5, parado (sem take novo) | caixa | chamada | ambiente da horta | — |

## Saída das modais (regra 15/12)
- Uma informação por peça: seta no mundo (2), `Q.num` (3), `Q.dias` (4), `Q.selo` (5). Nenhuma repete outra.
- `Q.num` e `Q.dias` são escalas diferentes: o `Q.num` sai no início da frase 4 antes de o `Q.dias` entrar.
- Toda saída por `Q.esconde(ids, at)` com `at` = início da frase seguinte; nunca `M.hide` seco. O `Q.selo` da 5 fica até o corte (exceção da conclusão).

## Cuidados com os fatos
- `sem-proprio`: só falar da batata; não listar os outros seis.
- `sem-inteiro`: a condição dita é "não podre"; não repetir "crua/inteira/cozida" do EP34 como cartões.
- `cons-vegetais`: 280 dias é DaysTotallyRotten (crua). Não dizer que dura "até fevereiro" nem fazer conta de mês: depende de quando pegou.
- "Quase um ano" = 280 de 365 dias (conta, não fato novo).
- Nomes na tela: só "Batata" (`nomes-ptbr.md`).

## Precisa do ok do Jose
- **Ângulo** "estoque: só a podre não planta + 280 dias": une `sem-inteiro` e `cons-vegetais`; a leitura é que batata envelhecida (entre 28 e 280 dias) ainda planta, porque `predicateGoodSeed` (fonte de `sem-inteiro`) só barra podre, cozida, queimada e não inteira. Conferir no `ISFarmingMenu.lua` antes da prévia; se não confirmar, o ângulo cai.
- **Sobreposição com o EP48** (fala 4 do EP48 cita batata replantada com a comida): o EP48 já prevê a troca da fala; decidir.
- **Lugar** `horta` para o nicho "Horta e plantio" (pedido original dizia "agricultura"): confirmar.
- Conferir `catalogo_aviso.py --ficha 53` (`potato_ground`, `potato_groundrotten`, caixa, seta no mundo) e o som de ambiente da horta.
- Voz real e tempos (`check_vo.py`); prévia para o Jose.
