# Kit do vídeo longo 16:9

Só a parte técnica. Regras de conteúdo (história, modal, câmera, publicação): `canal/longo/`.
Primeiro vídeo feito com ele: `comida` ("O caminho da comida"). Ponto de partida: `modelo` (3 tomadas, 1 modal, ~16 s).

## Um comando

```
ferramentas\longo.bat <id>                 rascunho: 854×480, 15 fps; portão só avisa
ferramentas\longo.bat <id> final           1920×1080, 60 fps; portão com erro para
```

| opção | efeito |
|---|---|
| `--so-conferir` | faz tudo até antes do render (voz, trilha, página e, se pedidas, colisões) |
| `--voz auto\|real\|provisoria` | `auto` (padrão): real se houver todos os `capNN.mp3` e o `palavras.json` |
| `--colisoes` / `--sem-colisoes` | colisões rodam no final; no rascunho só com `--colisoes` |
| `--tudo` | redesenha tudo (ver "Reaproveitamento") |

Variáveis: `SEM_GIT=1` (sem git fetch), `NOPAUSE=1` (não espera tecla), `PZ_TTS_MOTOR=piper`, `RENDER_JOBS`.
No Git Bash, depois de `source ferramentas/env.sh`: `python longo/longo.py <id> [rascunho|final]` (mesmas opções).

O comando **nunca** chama o ElevenLabs. Sem a voz real o vídeo sai com a voz provisória e o aviso diz isso.
Ele não troca de branch nem mescla: só avisa se a `origin/main` andou.

### Ordem das etapas e portões

| # | etapa | script | portão (erro) |
|---|---|---|---|
| 1 | roteiro | `ferramentas/roteiro_longo.py longo-<id>` | só se existir `roteiros/longo-<id>.md` |
| 2 | voz | `longo/voz_real.py` ou `longo/voz.py` | palavra da voz real que não bate com a fala |
| 3 | trilha e `.srt` | `longo/som.py` | fala citada no `som.json` que não existe |
| 4 | página | `longo/conferir.mjs` | item sem malha, ícone inexistente, nº de tomadas ≠ nº de falas, erro na montagem |
| 5 | colisões | `pipeline/colisoes.mjs` | personagem atravessa objeto, câmera tapada |
| 6 | render | `pipeline/render_par.py` | |
| 7 | retenção | `ferramentas/retencao_longo.py` | no final o vídeo sai, mas o comando termina com erro |

Saídas em `projeto/<saida>/` (padrão `out/longo/<id>/`): `rascunho.mp4`, `<nome_saida>-final.mp4`, `trilha.wav`, `<nome_saida>.srt`,
`colisoes.json`, `voz/`. Um final que já existe vai para `versoes/` antes de o novo tomar o nome.

## Vídeo novo

1. Em `projeto/`: `python longo/novo.py <id> "Título"` (copia o modelo; não sobrescreve). `<id>`: minúsculas, números e hífen.
2. `roteiros/longo-<id>.md` (o portão do roteiro explica o formato).
3. `audio/longo-<id>/falas.json` (lista de falas, **uma por tomada**) e `longo-<id>.caps.json` (capítulo de cada fala: 0 = abertura, 1, 2…).
4. `longo-<id>.js`: mapas, itens, objetos (`monta`), tomadas e capítulos.
5. `longo-<id>.som.json`: música, ambiente e sons.
6. `ferramentas\longo.bat <id> --so-conferir --colisoes` até não sobrar erro; depois `ferramentas\longo.bat <id>`.
7. Voz real: **uma pessoa** gera um mp3 por capítulo no ElevenLabs (com o SIM do dono) em `audio/longo-<id>/capNN.mp3`. O `voz_real.py` corta cada fala no silêncio e põe começo e fim de cada palavra onde há voz.
   Sem os tempos das palavras, gerar o `palavras.json` local: `python longo/alinhar_voz.py <id>` (python do `.venv-qwen`, Whisper já baixado).
8. `ferramentas\longo.bat <id> final`.

## O que é do kit (`projeto/longo/`)

