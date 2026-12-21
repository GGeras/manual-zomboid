# Portões: erro repetido vira código ou checagem, nunca frase (Bruno, 20/12)

> "Quero que ACABE TODOS esses erros que são REPETIDOS diversas vezes em diversos vídeos." (Bruno, 20/12)

**O único erro aceitável num vídeo é dado do jogo ainda não buscado no código.** Todo o resto é impedido pelo motor ou barrado pelo portão.
Por que mudou: a regra em prosa não segurou o erro (bicho sob a modal 18×, cabeça no título 16×, salto de pose 15×, EP53–60), o conserto morava no arquivo do episódio e o próximo episódio recomeçava sem ele, e quem montava era quem revisava. Texto antigo: `versoes/canal-2026-12-20/portoes.md`.

## 1. As 4 camadas
| camada | o que é | onde | regra de ouro |
|---|---|---|---|
| **1. MOTOR** | kit único de cena, usado por todo EP ≥ 60: `enquadra()`, `faz(acao)`, `encosta()`, `maos()`, `seq()`, `poe()`, `som()`, `palavra()`, `hora()`; o `setCam` do engine usa o sol da hora | `projeto/tomada.js` (+ núcleo: `engine.js`, `ep-core.js`, `cenarios.js`, `pz.js`) | correção de erro repetível vai para o kit, **nunca só no arquivo do episódio**; o episódio não reimplementa câmera, mão, som ou hora |
| **2. DECUPAGEM POR MÁQUINA** | ficha md aprovada pelo `revisor-roteiro` → `projeto/epNN.tomadas.json` | `roteiros/epNN-*.md` → `python ferramentas/decupagem.py NN` (`canal/roteiro.md` §8) | a intenção (ação, alvo, mãos, quem aparece, câmera, modais, sons, hora) é escrita antes e lida pela máquina; nada é adivinhado |
| **3. PORTÕES** | medem e reprovam o build com ERRO | `python ../ferramentas/revisar.py NN` (na pasta `projeto/`); roda sozinho no `previa.bat` e no `final.bat`; depois do encode, `revisar.py NN --video` (etapa `video` do `build.py`) mede o **vídeo** renderizado | ERRO para o `.bat`; decupagem incompleta é ERRO, não aviso |
| **4. REVISORES** | 5 agentes independentes: o juízo (composição, sentido, didática visual) e as linhas com `*` até o portão existir | `.claude/agents/revisor-*.md` | respondem sim/não por id de `regras-de-cena.md`; achado medível vira portão no mesmo dia |

**Exceção** só declarada, com motivo: `"aceitos": [[de, até, "começo da mensagem", "motivo"]]` no `epNN.ep.json`, ou `camera.excecao` na tomada do `tomadas.json`. O aviso vira ACEITO com o motivo e o Bruno vê na revisão.

## 2. Fluxo do episódio
1. **Roteiro + decupagem** (`canal/roteiro.md`) → **`revisor-roteiro`** + `conferir_roteiro.py` sem ERRO → `tomadas: aprovadas DD/MM (revisor)` → `decupagem.py NN`. Sem parada para ok humano.
2. **Montar só com o kit** (`projeto/tomada.js`). Falta algo no kit: entra no kit.
3. **Portões:** `revisar.py NN` até **APROVADA**. Relatório em `out/Video NN - Nome/revisao.txt`.
4. **Revisores**, em paralelo, sobre a folha `python ../ferramentas/regressao.py NN folha`: **1º, meio e último quadro** de cada tomada + o **par de corte** (último de Tn | 1º de Tn+1).
   - `revisor-camera-luz-cenario` (Rc), `revisor-personagem-objetos` (Rp), `revisor-fala-e-tela` (Rf), `revisor-continuidade` (Rn).
   - Achado = ajuste, feito sem perguntar, pelo ciclo da seção 3.
