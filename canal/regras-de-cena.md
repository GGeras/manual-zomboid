# Regras de cena — todo vídeo novo (EP60 em diante)

Fonte única das regras de cena: 2D, 3D, dicas e curta. Substitui `qualidade-de-take.md` (R1–R33), as seções 4.x do `processo/11-…`, `criterios-de-aceite.md`, `checklist-producao.md`, `padrao-visual-editorial.md`, `processo/05-…` e `processo/06-…` (texto antigo em `versoes/canal-2026-12-20/`).

**O único erro aceitável num vídeo é dado do jogo ainda não buscado no código.** Todo o resto é impedido pelo motor ou barrado pelo portão. Camadas, fluxo e ciclo de ajuste: `canal/portoes.md`. Roteiro e decupagem: `canal/roteiro.md`.

## Decisões do Bruno (20/12)
| | decisão |
|---|---|
| (a) roupa | **Fixa** nas dicas (`PZ.SOBREVIVENTE`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila). A atividade aparece pelo **item da ação na mão** e, se o roteiro pedir, por acessório do jogo (chapéu, avental), nunca trocando a roupa. |
| (b) prévia | Aprova **o Bruno ou o Jose** (quem estiver); o final só sai com o ok de um dos dois, citado no roteiro. |
| (c) duração | **60 a 75 s.** Abaixo de 60 s faltou bloco; passou de 75 s, corta uma dica inteira antes da voz. |

## Como ler
- Uma regra por linha: `id (antigo) | regra | critério sim/não | dono | checagem`. O id antigo (R1–R33, §n do `qualidade-de-take`) fica entre parênteses para o histórico achar.
- **Dono:**
  - **MOTOR:** o kit `projeto/tomada.js` (ou o núcleo: `engine.js`, `ep-core.js`, `cenarios.js`, `pz.js`) faz certo sozinho. O episódio chama a função, não refaz. Correção de erro repetível vai para o kit, **nunca só no arquivo do episódio**.
  - **PORTÃO:** `ferramentas/revisar.py NN` mede e reprova o build com ERRO. Nome entre crases = mensagem do portão. `*` = portão novo, ainda a implementar: até existir, o revisor da área confere a linha.
  - **REVISOR-c / -p / -f / -n / -r:** câmera-luz-cenário, personagem-objetos, fala-e-tela, continuidade, roteiro (`.claude/agents/revisor-*.md`). Responde sim/não por id.
  - **DECUPAGEM:** decidido e escrito na ficha da tomada antes de montar (`canal/roteiro.md`); vai para `projeto/epNN.tomadas.json`.
  - **PESSOA:** Bruno ou Jose.
- **Exceção** só declarada, com motivo: `"aceitos"` no `epNN.ep.json` ou `camera.excecao` no `tomadas.json`. Sem declaração, vale a regra.
- O "como fazer" mora no código (função do kit). Aqui fica só o critério.

## Zonas da tela (1080×1920; números usados pelas regras)
| zona | onde | regra |
|---|---|---|
| título | caixa `.t1/.t2` no topo | nada do assunto entra; cabeça a ≥ 6 px abaixo |
| faixa livre do assunto | do pé do título + 6 px até y 1285; x 4%–96% (43–1037) | personagem e bicho da ação inteiros aqui |
| modais | y 1285–1545, x 140–940 (800 px) | só modal; pés acima de y 1285 |
| apps: direita | x > 940 e y 860–1720 | nenhum texto, modal, ícone ou personagem |
| apps: base | y > 1560 | nenhum texto; personagem inteiro acima de 1580 |
| apps: topo | y < 190 | só a etiqueta do canal |
| selo da build | x ≥ 840, y 515–565 | livre |
| área segura | x 40–1040, y 190–1560 | todo conteúdo; 40 px de respiro até a borda |

