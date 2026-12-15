# Fila única de prévias do catálogo (revisada 15/12 16:50)

Fonte: catálogo da main (1abc56cb) + frentes 15/12 (`claude/catalogo-carcacas`), cruzado com a Central (prévia e hash de cada item).
Entra: item **sem prévia** na Central ou com **prévia de versão velha** (hash mudou). Não entra: o que já está em dia.

| lotes | grupo | itens |
|---|---|---|
| 01 | modelo | 1 |
| 02 | atualizar (prévia de versão velha: 1 animal, 1 tela) | 2 |
| 03 | efeito.tracante | 8 |
| 04 | som | 13 |
| 05 | efeito.clarao | 18 |
| 06 | tela.ui (folha, sem GPU) | 22 |
| 07 | clipes de animais | 28 |
| 08 | modelo.cabelo | 87 |
| 09 | cadáveres (corpo 78 + esqueleto 12) | 90 |
| 10–11 | animacao.z_* | 165 |
| 12–13 | efeito.marca | 193 |
| 14–16 | zumbi.traje | 409 |
| 17–22 | objeto | 894 |
| 23–33 | animacao.s_* | 1529 |
| | **total** | **3459** |

- **Reaproveitar:** 25 prévias prontas da stoic-spence com a versão atual (`reaproveitar_stoic.txt`); o `rodar_fila.sh` copia antes de começar. As outras 4 de lá são versão velha e foram refeitas na fila.
- **Conflitos:** 2 ids da fila antiga saíram do catálogo (`conflitos.txt`): ignorados. Nenhum id das frentes bate com a main com versão diferente.
- **Onde rodar:** checkout de `claude/catalogo-carcacas` **com a main mesclada** (ela tem conflito em `grupos.json`, `catalogo.json`, `cena.js`, `pipeline/catalogo.py`; resolver antes). Lotes 01, 04, 10–11, 17–33 rodam também na main pura.
- **Rodar:** `bash fila-catalogo/rodar_fila.sh` (um lote por vez, `SEM_SUBIR=1`). Fim: `catalogo_central.py --previas`.
