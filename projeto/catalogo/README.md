# Catálogo de elementos e animações

Lista tudo o que o canal usa nos vídeos: personagem, zumbis, animais, animações do jogo, ações v3, efeitos, cenários, clima, objetos, veículos, modelos, telas e sons. Cada item é revisado antes de entrar nos vídeos. Briefing: `canal/processo/15-catalogo-de-elementos.md`.

- `catalogo.json` é **gerado** por `python projeto/pipeline/catalogo.py --gerar`. Não editar à mão.
- `--resumo` mostra quantos itens há por categoria e status. `--checar` sai com erro se o código mudou e o catálogo não foi regerado.
- Campo `cena` (gerado, fora do hash): como o item entra numa cena (`como`: malha, sprite, iso, veiculo, animal, zumbi, sobrevivente, pose) e `em`: onde já funciona (`video` = `projeto/cena.js`; `sandbox` = Central). Sem o campo, o item ainda não se coloca numa cena. Zumbi por traje (`cena.traje`), pessoa com marca do jogo (`cena.marca`: sobrevivente sem roupa ou zumbi, ZedDmg) e cabelo do lote Cabelo (`roupa` com `arq: itens/Cabelo`) entram com um humanPZ ou lote próprio (`cena.js`, 18/12); figuras da Sandbox só com o boneco: `node pipeline/figuras.mjs --sem-clipes <ids>`. Clarão e traçante (18/12): `cena.arma` = sobrevivente atirando com a arma do jogo (o efeito só no vídeo; `userData.soVideo` fica fora da figura); varal de secagem e marca de parede: `codigo` com `grupo_<grupo>` (`GRUPO_PE`). Textura (18/12): `como` `piso` ou `parede` com `tex` = as chaves da paleta da Sandbox (`paletas.json`) que vêm dela; textura que não fecha o ladrilho (telhado, moldura de janela, meio-fio, faixa, tapete) fica sem o campo. A paleta sai de `python pipeline/pz/tiles_bases.py --aplicar` (texturas aprovadas na Central) e nunca perde chave. Conferir: `node pipeline/shot.mjs "cena.html?ids=<id>" out/folha.png` (em `projeto/`).
- Cada item tem: `id`, `nome`, `categoria`, `arquivo` (onde está no código), `parametros`, `episodios` (onde aparece nos `ep*.js` e `ep*.ep.json`), `hash` (impressão do código do item), `versao`, `previa` (imagem, vídeo ou áudio), `status` e `nota`.
- O status vai de `a revisar` para `aprovado` ou `corrigir`. Se o código de um item mudar, a versão sobe e o status volta para `a revisar`.
- Limites da fase 1:
  - Os episódios de cada item vêm de uma busca por nome no código, então são aproximados: um item usado por função comum (ex.: `ep3d.js`) pode aparecer sem episódio.
  - Ícones `Item_*` e moodles ficam de fora, porque já são arquivos originais do jogo.

## Prévias (fase 2)
- Rodar `ferramentas\catalogo.bat`. Ele regenera o catálogo e renderiza o que falta ou mudou, ajustando placa de vídeo e jobs ao PC.
  - `catalogo.bat animacao.s_pills animacao.z_walk` faz só esses itens.
  - `catalogo.bat --refazer` refaz todos.
