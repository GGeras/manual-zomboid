---
name: cinema-3d
description: Monta vídeos 3D cinematográficos do canal (curtas, histórias, trailers, qualquer vídeo com camera cinematografica) gastando pouco token — plano de tomadas em JSON, câmeras com nome, looks de cor de cinema, legenda animada medida no áudio, um comando de pós e conferência por número. Use ao criar ou ajustar um curta/história 3D ou quando o pedido falar em cinema, take cinematográfico, look, filtro de cinema, câmera de cinema.
---

# cinema-3d

Vídeo 3D do canal é cinema (Bruno, 13/12): filtro, cor de cinema e efeitos liberados; fps livre (24, 30 ou 60). Regras fixas: resolução
(rascunho 480p, final 1080×1920), brilho e volume dentro da faixa (`canal/video3d-pontos.json`), tudo do jogo e do catálogo (regras 14 e 16).
Exemplo completo: o curta "Perdido na mata" (`projeto/epperdido.*`).

## Antes de começar (ler só isto)
1. `canal/video3d-pontos.json`: os pontos da aba Câmeras (lente, cortes, clima, legenda, brilho, volume…). É a regra.
2. `roteiros/<curta>.md` com `nicho:` e `camera: cinematografica`; cenário pelo nicho (`python ferramentas/cenario_para.py "<nicho>"`).
3. Catálogo: `python ferramentas/catalogo_aviso.py --aprovados <categoria>`. Não ler `catalogo.json` nem código inteiro.
4. `canal/qualidade-de-take.md`: luz que dirige o olhar (1), objeto apoiado pela base (2), ação com sentido lógico (3), **transição fluida entre ações (3a)** e os portões antes da prévia (6). Valem em toda tomada.
Não copiar a cena de outro episódio como modelo: só a estrutura abaixo.

## Estrutura de um vídeo (arquivos em `projeto/`)
| arquivo | o que tem | quem escreve |
|---|---|---|
| `epX.plano.json` | planos (tempo, câmera, números), falas (texto, voz, início, layout da legenda), look, fps, saída | dados: ajuste = trocar um campo |
| `epX.js` | só o MUNDO: cenário, personagens e zumbis numa linha do tempo contínua (`mundo(f)`), luz, clima | código, uma vez |
| `epX.cfg.js` + `epX.html` | casca: `window.EP = {pz: true, visual…}; carregarPlano('epX.plano.json')`; html carrega `cinema/plano.js` antes do cfg | copiar a casca do `epperdido` |
| `epX.sfx.py` | trilha (sons do jogo no quadro de cada ação) lendo tempos e falas do plano | código |

No `epX.js`, as câmeras não são escritas à mão:
```js
import { criarCameras, takesDoPlano } from './cinema/cameras.js';
const CAM = criarCameras({ mundo, olhar, cabeca, semCabeca, ry: RY, treme: a => { TREME = a; }, zumbi: (f, i) => naTraj(trajetos()[i], f) });
run(takesDoPlano(window.PLANO, CAM, { preto: v => { PRETO.style.opacity = v; } }));
```

## Plano (`epX.plano.json`)
```json
{ "id": "x", "saida": "x", "html": "epx.html", "trilha": "epx.sfx.py", "audio": "out/x-sfx.wav",
  "fps": 24, "look": "chuva-fria", "fim": 39.4, "logo_fim": true,
  "vozes": { "a": {"estilo": "firme", "arquivo": "out/x-voz/{id}.wav"}, "b": {"estilo": "sussurro", "arquivo": "out/x-voz/{id}.wav"} },
  "planos": [ {"t": 0, "camera": "longe", "nota": "o que acontece"}, {"t": 3.8, "camera": "rosto", "dist": [1.6, 1.2]} ],
  "falas":  [ {"id": "a0", "voz": "a", "t": 1.0, "texto": "Quantos dias...?", "layout": "Quantos:n / DIAS...?:g"} ] }
```
- `t` de cada plano em s (o corte cai em T + 0,2 s). Parâmetro com `[início, fim]` anda ao longo do plano.
- `"preto": 45` no último plano escurece os últimos 45 quadros.

