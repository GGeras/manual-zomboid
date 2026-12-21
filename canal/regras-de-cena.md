# Regras de cena — todo vídeo novo (EP60 em diante)

Fonte única das regras de cena: 2D, 3D, dicas e curta. Substitui `qualidade-de-take.md` (R1–R33), as seções 4.x do `processo/11-…`, `criterios-de-aceite.md`, `checklist-producao.md`, `padrao-visual-editorial.md`, `processo/05-…` e `processo/06-…` (texto antigo em `versoes/canal-2026-12-20/`).

**O único erro aceitável num vídeo é dado do jogo ainda não buscado no código.** Todo o resto é impedido pelo motor ou barrado pelo portão. Camadas, fluxo e ciclo de ajuste: `canal/portoes.md`. Roteiro e decupagem: `canal/roteiro.md`.

## Resumo (21/12)
| área | regras | portão existente | portão pendente (`*`) | só revisor |
|---|---|---|---|---|
| D decupagem | 15 | 5 | 8 | 2 (D8, D14) |
| C câmera | 12 | 3 | 9 | 0 |
| L luz e sombra | 18 | 5 | 13 | 0 |
| K camadas | 7 | 0 | 7 | 0 |
| A cenário | 18 | 2 | 16 | 0 |
| P personagem e animação | 26 | 7 | 18 | 1 (P1) |
| O objetos e bichos | 12 | 0 | 12 | 0 |
| T tela | 18 | 5 | 12 | 1 (T13) |
| S som e voz | 10 | 8 | 2 | 0 |
| N continuidade | 7 | 4 | 3 | 0 |
| G corte | 6 | 1 | 5 | 0 |
| V fidelidade ao jogo | 10 | 0 | 10 | 0 |
| **total** | **159** | **40** | **115** | **4** |

- **portão existente:** toda checagem da linha já está no código. **pendente:** a linha tem ao menos um `*` (135 mensagens novas; lista de trabalho em `canal/portoes.md` §7); até existir, o revisor da área confere. **só revisor:** sem medida possível.
- **Meta:** só revisor = juízo estético (composição, sentido, didática visual). Hoje: D8 lógica do jogo, D14 entende sem som, P1 ação com sentido, T13 réplica do print. Linha com portão + item de revisor: o portão mede o número, o revisor julga só o sentido. Achado medível de revisor vira portão no mesmo dia.
- Antes desta revisão (20/12): 127 regras; 26 só com portão existente, 42 com `*` (19 deles já existiam no código), 47 só revisor, 12 sem medida nem revisor; 39 queixas sem regra.

## Decisões do Bruno (20–21/12)
| | decisão |
|---|---|
| (a) roupa | **Fixa** nas dicas (`PZ.SOBREVIVENTE`: jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila). A atividade aparece pelo **item da ação na mão** e, se a ficha pedir, por acessório do jogo (chapéu, avental), nunca trocando a roupa. |
| (b) aprovação | **Sem parada para ok humano** (21/12). Aprova a máquina: `revisar.py` APROVADA + revisores sem achado. Pedido com final segue direto prévia → final → capa → release em rascunho; Bruno/Jose ajustam depois. |
| (c) duração | **60 a 75 s.** Abaixo de 60 s faltou bloco; passou de 75 s, corta uma dica inteira antes da voz. |
| (d) escala | **O mundo de sprite cresce × 1,29.** Personagem = 0,60 da altura do andar, como no jogo. Bicho, item e móvel na razão do jogo, sem escala própria (V3, V10). |
| (e) sombra | **As duas.** A mancha elíptica do jogo sob personagem, zumbi, bicho e veículo (0,66 × luz do ladrilho) + a sombra pintada dos sprites, nunca apagada + a sombra de sol suave como acabamento do canal (L4, L5, V6). |
| (f) noite | **A do jogo:** ≈ 15% do brilho do dia, cinza neutro, + lua até 0,075. Toda cena noturna tem fonte do jogo perto do assunto (lampião, vela, tocha, fogueira); noite sem fonte reprova. Luz por hora e estação pela tabela do `ClimateMain.lua` (L9, V4, V5). |
| (g) além do jogo | **Expressão além do jogo** (Bruno, 21/12): o vídeo DEVE ganhar o que segura a atenção mesmo sem existir no jogo (expressão facial, gesto, reação, ênfase de câmera, animação de acabamento, efeito de cinema), CONTANTO QUE não mude a informação dita nem dê a entender mecânica que o jogo não tem. O que ensina (regra, número, item, ação e o resultado dela, menu, som da ação) segue 100% do jogo. Teste: tirando o acréscimo, a informação muda? Se não muda e não sugere mecânica falsa, **entra sempre**. Revisor nunca reprova acréscimo só por "não existe no jogo". |

## Como ler
- Uma regra por linha: `id (origem) | regra | critério sim/não | dono | checagem`. A origem (R1–R33, §n do `qualidade-de-take`, relatório de 20/12) fica entre parênteses para o histórico achar.
- **Dono:**
  - **MOTOR:** o kit `projeto/tomada.js` (ou o núcleo: `engine.js`, `ep-core.js`, `cenarios.js`, `pz.js`) faz certo sozinho. O episódio chama a função, não refaz. Correção de erro repetível vai para o kit, **nunca só no arquivo do episódio**.
  - **PORTÃO:** `ferramentas/revisar.py NN` mede e reprova o build com ERRO. Nome entre crases = mensagem real do portão (`saltos.mjs`, `inspect.mjs`, `conferir_roteiro.py`, `validar.py`, `KIT:` do `tomada.js`).
  - **`*`** = portão ainda não existe; entre parênteses, **como medir**. Até existir, o revisor da área confere a linha. "(AVISO → ERRO*)" = a mensagem existe, mas o código só avisa (`AVISO_SO` do `inspect.mjs`).
  - **REVISOR-c / -p / -f / -n / -r:** câmera-luz-cenário, personagem-objetos, fala-e-tela, continuidade, roteiro (`.claude/agents/revisor-*.md`). Responde sim/não por id.
  - **DECUPAGEM:** decidido e escrito na ficha da tomada antes de montar (`canal/roteiro.md`); vai para `projeto/epNN.tomadas.json`.
  - **PESSOA:** Bruno ou Jose.
- Portão que lê `window.__tomada`, `__cercas`, `__plantas` ou `__SONS` só roda em episódio montado com o kit; sem o kit sai INFO e o revisor confere.
- **Exceção** só declarada, com motivo: `"aceitos"` no `epNN.ep.json` ou `camera.excecao` no `tomadas.json`. Sem declaração, vale a regra.
- O "como fazer" mora no código (função do kit). Aqui fica só o critério.
- **Ids aposentados** (fundidos, não reusar): C9 → C7 · L6 → L4 · O3 → V10 · O4 → O2 · N3 → L3.