- Saída: `projeto/out/catalogo/<id>.<ext>`, fora do git. `previas.json` guarda o hash de cada prévia.
- Na Central a prévia fica em `<id>-<hash>-AAAAMMDDHHMM.<ext>` (data do render, desde 15/12): comparar com a data da última mudança do motor/script do grupo (`render.mjs`, `shot.mjs`, `catalogo.html`, `catalogo-prev.js`, `previas_catalogo.py`) para achar prévia feita com versão velha. Prévias de antes de 15/12 não têm a data no nome: usar o `created_at` do arquivo no storage.
- Tipos com prévia (página `projeto/catalogo.html?id=<id>`, motor atual, `pz: true`):
  - animações `s_*` e `z_*`: `.mp4` em loop (432×768, de 1 a 6 s), no `SOBREVIVENTE` ou no zumbi 0;
  - animações de animais (`cow_*`, `sheep_*`, `hen_*`, `rooster_*`): `.mp4` em loop, na escala do EP16;
  - personagem e zumbis: `.jpg` do modelo parado (zumbi NN = `PZ.ZUMBIS[NN]`);
  - objetos, veículos e modelos (malhas de `models.js`): `.mp4` girando 360° em 4 s, com a textura do jogo usada nos episódios. Cabelos aparecem num personagem girando, porque no jogo só existem tingidos e presos na cabeça;
  - animais (`animal.*`): `.mp4` do animal parado (idle do jogo) girando 360° em 4 s, na escala do EP16; objetos de `sets.js` (balde, garrafa, coletor, banheira com água, itens no chão): `.mp4` girando 360°; vegetação em 3D (Bruno, 14/12): árvore, arbustos (`ARBUSTO`, `arbustoFruta`), espécies `vegetacao.arvore_*`, plantio e os grupos de planta em pé (`VEG3D` do `vegetacao.js`) são os desenhos do jogo em placas cruzadas (`C.cruzada`; `CEN.arvore3d`, `arbusto3d`, `arbustoFruta3d`, `VG.cruzadas`, opção `d3`), girando na prévia; o Sandbox monta igual (`cena.js` pecaDeCodigo). **Árvore em caixas** (Bruno, 15/12; as 11 espécies do jogo desde 18/12, sempre-verde no molde de pinheiro): XL/XXL — tronco + copa em caixas pintadas com o desenho do jogo (`pipeline/pz/arvores3d.py` → índice `assets/tiles/arvores3d.json` + um pacote por espécie `assets/tiles/arvores3d/<espécie>.json`, atlas a 1/2 em PNG de paleta, ~3,4 MB no total; bordo = `molde_arvore_caixas`, azevinho = `molde_pinheiro_caixas`; silhueta fechada e cor média ×0,6 por baixo do desenho; galhos sem folha `_0/_6` e neve nos galhos `_1/_7` do bordo e os tocos `_12.._16` ficam nas placas). `vegetacao.js` `caixas3d`/`CAIXAS`: sem o modelo volta às placas cruzadas. Cena antiga sem tamanho no nome: bordo e azevinho entram em XL, as outras em normal (`cena.js`); seleção e colisão só no tronco, 1 ladrilho (`copa` nas figuras → `modelos.ts`/`visor.ts`). **1 elemento por item** (Bruno, 17/12: a prévia mostrava 5 tamanhos de árvore e a Sandbox só punha 1): árvore = `vegetacao.arvore_<esp>_<tam>` (muda, normal, jumbo, xl, xxl; a prévia gira a árvore e passa as estações), toco da espécie = `vegetacao.toco_<esp>_<k>` (com neve quando o jogo tem), plantio = `vegetacao.plantio_<cultura>_<estágio>` (o estado saudável/doente/morrendo/morta/pisoteada fica no `objeto.anim`, opção Estado da Sandbox), desenho de tileset = `vegetacao.<sprite>` (nome do sprite sem símbolo, `idDesenho`: `trash&junk_01_0` → `trash_junk_01_0`), faixa pintada = `objeto.faixa_rua_1..7`. Na Sandbox: `cena.como = codigo` com `peca` `arvore_<esp>_<tam>`, `toco_<esp>_<k>`, `plantio_<cultura>` + `sprite` (estágio) e `veg_<grupo>`/`grupo_<grupo>` + `sprite` (desenho); grupo Natureza (Árvores e arbustos, Horta, Arbustos e plantas, Chão e detalhes). Cena salva com os ids antigos (árvore com `anim` de tamanho, tileset ou cultura inteira, `faixa_rua` com `anim`) migra ao abrir (`cena.ts` `migrarItem`, tabela `ids-antigos.json` de `pipeline/ids_antigos.py`; `--cenas` migra os `.cena.json` do repo). Chão, parede, varal, lixo e sujeira seguem chapados; `objeto.COLCHAO`: cama do jogo com o personagem deitado (lista `IDS.objeto` do `catalogo-prev.js`);
  - móveis (`movel.<sprite>`): `.mp4` curto da peça (sprite do jogo numa caixa 3D, `tiles.js` obj) no ladrilho de madeira, câmera dos vídeos. Entram os sprites de `assets/tiles/orient.js` com `frente` (direção conferida) e PNG presente; móvel novo = adicionar o sprite em `assets/tiles` e a linha no orient.js;
  - **o catálogo é para a Sandbox** (Bruno, 14/12): todo item tem que poder ser colocado e funcionar lá (`plataforma/app/src/sandbox`: móvel pelo `moveis3d.json`, árvore/arbusto/objeto de código pelas figuras de `pipeline/figuras.mjs`, subidos por `plataforma/scripts/sandbox_modelos.py`). Mudança que tira item, junta ou troca o id confere antes o que a Sandbox perde (`sandbox/grupos.json` é gerado do catálogo). Animal morto (podre, esqueleto, sem cabeça) usa a malha `A_*` do jogo com a pose final do `<esp>_dead`, parada (`cena.parado`); `M_body`/`F_body` não aparecem no painel (pele sob a roupa).
  - **peças de um mesmo objeto = 1 item só** (Jose, 14/12; vale para o catálogo todo): as peças vêm juntas no `d` do `moveis.js` (SpriteGridPos do jogo: garagem, portão duplo, janela alta, escada, quadro e mesa de 2+ ladrilhos). Tapete do jogo sem SpriteGridPos (cantos, bordas e miolo soltos) é montado pela emenda do desenho (`pipeline/pz/tapetes.py`, chamado pelo `add_moveis.py`): Verde-escuro, Roxo-escuro, Bordô e Cinza-escuro viram 1 tapete 3×3. **Mesmo nome não é o mesmo objeto**: as variantes (`v`) com o mesmo nome (cada quadro, cada lixo, cada porta) seguem 1 item cada. Texturas da mesma família são uma só (`textura.walls_garage` = folhas 01 e 02; `textura.fixtures_stairs_01` com as 60 peças). Rampas `iso_ramp*` ficam só no `iso_ramp10segment1`.
  - **cenário = cena do Sandbox** (Jose, 15/12): `cenario.<nome>` com `assets/sandbox/<nome>.cena.json` é montado por esse mapa (`pipeline/cenarios_sandbox.py` + `pipeline/lugares/<nome>.py`); o hash cobre o mapa. Campos da cena: `corte` na parede (parede da frente baixa), `encaixe` (emenda de terreno com a borda do jogo), `anim` numa peça parada = variação (tamanho da árvore, estágio do plantio, desenho do grupo). Cerca = parede com `cerca` em `tiles_bases.json`. Depois de mudar: `node pipeline/figuras.mjs` + `plataforma/scripts/sandbox_modelos.py` sobem as peças à Central.
  - **sem linha na emenda** (Bruno, 14/12): objeto plano de 2+ ladrilhos (portão de garagem, quadro/toldo na parede, tapete) é 1 textura só (`C.junto`; prévia `pecasJuntas`), nunca uma peça por ladrilho lado a lado; a parede atrás vai com o encaixe (`C.parede(..., { encaixe: true })`). No Sandbox o móvel de 2+ ladrilhos é 1 modelo com o atlas de margem (`moveis3d.py`).
  - **molde fixo por tipo de móvel** (Bruno, 14/12): móvel sem malha no jogo vira poucas caixas retas com proporções fixas (`MOLDES` em `pipeline/pz/moveis3d.py`: poltrona/sofá estofado, poltrona de espaldar alto, poltrona Victorian, cadeira de jantar, mesa de 4 pés, cama com ou sem cabeceira, armário/geladeira, balcão; lote de 15/12: estante, gôndola, revisteiro, estante caseira e rack de metal; bancos de ripa, de 3 pés, de praça, maciço e estofado, pufe e banqueta de tábuas; cadeiras moderna, bistrô, de carpintaria, de plástico com braços, de teatro, de pé central, de salão, improvisada, sofá vitoriano e poltrona de paciente; mesa baixa, redonda de pé central, de piquenique, de necrotério/lanchonete e escrivaninha; fogão, fogão industrial, fogão a lenha, micro-ondas, freezer horizontal, pia, pia de coluna e tanque; lava-louça, lavadora, 4 vasos sanitários e latrina; caixote, lixeira e caçamba; barril, coletor de chuva e botijão; abajur, luminária, poste, arandela, calha fluorescente, planta em vaso, vasinho de mesa e canteiro; balcão-vitrine, balcão de bar e cômoda de gavetas; máquina de venda, fliperama, lápide, túmulo com estátua, banco de lanchonete e rádio de mão; cortina fechada/aberta, toldo reto, trilho de hospital e tapete felpudo). Famílias novas (15/12): `lixo_caixotes_*`, `tambores`, `luzes_plantas_*`, `loja_balcoes_*`, `maquinas_diversos`, `arquitetura_*`; estantes, fogões, micro-ondas, lavanderia, banheiro, pias e escrivaninhas passam a usar o molde (`molde(n) or <formato livre>`). Em `MOLDES` vale a 1ª regex que casa: a mais específica vem antes. Peças de parede ou de bancada (cortina, toldo, arandela, abajur…) ficam fora do `TODOS`. o ajuste só mexe em largura, fundo, posição e altura, para a textura do jogo cair na parte certa e o visual ficar geométrico como o jogo. Molde que não bate com o desenho (contorno < 0,7) volta aos formatos livres da família. Cada face pega o desenho que a vê mais de frente; no Sandbox a textura é nítida (sem borrar o pixel). Molde novo: protótipo, imagens para o Bruno aprovar, depois `python pipeline/pz/moveis3d.py --familia <fam> --atualizar` (refaz só essas famílias; nunca `todas` sem conferir o diff).
  - sons: `.mp3` feito do arquivo do jogo, sem render;
  - prints de `referencias/telas-do-jogo`: `.jpg`, sem render.