### Câmeras (`projeto/cinema/cameras.js`, padrão = o curta aprovado)
| nome | para quê | parâmetros principais (padrão) |
|---|---|---|
| `longe` | mapa/estabelecer o lugar; grua que sobe no fim | `dist` [24,11], `altura` [12.5,6.2], `lente` 46, `recuo` 0, `alvoY` (aceita [início, fim]), `rumo` (rad; direção fixa, null = atrás dele) |
| `lado` | 3ª pessoa baixa de lado (parado, sentado) | `lado` [2.4,1.9], `frente` 1.1, `lente` 38 |
| `frente` | 3ª pessoa de frente baixa (levantar, encarar) | `dist` [2.6,2.2], `altura` .45, `alvoY` [.6,1.2], `lente` 46 |
| `rosto` | close no rosto | `dist` [1.45,1.15], `lente` 38 |
| `medo` | fecha, lente fecha, tremor sobe aos poucos | `dist` [2.9,1.6], `lente` [44,34], `treme` [.004,.016] |
| `olhos` | 1ª pessoa parado/sentado | `pitch` -.42, `movimentos` [[quadro, duração, yaw, pitch]…], `lente` 74 |
| `andando` | 1ª pessoa andando (ombros e botas; com `pitch` ~-.34 vê os braços e a arma) | `pitch` -1.1, `balanco` .08, `lente` 86, `zumbi` (índice: o olhar vira para ele), `encara` .85, `desvio` 0 (rad; gira para a arma entrar no quadro) |
| `cima` | 3ª pessoa alta e inclinada, de trás e de lado (luta vista de cima) | `atras` 3.4, `lado` 1.8, `altura` 4.6, `frente` 1, `rumo` (rad), `giro` (inclina a imagem, rad), `lente` 44 |
| `zumbi` | pelos olhos de um zumbi | `zumbi` (índice), `lente` [40,32] |
| `fixo` | tripé num ponto do lugar, mirando o personagem (com `olho2`: travelling) | `olho` [x, altura, z] (mapa, com `k.ponto`), `alvoY`, `lente` 40 |
`k.olhar(olho, alvo, f, lente, mao, giro)`: `giro` gira a imagem (roll; também em `fixo`, `frente` e `rosto`, aceita [início, fim]). Arma na mão em 1ª pessoa: `pz.js` aceita `mix[6]` = tronco do clipe que sai (a guarda não pula na troca de clipe); esconder só `Bip01_Head` (o pescoço leva os ombros e os braços junto); `h.pz.tronco` = regex dos ossos que seguem o clipe de cima (padrão: do `Spine1` para cima). Olhar o céu: `h.olharY` (rad, + = para cima; só pescoço e cabeça, por cima do clipe). Plano com `dura` (s): a câmera termina o movimento e segura parada até o corte (respiro antes do preto). Arma de uma mão (chave, martelo, faca): clipes `s_idleaim1h`, `s_walkaim1h`, `s_attack1h`/`2`/`3` (1HDefault do jogo); taco é de duas mãos (`s_idlebat`/`s_attackbat`).
Personagem falando (o jogo não tem mandíbula): `projeto/epsite.js` pinta boca, piscada e sobrancelha na textura do rosto pelo volume da voz (`boca.json` do `epsite.sfx.py`) e gesticula por cima do clipe com `h.posClip` (conversa, braço elástico). Rascunho; vai para `animacoes.js` quando aprovado. Plano sem fala: `"marca"` no lugar de `"fala"`; fala com áudio pronto (trecho de TV, claque): `"audio"`, `"de"`/`"ate"` (boca e legenda só no trecho falado).
Câmera nova: só se nenhuma serve. Entra em `cameras.js` (nome + padrão) para o próximo vídeo usar.

### Looks (`python projeto/pipeline/cinema.py --looks`)
`chuva-fria` (chuva, sombras frias) · `noite` (azul, luzes quentes com halo) · `dia-quente` (sol, seco) · `por-do-sol` (fim de tarde: sombras azuladas, luz laranja com halo) · `lembranca` (flashback, pouca cor, grão) · `neutro` (só curva de celular).
Todos levam a curva de celular (brilho no padrão).
**Filtro por take** (Bruno 19/12: filtro único no vídeo todo apagava o rosto quando o ângulo mudava): look global leve (`noite-leve`, sem vinheta) + `"filtros"` com nome no plano e `"filtro": {"nome", "foco": [[x, y], ...]}` em cada plano (`pipeline/cinema.py`, `filtros_take`). `foco` = rosto na tela (0–1, de cima), medido no navegador projetando `Bip01_Head` com `__R.camP`; o filtro sobe a luz ali (`luz`, `raio`) e só escurece longe dele (`vinheta`); `rgb`/`sat` dão a cor do lugar. Nunca tom/vinheta global que escureça o assunto. Look novo: entrada em `projeto/cinema/looks.json` (fonte única: `cinema.py`, catálogo `filtro.<id>` e a Sandbox; copiar para `plataforma/app/src/sandbox/looks.json`). Escolher vendo: Central › Catálogo › Filtros de cinema (antes × depois) ou Sandbox › Cenário › Filtro de cinema.

### Roteiro com mapas da Sandbox
Pedido "implementar o roteiro 3D …": `python plataforma/scripts/sandbox_roteiro.py <id>` → `projeto/roteiros-3d/<titulo>/`. Ler `roteiro.md`; take N = `take-NN-*.cena.json` (montar com `projeto/cena.js`), na ordem. Não mudar o mapa sem pedir; ao terminar, `--status <id> feito`.