## D — Decupagem (o que entra em cena)
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| D1 (R1) | Cada fala é uma tomada decupada, com ID do catálogo em tudo o que entra | nº de fichas = nº de falas; nenhum campo vazio; bloco `tomada` com `acoes` (ou `sem_acao`), `quem`, `camera.tipo` | DECUPAGEM + PORTÃO | `DECUPAGEM INCOMPLETA` (ERRO, não aviso) |
| D2 (R1) | Cada tomada é um lugar montado | ≥ 3 elementos do nicho (catálogo) visíveis no quadro do meio, fora o personagem e o assunto | REVISOR-c | item D2 |
| D3 (R1) | Canto não se repete | mesmo canto + mesma câmera em no máximo 2 tomadas seguidas sem mudar hora, plano ou objetos | DECUPAGEM + REVISOR-r | item D3 |
| D4 (R12) | Falta no catálogo: procurar no jogo (`jogo:<nome>`); falta no jogo: `perguntar:` | 0 `perguntar:` aberto quando a cena é montada | PORTÃO | validar `perguntar:` (ERRO*) |
| D5 (R12, §3) | Ação sem clipe no catálogo: procurar no jogo e importar; faltou no jogo: perguntar | nunca ícone, tela ou pose parada no lugar de uma ação que o jogo tem | DECUPAGEM + REVISOR-p | item D5 |
| D6 (R20) | Fala reescrita = cena remapeada | todo nome de `nomes-ptbr` citado na fala está em `objetos` ou `modais` da mesma T | PORTÃO + REVISOR-f | `ITEM CITADO SEM IMAGEM`* |
| D7 (§5) | Identidade do vídeo no cabeçalho | `luz:`, `acao:`, `destaque:`, `variacoes:` preenchidos; hora + fonte + canto ≠ vídeo anterior do mesmo nicho | PORTÃO + REVISOR-r | validar (cabeçalho); item D7 |
| D8 (R6) | A cena segue a lógica do jogo | `fato` da tomada cita a mecânica; cada etapa do jogo tem tomada ou corte (obra no local com fantasma; abate em 3 etapas) | DECUPAGEM + REVISOR-p | item D8 |
| D9 (R16) | Cercado e construção do tipo que o jogo usa para o uso | cerca do jogo para a espécie (gado = arame farpado), com mourão; um cercado por espécie | DECUPAGEM + REVISOR-p | item D9 |
| D10 (R21) | Objeto montado com o desenho do jogo do estado | armadilha armada/fechada = sprite do Lua do jogo; malha do item só solta ou na mão | DECUPAGEM + REVISOR-p | item D10 |
| D11 (§5) | O vídeo mostra a família, não um exemplar | 2 a 4 variações aprovadas do mesmo nicho, com função na explicação (ou `variacoes: nenhuma: motivo`) | DECUPAGEM | validar (cabeçalho) |
| D12 (CLAUDE 14, §2) | 3D do jogo antes de ícone | objeto com malha do jogo nunca vira ícone; sem malha: caixa 3D com o sprite do jogo | DECUPAGEM + REVISOR-p | item D12 |

## C — Câmera e enquadramento
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| C1 (R19) | Personagem inteiro na faixa livre | cabeça (+16 cm) ≥ 6 px abaixo do título; pés acima de y 1285; mãos e pés dentro de x 4–96%; em todo quadro medido | MOTOR + PORTÃO | kit `enquadra()`; `CABEÇA ATRÁS DO TÍTULO`, `PERSONAGEM CORTADO NA BORDA`, `PERSONAGEM FORA DO QUADRO` |
| C2 (R10) | Bicho ou objeto da ação inteiro e fora da interface | ≥ 95% da caixa dos ossos no quadro; ≤ 10% sob título ou modal; cabeça do bicho fora do título; bicho da ação = `bicho_acao` da decupagem | MOTOR + PORTÃO | kit `enquadra({quem})`; `MODAL/TÍTULO COBRINDO BICHO`, `BICHO DA AÇÃO CORTADO NA BORDA` (ERRO), `CABEÇA DO BICHO NO TÍTULO`* |
| C3 (R19, R11) | Assunto do tamanho de ler | personagem ≥ 6% da altura do quadro fora da vista do alto declarada | MOTOR + PORTÃO | `PERSONAGEM PEQUENO DEMAIS` (ERRO fora de `camera.excecao`) |
| C4 (R19) | Sprite não pixela | câmera ≥ 3,5 de altura em cena de sprite; para fechar, o objeto 3D | MOTOR | kit `enquadra()` (limite) |
| C5 (R11) | Abre do alto, fecha na ação, sobe no fim | depois da abertura, plano aberto ≥ 1,5 s; aberto em passagem de tempo, deslocamento e lugar novo; perto só na ação | DECUPAGEM + REVISOR-c | `camera.tipo`; item C5 |
| C6 (R11) | Sem vazio além do mapa | ≤ 3% dos raios da câmera sem acertar nada | MOTOR + PORTÃO | borda de grama do kit; `VAZIO PRETO` |
| C7 (R25) | Nada entre a câmera e o assunto | parede ou janela no raio câmera → cabeça, peito e pés é cortada baixa (h 0,42, o corte do jogo) | MOTOR + PORTÃO | corte de parede no kit (pendente); `PERSONAGEM ESCONDIDO` |
| C8 (lacuna) | Câmera sem tranco | sem salto de zoom; altura e zoom mudam ≤ 3% por quadro; sem inversão de sentido em < 10 quadros | MOTOR + PORTÃO | kit `enquadra()` (curva do ensaio suavizada); `TRANCO DE CÂMERA`* |
| C9 (§3) | Personagem e alvo em colunas diferentes da tela | na câmera do alto o personagem fica ao lado do alvo, nunca à frente dele na mesma coluna | MOTOR + REVISOR-c | kit `encosta()` (lado); item C9 |
| C10 (§1) | Sem contraluz | com o sol abaixo de 25° de altura, a câmera não olha a menos de 45° do azimute do sol com o personagem de costas para ela | PORTÃO | `CONTRALUZ`* |

