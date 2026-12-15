---
ep: 48
tema: Sementes: o pacote de repolho que nunca acaba
responsavel: bruno
status: rascunho
nicho: horta e plantio
build: B42.22
fatos: [sem-pacote, sem-uma, sem-ficha, rep-agua, agr-mes-repolho-cenoura, rep-meses, sem-direto, rep-colheita, sem-estagio, sem-paga, sem-apodrece, sem-nao-estraga, agr-inverno]
luz: solAlto, exterior, fonte dominante o sol (horta de dia, nenhuma fonte acesa); luzMapa fixo + luzSandbox (sol e sombra no chão); assunto = o canteiro de repolho
acao: sem ação-assinatura de catálogo (não há clipe de plantar, abrir pacote nem apontar; o agachar aprovado lê como furtividade); giros pelo lado curto para o canteiro e para o 5º quadrado + joinha do jogo na chamada
destaque: nível A no take 4 — fila 5 sementes (contando 0→5) + pacote VAZIO → pacote cheio ✓, tudo em verde (Q.V), pacote cheio maior e com brilho
variacoes: pacotes de sementes de repolho*, cenoura* e batata* (ícones do jogo Item_Seeds_Lettuce/Carrot/Potato) em fila no take 2, cada um contando até 5 (sem-pacote vale para todo pacote); sem nome escrito até entrarem em nomes-ptbr.md; sem 3D (malhas *SeedBag_Ground não estão no projeto)
---

# EP48 — Sementes: o pacote que nunca acaba · ROTEIRO v4 (rascunho, 15/12/2026)

v3 (26 s, 5 fatos) em `versoes/ep48-semente-ponto.v3.md`. **v4 (Bruno, 15/12): mais informação** — época, água, colheita, custo-benefício e o ciclo da semente, todos do código B42.22 (`info-validada/sementes.md`: `sem-ficha`, `rep-agua`, `rep-meses`, `rep-colheita`, `sem-paga` novos). ~152 palavras, ~55 s com a abertura.

**Ideia-guia:** um pacote rende cinco quadrados; quem deixa florescer e guarda o pacote vazio nunca fica sem.
**Gancho:** "Um pacote de semente de repolho rende cinco quadrados. Bem usado, ele nunca acaba."
**Custo-benefício (take 5 e 7):** 1 pacote = 5 pés × 2–4 (até 9 saudável) = até 45 repolhos; colhendo florescendo, ≥1 semente por pé → 5 pés pagam o pacote.
**Capa:** **1 PACOTE / NUNCA ACABA**, selo "DEIXA FLORESCER".
**Lugar, abertura, elenco, luz:** iguais à v3 (`horta`, "Noite na mata", `PZ.SOBREVIVENTE` sem mochila, dia fixo).

## Folha de takes (um plano só, `camOn(.47)`; modais `H.modal`, saída por `Q.esconde` antes da frase seguinte)

