# assets/tiles — sprites ORIGINAIS do Project Zomboid (B42.22)

Extraídos de `media/texturepacks/Tiles2x.pack`, `Tiles2x.floor.pack`, `JumboTrees2x.pack` e `JumboTreesBigs2x.pack` com `pipeline/pz/unpack.py`.
Só ficam aqui os sprites que os episódios e a abertura do site (lista `TILES` em `site/scripts/gerar-zumbis.mjs`) usam (lista: `node pipeline/pz/tiles_usados.mjs 16 17 18 19`).
`meta.js` (retângulo opaco de cada sprite) é gerado por `python pipeline/pz/tiles_meta.py projeto/assets/tiles` — não editar à mão.

Para adicionar um sprite novo:
1. `python pipeline/pz/unpack.py "<jogo>/media/texturepacks/Tiles2x.pack" saida/ prefixo_do_sprite` (ou `Tiles2x.floor.pack` para pisos);
2. copie só os PNG que vai usar para esta pasta;
3. rode `tiles_meta.py` de novo.

Como são usados: `tiles.js` pinta cada sprite numa forma 3D simples (parede, caixa, chão) com a projeção da câmera do engine,
que é a mesma do jogo (2:1, 30°). Assim o cenário fica igual ao do jogo e o personagem 3D entra na frente/atrás certo.

## 4 lados dos móveis
`giros.js` (gerado por `python pipeline/pz/tiles_giros.py`) dá, para cada móvel do catálogo, os sprites `[S, E, N, W]` pela propriedade `Facing` da definição do jogo e extrai os que faltam. O `cena.js` (vídeo, câmera do jogo) troca o desenho com o giro. A Sandbox usa `moveis3d.json` (`python pipeline/pz/moveis3d.py`): caixas no formato da peça, cada face com a textura do desenho que a vê de frente; o que nenhum desenho mostra fica cinza. Mesas de centro e alta só têm S e E no jogo.

## Árvores grandes (`*JUMBO*`, 384×512)
As árvores de `Tiles2x.pack` (`e_redmaple_1_15` etc.) são cortadas no topo do ladrilho: no jogo, árvore grande é desenhada com o `JumboTrees2x.pack`.
Cada JUMBO tem a mesma âncora do ladrilho normal (centro x = 192, base do ladrilho y = 480), então `placa()` funciona igual.
Tronco + copa: o par é o mesmo índice de tamanho (`_1` tronco grande + `_5`/`_7` copa grande; `_0` + `_4`/`_6` pequenos). Pinheiros (`canadianhemlock`, `virginiapine`) já vêm inteiros.

## Árvores inteiras do B42 (`*JUMBOXL*`, 640×768) e 1ª pessoa (10/12)
`JumboTreesBigs2x.pack` traz cada árvore inteira (tronco + copa num desenho só), mesma âncora (centro x, base = h − 32).
Variantes de folhosas: `_3`/`_9` verão, `_4`/`_10` laranja, `_5`/`_11` vermelho, `_0`/`_6` galhos, `_1`/`_7` com neve, `_12`–`_16` tocos.
Pinheiros (`canadianhemlock`, `virginiapine`): `_0`/`_6` verdes, `_1`/`_7` com neve.
`Tiles2x.floor.pack` tem os mesmos pisos de `Tiles2x.pack` (idênticos, só isométricos): o jogo não tem textura plana de piso.

**1ª pessoa**: `modoFP(true)` (de `tiles.js`) antes de montar a cena, e `fpCamera(cam)` a cada quadro. Parede vira caixa fina com o mesmo sprite
(vão de porta do desenho continua vazado), placa e vegetação ficam em pé girando no eixo vertical, móvel perde o desenho inteiro feito para a
câmera do jogo, textura ganha mipmap e pixel nítido. `arvore()` usa as árvores XL; `casaFora(..., { vao: i, porta3d: 'casa_se', fechada: true })`
põe a parede com vão do jogo (`walls_exterior_house_01_43` siding / `_15` tijolo) e a porta 3D encaixada. Exemplo: `projeto/teste-fp-cenario.js`.