## L — Luz e sombra
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| L1 (R2, R14, R24) | Uma luz em tudo | chão, cerca, planta, móvel, item, bicho e personagem no mesmo sol, céu e fonte; todo mesh novo recebe luz e sombra na criação | MOTOR + PORTÃO | `luzDoDia()` → `luzAutomatica()`, `luzMapa()`; `LUZ: sem luz` = 0 |
| L2 (R3) | A hora move sol, cor, sombra e lampião juntos | direção e comprimento da sombra seguem a hora (≤ 5° do esperado); nunca só filtro | MOTOR + PORTÃO | kit `hora()` + `setCam` com o sol da hora; `SOMBRA FORA DA HORA`* |
| L3 (R3 × §1) | A hora só avança | `hora[0]` de T(n+1) ≥ `hora[1]` de T(n); volta só com corte declarado | DECUPAGEM + PORTÃO | `hora` no `tomadas.json`; `HORA VOLTOU`* |
| L4 (R13) | Sombra visível de dia | no quadro do meio, chão na sombra do personagem ≤ 0,75 × chão a 1 m ao lado | MOTOR + PORTÃO | kit `hora()` (céu ×0,5, sol ×1,6); `SOMBRA FRACA`* |
| L5 (lacuna) | Toda peça tem a sombra do mesmo sol e ela não pisca | sprite e malha com sombra no mesmo rumo; sombra plana com `polygonOffset`; sem disco falso; pisca = diferença > 2/255 quadro a quadro em área parada | MOTOR + PORTÃO + REVISOR-c | núcleo (sombras); `PISCA`*; item L5 |
| L6 (lacuna) | Interior e noite: a sombra vem da fonte dominante | dentro de casa ou à noite, sem sombra dura de sol; a fonte (janela, lampião, fogo) dá o rumo | REVISOR-c | item L6 |
| L7 (§1) | Fonte do jogo em cena entra acesa | fogueira, vela, lampião, lareira, fogão aceso: luz do jogo (`luz(id)`); apagada só com motivo na decupagem | MOTOR + REVISOR-c | catálogo liga `luz()` ao objeto; item L7 |
| L8 (R3) | Lampião aceso só no escuro | aceso a partir de 18,7 h ou em interior sem janela; de dia, apagado | MOTOR + PORTÃO | kit `hora()` acende; `LAMPIÃO DE DIA`* |
| L9 (§1) | Assunto à noite tem fonte | a partir de 19,3 h, fonte acesa a até 3 m do assunto | MOTOR + PORTÃO | kit `hora()`; `LUZ: assunto sem fonte`* |
| L10 (§1) | Assunto é o ponto mais claro | brilho médio do assunto ≥ brilho médio do quadro; < 0,6 × = ERRO | PORTÃO + REVISOR-c | `MAIS ESCURO QUE O FUNDO` (ERRO < 0,6; revisor entre 0,6 e 1,0) |
| L11 (R13, R19) | Personagem legível, nada estourado | brilho do personagem ≥ 45; exterior de dia ≥ 95; parede e chão nunca branco puro | PORTÃO | `PERSONAGEM ESCURO DEMAIS`, `LUZ ESCURA/CLARA DEMAIS`, `LUZ CHAPADA`, `LUZ ESTOURADA` |
| L12 (R22) | Luz pontual suave | `decay` 1; alcance ≥ 10 m; lampião ≈ 3, fogueira ≈ 3,5; fonte ≥ 0,9 m do chão; céu à noite ≥ 0,7 do valor da hora; chão junto da fonte sem branco e a 3 m ainda claro | MOTOR + PORTÃO | preset `luz()`; `LUZ ESTOURADA` |
| L13 (§1, R22) | Luz na mão sai do objeto | à frente do corpo, nunca colada no tronco; lanterna como lampião: `abertura: 0`, mexe devagar | MOTOR | kit `maos()` liga a luz do item |
| L14 (§1) | Sem luz inventada nem filtro global nas dicas | nada de luz só no personagem ou num objeto; look só em vídeo 3D/cinema | MOTOR + REVISOR-c | item L14 |
| L15 (lacuna) | Luz e chão medidos no começo, meio e fim | luz, chão liso e vazio medidos no 1º, no meio e no último quadro de cada tomada | PORTÃO | amostragem do `inspect`* (hoje 2 pontos) |

## K — Camadas (ordem de desenho e HUD)
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| K1 (lacuna) | Ordem fixa da tela | cena 3D < seta/placa no mundo < título < modal < logo/selo; nada fora dessa ordem | MOTOR + PORTÃO | `ep-core` (z-index); `ORDEM DE DESENHO`* |
| K2 (§2 × 4.7, lacuna) | Na cena, a profundidade real decide quem tapa quem | o que está entre a câmera e o assunto tapa (cerca, árvore na frente); o que está atrás nunca tapa; 1º sprite atingido no raio câmera → cabeça, mãos e pés com base atrás do assunto = ERRO | MOTOR + PORTÃO | ordem iso em `poe()`/`faz()` (sprite a até 1,5 m, chave x+z da base); `ORDEM DE DESENHO`* |
| K3 (4.7) | Personagem em contato com o móvel fica por cima dele | sentado, apoiado ou mexendo no tampo: a caixa do sprite do móvel nunca corta o corpo; fora do contato, profundidade normal | MOTOR | kit `encosta()` (substitui `sobrepor` à mão) |
| K4 (§2) | Item dentro ou em cima de móvel de sprite aparece | ≥ 80% do item visível sobre cocho, fogão, composteira | MOTOR + REVISOR-p | ordem iso no kit (substitui `naFrente`); item K4 |
| K5 (§4) | HUD não tapa o assunto | modal não cobre o personagem (cabeça incluída) nem o que a cena mostra | MOTOR + PORTÃO | kit `enquadra()`; `MODAL COBRINDO O PERSONAGEM` |
| K6 (R21, lacuna) | Seta e placa no mundo | seta só para objeto pequeno que é o assunto; mira a altura real (alvo próprio, não a caixa do desenho); a mesma informação nunca em placa e modal | DECUPAGEM + REVISOR-f | item K6 |

