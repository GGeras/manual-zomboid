---
ep: 49
tema: Pesca na chuva
responsavel: bruno
status: rascunho
nicho: pesca
build: B42.22
fatos: [pesca-espera, pesca-temperatura, pesca-hora-clima]
---

# EP49 — Pesca na chuva · ROTEIRO v4 (rascunho, 15/12/2026)

Pauta: `canal/pauta-semana-2026-12-15.md` (qua 16, 18h30). Formato: `canal/processo/17-roteiro-profissional.md`. Molde: EP46/47 (`canal/plano-ep48-55.md` §1; kit `H.modal` de `projeto/ep47.cfg.js`).
v3 em `versoes/ep49-pesca-chuva-roteiro-v3.md`. **Por que a v4:** conferido no código (15/12, `media/lua/shared/Fishing/Bobber.lua getNibbleTime`). Os multiplicadores **não** mudam quantas vezes o peixe morde: viram uma de 5 esperas até a mordida, com piso. A v3 dizia "morde só um quarto", e o código não sustenta isso. Fatos refeitos a partir do código: `pesca-espera`, `pesca-temperatura`, `pesca-hora-clima`.

## Por que este ângulo
- **Valor (surpresa que só o código mostra):** com dia bom, a chuva **não muda nada**, porque a espera já está no piso. Ela só ajuda no dia fresco (0 a 14 °C, a maior parte do ano em Kentucky): aí leva a espera de volta ao mínimo. Abaixo de zero, chuva sozinha não muda. Vira decisão prática de quando sair para pescar.
- **Diferença:** o EP30 disse só "morde mais no amanhecer e na chuva; neblina, vento e frio atrapalham", sem regra de quando vale. Aqui o assunto é o **piso** e a **faixa de temperatura**, e nenhuma fala repete o EP30. O EP50 fala de frio no couro, por isso a capa não usa FRIO.
- **Custo:** um cenário e um clima (chuva fixa), a mesma luz o vídeo inteiro, uma modal de barras (`Q.dias`) que só cresce. Sem peixe, sem lançamento, sem clipe novo.

**Ideia-guia:** chuva não é bônus de graça: ela só conserta o dia fresco.
**Gancho (surpresa):** "Pescar na chuva num dia bom não adianta nada."
**Virada (texto da capa):** CHUVA SALVA O DIA FRESCO
**Regra prática:** dia fresco e chovendo, vá pescar; abaixo de zero, só vale no amanhecer ou no fim da tarde.
**Lugar:** nicho "pesca" (`cenario_para.py`: lago, river, stream). Candidato: `lago`. **PENDENTE perguntar ao Jose:** o `lago` está "em construção" em `canal/lugares-de-gravacao.md`, não aprovado nem travado. Não criar nem adaptar cenário.
**Clima e luz fixos:** `clima.rain` + `clima.chuvaChao` + `clima.pocas` do primeiro ao último quadro; luz de dia nublado. Sem neblina nem vento no cenário (com eles a chuva não conta, `pesca-hora-clima`).
**Abertura:** "Noite na mata": `await prepararAbertura(); window.EP.abertura = aberturaFogueira;` antes do cenário; `OFF: 2.0` no cfg.
**Elenco (reconferir com `catalogo_aviso.py --ficha 49` e `--aprovados` no início da montagem, regra 16):** `PZ.SOBREVIVENTE` (sem mochila); Vara de Pesca `objeto.fishingrod_modern` na mão; boia `objeto.bobbermodel` na água; `clima.rain`, `clima.chuvaChao`, `clima.pocas`.

## Folha de takes

Modais só pelo kit (`const Q = H.modal`), faixa y 1285–1545, `pesAcimaModais()` a cada quadro. **Uma** modal `Q.dias` "ESPERA ATÉ MORDER", barras proporcionais à espera do código (500 / 650 / 1.000 / 1.500), **sem número na tela**, só o rótulo. Barra mais curta = melhor (verde `Q.V`); maior = pior (vermelho `Q.R`). Cada barra entra na palavra-chave (`Q.fr`), uma por vez. Ela fica até a fala 4 (exceção 1 da saída: a frase seguinte completa a mesma comparação) e sai com `Q.esconde(['espera'], Q.fr(5,0))`, fade de 6 quadros, antes da regra prática. Placa no mundo × modal: a espera é conta, não coisa do cenário → modal; a boia só tem ação.

