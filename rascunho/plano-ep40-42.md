# Plano EP 40–42 — arco "do material à proteção" (rascunho, 08/12/2026)

Status: rascunho aprovado pelo Jose no arco (08/12). Nenhum fato validado ainda; nada abaixo vai a vídeo antes de virar linha em `info-validada/` com id e fonte (código do jogo manda).

## Arco
Fecha o ciclo de ofícios dos EP34–39 (sementes → conservas → armadilhas → costura → abate → couro): o jogador já tem pele, tiras e linha; agora ganha metal, barro/vidro e junta tudo em proteção.

| EP | Tema | Ideia-guia | Dependência |
|---|---|---|---|
| 40 | Ferraria | Da sucata à barra, e da barra à ferramenta | Retoma a raspadeira de metal (Ferraria 3) do EP39 |
| 41 | Cerâmica e vidro | Forno, molde e cadinho: o que sai do barro e da areia | A bigorna fundida e o vidro fundido pedem cadinho e molde de cerâmica |
| 42 | Armadura completa | Costura + couro + metal: quanto cada peça segura | Usa EP37 (costura), EP39 (couro), EP40 (ferraria) |

Ordem fixa: 40 → 41 → 42 (o 42 cita os dois anteriores). Se faltar fato no 41, fundir com o 40 ou trocar por "melhor mochila" (`bolsas.md`).

## Dados já localizados (`referencias/dados-do-jogo/receitas.md`, ainda NÃO validados)
- **EP40 · Blacksmithing:** `ForgeScrapIntoChunk` / `ForgeScrapIntoBarQuarter` (sucata → pedaço, Ferraria 0, 2 carvão), `Forge_Bar_From_Chunk` (4 pedaços + 4 carvão, XP Ferraria 10), `ForgeBarIntoHalves`, `ForgeBarIntoRod`, `ExtractIronFromBloom`, `CastBlacksmithAnvil` (molde de cerâmica + cadinho com ferro + 10 carvão). Ferramentas: martelo, tenazes (`tongs`/`crudetongs`), carvão.
- **EP41 · Pottery e Glassmaking:** argila + saco de areia → cadinho (`MakeCeramicCrucible`, Cerâmica 1); item "não queimado" vai ao fogo (`Fire*`, 20 de tempo, `startfire` + lenha/carvão); `MeltSand` / `MeltGlass` (cadinho pequeno + tenazes + areia ou 6 vidros quebrados); sopro: `MakeGlassBottle` (Vidro 3), `MakeGlassJar` (5), `MakeDrinkingGlass` (2), `MakeLanternGlass` (7), `MakeMirror` (4, + chapa de aço), `MakeGlassPanel` (molde de chapa). Tubo de sopro: `MakeGlassBlowingPipe` (Cerâmica 2).
- **EP42 · Armor:** `Forge_Body_Armor` (Ferraria 6 + Costura 3; 17 carvão, 8 chapas pequenas, 6 tiras de couro, 4 fivelas), `Forge_CoatOfPlates` (Ferraria 8 + Costura 4), `Forge_Metal_Helmet`, `Forge_Gorget`, `Assemble_*` (caneleira, coxa, antebraço, ombro). Defesa por peça em `roupas.md` (mordida/arranhão, peso, desconforto, velocidade de corrida).
- Ligação com o EP39: jaqueta de couro 10/20, luvas 15/30, calça 20/40 (já validado em `couro.md`).

## Regras de produção (valem para os três)
1. Fatos → `info-validada/<tema>.md` (ids `fer-`, `cer-`, `arm-`), conferidos no `projectzomboid.jar`/`media`; se contradizer wiki, vale o código e vai no vídeo.
2. Catálogo antes de qualquer elemento (`python ferramentas/catalogo_aviso.py --aprovados` + `projeto/catalogo/catalogo.json`), sem perguntar. Malha original `.x/.fbx` + textura do jogo; móvel/eletro sem malha = caixa 3D com sprite do jogo. Novos → lista "avisar o Jose".
3. Sem cfg/js de episódio antigo como modelo; partir de `canal/processo/11-regras-roteiro-e-pipeline.md`, `modelo-roteiro.md`, `engine.js`, `cenarios.js`, `ep-core.js`, `animacoes.js`.
4. Abertura = mesmo take do canal (`aberturaZumbi`), nunca o cenário do episódio.
5. Gancho de surpresa ou perda concreta; proibido "5 regras" / "aperta X". Duração = o que o tema pede. Só números de `info-validada/`.
6. Entrega: `.bat` de um clique (`ferramentas\previa.bat NN`) para o Jose renderizar; inspeção `node pipeline/inspect.mjs NN` com 0 avisos antes.
7. Lugar de gravação novo (forja, forno) vai para `canal/lugares-de-gravacao.md`; reaproveitar o pátio do couro (EP39) onde couber.

## Esboço por episódio (ganchos ainda candidatos)
- **EP40 Ferraria.** Gancho (perda concreta): "Sucata de ferro não vira nada sem carvão." Estrutura: o que é preciso (forja/fogo, martelo, tenazes, carvão) · sucata → pedaço → barra · barra → meia barra/haste/aro · níveis de Ferraria · o que a raspadeira de metal do EP39 pede · fecho com pergunta. Visual: forja no pátio, brasa, faíscas, barra avermelhada, painel de nível.
- **EP41 Cerâmica e vidro.** Gancho (surpresa): "O vidro quebrado da rua é matéria-prima." Estrutura: argila + areia → peça crua · queimar no fogo (não queimado ≠ pronto) · cadinho · fundir areia ou vidro quebrado · sopro (tubo, pinça) · o que sai (garrafa, pote, copo, lanterna, espelho, vidraça) · níveis. Visual: bancada de barro, fogueira/forno, cadinho brilhando, peças em cartões.
- **EP42 Armadura completa.** Gancho (surpresa/perda): a peça mais pesada nem sempre é a que mais protege (conferir com `roupas.md`). Estrutura: o que cada material segura (couro EP39 → metal) · peças forjadas e requisitos duplos (Ferraria + Costura) · painel mordida × arranhão × peso × desconforto × velocidade · montagem do conjunto · fecho. Visual: personagem vestindo peça por peça, painel de defesa; zumbi mordendo no fim (como no EP15).

## Pendências antes de escrever roteiro
- Validar cada fato no jar/`media` (os números acima vêm de `receitas.md`/`roupas.md`, dado bruto).
- Conferir se o status "aprovado" dos elementos precisa da Central (login GitHub); sem acesso, usar o inventário do `catalogo.json` e avisar no fim.
- Nomes PT-BR de tela: só os de `nomes-ptbr.md` (acrescentar o que faltar com fonte).
- Música dos três: ainda sem aprovação do Jose (`canal/musicas-aprovacao.md`).
- Local de trabalho: a pasta principal está na branch `bruno/ep38` com arquivos soltos; decidir pasta/worktree própria por episódio antes de criar `ep40.*`.
