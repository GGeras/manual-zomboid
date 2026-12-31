# Plano dos próximos 8 vídeos: EP48 a EP55 (14/12/2026, Bruno)

Fecha a pauta de 15 a 21/12 (`canal/pauta-semana-2026-12-15.md`). EP46 e EP47 já estão em rascunho v2.
Formato: `canal/processo/17-roteiro-profissional.md`. Todo fato citado abaixo existe em `info-validada/` (id entre parênteses).
Catálogo conferido em 14/12 com `catalogo_aviso.py --aprovados`; conferir de novo no dia de montar cada um (regra 16).

## 1. Molde que sai do EP46/EP47 (vale para os 8)
- **Quadro único:** personagem inteiro no meio da tela, cabeça abaixo do título (y ≥ 520) e pés acima de y 1280. Câmera `camOn(..., .45 a .49)`, altura 4,4 a 6,5, nos planos médios; desde o EP49 a câmera muda a cada fala (`17-…` seção 2a).
- **Faixa das modais:** y 1285 a 1545, centralizadas, largura até 700 px. Nada na área dos botões nem da descrição do app. Montar com o kit `H.modal` (`projeto/ep-core.js`) e `pesAcimaModais()` (`projeto/animacoes.js`), o padrão do EP46.
- **Ritmo:** um elemento novo na tela a cada 3 s no máximo (título no corte, 1 ou 2 modais por frase).
- **Mão:** o item da ação é a malha do jogo presa ao osso da mão. Nada solto no chão.
- **Móvel:** personagem a pelo menos 0,7 do centro do ladrilho do móvel (fora da caixa), ainda ao alcance da mão.
- **Som:** pelo menos um som do jogo por ação visível.
- **Conferência antes do `.bat`:** `node pipeline/inspect.mjs NN` até sobrarem só os avisos do cenário da abertura.

## 2. Os 8 vídeos

| EP | Pauta | Tema | Nicho → lugar | Objetivo |
|---|---|---|---|---|
| 48 | Qua 16, 12h | Sementes: colheu no ponto, ficou sem semente | Horta e plantio → `horta` | salvar |
| 49 | Qua 16, 18h30 | Pesca: com chuva o peixe morde mais | Pesca → `lago` | compartilhar |
| 50 | Qui 17, 12h | Couro: no frio o couro não seca | Couro → `fazenda` | compartilhar |
| 51 | Qui 17, 18h30 | Medicina: bandagem suja infecciona | Interior da casa → `quarto` | comentar |
| 52 | Sex 18, 12h | Armadilhas: o coelho cai vivo | Mata e sobrevivência → `floresta` | compartilhar |
| 53 | Sáb 19, 12h | Batata: planta a própria batata | Horta e plantio → `horta` | salvar |
| 54 | Dom 20, 12h | Barricada: luz acesa sem cortina | Interior da casa → `casaDentro` | seguir |
| 55 | Seg 21, 12h | Abate: depois de 12 h o corpo rende menos | Abate e esquartejar → `fazenda` | compartilhar |

### EP48 — Sementes
- **Gancho:** "Colheu no ponto? Ficou sem semente." (sem-estagio)
- **Base:** a semente só sai quando a planta passa do maduro e fica "Florescendo" (sem-estagio); vem metade do número colhido, mínimo 1 (sem-quantidade).
- **Virada (capa):** esperou demais, a planta apodrece (sem-apodrece). A janela é curta.
- **Regra prática:** deixe um canteiro passar do ponto só para semente; mantenha água e sem doença (sem-cuidado).
- **Take:** três canteiros lado a lado na horta: maduro, florescendo, podre. Ele agachado no do meio (`s_dig` ou gesto de colher do catálogo).
- **Modal:** linha de estágios com três marcas (maduro → florescendo → podre); "COLHIDOS ÷ 2 = SEMENTES".
- **Precisa conferir:** sprite da planta no estágio "Florescendo" e no podre em `cenario.sprites_plantas`; nome PT-BR do estágio em `nomes-ptbr.md`.

### EP49 — Pesca
- **Gancho:** "Chuva não estraga a pescaria: o peixe morde mais." (pesca-hora-clima)
- **Base:** morde mais no amanhecer (4h–6h), no anoitecer (18h–20h) e na chuva (×1,2).
- **Virada (capa):** neblina e vento forte atrapalham (×0,8); frio forte derruba até ×0,25 abaixo de −10 °C.
- **Regra prática:** pesque na chuva ao amanhecer; ponto quieto e sem zumbi (pesca-barulho).
- **Take:** beira do lago com `clima.rain` e `clima.chuvaChao`; ele com a vara na mão (`objeto.fishingrod_crafted` ou a vara do catálogo), peixe no chão ao lado (`objeto.bluecatfish_ground`).
- **Modal:** relógio com as duas janelas marcadas; barras ×1,2 / ×0,8 / ×0,25.
- **Precisa conferir:** clipe de pescar do personagem no catálogo; se não houver, ação neutra com a vara na mão.

### EP50 — Couro
- **Gancho:** "No frio seu couro não seca: a 0 °C ele fica molhado." (cou-secar-prazo)
- **Base:** todo couro curtido sai molhado e precisa secar (cou-secar). 7 dias a 20 °C ou mais; a 40 °C, metade.
- **Virada (capa):** a 10 °C são 28 dias; a 0 °C ou menos, não seca. Chuva no suporte ao ar livre molha e para a secagem.
- **Regra prática:** curta no calor e seque sob teto.
- **Take:** `fazenda` com o Suporte para Secagem de Couro (`vegetacao.crafted_skins_drying_01`) e `clima.neve`; couro na mão (`objeto.leather_*`).
- **Modal:** termômetro com quatro marcas (40, 20, 10, 0 °C) e os dias de cada uma.
- **Correção de texto:** a pauta diz "varal"; o nome do jogo é **Suporte para Secagem de Couro**. O roteiro usa o nome do jogo.
- **Cuidado (qualidade-de-take 1):** luz e clima fixos no vídeo inteiro. Neve do começo ao fim, sem trocar para sol no exemplo do calor.