## Zonas da tela (1080×1920; números usados pelas regras)
| zona | onde | regra |
|---|---|---|
| título | caixa `.t1/.t2` no topo, x 40–1040 em todo quadro | nada do assunto entra; cabeça a ≥ 6 px abaixo; nenhum glifo fora (T15) |
| faixa livre do assunto | do pé do título + 6 px até y 1285; x 4%–96% (43–1037) | personagem e bicho da ação inteiros aqui |
| centro do assunto | x 25–75% (270–810) da largura | centro do grupo personagem + alvo (C12) |
| ficha lateral | x 40–300, y 560–960 | só ficha (T16), só na tomada da fala; nunca sobre o assunto |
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
| D2 (R1) | Cada tomada é um lugar montado | ≥ 3 elementos do catálogo do nicho visíveis (≥ 50%) no quadro do meio, fora o personagem, o bicho da ação e o alvo | MOTOR + PORTÃO | `LUGAR VAZIO`* (uids do nicho no frustum, raios ao Box3) |
| D3 (R1, olho-b 20/12) | Plano não se repete | o mesmo plano (alvo a < 2 m e altura da câmera ± 25%) em no máximo 2 tomadas do vídeo inteiro, e nunca 2 seguidas sem mudar hora, plano ou objetos | DECUPAGEM + PORTÃO | `PLANO REPETIDO`* (alvo e altura da câmera de todas as tomadas no ensaio) |
| D4 (R12) | Falta no catálogo: procurar no jogo (`jogo:<nome>`); falta no jogo: `perguntar:` | 0 `perguntar:` aberto quando a cena é montada | PORTÃO | `ERRO decupagem (validar): … "perguntar:" sem resposta` |
| D5 (R12, §3) | Ação sem clipe no catálogo: importar do jogo; faltou no jogo: perguntar | a ação da ficha existe em `acao-clipe.json`; nunca ícone, tela ou pose parada no lugar de uma ação que o jogo tem | DECUPAGEM + PORTÃO + REVISOR-p | `KIT: ação desconhecida`; item D5 |
| D6 (R20) | Fala reescrita = cena remapeada | todo nome de `nomes-ptbr` citado na fala está em `objetos` ou `modais` da mesma T; cada objeto da ficha ≥ 50% visível no quadro do meio | PORTÃO | `ITEM CITADO SEM IMAGEM`* (nomes da fala × `objetos`/`modais` no `conferir_roteiro`; raios ao Box3 do uid no `inspect`) |
| D7 (§5) | Identidade do vídeo no cabeçalho | `luz:`, `acao:`, `destaque:`, `variacoes:`, `estacao:` preenchidos; hora + fonte + canto ≠ vídeo anterior do mesmo nicho | PORTÃO | `validar.py --ep` (cabeçalho); `IDENTIDADE REPETIDA`* (cabeçalho × o do último roteiro do mesmo `nicho:`; `estacao:` vazio) |
| D8 (R6, olho-b) | A cena segue a lógica do jogo | `fato` da tomada cita a mecânica; cada etapa do jogo tem tomada ou corte (obra no local com fantasma; abate em 3 etapas); bicho só segue o personagem pela mecânica declarada (corda na mão), a ≥ 0,8 m | DECUPAGEM + REVISOR-p | item D8 |
| D9 (R16) | Cercado do tipo que o jogo usa | cerca do jogo para a espécie (gado = arame farpado), com mourão; um cercado por espécie | DECUPAGEM + PORTÃO | `CERCA ERRADA PARA O BICHO`* (tipo de cerca de `__cercas` × espécie dentro, tabela do catálogo) |
| D10 (R21) | Objeto montado com o desenho do jogo do estado | armadilha armada/fechada = sprite do Lua pelo estado; malha do item só solta ou na mão; personagem ao lado ou à frente do desenho, nunca atrás; isca na boca, do lado da câmera | DECUPAGEM + PORTÃO | `DESENHO DO ESTADO ERRADO`* (uid do sprite × sprite do Lua pelo `estado` da ficha); `ASSUNTO TAPADO`* (C7) |
| D11 (§5) | O vídeo mostra a família, não um exemplar | 2 a 4 variações aprovadas do mesmo nicho, com função na explicação, ou `variacoes: nenhuma: motivo` | DECUPAGEM + PORTÃO | `validar.py --ep` (cabeçalho) |
| D12 (CLAUDE 14, §2) | 3D do jogo antes de ícone | item com malha do jogo nunca vira ícone no mundo; sem malha: caixa 3D com o sprite do jogo | DECUPAGEM + PORTÃO | `ÍCONE NO LUGAR DA MALHA`* (`Item_*` desenhado na cena quando o catálogo tem a malha) |
| D13 (cobertura, olho-a) | No quadro só o que a ficha pede | personagem visível só se `quem` tem `S`; objeto marcado de outra tomada invisível; humanoide (manequim, espantalho, NPC) só com papel na ficha; item igual ao da fala a < 2 m do alvo = AVISO | DECUPAGEM + PORTÃO | `FORA DA FICHA`* (uids no frustum × `quem`/`objetos`/`alvo`; humanoides marcados no catálogo) |
| D14 (CA 3, 4.11) | A cena encena a fala: entende sem som | quem vê a folha muda (quadro do meio + título) escreve a frase que entende; ≠ fala = achado; ação e clima nunca desmentem a fala | REVISOR-f | item D14 (folha muda) |
| D15 (decisão c) | Duração 60–75 s | voz entre 60 e 75 s | PORTÃO | `DURAÇÃO FORA DE 60–75 s` |

## C — Câmera e enquadramento
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| C1 (R19) | Personagem inteiro na faixa livre | cabeça (+16 cm) ≥ 6 px abaixo do título; pés acima de y 1285; mãos e pés em x 4–96%; em todo quadro medido, inclusive no pan e no plano fechado (o kit troca para médio em vez de cortar) | MOTOR + PORTÃO | `enquadra()`; `CABEÇA ATRÁS DO TÍTULO`, `PERSONAGEM CORTADO NA BORDA`, `PERSONAGEM FORA DO QUADRO` |
| C2 (R10, 4.9, §2) | Bicho, alvo e objeto da fala inteiros e fora da interface | ≥ 95% da caixa (ossos do bicho; Box3 do alvo e de `objetos`) no quadro; ≤ 10% sob título ou modal; cabeça do bicho fora do título; nada cortado por móvel, ícone, chip ou borda; close de objeto no chão mira baixo (`sy` ≈ 0,42) | MOTOR + PORTÃO | `enquadra({quem})`; `MODAL/TÍTULO COBRINDO BICHO`, `CABEÇA DO BICHO NO TÍTULO`, `QUEM CORTADO NA BORDA`, `QUEM SOB MODAL/TÍTULO`, `QUEM FORA DO QUADRO`; `BICHO DA AÇÃO CORTADO NA BORDA` (AVISO → ERRO*); `ALVO CORTADO OU SOB A INTERFACE`* (alvo e `objetos` entram no teste do `quem` sem declarar) |
| C3 (R19, R11, cobertura C11) | Assunto do tamanho de ler | personagem ≥ 6% da altura do quadro; bicho da ação ≥ 8% (154 px); objeto da fala com maior lado ≥ 70 px no quadro do meio (senão plano fechado + seta, K6); fora de `camera.excecao` | MOTOR + PORTÃO | `PERSONAGEM PEQUENO DEMAIS` (AVISO → ERRO*); `ASSUNTO PEQUENO`* (caixa projetada dos ossos / Box3 do uid); `FILEIRA ILEGÍVEL` (fala cita fileira/pilha/dezenas: grupo de ≥ 4 itens soltos a ≤ 0,8 m, cada peça ≥ 70 px e em linha, desvio ≤ 20% do comprimento) |
| C4 (R19, olho-b) | Textura não pixela além do jogo | texel de sprite e chão ≤ 5 px na saída 1080 (zoom limite h 5,0, V2); malha 3D ≤ 2 px; para fechar mais, o objeto 3D (zoom: V2) | MOTOR + PORTÃO | `SPRITE PIXELADO`* (px por texel de cada sprite e textura no frustum) |
| C5 (R11) | Abre do alto, fecha na ação | nos 1,5 s após `OFF`, altura da câmera ≥ 1,5 × a mediana do vídeo; aberto em passagem de tempo, deslocamento e lugar novo; perto só na ação | DECUPAGEM + PORTÃO + REVISOR-c | `ABERTURA SEM PLANO ABERTO`* (altura da câmera no ensaio); item C5 (perto só na ação) |
| C6 (R11) | Sem vazio além do mapa | ≤ 3% dos raios da câmera sem acertar nada (cor da borda: V8) | MOTOR + PORTÃO | `VAZIO PRETO NO QUADRO` |
| C7 (R25, §3, cobertura C12) | Nada tapa o assunto | personagem ≥ 80% visível, rosto sempre; bicho da ação e alvo ≥ 70%; 5 raios no personagem (cabeça, peito, quadril, 2 pés) e 5 no alvo; sprite conta pelo alfa do texel; vale para parede, teto, piso de cima, cerca, vegetação, móvel, bicho e personagem; personagem ao lado do alvo, nunca à frente dele na mesma coluna | MOTOR + PORTÃO | corte de parede (h 0,42) e `encosta()` (lado livre); `PERSONAGEM ESCONDIDO` (hoje 3 pontos, sem sprite); `ASSUNTO TAPADO`* (5 raios com alfa, instanced e transparente) |
| C8 (lacuna, olho-b) | Câmera sem tranco nem pan rápido | altura e zoom mudam ≤ 3% por quadro; sem inversão de sentido em < 10 quadros; pan ≤ 0,35 da largura da tela por segundo, com aceleração e frenagem ≥ 10 quadros | MOTOR + PORTÃO | `enquadra()`; `TRANCO DE CÂMERA`*, `PAN RÁPIDO`* (alvo e altura da câmera por quadro no ensaio) |
| C10 (§1) | Sem contraluz | sol abaixo de 25° de altura: a câmera não olha a menos de 45° do azimute do sol com o personagem de costas para ela | PORTÃO | `CONTRALUZ`* (sol da `hora()` × eixo da câmera × frente do corpo) |
| C11 (olho-a) | Primeiro plano pequeno | o que está a > 1 m à frente do assunto ocupa ≤ 12% do quadro e nunca a faixa livre do assunto; só com `primeiro_plano: motivo`; fade de oclusão só quando cobre cabeça ou peito | MOTOR + PORTÃO | `PRIMEIRO PLANO GRANDE`* (profundidade: fração de pixels mais perto que o assunto − 1 m) |
| C12 (18/12 a, cobertura C13) | Assunto no centro | centro do grupo personagem + alvo em x 25–75% e dentro da faixa livre, no quadro do meio | MOTOR + PORTÃO | `ASSUNTO FORA DO CENTRO` (caixa projetada do grupo, no quadro do meio e no 1º quadro da tomada) |
| C13 (olho-b) | Nada encosta na cabeça | objeto de contraste (pedra, poste, cerca, borda de móvel) a ≥ 12 px da silhueta da cabeça | MOTOR + PORTÃO | `TANGENTE NA CABEÇA`* (máscara do personagem × máscara dos objetos, render de id) |