| arquivo | faz |
|---|---|
| `motor.js` | `video(R)`: monta a página (mundo, personagem, painel, número grande, folhas 2D, câmera, `__seek`) |
| `modal.js` | painel por capítulo e número grande; a dica entra na palavra dita; cores `COR` |
| `ficha.js` · `selos.js` | ficha de dados e selo grande com o ícone do jogo (item, traço, profissão, aviso) na palavra dita |
| `dir.js` | figurinos (`ROUPAS`), rotina de gestos, planos de câmera, parede móvel, bichos |
| `look.js` | céu, luz, sombra, água, chuva, acabamento |
| `mundo.js` · `tex.js` | mapas da Sandbox em 3D (sem sprite isométrico) e texturas |
| `longo.css` | visual das modais |
| `longo.py` | o comando (etapas acima) |
| `novo.py` | cria um vídeo a partir do modelo |
| `comum.py` | lê o manifesto e os padrões |
| `voz.py` · `voz_real.py` · `alinhar_voz.py` · `palavras.py` | voz provisória, voz real, tempo das palavras |
| `som.py` | trilha e legenda a partir do `som.json` |
| `padrao.mjs` | piso da régua do saque (`canal/longo/padrao-saque.md`), conferido pelo `conferir.mjs` |
| `conferir.mjs` | abre a página, passa por todas as tomadas e reprova objeto no ar ou afundado |
| `luta.js` | coreografia: linha do tempo de clipes por corpo (golpe com reação), sangue e tranco de câmera |
| `interiores.js` | cômodos cheios com móveis do jogo (`preparaArte()` antes de `decora()`) e pátio de carros; `arte: true` no mapa dá a mesma arte aos móveis da Sandbox |
| `apocalipse.js` | cidade abandonada (mato, rachaduras, entulho, carros queimados, janelas pregadas) e um bicho por tomada, andando onde a câmera vê (passo pela distância) |
| `vivo.js` | planos automáticos (aberto primeiro, corte só em tomada longa), ator em ronda, item citado salta |
| `telhado.js` · `cidade.js` | telhado das casas do mapa (achadas pelas paredes); casas vizinhas e postes com fios ao fundo (`R.cidade`) |
| `contato.js` | sombra de contato em carro, móvel, objeto, pessoa e bicho (nada fica solto do chão) |
| `passo.js` · `golpes.mjs` | passada de cada clipe (o pé não desliza) e o quadro do contato; golpe e passo saem com o som do jogo no instante certo |
| `edicao.js` | edição por cima do quadro: tarja, zoom no golpe e no número, chicote na troca de lugar, clarão, vinheta de mordida, rebobinar e etiquetas nos objetos |

Do repo, também usados: `engine.js`, `pz.js`, `cenarios.js`, `colisao.js`, `pipeline/render_par.py`, `pipeline/colisoes.mjs`.

## O que é do vídeo (`projeto/`)

`longo-<id>.html` (moldura) · `.js` (dados) · `.json` (manifesto) · `.cfg.js` (`END`, escrito pela voz) · `.caps.json` · `.som.json` ·
`.tempos.json` e `.voz.json` (escritos pela voz) · `audio/longo-<id>/` (falas e voz).

### Manifesto `longo-<id>.json` (tudo opcional)

| campo | padrão |
|---|---|
| `titulo` | id |
| `falas` | `audio/longo-<id>/falas.json` |
| `narracao` | `audio/longo-<id>/narracao.mp3` |
| `voz_real` | `audio/longo-<id>` |
| `saida` · `nome_saida` | `out/longo/<id>` · `longo-<id>` |
| `pausas` | `{"nº da fala": segundos}`: tempo a mais depois da fala, para a explicação respirar |
| `espaco` | `{"nº da fala": {"palavras": [...], "min": s, "max": s}}`: na voz real, entre `min` e `max` s de uma palavra da lista à seguinte (lista de passos que o olho acompanha) |
| `respiro` | pausa entre falas; na voz real vale até 0,8 s |
| `alvo_s` | sem: respiro curto de 0,45 s; com: alonga o respiro (até 0,8 s) para chegar à duração |
| `caps`, `tempos`, `voz`, `cfg`, `som`, `pagina` | `longo-<id>.<...>` |

### `video(R)` em `longo-<id>.js`