## A — Cenário e vida do lugar
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| A1 (lugares, 17 §5) | Um lugar por vídeo, o lugar travado do nicho | `cenario_para.py`; a variação vem de pontos, estados e câmeras dentro dele; trocar só se a fala pedir | DECUPAGEM + PESSOA | `nicho:`; Jose trava o lugar |
| A2 (R7, 4.7) | Chão natural e de uma camada | rural = terra, capim, folhas; sem piso de madeira na terra; um chão por lugar (dois pisos piscam) | MOTOR + PORTÃO | `CHÃO LISO` (≥ 12% do quadro liso = ERRO) |
| A3 (R23) | Vida do lugar | 3 a 5 coisas que o jogo põe ali, malha 3D do jogo (planta sem malha: desenho do jogo), sorteio fixo fora do assunto, do caminho e das cercas, nada do lado da câmera tapando | MOTOR + PORTÃO + REVISOR-c | kit `espalha(nicho)` (pendente); `CHÃO LISO`; item A3 |
| A4 (R23) | Sem grade, distribuição natural | manchas por ruído; uma espécie por touceira; mesmo desenho nunca no ladrilho vizinho; sorteio dentro do ladrilho (i ± 0,3); > 5 iguais no quadro aviso, > 8 erro | MOTOR + PORTÃO | kit `espalha()`; `SPRITE REPETIDO`* |
| A5 (R8) | Cercas fechadas | mourão em toda quina, ponta e batente; mato não passa por cima do trilho | MOTOR + REVISOR-c | `fecharCercas` chamado pelo kit no fim do mapa; item A5 |
| A6 (R23) | Nada atravessa cerca | objeto, planta e bicho > 5 cm dentro da cerca = ERRO | MOTOR + PORTÃO | `semAtravessar`, kit `poe()`; `CERCA:` (ERRO), `BICHO NA CERCA`* |
| A7 (lacuna) | Planta e bicho não atravessam bicho nem personagem | base do sprite de vegetação dentro da pegada (+0,2 m) some; caixas dos ossos de dois bichos (ou bicho e personagem) não se cruzam > 5 cm | MOTOR + PORTÃO | kit `poe()`/`faz()`; `PLANTA NO BICHO`*, `BICHO DENTRO DE BICHO`* |
| A8 (R17, 4.4) | Móvel com a frente certa | móvel que encosta: costas para a parede; conjunto com a mesma frente; cortina e tábua da mesma borda da janela | MOTOR + PORTÃO | `orient.js`; `DIREÇÃO DO SPRITE` (AVISO → ERRO) |
| A9 (R9) | Coisa em cima de móvel: móvel 3D | móvel com objeto no tampo é o 3D (`m3d`) | MOTOR + REVISOR-p | `C.obj` com filho sobe para 3D; item A9 |
| A10 (4.8) | Janela em todo buraco de parede | vão aberto tem caixilho + cortina do jogo | REVISOR-c | item A10 |
| A11 (4.6, 4.9, 4.11) | Casa e objeto com sentido | cômodo com função e os móveis dele; sem móvel repetido no cômodo; objeto grande só com função; objeto só onde o jogo o põe | REVISOR-c | item A11 |
| A12 (4.2) | Clima de verdade | frio = neve no chão e caindo, bordas geladas; chuva = poças e céu cinza, sem sombra dura; calor = sol forte | DECUPAGEM + REVISOR-c | `clima`/`neve()`/`pocas()`; item A12 |
| A13 (R29, §2) | Porta e porteira abertas inteiras | aberta = a mesma folha inteira girada na dobradiça; nada embaixo da folha; quem passa encontra aberta (nunca atravessa fechada) | MOTOR + REVISOR-p | `porteira.abrir()` no kit (pendente); item A13 |
| A14 (lacuna) | Nada no caminho | pés (sonda) > 3 cm dentro da caixa de item ou móvel solto = ERRO | MOTOR + PORTÃO | zonas reservadas do `espalha()` (pontos e rotas do `tomadas.json`); `OBJETO NO CAMINHO`* |

### Vida do lugar por nicho (A3)
- **fazenda:** fardo e tufo de feno, balde, ancinho, enxada, foice, caixote, saco; mudas e plantas fora das cercas.
- **quintal/rua:** tufo de grama, dente-de-leão, pedra, plantas, ferramenta de jardim.
- **mata:** galho, tronco, pedra, pinha, cogumelo, folhas. `d_generic_1_*` é pedra/galho, não mato.
- **lago:** grama com tufo, dente-de-leão, urtiga; areia com pedra e galho na beira; nada na água nem no píer.