- A prévia só é refeita sozinha quando o código do item muda. Se mudar só a página de prévia (`catalogo.js`), rode `catalogo.bat --refazer <ids>`.
  - cenários (lugares de `cenarios.js` com origem `(x0, z0)`): **mapa grande** `.jpg` (até 6000 px) + `.json` com a conversão pixel → ladrilho. `pipeline/mapa_catalogo.mjs` tira pedaços 1080×1920 com a câmera dos vídeos e emenda. `casaFora` e `cercado` são peças, sem mapa próprio.
  - clima (`clima.*`): `.mp4` de 4 s do efeito na `rua(500, 500)` (inverno, chuva ou calor conforme o item), com o personagem parado e a câmera dos vídeos (`camOn`). `luzInterior` usa um quarto. `clima.clima` passa pelas 5 camadas (sol, chuva, neblina, neve, gelo). `pocas` e `chuvaChao` aparecem juntas, porque as poças só ficam visíveis com os pingos;
  - ações v3 (`acao.*`): `.mp4` em loop no `SOBREVIVENTE` ou no zumbi 0, mesma câmera das animações:
    - desde 04/12 tocam os **clipes originais do jogo** (`jogo()` no `engine.js`): golpes `s_attackbat`, `s_stomp`, `s_shove` (precisa extrair: `ferramentas\reextrair-clips.bat s_shove`; sem ele o empurrão segue procedural); poses sobre `s_idle`/`s_idlebat` com `s_sneakidle`, `s_breath`, `s_read`, `s_sitground`; zumbi `z_hit`, `z_lunge`, `z_bite`, `z_death*`, `z_headreact_back`. Taco do jogo (`w_bat`) na mão;
    - golpes (`swing`, `shove`, `stomp`) com o impacto no quadro certo;
    - poses (`guard`, `sit`, `slump`, `crouch`, `lean`, `hold`) entram, seguram e saem;
    - zumbi: `flinch`, `jolt`, `attack`, `bite`, `zdead1/2` (`zdead0` e `zwalk` saíram: repetiam `zdead1` e a animação `z_walk`);
    - `machadoNaMao`: machado na guarda e golpe `s_attack2h` do EP22 (`empunhadura`, `ik`, `tronco`, `gira`, `tomarRemedio` e `quadroPills` saíram: eram o mesmo vídeo; o hash de `machadoNaMao` cobre essas peças);
    - `inHand` (garrafa) e `inHandL` (galão), como no EP09 e no EP10;
    - **Sandbox** (15/12): as 15 ações de golpe, pose e zumbi ganham `cena` = `pose` com clipe `acao_<nome>` e tocam em loop no personagem/zumbi (menu Animação › "ação: …"); o tempo do loop está em `cena.js` `ACOES` (mesmo `pose()` dos episódios) e `figuras.mjs` grava o clipe. Ficam fora: `machadoNaMao`, `inHand`, `inHandL` (objeto preso na mão: precisa escolher o item, não é só movimento) e os 5 `animacao.ep.*` (abertura = cena inteira com câmera própria; `luzSandbox`, `setaObjeto`, `pesAcimaModais` = ajustes de luz, seta e câmera do vídeo, sem personagem).
  - efeitos (`efeito.*`): `.mp4` curto do efeito no personagem ou no zumbi 0 (`fire` à noite);
  - telas do código (`tela.criacao`, `tela.saude`, `tela.busca`): `.jpg` da própria página do episódio (EP13, EP15, EP21) no momento em que a tela está inteira, com o texto por cima do 3D. O momento fica em `TELAS`, no `previas_catalogo.py`. `tela.criacao` = 9 s (a tela inteira, como o print; aos 12 s a câmera já está no zoom da coluna Profissão).