| # | fala | o que ele faz e por quê | objeto 3D | modal (peça · entra · sai) | som do jogo | fato |
|---|---|---|---|---|---|---|
| 0 | (abertura, 2 s) | "Noite na mata" → capa do manual | fogueira (abertura) | — | ambiente da abertura | — |
| 1 | Pescar na chuva num dia bom não adianta nada. | Plano médio na margem, na chuva, vara na mão; a boia afunda logo (o dia bom já está no piso). | vara, boia, poças | `Q.dias` linha "DIA BOM" curta, verde, entra em "dia bom" `Q.fr(1,.6)`; logo abaixo "DIA BOM + CHUVA" do **mesmo** tamanho, em "nada" `Q.fr(1,.9)` | chuva; boia na água | pesca-espera |
| 2 | A espera até o peixe morder tem um piso, e o dia bom já está nele. | Ele recolhe e lança de novo, sem pressa (mostra a espera curta). | vara, boia | a modal fica; `Q.selo` "PISO" encosta no fim das duas barras verdes em "piso" `Q.fr(2,.45)` | chuva | pesca-espera |
| 3 | Mas de zero a catorze graus a espera aumenta, e a chuva traz de volta ao piso. | Mesmo plano; a boia demora (o dia fresco). | boia | linha "0 A 14 °C" um pouco maior, âmbar `Q.A`, em "aumenta" `Q.fr(3,.45)`; "0 A 14 °C + CHUVA" volta ao tamanho verde em "piso" `Q.fr(3,.9)` | chuva | pesca-temperatura, pesca-espera |
| 4 | Abaixo de zero, a chuva sozinha não muda nada. | Ele olha a boia parada, ainda na chuva. | boia | linha "ABAIXO DE 0 °C" e "ABAIXO DE 0 °C + CHUVA", as duas no dobro do piso, vermelhas, em "abaixo de zero" `Q.fr(4,.3)` e "nada" `Q.fr(4,.9)` | chuva | pesca-temperatura, pesca-espera |
| 5 | Dia fresco e chovendo? Vai pescar. | Plano aberto de frente; joinha (`s_thumbsup`). | vara | a modal sai no início da fala (fade); tela limpa | chuva | (regra prática) |
| 6 | Manda pra quem guarda a vara quando chove. | De frente, parado. | vara | nenhuma (chamada só falada) | chuva | — |

Ritmo: 6 falas, ~20 s; no máximo 1 barra nova por meio de frase. O número de cada espera fica só no comprimento da barra; a fala não diz número de espera.

## Cuidados com os fatos
- Fonte: código do jogo (B42.22), `Bobber.lua getNibbleTime` + `FishingUtils.lua`. A web (pindrop) dizia "morde mais"; o código mostra **espera** com piso. Vale o código.
- "Dia bom" = 15 a 29 °C, cardume normal (10 a 25 peixes), sem neblina nem vento forte, fora do horário bom (`pesca-temperatura`, `pesca-cardume`, `pesca-espera`). Com chuva: 1 × 1,2 = 120% → já está no piso (80% ou mais).
- 0 a 14 °C: 75% → espera 650; com chuva 90% → piso (500). Abaixo de zero (−10 a 0 °C): 50% → 1.000; com chuva 60% → 1.000, igual. Contas no `pesca-espera`, com cardume normal; com cardume maior ou menor, a conta muda (não falar).
- Não citar −10 °C ou menos (×0,25, espera 1.500): fica para outro vídeo, para não abrir duas ideias.
- Neblina ou vento forte anulam a chuva (`pesca-hora-clima`): por isso o cenário não tem neblina nem vento; não falar disso (outra ideia).
- Sem amanhecer/anoitecer na fala (EP30). A regra prática não promete nada abaixo de zero.
- "Vara de Pesca" é o nome de `nomes-ptbr.md`; boia e peixe não são nomeados na tela.

## Precisa do ok do Jose
- **Lugar:** `lago` não aprovado/travado em `lugares-de-gravacao.md`. Usar o `lago` como está ou outro do nicho (`river`, `stream`)?
- **Gancho da pauta mudou:** a pauta dizia "com chuva o peixe morde mais"; o código mostra que só vale no dia fresco. A capa nova é CHUVA SALVA O DIA FRESCO.
- Música: sem ok para `where_is_everyone`, volta uma aprovada.

## Ideias que o código deu (para outros vídeos, fatos já validados)
- `pesca-janela`: a janela de pesca só mostra Tempo/Temperatura/Clima como Bom/Normal/Ruim a partir de Pesca 2/4/6; antes, "Desconhecido". Vento forte aparece Normal mas atrapalha.
- `pesca-temperatura` −10 °C ou menos: espera 3× o piso, e nem chuva nem amanhecer resolvem.

## Pendências (montagem)
- Sem clipe de pescar novo: as ações usam pose parada, olhar, recolher/lançar se o clipe estiver aprovado (senão, só pose e boia).
- Voz provisória (Piper), tempos por `check_vo.py` com a voz real.
- **Lugar (15/12, montagem do rascunho):** o dono mandou seguir sem esperar a aprovação: usado o `lago` como está (não aprovado/travado em `lugares-de-gravacao.md`); nenhum cenário criado nem adaptado. Ok do Jose para o `lago` continua pendente.
- **Enquadramento × EP30:** outro ponto da margem (terra pisada em i 4, o EP30 usou i 0), personagem de perfil olhando a água na diagonal, plano médio (altura 4,6 a 5,6, `camOn` .47) com ele inteiro no meio; o EP30 filmava de costas, mais alto.
- **Vara sem clipe de pesca:** a malha do jogo `fishingrod_modern` fica com o cabo na mão (posição do osso `Bip01_Prop1`) e a ponta apontada para a boia, 35° acima; em `s_idle` o giro do osso deixava a vara deitada. Recolher/lançar (fala 2) ficou de fora: só pose e boia.
- **Modal:** 6 linhas curtas ("DIA BOM", "+ CHUVA", "0 A 14 °C", "+ CHUVA", "ABAIXO DE 0 °C", "+ CHUVA") para caber na faixa 1285–1545; o "PISO" é uma linha tracejada no fim das barras verdes, com o rótulo PISO no alto (não o `Q.selo` grande, que sairia da faixa). Última barra entra em "a chuva" (fala 4), não em "nada", para ficar mais que meio segundo antes da saída.
- **Música:** `what_was_lost` provisória no `ep49.ep.json` (sem ok para `where_is_everyone`); conferir qual está aprovada.
