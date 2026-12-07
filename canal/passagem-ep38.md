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

---

## Leva do Bruno (06/12, branch `bruno/ep38`) — rascunho v6
Inspeção `node pipeline/inspect.mjs 38`: **0 avisos**. `validar.py`: **0 erros**. Prévia: `ferramentas\previa.bat 38` (o Jose renderiza).

**Roteiro (12 falas × 14 fatos)** — nenhuma fala promete número fora de `abate.md`.
- Cena 2: "Sem ela o menu fica fechado" → "Sem ela, Esquartejar fica bloqueado." (o fato diz opção indisponível, não menu fechado).
- Cena 8: "Animal atropelado? Rende só metade, e com carne bem pior." (dá tempo de ver a batida antes dos chips).
- Cena 11 (fecho): recomendação + pergunta: "Use faca, balde e gancho. Você já esquartejou no chão sem saber?"
- Atualizados juntos: TXT do `ep38.cfg.js`, `audio/ns38.json`, `roteiro` do `ep38.ep.json`, tabela de `roteiros/ep38-abate.md`.
- Pendurar/esquartejar no gancho: **não entrou**. Sem `media/` nem `projectzomboid.jar` neste ambiente para validar o fato no código; continua fora.

**Textos na tela** — só nomes do jogo. Entraram em `nomes-ptbr.md` (com fonte `itens.tsv` / `animais.md`): Faca de Caça, Balde, Martelo de Garra, Pregos, Gancho Grande, Crânio de Vaca, nomes dos animais e as duas dicas do menu. Rótulos trocados: FACA → FACA DE CAÇA, MARTELO → MARTELO DE GARRA, CERVO/PERU/COELHO → CERVO MACHO/PERU MACHO/COELHO MACHO, OSSOS/CRÂNIO → CRÂNIO DE VACA, FRESCO/PODRE → BIFE, "MENU FECHADO" → "Esquartejar: Requer uma Faca.".
- Cena 10: `Item_Bones` saiu (qual item de osso o esqueleto dá não está validado); o crânio estava na cena 11 por engano (`H.items(11, …)`) e voltou para a 10.
- Cena 7: o ícone podre saiu (a fala não fala de podre); agora três Bifes e um some a cada trecho ("rende cada vez menos", sem número).

**Elementos**
- Poça feita à mão → manchas de sangue do jogo (`blood_floor_*`, `pocaSangue` em `animacoes.js`), surgindo no "Sem ele, escorre", embaixo da cabeça da vaca.
- Faca: não há clipe de faca/esquartejar em `pipeline/pz/lista.json`. Cena 0 = agachado trabalhando (`s_makinglow`) com a faca na mão sobre a vaca. Cena 2 continua `s_idle` com a faca para a frente (testei `s_idlebat`: a faca fica fora da mão em todos os giros).
- Cena 8: postes, hidrante e bueiro do jogo na rua; carro bate no fim de "atropelado?", estalo `hitFx` + tremor curto, vaca lançada para a calçada (fora do caminho), carro freia; árvores/arbustos que cobriam a vaca saíram. Sons: `vehicle_skid`, `VehicleCrash1`, `animal_cow_vocal_stressed_01` (além de `vehicle_engine_1`).
- Faixas pintadas: **sem sprite** (`street_trafficlines_*` não está em `projeto/assets/tiles`); asfalto segue liso.
- Arbustos do terreiro num raio maior em volta do gancho ocultados (cenas 0, 4, 7).
- Conferido nos quadros: faca na mão virada certo (cenas 0 e 2), vaca pendurada com as patas de trás no gancho, nada atravessando o chão, sem arbusto no meio.

### Tempos (T/END estimados pela fala nova; o `previa.bat` refaz pela voz)
| cena | duração | o que aparece | ok/ajustar |
|---|---|---|---|
| 0 | 4,8 s | agachado com faca na vaca no chão; dica do jogo em 2 linhas; ✗ COURO | ok |
| 1 | 4,4 s | Bife CHÃO x0,6 × Bife GANCHO x2,8; contador ≈ 4,7× | ok |
| 2 | 5,2 s | faca na mão; ícone FACA DE CAÇA; "Esquartejar: Requer uma Faca." | ok |
| 3 | 7,9 s | régua Carpintaria 3 → Martelo → Tábuas → Pregos → Gancho Grande (um por palavra); +30 XP | ok |
| 4 | 7,7 s | vaca, ovelha e galinha do jogo; 7 ícones, um por palavra | ok |
| 5 | 6,0 s | painel CORTE (Ruim/Comum/Nobre, fome x1/x2/x3); 2 chips | ok |
| 6 | 5,5 s | régua de Abate 10 quadrados; +10% → NÍVEL 10: +50% | ok |
| 7 | 5,5 s | contador 12 H; 3 Bifes que somem; chip | ok |
| 8 | 5,4 s (era 2,3) | carro bate na vaca, vaca na calçada; 50% + 2 chips | ok (conferir na prévia) |
| 9 | 5,6 s | Balde; COM BALDE → SEM BALDE; manchas de sangue | ok |
| 10 | 4,8 s | esqueleto; RECOLHER OSSOS DO ESQUELETO; Crânio de Vaca | ok |
| 11 | 5,8 s | joinha; Faca de Caça + Balde + GANCHO; pergunta → COMENTA AÍ | ok |
Total ≈ 68 s (era 62). Nenhuma cena fica mais de 3 s sem elemento novo (inspeção).

### Novos (avisar o Jose)
- `pocaSangue` (animacoes.js) refeito com `blood_floor_*` do jogo: volta para "a revisar" no catálogo.
- Take da estrada do EP38 (montado no `ep38.js`, só sprites do jogo) — não é `estrada()` do `cenarios.js`; falta sprite de faixa (`street_trafficlines_01_26/_30`): pedir/extrair.
- Sons usados pela 1ª vez no EP38: `vehicle_skid`, `animal_cow_vocal_stressed_01`; `VehicleCrash1` (já no catálogo, a revisar).
- `hitFx` (engine) no atropelamento.
- Do jogo, ainda sem aprovação: gancho `crafted_04_120`, `Cow_OnHook`, `Cow_Dead`, `Cow_Skeleton` (Butchered), ícones `Item_*_Dead`.
- Música `work_fast` ainda não aprovada.
- Catálogo: `catalogo_aviso.py --aprovados` sem chave (0 itens); no `catalogo.json` os 510 itens estão "a revisar": nada aprovado para reusar.