5. **Prévia** pelo `.bat`. Se o pedido inclui o final, segue direto (passo 8).
6. **Ajuste do Bruno ou do Jose** (quando vier, depois da entrega): ciclo da seção 3 + linha em `canal/revisoes-registro.md`. Erro que volta: portão (se mede) ou item de revisor (se não mede), no mesmo dia, e linha nova no mapa da seção 4.
7. **Voz nova** (provisória ou real): tudo preso à palavra se move sozinho (`palavra()`); rodar `revisar.py` e os revisores no vídeo inteiro (a regressão não se aplica).
8. **Final** + capa + release em rascunho, sem esperar ok, quando o pedido inclui o final: o aprovador são os passos 3 e 4 (`regras-de-cena.md`, decisão (b)). Episódio fora do pedido não ganha final.

## 3. Ciclo de ajuste
1. `python ../ferramentas/regressao.py NN antes`
2. Ajuste **no kit** (erro que pode voltar) ou na tomada do episódio (pontual). Ficha da tomada atualizada junto, e `decupagem.py NN` de novo.
3. `python ../ferramentas/regressao.py NN depois T<n> …` — reprova se outra tomada mudou.
4. `python ../ferramentas/revisar.py NN` → **APROVADA**.

Mudança no kit ou no núcleo roda a regressão em todos os episódios abertos. Tomada que mudou sem pedido reprova.