- O código dessas prévias fica em `projeto/catalogo-prev.js`. A lista `IDS` de lá diz quais itens têm prévia: item novo de clima, ação ou efeito precisa entrar nela.

## Checagem de objetos antes da prévia (revisão 07/12)
- `python pipeline/pz/checar_itens.py [--lista] [--estrito]` (de `projeto/`) confere os objetos de `assets/pz/itens` contra o que o Jose mais anotou: tamanho (< 3 cm), eixo mais fino que não é o vertical (< 75% do lado médio) e base fora do chão. Aprovados ficam de fora.
- `add_itens.py` já aplica no objeto novo: escala em metros para `.fbx` com `scale` ≤ 0,012 e deitar pelo eixo mais fino. Refazer os que a checagem apontar: `python pipeline/pz/add_itens.py "<...>/media" --so <Modelo ...> --refazer` (a versão do item sobe: avise quem está rodando prévias).

## Rodada de regras: refazer todos os "a revisar" (revisão 07/12)
- O Jose aprova o que já está certo e **não anota nem aprova** o que tem defeito de regra (objeto pequeno no chão, direção errada, prévia vazia). Depois das regras, o Bruno refaz todos os "a revisar":
  1. `git pull`, depois `python ferramentas/catalogo_rerender.py` (lê a Central em páginas, pega só a etapa "a revisar" e roda `catalogo.bat --refazer` em lotes de 100; `--listar` só mostra os ids).
  2. A prévia refeita sobe mesmo com o hash igual (`out/catalogo/refeitas.json`; caminho novo com a hora na Central) e aparece como "Atual", a velha vai para "Anterior".