## L — Luz e sombra
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| L1 (R2, R14, R24) | Uma luz em tudo | chão, cerca, planta, móvel, item, bicho e personagem no mesmo sol, céu e fonte; sprite e malha com a mesma luz por ladrilho (`luzMapa` padrão); todo mesh novo recebe luz e sombra na criação | MOTOR + PORTÃO | `luzAutomatica()`, `luzMapa()`; `CONSOLE: LUZ: sem luz` |
| L2 (R3) | A hora move sol, cor e sombra juntos | rumo da sombra de sol ≤ 5° do rumo da hora; nunca só filtro | MOTOR + PORTÃO | `hora()` + `setCam`; `SOMBRA FORA DA HORA` |
| L3 (R3 × §1) | A hora só avança | `hora[0]` de T(n+1) ≥ `hora[1]` de T(n); volta só com corte declarado | DECUPAGEM + PORTÃO | `HORA VOLTOU`, `KIT: hora voltou` |
| L4 (R13, decisão e, olho-a) | Sombra visível e da condição | dia limpo: chão sob a pelve ≤ 0,75 × chão a 1 m (mancha + sol), personagem e bicho do mesmo quadro na mesma razão (± 0,15); chuva, nublado, interior e noite: sem sombra de sol (chão a 1,5 m no rumo do sol ≥ 0,9 × o lado oposto), só a mancha (V6) | MOTOR + PORTÃO | `hora()`; `SOMBRA FRACA`*, `SOMBRA DE SOL FORA DA CONDIÇÃO`* (razões de brilho no `inspect`) |
| L5 (lacuna, decisão e) | Sombra pintada nunca apagada; nada pisca | sombra do PNG do sprite visível (fim do `semSombraPng`); sombra de sol de sprite e malha no mesmo rumo; sombra plana com `polygonOffset`; pisca = diferença > 2/255 quadro a quadro em área parada | MOTOR + PORTÃO | `SOMBRA PINTADA APAGADA`* (`EP.semSombraPng` ligado ou alfa de sombra zerado no carregar); `PISCA`* (diferença entre quadros vizinhos fora do que se move) |
| L7 (§1) | Fonte do jogo em cena entra acesa | fogueira, vela, lampião, lareira, fogão: `luz(id)` ligada; apagada só com `apagada: motivo` na ficha | MOTOR + PORTÃO | `FONTE APAGADA`* (objeto com `luz()` no catálogo e luz desligada sem motivo); `FICHA × IMAGEM` (`fontes` acesa/apagada da ficha ou "fogueira/lampião/vela apagada" no lugar, luz ou objetos × luz real a ≤ 1,2 m da fonte no quadro) |
| L8 (§1) | Lampião aceso só no escuro | aceso a partir de 18,6 h no verão (pôr do sol da estação − 1,2 h, V4) ou em interior sem janela; de dia, apagado | MOTOR + PORTÃO | `lampiao()` do kit; `LAMPIÃO DE DIA`* (lampião ativo com `hora` abaixo do limite da estação) |
| L9 (§1, decisão f) | Noite tem fonte do jogo perto do assunto | a partir de 18,7 h no verão (pôr do sol − 1,1 h) e em interior escuro: fonte do jogo acesa a ≤ 3 m do assunto e dentro do raio dela (V5); quem clareia o assunto é a fonte, nunca o ambiente | MOTOR + PORTÃO | `KIT: assunto sem fonte` |
| L10 (§1, cobertura) | Assunto é o ponto mais claro | brilho médio do personagem, do bicho da ação e do alvo ≥ 0,8 × a média do quadro | PORTÃO | `PERSONAGEM MAIS ESCURO QUE O FUNDO` (AVISO < 0,75 → ERRO < 0,8*); `ASSUNTO ESCURO`* (bicho e alvo pela máscara) |
| L11 (R13, R19, olho-b) | Assunto legível, nada estourado | personagem ≥ 45 de brilho; exterior de dia ≥ 95; à noite o ambiente segue V4 e o assunto ≥ 45 pela fonte; parede e chão nunca branco puro; pele e mãos com pico ≤ 240 | PORTÃO | `PERSONAGEM ESCURO DEMAIS`, `LUZ CLARA DEMAIS`, `LUZ CHAPADA`, `LUZ ESTOURADA`; `LUZ ESCURA DEMAIS` (à noite pela tabela V4*); `PELE ESTOURADA`* (pico na máscara do personagem) |
| L12 (R22, cobertura) | Luz pontual suave | `decay` 1; fonte ≥ 0,9 m do chão; chão junto da fonte sem branco e ainda claro a 3 m; fonte no chão a < 1 m do personagem: rosto ≤ peito em brilho | MOTOR + PORTÃO | preset `luz()`; `LUZ ESTOURADA`; `LUZ POR BAIXO`* (brilho do rosto × peito na máscara) |
| L13 (§1, R22) | Luz na mão sai do objeto | lampião ou lanterna na mão = luz ativa a ≤ 0,3 m da mão, à frente do corpo; lanterna aponta o rumo do rosto ± 20° e mexe devagar | MOTOR + PORTÃO | `maos()` liga a luz do item; `LUZ NA MÃO APAGADA`* (item com `luz` na mão × PointLight a ≤ 0,3 m) |
| L14 (§1, fidelidade §7, olho-a) | Sem luz inventada, filtro, tinta nem vinheta nas dicas | toda luz tem objeto-fonte do jogo (ou é o sol/céu da hora); nada de luz só no personagem; sem tinta de cor como "tempo passando"; sem vinheta nem degradê CSS (canto ≥ 0,8 × centro); look só em vídeo 3D/cinema | MOTOR + PORTÃO | `LUZ SEM FONTE`* (luz sem objeto-fonte pai), `VINHETA`* (brilho dos cantos × centro), `COR FORA DA HORA`* (matiz médio × matiz da tabela V4, Δ > 25°) |
| L15 (lacuna) | Luz e chão medidos no começo, meio e fim | luz, chão liso, vazio, cabeça × título e borda no 1º (+2), no meio e no último (−2) quadro de cada tomada | PORTÃO | `inspect.mjs` (3 amostras por tomada) |
| L16 (§1, perdida) | Fonte acende e apaga com causa | intensidade muda só com `acende`/`apaga` na ficha, em rampa de 3–10 quadros; salto > 50% em 1 quadro = ERRO | MOTOR + PORTÃO | `luz()`; `LUZ PULOU`* (intensidade das luzes por quadro) |
| L17 (R24, perdida) | Malha do avesso | 0 malha com > 20% dos triângulos contra a normal | MOTOR + PORTÃO | `geomEspelho`; `MALHA DO AVESSO`* (normais na carga) |
| L18 (olho-a) | Uma janela de hora por vídeo | hora da última tomada − hora da 1ª ≤ 4 h, salvo `passagem` decupada; nunca dia ↔ noite ida e volta | DECUPAGEM + PORTÃO | `JANELA DE HORA`* (`hora` do `tomadas.json`) |
| L19 (olho-a) | Clima nunca na frente do assunto | névoa, chuva e neve não lavam o assunto: véu ≤ 20% sobre a máscara do personagem; contraste personagem × fundo imediato ≥ 1,4:1 | MOTOR + PORTÃO | `CLIMA NA FRENTE`* (quadro com e sem a camada de clima, diferença na máscara) |

## K — Camadas (ordem de desenho e HUD)
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| K1 (lacuna) | Ordem fixa da tela | cena 3D < seta/placa no mundo < título < modal e ficha < logo/selo | MOTOR + PORTÃO | `ep-core` (z-index); `ORDEM DA TELA`* (z-index computado no DOM) |
| K2 (§2 × 4.7, cobertura) | A profundidade real decide quem tapa quem | o que está atrás nunca tapa: 1º sprite atingido no raio câmera → cabeça, mãos e pés com base atrás do assunto = ERRO; o que está na frente segue C7 e C11; caixa de profundidade do jogo (V9) | MOTOR + PORTÃO | ordem iso de `poe()`/`faz()`; `ORDEM DE DESENHO`* (raio câmera → osso; base do 1º sprite × base do assunto) |
| K3 (4.7) | Personagem em contato com o móvel fica por cima dele | sentado, apoiado ou mexendo no tampo: ≥ 95% do corpo visível contra o sprite do móvel; fora do contato, profundidade normal | MOTOR + PORTÃO | `encosta()`; `MÓVEL SOBRE O CORPO`* (raios aos ossos contra o sprite do móvel em contato) |
| K4 (§2) | Item dentro ou em cima de móvel de sprite aparece | ≥ 80% do item visível sobre cocho, fogão, composteira | MOTOR + PORTÃO | `ITEM ESCONDIDO NO MÓVEL`* (raios ao Box3 do item contra o sprite) |
| K5 (§4) | HUD não tapa o assunto | modal e ficha não cobrem o personagem (cabeça incluída), o bicho da ação nem o alvo | MOTOR + PORTÃO | `enquadra()`; `MODAL COBRINDO O PERSONAGEM`, `MODAL/TÍTULO COBRINDO BICHO`; `FICHA SOBRE O ASSUNTO`* (caixa da ficha × máscara) |
| K6 (R21, §2, perdida) | Seta e placa no mundo | objeto pequeno que é o assunto (C3) ganha seta e fica na luz; a ponta mira o topo real do alvo (≤ 10 cm); seta fora do título e da modal; a mesma informação nunca em placa e modal | MOTOR + PORTÃO | `SETA FORA DO ALVO`* (ponta × topo do Box3 do alvo; caixa da seta × título/modal); `SETA NO ROSTO` (seta ▼ a < 12 px da cabeça projetada, `tela.mjs`) |
| K7 (olho-a, olho-b) | Transição da abertura não cobre título nem modal | título e modal com opacidade 0 até `OFF` + fim da transição; nenhum efeito de transição acima do título; ≥ 95% da caixa do título livre do efeito quando ele entra | MOTOR + PORTÃO | `TÍTULO SOB A TRANSIÇÃO`* (opacidade de `.t1/.t2` e pixels do efeito na caixa do título até `OFF` + 0,3 s) |

