---
ep: 49
tema: Pesca no frio
responsavel: bruno
status: rascunho
nicho: pesca
build: B42.22
fatos: [pesca-hora-clima]
---

# EP49 — Pesca no frio · ROTEIRO v3 (rascunho, 15/12/2026)

Pauta: `canal/pauta-semana-2026-12-15.md`. Formato: `canal/processo/17-roteiro-profissional.md`. Molde: EP46/47 (`canal/plano-ep48-55.md` §1; kit `H.modal` de `projeto/ep47.cfg.js`). v3 = v2 cortada pelas críticas de 15/12 (tirado tudo que repetia o EP30).

## Por que este ângulo
- **Valor:** o EP30 (takes 8–9) já disse "morde mais no amanhecer e na chuva" e "neblina, vento e frio atrapalham", sem número. O dado novo é o tamanho do frio: abaixo de −10 °C a mordida pode cair **até um quarto** (×0,25), três vezes pior que neblina/vento (×0,8). Vira decisão: abaixo de −10 °C, nem sai; na chuva, vai.
- **Diferença:** nenhuma fala do EP30/EP12. Sem "morde mais", sem amanhecer/anoitecer, sem lista de clima falada. Chuva e neblina só aparecem como barras de comparação na tela. Nenhum termômetro (fica do EP50).
- **Custo:** Short curto (~15 s, 5 falas), um cenário, um clima (chuva) e uma luz fixos (`qualidade-de-take` 1). Uma modal só (`Q.dias`), sem peixe, sem lançamento, sem clipe novo.

**Ideia-guia:** o frio forte é o pior clima da pesca, longe de todos os outros.
**Gancho (surpresa):** "Abaixo de dez graus negativos, o peixe pode morder só um quarto do normal."
**Virada (texto da capa):** FRIO DERRUBA A PESCA
**Regra prática:** abaixo de −10 °C, nem saia para pescar; na chuva, vá.
**Lugar:** nicho "pesca" (`cenario_para.py`: lago, river, stream). Candidato: `lago`. **PENDENTE perguntar ao Jose:** `lago` está "em construção" em `canal/lugares-de-gravacao.md`, não aprovado/travado. Não criar nem adaptar cenário. Enquadramento e luz diferentes do EP30 (lá: chuva e neblina por corte; aqui: chuva fixa, plano baixo na margem).
**Clima e luz fixos:** `clima.rain` + `clima.chuvaChao` + `clima.pocas` do primeiro ao último quadro; luz de dia nublado fixa. Sem neve, neblina ou vento no cenário (vivem só na modal).
**Abertura:** "Noite na mata": `await prepararAbertura(); window.EP.abertura = aberturaFogueira;` antes do cenário; `OFF: 2.0` no cfg.
**Elenco (catálogo; reconferir com `catalogo_aviso.py --ficha 49` e `--aprovados` no início da montagem, regra 16):** `PZ.SOBREVIVENTE` (sem mochila); Vara de Pesca `objeto.fishingrod_modern` na mão; boia `objeto.bobbermodel` na água; `modelo.tacklebox` no chão (usada no take 3); `clima.rain`, `clima.chuvaChao`, `clima.pocas`.

## Folha de takes

Modais só pelo kit (`const Q = H.modal`), faixa y 1285–1545, `pesAcimaModais()` a cada quadro. Uma modal no vídeo (`Q.dias`), entrando na palavra-chave (`Q.fr(frase, fração)`), uma barra por vez (1 elemento novo a cada ~1 s, na palavra). **Saída** (`qualidade-de-take` §4): `Q.esconde(ids, Q.fr(4,0))` com fade de 6 quadros, antes da regra prática; nunca 2 modais juntas. Placa no mundo × modal: multiplicador é conta, não coisa no cenário → modal; a boia só tem ação.

| # | fala | o que ele faz e por quê | objeto 3D | modal (peça · entra · sai) | som do jogo | fato |
|---|---|---|---|---|---|---|
| 0 | (abertura, 2 s) | "Noite na mata" → capa do manual | fogueira (abertura) | — | ambiente da abertura | — |
| 1 | Abaixo de dez graus negativos, o peixe pode morder só um quarto do normal. | Plano fechado na boia parada na água da chuva: não afunda (o efeito do frio sem mostrar frio). | boia, poças | `Q.dias` barra 1 "FRIO < −10 °C · até ×0,25" (vermelha, marcada como teto) · entra em "um quarto" `Q.fr(1,.75)` · **fica** (a frase 2 completa) | chuva, água | pesca-hora-clima |
| 2 | Neblina ou vento forte tiram bem menos. A chuva até ajuda. | Plano médio: ele na margem, vara na mão, sem se abrigar. | vara, boia | mesma `Q.dias` ganha "NEBLINA / VENTO FORTE · ×0,8" (amarela) em "tiram" `Q.fr(2,.3)` e "CHUVA · ×1,2" (verde) em "ajuda" `Q.fr(2,.85)`; mesma escala, o frio fica isolado embaixo | chuva | pesca-hora-clima |
| 3 | Então o frio forte é o pior clima pra pescar, longe dos outros. | Ele fecha a caixa de pesca e olha para a câmera (motivo: decide pelo clima). | vara, caixa de pesca | `Q.dias` continua (a frase lê as barras) · sai `Q.esconde(['dias'], Q.fr(4,0))` | caixa fechando, chuva | (conclusão) |
| 4 | Abaixo de dez negativos, nem sai. Na chuva, vai. | Plano aberto de frente, joinha (`s_thumbsup`). | vara | nenhuma (regra falada, tela limpa) | chuva | (regra prática) |
| 5 | Manda pra quem guarda a vara quando chove. | De frente, parado. | vara | nenhuma (chamada só falada; sem elemento novo) | chuva | — |

## Cuidados com os fatos
- Números só de `pesca-hora-clima`: ×1,2, ×0,8, até ×0,25 abaixo de −10 °C. Fala diz "pode... até/só um quarto" (a tabela diz "até"); a barra do frio é teto, não valor exato.
- Não dizer valor de frio intermediário (0 °C, −5 °C) nem conta combinada (chuva + frio): a tabela não traz.
- Sem amanhecer/anoitecer (já no EP30).
- "Na chuva, vai" se apoia no ×1,2; não afirmar chuva abaixo de −10 °C.
- "Vara de Pesca" é o nome de `nomes-ptbr.md`; boia, caixa e peixe não são nomeados na tela.

## Precisa do ok do Jose
- **Lugar:** `lago` não aprovado/travado em `lugares-de-gravacao.md`. Usar o `lago` como está ou outro do nicho (`river`, `stream`)?
- **Fonte do fato (trava o episódio):** `pesca-hora-clima` é só web (pindrop B42.22.2 citando Bobber.lua; build42guide 42.20). Conferir ×1,2 / ×0,8 / ×0,25 e o limiar −10 °C no jar/`media/lua` (Fishing/Bobber) antes de `validado`; se divergir, corrigir `info-validada` e o roteiro na hora. Sem conferência, o EP não sai.
- Música: sem ok para `where_is_everyone`, volta uma aprovada.

## Pendências (montagem)
- Sem clipe de pescar nem de frio: as ações já usam só pose parada, olhar, fechar caixa e joinha.
- Voz provisória (Piper), tempos por `check_vo.py` com a voz real; CHANGELOG fica para quem montar o cfg.