- Quem tem o jogo no PC refaz antes as malhas de todo objeto não aprovado: `python pipeline/pz/add_itens.py "<...>/media" --nao-aprovados` (de `projeto/`; lê a Central, aprovado nunca é tocado; só sobe a versão de quem mudou). Isso muda `assets/pz/itens` e `catalogo.json` (`python pipeline/catalogo.py --gerar`): vai em PR próprio, antes do Bruno renderizar.
- A prévia de objeto e animal agora tem um chão de grama sob eles (antes giravam soltos sobre um pedaço da faixa amarela, o que parecia entrar no chão).
- A Central lê o banco em páginas de 1000 (`catalogo_aviso.py` também; antes só via 1000 dos 2347).

## Orientação e chão dos objetos (08/12)
- O FBX do jogo é Z-up com a base em z=0: `fbxbin.fbx_bin(..., 'auto')` detecta e põe a base no chão; o eixo fino (`add_itens.py`) vale só para o que não tem essa marca (.x, fbx sem base). O x entra invertido porque o render faz `scale(-1)` (feito para o .x).
- Objeto e bicho giram sobre um disco de grama sem o palco (`catalogo.js`, `soChao`). Prévia refeita depois disso não precisa de mudança de hash: `ferramentas/catalogo_rerender.py --etapa=anotado,"a revisar"`.
- Tamanho: .x com scale 1.0 usa o tamanho nativo quando o K deixaria o objeto menor que 3 cm e o nativo dá 3–45 cm.

## Barra de progresso nos renders (08/12)
- Todo `.bat` que renderiza (`previa`, `final`, `rodar`, `catalogo`, os de episódio) e o envio à Central mostram uma linha que se atualiza: `render [#####---] 12/40 30% | ok 11 | ERRO 1 | rodando 2 | faltam 27 | tempo (resta ~) | rodando/PARADO ha mm:ss!`. "PARADO" aparece quando nada termina há 90 s.
- Código em `projeto/pipeline/progresso.py`, usado por `render_par.py` (episódios), `previas_catalogo.py` (catálogo) e `catalogo_central.py --previas`. Com a saída redirecionada para arquivo, sai uma linha por tarefa. `set SEM_BARRA=1` desliga a linha que se atualiza.

## Correções de animação
- Ficam em `pz.js` → `AJUSTE_CLIP` (uma linha por clipe; campos explicados lá). Valem nos episódios e na prévia.
- A linha do clipe entra no hash do item: corrigir = versão nova, e as anotações vão para "sem render" / "para conferir".
  - Vale também para animais (`cow_walk`, `cow_run`: `amp` no `animalClip`). Atadura e roupa usadas pela linha (`ATAD`, `ROUPAS`) e as peças da galinha/galo (`AVE`) também entram no hash.
