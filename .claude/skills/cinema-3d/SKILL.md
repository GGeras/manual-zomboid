---
name: cinema-3d
description: Monta vídeos 3D cinematográficos do canal (curtas, histórias, trailers, qualquer vídeo com camera cinematografica) gastando pouco token — plano de tomadas em JSON, câmeras com nome, looks de cor de cinema, legenda animada medida no áudio, um comando de pós e conferência por número. Use ao criar ou ajustar um curta/história 3D ou quando o pedido falar em cinema, take cinematográfico, look, filtro de cinema, câmera de cinema.
---

# cinema-3d

Vídeo 3D do canal é cinema (Bruno, 13/12): filtro, cor de cinema e efeitos liberados; fps livre (24, 30 ou 60). Regras fixas: resolução
(rascunho 480p, final 1080×1920), brilho e volume dentro da faixa (`canal/video3d-pontos.json`), tudo do jogo e do catálogo (regras 14 e 16).
Exemplos: "Perdido na mata" (`projeto/epperdido.*`, floresta por código) e "Helicóptero" (`projeto/epheli.*`, mapa da Sandbox pelo `montarSandbox`; luz só da fogueira com materiais Lambert, árvores com `tam` XL/XXL na cena, telhado 3D do jogo (`telhados` na cena), janela barricada (`barricada` 1–4 na parede), `escala` por objeto, porta 3D do jogo que ele fecha, objetos sem brilho próprio à noite, hordas por trilhas, árvores de frente para a câmera alta e translúcidas na frente das hordas, personagem que recua e corre para a cabana; plano de detalhe num objeto com `marco` próprio, ex. o mapa dobrado).
Item fino e plano do jogo (mapa, papel) que sai preto na luz da fogueira: a normal da malha fica de costas para a luz depois do espelho x do `itemModel`; normal única (-y) e sem sombra própria resolvem (`epheli.js`). A malha de item no chão entra 1,94× maior: `escala` ≈ 0,52 para o tamanho real.
Som (`epX.sfx.py`): o `adelay` deste ffmpeg desloca o relógio em vez de inserir silêncio; sempre `adelay=...,aresample=async=1:first_pts=0`, senão um grupo em que tudo começa tarde adianta inteiro (falas fora de hora, fade final cedo, fim mudo). Conferir a trilha por trecho (nível a cada 0,5 s), não só o LUFS total.
1ª pessoa: `semCabeca` esconde também o que está preso no osso da cabeça (chapéu).
Corpo (Helicóptero v6): `s_lookup`/`s_lookleft`/`s_lookright` do jogo são poses AGACHADAS de corpo inteiro (quadril 0,65 m): nunca como clipe de baixo ("sentado no ar"). Usar como camada: `clip[3] = ['s_lookup', 0, false, 'Spine1|Head', peso]` (pz.js: `up[3]` = ossos, `up[4]` = peso que sobe e desce). Conferir o quadril quadro a quadro (em pé ≈ 0,93 m). Virar o corpo sempre dando passos (`s_walkslow` no lugar enquanto gira), nunca girando parado. Levantar do chão (`s_sitground_in` ao contrário): plantar os pés no ponto em que encostam e andar dali (senão desliza e flutua).
Lições da v17 do Helicóptero (2ª revisão pelo doc 16):
- **Música -33 LUFS no vídeo PRONTO**: medir depois do ganho final que leva o total a -16 (o `epheli.sfx.py` itera: música = -33 − ganho final; imprime "música no vídeo").
- **Uma vinheta só**: o look já tem vinheta; nada de `#vinheta` no html.
- **Horda sem fila**: ≥ 2 faixas, 1,4 m entre faixas, 1,5 m na faixa; na mesma faixa quem vem atrás anda um pouco mais rápido e termina no seu lugar (a distância só cai até a do fim). Quem começaria fora do mapa fica invisível até entrar nele.
- **Legenda** (`cinema`): sem pontuação na linha, quebra antes de "com/que/pra/de..."; se a frase até ali cabe com a letra até 16% menor, a fala inteira encolhe em vez de partir a frase.
- **Porta que fecha para dentro no escuro**: com 5 quadros a folha nem aparece (parece piscar); 9 quadros (0,3 s).
- **Tempos de ação** em `plano.acao` (s do vídeo): o som lê; o `epheli.js` confere com a animação e avisa no console.

Lições da v16 do Helicóptero (revisão pelo doc 16):
- **1ª pessoa com corpo no quadro** (regra 1.6): no quadro em pé (9:16) o campo lateral é estreito (~23° para cada lado com `lente` 74): mão só entra com o braço esticado à frente. Para o olhar que sobe (céu) ou varre o mato, usar `ombro: [±.27, .45]` em `olhos`/`andando`: o olho sai para trás do ombro, a borda da cabeça, o chapéu e o ombro ficam no quadro. O lado do ombro fica do lado oposto ao que tem de aparecer (o zumbi).
- **Fumaça/vapor perto da lente** vira um véu branco sobre o cenário (00:48: a parede parecia de outro material): a fumaça do `puff` some a menos de ~2 m da câmera (`FUMACA` no `epheli.js`).
- **Personagem colado na fogueira** estoura (colete laranja aceso): a cor dele escurece até 30% perto do fogo vivo; brilho próprio 0,035.