### Céu 360° (`projeto/ceu.js`)
O jogo não tem céu: céu pintado em código (equirretangular, sem arquivo baixado). `dia-limpo` · `dia-nublado` · `chuva` · `entardecer` · `amanhecer` · `noite-lua` · `noite-escura`.
No `epX.js`: `import { aplicarCeu } from './ceu.js'; aplicarCeu(THREE, scene, 'entardecer', { largura: 2048 })` (rascunho: 1024; `sol: {azim, elev}` acompanha o sol da cena). Cena da Sandbox com `ceu` já entra no vídeo (`cena.js`). Céu novo: entrada em `CEUS` (e copiar para `plataforma/app/src/sandbox/ceu.js`).

### Vozes (`canal/vozes.json`)
Configuração do ElevenLabs de cada voz (voice_id, modelo, velocidade, estabilidade, similaridade) e os personagens que usam cada uma. Campo nulo = não registrado: perguntar antes de gerar. Vínculo novo marcado na Central (personagem › Voz) entra com `python plataforma/scripts/catalogo_central.py --vozes`.

### Legenda (`projeto/cinema/legendas.py`)
`layout`: linhas separadas por ` / `, `palavra:classe` (p pequeno · n normal · g grande · G enorme · H gigante), `<`/`>` desloca a linha, `~` no início = fala lenta, `"centro": true` = meio da tela.
Estilos: `firme` (embaixo, impacto no pico da sílaba forte) e `sussurro` (acima à direita, itálico, rasteja, fantasma vermelho). O tempo de cada palavra é medido no áudio (`tools/palavras_tempo.py`).
**Por linha (rev. 16 do Ferro-velho, o padrão para curta):** `"legenda": {"estilo": "linha"}` com as mesmas `partes`; uma linha por vez (fonte 84, até 860 px, longe dos botões do Shorts), o trecho dividido entre as linhas pelas sílabas da voz medida no áudio; troca seca entre linhas, a última segura 0,45 s depois da voz; gera o `.srt`.

**Por frase (assíncrona, rev. 15 do Ferro-velho):** `"legenda": {"estilo": "frase"}` no plano e `partes` em cada fala (`[texto, início em s dentro do áudio, "forte"?]`, início na pausa da fala); frase inteira, tempo de leitura (0,8 s + 45 ms/letra), 2 linhas em pirâmide, sombra macia, `"pos": "alto"` sobe a fala; gera também `out/<saida>-legendas.srt`. Falas podem ter `ganho` (dB) na trilha.

### Efeitos por tempo (`"efeitos"` no plano → `pipeline/cinema.py --efeitos`)
`{"tipo": "tom", "de", "ate", "rgb", "sat", "rampa"}` cor de um ato; `{"tipo": "tremor", "golpes": true, "forca"}` treme 0,25 s em cada golpe de `acao.golpes`. Uma vinheta só: a do look (não pôr outra no HTML).

## Ordem de trabalho (pouco token)
1. Roteiro → plano JSON (planos com `nota`, falas). Voz: provisória; ElevenLabs só com SIM no chat (gasta crédito, `CLAUDE.md`), cada fala num arquivo.
2. Mundo no `epX.js`. Conferir 1 quadro-chave por plano no navegador (`__seek`), em 480p; nada de print de tudo.
3. Rascunho (Git Bash na raiz, `source ferramentas/env.sh` antes: GPU, Chrome e jobs do PC): `cd projeto && python cinema/pos.py epX.plano.json --rascunho` → trilha, render 120 fps, look, fps, legenda, logo, medição de brilho/volume e folha de quadros (`out/<saida>-rascunho-final-folha.jpg`). Olhar a folha (1 imagem), não o vídeo.
4. Ajustes do Jose/Bruno em UM lote com o tempo (ex.: "00:06") → trocar campos do plano. Só cor/fps/legenda mudou: `--pula-render --pula-trilha` (sem render).
5. Final uma vez no fim: `python cinema/pos.py epX.plano.json`. Brilho/volume fora: o `pos.py` avisa com o tempo do trecho.
6. Capa (só no final): cena re-renderizada com luz no rosto + montagem HTML (`projeto/capas/perdido/` como exemplo; `canal/padrao-capas.md`).

## Economia de token (regras)
- Câmera, look e legenda são escolha de nome + número, nunca código novo por vídeo.
- Conferir por número: `ferramentas/medir_video.py` (brilho e volume), `window.__distZ` e sondas da cena; imagem só a folha de quadros.
- Render não se assiste; um chat por curta; ajustes em lote.
- Trilha e legenda leem o mesmo plano: mudou o tempo de uma fala, muda num lugar só.