- **Tempo das chaves (04/12):** o exportador do jogo guarda menos chaves nas trilhas que mudam pouco, cada uma com seu tempo. O `add_clips.py` antigo jogava o tempo fora e a trilha curta tocava acelerada (pés deslizando, mão saindo da perna, perna da vaca subindo). Corrigido no `add_clips.py` (reamostra no passo do clipe).
  - Clipe com trilhas de tamanhos diferentes (extraído com o tempo antigo das chaves) faz o personagem flutuar/deslizar: o `AJUSTE_CLIP` não corrige — reextrair. Revisão 04/12 (2ª): `s_pills`.
  - Reextrair só alguns clipes (PC com o jogo): `ferramentas\reextrair-clips.bat s_eatbowl cow_eat ...` (humanos e animais; o resto do `models.js`/`animais.js` fica igual). Depois `catalogo.bat` com os itens.
  - Clipes aprovados não foram reextraídos (continuam com o tempo antigo).

## Vozes, céus 360° e filtros de cinema (13/12)
- `voz.<id>` de `canal/vozes.json`, `ceu.<id>` de `CEUS` em `ceu.js` e `filtro.<id>` de `cinema/looks.json`. Sem render: a Central mostra a prévia ao vivo (amostra da voz no ElevenLabs, céu 360° para arrastar, filtro antes × depois numa imagem do catálogo).
- Personagem: `parametros` traz a ficha (peças do humanPZ), o tipo (`dicas` = fixo, regra 3; `curta` = livre, regra 17) e a voz. Na Central, o painel do personagem mostra a ficha e troca a voz (anotação `[Voz] voz.<id>`; `catalogo_central.py --vozes` grava em `canal/vozes.json`).

## Central, aba Catálogo (fase 3)
- Endereço: https://central.manualzomboid.site/catalogo (só membro logado).
- Na aba:
  - O painel de controle no topo tem uma caixa por etapa; clicar numa caixa filtra a lista.
  - Anotar: **um ajuste por anotação**. Ctrl+Enter salva. "Marcar momento" guarda o segundo do vídeo.
  - Resolver, reabrir e apagar (só a própria anotação aberta) ficam em cada anotação.
  - **Aprovar** a versão atual também resolve as anotações abertas.
  - J/K ou ↓/↑ passam de item.
- Ferramentas de revisão:
  - **Player da prévia:** velocidade de 0,25× a 2×, quadro a quadro, trecho A–B em loop, zoom até 3× no ponto do mouse e fundo escuro, claro ou xadrez. As anotações com momento aparecem marcadas na linha do tempo.
  - **Anotar em 3 abas:** **Ajuste** (corrigir no código), **Duplicado** (escolher o id do item que fica + por quê; "Parecidos" sugere itens da mesma categoria) e **Ruído** (motivo obrigatório: sobra de teste, não usado, prévia quebrada, não é do jogo, variação sem diferença, ou texto livre). Marcas saem como `[Duplicado] de <id> — por quê` / `[Ruído] motivo — detalhe`, aparecem em destaque no item e como `DUP`/`RUÍDO` na lista; no `.txt` não entram no comando de render.
  - **Erros comuns e etiquetas por categoria:** cada tipo de item só mostra o que faz sentido (objeto não tem "Animação errada"; som tem Volume e Corte; tela tem Texto/tradução e Layout; cenário tem Ambientação e Falta/sobra; malha/textura para tudo que tem modelo, regra 14). Um clique põe a etiqueta e o começo do texto. Lista em `plataforma/app/src/catalogo-tags.ts` (`TAGS`, `ERROS`, campo `cats`).
  - **Rascunho guardado:** o que você escreve fica no navegador (localStorage) até salvar ou limpar; F5, trocar de item ou fechar a aba não apagam. Item com rascunho tem ✎ na lista.
  - **Aprovar bloqueado com rascunho:** escreveu algo, o Aprovar (e o Shift+A) fica desligado até salvar ou limpar; o lote também pula esses itens. Aprovar leva ao próximo item.
  - **Mais rápido:** teclas **1–9** aplicam o erro comum daquele número; **N** com o vídeo rodando pausa e já guarda o momento; **Ctrl+Shift+Enter** (ou "e próximo") salva e abre o próximo item; **Shift+J/K** pula para o próximo item que pede decisão (a revisar ou para conferir); **Esc** no campo sai dele; "✎ N rascunhos" no topo da lista filtra os itens com texto não salvo; no lote, **Marcar como ruído** marca todos os selecionados com um motivo.
  - **URL guarda o lugar:** categoria, filtros, busca, item aberto e modo foco ficam na URL (F5 volta ao mesmo ponto; dá para mandar o link).
  - **Filtro Anotação:** a lista mostra só os itens com aquela marca, erro comum ou tipo de ajuste nas anotações abertas.
  - **Atual × anterior:** quando existe prévia anterior, a prévia ganha os botões **Atual vN · Anterior vN · Lado a lado** (com "juntas": a anterior segue play, pausa, posição e velocidade da atual). Cada player marca na linha do tempo as anotações da própria versão.
  - **Histórico por versão:** abaixo das anotações abertas, tudo o que foi pedido em cada versão (v3 atual, v2, v1…) e o que já foi resolvido.
  - **Etiqueta da anotação:** a nota sai como `[Velocidade] ...`, e o `.txt` ganha a seção "ONDE CORRIGIR", que diz onde mexer em cada tipo (inclusive Duplicado/Ruído → `catalogo.json`).
  - **Filtro por episódio:** o menu mostra quantos itens de cada episódio ainda não estão aprovados.
  - **Aprovar em lote:** marcar os itens (caixa ou X) e clicar em **Aprovar selecionados**.
  - **Modo foco (F):** tela inteira, com a lista estreita e a prévia grande. Esc sai.
  - **Atalhos (?):** J/K item · Espaço play · ← → quadro · [ ] velocidade · I/O/L trecho · Z zoom · B fundo · M momento · N anotar · 1–9 erro comum · **Shift+1–9 anota o erro comum e vai ao próximo** (ou Shift+clique na pílula) · **R repete a última anotação** · Ctrl+Shift+Enter salvar e próximo · Shift+J/K próximo pendente · Shift+A aprovar e ir ao próximo · X selecionar.
  - **Layout de revisão (13/12):** topo numa faixa (sessão de revisão em pílula + etapas como filtro), categorias numa linha que rola de lado; lista e item ocupam a altura da tela e rolam por dentro; **barra Decidir** fixa no pé do item (✓ Aprovar · ✎ Anotar · Próximo pendente com a contagem · ↑ ↓). Lista mostra quantos pendentes há. O texto de como revisar foi para a ajuda (?).
