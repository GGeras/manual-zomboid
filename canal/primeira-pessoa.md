# Vídeos em primeira pessoa

Bruno, 10/12. Vídeos com a câmera nos olhos do sobrevivente, **separados** dos isométricos (aba **Primeira pessoa** na Central), usando o **mesmo catálogo** (regras 14 e 16 do `CLAUDE.md` valem igual).

- Roteiro em 1ª pessoa: `camera: primeira-pessoa` no cabeçalho.
- Teste de referência: `projeto/teste-fp.html` + `teste-fp.js` (rascunho; não é episódio). Câmera = perspectiva trocada só na página, sem mudar o `engine.js`; olho no osso `Bip01_Head`; olhar com mola; céu em `projeto/ceus/ceu-suave.png` (suave, 1920×480 = largura do Reels; pixelado, filtro Nearest).
- Já testado e funcionando: sobrevivente (mão, manga, taco), picape, vaca, galinha, zumbi (andar, golpe, queda), céu 360°.

## Busca inicial (para o Claude do Jose)

Objetivo: para cada linha, (1) ver o que **já existe** no catálogo e funciona de perto; (2) listar o que **falta** e se o jogo tem malha/textura para criar (regra 14: malha do jogo primeiro).

Comandos: `python ferramentas/catalogo_aviso.py --aprovados <categoria>`; `python ferramentas/dados_jogo/buscar.py <nome>`; malhas em `media/models_X`, texturas em `media/textures`.

| # | elemento | categoria / ids | checar no catálogo | o que falta (hipótese) |
|---|---|---|---|---|
| 1 | Corpo do sobrevivente | `modelo` (`PZ.SOBREVIVENTE`) | mãos e manga em close, sem buraco na malha | textura em alta perto da lente |
| 2 | Itens na mão | `acao.inHand*`, `acao.machadoNaMao`, `acao.swing` | pega e escala de taco, machado, faca, armas | itens sem pega definida |
| 3 | Clipes do sobrevivente | `animacao.s_*` | andar, correr, ataque, abrir porta, pegar item, comer | clipes de interação faltantes |
| 4 | Objetos do mundo | `objeto` (1701) | os mais usados nos roteiros, de perto | só ícone, sem malha |
| 5 | Móveis | `movel` (19) | quais são caixa + sprite | versão 3D (lado chapado aparece) |
| 6 | Veículos | `veiculo` (234) | interior/painel (vista do motorista) | interior, se o jogo tiver |
| 7 | Chão | `cenario` | piso do jogo em plano 3D | grama, asfalto, calçada, terra repetidos |
| 8 | Paredes/portas/janelas | `cenario` | sprites PAR da Sandbox | caixas 3D com a textura |
| 9 | Telhados e cercas | `cenario` | sprites de telhado/cerca | idem |
| 10 | Árvores e arbustos | `cenario` | sprite da árvore | planos cruzados |
| 11 | Céu | `clima` | `projeto/ceus/` | variações por hora do dia |
| 12 | Zumbis | `zumbi` (16) | rosto e roupa em close | variações de roupa |
| 13 | Animais | `animal` (49) + `animacao.*` | todos com clipe | animais sem clipe |
| 14 | Efeitos | `efeito` (12) | sangue/golpe na escala de perto | ajuste de escala |
| 15 | Clima | `clima` (12) | chuva/neblina vistas de frente | chuva em 1ª pessoa |

Resultado da busca: preencher as duas últimas colunas aqui (com id do catálogo) e abrir os itens novos pelo pipeline (`pipeline/pz/add_*.py`). Números entre parênteses = aprovados em 10/12.