## A — Cenário e vida do lugar
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| A1 (lugares, 17 §5) | Um lugar por vídeo, o lugar travado do nicho | `cenario_para.py`; a variação vem de pontos, estados e câmeras dentro dele; trocar só se a fala pedir | DECUPAGEM + PESSOA + PORTÃO | `validar.py --ep` (`nicho:`); Jose trava o lugar |
| A2 (R7, 4.7, olho-a) | Chão natural, de uma camada, sem emenda reta | rural = terra, capim, folhas; sem piso de madeira na terra; um chão por lugar; transição com o blend do jogo, sem emenda reta > 3 ladrilhos; ≥ 12% do quadro liso = ERRO | MOTOR + PORTÃO | `CHÃO LISO`; `EMENDA RETA`* (borda entre dois chãos no mapa: segmento alinhado > 3 ladrilhos) |
| A3 (R23) | Vida do lugar | 3 a 5 coisas que o jogo põe ali (lista abaixo), malha 3D do jogo (planta sem malha: desenho do jogo), sorteio fixo fora do assunto, do caminho e das cercas | MOTOR + PORTÃO + REVISOR-c | `espalha(nicho)`; `CHÃO LISO`, `LUGAR VAZIO`* (D2); item A3 (é do jogo e do nicho) |
| A4 (R23, cobertura) | Sem grade, distribuição natural | manchas por ruído; uma espécie por touceira; mesmo desenho nunca no ladrilho vizinho (miúdos incluídos); > 5 iguais no quadro aviso, > 8 erro | MOTOR + PORTÃO | `espalha()`; `SPRITE REPETIDO`; `SPRITE VIZINHO IGUAL`* (miúdos e instanced contados; mesmo desenho em ladrilho vizinho) |
| A5 (R8) | Cercas fechadas | mourão em toda quina, ponta e batente; mato não passa por cima do trilho | MOTOR + PORTÃO | `fecharCercas`; `CERCA ABERTA`* (ponta de trilho sem mourão em `__cercas`) |
| A6 (R23, olho-b) | Nada atravessa cerca | objeto, planta, bicho e personagem > 5 cm dentro da cerca = ERRO (fora da porteira aberta) | MOTOR + PORTÃO | `semAtravessar`, `poe()`; `BICHO NA CERCA`, `KIT: bicho na cerca`, `CONSOLE: CERCA` (aviso); `PERSONAGEM NA CERCA`* (ossos × caixa da cerca) |
| A7 (lacuna, olho-b) | Planta e bicho não atravessam bicho nem personagem | base de vegetação dentro da pegada (+ 0,2 m) de bicho ou personagem some; caixas de ossos de dois bichos (ou bicho e personagem) não se cruzam > 5 cm | MOTOR + PORTÃO | `poe()`/`faz()`; `PLANTA NO BICHO`; `PLANTA NO PERSONAGEM`*, `BICHO DENTRO DE BICHO`* (pegada × base; caixas de ossos) |
| A8 (R17, 4.4) | Móvel com a frente certa | móvel que encosta: costas para a parede; conjunto com a mesma frente; cortina e tábua da mesma borda da janela | MOTOR + PORTÃO | `orient.js`; `DIREÇÃO DO SPRITE` (AVISO → ERRO*) |
| A9 (R9) | Coisa em cima de móvel: móvel 3D | móvel com objeto no tampo é o 3D (`m3d`) | MOTOR + PORTÃO | `MÓVEL DE SPRITE COM OBJETO`* (objeto apoiado em móvel sem `m3d`) |
| A10 (4.8, 4.4 perdida) | Janela em todo vão, janela livre | vão aberto tem caixilho + cortina do jogo; nada a < 0,5 m na frente da janela de uso | MOTOR + PORTÃO | `VÃO SEM JANELA`*, `JANELA TAPADA`* (vão de parede sem sprite de janela; Box3 na frente do vão) |
| A11 (4.6, 4.9, 4.11) | Casa e objeto com sentido | cômodo com função e os móveis dele; sem móvel repetido no cômodo; objeto grande só com função; objeto e ação só onde o jogo os põe (carpintaria na bancada, não na mesinha) | PORTÃO + REVISOR-c | `MÓVEL REPETIDO NO CÔMODO`* (mesmo sprite 2× no cômodo); item A11 (função) |
| A12 (4.2, olho-a) | Clima de verdade | neve: ≥ 30% do chão visível branco e bordas geladas; chuva: poças, céu cinza, sem sombra de sol (L4); calor: sol forte | DECUPAGEM + PORTÃO | `clima`/`neve()`/`pocas()`; `CLIMA SEM CHÃO`* (fração branca do chão com `clima: neve`; poças com `chuva`) |
| A13 (R29, §2) | Porta e porteira abertas inteiras | aberta = a mesma folha inteira girada na dobradiça (todas as peças com o mesmo pivô e giro); nada embaixo da folha; quem passa encontra aberta | MOTOR + PORTÃO | `porteira.abrir()`; `PORTEIRA PELA METADE`* (peças da folha: pivô e ângulo iguais); `PERSONAGEM NA CERCA`* (A6) |
| A14 (lacuna) | Nada no caminho | pé > 3 cm dentro da caixa de item ou móvel solto = ERRO | MOTOR + PORTÃO | `espalha()` com zonas reservadas; `OBJETO NO CAMINHO` |
| A15 (olho-a) | Casa cortada como no jogo | parede do lado da câmera cortada a 0,42 m em todo o contorno, nunca removida; fundação e siding abaixo do piso nunca à vista | MOTOR + PORTÃO | corte de parede do kit; `FUNDAÇÃO EXPOSTA`* (pixels de fundação/siding abaixo do piso > 0,5% do quadro) |
| A16 (CLAUDE 14, R24, cobertura) | Desenho e textura inteiros e limpos | caixa do sprite contém todo o alfa > 0 do PNG; objeto de 2+ ladrilhos com todas as peças; sem linha na emenda; sem borda branca (`alfaLimpo`); textura do topo presente | MOTOR + PORTÃO | `C.obj` (caixa pelo alfa); `SPRITE CORTADO`*, `PEÇA FALTANDO`* (alfa fora das faces; pares do jogo no catálogo); `COSTURA NA ÁGUA / LINHA DE EMENDA` (linha fina na diagonal do ladrilho, inclinação ± 0,5, com água do jogo de um lado, a mesma cor dos dois lados e ≥ 120 px seguidos na saída 1080) |
| A17 (cobertura) | Efeito visual registrado | partícula, fumaça, fogo, brilho e poeira só com id `efeito.*` do catálogo: do jogo quando o jogo tem; acabamento do canal (poeira no ar, halo do lampião) permitido pela decisão (g) se não muda a informação, também com id | MOTOR + PORTÃO | `EFEITO FORA DO CATÁLOGO`* (Points/Sprite sem uid do catálogo) |
| A18 (olho-a) | Beira d'água do jogo | margem com a transição do jogo (areia, junco, pedra), sem segmento reto > 3 ladrilhos | MOTOR + PORTÃO | `MARGEM RETA`* (polígono da margem no mapa) |

### Vida do lugar por nicho (A3)
- **fazenda:** fardo e tufo de feno, balde, ancinho, enxada, foice, caixote, saco; mudas e plantas fora das cercas.
- **quintal/rua:** tufo de grama, dente-de-leão, pedra, plantas, ferramenta de jardim.
- **mata:** galho, tronco, pedra, pinha, cogumelo, folhas. `d_generic_1_*` é pedra/galho, não mato.
- **lago:** grama com tufo, dente-de-leão, urtiga; areia com pedra e galho na beira; nada na água nem no píer.