### EP51 — Medicina (apoio)
- **Gancho:** "A bandagem que você não troca é o que mais infecciona a ferida." (med-sujo)
- **Base:** a ferida tem chance de infeccionar; curativo sujo é o fator que mais pesa (med-sujo, med-infeccao-sorteio, sem números do sorteio na fala).
- **Virada (capa):** dá para limpar com água e reusar; máquina de lavar também limpa.
- **Regra prática:** bandagem suja, troque ou lave.
- **Take:** `quarto`, ele sentado; Bandagem e Bandagem Suja na mesa de cabeceira (`objeto.bandage`, `objeto.bandagedirty`).
- **Modal:** réplica da aba Saúde só se houver print real em `referencias/telas-do-jogo/`; senão, ícones dos dois itens.
- **Cuidado (pauta):** infecção da **ferida**, nunca a infecção zumbi. Uma frase separa as duas (med-chance) ou o tema nem é citado.

### EP52 — Armadilhas
- **Gancho:** "O coelho cai vivo. Se você demora, ele morre de fome e sede lá dentro." (arm-vivo)
- **Base:** coelho, guaxinim, rato e camundongo podem sair vivos; pássaro e esquilo saem mortos.
- **Virada (capa):** a isca também some sozinha, mesmo com você perto (arm-isca-some); e só funciona fresca (arm-isca-fresca: Cenouras 6 dias).
- **Regra prática:** confira a armadilha todo dia.
- **Take:** `floresta`; armadilha no chão, coelho ao lado (`animacao.rabbit_idle`, `rabbit_dead` no corte do "demorou"); Cenouras (`objeto.carrots_ground`).
- **Bloqueio:** não achei a malha ou o sprite da armadilha entre os aprovados. Sem ela não há vídeo: extrair do jogo pelo pipeline (regra 14) ou trocar pelo tema reserva da pauta.

### EP53 — Batata
- **Gancho:** "Batata não precisa de semente: você planta a própria batata." (sem-proprio)
- **Base:** vale também para batata-doce, cebola, alho, milho, ervilha e soja.
- **Virada (capa):** só serve inteira, sem podre, sem cozinhar e sem queimar (sem-inteiro). Cada quadrado gasta 1 (sem-uma).
- **Regra prática:** guarde as melhores para plantar; época de fevereiro a abril (agr-mes-batata).
- **Take:** `horta`; Batata boa e Batata podre lado a lado (`objeto.potato_ground`, `objeto.potato_groundrotten`); ele planta (`s_dig`) com a batata na mão.
- **Modal:** fila dos 7 alimentos que se plantam direto; ✓ na batata inteira, ✗ na podre.
- **Economia:** mesmo lugar do EP48. Montar os dois no mesmo dia.

### EP54 — Barricada (apoio)
- **Gancho:** "Acendeu a luz à noite sem fechar a cortina? Os zumbis te veem pela janela." (barr-luz)
- **Base:** zumbi é atraído por te ver pela janela.
- **Virada (capa):** barras de metal deixam frestas: dá para ver lá fora (barr-barras-visao) e ser visto.
- **Regra prática:** cortina ou lençol fechado antes de acender.
- **Take:** `casaDentro` à noite com `efeito.luzDinamica` (`luzMapa` noite + lâmpada da sala); janela com e sem cortina; zumbis do lado de fora.
- **Bloqueio parcial:** não achei cortina nem lençol de janela entre os aprovados. Conferir a família `cenario.sprites_portasJanelas`; se não tiver, extrair o sprite do jogo.
- **Reuso:** a luz da abertura nova já usa o mapa de luz do jogo; a mesma técnica serve aqui.

### EP55 — Abate (12 horas)
- **Gancho:** "Caçou e deixou para amanhã? Depois de 12 horas o corpo rende cada vez menos." (aba-tempo)
- **Base:** passou de 12 h de morto, cai o rendimento; se apodreceu, a carne sai podre.
- **Virada (capa):** animal atropelado rende metade, e com carne bem pior (aba-atropelado).
- **Regra prática:** esquarteje no mesmo dia; não cace com o carro.
- **Take:** `fazenda`, mesmo molde do EP47 (ele de perfil na ponta do corpo, Faca de Caça na mão). Cervo no lugar da vaca (`animacao.deer_dead`).
- **Modal:** relógio de 12 h; barra de rendimento caindo; "ATROPELADO: METADE".
- **Cuidado (pauta):** tema volta com outro ângulo e 6 dias depois do EP47; não repetir a fala do corte.

## 3. Ordem de produção e custo
1. **EP53 + EP48** (mesma `horta`, mesmos sprites de planta).
2. **EP55 + EP50** (mesma `fazenda`; EP55 reaproveita o molde do EP47).
3. **EP51** (`quarto`, só objetos aprovados).
4. **EP49** (`lago` + chuva).
5. **EP54** e **EP52** por último: dependem de elemento que falta no catálogo.

Cada par usa um chat e um lote de prévia. Final só depois do ok do Jose na prévia.

## 4. Depende do Jose
- Música `where_is_everyone`: sem ok, volta uma música aprovada. (Abertura: `aberturaFogueira` virou a padrão em 14/12, decisão do Bruno.)
- EP52 e EP54: autorizar a extração da armadilha e da cortina, ou trocar pelos temas reserva da pauta (cons-podre, arm-isca-some, livro-parcial).
- Prévias v2 do EP46 e do EP47.
