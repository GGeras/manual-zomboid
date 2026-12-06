# Passagem do EP38 — Abate e carne (06/12/2026, Jose → Bruno)

Tudo está na branch `claude/ep38-rascunho` (ainda não está na main). Prévia: `ferramentas\previa.bat 38`. O Jose já viu e aprovou a direção ("melhorou bastante").

## Pronto (rascunho v5, inspeção 0 avisos)
- Fatos: `info-validada/abate.md` (código do jogo B42.22). Roteiro: `roteiros/ep38-abate.md` (12 cenas, status `rascunho`).
- Cenas: `projeto/ep38.js` + `ep38.cfg.js` (+ `ep38.ep.json`, `ep38.html`, `audio/ns38.json`). Voz provisória (Piper); tempos refeitos pelo `previa.bat`.
- Elementos do jogo: gancho = sprite `crafted_04_120` (entity_butcher_hook); vaca pendurada = clipe `Cow_OnHook`; vaca abatida = `Cow_Dead`; esqueleto = malha `Cow_Skeleton` com textura `CowBull_Skeleton_Butchered`; martelo e faca = malhas do jogo no osso `Bip01_Prop1`; ícones de animais = `Item_*_Dead`.
- Cena 4: lista com ícone e nome (vão: vaca, porco, ovelha, cervo; não vão: galinha, peru, coelho). Cena 8: atropelamento em take próprio, numa estrada (montada no `ep38.js`; a `estrada()` do `cenarios.js` está quebrada por falta de sprite de faixa).

## Falta / ideias para a última leva
- Poça de sangue (`pocaSangue` em `animacoes.js`) é a única peça feita à mão: trocar por algo do jogo ou levar ao catálogo como "novo".
- Faca na mão fica parada junto ao quadril (sem clipe de faca confirmado em `pipeline/pz/lista.json`); se houver clipe de esquartejar, usar na cena 0/2.
- Asfalto da cena 8 sem faixas pintadas; o carro passa por cima da vaca sem reação de impacto/som além de `vehicle_engine_1`.
- A mecânica de pendurar o animal e esquartejar no gancho não está no roteiro (nenhum fato validado sobre isso); só incluir com fato novo.
- Catálogo: status de aprovação não foi conferido (Central exige login). Rodar `python ferramentas/catalogo_aviso.py --aprovados` e listar o que for novo (gancho, vaca pendurada, esqueleto, estrada, poça).
- Sem capa e sem voz final; música `work_fast` ainda não aprovada pelo Jose.

## Prompt para o Claude do Bruno
```text
Trabalhe no EP38: Abate e carne. git fetch; git checkout claude/ep38-rascunho; crie a branch bruno/ep38.
Leia: CLAUDE.md, canal/passagem-ep38.md, roteiros/ep38-abate.md, info-validada/abate.md, canal/processo/11-regras-roteiro-e-pipeline.md, canal/lugares-de-gravacao.md.
Faça a última leva de melhorias nas cenas (projeto/ep38.js e ep38.cfg.js) seguindo "Falta / ideias" da passagem, sem copiar de episódios antigos e consultando o catálogo antes de criar elementos. Rode node pipeline/inspect.mjs 38 até 0 avisos e confira os quadros. Não renderize a prévia por conta própria: entregue o .bat (ferramentas\previa.bat 38) ao Jose.
```