## P — Personagem e animação (clipe certo, posição certa, item certo)
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| P1 (§3) | Ação com sentido lógico | ordem: ação do tema → ação de contexto → `sem_acao: motivo` (P25); nunca gesto para preencher nem ação que a fala desmente | DECUPAGEM + REVISOR-p | item P1 |
| P2 (lacuna) | Clipe certo da ação | a ação toca o clipe do jogo para ela (`acao-clipe.json`); variante Low/Mid/High pela altura do alvo (mão do clipe ± 0,2 m do alvo); fora do conjunto da ação > 6 quadros = ERRO | MOTOR + PORTÃO | `faz(acao)`; `CLIPE FORA DA AÇÃO`, `KIT: clipe fora da ação`, `KIT: alvo fora da altura do clipe` |
| P3 (R6, R26) | Posição certa: mão no alvo | nos quadros de contato, mão a ≤ 10 cm do alvo (falha em > 40% da janela = ERRO); frente do corpo ≤ 35° do alvo; corpo fora da caixa do alvo | MOTOR + PORTÃO | `encosta()`; `MÃO LONGE DO ALVO`, `FRENTE FORA DO ALVO`, `KIT: alvo longe da mão do clipe`, `KIT: sem contato medido para`; `CORPO DENTRO DO ALVO`* (ossos × Box3 do alvo) |
| P4 (R26) | Móvel pelo lado de uso | pelve a 0,30–0,45 m da borda, no terço central do lado comprido, de frente para o tampo | MOTOR + PORTÃO | `encosta()`; `KIT: encosta sem lado livre para`; `LADO DE USO`* (pelve × Box3 do tampo) |
| P5 (R5, CA 2, perdidas 9–10) | Item certo na mão, virado certo | malha de mão do jogo; osso certo (Prop1 = direita, Prop2 = esquerda); maior lado = tamanho do jogo ± 10%; encaixe do jogo (rotação ± 10°), nunca de cabeça para baixo nem esticado; lanterna aponta o rumo do rosto ± 20° | MOTOR + PORTÃO | `maos()`; `ITEM DA MÃO ERRADO`, `ITEM NO OSSO ERRADO`, `ITEM FORA DO TAMANHO`, `ITEM NA MÃO SEM DECLARAÇÃO`, `KIT: malha de mão ausente`, `KIT: item sem tamanho do jogo`; `ITEM VIRADO NA MÃO`* (rotação local × encaixe de `models_items`); `PONTA NO CHÃO` (item longo ≥ 0,8 m na mão com a ponta abaixo do joelho ou do quadril − 15 cm fora de pousar e pescar), `ITEM EM POSE ERRADA` (ponta da linha da vara no chão junto do pé) |
| P6 (§2, §3a) | Item não duplica, não surge, não some | a mesma peça na mão e no chão = ERRO; liga/desliga a > 3 quadros de `pega`/`larga`/corte declarado = ERRO; ação que pede item com a mão vazia = ERRO | MOTOR + PORTÃO | `maos()`; `ITEM DUPLICADO`, `ITEM SURGIU/SUMIU`, `MÃO VAZIA NA AÇÃO`; `MESMO ITEM DUPLICADO NA CENA` (o mesmo tipo de item na mão e no chão à vista ≥ 30%, sem os dois em `objetos` da ficha) |
| P7 (§2) | Item que sai da mão é pousado à vista | `larga` com `onde` visível e a ação de pousar; o que some pela fala some num corte com motivo | DECUPAGEM + MOTOR + PORTÃO | `maos()` cria a malha de chão e apoia; `ITEM SURGIU/SUMIU` |
| P8 (R30 vence 3a) | Toda troca de clipe por mistura | mistura de 7–10 quadros (raiz parada); giro de 12–14; pose > 5 cm num quadro isolado = ERRO; pose ou corpo > 8 cm no corte = ERRO | MOTOR + PORTÃO | `seq()`; `SALTOS` (pose > 5 cm isolada), `SALTO NO CORTE` (mesmo plano, mistura ou mesmo lugar — mesmo "ponto N" ou ≥ 3 objetos fixos à vista — mesmo com corte: pelve 8 cm, rumo do corpo e rosto 3D 15°, no 1º quadro assentado; deslocamento declarado libera) |
| P9 (§3a) | Pose muito diferente usa o clipe de passagem | em pé ↔ sentado, agachado, deitado: clipe do jogo (sentar, levantar, agachar), nunca mistura direta; sentar chega pela frente e senta recuando | MOTOR + PORTÃO | `faz()`/`seq()`; `PASSAGEM SEM CLIPE`* (pelve muda > 30 cm de altura em < 10 quadros sem clipe de passagem) |
| P10 (R28) | O corpo só anda com o clipe de andar | velocidade da rota = `VEL` do clipe; ao parar, a posição congela; pé de apoio parado ≤ 2 cm por quadro | MOTOR + PORTÃO | `seq()`; `DESLIZE` |
| P11 (§3a, 4.10) | Giro pelo lado curto | ≤ 180°, nunca em 1 quadro nem parado no eixo; curva correndo com o clipe de curva do jogo | MOTOR + PORTÃO | `seq()`; `SALTOS` |
| P12 (R32, CA 2, perdida 13) | Gesto e ação inteiros, presos à palavra | clipe com antecipação, impacto e volta; termina em pose de descanso ≥ 3 quadros antes do corte; ação longa contada de trás do quadro marcado; com as tomadas × 0,8: 0 saltos e modais completas | MOTOR + PORTÃO | `palavra()`, `seq()`; `GESTO CORTADO`* (tempo do clipe no corte < duração − 3 quadros); `TESTE 0,8`* (`revisar.py` roda `saltos.mjs` com as tomadas × 0,8) |
| P13 (§3, cobertura) | Ação de perfil, gesto de frente | ação: frente do corpo a 30°–150° da câmera; emote: rosto ≤ 50° da câmera; de costas (rosto > 110°) ≤ 1,5 s seguidos, só em deslocamento ou `costas: motivo`; rota longa na horizontal da tela | MOTOR + PORTÃO | `faz()` gira até ± 45° no emote; `ROSTO DE COSTAS NO GESTO`; `DE COSTAS NA AÇÃO`* (ângulo rosto × câmera por quadro); `DE COSTAS NA FALA-CHAVE` (palavra da modal: rosto 3D > 110° da câmera na mediana dos 15 quadros, salvo `costas` na ficha) |
| P14 (§3, olho-b) | Reação do jogo quando a fala pede | emote da tabela abaixo, de frente, na palavra; fala ou título com "não" ⇒ emote de negação | DECUPAGEM + PORTÃO + REVISOR-p | `REAÇÃO FALTANDO`* (palavra-chave da fala × clipe da tabela); item P14 (o emote diz o mesmo que a fala) |
| P15 (§3) | Variar a ação | o mesmo clipe principal em no máximo 2 tomadas seguidas | PORTÃO | `AÇÃO REPETIDA`* (clipe principal de `acoes` no `tomadas.json`) |
| P16 (R31) | Leitura e espera calmas | cabeça ≤ 0,1 cm por quadro; gesto com a outra mão ocupada só nos ossos livres | MOTOR + PORTÃO | `faz('Read')` (preset calmo); `CABEÇA AGITADA`* (osso da cabeça por quadro no `saltos.mjs`) |
| P17 (4.6, 4.7, 4.11, olho-a, olho-b) | Corpo apoiado, nada atravessa | sola no chão; sentado com a nádega no assento (0,486 no `Bob_SatChair`); agachado com apoio (pelve < 0,6 m só com superfície a < 0,5 m); corpo fora de móvel, objeto, cerca, carro, parede, bicho e outro personagem (zumbi de fundo incluído) | MOTOR + PORTÃO | `PZ.apoiar`, `encosta()`; `PERSONAGEM AFUNDANDO NO CHÃO`, `PERSONAGEM FLUTUANDO`, `NÁDEGA FORA DO ASSENTO`, `PERSONAGEM ATRAVESSANDO MÓVEL`, `PERSONAGEM ATRAVESSANDO A SUPERFÍCIE`; `AGACHADO NO AR`*, `PERSONAGEM ATRAVESSANDO OBJETO`* (ossos × Box3 de objeto solto, carro, parede e outro corpo) |
| P18 (§3) | "Olhar" não gira o corpo | sem passinhos para simular olhar; `Bob_LookLeft/Right` não em pé | PORTÃO | `GIRO SEM PASSO`* (≥ 2 giros sem deslocamento em 2 s; clipe Look em pé) |
| P19 (CA, olho-a) | Mão e roupa não atravessam o corpo | mão e item a ≥ 8 cm da cabeça fora de comer, beber e ler; roupa sem atravessar o corpo | PORTÃO + REVISOR-p | `MÃO NO ROSTO`* (ossos da mão e Box3 do item × cabeça); `ROSTO TAPADO PELO ITEM` (rosto virado ≤ 100° da câmera: > 20% do rosto à vista coberto pela malha do item da mão, raios na cabeça); item P19 (roupa) |
| P20 (decisão a) | Roupa fixa nas dicas; a atividade pelo item na mão | `PZ.SOBREVIVENTE` em toda tomada; acessório do jogo só se a ficha pedir | MOTOR + PORTÃO | `ROUPA FORA DO PADRÃO`* (lista de roupa da cena × padrão + acessório da ficha) |
| P21 (R27) | Objeto lançado sai do ponto e do quadro do clipe | sai da ponta medida (≤ 5 cm) no quadro em que o clipe solta, em arco, com efeito na chegada | MOTOR + PORTÃO | `faz()` (quadro de soltar); `PROJÉTIL FORA DA PONTA`* (1ª posição do projétil × ponta medida) |
| P22 (§3b, perdida 14) | Zumbi | parado = clipe parado; chega andando ao alcance e o golpe pega no passo; a < 0,8 m ataca em ≤ 15 quadros; golpes do mesmo clipe espaçados ≥ a duração dele; chega pelo lado da tela; cai do lado do golpe; corpo no chão não some nem treme; golpe sem morte: recua e espera longe; câmera centrada entre os dois | MOTOR + PORTÃO + REVISOR-p | `seq()`; `ZUMBI COLADO`* (< 0,8 m sem atacar > 15 quadros); item P22 (queda e reação) |
| P23 (§2, §3) | Recipiente e estação ao alcance | cesto, caixa, balde, armário de perfil, com a mão e a boca no quadro; personagem à distância de uso da estação | MOTOR + PORTÃO | `encosta()`; `MÃO LONGE DO ALVO`, `FRENTE FORA DO ALVO` |
| P24 (olho-a) | Personagem e bicho sempre opacos | opacidade 1 em todo quadro; some só por corte ou saindo do quadro | MOTOR + PORTÃO | `PERSONAGEM TRANSLÚCIDO`* (`material.opacity` < 1 ou `transparent` nos meshes do personagem e do bicho) |
| P25 (olho-a, olho-b) | Sem ação curto e olhando o assunto | `sem_acao` ≤ 3 s seguidos e nunca em 2 tomadas seguidas; cabeça e peito virados para o assunto ± 45°, a ≤ 0,8 m dele; de frente para a câmera só em emote | DECUPAGEM + PORTÃO | `PARADO SEM AÇÃO`* (tempo de `sem_acao`/clipe parado), `NÃO OLHA O ASSUNTO`* (rumo da cabeça × vetor até o alvo) |
| P26 (olho-b) | Obra em parede: parede lateral à câmera | ação em parede, janela ou porta só onde a normal da parede fica a 45°–135° do eixo da câmera; personagem de perfil | DECUPAGEM + PORTÃO | `AÇÃO DE COSTAS NA PAREDE`* (normal da parede-alvo × eixo da câmera) |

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
| O1 (§2, cobertura, olho-a) | Objeto apoiado pela base, em superfície que suporta | `min.y` na superfície ± 1 cm, dentro do tampo medido (V9); item em recipiente com a base no fundo ou no nível do conteúdo ± 1 cm; sprite sobre móvel pela base do desenho; água não suporta (O13); no ar de propósito: `semApoio` | MOTOR + PORTÃO | `poe()`/`apoia()`; `OBJETO FLUTUANDO`, `OBJETO AFUNDANDO`; `SPRITE FLUTUANDO`*, `ITEM NA PAREDE DO RECIPIENTE`* (base do desenho × `userData.h`; base do item × fundo do recipiente); `ITEM SOLTO NO AR` (base > 5 cm acima do apoio sem `semApoio`; item pequeno no chão ≥ 0,3 m atrás do corpo desenhado a ≤ 30 px do tronco, entre o pescoço e a pelve) |
| O2 (§2, CA) | Objeto fixo no take; nada se mexe sozinho | não pisca, some, aparece nem troca de lugar; muda de estado só no corte com motivo; só se move com alguém mexendo (mão a ≤ 10 cm) ou `anima` declarado; vento só em planta e árvore | MOTOR + PORTÃO | `PISCA`* (L5); `OBJETO SE MOVEU`* (xz do uid sem osso ou `anima` declarado) |
| O5 (§2, CA, cobertura O14) | Objeto na pose de uso e na arrumação do jogo | vela, lampião, garrafa, pote em pé; item solto deitado na face maior; livro de estante em pé, lombada para a câmera, dentro do tampo; pilha apoiada peça por peça | MOTOR + PORTÃO | `poe()` lê a pose; `OBJETO TOMBADO`* (eixo up × lista `em_pe` do catálogo) |
| O6 (R15) | Bicho virado pelo corpo medido | vetor pelve → cabeça aponta o alvo (cocho, úbere, mão) ± 30°; cria do lado da barriga, de frente para o úbere | MOTOR + PORTÃO | `poe()` (encara pelos ossos); `BICHO VIRADO`* (ossos pelve → cabeça × alvo) |
| O7 (R10, cobertura) | Bicho e item da fala legíveis | eixo pelve → cabeça do bicho e eixo maior do item da fala a 50°–130° da direção da câmera (de lado) | MOTOR + PORTÃO | `poe()`/`enquadra()`; `BICHO DE QUINA`* (ângulo dos ossos e do Box3 × câmera) |
| O8 (§3, olho-a) | Bicho anda só com clipe e entra andando | parado: idle ou comer do jogo; anda só com destino e clipe de andar (pé ≤ 2 cm/quadro); entra de fora do quadro andando ou já está no 1º quadro | MOTOR + PORTÃO | `poe()`; `DESLIZE (bicho)`*, `BICHO SURGIU`* (caixa de ossos nasce dentro do quadro depois do quadro 0) |
| O9 (§3, olho-b) | Bicho de fundo inteiro dentro ou inteiro fora | todo bicho ≥ 7% da altura: caixa 5–95% visível = ERRO; ≤ 10% sob título ou modal; vai para dentro do quadro só naquela tomada (o mapa travado não muda) | MOTOR + PORTÃO | `enquadra()` + `poe()`; `BICHO DE FUNDO CORTADO`*, `BICHO DE FUNDO SOB A INTERFACE`* (o teste do `quem` em todo bicho) |
| O10 (R16) | Bicho no cercado da espécie | dentro do cercado da espécie, raças e idades variadas | DECUPAGEM + PORTÃO | `BICHO FORA DO CERCADO`* (xz do bicho no polígono do cercado de `__cercas`) |
| O11 (padrao-zumbis) | Zumbis variados | homem e mulher, roupas e cabelos diferentes, pele do jogo, nunca verdes; > 2 iguais no quadro = ERRO | MOTOR + PORTÃO | `ZUMBIS IGUAIS`* (sexo + roupa + cabelo por zumbi) |
| O12 (cobertura, olho-a) | Nada atravessa nada | Box3 de dois objetos (ou objeto e parede) cruzados > 2 cm = ERRO, salvo `dentro:` declarado (cesto, prateleira) | MOTOR + PORTÃO | `poe()`; `OBJETO DENTRO DE OBJETO`* (Box3 × Box3 e × paredes) |
| O13 (cobertura) | Água não é chão | pé, objeto pousado ou móvel sobre ladrilho de água (± 0,1 m) = ERRO; na água só boia, linha e peixe fisgado | MOTOR + PORTÃO | `NA ÁGUA`* (xz × grade de água do mapa) |
| O14 (olho-a) | Barricada no vão | tábua com o centro no vão da janela (± 5 cm); sprite de barricada do jogo pelo estado (1 a 4 tábuas) | MOTOR + PORTÃO | `BARRICADA FORA DO VÃO`* (Box3 da tábua × Box3 do vão) |

