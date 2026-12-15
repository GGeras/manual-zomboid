# Fila única de prévias do catálogo (final, 15/12 18h)

Fonte: `claude/catalogo-frentes-main` (b2e0c8bd = main + frentes de 15/12, catálogo 9678 itens), cruzado com a Central.
Entra: (1) sem prévia; (2) prévia de versão velha (hash mudou); (3) **luz**: prévia 3D feita antes da luz dinâmica (09/12 21h, commit 3a8fcacc) — validado em 5 amostras (`comparar/comparar_risco.png`). O corte de 14/12 17h não entra: 5 amostras iguais (`comparar/comparar_corte.png`).

| lotes | grupo | itens |
|---|---|---|
| 01 | modelo | 1 |
| 02–03 | versão velha (1 animação, 1 tela) | 2 |
| 04 | luz: cenário | 1 |
| 05 | traçante | 8 |
| 06 | som | 13 |
| 07 | clarão | 18 |
| 08 | luz: veículo | 18 |
| 09 | luz: móvel | 19 |
| 10 | interface (sem GPU) | 22 |
| 11 | luz: animal | 22 |
| 12 | clipes de animais | 28 |
| 13 | luz: modelo | 40 |
| 14 | cabelos | 87 |
| 15 | cadáveres | 90 |
| 16–17 | zumbi `animacao.z_*` | 165 |
| 18–19 | marcas | 193 |
| 20–22 | trajes de zumbi | 409 |
| 23–28 | objeto | 894 |
| 29–39 | sobrevivente `animacao.s_*` | 1529 |
| 40–51 | luz: objeto | 1695 |
| | **total** | **5254** |

- Reaproveitar: 25 prévias da stoic-spence na versão atual (`reaproveitar_stoic.txt`, o script copia).
- Fora: 59 itens sem tipo de prévia suportado. Luz em animação/ação/efeito/clima antigos: não validado, não entra.
- **Rodar** num checkout de `claude/catalogo-frentes-main` (`git pull` + `git lfs pull`), com esta pasta copiada: `bash fila-catalogo/rodar_fila.sh`. Lotes `luz_*` rodam com `--refazer` (mesmo hash, motor novo; `refeitas.json` faz subir). Tudo com `SEM_SUBIR=1`; no fim, `python plataforma/scripts/catalogo_central.py --previas`.
