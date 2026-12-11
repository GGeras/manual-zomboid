# Sobras das frentes "mega" (anotado em 10/12)

As frentes "mega" (revisão de elementos por família, 08/12) deixaram trabalho **sem commit** em `C:\Projetos\mz-*`, no PC do Bruno.
Não chegou na main. Está salvo nas branches de backup abaixo, uma por frente.

**Concluído em 11/12 (noite):** cenários e objetos também entraram na main: 28 `textura.*` (das 35: 7 saíram porque os `cenario.base_*` já cobrem os mesmos sprites) e os 8 objetos (`add_itens.py` da main com o que faltava; a reescrita da branch, com outra escala para todos os objetos, **não** entrou). Ficaram de fora, de propósito: mudanças da branch em `engine.js`, `sets.js`, `cenarios.js` e `tiles.js` (`telhado`) e os PNGs de `assets/clima` e `assets/fx` (a main já tem neblina, raio e fogo). As 5 branches `claude/sobra-mega-*` e as pastas `C:\Projetos\mz-*` das frentes podem ser apagadas. Prévias feitas em 11/12 (20:29): 1224 renderizadas e 1288 enviadas; `catalogo_central.py --conferir` = 4653 itens com prévia, 0 pendência. **Frente mega encerrada.**

**Retomado em 11/12:** móveis (1539), animais (328) e vegetação (92) entraram na main = 1959 itens, todos `a revisar`. **Faltam só cenários e objetos** (antes dos cenários, comparar com os `cenario.base_*` de chão e parede, que a main ganhou em 11/12) (as branches e pastas das três frentes retomadas podem ser apagadas depois de conferir a revisão).

- Portas dos móveis usam `assets/pz/portas_moveis.js` (o `portas.js` da main é o do `add_portas.py`, formato próprio).
- Itens do `orient.js` mantêm a prévia antiga (`movelManual`); os de `moveis.js` usam `movelJogo` (`catalogo-prev.js`).
- A ver na revisão: sofá de 2 ladrilhos (`movel.furniture_seating_indoor_03_33`) com fresta no encosto.

| frente | branch de backup | itens novos | o que é |
|---|---|---|---|
| móveis | `claude/sobra-mega-moveis` | **1539** `movel.*` | Sprites de móvel do jogo (decoração de parede, restaurante, tapetes, comunidade, crafted, assentos, lixo, luminárias, comércio…) como caixa 3D com o sprite. Também `portas3d.js` + `assets/pz/portas.js` (portas), `add_moveis.py` e `glbparse.py`. |
| animais | `claude/sobra-mega-animais` | **328** (126 `animal.*` + 202 `animacao.*`) | Variantes do jogo (sem cabeça, podre, esqueleto) de boi, vaca, bezerro, porco etc., e clipes `*_idle*` de todos os bichos (galinha, ovelha, coelho, peru, gatinho…), via `add_animais.py`. |
| vegetação | `claude/sobra-mega-vegetacao` | **92** `vegetacao.*` | Plantio por cultura (`plantio_Barley`, `Basil`, `BellPepper`…), arbustos e secagem. `add_vegetacao.py` e `vegetacao.js`. |
| cenários | `claude/sobra-mega-cenarios` | **35** `textura.*` | Texturas de chão e parede do jogo (areia, gramas, terra, argila, telhados, parede comercial), PNGs de nuvem e neblina (`assets/clima`), fx. |
| objetos | `claude/sobra-mega-objetos` | **8** `objeto.*` | Armas e itens com malha (katana, machete, fuzil, lança, mira, cinto ALICE, maçã podre, barbante). Também `add_itens.py`/`fbxbin.py` mais completos e ~20 famílias de itens novas em `assets/pz/itens/` (Accessory, Appearance, Cartography…, ~100 MB). |

**Total: cerca de 2000 itens**, em média ~400 por frente. Móveis concentra 3/4 do total; tirando móveis, a média é ~115 por frente.

## Como retomar (uma frente por vez)
- A base das branches é velha (`c9fb44b`, 32 commits atrás da main de 10/12). Não fazer merge direto.
  `catalogo.py`, `catalogo-prev.js` e `catalogo.json` divergiram da main.
- Fazer a branch nova a partir de `origin/main`.
- Trazer da branch de backup só os scripts e assets da frente (`git checkout claude/sobra-mega-X -- <arquivos>`).
- Reaplicar à mão os trechos de `catalogo.py`/`catalogo-prev.js`.
- `catalogo.py --gerar` e `validar.py`, depois as prévias pelo `catalogo.bat`.
- Conferir antes de retomar:
  - **Móveis:** as famílias de sprites (`cenario.sprites_*`, 09/12) já cobrem parte. Evitar duplicar.
  - **Cenários:** a neblina e o raio já existem na main (`clima.neblina`, `cenario.raio`). Aproveitar só as texturas.
- Em toda a lista de "itens novos" acima já foi descontado o ruído comum às 5 frentes (16 ids que a main renomeou ou tirou).

Depois de retomada e mesclada, apagar a branch de backup e a pasta `C:\Projetos\mz-*`.