| # | fala | ação / transição | modal (nível) | fato |
|---|---|---|---|---|
| 1 | Um pacote de semente de repolho rende cinco quadrados. Bem usado, ele nunca acaba. | sem ação: apresenta o canteiro | `fila` B pacote → 5 sementes | sem-pacote, sem-uma |
| 2 | Antes de abrir, lê o pacote: ele libera água, tempo e época no menu de plantar. | sem ação (não há clipe de ler pacote) | `fila` pacote "LER" ✓ + `linha` "ÁGUA · TEMPO · ÉPOCA" | sem-ficha |
| 3 | Repolho pede água oitenta e se planta de fevereiro a julho; março e maio podem render mais. | sem ação; câmera aproxima (contínuo) | `linha` "ÁGUA 80" (conta) → "PLANTIO: FEV → JUL" + "MAR · MAI = CHANCE DE MAIS" | rep-agua, agr-mes-repolho-cenoura, rep-meses |
| 4 | Abriu: cinco sementes e o pacote vazio. Cada quadrado gasta uma. | **giro** para o canteiro em "Cada quadrado" | variações repolho/cenoura/batata contando 0→5; `linha` "1 PACOTE = 5 QUADRADOS" | sem-pacote, sem-uma |
| 5 | E repolho não se planta com a comida: só com a semente dele. | **giro** de volta à câmera | certo × errado: repolho ✕ → semente ✓ | sem-direto |
| 6 | Cada pé dá de dois a quatro repolhos. Com saúde alta, até nove: um pacote vira dezenas. | sem ação: a modal conta | `fila` "SAÚDE 50" 2–4 → "SAÚDE ALTA" 4→9; `linha` "1 PACOTE = ATÉ 45 REPOLHOS" | rep-colheita |
| 7 | Agora o segredo: deixa o pé florescer antes de colher. | **giro** para o 5º quadrado (florescendo) + `setaObjeto` no mundo | sem modal | sem-estagio |
| 8 | Vem o repolho e no mínimo uma semente por pé. Cinco pés pagam o pacote. | olhando o 5º quadrado, seta fica | repolho + semente "POR PÉ ≥ 1"; `linha` "5 PÉS = 1 PACOTE ✓" | sem-paga |
| 9 | Só não demora: passou do florescer, apodrece. | idem | `linha` vermelha "PASSOU DO PONTO = APODRECE" | sem-apodrece |
| 10 | Cinco sementes e o pacote vazio viram pacote de novo. E semente não estraga. | **giro** de volta; câmera aproxima | **A**: 5 sementes + pacote VAZIO → pacote cheio ✓ com brilho; `linha` "NÃO ESTRAGA" | sem-pacote, sem-nao-estraga |
| 11 | E o repolho ainda aguenta o inverno ao ar livre. | sem ação | repolho "INVERNO" ✓ | agr-inverno |
| 12 | Manda pra quem joga o pacote vazio fora. | joinha do jogo (`s_thumbsup`, mistura 6 quadros) | sem modal | — |

## Cuidados com os fatos
- "até nove" = saúde alta + colheita extra do melhor mês (`rep-colheita`); "dezenas"/"até 45" = 5 × 9. Pulgão e lesma tiram (não falado).
- Época e "março e maio" valem com "Estações de Crescimento das Plantas" ligada (padrão, `rep-meses`).
- Sem tempo de crescer em dias (depende do sandbox). Sem "metade" falada: só "no mínimo uma" (`sem-paga`).
- Nomes do jogo agora em `nomes-ptbr.md`: Pacote de Sementes - Repolho, Pacote Vazio de Sementes - Repolho, Sementes de Repolho.

## Precisa do ok do Jose
- Roteiro v4 (mais longo, ~55 s) e capa **1 PACOTE / NUNCA ACABA**.

## Pendências
- **Revisão pelas regras de take (15/12, qualidade-de-take §6):** luz dinâmica ligada (solAlto fixo); variações em fila no take 2; modal A no take 4; transições por giro conferidas quadro a quadro. Abertos: dia sem fonte local, a cerca branca da frente fica tão clara quanto o canteiro; variações só em ícone (sem 3D nem nome); `inspect.mjs 48` não rodou (Chromium do Playwright ausente).
- **Lugar (15/12):** o nicho "horta e plantio" não tem cenário adaptado na Central; por ordem do dono, seguiu sem esperar aprovação com a `horta()` já existente (EP28/EP34, `cenarios.js`), sem cenário novo. Falta o Jose marcar o nicho na Central › Mapas.
- Rascunho de vídeo montado (15/12): `projeto/ep48.cfg.js`, `ep48.ep.json`, `ep48.html`, `ep48.js`; voz provisória Piper (`audio/n48.mp3`). `catalogo_aviso.py --ficha 48`: 0 itens no catálogo (só sprites da horta e ícones do jogo).
- Personagem no corredor central da horta (i 0), ao lado do canteiro, não na frente: na frente a cerca branca cobria os pés.
- Take 2: não há clipe de apontar no jogo; ele vira uma vez para o canteiro e fica (girar o corpo quadrado a quadrado parecia bug, qualidade-de-take §3). Take 6: vira para o 5º quadrado + seta no mundo.
- Ícones: pacote = `Item_Seeds_Lettuce` (é o Icon de CabbageBagSeed2 no jogo), semente = `Item_Seeds_Generic` (CabbageSeed); cartões sem nome do item; cartão do pacote vazio com o rótulo "VAZIO".
- Conferência 17 §6 e CHANGELOG: depois da prévia. `node pipeline/inspect.mjs 48` não rodou (Playwright sem o Chromium instalado neste PC).
