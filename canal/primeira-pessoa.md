# Vídeos em primeira pessoa

Bruno, 10/12. Vídeos com a câmera nos olhos do sobrevivente, **separados** dos isométricos (aba **Câmeras** na Central), usando o **mesmo catálogo** (regras 14 e 16 do `CLAUDE.md` valem igual).

- A aba reúne os vídeos de câmera cinematográfica (Bruno, 10/12): **1ª pessoa, 3ª pessoa, câmera de longe e jogo de câmeras**. Os outros vídeos continuam isométricos.
- Roteiro: `camera:` no cabeçalho (`primeira-pessoa`, `terceira-pessoa`, `longe` ou `cinematografica`).
- Central: partes **Configurações** (padrão), Vídeos, Elementos, Pronto para usar. Configurações = catálogo dos pontos de vídeo 3D (`canal/video3d-pontos.json`: pergunta e definição de cada um). No site a pessoa escreve a definição ou o ajuste (vira anotação, categoria `camera`) e marca como definido. Claude: `python plataforma/scripts/catalogo_central.py --pendencias` mostra o que foi escrito; passar para o `video3d-pontos.json`, `catalogo.py --gerar` e `--resolver`. Ler os pontos antes de montar um vídeo 3D. Vídeos e cobertura: `plataforma/app/src/primeiraPessoa.ts`.
- Teste de referência: `projeto/teste-fp.html` + `teste-fp.js` (rascunho; não é episódio). Câmera = perspectiva trocada só na página, sem mudar o `engine.js`; olho no osso `Bip01_Head`; olhar com mola; céu em `projeto/ceus/ceu-suave.png` (suave, 1920×480 = largura do Reels; pixelado, filtro Nearest).
- Já testado e funcionando: sobrevivente (mão, manga, taco), picape, vaca, galinha, zumbi (andar, golpe, queda), céu 360°.

## Busca inicial (para o Claude do Jose)

Objetivo: para cada linha, (1) ver o que **já existe** no catálogo e funciona de perto; (2) listar o que **falta** e se o jogo tem malha/textura para criar (regra 14: malha do jogo primeiro).

Comandos: `python ferramentas/catalogo_aviso.py --aprovados <categoria>`; `python ferramentas/dados_jogo/buscar.py <nome>`; malhas em `media/models_X`, texturas em `media/textures`.

