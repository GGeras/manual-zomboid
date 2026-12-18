# Catálogo: o que ainda falta do jogo (frentes)

Medido em 15/12 nos arquivos do jogo (`media/`, build Steam 26486631) contra o `catalogo.json` (6179 itens).
Cada frente = 1 PR, na ordem abaixo (importância × ter malha 3D). Regra 14: malha e textura do jogo; regra 16: todo item tem que funcionar na Sandbox.
Etapas registradas em `pipeline/pz/buscar_todos.py` (`--listar`; "sem script" = a fazer).

## Ciclo de cada frente
1. `git fetch` + merge da main; branch `claude/catalogo-<frente>`.
2. Script da frente (de `projeto/`, com o `media` do jogo); só acrescenta, aprovado nunca é tocado.
3. `python pipeline/catalogo.py --gerar`; item novo de ação/efeito/clima entra em `IDS` do `catalogo-prev.js`.
4. Campo `cena` (`como` + `em: video, sandbox`): conferir com `node pipeline/shot.mjs "cena.html?ids=<id>"`.
5. `python pipeline/pz/checar_itens.py` (tamanho, eixo, chão) → `ferramentas\catalogo.bat <ids>` → `catalogo_central.py --previas`.
6. `validar.py` 0 erro, CHANGELOG, PR. O Jose aprova na Central.

## Frentes com 3D (prioridade)

| # | Frente (etapa) | No jogo | No catálogo | Falta | Fonte no jogo | Script | Entra como |
|---|---|---|---|---|---|---|---|
| 1 | **Zumbi: clipes** (`clipes-zumbi`) | 185 | 26 | ~160 | `anims_X/Zombie` | `add_clips.py` (linhas no `lista.json`) | `animacao.z_*` |
| 2 | **Cadáveres e carcaças** (`carcacas`) | 84 malhas | 11 | ~73 | `models_X/Skinned` (raiz) + `textures/Body` (`*_Rotting`, `*_Butchered`, `*Skeleton`) | novo `add_carcacas.py` | `objeto.corpo_*`, `animal.*_carcaca` |
| 3 | **Ferimento, curativo, sangue e dano no corpo** (`corpo-marcas`) | 60 + 34 + 74 + 22 máscaras | 0 | ~190 | `clothing/clothingItems` (Wound_*, Bandage_*, ZedDmg_*: só textura sobre o corpo) + `textures/BloodTextures` | novo `add_marcas.py` + camada no `pz.js` | `efeito.marca_*` no personagem/zumbi |
| 4 | **Sobrevivente: clipes** (`clipes-sobrevivente`) | 1673 | 127 | por família (abaixo) | `anims_X/Bob` (+ `DraggingBwd`, `Kate`) | `add_clips.py` | `animacao.s_*` |
| 5 | **Zumbis por traje do jogo** (`zumbis-trajes`) | 239 trajes | 16 | ~40 úteis | `clothing/clothing.xml` (outfits) | novo `add_zumbis.py` → `PZ.ZUMBIS` | `zumbi.*` |
| 6 | **Cabelos e barbas** (`cabelos`) | 126 + 9 | 21 + 1 | ~110 | `models_X/Skinned/Hair`, `Beards`, `hairStyles/*.xml` | novo `add_cabelos.py` | `modelo.cabelo_*`, `modelo.barba_*` |
| 7 | **Armas: clarão e traçante** (`fx-tiro`) | 16 malhas + 8 efeitos | 1 (genérico) | 24 | `models_X/weapons/firearm/fx`, `media/effects` | novo `add_fx.py` | `efeito.clarao_*`, `efeito.tracante_*` |
| 8 | **Animais: clipes que faltam** (`animais`) | Chicken 46, Cow 43, Deer 50, DeerDead 47, Sheep 59, Pig 32 | 13–18 por bicho | ~150 | `anims_X/<bicho>` | `add_animais.py` | `animacao.<bicho>_*` |
| 9 | **Itens que sobraram** (`objetos`) | ~1100 com `WorldStaticModel` | maioria | ~160 | sementes (56), recordação (62), lixo de papel (25), maquiagem (9), mapa dobrado (1 malha), avulsos (15) | `add_itens.py` | `objeto.*` |
| 10 | **Malhas de `WorldItems` sem item** (`worlditems`) | 1622 + 217 | ~955 por nome | conferir | `models_X/WorldItems` (pedras, cristais, cabeças de ferramenta, peças) | `add_worlditems.py` | `objeto.*` |
| 11 | **Armas na mão** (`objetos`) | 479 | 131 por nome | conferir | `models_X/weapons/1handed, 2handed, firearm, parts` | `add_itens.py` (WeaponSprite) | `objeto.w_*` |
| 12 | **IsoObject fixos** (`isofixos`) | 63 | 37 | 26 | portas duplas, portão baixo, lavanderia, carpintaria | `add_isofixos.py` | `cenario.*` |
| 13 | **Veículos** (`veiculos`) | 146 arquivos | 108 | conferir | `models_X/vehicles` (luzes e peças são apoio, não veículo) | `add_veiculos.py --listar` | `veiculo.*` |

