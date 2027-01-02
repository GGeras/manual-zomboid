# Longo "saque": guardado para ajustar depois (Klistro, 27/12)

**Histórico (encerrado):** o final v16 saiu em 31/12 (PR 449). O que vale para os próximos está em `padrao-saque.md`.

Estado: v4 480p 15 fps, 12:13, voz provisória. Vídeo `saque-480p15-v4.mp4` na release em **rascunho** (`longo-saque-rascunho`).
Código: branch `claude/project-thread-8i4roe`, PR 423 (rascunho, sem merge). Sem novos ajustes nem renders até o dono pedir.

## Defeitos conhecidos (conferidos em quadros soltos, não no vídeo inteiro)
| tempo | defeito |
|---|---|
| 00:19–00:22, 05:11–05:14, 10:22, 11:42–11:44 | modal sobre o personagem (LM08) |
| 01:20 e 04:04 | mesmo plano acima de 7 s (LR07) |
| 05:16–05:27 | 11 s sem informação nova (LR05) |
| 08:45 | número grande por 0,6 s (LM12) |
| 04:19 | modal "12×" encostada nas pernas |
| 06:52 | borrão marrom perto demais da câmera |
| 07:54 | parede parece aberta ao lado da porta |
| 09:25 | táxi em primeiro plano tapa o personagem |
| 09:55 | na luta, ele e os dois zumbis parados e colados |
| 10:56 | cabeça cortada no alto |
| 00:45, 01:47 | camisa azul na loja e camuflado no resto (conferir se é a troca proposital) |

Falta para o final: estes itens, `colisoes`, revisor-retencao, voz real (só com SIM), render 1080p60, miniaturas e textos.

## Takes vazios, repetidos e ambientação (27/12)
- O PR 437 não se aplica: só acelera o `revisar.py`, que não lê vídeo longo.
- Nas 130 tomadas (contagem pelo código): 15 com o personagem no mesmo ponto `[10.5, 13.6]`, 30 parado ou só gesto, 24 sem personagem.
- Nenhum portão do longo mede quadro vazio, lugar repetido ou ator parado (`retencao_longo.py` só mede tempo).
- Proposta ao retomar: usar os lugares aprovados dos Shorts (`cenarios.js` e catálogo) no lugar das salas geradas; portão no `conferir.mjs` para os três casos; cada take com ação ou objeto da fala.

## Diagnóstico de custo e qualidade (27/12)
Medido na thread (26–27/12): US$ 19,49 estimados; leitura de cache 75,9 M, gravação 2,25 M, saída 0,31 M tokens (~63% / 24% / 13% do custo). Por etapa não foi medido.
Plano aprovado pelo Klistro ("aplique as qualidades dos Shorts de realismo"), nesta ordem:
1. Cenário: `movel.*` usa o modelo 3D com a arte do jogo (`movel3d` de `cena.js`, como nos Shorts) em vez de `movel()` de `longo/mundo.js`; libera essa parte da regra 18 do `CLAUDE.md`. Depois trocar as salas de `longo/interiores.js`.
2. Animação e interação: levar `faz`, `encosta`, `maos`, `seq` de `tomada.js` para o kit longo.
3. Câmera: planos com nome no kit, sem números soltos por tomada.
4. Luz e sombra: sol pelas janelas e sombra nos interiores.
5. Portão: ator parado, lugar e plano repetidos, quadro vazio.
Conferir por fotos: `node longo/fotos.mjs longo-saque.html <pasta> 0 4 14`.

## Feito em 27/12 (PR 438; só fotos, sem render)
- Móveis e prateleiras com a arte do jogo (etapa 1).
- `conferir.mjs` avisa ator parado, mesmo ponto e quadro vazio; `varia` e `entra` no `motor.js` corrigem. Medido: 0 parado, 0 repetido, 1 "vazio" (tomada 23, mapa de capítulo).
- Falta: levar `faz`/`encosta`/`maos` de `tomada.js` (etapa 2 completa), câmera (tomadas 77 e 112–115 sem ângulo livre), luz (manchas ovais escuras no piso da loja, causa não achada).

## Feito em 27/12 (2ª parte; só fotos, sem render)
- Ações: `pega()` no `motor.js` (vai até o objeto, abaixa ou alcança, leva na mão), em 5 tomadas.
- Câmera: o próprio carro ou mesa não conta mais como obstáculo (fim do "sem ângulo livre" nos carros); planos abertos com o personagem maior; painel a 80%.
- Luz: manchas do piso com borda macia; luminárias iluminam e o céu pesa menos nos interiores.
- Falta conferir em vídeo: movimento das 5 ações, tempo de render com as luzes novas, `retencao_longo.py` com o painel menor.

## Feito em 29/12 (PR 449, que reúne 423, 438 e 439; sem render)
- Modal sobre o personagem: 17 casos → 1 (tomada 112, ~1,5 s). Cabeça cortada: 17 → 3 (avisos curtos).
- Falta: render v5 (Bruno pausou em 45%, worktree `C:\Projetos\mz-saque`), ver em vídeo as ações e a luta, parado nas tomadas 6, 22, 34, `colisoes`, revisor-retencao.