## 4. Mapa: erro que voltava → regra → dono → checagem
Mensagem sem `*` = já está no código. `*` = portão pendente (lista de trabalho na seção 7); até existir, o revisor indicado confere. Contagem de vezes: EP53–60 (registro e relatórios de 20/12).
| erro (vezes, EP53–60) | regra | dono | checagem |
|---|---|---|---|
| bicho sob modal/título ou cortado (≥ 18) | C2, O9 | MOTOR + PORTÃO | `enquadra({quem})`; `MODAL/TÍTULO COBRINDO BICHO`, `CABEÇA DO BICHO NO TÍTULO`, `QUEM CORTADO NA BORDA`, `QUEM SOB MODAL/TÍTULO`, `QUEM FORA DO QUADRO`; `BICHO DA AÇÃO CORTADO NA BORDA` (AVISO → ERRO*); `BICHO DE FUNDO CORTADO`*, `BICHO DE FUNDO SOB A INTERFACE`* (Rc) |
| cabeça no título, personagem cortado ou pequeno (≥ 16) | C1, C3 | MOTOR + PORTÃO | `enquadra()`; `CABEÇA ATRÁS DO TÍTULO`, `PERSONAGEM CORTADO NA BORDA`, `PERSONAGEM FORA DO QUADRO`; `PERSONAGEM PEQUENO DEMAIS` (AVISO → ERRO*) |
| salto de pose, gesto cortado (≥ 15) | P8, P12, N2 | MOTOR + PORTÃO | `seq()`, `palavra()`; `SALTOS`, `SALTO NO CORTE`, `GESTO CORTADO`; `TESTE 0,8`* (Rp, Rn) |
| de costas na ação ou no gesto (≥ 15) | P13, P26 | MOTOR + DECUPAGEM + PORTÃO | `faz()`; `ROSTO DE COSTAS NO GESTO`; `DE COSTAS NA AÇÃO`*, `AÇÃO DE COSTAS NA PAREDE`* (Rp) |
| objeto flutuando ou afundando (≥ 10) | O1 | MOTOR + PORTÃO | `poe()`/`apoia()`; `OBJETO FLUTUANDO`, `OBJETO AFUNDANDO`; `SPRITE FLUTUANDO`*, `ITEM NA PAREDE DO RECIPIENTE`* (Rp) |
| mão longe do alvo, frente errada (≥ 10) | P3, P4, P23 | MOTOR + PORTÃO | `encosta()`; `MÃO LONGE DO ALVO`, `FRENTE FORA DO ALVO`, `KIT: alvo longe da mão do clipe`; `LADO DE USO`*, `CORPO DENTRO DO ALVO`* (Rp) |
| item duplicado, surgindo, sumindo ou errado na mão (≥ 9) | P5, P6, N1 | MOTOR + PORTÃO | `maos()`; `ITEM DUPLICADO`, `ITEM SURGIU/SUMIU`, `MÃO VAZIA NA AÇÃO`, `ITEM DA MÃO ERRADO`, `ITEM NO OSSO ERRADO`, `ITEM FORA DO TAMANHO`, `ITEM SUMIU NO CORTE`; `ITEM VIRADO NA MÃO`* (Rp) |
| clipe genérico ou na altura errada | P2 | MOTOR + PORTÃO | `faz(acao)`; `CLIPE FORA DA AÇÃO`, `KIT: alvo fora da altura do clipe` |
| personagem e assunto escuros (≥ 8) | L9, L10, L11 | MOTOR + PORTÃO | `hora()`; `PERSONAGEM ESCURO DEMAIS`, `KIT: assunto sem fonte`; `PERSONAGEM MAIS ESCURO QUE O FUNDO` (AVISO → ERRO*); `ASSUNTO ESCURO`* (Rc) |
| sombra fixa ou fraca, lampião de dia, hora que volta | L2, L3, L4, L8 | MOTOR + PORTÃO | `hora()` + `setCam`; `SOMBRA FORA DA HORA`, `HORA VOLTOU`; `SOMBRA FRACA`*, `LAMPIÃO DE DIA`* (Rc) |
| hora e cor pulando entre tomadas, tinta vermelha (3 de 3 vídeos) | L3, L14, L18 | DECUPAGEM + PORTÃO | `HORA VOLTOU`; `JANELA DE HORA`*, `COR FORA DA HORA`* (Rc) |
| luz e sombra fora do jogo (noite azul 3× mais clara, sombra pintada apagada, sem mancha; noite mais clara que a tarde no mesmo lugar, EP60) | V4, V5, V6, L5 | MOTOR + PORTÃO | `LUZ FORA DA TABELA` (ficha × tabela; ordem das horas no mesmo chão), `FONTE FORA DO JOGO`*, `MANCHA DE SOMBRA AUSENTE`*, `SOMBRA PINTADA APAGADA`* (Rc) |
| mundo pequeno perto do personagem (29%), bicho e item fora da razão | V3, V10 | MOTOR + PORTÃO | `ESCALA FORA DO JOGO`*, `FORA DO TAMANHO`* (Rp) |
| sprite sem luz | L1 | MOTOR + PORTÃO | `luzAutomatica()`; `CONSOLE: LUZ: sem luz` |
| névoa ou chuva na frente do assunto; neve sem chão | L19, A12 | MOTOR + PORTÃO | `CLIMA NA FRENTE`*, `CLIMA SEM CHÃO`* (Rc) |
| assunto tapado, pequeno ou fora do centro (≥ 12) | C7, C3, C12, C11 | MOTOR + PORTÃO | `encosta()`, corte de parede; `PERSONAGEM ESCONDIDO`; `ASSUNTO TAPADO`*, `ASSUNTO PEQUENO`*, `ASSUNTO FORA DO CENTRO`*, `PRIMEIRO PLANO GRANDE`* (Rc) |
| casa sem parede, fundação à vista | A15, C7 | MOTOR + PORTÃO | corte de parede do kit; `FUNDAÇÃO EXPOSTA`* (Rc) |
| som sem causa ou fora do golpe (≥ 12) | S1, S2 | MOTOR + PORTÃO | `som()`; `SOM SEM CAUSA DECLARADA`, `SOM FORA DO EVENTO`, `SOM FORA DA TOMADA`, `SOM SEM CAUSA NO QUADRO` |
| modal fora da palavra, número não falado, modal curta (3 de 3 vídeos) | T3, T4, T9 | MOTOR + PORTÃO | `palavra()` + `Q.bloco({fala})`; `MODAL COM NÚMERO NÃO FALADO`, `PALAVRA DA MODAL NÃO ESTÁ NA FALA`, `MODAL COM NÚMERO NO INÍCIO DA TOMADA`, `NÚMERO SEM FATO`, `MODAL ANTES DA PALAVRA` (o kit adiantou > 3 quadros), `MODAL VAZIA`, `MODAL CURTA` |
| título comido pela queima, palavra fora da tela, refluxo (3 de 3 vídeos) | K7, T15 | MOTOR + PORTÃO | `TÍTULO SOB A TRANSIÇÃO`*, `TÍTULO FORA DA TELA`*, `PALAVRAS SOBREPOSTAS`*, `TÍTULO REFLUIU`* (Rf) |
| × e = sem sentido; seta para o vazio (3 de 3 vídeos) | T17, T18 | PORTÃO | `SÍMBOLO SEM SENTIDO`*, `CONECTOR ANTES DO ELEMENTO`* (Rf) |
| ficha lateral sobre a cena, fora da fala, texto vazando | T16, K5 | MOTOR + PORTÃO | `TEXTO VAZANDO DA CAIXA`; `FICHA FORA DA ZONA`*, `FICHA FORA DA FALA`*, `FICHA SOBRE O ASSUNTO`* (Rf) |
| termo fora do jogo | T5 | PORTÃO | `TERMO PROIBIDO` (ERRO), `TERMO FORA DE info-validada/nomes-ptbr` (aviso) |
| item citado sem imagem, objeto único em dois lugares (EP60) | D6, N4 | PORTÃO | `ITEM CITADO SEM IMAGEM` (quadro do meio; fala que aponta o item, no quadro da palavra), `OBJETO EM DOIS LUGARES` |
| parado de frente sem ação, longe do assunto (3 de 3 vídeos) | P25, P1 | DECUPAGEM + PORTÃO | `PARADO SEM AÇÃO`*, `NÃO OLHA O ASSUNTO`* (Rp) |
| o mesmo plano 4–6 vezes no vídeo | D3, G2 | DECUPAGEM + PORTÃO | `PLANO REPETIDO`*, `CORTE SEM MUDANÇA`* (Rn) |
| roupa diferente por vídeo e dentro do vídeo | P20, N5 | MOTOR + PORTÃO | `ROUPA FORA DO PADRÃO`*, `ROUPA TROCOU`* (Rn) |
| pausa no meio da fala (10) | S6 | MOTOR + PORTÃO | `voz_pausas.py`; `conferir_voz.py` |
| voz antes do fim da abertura | S7 | PORTÃO | `VOZ ANTES DO FIM DA ABERTURA` |
| duração fora de 60–75 s | D15 | PORTÃO | `DURAÇÃO FORA DE 60–75 s` |
| chão liso, vazio preto, repetição (≥ 9) | A2, A3, A4, C6, V7 | MOTOR + PORTÃO | `espalha()`; `CHÃO LISO`, `VAZIO PRETO NO QUADRO`, `SPRITE REPETIDO`; `SPRITE VIZINHO IGUAL`*, `GRAMA DO MOTOR`* (Rc) |
| bicho, planta ou personagem atravessando cerca, bicho ou pé | A6, A7 | MOTOR + PORTÃO | `poe()`, `semAtravessar`; `BICHO NA CERCA`, `PLANTA NO BICHO`; `PERSONAGEM NA CERCA`*, `PLANTA NO PERSONAGEM`*, `BICHO DENTRO DE BICHO`* (Rc) |
| objeto atravessando objeto, parede ou perna; objeto na água | O12, O13, P17 | MOTOR + PORTÃO | `poe()`; `PERSONAGEM ATRAVESSANDO MÓVEL`; `OBJETO DENTRO DE OBJETO`*, `NA ÁGUA`*, `PERSONAGEM ATRAVESSANDO OBJETO`* (Rp) |
| objeto no caminho | A14 | MOTOR + PORTÃO | `espalha()` com zonas reservadas; `OBJETO NO CAMINHO` |
| quem tapa quem (sprite × malha × personagem) | K2, K3, K4, V9 | MOTOR + PORTÃO | ordem iso pelo `tileGeometry`; `ORDEM DE DESENHO`*, `MÓVEL SOBRE O CORPO`*, `ITEM ESCONDIDO NO MÓVEL`*, `CAIXA FORA DO JOGO`* (Rc) |
| sprite cortado, emenda, borda branca, efeito inventado | A16, A17 | MOTOR + PORTÃO | `SPRITE CORTADO`*, `PEÇA FALTANDO`*, `EFEITO FORA DO CATÁLOGO`* (Rc) |
| personagem translúcido | P24 | MOTOR + PORTÃO | `PERSONAGEM TRANSLÚCIDO`* (Rp) |
| deslize, andar parado, bicho que surge | P10, O8 | MOTOR + PORTÃO | `seq()`; `DESLIZE`; `DESLIZE (bicho)`*, `BICHO SURGIU`* (Rp) |
| bicho virado ou de quina | O6, O7 | MOTOR + PORTÃO | `poe()`; `BICHO VIRADO`*, `BICHO DE QUINA`* (Rp) |
| decupagem vaga ou incompleta | D1, D4 | PORTÃO | `DECUPAGEM INCOMPLETA`, `ERRO decupagem (validar): … "perguntar:" sem resposta` |
| ajuste que estraga outra tomada | N6 | PORTÃO | `regressao.py` |
| reação decupada que não se lê: polegar com a mão ocupada, baixo ou adiantado; aceno e item no rosto (EP60) | P12, P14, P19 | PORTÃO | `REAÇÃO FALTANDO`, `GESTO COM A MÃO OCUPADA`, `GESTO BAIXO`, `GESTO CORTADO`, `MÃO NO ROSTO` (também no plano da câmera) |
| kicker faltando na 1ª e na última tomada (EP60) | T12 | PORTÃO | `KICKER FALTANDO`, `KICKER SUMIU` (DOM, a cada 3 quadros), `KICKER SUMIU NO VÍDEO`; folha com "kicker ok"/"SEM KICKER" no rótulo |
| página × vídeo: noite clara, item da mão em silhueta, luz que pula só no render (EP60, 4ª revisão) | V4, L10, L16 | PORTÃO (vídeo) | `NOITE CLARA NO VÍDEO`, `ITEM DA MÃO APAGADO NO VÍDEO`, `LUZ PULOU NO VÍDEO`, `BRILHO FORA DO PADRÃO`, `DADOS DA PÁGINA × VÍDEO` (`medir_video.py --ep`); `ITEM DA MÃO APAGADO` (página) |
| PAL do cfg adiantado em relação à voz: a modal entra antes da palavra (EP60 F-1) | T3 | PORTÃO | `PAL FORA DA VOZ` (`conferir_voz.py`) |
| cabeça baixa no gesto; mesmo plano em 3 tomadas (EP60 P-8, N-2) | C7, D3 | PORTÃO | `ROSTO ESCONDIDO`, `PLANO REPETIDO` em 3 pontos do trecho |
| linha da vara lida como emenda na água (falso positivo, EP60 T3) | A16 | PORTÃO | `COSTURA NA ÁGUA` com máscara de linha, pontos, personagem e item da mão |
| roteiro desatualizado: tabela × decupagem, "T14", cabeçalho velho; ritmo lento; "não" depois da vírgula sem negação (EP60) | D16, S8, P14 | PORTÃO | `TABELA × DECUPAGEM`, `T INEXISTENTE`, `CABEÇALHO VELHO`, `RITMO FORA DE 1,8–3,6`, `REAÇÃO FALTANDO` |
| didática, gancho não pago, fala que não cabe | roteiro §2–6 | REVISOR-r | `revisor-roteiro`, antes da aprovação |

