# Capas v5 (Manual Zomboid) — gerador
Doc completo: projeto claude.ai, `claude/12-capas-v4-blocos-de-3.md`.
1. Cena 3D do episódio: função em `SC` de `../capa3d.js` (pose, zumbis, objeto). `capa3d.html` usa `window.__PR = 2`.
2. `bash capas/r3d.sh NN` → `capas/r3d/NN.png` + `capas/meta/NN.txt`.
3. Novo ícone: `python3 capas/prep_icones.py Item_Nome ...` (pixel ampliado 12x em `capas/ic/`; moodles com fundo do jogo).
4. Título/elementos/grupo em `GRUPOS` de `capas/gerar_capas.py` → `python3 capas/gerar_capas.py` → `capas/saida_v5/` + `relatorio.txt` (elemento removido = falha).
5. Entregar `capa-v5.jpg` na pasta do vídeo (Final\Video NN ou Rascunhos). Não sobrescrever capas antigas.

## Atualização 29/11 (grupos CORPO e MOODLES)
- `gerar_capas.py` agora tem os grupos **CORPO** (22–24) e **MOODLES** (25–27) com seus motivos; `capa3d.js` tem as cenas 22–27 (padrão: `canal/padrao-capas.md`).
- **EP22 (machado)**: a cena é aproximada — o machado erguido com as duas mãos foi ajustado à mão numa sessão que se perdeu; revisar a pose no PC.
- Os ícones novos (`Mood_Pained`, `Item_Axe`… ver `els` dos grupos) saem de `python3 capas/prep_icones.py Item_X Mood_Y` (precisa do zip v4 dos modelos/ícones). Binários (`capas/ic/*.png`, `capas/assets/*.png`) entram pelo PC (LFS).
- Uso: `bash capas/r3d.sh NN` e `ONLY=<GRUPO> python3 capas/gerar_capas.py`.

## Windows (04/12)
- Dentro de `projeto/`, com `PZ_CHROME` apontando para o Chrome e `PYTHONUTF8=1`: `python capas/r3d.py NN` e depois `EP=NN python capas/gerar_capas.py` (só aquele episódio, sem as folhas gerais).
- Sem o playwright do Python, a foto sai por `capas/foto.mjs`; sem os arquivos do Linux e `capas/assets/`, usa a Inter de `runtime/fonts/`, Consolas e os logos de `assets/logo/`.
- Pasta nova: criar `capas/ic/` antes do `prep_icones.py`.