- **Revisão (sessão):**
  - **Começar revisão** abre uma sessão sua (uma por membro).
  - Tudo o que você anota ou aprova a partir daí entra nela.
  - **Encerrar e baixar .txt** fecha a sessão e baixa um texto com as anotações por item, o código de cada item, as instruções para o Claude e o comando de render só daqueles itens.
  - Cada um (Jose ou Bruno) manda o próprio `.txt` para o próprio Claude, que corrige, renderiza e sobe as prévias.
  - **Revisões anteriores**: baixar de novo o `.txt` de qualquer revisão encerrada.
  - Sem sessão aberta, **Baixar todas as minhas anotações abertas** junta tudo que você anotou e ainda não foi corrigido.
- Ciclo de cada anotação (calculado sozinho, ninguém muda à mão):
  - **anotada**: o código ainda não mudou;
  - **sem render**: o código mudou, mas a prévia é da versão antiga (falta `catalogo.bat` e `--previas`);
  - **para conferir**: a prévia nova já subiu e falta alguém olhar;
  - **resolvida**.
- Etapa do item = a anotação aberta mais atrasada. Sem anotação aberta, o item fica `aprovado` (aprovado na versão atual) ou `a revisar`.
- No banco (`plataforma/supabase/migrations/20261203190000_catalogo.sql`):
  - `catalogo_itens` vem do repo, enviado pelo `sync_repo.py` (GitHub Action);
  - `catalogo_revisoes` nasce na Central (anotações e aprovações);
  - as views `catalogo` (item + contagem e etapa) e `catalogo_notas` (estado de cada anotação) calculam o resto;
  - as prévias ficam no bucket **privado** `catalogo`, por causa dos assets do jogo.
- Scripts (precisam de `SUPABASE_SECRET_KEY` no ambiente ou no `.env` da raiz, que fica fora do git):
  - `python plataforma/scripts/catalogo_central.py --previas` sobe o que o `catalogo.bat` gerou;
    antes de trocar, a prévia no ar vai para `anteriores/<id>~v<N>~<hash>.<ext>` e a anterior mais velha é apagada: no máximo 2 prévias por item (atual + anterior), sem limpeza periódica;
  - **1 prévia por arquivo** (Jose, 07/12): atual e anterior sempre separadas (botões Atual × Anterior), nunca ANTES | DEPOIS num quadro só; o render final (`catalogo_mudancas.py`) faz igual;
  - `--conferir` confere se todas as prévias do projeto estão na Central, na versão atual e sozinhas (lista o que falta e o comando);
  - `--consertar` separa as prévias antigas ANTES | DEPOIS: a atual fica sozinha e a anterior vai para `anteriores/`;
  - `--pendencias` lista as anotações abertas por etapa (o Claude corrige as **anotadas** em lote);
  - `--resolver ID ...` marca como feitas.

