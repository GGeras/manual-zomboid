# Longo "saque": guardado para ajustar depois (Klistro, 27/12)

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