## P — Personagem e animação (clipe certo, posição certa, item certo)
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| P1 (§3) | Ação com sentido lógico | ordem: ação do tema → ação de contexto → `sem_acao: motivo` (parado junto do assunto, olhando para ele); nunca gesto para preencher nem ação que a fala desmente | DECUPAGEM + REVISOR-p | `acoes` do `tomadas.json`; item P1 |
| P2 (lacuna) | Clipe certo da ação | a ação toca o clipe do jogo para ela (`referencias/dados-do-jogo/acao-clipe.json`); variante Low/Mid/High pela altura do alvo; fora do conjunto da ação > 6 quadros = ERRO | MOTOR + PORTÃO | kit `faz(acao)`; `CLIPE FORA DA AÇÃO`* |
| P3 (R6, R26, lacuna) | Posição certa: mão no alvo | nos quadros de contato do clipe, mão a ≤ 10 cm do alvo (falha em > 40% da janela = ERRO); frente do corpo ≤ 35° do alvo; corpo fora da caixa do alvo | MOTOR + PORTÃO | kit `encosta()`; `MÃO LONGE DO ALVO`*, `FRENTE FORA DO ALVO`*, `CORPO DENTRO DO ALVO`* |
| P4 (R26) | Móvel pelo lado de uso | pelve a 0,30–0,45 m da borda, no terço central do lado comprido, de frente para o tampo | MOTOR + PORTÃO | kit `encosta()`; os mesmos de P3 |
| P5 (R5) | Item certo na mão | malha de mão do jogo (`StaticModel` ou a da ação), osso certo (Prop1 = direita, Prop2 = esquerda), maior lado = `tamanho_jogo` ± 10%; nunca a malha de chão na mão | MOTOR + PORTÃO | kit `maos()`; `ITEM DA MÃO ERRADO`*, `ITEM NO OSSO ERRADO`*, `ITEM FORA DO TAMANHO`* |
| P6 (§2, §3a) | Item não duplica, não surge, não some | a mesma peça na mão e no chão = ERRO; liga/desliga a > 3 quadros de `pega`/`larga`/corte declarado = ERRO; ação que pede item com a mão vazia = ERRO | MOTOR + PORTÃO | kit `maos()`; `ITEM DUPLICADO`*, `ITEM SURGIU/SUMIU`*, `MÃO VAZIA NA AÇÃO`* |
| P7 (§2) | Item que sai da mão é pousado à vista | `larga` com `onde` visível (chão, píer, bancada) e a ação de pousar; o que some pela fala some num corte com motivo | DECUPAGEM + MOTOR | `acoes[].larga`; kit `maos()` cria a malha de chão e apoia |
| P8 (R30 vence 3a) | Toda troca de clipe por mistura | mistura de 7–10 quadros (raiz parada); giro de 12–14 quadros; pose > 5 cm num quadro isolado = ERRO, inclusive entre tomadas | MOTOR + PORTÃO | kit `seq()`; `saltos.mjs` (SALTO), `SALTO NO CORTE`* |
| P9 (§3a) | Pose muito diferente usa o clipe de passagem | em pé ↔ sentado, agachado, deitado: clipe do jogo (sentar, levantar, agachar), nunca mistura direta; sentar chega pela frente e senta recuando | MOTOR + REVISOR-p | kit `faz()`/`seq()`; item P9 |
| P10 (R28) | O corpo só anda com o clipe de andar | velocidade da rota = `VEL` do clipe; ao parar, a posição congela; pé de apoio parado não move > 2 cm por quadro | MOTOR + PORTÃO | kit `seq()`; `DESLIZE`* |
| P11 (§3a, 4.10) | Giro pelo lado curto | ≤ 180°, nunca em 1 quadro nem parado no eixo; curva correndo com o clipe de curva do jogo | MOTOR + PORTÃO | kit `seq()`; `saltos.mjs` |
| P12 (R32) | Gesto e ação presos à palavra e ao fim da tomada | gesto termina ≥ 3 quadros antes do corte; ação longa contada de trás do quadro marcado; com as tomadas × 0,8, 0 saltos e modais completas | MOTOR + PORTÃO | kit `palavra()`, `seq()`; teste 0,8 no `revisar.py`* |
| P13 (§3) | Ação de perfil, gesto de frente | ação que é o assunto: frente do corpo a 30°–150° da câmera; emote: rosto ≤ 50° da câmera; de costas só em deslocamento ou `costas: true` com motivo | MOTOR + PORTÃO | kit `faz()` gira até ± 45° da câmera no emote; `ROSTO DE COSTAS NO GESTO`*, `DE COSTAS NA AÇÃO`* (> 1,5 s) |
| P14 (§3) | Reação do jogo quando a fala pede | o emote diz o mesmo que a fala (tabela abaixo), de frente, na palavra | DECUPAGEM + REVISOR-p | `acoes`; item P14 |
| P15 (§3) | Variar a ação | o mesmo clipe principal em no máximo 2 tomadas seguidas | PORTÃO | validar `AÇÃO REPETIDA`* |
| P16 (R31) | Leitura e espera calmas | cabeça ≤ 0,1 cm por quadro; gesto com a outra mão ocupada só nos ossos livres | MOTOR + PORTÃO | kit `faz('Read')` (preset calmo); `saltos.mjs`* (mede a cabeça) |
| P17 (4.6, 4.7) | Corpo apoiado, nada atravessa | sola no chão; sentado com a nádega no assento (0,486 no `Bob_SatChair`); sem agachar no ar; corpo fora de móvel, cerca e bicho | MOTOR + PORTÃO | `PZ.apoiar`, kit `encosta()`; `PERSONAGEM AFUNDANDO NO CHÃO`, `PERSONAGEM FLUTUANDO`, `NÁDEGA FORA DO ASSENTO`, `PERSONAGEM ATRAVESSANDO MÓVEL` |
| P18 (§3) | "Olhar" não gira o corpo | sem passinhos para simular olhar; `Bob_LookLeft/Right` não em pé | REVISOR-p | item P18 |
| P19 (CA, lacuna) | Mão e roupa não atravessam o corpo | mão fora do rosto e do tronco; roupa sem atravessar o corpo | REVISOR-p | item P19 |
| P20 (R4 × CLAUDE 3) | Roupa fixa nas dicas; a atividade pelo item na mão (decisão (a)) | `PZ.SOBREVIVENTE` em toda tomada; acessório do jogo só se a ficha pedir | MOTOR | kit (personagem padrão) |
| P21 (R27) | Objeto lançado sai do ponto e do quadro do clipe | sai da ponta medida (vara, mão) no quadro em que o clipe solta, em arco, com efeito na chegada | MOTOR + REVISOR-p | kit `faz()` (quadro de soltar); item P21 |
| P22 (§3b) | Zumbi | parado = clipe parado; sem bote colado; chega andando ao alcance e o golpe pega no passo; golpes do mesmo clipe espaçados ≥ a duração dele; chega pelo lado da tela | MOTOR + REVISOR-p | kit `seq()`; item P22 |
| P23 (§2, §3) | Recipiente e estação ao alcance | cesto, caixa, balde, armário de perfil, com a mão e a boca no quadro; personagem à distância de uso da estação | MOTOR + REVISOR-p | kit `encosta()`; item P23 |

