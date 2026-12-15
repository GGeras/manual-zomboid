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
