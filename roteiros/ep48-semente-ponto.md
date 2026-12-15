---
ep: 48
tema: Sementes: o pacote de repolho rende cinco quadrados
responsavel: bruno
status: rascunho
nicho: horta e plantio
build: B42.22
fatos: [sem-pacote, sem-uma, sem-direto, sem-nao-estraga, sem-estagio]
---

# EP48 — Sementes: o pacote rende cinco quadrados · ROTEIRO v3 (rascunho, 15/12/2026)

Pauta: quarta 16/12, 12h (`canal/pauta-semana-2026-12-15.md`). Objetivo: salvar. Formato: `canal/processo/17-roteiro-profissional.md`; molde de modais: EP47 (`H.modal`).

## Por que este ângulo (v3, depois de 3 críticas)
- **Valor:** o pacote saqueado é o estoque de quem começa. Abrir dá 5 sementes e o pacote vazio (`sem-pacote`); cada quadrado gasta 1 (`sem-uma`): **um pacote = cinco quadrados**. Repolho não se replanta com a comida (`sem-direto`). Sobra de semente volta para o pacote (5 + pacote vazio, `sem-pacote`) e não estraga (`sem-nao-estraga`).
- **Diferença:** o EP34 (aprovado) ensinou tomate podre, "Florescendo", "metade" e "apodrece"; o EP53 ensina plantar a própria batata. O pacote e a volta ao pacote não aparecem em nenhum dos dois. "Passar do ponto" (`sem-estagio`) entra **uma vez**, só como saída no fim, sem quantidade.
- **Custo:** um cenário (`horta`), um plano contínuo, um canteiro de 5 quadrados (4 plantados, 1 já no estágio de semente desde o take 1), modais do kit EP47.

**Ideia-guia:** o pacote acaba em cinco quadrados; o que sobra volta para o pacote e não estraga.
**Gancho:** "Um pacote de semente de repolho rende só cinco quadrados." (`sem-pacote` + `sem-uma`; não diz "último repolho": há pacote no saque).
**Virada (capa):** sobrou semente? cinco sementes e o pacote vazio viram pacote de novo. Texto da capa: **1 PACOTE / 5 QUADRADOS**.
**Lugar:** `horta` (nicho "horta e plantio", `cenario_para.py` 15/12). Aprovado = travado; só detalhe fiel ao jogo.
**Abertura:** "Noite na mata" (`await prepararAbertura(); window.EP.abertura = aberturaFogueira;`, `OFF: 2.0`).
**Elenco (conferir no catálogo no dia, regra 16; `catalogo_aviso.py --ficha 48`):** `PZ.SOBREVIVENTE` sem mochila; canteiro de repolho (sprite maduro e no estágio de semente em `cenario.sprites_plantas` *); ícones do pacote de sementes de repolho e da semente de repolho * (sem texto até o nome entrar em `nomes-ptbr.md`); ícone `Item_Cabbage` *.
**Luz e clima:** dia, luz fixa, sem chuva, o vídeo inteiro.

## Folha de takes

Câmera `camOn(personagem, .47)`, altura ~5, **um plano só** (sem corte de cenário). Ele a ≥0,7 do centro do canteiro: fileira de 5 quadrados atrás dele; o 5º (ponta direita) já está no estágio de semente desde o take 1. Modais na faixa y 1285–1545 com `pesAcimaModais()`. `const Q = H.modal`. Saída sempre por `Q.esconde(ids, Q.fr(próxima,0))` (fade de 6 quadros antes da frase seguinte), salvo exceção marcada. Nenhum modal atravessa o fim do vídeo.