### Reações do jogo (P14)
| a fala | clipe |
|---|---|
| concorda, confirma, solução | `s_emoteyes` |
| nega, erro, "não faça" | `s_emoteno`, `s_emotethumbsdown` |
| "não sei", dúvida | `s_emoteshrug`, `s_emoteundecided` |
| aprovação, dica boa | `s_thumbsup` |
| comemoração, número bom | `s_emoteclap` |
| alerta, "calma" | `s_emotestop` |
| dor, ferida, alívio | `s_painarm`, `s_emotepainleftarm`, `s_emotewipeleftarm`, `s_emotewipebrow` |
| despedida, chamada final | `s_emotewavehi` |

## O — Objetos e bichos
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| O1 (§2) | Objeto apoiado pela base | `min.y` na superfície ± 1 cm; dentro do tampo medido (Box3 do móvel 3D); móvel de sprite com tampo declara `userData.h`; no ar de propósito: `semApoio` | MOTOR + PORTÃO | kit `poe()`/`apoia()`; `OBJETO FLUTUANDO`, `OBJETO AFUNDANDO` |
| O2 (§2) | Objeto fixo no take | não pisca, some, aparece nem troca de lugar; muda de estado só no corte com motivo | MOTOR + PORTÃO + REVISOR-n | `PISCA`*; item O2 |
| O3 (§2, lacuna) | Tamanho do jogo | maior lado = `tamanho_jogo.json` ± 10% (objeto e bicho); objetos lado a lado na mesma escala | MOTOR + PORTÃO | kit `poe()` lê o tamanho; `FORA DO TAMANHO`* |
| O4 (CA) | Nada se mexe sozinho | objeto só se move com alguém mexendo; vento só em planta e árvore | REVISOR-p | item O4 |
| O5 (§2) | Arrumação do jogo | livros em pé, lombada para a câmera, dentro do tampo medido; pilha apoiada peça por peça | REVISOR-p | item O5 |
| O6 (R15) | Bicho virado pelo corpo medido | vetor pelve → cabeça aponta para o alvo (cocho, úbere, mão) ± 30°; cria do lado da barriga, de frente para o úbere | MOTOR + PORTÃO | kit `poe()` (encara pelos ossos); `BICHO VIRADO`* |
| O7 (R10) | Bicho legível | eixo pelve → cabeça entre 50° e 130° da direção da câmera (de lado) | MOTOR + REVISOR-c | kit `poe()`/`enquadra()`; item O7 |
| O8 (§3) | Bicho de fundo parado ou comendo | idle ou o clipe de comer do jogo; anda só com destino e clipe de andar | MOTOR + PORTÃO | kit `poe()`; `DESLIZE`* (bicho) |
| O9 (§3) | Bicho de fundo dentro do quadro | bicho do mapa na borda ou sob a interface vai para dentro do quadro só naquela tomada; o mapa travado não muda | MOTOR | kit `enquadra()` + `poe()` |
| O10 (R16) | Bicho no cercado da espécie | raças e idades variadas dentro dele | DECUPAGEM + REVISOR-p | item O10 |
| O11 (padrao-zumbis) | Zumbis variados | homem e mulher, roupas e cabelos diferentes, pele do jogo; nunca todos iguais nem verdes | MOTOR + REVISOR-p | item O11 |