| # | elemento | categoria / ids | checar no catálogo (já existe, 10/12) | o que falta (jogo tem malha/textura?) |
|---|---|---|---|---|
| 1 | Corpo do sobrevivente | `modelo` (`PZ.SOBREVIVENTE`) | `modelo.M_body`, `M_jacket`, `M_hikingbag`, cabelos (41 aprovados); mão e manga testadas no `teste-fp` | nada do jogo: a textura do corpo no jogo já é 256×256 (`textures/Body/MaleBody01.png`), não existe versão em alta |
| 2 | Itens na mão | `acao.inHand*`, `acao.machadoNaMao`, `acao.swing` | `acao.inHand`, `inHandL`, `machadoNaMao`, `swing`, `hold`, `guard`; armas do jogo `objeto.w_bat`, `w_axe`, `w_knife`, `w_hammer`, `w_shovel`, `w_hoe`, `w_handgun`, `w_m9`, `w_shotgun`, `w_pump`… (14) | pega de perto só testada no taco; faca, armas de fogo e ferramentas: conferir pega (malha já é do jogo) |
| 3 | Clipes do sobrevivente | `animacao.s_*` | 92 clipes `s_*` (`s_walk`, `s_run`, `s_sprint`, `s_attackbat`, `s_attack2h`, `s_eatcan`, `s_eatbowl`, `s_drink`, `s_lootlow`, `s_climbwin`…); **novos**: `animacao.s_lootmid`, `s_loothigh` (pegar item a meia altura e no alto) | abrir porta: o jogo **não tem** clipe (a folha da porta é que gira → linha 8); arrombar porta com pé de cabra: **novos** `animacao.s_crowbar_l`, `s_crowbar_l_in/_loop/_ok/_fail` e `s_crowbar_r_in/_loop/_ok/_fail` (do jogo) |
| 4 | Objetos do mundo | `objeto` (1701) | 1701 `objeto.*` com malha e textura do jogo (`assets/pz/itens/`) | nada: item sem malha no jogo fica como ícone (`tela.item`) |
| 5 | Móveis | `movel` (19) | 19 aprovados, todos caixa 3D + sprite do jogo (`assets/tiles/orient.js`) | o jogo não tem malha de móvel (são sprites): fica caixa + sprite (regra 14). Exceção 3D no jogo: **nova** `movel.iso_lavanderia` (`appliances_laundry_P1_00.fbx`, `PZ.objetoIso('lavanderia')`) |
| 6 | Veículos | `veiculo` (234) | 234 malhas + skins do jogo | interior/painel: o jogo **não tem** malha nem textura de interior (`models_X/vehicles`, `textures/Vehicles`) |
| 7 | Chão | `cenario` | `cenario.sprites_pisos`, `sprites_rua`; `tiles.js` projeta o sprite no plano (certo de qualquer ângulo) | nada do jogo: piso é sprite (sem malha); a repetição já é feita por `C.chao` |
| 8 | Paredes/portas/janelas | `cenario` | `cenario.sprites_paredes`, `sprites_portasJanelas`; **novas**: 11 portas 3D do jogo `cenario.porta_*` (`PZ.porta`, abre na dobradiça) | parede e janela no jogo são só sprite (sem malha) |
| 9 | Telhados e cercas | `cenario` | `cenario.sprites_casa`, `sprites_construcao` | **novos**: 38 portões 3D do jogo `cenario.porta_cerca_<n>` (`fixtures_doors_fences_01_<n>.glb`, textura única do script; `await PZ.loadIso()`); telhado é sprite |
| 10 | Árvores e arbustos | `cenario` | `cenario.sprites_arvores`, `sprites_plantas`, `objeto.arvore`, `ARBUSTO`, `arbustoFruta` | o jogo só tem sprite: em 1ª pessoa ficam em pé girando para a câmera, com as árvores XL do B42 (`modoFP`) |
| 11 | Céu | `clima` | `projeto/ceus/ceu-suave.png` (1 céu) | o jogo não tem textura de céu (desenha por cor): variações por hora = cor + `clima.*` |
| 12 | Zumbis | `zumbi` (16) | `zumbi.00`–`zumbi.15` | mais roupas: o jogo tem 409 peças/trajes em `media/clothing/clothing.xml` |
| 13 | Animais | `animal` (49) + `animacao.*` | 49 animais, todos com clipe (touro, javali e corça usam os de vaca, porco e cervo, como no jogo); `animal.cowskel` é estático | nada |
| 14 | Efeitos | `efeito` (12) | `efeito.hitFx`, `burst`, `puff`, `swoosh`, `luz_*` (12); `hitFx` e `burst` usados de perto no `teste-fp` | sangue/golpe de perto: conferir escala no take |
| 15 | Clima | `clima` (12) | `clima.rain`, `chuvaChao`, `pocas`, `neblina`, `neve`, `nevada`… (12) | chuva e neblina vistas de frente: não testadas (texturas do jogo em `assets/weather/`) |

Busca feita em 10/12 (Claude do Jose). Números entre parênteses = aprovados em 10/12. Itens novos pelo pipeline (regra 14): portas 3D `projeto/pipeline/pz/add_portas.py` (`PZ.porta('<chave>')`, `PZ.PORTAS_3D`) e clipes `s_lootmid`/`s_loothigh` (`add_clips.py`); os dois estão "a revisar" no catálogo. Prévias: `projeto/teste-fp.js` (porta de madeira abrindo na calçada) e `projeto/teste-fp-elementos.js` (portões, portas, lavanderia e arrombar com o pé de cabra do jogo, `objeto.w_crowbar`). Cenário do jogo em 1ª pessoa: `modoFP` de `tiles.js` (ver `projeto/assets/tiles/README.md`), exemplo `projeto/teste-fp-cenario.js`.