## T — Tela (título, modal, ficha, seta, réplica)
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| T1 (4.3, 4.10) | Zonas dos apps e selo livres | nada de texto, modal, ficha ou personagem nas zonas dos apps; selo da build livre | MOTOR + PORTÃO | `ÁREA DOS BOTÕES DO APP`, `PERSONAGEM EMBAIXO DOS BOTÕES DO APP`, `PERSONAGEM NA ÁREA DA DESCRIÇÃO DO APP`; `SELO TAPADO`* (caixas do DOM e do personagem × x ≥ 840, y 515–565) |
| T2 (§4) | Modal em toda fala com item, número, quantidade, estado, comparação ou tempo | senão `sem modal: motivo` na ficha | DECUPAGEM + PORTÃO | `FALA SEM MODAL`* (fala com número ou nome de `nomes-ptbr` sem `modais` nem motivo, no `conferir_roteiro`) |
| T3 (§4, olho-a) | Modal entra na palavra | nada antes da palavra − 3 quadros; cabeçalho junto do 1º elemento (≤ 6 quadros antes); corpo nunca vazio > 6 quadros | MOTOR + PORTÃO | `palavra()` + `Q.bloco({fala})`; `PALAVRA DA MODAL NÃO ESTÁ NA FALA`, `MODAL COM NÚMERO NO INÍCIO DA TOMADA`; `MODAL ANTES DA PALAVRA`*, `MODAL VAZIA`* (log do `Q.bloco`: tempo de cada elemento × tempo da palavra) |
| T4 (§4) | Número da modal é falado | todo número de `lab`/`val`/`titulo`/`frase` está na fala, salvo `derivado: motivo`; número falado está num fato | PORTÃO | `MODAL COM NÚMERO NÃO FALADO`, `NÚMERO SEM FATO` |
| T5 (§4, CLAUDE 1, perdida 19) | Nome e ícone do jogo | rótulo igual a `nomes-ptbr.md`; ícone do jogo (`Item_*` → `Status_*`/`Mood_*` → `trait_*` → textura); ingrediente em recipiente mostra o recipiente; recorte pela área visível; termo de `_nao-usar` = ERRO | PORTÃO + REVISOR-f | `TERMO PROIBIDO`, `TERMO FORA DE info-validada/nomes-ptbr` (aviso); `ÍCONE FORA DO JOGO`* (src do ícone fora dos prefixos do jogo); item T5 (recipiente) |
| T6 (§4, padrão visual 3, perdida 16) | Peso e cor com sentido | níveis A/B/C; 1 ou 2 de nível A por vídeo, visivelmente a mais forte; ≤ 1 número novo por frase e 1 modal A/B por fala; cor: verde = certo/ganho, vermelho = perigo/perda, amarelo = infecção do ferimento, verde-tóxico = vírus | DECUPAGEM + PORTÃO + REVISOR-f | `NÍVEL A DEMAIS`* (nível A ≤ 2 e A/B ≤ 1 por fala no `tomadas.json`); item T6 (cor × sentido) |
| T7 (§4, olho-a) | Forma única `Q.bloco` | 800 px, faixa 1285–1545, texto ≥ 28 px computado (rótulo encolhido incluído), rótulo em 1 linha; sem modal própria no cfg | MOTOR + PORTÃO | `TEXTO VAZANDO DA CAIXA`, `QUEBRA DE LINHA NO RÓTULO`, `TEXTO ESTOURA A TELA`, `TEXTO SOBREPOSTO`; `TEXTO PEQUENO`* (font-size computado < 28 px) |
| T8 (§4) | Modal dinâmica | A/B com ≥ 2 elementos entrando em palavras diferentes; contador corre com a fala; o que a fala compara aparece lado a lado | MOTOR + PORTÃO + REVISOR-f | `MODAL ESTÁTICA`* (`at` iguais nos elementos de A/B); item T8 (lado a lado) |
| T9 (§4 × Rf, olho-b) | Tempo de ler | a última informação fica ≥ 2 s antes do corte (2,5 s com ≥ 3 itens), com câmera ou ação viva (isso não é "parado"); nada entra durante o fade de saída | PORTÃO | `MODAL CURTA`* (tempo da última entrada × fim da tomada) |
| T10 (§4, perdida 17) | Saída limpa | fade de 6 quadros quando a frase seguinte começa; ≤ 2 modais e 1 ficha ao mesmo tempo; nunca corte seco; exceções: a modal que a frase seguinte completa fica e ganha o item; a conclusão da virada fica até o corte | MOTOR + PORTÃO | `Q.esconde` automático; `TEXTO SOBREPOSTO` |
| T11 (§4, R32) | Algo novo a cada 3 s | câmera, modal ou ação nova em ≤ 3 s | PORTÃO | `NADA NOVO NA TELA`, `TOMADA PARADA NO FIM` |
| T12 (identidade, olho-b) | Título por fala | resume a fala sem contradizer voz, modal e ficha; troca com a tomada; ≤ 2 linhas; linha 2 colorida pela cor de sentido (T6; sem ganho nem perda = verde, é a resposta da dica; nunca branca); kicker "PROJECT ZOMBOID · TEMA" em toda tomada com título, inclusive a 1ª e a última; dá a conclusão, sem repetir o número da modal | MOTOR + PORTÃO + REVISOR-f | `TÍTULO SEM COR`*, `TÍTULO LONGO`* (classe da linha 2 e nº de linhas no DOM); `TÍTULO REPETE A MODAL` (número do título também na modal da mesma tomada; gancho só em `aceitos`); item T12 (resume e não contradiz) |
| T13 (CLAUDE 4, 4.1) | Tela do jogo = réplica de print | layout do print real, textos PT-BR do jogo, valores do jogo; sem print, cartão; tela larga no tamanho real com a câmera na coluna citada | DECUPAGEM + REVISOR-f | `referencias/telas-do-jogo/`; item T13 |
| T14 (4.3) | Harmonia | bloco largo centrado (folga ≤ 14 px); itens da mesma linha com o mesmo tamanho e espaço; ≥ 12 px entre blocos | MOTOR + PORTÃO | `QUASE CENTRALIZADO`, `TAMANHOS DIFERENTES NA MESMA LINHA`, `ESPAÇAMENTO DESIGUAL NA LINHA`, `BLOCOS COLADOS`, `ENCOSTADO NA BORDA DA TELA` |
| T15 (olho-a, olho-b) | Título anima no lugar | layout final calculado com a frase inteira; cada palavra nasce na posição final, escala de entrada ≤ 1,15, sem refluir; nenhum glifo fora de x 40–1040 nem sobre outra palavra em nenhum quadro; espaço entre palavras igual (± 4 px); não cabe: corpo até 85% ou reescrever | MOTOR + PORTÃO | `TÍTULO FORA DA TELA`*, `PALAVRAS SOBREPOSTAS`*, `TÍTULO REFLUIU`* (`getBoundingClientRect` de cada palavra a cada 2 quadros na entrada) |
| T16 (§4 Q.bloco 9–10, olho-a, olho-b) | Ficha lateral (receita, cartão) | zona própria x 40–300, y 560–960; só na tomada da fala que a cita; nunca sobre o personagem, o bicho da ação ou o alvo (K5); texto ≥ 28 px e dentro da caixa; ícone do próprio item (sem ícone certo, sem ficha); nunca contradiz título ou fala | MOTOR + PORTÃO + REVISOR-f | `Q.receita`; `FICHA FORA DA ZONA`*, `FICHA FORA DA FALA`* (caixa da ficha no DOM; tempo × tomada da palavra); `TEXTO VAZANDO DA CAIXA` (vale para ficha*); item T16 (não contradiz) |
| T17 (olho-b) | Símbolo com sentido | × só multiplica (fator), ÷ só divide, = só igualdade verdadeira, → mudança ou sequência, > comparação; para comparar, dois cartões sem símbolo ou "vs" | PORTÃO | `SÍMBOLO SEM SENTIDO` (texto de modal e título: "RÓTULO N = M unidade" e valor = multiplicador, em texto ou na sequência de células da modal) |
| T18 (olho-b) | Conector entra com o 2º elemento | →, +, ×, > entram no quadro do elemento da direita (± 2 quadros); nunca seta para caixa vazia | MOTOR + PORTÃO | `CONECTOR ANTES DO ELEMENTO`* (log do `Q.bloco`: tempo do conector × elemento 2) |