## Peças em 3D e tamanhos (16/12, anotações do Jose)

- **Peças de rua e de fazenda** (`cenarios.js` `PECAS_3D`: caixas de correio, cone, barril, barreira, bueiro, cochos): moldes `rua_*` em `pipeline/pz/moveis3d.py`, pintados com o desenho do jogo. **Arbustos grandes, cercas vivas e tocos** (`vegetacao.js` `G3D`): moldes `veg_*`. Refazer só essas duas famílias: `python pipeline/pz/moveis3d.py --pecas`.
- **Fardo de feno:** malha `HayBale` do jogo (`assets/pz/feno.js`) no lugar de cada desenho (`vegetacao.js` `FENO`).
- **Árvore em caixas:** um tronco só, no centro, com a casca do desenho; a copa é pintada só com folhas (`pipeline/pz/arvores3d.py`).
- **Tamanho dos objetos numa cena** (17/12, Jose: o tamanho real do jogo é o certo): o vídeo usa o mesmo tamanho da Sandbox web (`tamanhos.json`) em toda cena do `cena.js`, inclusive os 13 lugares e os episódios que os usam. Só `"tamanhoReal": false` no `.cena.json` volta à escala antiga (1,94). Objeto em cima de móvel apoia pela base na altura do tampo: conferir de perto, porque pequeno ele sai da beirada ou flutua.

## Central, aba Mapas
- Endereço: https://central.manualzomboid.site/mapas.
- Um cartão por lugar do registro (`canal/lugares-de-gravacao.md`): status (travado / em construção), episódios, etapa e anotações.
- No lugar: arrastar move o mapa, roda do mouse dá zoom, **clique marca o ponto** do ajuste; anotações com ponto viram pinos. Mesmo ciclo, mesma revisão e mesmo .txt do Catálogo (com o ladrilho `(i, j)` da função do lugar).
- "Elementos do catálogo neste lugar": itens que o código do lugar chama (`lugar.usa`, busca estática em `catalogo.py`), com a etapa de cada um e link para o item no Catálogo. Sprites do jogo não entram (são arquivos originais).

## Aviso no build (fase 4)
- `python ferramentas/validar.py` avisa quando um episódio usa item do catálogo não aprovado na versão atual. É só **AVISO**, nunca erro.
  - Sem `--ep`: uma linha por episódio não publicado, com a contagem por etapa (anotado, sem render, para conferir, a revisar).
  - `--ep NN`: item por item daquele episódio, com a etapa.
  - Também roda sozinho: `python ferramentas/catalogo_aviso.py [--ep NN]`.
- De onde vem:
  - itens e episódios: `catalogo.json` (campo `episodios`);
  - etapa e versão: view `catalogo` da Central. Precisa de `SUPABASE_SECRET_KEY` (ambiente ou `.env` da raiz).
- Item com versão no repo maior que a da Central (ainda não sincronizado) conta como `a revisar`.
- Cada leitura boa fica em `projeto/out/catalogo/status.json` (fora do git). Sem chave ou sem internet, usa esse cache e mostra a data dele. Sem cache: `status do catálogo indisponível`. O build segue.
- No CI não há chave: aparece "indisponível" e o check continua verde.
- Regra (`CLAUDE.md`, regra 8): antes do render final, conferir `validar.py --ep NN`. Item não aprovado só entra com o ok do Jose.

## Multiverso (17/12)
- Catálogo à parte para o que **não é do jogo** (personagens de fora, memes, desenho animado, sons sintetizados, dublagem): outra estética de vídeo, **nunca** nos vídeos de dicas.
- Categorias com prefixo `mv_` (`mv_personagem`, `mv_efeito`, `mv_animacao`, `mv_som`, `mv_meme`, `mv_fala`), no mesmo `catalogo.json` (o sync da Central não muda). Na Central, aba **Catálogo › Multiverso**, separada do **Catálogo Zomboid**.
- Lista em `pipeline/multiverso.py` (`ITENS`); o `catalogo.py --gerar` inclui. Sem LFS: `python pipeline/multiverso.py --gerar` regrava só os `mv_*`.
- Prévia fixa em `assets/multiverso/previas/<id>.jpg|.mp3` (quadro do vídeo ou o áudio); o `catalogo.bat`/`previas_catalogo.py` copia para `out/catalogo` e o `catalogo_central.py --previas` sobe.
- Item novo: linha em `ITENS` + prévia na pasta.