| campo | o que é |
|---|---|
| `id` | igual ao nome do arquivo |
| `lugares` · `z0` | `{mapa: x}` no mundo (afastar 200 uns dos outros) |
| `mapas` | `[{nome, cena?, ajusta?, fora?, semMata?, origem?, pavimento?}]` (`pavimento: true` desenha asfalto, calçada, concreto, cascalho, carpete e azulejo); padrão `assets/sandbox/<nome>.cena.json` |
| `itens` · `tamanhos` · `clipes` | malhas do jogo usadas, tamanho em quadrados, animações extras |
| `monta()` | cria os objetos com `poe(chave, malha, mapa, i, j, {y, ry, lado})` ou `fixo(chave, objeto, clareira)`; devolve `{avulsos: [[objeto, tomada => bool]]}` |
| `antes()` | preparo antes dos itens (`PZ.addModelos` próprios) |
| `tomadas` | uma por fala (tabela abaixo) |
| `capitulos` | `[[nome, ícone]]`, índice = capítulo |
| `roupa(tm, cap)` ou `roupas {cap: nome}` | nome em `ROUPAS` de `dir.js`; padrão `tm.r`, chuva ou `horta` |
| `maos(h, {naMao, naMaoItem, vara, PZ})` | o que ele pode segurar; padrão pá, regador, faca, martelo, vara |
| `direcao {ampla(tm), semRosto(tm)}` | ajustes de plano |
| `zonas {mapa: [[x, z, raio]]}` · `flores {mapa: n}` | clareiras no mato e flores |
| `nos [[fotoId, nome]]` · `mapa {titulo, sub}` · `fotos [...]` | mapa de capítulos (capítulos 1..n abrem com 3,2 s dele) |
| `paginas {nome: fn}` · `imagens` · `fundos` · `orbita` · `noFundo` | páginas 2D desenhadas no canvas (usar `desenho`) e a câmera atrás delas |
| `duranteTomada(c)` · `vida(c)` | animação própria do vídeo; fogueira e vapor |

### Tomada

| campo | o que é |
|---|---|
| `l` · `h` · `ceu` · `rain` | mapa, hora, céu (`dia-limpo`, `amanhecer`, `entardecer`, `dia-nublado`, `chuva`, `noite-lua`), intensidade da chuva |
| `a` | ator: `fica([i, j], olha, clipe, {mao})` ou `vai([i, j], [i, j], {clip, ry, olha, mao})`; sem `a` = sem personagem |
| `c` | câmera: `[[rumo°, altura°, distância], [fim]]` |
| `al` | alvo: `['a', y]` (o personagem) ou `[[i, y, j]]`; dois pontos = a mira anda |
| `p` | chaves dos objetos em cena (ou `u => [...]`) |
| `n` | linhas do painel `[[ícone, rótulo, valor, cor, momento 0..1, barra?]]` |
| `g` | número grande `[valor, legenda, cor, momento, ícone?]` |
| `aponta` | etiquetas presas ao objeto `[[chave ou [i, altura, j], título, dado, entra 0..1, apagada?]]` |
| `rebobina` | `[primeira, última]` tomada: o mundo volta no tempo, com visual de fita |
| `folha` | `'mapa-todo'` ou o nome de uma página |
| `r` · `boia [i, j]` · `umPlano` | roupa só nesta tomada, boia e linha de pesca, sem troca de plano |

`som.json`: formato no topo de `som.py`.

## Reaproveitamento do render

O `render_par.py` guarda pedaços de 2 s e só redesenha o que mudou (impressão digital: câmera, luz, objetos, texturas, HTML).
A impressão **não** vê os pixels do canvas 2D das páginas, o CSS nem o acabamento de tela do `look.js`: mudou um deles, usar `--tudo`.

## Antes de mudar o kit

O kit monta vídeos já entregues. Ordem de criação dos objetos e das sementes muda a imagem. Antes e depois de mexer:
`node pipeline/impressao.mjs longo-comida.html out/imp.json --fps 60` e comparar `quadros` (0 diferentes = mesma imagem, salvo as três
exceções acima: nelas comparar fotos com `render.mjs --still`). Fotos do mesmo tempo só são comparáveis se tiradas na mesma ordem
(o rumo das borboletas depende do quadro anterior).

## Ainda presos ao vídeo `comida`

- Capa, teste A/B, story e Reels: `projeto/capas/longo-comida/` (textos, instantes do vídeo e cena próprios). Para outro vídeo, hoje é
  adaptar à mão.
- `ROUPAS` e a lista base de animações são as que o primeiro vídeo pediu; roupa nova entra em `dir.js`, animação em `clipes`.
- `comida` usa nomes antigos apontados pelo manifesto (`audio/ns900.json`, `audio/n900.mp3`, `audio/longo/`, `out/longo/`).