## S — Som e voz
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| S1 (R18) | Som só com causa | todo som tem `causa` na tomada, cai a ± 0,1 s do quadro do evento, dentro da tomada, com a causa visível e fora da modal | MOTOR + PORTÃO | `som()`; `SOM SEM CAUSA DECLARADA`, `SOM FORA DO EVENTO`, `SOM FORA DA TOMADA`, `SOM DECLARADO SEM SFX NA TOMADA`, `SOM SEM CAUSA NO QUADRO`, `KIT: som sem causa` |
| S2 (4.10, 16 §3) | Som de ação no quadro do contato | martelada no fim da descida; passo no quadro do pé, com o piso certo; ataque do som no quadro (± 0,1 s) | MOTOR + PORTÃO | `som()` ligado a `faz()`; `SOM FORA DO EVENTO` |
| S3 (lacuna) | Ambiente pela hora e pelo lugar | grilos e coruja só à noite, pássaros de dia; sem buraco de ambiente entre tomadas no mesmo lugar | MOTOR + PORTÃO | `hora()` escolhe o ambiente; `AMBIENTE FORA DA HORA`* (id do ambiente × `hora` da tomada; trilha de ambiente sem silêncio > 0,3 s no corte) |
| S4 (CA, 16 §7) | Som não atravessa a troca de cena e varia | nenhum som passa do fim da tomada (salvo `livre`); som repetido ≥ 3× seguidas usa as variantes do jogo | MOTOR + PORTÃO | `SOM CRUZA O CORTE`* (fim do sfx × fim da tomada), `SOM SEM VARIANTE`* (mesmo arquivo 3× seguidas com variantes no jogo) |
| S5 (CLAUDE 2, 13) | Só som e música do jogo, no volume do canal | −16 LUFS (−17 a −15), pico −1,5 dBTP, música −33 LUFS | MOTOR + PORTÃO | `build.py` (aplica, `canal/padrao-audio.md`); `medir_video.py` |
| S6 (R33) | Voz cortada só em silêncio real | silêncio ≥ 0,6 s dentro de uma fala = ERRO | MOTOR + PORTÃO | `voz_pausas.py`; `conferir_voz.py` |
| S7 (lacuna) | Voz depois da abertura | 1ª palavra ≥ `OFF` + 0,10 s | PORTÃO | `VOZ ANTES DO FIM DA ABERTURA` |
| S8 (17 2b) | Pausas e ritmo da fala | 1,2 s entre degraus, 0,8 s dentro; 1,8–3,6 palavras/s; silêncio inserido só entre falas | MOTOR + PORTÃO | `pausas` do `ep.json`; `conferir_roteiro.py` (ritmo) |
| S9 (§7) | Voz nova refaz tudo sozinha | tempos, sons, gestos e modais presos à palavra mudam com a voz; depois, portões e revisores no vídeo inteiro | MOTOR + PORTÃO | `palavra()`; `revisar.py` (vídeo inteiro) |
| S10 (CLAUDE voz) | Pronúncia | termo que a voz erra entra em `projeto/pipeline/pronuncia.json` | PORTÃO + REVISOR-f | `conferir_voz.py` (palavra transcrita × fala); item S10 (ouvido) |

## N — Continuidade entre tomadas
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| N1 (§3a) | Mãos continuam | estado final das mãos em T(n) = `maos_inicio` de T(n+1); diferença só com corte declarado | MOTOR + PORTÃO | `maos()`; `ITEM SUMIU NO CORTE`, `KIT: mãos mudaram entre tomadas` |
| N2 (§3a) | Pose e posição continuam | mesmo lugar e mesma câmera: `entra_de: "T<n>.fim"` mistura da última pose; pose ou corpo > 8 cm no corte = ERRO | MOTOR + PORTÃO | `seq()`; `SALTO NO CORTE` |
| N4 (lacuna) | Objetos no mesmo estado | porta, item gasto, bicho, objeto: mesmo uid, posição (± 5 cm) e estado no par de corte, salvo motivo na ficha | PORTÃO | `ESTADO MUDOU NO CORTE`* (uids, xz e estado no último quadro de Tn × 1º de Tn+1); `OBJETO MUDOU NO CORTE` (mesmo lugar: objeto fixo à vista nos dois lados anda > 5 cm, salvo o `entra_de` citar) |
| N5 (lacuna, olho-a) | Roupa igual | mesma roupa em todas as tomadas, salvo troca decupada | MOTOR + PORTÃO | `ROUPA TROCOU`* (roupa por tomada; ver P20) |
| N6 (§7) | Ajuste não muda outra tomada | `regressao.py NN depois T<n>` reprova tomada que mudou sem pedido | PORTÃO | `regressao.py` |
| N8 (rev60) | Luz igual no corte | mesmo lugar ("ponto N" ou o mesmo lugar na ficha) e ≤ 30 min de diferença: o chão comum muda ≤ 15% de brilho entre o último quadro da Tn e o 1º da Tn+1 | MOTOR + PORTÃO | `hora()`; `LUZ PULOU NO CORTE` (brilho médio de cada malha de chão com ≥ 1500 px nos dois lados, `luz_portoes.mjs`) |
| N7 (olho-a) | Fonte de luz no mesmo estado no mesmo lugar | vela, lampião, fogueira: acesa ou apagada igual em todas as tomadas do lugar, salvo `acende`/`apaga` decupado | DECUPAGEM + PORTÃO | `FONTE MUDOU DE ESTADO`* (`luz(id).ativa` por tomada) |