| # | fala | o que ele faz / por quê | objeto 3D | modal (entra → sai) | som | fato |
|---|---|---|---|---|---|---|
| 0 | (abertura, 2 s) | "Noite na mata" → capa do manual | — | — | ambiente da abertura | — |
| 1 | Um pacote de semente de repolho rende só cinco quadrados. | Horta de dia; ele de frente, canteiro atrás | canteiro (5 quadrados) | `Q.fila`: ícone pacote * → seta → 5 ícones semente *, entra em "pacote" `Q.fr(1,.3)` → sai `Q.fr(2,0)` | clique de UI | sem-pacote, sem-uma |
| 2 | Abriu, são cinco sementes. Cada quadrado gasta uma. | Ele aponta os quadrados um a um (gesto de apontar; sem semente na mão) | canteiro | `Q.conta` "1 PACOTE = 5 QUADRADOS" em "gasta" `Q.fr(2,.6)` → sai `Q.fr(3,0)` | — | sem-pacote, sem-uma |
| 3 | E repolho não se planta com a comida: só com a semente dele. | Parado; câmera fica | — | `Q.card` ícone `Item_Cabbage` * + `Q.NAO` `cor: Q.R` em "comida" `Q.fr(3,.35)` → sai `Q.fr(4,0)` | — | sem-direto |
| 4 | Sobrou semente? Junta cinco com o pacote vazio: vira pacote de novo. | Virada; ele de frente, câmera aproxima levemente | — | `Q.fila`: 5 ícones semente + pacote vazio → pacote cheio, `Q.SIM` `cor: Q.V`, entra em "junta" `Q.fr(4,.35)` → sai `Q.fr(5,0)` | clique de UI | sem-pacote |
| 5 | E guarda sem medo: semente de repolho não estraga. | Parado | — | `Q.selo` "NÃO ESTRAGA" `cor: Q.V` em "não estraga" `Q.fr(5,.7)` → sai `Q.fr(6,0)` | — | sem-nao-estraga |
| 6 | Pra encher o pacote de novo, deixa um quadrado passar do ponto. | Ele vira e aponta o 5º quadrado (já no estágio de semente); `setaObjeto` **no mundo** sobre ele (o objeto existe: placa no mundo, não modal) | quadrado no estágio de semente * | nenhum | passos na terra | sem-estagio |
| 7 | Manda pra quem planta o pacote inteiro de uma vez. | Mesmo plano; seta no mundo some em `Q.fr(7,0)` | canteiro | nenhum (chamada falada) | — | — |

Ritmo: 1 elemento novo a cada ≤3 s; ≤2 modais ao mesmo tempo; ~26 s com a abertura. Número falado só "cinco" (`sem-pacote`) e "uma" (`sem-uma`).

## Cuidados com os fatos
- Sem "metade" (`sem-quantidade`): o take 6 não liga um quadrado a quantas sementes rende. Sem "apodrece", água/doença, tomate, batata (EP34/EP53).
- Não dizer "último repolho": há pacote no saque (`sem-pacote`).
- "Não estraga" vale para "Sementes de ..." de repolho, cenoura e batata (`sem-nao-estraga`); a fala diz só "semente de repolho".
- Estágio "Florescendo" não é falado nem escrito (não está em `nomes-ptbr.md`).

## Críticas descartadas (v3)
- "Nomear 2 ou 3 das nove plantas": a fala do "+9" saiu inteira; nenhuma lista.
- Conflito de numeração EP48 × plano: o plano já põe EP48 = Sementes; não há conflito.

## Precisa do ok do Jose
- Ângulo v3 (pacote = 5 quadrados; sobra volta ao pacote) no lugar do "última safra" da v2, que repetia o EP34 e contradizia o pacote do saque. O plano (`plano-ep48-55.md` EP48) também repete o EP34 aprovado.
- Texto da capa **1 PACOTE / 5 QUADRADOS**.
- Nomes "Sementes de Repolho" e do pacote de sementes em `nomes-ptbr.md` (ícones sem texto até lá).
- `*` itens do catálogo: sprite do repolho no estágio de semente, ícones do pacote/semente/`Item_Cabbage`.

## Pendências
- **Lugar (15/12):** o nicho "horta e plantio" não tem cenário adaptado na Central; por ordem do dono, seguiu sem esperar aprovação com a `horta()` já existente (EP28/EP34, `cenarios.js`), sem cenário novo. Falta o Jose marcar o nicho na Central › Mapas.
- Rascunho de vídeo montado (15/12): `projeto/ep48.cfg.js`, `ep48.ep.json`, `ep48.html`, `ep48.js`; voz provisória Piper (`audio/n48.mp3`). `catalogo_aviso.py --ficha 48`: 0 itens no catálogo (só sprites da horta e ícones do jogo).
- Personagem no corredor central da horta (i 0), ao lado do canteiro, não na frente: na frente a cerca branca cobria os pés.
- Take 2: não há clipe de apontar no jogo; ele vira e olha cada quadrado. Take 6: idem, vira para o 5º quadrado + seta no mundo.
- Ícones: pacote = `Item_Seeds_Lettuce` (é o Icon de CabbageBagSeed2 no jogo), semente = `Item_Seeds_Generic` (CabbageSeed); cartões sem nome do item; cartão do pacote vazio com o rótulo "VAZIO".
- Conferência 17 §6 e CHANGELOG: depois da prévia. `node pipeline/inspect.mjs 48` não rodou (Playwright sem o Chromium instalado neste PC).
