# Passagem EP40 (Ferraria) — Jose → Bruno (08/12/2026)

Branch: `claude/ep40-ferraria`. Estado: **rascunho**, prévia aprovada pelo Jose como "bem melhor"; falta voz real (ElevenLabs), música, capa e render final.

## O que está pronto
- Fatos: `info-validada/ferraria.md` (fer-*). Livros Ferraria I–V cobrem **1 a 10** (2 níveis cada).
- Roteiro: `roteiros/ep40-ferraria.md` (13 cenas, `nicho: metal, forja, ferraria`). Falas em `projeto/audio/ns40.json` e `projeto/ep40.cfg.js`.
- Cenas: `projeto/ep40.js` + `ep40.cfg.js`; inspeção `node pipeline/inspect.mjs 40` = 0 avisos.
- Lugar novo: `oficinaMetal()` em `projeto/cenarios.js` (registrado em `canal/lugares-de-gravacao.md`). Metal/forja/solda/cerâmica/vidro/armaduras; animais e couro continuam na fazenda.
- `ep40.ep.json`: música `work_fast`, sem sfx, capa e post preenchidos (capa só no final).

## Pendências / avisar o Jose
- Marcar o nicho do lugar novo na Central (Mapas).
- Barra de Ferro sem malha no jogo (só ícone no HUD).
- Itens/malhas/sprites novos "a revisar" no catálogo; música e clipe `s_smith` não aprovados.
- Tempos do cfg são da voz provisória (Piper); refazer com a voz real.
- EP41 reaproveita a oficina (forno de cúpula, cerâmica/vidro); EP42 armaduras. Plano: `rascunho/plano-ep40-42.md`.

## Como rodar
`ferramentas\previa.bat 40` (da pasta do worktree ou depois de liberar a branch).