Lições da v7 do Helicóptero:
- Troca de clipe: na mistura use `mix[5] = true` (sem a raiz do clipe anterior: senão o corpo pula e volta deslizando) e `mix[7] = true` (a mistura vale para o clipe de baixo, ANTES da camada de cima: senão a cabeça que olha para cima cai durante a troca).
- `h.olhar` do motor mexe só na matriz final, e o render a recalcula: no vídeo a cabeça NÃO vira. Para virar cabeça ou ajustar perna use o gancho `S.posClip` (o motor o chama depois de cada pose) mexendo nas ROTAÇÕES dos ossos (`giraMundo` e `ikPe` no `epheli.js`: IK de perna coxa–canela–pé).
- Pés que arrastam no clipe do jogo (descruzar as pernas ao levantar): um pé plantado enquanto o outro dá o passo (sobe ~10 cm), por IK.
- Bruma de sprites gigantes: nenhuma com o centro dentro de construção (aparece pelo vão da porta); atrás de vão de porta, um fundo escuro.
- Objeto que é o assunto do plano (o mapa, o banco) fica fora da lista que esconde o que está colado na câmera.
- Textura do mapa da Sandbox pode vir como ImageBitmap (sem `complete`/`naturalWidth`): não esperar evento `load` nela.
- (v8) Giro no lugar NUNCA com clipe de andar no lugar (os pés deslizam até 10 cm por quadro): clipe parado (idle, agachado, medo) + pés plantados por IK; o pé que ficou longe do lugar que o clipe quer (5,5 cm) dá um passo (0,3 s, sobe 8 cm), o outro fica (`PASSOS`/`ikPassos` no `epheli.js`). Vale também para clipe do jogo que arrasta o pé (pegar do chão, empurrão).
- (v8) Personagem que acompanha algo que se move (helicóptero): a direção sai da posição real do objeto a cada quadro (a mesma conta da câmera dele), com atraso de 0,35 s no corpo e a cabeça na frente; nunca "meia-volta pelo lado mais curto".
- (v8) Objeto na mão: a posição sai dos ossos das mãos (pendurado pela alça numa mão; seguro pela borda nas duas); no chão fica EXATAMENTE onde a mão do clipe encosta (medido no clipe): pega sem pular. Quando ele solta, o objeto segue o embalo e cai. Mãos medidas antes (cache), nunca posando o personagem fora do quadro.
- (v9) Comentário `//` no MEIO de uma linha engole o resto dela (já sumiram a luz da fogueira, o balde e o arco da água assim): comentário novo vai no FIM da linha ou em `/* */`; depois de editar, conferir que o objeto está na cena (`parent`).
- (v9) Objeto do jogo: medir a altura depois de carregar (`Box3`) e escalar para o tamanho real; `itemModel` pode vir com outra escala (o balde veio com 58 cm).
- (v9) Objeto segurado: o caminho do objeto vem primeiro (chaves no corpo dele, ao alcance do braço ~0,55 m do ombro) e as MÃOS vão até ele por IK de braço (`ikMembro`), nunca o objeto preso no meio de mãos que estão em outro lugar (virava "avental"). Clipe do jogo que leva o item ao peito (guardar): cortar antes.
- (v10) Ação de corpo inteiro com objeto (jogar o balde): procurar no catálogo um clipe do jogo com o MESMO esforço (o `s_dig` abaixa com as duas mãos e ergue jogando, com joelhos dobrados) e prender o objeto na mão do próprio clipe; IK só na outra mão. Peso de verdade vem das pernas do clipe, não de chaves à mão.
- (v10) Líquido jogado: muitas gotas pequenas (0,5–1 cm, esticadas no sentido da velocidade), cada uma balística (9,8 m/s²) da boca até um ponto do alvo; as primeiras grossas, depois finas; ao bater, parte espirra e some. Câmera na diagonal (nem de frente, nem de lado puro no quadro vertical): o arco atravessa o quadro.
- (v10) Som: medir cada arquivo do jogo e escrever o NÍVEL-ALVO (LUFS) de cada evento, não o ganho sobre o arquivo cru (ambientes do jogo vêm a -48/-65 dB e as faixas de música com 1–3 s de silêncio: a abertura ficava muda). Medir a voz DEPOIS da cadeia de efeitos (a identidade baixava 6 dB). Passos no quadro do pé no chão (altura do osso do pé por quadro). Conferir o nível de 3 s com o `ebur128` (os primeiros 3 s aparecem como -120: é a janela, não silêncio).
- (v11) Objeto com alça/peça móvel: medir a malha ANTES de prender (a alça do balde do jogo vem DEITADA ao lado do corpo); articular a peça (girar os vértices no pino) e prender a PALMA (osso da mão → dedos), não o pulso. Conferir penetração com números (ossos da mão dentro do volume do objeto, quadro a quadro), não só no olho.
- (v11) Transição sem corte entre planos: `"funde": N` no plano = os N primeiros quadros saem da câmera do plano anterior (medida no mesmo quadro do mundo) e chegam na nova, em ARCO (linha reta atravessa o corpo do personagem); o mato escondido vale a união dos dois planos.
- (v11) Legenda de cinema (`"legenda": "cinema"` no plano): um lugar e uma tipografia no vídeo inteiro; fala em sans, pensamento em serifa itálica; palavras em cascata própria (não presas à sílaba); tempo de leitura (15 letras/s); termina antes do corte se estiver perto dele.
- (v11) Luz: quando a fonte principal some (fogo apagado), outra luz já existente (lua) assume aos poucos; nunca deixar a cena cair no preto (brilho 55–85).
- (v12) Filtro por take: cada plano pode ter `"look"` (vale até o próximo que tiver); pensar o look pela IDEIA do take (esperança, vigilância, ameaça, fuga…), não um só para o vídeo. Na transição sem corte (`"funde"`) o look se funde. Conferir o brilho depois: look frio/drenado em cena escura cai abaixo de 35.
- (v12) Legenda: uma linha por vez, quebrada onde a voz respira (pausa > 0,4 s); cada palavra acende quando é dita. A medição automática gruda a pausa na palavra seguinte: conferir com o envelope da voz e, se errar, pôr `"tempos": [[ini, fim], ...]` na fala (s, relativos ao início do áudio).
- (v14) Legibilidade em vídeo escuro/com fogo: letra NEGRITO (fala ~78 px, pensamento ~84 px em 1080×1920), contorno escuro de ~2,5 px, sombra deslocada e uma faixa de sombra difusa atrás da linha (bordas desfocadas, não é caixa). Letra fina e só sombra = "fraca, ruim de ler" (Bruno).
- (v8) Achar algo com os olhos (1ª pessoa): o olhar varre e PARA no alvo com folga (0,6 s) antes do corte; a névoa abre devagar no alvo (`NEVOA.far` = distância do alvo + rampa) e o mato entre os olhos e o alvo sai do plano.
- Porta do jogo em parede de cartão: o vão desenhado no sprite é perspectiva e não serve. Recortar um vão de verdade na textura da parede lisa do jogo, do tamanho da porta do jogo, com batente e fundo escuro.
Personagem do curta: livre (roupa, voz), peças do jogo em `EP.visual` (`layers`, `wear`, `hair`, `beard`, `hat: [malha static, textura]`); malha/textura nova do jogo entra por `pipeline/pz/lista.json` + `add_meshes.py`/`add_clips.py`.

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
| `olhos` | 1ª pessoa parado/sentado | `pitch` -.42, `movimentos` [[quadro, duração, yaw, pitch]…], `lente` 74, `ombro` [lado, atrás] m (cabeça, chapéu e ombro no quadro) |
| `andando` | 1ª pessoa andando (ombros e botas; com `pitch` ~-.34 vê os braços e a arma) | `pitch` -1.1, `balanco` .08, `lente` 86, `zumbi` (índice: o olhar vira para ele), `encara` .85, `desvio` 0 (rad; gira para a arma entrar no quadro), `ombro` igual ao `olhos` |
| `cima` | 3ª pessoa alta e inclinada, de trás e de lado (luta vista de cima) | `atras` 3.4, `lado` 1.8, `altura` 4.6, `frente` 1, `rumo` (rad), `giro` (inclina a imagem, rad), `lente` 44 |
| `zumbi` | pelos olhos de um zumbi | `zumbi` (índice), `lente` [40,32] |
| `aereo` | do alto passando (ponto de vista do helicóptero) | `rumo` (rad), `passa` [-22,22], `altura` [26,30], `desvio` 5, `lente` 40 |
| `marco` | num ponto da cena, não no personagem (chamas em primeiro plano, a mata de onde algo sai); o mundo dá `k.marco(nome)` | `marco`, `dist` [1.5,1.15], `altura` .4, `angulo` (0 = à frente dele, do outro lado do ponto), `orbita`, `alvoY`, `lente` 48, `fixo` (true = ângulo da cena, não segue a frente dele: câmera parada ao lado de uma porta) |
`lente` é o ÂNGULO de visão vertical em graus (não mm): 20–30 = teleobjetiva, 70–90 = grande-angular (câmera de segurança: `marco` `fixo`, alto, `lente` ~86).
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
Estilos: `firme` (embaixo, impacto no pico da sílaba forte), `sussurro` (acima à direita, itálico, rasteja, fantasma vermelho) e `pensamento` (o sussurro em negrito itálico, maior e com contorno).
Legenda por take: cada fala pode ter `pos` [x, y_base] (1080×1920), `cor` "RRGGBB", `escala` e `contorno`. Escolher pelo quadro do take: no escuro do quadro, longe do rosto, cor da emoção (quente = fogo/esperança, fria = medo). O tempo de cada palavra é medido no áudio (`tools/palavras_tempo.py`).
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