"conferir" = a contagem é por nome de arquivo e o catálogo usa o id do item; o script da frente dá o número certo ao rodar.

### Frente 1: famílias de clipe do zumbi (o que cada uma mostra)
- Rastejante: `Crawl`, `Crawl02*`, `CrawlIdle`, `CrawlLunge`, `CrawlTurn*`, `CrawlUnder`, `CrawlHitReact`, `DeadToCrawl`, `FloorFrontToCrawl`.
- Levantar e fingir de morto: `GetUp`, `GetUpFront`, `OnKnees`, `DeadAgainstWall`, `IdleAgainstWall`.
- Porta, janela e cerca: `Door`, `DoorBang`, `DoorClaw`, `DoorShoulder`, `FenceClaw`, `ClimbFence`, `ClimbLowWall`, `ClimbWindow*`.
- Comendo: `IdleEating`, `IdleToEating`, `EatingToIdle`.
- Corredor: `Sprint` (5).
- Tiro: `Shot*` (cabeça, peito, barriga, ombro, perna; passo, cambalear, cair).
- Empurrão: `ShoveStagger*`, `PushedFwd*`.

### Frente 4: famílias do sobrevivente (trazer por família, não os 1673)
| Família | Clipes | Tema |
|---|---|---|
| Furtivo: `IdleSneak`, `WalkSneak`, `RunSneak`, `*LowSneak`, `Stealth` | ~100 | furtividade |
| Mancar: `Walk/Run*LimpL/R`, `WalkSlow` | ~36 | ferimento, cansaço |
| Cerca, janela, escada: `VaultOver`, `ClimbFence`, `Ladder` | ~52 | fuga |
| Queda: `FallIdle*`, `FallLanding`, `ScrambleFloor*` | ~50 | altura, tropeço |
| Mordida: `BiteReact`, `BiteReactBehind`, `BiteDefend` | ~29 | agarrão |
| Arma de fogo: `Reload`, `IdleAim*`, `AttackHandgun/Rifle`, `Equip` | ~70 | tiro |
| Corpo a corpo: `AttackKnife01`, `Attack1Hand01`, `Crowbar`, `AttackFloorStamp` | ~40 | combate |
| Arrastar corpo: `DraggingBwd/*` | 36 (4 no catálogo) | cadáver |
| Pesca: `FishingPull`, `SitFishingPull` | 54 | pesca |
| Sentado e chão: `SitGround`, `Seated`, `SatChair`, `GetInBed` | ~107 | descanso, sono |
| Trabalho: `Dig`, `Milking`, `IdleFill`, `IdlePour` | ~32 | horta, animais, água |
| Gestos: `Emote`, `Signal` | 46 | multiplayer |

## Sem 3D: só mapas (Bruno, 15/12)
| Frente (etapa) | No jogo | Fonte | Entra como |
|---|---|---|---|
| **Mapas** (`mapas`) | 15 itens (Louisville 1–9, March Ridge, Muldraugh, Riverside, Rosewood, West Point, mapa em branco) + 12 cidades em `media/maps` | `ui/LootableMaps` (100 símbolos), `textures/worldMap` (67), `maps/<cidade>/worldmap.xml`, `lua/client/ISUI/Maps` | `tela.mapa_<cidade>` (réplica da tela do mapa, regra 4) + 1 `objeto.map` (malha do mapa dobrado, vem na frente 9) |

Ficam de fora: livros, revistas, tintas e maquiagem. Móveis do jogo (329 itens `Furniture`) e armadilhas (6) são sprites: já seguem a etapa `moveis`.