## T — Tela (título, modal, seta, réplica)
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| T1 (4.3, 4.10) | Zonas dos apps e selo livres | nada de texto, modal ou personagem nas zonas dos apps (tabela acima); selo da build livre | MOTOR + PORTÃO | `ÁREA DOS BOTÕES DO APP`, `PERSONAGEM EMBAIXO DOS BOTÕES DO APP`, `PERSONAGEM NA ÁREA DA DESCRIÇÃO DO APP`; selo* |
| T2 (§4) | Modal em toda fala com item, número, quantidade, estado, comparação ou tempo | senão `sem modal: motivo` na ficha | DECUPAGEM + PORTÃO | `modais` do `tomadas.json`; validar* |
| T3 (§4) | Modal entra na palavra | nada antes da palavra − 3 quadros; cabeçalho junto do 1º elemento (≤ 6 quadros antes) | MOTOR + PORTÃO | kit `palavra()` + `Q.bloco({fala})`; `PALAVRA DA MODAL NÃO ESTÁ NA FALA`, `MODAL COM NÚMERO NO INÍCIO DA TOMADA`, `MODAL ANTES DA PALAVRA`* |
| T4 (§4) | Número da modal é falado | todo número de `lab`/`val`/`titulo`/`frase` está na fala da tomada, salvo `derivado: motivo` | PORTÃO | `MODAL COM NÚMERO NÃO FALADO`, `NÚMERO SEM FATO` |
| T5 (§4, CLAUDE 1) | Nome e ícone do jogo | rótulo de item, moodle e estado igual a `nomes-ptbr.md`; ícone do jogo (`Item_*` → `Status_*`/`Mood_*` → `trait_*` → textura); termo de `_nao-usar` = ERRO | PORTÃO + REVISOR-f | `conferir_roteiro` termo (AVISO → ERRO*) |
| T6 (§4) | Peso certo | níveis A/B/C; 1 ou 2 de nível A por vídeo, visivelmente a mais forte; no máximo 1 número novo por frase e 1 modal A/B por fala | DECUPAGEM + REVISOR-f | `destaque:`; item T6 |
| T7 (§4) | Forma única `Q.bloco` | 800 px, faixa 1285–1545, texto ≥ 28 px, rótulo em 1 linha; sem modal própria no cfg | MOTOR + PORTÃO | `Q.bloco`; `TEXTO VAZANDO DA CAIXA`, `QUEBRA DE LINHA NO RÓTULO`, `TEXTO ESTOURA A TELA`, `TEXTO SOBREPOSTO` |
| T8 (§4) | Modal dinâmica | A/B com ≥ 2 elementos entrando em palavras diferentes; contador corre com a fala; o que a fala compara aparece lado a lado | MOTOR + REVISOR-f | item T8 |
| T9 (§4 × Rf) | Tempo de ler | a última informação fica ≥ 2 s antes do corte (2,5 s com ≥ 3 itens), com câmera ou ação viva (isso não é "parado") | PORTÃO | `MODAL CURTA`* |
| T10 (§4) | Saída limpa | fade de 6 quadros quando a frase seguinte começa; ≤ 2 modais e 1 ficha ao mesmo tempo; nunca corte seco | MOTOR + PORTÃO | `Q.esconde` automático; `TEXTO SOBREPOSTO` |
| T11 (§4, R32) | Algo novo a cada 3 s | câmera, modal ou ação nova em ≤ 3 s | PORTÃO | `NADA NOVO NA TELA`, `TOMADA PARADA NO FIM` |
| T12 (identidade, lacuna) | Título por fala | resume a fala sem contradizer voz e modal; troca com a tomada; 2 linhas no máximo, linha 2 colorida (palavra-chave) | MOTOR + REVISOR-f | item T12 |
| T13 (CLAUDE 4, 4.1) | Tela do jogo = réplica de print | layout do print real, textos PT-BR do jogo, valores do jogo; sem print, cartão; tela larga no tamanho real com a câmera na coluna citada | DECUPAGEM + REVISOR-f | `referencias/telas-do-jogo/`; item T13 |
| T14 (4.3) | Harmonia | bloco largo centrado (folga ≤ 14 px); itens da mesma linha com o mesmo tamanho e espaço; ≥ 12 px entre blocos | MOTOR + PORTÃO | `QUASE CENTRALIZADO`, `TAMANHOS DIFERENTES NA MESMA LINHA`, `ESPAÇAMENTO DESIGUAL NA LINHA`, `BLOCOS COLADOS`, `ENCOSTADO NA BORDA DA TELA` |

