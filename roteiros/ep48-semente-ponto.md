---
ep: 48
tema: Sementes: o pacote de repolho rende cinco quadrados
responsavel: bruno
status: rascunho
nicho: horta e plantio
build: B42.22
fatos: [sem-pacote, sem-uma, sem-direto, sem-nao-estraga, sem-estagio]
luz: solAlto, exterior, fonte dominante o sol (horta de dia, nenhuma fonte acesa); luzMapa fixo + luzSandbox (sol e sombra no chão); assunto = o canteiro de repolho
acao: sem ação-assinatura de catálogo (não há clipe de plantar, abrir pacote nem apontar; o agachar aprovado lê como furtividade); giros pelo lado curto para o canteiro e para o 5º quadrado + joinha do jogo na chamada
destaque: nível A no take 4 — fila 5 sementes (contando 0→5) + pacote VAZIO → pacote cheio ✓, tudo em verde (Q.V), pacote cheio maior e com brilho
variacoes: pacotes de sementes de repolho*, cenoura* e batata* (ícones do jogo Item_Seeds_Lettuce/Carrot/Potato) em fila no take 2, cada um contando até 5 (sem-pacote vale para todo pacote); sem nome escrito até entrarem em nomes-ptbr.md; sem 3D (malhas *SeedBag_Ground não estão no projeto)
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

| # | fala | ação (catálogo) / transição | luz destaca | objeto 3D | modal: tipo, nível (entra → sai) | som | fato |
|---|---|---|---|---|---|---|---|
| 0 | (abertura, 2 s) | — | fogueira da abertura | — | — | ambiente da abertura | — |
| 1 | Um pacote de semente de repolho rende só cinco quadrados. | sem ação: apresenta o canteiro (o assunto), parado de frente ao lado dele / — | o canteiro ao sol, à esquerda dele | canteiro (5 quadrados) | `fila` B: pacote * → 5 sementes *, uma a uma em "cinco" → sai `Q.fr(1,0)` | clique de UI | sem-pacote, sem-uma |
| 2 | Abriu, são cinco sementes. Cada quadrado gasta uma. | sem ação: não há clipe de plantar/apontar; fica olhando o canteiro / **giro** CAMV → centro do canteiro, lado curto, ~7 quadros a cada 45°, antes de "Cada quadrado" | a fileira de quadrados | canteiro | `fila` B de variações: pacotes repolho*, cenoura*, batata*, cada um contando 0→5 em "cinco sementes" → sai em "Cada quadrado"; `linha` B "1 PACOTE = 5 QUADRADOS" (conta 1→5) em "gasta" → sai `Q.fr(2,0)` | abrir pacote | sem-pacote, sem-uma |
| 3 | E repolho não se planta com a comida: só com a semente dele. | sem ação: fala de regra, a modal carrega / **giro** centro do canteiro → câmera, lado curto | o canteiro | — | `fila` B certo × errado: `Item_Cabbage` "REPOLHO" ✕ (vermelho) em "comida" → semente * ✓ (verde) em "semente" → sai `Q.fr(3,0)` | — | sem-direto |
| 4 | Sobrou semente? Junta cinco com o pacote vazio: vira pacote de novo. | sem ação: a virada é a modal A; parado de frente, câmera aproxima de leve (contínuo) / — | o personagem e o canteiro | — | `fila` **A**: 5 sementes (conta 0→5) + pacote "VAZIO" → pacote cheio ✓ maior, com brilho verde → sai `Q.fr(4,0)` | guardar na bolsa | sem-pacote |
| 5 | E guarda sem medo: semente de repolho não estraga. | sem ação: conclusão na modal / — | o personagem | — | `linha` B "NÃO ESTRAGA" verde em "não estraga" → sai `Q.fr(5,0)` | — | sem-nao-estraga |
| 6 | Pra encher o pacote de novo, deixa um quadrado passar do ponto. | **giro** câmera → 5º quadrado, lado curto (ação de contexto: olhar o quadrado de que fala) | o 5º quadrado (florescendo) | quadrado no estágio de semente * | sem modal: a coisa existe no cenário → `setaObjeto` **no mundo** (placa no mundo × modal) | passos na terra | sem-estagio |
| 7 | Manda pra quem planta o pacote inteiro de uma vez. | joinha do jogo (`s_thumbsup`, ação de contexto da chamada) / **giro** 5º quadrado → câmera, lado curto, e **mistura** para o joinha (6 quadros) | o personagem | canteiro | sem modal: chamada falada, sem item nem número; a seta sai em `Q.fr(7,0)` | — | — |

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
- **Revisão pelas regras de take (15/12, qualidade-de-take §6):** luz dinâmica ligada (solAlto fixo); variações em fila no take 2; modal A no take 4; transições por giro conferidas quadro a quadro. Abertos: dia sem fonte local, a cerca branca da frente fica tão clara quanto o canteiro; variações só em ícone (sem 3D nem nome); `inspect.mjs 48` não rodou (Chromium do Playwright ausente).
- **Lugar (15/12):** o nicho "horta e plantio" não tem cenário adaptado na Central; por ordem do dono, seguiu sem esperar aprovação com a `horta()` já existente (EP28/EP34, `cenarios.js`), sem cenário novo. Falta o Jose marcar o nicho na Central › Mapas.
- Rascunho de vídeo montado (15/12): `projeto/ep48.cfg.js`, `ep48.ep.json`, `ep48.html`, `ep48.js`; voz provisória Piper (`audio/n48.mp3`). `catalogo_aviso.py --ficha 48`: 0 itens no catálogo (só sprites da horta e ícones do jogo).
- Personagem no corredor central da horta (i 0), ao lado do canteiro, não na frente: na frente a cerca branca cobria os pés.
- Take 2: não há clipe de apontar no jogo; ele vira uma vez para o canteiro e fica (girar o corpo quadrado a quadrado parecia bug, qualidade-de-take §3). Take 6: vira para o 5º quadrado + seta no mundo.
- Ícones: pacote = `Item_Seeds_Lettuce` (é o Icon de CabbageBagSeed2 no jogo), semente = `Item_Seeds_Generic` (CabbageSeed); cartões sem nome do item; cartão do pacote vazio com o rótulo "VAZIO".
- Conferência 17 §6 e CHANGELOG: depois da prévia. `node pipeline/inspect.mjs 48` não rodou (Playwright sem o Chromium instalado neste PC).