## Mais o que vale buscar (fora de item)
| O quê | No jogo | No catálogo | Por quê |
|---|---|---|---|
| **Sons** | 3595 eventos, 684 arquivos em `media/sound` | 223 | regra 1: som fiel; faltam famílias inteiras |
| **Música** | 39 faixas (`media/music`) | conferir | regra 2 |
| **Telas e ícones de interface** | 1539 arquivos em `media/ui` | 9 telas | réplica de tela sem print (regra 4) |
| **Coleta** | `textures/Foraging` (55: ícones de busca, guia) | 0 | tela do modo de busca |
| **Pedaços de sangue** | `media/gibs` (6) | 0 | efeito de golpe do jogo |
| **Clima do jogo** | vento, tempestade, incêndio | 15 (os 3 entraram em 18/12) | cena de clima e de fogo |
| **Vídeos das cidades** | 115 `.bik` em `media/videos` | 0 | só referência de lugar; conferir se dá para usar |
| **Rádio e TV** | `media/radio/RadioData.xml` | 0 | é fato, não elemento: vai por `info-validada/`, não pelo catálogo |

## Estado em 15/12 (fim da sessão): o que ficou por fazer
Feito e ligado ao catálogo (com prévia): clipes de zumbi (165) e do sobrevivente (1554) em lotes sob demanda (`assets/pz/clips`, `PZ.addClips`, `add_clips_lote.py`).

Script e arquivos prontos, **sem conferência e sem ligação** (não aparecem no catálogo nem entram em cena):
| Frente | Script | Saída | Falta |
|---|---|---|---|
| Clipes de animais (27) | `add_clips_animais.py` | `clips/a_*.js`, `_index_animais.js` | `pz.js` ler o 2º índice; `catalogo.py` criar `animacao.*`; prévia |
| Cadáveres e carcaças | `add_carcacas.py` | `itens/Carcaca.js` | conferir; `catalogo.py` (`objeto.corpo_*`); cena |
| Ferimento, curativo, sangue | `add_marcas.py` | `assets/pz/marcas`, `extra/marcas.js` | conferir; ligar no `pz.js`; item `efeito.marca_*` |
| Zumbis por traje | `add_zumbis.py` | `assets/pz/zumbis`, `extra/zumbis.js` | conferir quantos montam; `zumbi.*` no catálogo |
| Cabelos e barbas | `add_cabelos.py` | `itens/Cabelo.js`, `pz/cabelos.js` | conferente não rodou; `pz.js` aceitar o estilo; `modelo.cabelo_*` |
| Clarão, traçante, pedaços de sangue | `add_fx.py` | `itens/Fx.js`, `pz/fx`, `extra/fx.js` | conferir; `efeito.*` no catálogo e em `IDS` |
| Objetos avulsos, mapa dobrado, maquiagem | `add_avulsos.py`, `add_itens.py` (mudado) | `itens/Avulso.js`, `Appearance.js`, `Cartography.js` + lotes mexidos | conferir tamanho/eixo (`checar_itens.py`); armas na mão, IsoObject e veículos não confirmados |
| Interface | `add_ui.py` | `assets/ui-jogo/<tela>` | inventário escrito; itens `tela.*` |
| Música e sons | `add_musica.py`, `add_sons_lote.py`, `fsbbank.py` | `assets/musica-jogo`, `assets/sfx` | conferir duplicados; `som.*`/`musica.*` |
| Clima: vento, tempestade, incêndio | `add_clima.py` | `assets/clima`, `extra/clima2.js` | ligado em 18/12 (catálogo, prévia, Sandbox, `cena.js`) |

**18/12 (Bruno): ligadas à cena e à Sandbox** (campo `cena`, `cena.js`, figuras da Sandbox): zumbis por traje (409), marcas no corpo (192; o sangue na arma fica na arma) e cabelos e barbas do lote Cabelo (87). Falta só gerar e subir as figuras (`node pipeline/figuras.mjs --sem-clipes <ids>` e `python ../plataforma/scripts/sandbox_modelos.py`) e o Jose aprovar.

**18/12 (Bruno): frentes 4-6** ligadas: varais de secagem (328), marcas de parede (240) e clarão/traçante (23, sobrevivente atirando). Ficam fora: 3 efeitos de tiro sem arma no jogo.

**18/12 (Bruno): frentes 7-9.** Clima: `clima.vento`, `clima.tempestade` e `clima.incendio` (extra/clima2.js) no catálogo, na prévia e no clima da cena (Sandbox e `cena.js`). Texturas: a paleta da Sandbox relida das aprovadas (+14 chãos e +51 paredes do jogo; 46 texturas ganham `cena` piso/parede); telhados, molduras de janela, meio-fio, faixas e tapetes não fecham o ladrilho e ficam só como textura; as 13 folhas `cenario.sprites_*` são referência, não peça. Árvores em caixas nas 11 espécies (XL/XXL, `arvores3d.py`).

Também falta: tirar as páginas `teste_*.html/js` depois de ligar cada frente; marcar as etapas em `buscar_todos.py`; mapas (pausado pelo Bruno).