## S — Som e voz
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| S1 (R18) | Som só com causa | todo som tem `causa` na tomada, cai a ± 0,1 s do quadro do evento, dentro da tomada, com a causa visível e fora da modal | MOTOR + PORTÃO | kit `som()` disparado pela cena; `SOM SEM CAUSA DECLARADA`, `SOM FORA DO EVENTO`, `SOM DECLARADO SEM SFX NA TOMADA` |
| S2 (4.10, 16 §3) | Som de ação no quadro do contato | martelada no fim da descida; passo no quadro do pé, com o piso certo; ataque do som alinhado ao quadro | MOTOR | kit `som()` ligado a `faz()` |
| S3 (lacuna) | Ambiente pela hora e pelo lugar | grilos e coruja só à noite, pássaros de dia; ambiente sem buraco entre tomadas no mesmo lugar | MOTOR + REVISOR-f | kit `hora()` escolhe o ambiente (pendente); item S3 |
| S4 (CA, 16 §7) | Som não atravessa a troca de cena e varia | sem som cruzando o corte (salvo `livre`); som repetido usa as variantes do jogo | MOTOR + REVISOR-f | item S4 |
| S5 (CLAUDE 2, 13) | Só som e música do jogo, no volume do canal | −16 LUFS (−17 a −15), pico −1,5 dBTP, música −33 LUFS | MOTOR | `build.py` (`canal/padrao-audio.md`) |
| S6 (R33) | Voz cortada só em silêncio real | silêncio ≥ 0,6 s dentro de uma fala = ERRO | MOTOR + PORTÃO | `voz_pausas.py`; `conferir_voz.py` |
| S7 (lacuna) | Voz depois da abertura | 1ª palavra ≥ `OFF` + 0,10 s | PORTÃO | `VOZ ANTES DO FIM DA ABERTURA` |
| S8 (17 2b) | Pausas e ritmo da fala | 1,2 s entre degraus, 0,8 s dentro; 1,8–3,6 palavras/s; silêncio inserido só entre falas | MOTOR + PORTÃO | `pausas` do `ep.json`; `conferir_roteiro` ritmo |
| S9 (§7) | Voz nova refaz tudo sozinha | tempos, sons, gestos e modais presos à palavra mudam com a voz; depois, `revisar.py` e os revisores no vídeo inteiro | MOTOR | kit `palavra()`; ciclo em `canal/portoes.md` |
| S10 (CLAUDE voz) | Pronúncia | termo que a voz erra entra em `projeto/pipeline/pronuncia.json` | REVISOR-f | item S10 |

## N — Continuidade entre tomadas
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| N1 (§3a) | Mãos continuam | estado final das mãos em T(n) = `maos_inicio` de T(n+1); diferença só com corte declarado | MOTOR + PORTÃO | kit `maos()`; `ITEM SUMIU NO CORTE`* |
| N2 (§3a) | Pose e posição continuam | mesmo lugar e mesma câmera: `entra_de: "T<n>.fim"` mistura da última pose; salto > 5 cm no corte = ERRO | MOTOR + PORTÃO | kit `seq()`; `SALTO NO CORTE`* |
| N3 (R3) | Hora só avança | ver L3 | DECUPAGEM + PORTÃO | `HORA VOLTOU`* |
| N4 (lacuna) | Objetos no mesmo estado | porta, item gasto, bicho, objeto: iguais no par de corte, salvo motivo na ficha | REVISOR-n | item N4 |
| N5 (lacuna) | Roupa igual no mesmo dia | mesma roupa em todas as tomadas, salvo troca decupada | REVISOR-n | item N5 |
| N6 (§7) | Ajuste não muda outra tomada | `regressao.py NN depois T<n>` reprova tomada que mudou sem pedido | PORTÃO | `regressao.py` |

## G — Gramática de corte
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| G1 (lacuna) | Eixo de 180° | no corte no mesmo lugar, a câmera fica do mesmo lado da linha personagem ↔ alvo | MOTOR + REVISOR-n | kit `enquadra()`; item G1 |
| G2 (§3a, lacuna) | Corte muda o plano | no mesmo lugar: ângulo ≥ 30° ou tamanho ≥ 25% diferente; senão, sem corte (o plano segue com mistura) | PORTÃO + REVISOR-n | `CORTE SEM MUDANÇA`* |
| G3 (lacuna) | Duração mínima de plano | ≥ 1,5 s por plano, salvo inserto declarado | DECUPAGEM + PORTÃO | `PLANO CURTO`* |
| G4 (§3a) | Corte com motivo | muda lugar, tempo, assunto ou enquadramento; só depois de a ação terminar ou no meio do movimento | DECUPAGEM + REVISOR-n | `transicao` da ficha; item G4 |
| G5 (16 §1) | Causa antes do efeito | o que causa (golpe, mão, bicho) aparece antes ou no mesmo quadro do efeito (som, dano, reação) | MOTOR + REVISOR-n | kit `som()`; item G5 |
| G6 (R11, 16 §7) | O último plano segura | o fim sobe e fica ≥ 1 s com a fala de fecho, sem corte no meio da última palavra | DECUPAGEM + REVISOR-c | item G6 |

## Mapa do histórico: R antigo → id novo
R1 → D1, D2, D3 · R2 → L1 · R3 → L2, L3, L8 · R4 → P20 · R5 → P5 · R6 → D8, P3 · R7 → A2 · R8 → A5 · R9 → A9 · R10 → C2, O7 · R11 → C3, C5, C6, G6 · R12 → D4, D5 · R13 → L4, L11 · R14 → L1 · R15 → O6 · R16 → D9, O10 · R17 → A8 · R18 → S1 · R19 → C1, C3, C4 · R20 → D6 · R21 → D10, K6 · R22 → L12, L13 · R23 → A3, A4, A6 · R24 → L1 · R25 → C7 · R26 → P3, P4 · R27 → P21 · R28 → P10 · R29 → A13 · R30 → P8 · R31 → P16 · R32 → P12, T11 · R33 → S6.
Seções antigas do `qualidade-de-take`: §1 → L · §2 → O, K · §3 → P · §3a → P8–P11, N, G · §3b → P22 · §4 → T · §5 → D7, D11 · §6–7 → `canal/portoes.md`.