## 5. Quem faz o quê
- **Portões:** máquina, sempre, sem custo de token. Reprovam antes de gastar render.
- **Revisores:** cada um lê só a sua área de `regras-de-cena.md`; não recebe o código da cena, só quadros, decupagem e fala. Rodam em paralelo.
- **Quem monta** (o Claude do episódio): corrige pelo ciclo, registra, e não se aprova sozinho: a prévia só sai com `revisar.py` APROVADA e os revisores sem achado aberto.


## 6. Contradições resolvidas (20–21/12)
- **Mistura e giro:** R30 vence a antiga 3a: mistura de 7–10 quadros, giro de 12–14 (`regras-de-cena.md` P8).
- **Estrutura do roteiro:** doc 17 vence doc 11 (`canal/roteiro.md` §3).
- **Hora:** "horário fixo" × "a hora anda" → **a hora só avança** (L3), dentro de **uma janela de hora** por vídeo (L18).
- **Ação sem animação:** procurar no jogo; faltou, perguntar; nunca ícone no lugar (D5).
- **Pausas:** 1,2 s entre degraus e 0,8 s dentro (doc 17 2b vence 1,1/0,75); silêncio só entre falas, nos cortes do `voz_pausas.py`; na voz real, tempos só do `voz_pausas.py` (S6, S8).
- **Tempo de ler × "nada parado":** modal parada com câmera ou ação viva não é "parado" (T9).
- **Ordem de desenho:** o que está atrás nunca tapa (K2); o que está na frente segue "nada tapa o assunto" (C7) e "primeiro plano ≤ 12%" (C11). O antigo "o que está entre a câmera e o assunto tapa" saiu: legitimava o erro. Personagem em contato com o móvel fica por cima (K3).
- **Câmera alta × pequeno demais:** vale o número do portão (≥ 6% da altura), salvo `camera.excecao` (C3).
- **Um lugar por assunto × um lugar por vídeo:** um lugar por vídeo (A1).
- **Escala (Bruno 21/12):** o mundo de sprite cresce × 1,29 (V3); fim de `ESC_ANIMAL`, `ESC_MESA` e da curva de itens (V10).
- **Sombra (Bruno 21/12):** "sem disco falso" (L5 antigo) × mancha do jogo → **as duas**: mancha elíptica do jogo (V6) + sombra pintada nunca apagada (L5) + sombra de sol suave do canal (L4). Interior, noite e chuva: sem sombra de sol, só a mancha (L6 fundida em L4).
- **Noite (Bruno 21/12):** noite azul clara do motor × noite do jogo → a do jogo, cinza neutro, ≈ 15% (V4); quem clareia o assunto é a fonte do jogo a ≤ 3 m (L9, V5). `LUZ ESCURA DEMAIS` à noite passa a medir pela tabela (L11).
- **Câmera que gira × câmera do jogo:** nas dicas o azimute é fixo (V1); eixo de 180° só vale no vídeo 3D (G1); corte no mesmo lugar muda tamanho ou centro (G2).
- **Zoom:** o limite 3,5 da antiga C4 sai; vale o zoom máximo do jogo, h ≥ 6,2 (V2); C4 passa a medir o texel (≤ 2 px).
- **Ficha lateral:** existe, com zona própria x 40–300, y 560–960, só na tomada da fala e nunca sobre o assunto (T16).

