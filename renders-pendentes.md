# Renders pendentes (PC do Bruno, 15/12 15:00)

## Parado
- **Catálogo inteiro** (worktree `stoic-spence-6edddd`, `catalogo.bat` sem ids, desde 13:23).
  - Ia refazer 8518 itens (~26 h) e subir "versão nova" por cima de 4651 aprovados.
  - Feitos até parar: 102 (animal 99, móvel 3). Lista: `stoic-spence-6edddd/projeto/out/catalogo_feitos_stoic.txt`.
  - Falta: só os ~2500 itens sem prévia na Central (não o catálogo inteiro).
- Chrome antigo de 11/12 (sobra de render): encerrado.

## Mantido
- Carcaças (worktree `adoring-kare-97e064`): `catalogo.bat` com 90 ids `objeto.corpo_*`/`esqueleto_*`, lote pequeno.
- `catalogo.py --gerar` de outra sessão (PID 95732): só CPU.

## Fila montada (15/12 15:10)
Pasta `fila-catalogo/`: 2628 ids sem prévia na Central (menos os 102 feitos), 20 lotes de até 150, do menor ao maior:
lote01 modelo (1) · lote02 som (13) · lote03–08 objeto (894) · lote09–20 animação (1720).
Rodar um lote por vez, na pasta da main atualizada (Git Bash):
`bash fila-catalogo/rodar_fila.sh` (um lote por vez, espera outro catalogo.bat terminar; lote pronto vai para `fila-catalogo/feitos/`).

## Ordem recomendada
1. Terminar as carcaças (90 itens, lote pequeno).
2. Montar a fila só com os ~2500 ids novos (sem prévia na Central), menos os 102 já feitos.
3. Rodar essa fila em lotes por categoria, do menor para o maior: som → veículo → móvel → animação → objeto.
4. Um `catalogo.bat` por vez na RTX 5050; subir só prévias (SEM_SUBIR=1 no render, Jose sobe).

## Parado para o EP (15/12 16:00)
- Fila (`rodar_fila.sh`): **nenhum lote rodou** (esperava as carcaças). Os 20 lotes seguem em `fila-catalogo/`.
- Carcaças (90 ids): paradas ainda no `catalogo.py --gerar`, nenhum vídeo feito. Refazer o lote inteiro.
- Outro `catalogo.bat` (ids `animacao.s_actiontositidle_*`, de outra sessão) e renders reabertos na stoic-spence: parados.
- Prévias prontas em `stoic-spence-6edddd/projeto/out/catalogo`: 149 (animal 99, zumbi 16, animação 29, personagem 2, móvel 3) — não subidas.
- Retomar: `bash fila-catalogo/rodar_fila.sh` (carcaças antes, se quiser).

## Fila unificada (15/12 16:30) — este chat é o responsável pelo render do catálogo
Juntadas as frentes de 15/12 (854 ids, branch `claude/catalogo-carcacas`, lista `projeto/catalogo/fila-render-2026-12-15.txt`). Fila em `fila-catalogo/`, 31 lotes, menor primeiro, 3482 itens:
| lote | grupo | itens |
|---|---|---|
| 01 | modelo | 1 |
| 02 | efeito.tracante | 8 |
| 03 | som | 13 |
| 04 | efeito.clarao (3 tiros à noite) | 18 |
| 05 | tela.ui (folha jpg, sem GPU: `pipeline/pz/ui_folha.py`) | 22 |
| 06 | animacao.* clipes de animais | 27 |
| 07 | modelo.cabelo (busto) | 87 |
| 08 | cadáveres (corpo 78 + esqueleto 12) | 90 |
| 09–10 | efeito.marca (giro 360°) | 193 |
| 11–13 | zumbi.traje (foto) | 409 |
| 14–19 | objeto | 894 |
| 20–31 | animação | 1720 |

**Onde rodar:** os ids das frentes só existem em `claude/catalogo-carcacas` (commit 2f4699db; lotes 1–7 dela no LFS). Rodar num checkout dessa branch: `git fetch` → `git checkout claude/catalogo-carcacas` → `git pull` → `git lfs pull`, copiar `fila-catalogo/` para lá e `bash fila-catalogo/rodar_fila.sh`.
- Essa branch tem conflito com a main (`grupos.json`, `catalogo.json`, `cena.js`, `pipeline/catalogo.py`): resolver na branch dela antes do PR (`catalogo.json` → regenerar).

**Antes do render grande:** abrir 1 id de cada grupo novo em `catalogo.html?id=<id>` (cenas em `frentes15()`, `projeto/catalogo-prev.js`, nunca testadas).
**Depois:** `python plataforma/scripts/catalogo_central.py --previas` (só prévias), `validar.py` 0 erro, CHANGELOG, commit, push, PR rascunho.
**Não religar:** render da stoic-spence e `cadeia.sh` (refaziam o catálogo inteiro).

**Fora da fila:**
- FX.gibs: pedaços de sangue não aparecem na cena (investigar).
- Texto espelhado na roupa: decidir com o Jose antes de mexer.
- Cabelos: 87 itens × 92 malhas no doc do Jose (diferença não conferida).
- Frentes não ligadas: sons/música, clima, avulsos.
