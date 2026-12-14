---
ep: 47
tema: Corte Ruim
responsavel: bruno
status: aprovado
nicho: Abate e esquartejar
build: B42.22
fatos: [aba-nivel-corte, aba-xp, aba-xp-animal, aba-inteiro, aba-vaca, aba-tamanho]
video: final v7 (14/12); voz real ElevenLabs (Jhony Tygas, v4, s45 sim75)
---

# EP 47 — Corte Ruim · ROTEIRO v2 (rascunho, 14/12/2026)

Pauta: terça 15/12, 18h30 (`canal/pauta-semana-2026-12-15.md`). Objetivo: salvar. Formato: `canal/processo/17-roteiro-profissional.md`.
v1 (barras de corte e XP, uma vaca no chão) em `versoes/ep47-corte-ruim-roteiro-v1.md`. Bruno, 14/12: "igual aos vídeos anteriores do mesmo tema, só que pior" → ângulo e cenário novos.

**Ideia-guia:** com Abate zero tudo sai Corte Ruim; o jeito de sair do zero é escolher o animal certo para treinar.
**Gancho:** perda concreta (`aba-nivel-corte`). **Virada:** cada espécie paga um XP diferente por pedaço, e o frango nem tem Corte Nobre (`aba-xp-animal`, `aba-inteiro`).
**Ângulo novo:** o EP38 ensinou gancho, chão e cortes; o EP39, o couro. Este compara os **animais** (XP por pedaço, pedaços, tamanho): nenhuma fala repete os dois.
**Lugar:** pátio do couro/abate do EP39 (`patioAbate(fazenda(-10, 75))`, lugar fixo de esquartejar), dia, luz fixa. **Elenco do catálogo:** vaca no gancho (`cow_onhook`) e, deitados no estrado em fila do maior para o menor (`*_dead` do jogo): touro, cervo, porco, bezerro, ovelha, galinha e coelho.

## Folha de takes

| # | fala | take | objetos 3D | modal | som | fato |
|---|---|---|---|---|---|---|
| 0 | Abate zero: toda carne sai Corte Ruim. E o animal que você esquarteja decide quanto tempo isso dura. | Ele esquarteja a vaca no gancho, em pé (`s_making`), Faca de Caça na mão | vaca no gancho, gancho do jogo | título "ABATE 0 / CORTE RUIM"; barra Abate nível 0 | faca | aba-nivel-corte |
| 1 | Cada pedaço tirado dá experiência de Abate. Mas cada animal paga um valor diferente. | Plano aberto: a fila de animais no estrado, do maior para o menor | 7 animais do catálogo | chip "CADA PEDAÇO = XP DE ABATE" | — | aba-xp, aba-xp-animal |
| 2 | Vaca, touro e cervo: vinte e cinco por pedaço. | Câmera na vaca, touro e cervo; placa "25 XP" sobe em cada um na palavra | vaca, touro, cervo | placas no mundo | — | aba-xp-animal |
| 3 | Porco e bezerro: dezoito. Ovelha e carneiro: dez. | Câmera desliza para porco, bezerro e ovelha; placas 18, 18, 10 | porco, bezerro, ovelha | placas no mundo | — | aba-xp-animal |
| 4 | Galinha e coelho: só sete. E o frango sai inteiro: nem tem Corte Nobre. | Galinha e coelho; placas 7 | galinha, coelho | ícone Frango (Inteiro); selo "SEM CORTE NOBRE" | — | aba-xp-animal, aba-inteiro |
| 5 | E o bicho grande dá mais pedaços: só de base, a vaca dá de dez a dezoito bifes. | Ele de volta à vaca no gancho; bifes do jogo aparecendo na mesa 1 | vaca, Bife | chip "BASE DA VACA: 10 A 18 BIFES" | faca | aba-vaca |
| 6 | Na mesma espécie, o maior e mais carnudo dá mais carne, e cada pedaço mata mais fome. | Touro grande ao lado do bezerro (mesma espécie, tamanhos diferentes) | touro, bezerro | 2 barras sem escala: PEDAÇOS e FOME DE CADA PEDAÇO (menor × maior) | — | aba-tamanho |
| 7 | Ele também tem mais chance de Corte Nobre. Mas com Abate zero, essa chance é zero. | O touro; ele olha o corpo | touro | barra "CHANCE DE CORTE NOBRE" vazia; selo "ABATE 0 = 0" | — | aba-nivel-corte |
| 8 | Então treine no rebanho comum. O maior e mais carnudo, guarde pra quando o nível subir. | Plano aberto da fila; joinha (`s_thumbsup`) | fila | título "TREINE NO COMUM" | — | (conselho) |
| 9 | Qual bicho você esquarteja primeiro? Manda pra quem ainda treina na galinha. | Ele de frente, a fila atrás | fila | chamada | — | — |

## Cuidados com os fatos
- XP por pedaço é o valor base da espécie (`aba-xp-animal`); o corte ainda multiplica (`aba-xp`). Não dizer XP total de um animal.
- "Vaca, touro e cervo": cervo = Cervo Macho e Cerva (25). "Ovelha e carneiro" = 10. "Galinha e coelho" = 7.
- Frase 5: 10 a 18 é a base de cada carne da vaca (`aba-vaca`), antes de tamanho, carne do animal, gancho e nível.
- Frase 6/7: sem número (tamanho e carne do animal multiplicam; `aba-tamanho`, `aba-nivel-corte`).
- Frase 8 é conselho, sem número nem selo de fato.

## Pendências do rascunho
- Voz real (ElevenLabs) e prévia para o Jose.