## 7. Portões pendentes: lista de trabalho (21/12)
O "como medir" de cada um está na linha da regra (`regras-de-cena.md`). Ordem de prioridade (o que mais voltou nos EP54–60 primeiro).
| onde | mensagens (regra) |
|---|---|
| **1. subir de AVISO para ERRO** (`AVISO_SO` do `inspect.mjs`; 1 linha) | `BICHO DA AÇÃO CORTADO NA BORDA` (C2), `PERSONAGEM PEQUENO DEMAIS` (C3), `PERSONAGEM MAIS ESCURO QUE O FUNDO` com limite 0,8 (L10), `DIREÇÃO DO SPRITE` (A8) |
| **2. corrigir o que já existe** | `PERSONAGEM ESCONDIDO` com 5 pontos e alfa do sprite (C7); `SPRITE REPETIDO` contando miúdos e instanced (A4); `LUZ ESCURA DEMAIS` pela tabela à noite (L11); `TEXTO VAZANDO DA CAIXA` também na ficha (T16); `QUEM …` também para `alvo` e `objetos` (C2) e para todo bicho ≥ 7% (O9) |
| **3. `inspect.mjs`, DOM do texto** | `TÍTULO SOB A TRANSIÇÃO` (K7), `TÍTULO FORA DA TELA`, `PALAVRAS SOBREPOSTAS`, `TÍTULO REFLUIU` (T15), `TÍTULO SEM COR`, `TÍTULO LONGO` (T12), `MODAL ANTES DA PALAVRA`, `MODAL VAZIA` (T3), `MODAL CURTA` (T9), `CONECTOR ANTES DO ELEMENTO` (T18), `MODAL ESTÁTICA` (T8), `TEXTO PEQUENO` (T7), `FICHA FORA DA ZONA`, `FICHA FORA DA FALA` (T16), `FICHA SOBRE O ASSUNTO` (K5), `SELO TAPADO` (T1), `ORDEM DA TELA` (K1) |
| **4. `inspect.mjs`, raios e caixas da cena** | `ASSUNTO TAPADO` (C7, D10), `ASSUNTO PEQUENO` (C3), `ALVO CORTADO OU SOB A INTERFACE` (C2), `ASSUNTO FORA DO CENTRO` (C12), `PRIMEIRO PLANO GRANDE` (C11), `TANGENTE NA CABEÇA` (C13), `SPRITE PIXELADO` (C4), `BICHO DE FUNDO CORTADO`, `BICHO DE FUNDO SOB A INTERFACE` (O9), `LUGAR VAZIO` (D2, A3), `FORA DA FICHA` (D13), `ITEM CITADO SEM IMAGEM` (D6), `ÍCONE NO LUGAR DA MALHA` (D12), `DESENHO DO ESTADO ERRADO` (D10), `ORDEM DE DESENHO` (K2), `MÓVEL SOBRE O CORPO` (K3), `ITEM ESCONDIDO NO MÓVEL` (K4), `SETA FORA DO ALVO` (K6), `OBJETO DENTRO DE OBJETO` (O12), `NA ÁGUA` (O13), `SPRITE FLUTUANDO`, `ITEM NA PAREDE DO RECIPIENTE` (O1), `OBJETO TOMBADO` (O5), `OBJETO SE MOVEU` (O2), `BARRICADA FORA DO VÃO` (O14), `PERSONAGEM NA CERCA` (A6, A13), `PORTEIRA PELA METADE` (A13), `PLANTA NO PERSONAGEM`, `BICHO DENTRO DE BICHO` (A7), `CERCA ABERTA` (A5), `CERCA ERRADA PARA O BICHO` (D9), `BICHO FORA DO CERCADO` (O10), `MÓVEL DE SPRITE COM OBJETO` (A9), `VÃO SEM JANELA`, `JANELA TAPADA` (A10), `MÓVEL REPETIDO NO CÔMODO` (A11), `FUNDAÇÃO EXPOSTA` (A15), `SPRITE VIZINHO IGUAL` (A4), `EMENDA RETA` (A2), `MARGEM RETA` (A18), `EFEITO FORA DO CATÁLOGO` (A17), `GRAMA DO MOTOR` (V7), `NEBLINA FORA DO JOGO` (V8), `ESCALA FORA DO JOGO` (V3), `FORA DO TAMANHO` (V10), `ZUMBIS IGUAIS` (O11), `ROUPA FORA DO PADRÃO` (P20), `ROUPA TROCOU` (N5), `PERSONAGEM TRANSLÚCIDO` (P24) |
| **5. `inspect.mjs`, brilho e cor** | `ASSUNTO ESCURO` (L10), `PELE ESTOURADA` (L11), `LUZ POR BAIXO` (L12), `SOMBRA FRACA`, `SOMBRA DE SOL FORA DA CONDIÇÃO` (L4), `MANCHA DE SOMBRA AUSENTE` (V6), `SOMBRA PINTADA APAGADA` (L5), `PISCA` (L5, O2), `LUZ FORA DA TABELA` (V4), `COR FORA DA HORA`, `VINHETA`, `LUZ SEM FONTE` (L14), `LUZ PULOU` (L16), `LUZ NA MÃO APAGADA` (L13), `LAMPIÃO DE DIA` (L8), `FONTE APAGADA` (L7), `CLIMA NA FRENTE` (L19), `CLIMA SEM CHÃO` (A12), `CONTRALUZ` (C10) |
| **6. `saltos.mjs`, laço por quadro (ossos e câmera)** | `DE COSTAS NA AÇÃO` (P13), `CORPO DENTRO DO ALVO` (P3), `LADO DE USO` (P4), `ITEM VIRADO NA MÃO` (P5), `PASSAGEM SEM CLIPE` (P9), `GESTO CORTADO`, `TESTE 0,8` (P12), `CABEÇA AGITADA` (P16), `AGACHADO NO AR`, `PERSONAGEM ATRAVESSANDO OBJETO` (P17), `GIRO SEM PASSO` (P18), `MÃO NO ROSTO` (P19), `PROJÉTIL FORA DA PONTA` (P21), `ZUMBI COLADO` (P22), `PARADO SEM AÇÃO`, `NÃO OLHA O ASSUNTO` (P25), `AÇÃO DE COSTAS NA PAREDE` (P26), `BICHO VIRADO` (O6), `BICHO DE QUINA` (O7), `DESLIZE (bicho)`, `BICHO SURGIU` (O8), `ESTADO MUDOU NO CORTE` (N4), `TRANCO DE CÂMERA`, `PAN RÁPIDO` (C8), `ABERTURA SEM PLANO ABERTO` (C5), `PLANO REPETIDO` (D3), `CORTE SEM MUDANÇA` (G2), `PLANO CURTO` (G3), `EIXO CRUZADO` (G1, só 3D), `FECHO SEM SUBIR` (G6), `CÂMERA FORA DO JOGO` (V1), `ZOOM ALÉM DO JOGO` (V2) |
| **7. `conferir_roteiro.py` / `validar.py` (texto e ficha, sem render)** | `SÍMBOLO SEM SENTIDO` (T17), `FALA SEM MODAL` (T2), `NÍVEL A DEMAIS` (T6), `REAÇÃO FALTANDO` (P14), `AÇÃO REPETIDA` (P15), `JANELA DE HORA` (L18), `FONTE MUDOU DE ESTADO` (N7), `TRANSIÇÃO SEM MOTIVO` (G4), `IDENTIDADE REPETIDA` (D7), `AMBIENTE FORA DA HORA` (S3), `SOM CRUZA O CORTE`, `SOM SEM VARIANTE` (S4) |
| **8. uma vez por item, na carga ou no catálogo** | `MALHA DO AVESSO` (L17), `SPRITE CORTADO`, `PEÇA FALTANDO` (A16), `CAIXA FORA DO JOGO` (V9), `FONTE FORA DO JOGO` (V5), `ÍCONE FORA DO JOGO` (T5) |