## G — Gramática de corte
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| G1 (lacuna) | Eixo de 180° (só vídeo 3D) | nas dicas a câmera não gira (V1); no 3D, no corte no mesmo lugar, a câmera fica do mesmo lado da linha personagem ↔ alvo | MOTOR + PORTÃO | `EIXO CRUZADO`* (sinal de câmera × (personagem → alvo) no par de corte) |
| G2 (§3a) | Corte muda o plano | no mesmo lugar: tamanho ≥ 25% diferente ou centro deslocado ≥ 30% da largura (3D: ou ângulo ≥ 30°); senão, sem corte (o plano segue com mistura) | PORTÃO | `CORTE SEM MUDANÇA`* (altura e alvo da câmera no par de corte) |
| G3 (lacuna, olho-b) | Duração mínima de plano | ≥ 1,5 s por plano, salvo inserto declarado | DECUPAGEM + PORTÃO | `PLANO CURTO`* (cortes do ensaio ou `scene > 0,1` no vídeo) |
| G4 (§3a) | Corte com motivo | `transição` preenchida; muda lugar, tempo, assunto ou enquadramento; só depois de a ação terminar ou no meio do movimento | DECUPAGEM + PORTÃO + REVISOR-n | `TRANSIÇÃO SEM MOTIVO`* (campo vazio ou `corte` sem motivo na ficha); `TRANSIÇÃO COM LUGAR ERRADO` ("do X ao Y" no `entra_de`/transição da ficha e do roteiro × lugar da T anterior e da T); item G4 (o motivo faz sentido) |
| G5 (16 §1) | Causa antes do efeito | o que causa (golpe, mão, bicho) aparece antes ou no mesmo quadro do efeito (som, dano, reação) | MOTOR + PORTÃO + REVISOR-n | `som()`; `SOM FORA DO EVENTO`; item G5 (dano e reação) |
| G6 (R11, 16 §7) | O último plano segura | nos últimos 30 quadros a câmera sobe (altura ≥ 1,5 × a do meio da tomada) e fica ≥ 1 s com a fala de fecho; sem corte no meio da última palavra; emote de despedida (P14) | DECUPAGEM + PORTÃO | `FECHO SEM SUBIR`* (altura da câmera no ensaio; fim da última palavra × fim do vídeo) |

## V — Fidelidade ao jogo (números do jar e do `media/`, 20/12)
| id | regra | critério | dono | checagem |
|---|---|---|---|---|
| V1 (`Core.DoPushIsoStuff`) | Câmera do jogo | elevação 30,0° ± 0,05° (DIR.y = 0,8165), azimute 45° fixo, ortográfica nas dicas (vídeo 3D/cinema: livre) | MOTOR + PORTÃO | `engine.js` (DIR); `CÂMERA FORA DO JOGO`* (ângulo de `cam` no ensaio) |
| V2 (`zoomLevelsDefault`) | Zoom máximo do jogo | com sprite no quadro, altura da câmera h ≥ 5,0 (21/12: o 6,2 do jogo × 0,807 da escala do jogo; mantém o personagem do mesmo tamanho na tela, decisão (d)); substitui o 3,5 antigo da C4 | MOTOR + PORTÃO | `enquadra()` (limite); `ZOOM ALÉM DO JOGO`* (h por quadro) |
| V3 (decisão d, `Core.ModelScale`) | Escala do mundo do jogo | altura do personagem ÷ altura do andar = 0,60 ± 0,02 (corpo 1,47 ladrilho; andar 2,449); o mundo de sprite cresce × 1,293 (K, WALL_H, grade de `cena()`) | MOTOR + PORTÃO | `ESCALA FORA DO JOGO`* (caixa dos ossos ÷ altura do andar) |
| V4 (decisão f, `ClimateMain.lua`) | Luz da tabela do jogo | cor e ambiente gerados do `ClimateMain.lua` + latitude 38 (nenhuma cor à mão), pela estação do cabeçalho (padrão verão: nasce 5,2 h, põe 19,8 h; equinócio 6,5/18,5; inverno 7,8/17,2); chão sem fonte ÷ o mesmo ao meio-dia: noite 0,12–0,25 (piso 0,15 + lua até 0,075), cinza neutro (\|R−B\| ≤ 0,05); amanhecer B ≥ R; entardecer R ≥ 1,6 × B | MOTOR + PORTÃO | `LUZ FORA DA TABELA`* (ladrilho sem fonte a ≥ 4 m do assunto no `inspect`) |
| V5 (decisão f, `drainable.txt`) | Fonte do jogo | raio = LightDistance do jogo: lampião 15 ladrilhos (força 1,5), lampião a gás 15 (2,0), vela 5 (1,2), lanterna 15 (1,8, cone), tocha 25 (2,0), fogueira 2–10 pelo combustível (18 dentro); força na razão do jogo; cor do fogo 0,61/0,175/0 (`IsoFire`) | MOTOR + PORTÃO | preset `luz(id)`; `FONTE FORA DO JOGO`* (preset × `drainable.txt`/`SCampfireGlobalObject.lua`) |
| V6 (decisão e, `renderShadow`) | Mancha de sombra do jogo | mancha elíptica no chão sob personagem, zumbi, bicho e veículo (largura 0,45, frente 1,4, trás 1,125, mínimo 0,65), opacidade 0,66 × luz do ladrilho (dia ≈ 0,5; noite sem fonte ≤ 0,1); a sombra de sol suave soma por cima (L4) | MOTOR + PORTÃO | mancha de `pz.js`/`engine.js` ligada; `MANCHA DE SOMBRA AUSENTE`* (chão sob a pelve com e sem a mancha) |
| V7 (`blends_natural`) | Grama do motor nunca visível | 100% do chão visível é sprite do jogo; 0 pixel da grama de canvas (#5c7d3c com grade) | MOTOR + PORTÃO | `GRAMA DO MOTOR`* (material por raio) |
| V8 (`ColFogNew`) | Borda e neblina do jogo | borda = mais mapa do jogo, nunca preto; neblina e fundo = `ColFogNew` 0,5/0,5/0,55 | MOTOR + PORTÃO | `VAZIO PRETO NO QUADRO`; `NEBLINA FORA DO JOGO`* (cor de `scene.fog` e do fundo) |
| V9 (`tileGeometry.txt`) | Profundidade e tampo do jogo | caixa de profundidade de cada sprite de móvel, parede e cerca e a altura do tampo vêm do `tileGeometry.txt` (em ladrilhos: cadeira 0,46, bancada 0,89, cama 0,72); fim de `sobrepor`/`naFrente` à mão | MOTOR + PORTÃO | `meta.js`; `CAIXA FORA DO JOGO`* (caixa do mesh × tileGeometry ± 2 cm) |
| V10 (decisão d, `CowDefinitions.lua`) | Escala linear do jogo | maior lado ÷ altura do personagem = (malha × `scale` × tamanho do bicho) ÷ 0,98, ± 5%; nenhum `ESC_ANIMAL`, `ESC_MESA` nem curva 2,0·U^1,31; objetos lado a lado na mesma escala | MOTOR + PORTÃO | `poe()`, `tamanho_jogo.json`; `FORA DO TAMANHO`* (razão medida × razão do jogo, objeto e bicho) |

## Mapa do histórico
- **R antigo → id:** R1 → D1, D2, D3 · R2 → L1 · R3 → L2, L3, L8 · R4 → P20 · R5 → P5 · R6 → D8, P3 · R7 → A2 · R8 → A5 · R9 → A9 · R10 → C2, O7 · R11 → C3, C5, C6, G6 · R12 → D4, D5 · R13 → L4, L11 · R14 → L1 · R15 → O6 · R16 → D9, O10 · R17 → A8 · R18 → S1 · R19 → C1, C3, C4 · R20 → D6 · R21 → D10, K6 · R22 → L12, L13 · R23 → A3, A4, A6 · R24 → L1, L17, A16 · R25 → C7 · R26 → P3, P4 · R27 → P21 · R28 → P10 · R29 → A13 · R30 → P8 · R31 → P16 · R32 → P12, T11 · R33 → S6.
- **Seções antigas do `qualidade-de-take`:** §1 → L · §2 → O, K · §3 → P · §3a → P8–P11, N, G · §3b → P22 · §4 → T · §5 → D7, D11 · §6–7 → `canal/portoes.md`.
- **Relatórios de 20/12 → id:** cobertura C11 → C3, C12 → C7, C13 → C12, D13 → D13, D14 → D14, O12 → O12, O13 → O13, O14 → O5, A15 → A16, A16 → A17, L16 → L16, L17 → L17 · olho-a K7 → K7, T15 → T15, L16 → L19, P24 → P24, C11 → C11, A15 → A15, L17 → L18, A16 → D13, D13 → O14, N7 → N7, P25 → P25, O12 → O8, T16 → T16, A17 → A18 · olho-b C4 → C4/V2, T16 → T17, T17 → T18, C11 → C8, O12 → O9, D13 → D3, P24 → P26, P26 → D8, A15 → C13 · fidelidade V1–V10 → V1–V10.