**Feitos em 21/12, 4ª revisão do EP60:** portão do VÍDEO (`ferramentas/medir_video.py --ep NN`, `revisar.py NN --video`, etapa `video` do `build.py` depois da prévia e do final): `NOITE CLARA NO VÍDEO` (pixels do mesmo chão fora das fontes que o `luz_portoes.mjs` grava em `inspecao/luz_video.json`), `ITEM DA MÃO APAGADO NO VÍDEO`, `LUZ PULOU NO VÍDEO` (sobe `LUZ PULOU` (L16) do grupo 5 para o vídeo), `BRILHO FORA DO PADRÃO` (`canal/video3d-pontos.json`: no 3D como está; nas dicas janela 30–140 como ERRO e a média 55–85 como AVISO), `KICKER SUMIU NO VÍDEO` (caixa e quadros do `inspecao/kicker.json` do `tela.mjs`), `DADOS DA PÁGINA × VÍDEO` (cortes diferentes ou arquivo da página mais novo que o vídeo); `tela.mjs` `KICKER SUMIU`; `saltos.mjs` `ROSTO ESCONDIDO` e `PLANO REPETIDO` em 3 pontos; `luz_portoes.mjs` `ITEM DA MÃO APAGADO` e a máscara fina na `COSTURA NA ÁGUA`; `conferir_voz.py` `PAL FORA DA VOZ`; `conferir_roteiro.py` "=" na modal da tabela, título da tabela × cfg, T fora do vídeo e `perguntar:` nas seções vivas. Pendente: `GESTO BAIXO` com a inclinação do tronco (> 20°) e o polegar da T2 que a medida dá no peito e o revisor vê na cintura (Rp confere).

**Feitos em 21/12, 3ª revisão do EP60** (saem da lista acima; critério na linha da regra): `tela.mjs` `MODAL ANTES DA PALAVRA`, `KICKER FALTANDO`; `saltos.mjs` `GESTO CORTADO` (palavra a < 1 s do corte e gesto adiantado pelo `cabe()`), `REAÇÃO FALTANDO` (gesto decupado ou pedido que não toca), `GESTO COM A MÃO OCUPADA`, `GESTO BAIXO`, `MÃO NO ROSTO` no plano da câmera; `cena_portoes.mjs` `ITEM CITADO SEM IMAGEM` no quadro da palavra, `OBJETO EM DOIS LUGARES`, `ASSUNTO PEQUENO NA MÃO` também para o item da mão na ficha; `luz_portoes.mjs` `LUZ FORA DA TABELA` pela ordem das horas; `conferir_roteiro.py` `TABELA × DECUPAGEM`, `T INEXISTENTE`, `CABEÇALHO VELHO`, `RITMO FORA DE 1,8–3,6` (ERRO) e "não" depois da vírgula em `REAÇÃO FALTANDO`.
