# Portões: erro repetido vira código ou checagem, nunca frase (Bruno, 20/12)

> "Quero que ACABE TODOS esses erros que são REPETIDOS diversas vezes em diversos vídeos." (Bruno, 20/12)

**Barra o vídeo (Klistro, 31/12): só dado do jogo, voz, corte (algo cortado do quadro), atravessar e som**, mais o que impede montar (`ferramentas/severidade.py`). Todo o resto é **aviso**: fica no relatório e se julga nos quadros. Onde as tabelas abaixo dizem ERRO para outra coisa, vale aviso.
Por que mudou: a regra em prosa não segurou o erro (bicho sob a modal 18×, cabeça no título 16×, salto de pose 15×, EP53–60), o conserto morava no arquivo do episódio e o próximo episódio recomeçava sem ele, e quem montava era quem revisava. Texto antigo: `versoes/canal-2026-12-20/portoes.md`.

## 1. As 4 camadas
| camada | o que é | onde | regra de ouro |
|---|---|---|---|
| **1. MOTOR** | kit único de cena, usado por todo EP ≥ 60: `enquadra()`, `faz(acao)`, `encosta()`, `maos()`, `seq()`, `poe()`, `som()`, `palavra()`, `hora()`; o `setCam` do engine usa o sol da hora | `projeto/tomada.js` (+ núcleo: `engine.js`, `ep-core.js`, `cenarios.js`, `pz.js`) | correção de erro repetível vai para o kit, **nunca só no arquivo do episódio**; o episódio não reimplementa câmera, mão, som ou hora |
| **2. DECUPAGEM POR MÁQUINA** | ficha md aprovada pelo `revisor-roteiro` → `projeto/epNN.tomadas.json` | `roteiros/epNN-*.md` → `python ferramentas/decupagem.py NN` (`canal/roteiro.md` §8) | a intenção (ação, alvo, mãos, quem aparece, câmera, modais, sons, hora) é escrita antes e lida pela máquina; nada é adivinhado |
| **3. PORTÕES** | medem e reprovam o build com ERRO | `python ../ferramentas/revisar.py NN` (na pasta `projeto/`); roda sozinho no `previa.bat` e no `final.bat`; depois do encode, `revisar.py NN --video` (etapa `video` do `build.py`) mede o **vídeo** renderizado | ERRO para o `.bat`; decupagem incompleta é ERRO, não aviso |
| **4. REVISOR** | 1 agente independente: o juízo (composição, sentido, didática visual); no máximo 10 achados | `.claude/agents/revisor-cena.md` | responde por id de `regras-de-cena.md`; achado medível vira portão |

**Exceção** só declarada, com motivo: `"aceitos": [[de, até, "começo da mensagem", "motivo"]]` no `epNN.ep.json`, ou `camera.excecao` na tomada do `tomadas.json`. O aviso vira ACEITO com o motivo e o Bruno vê na revisão.

## 2. Fluxo do episódio
1. **Roteiro + decupagem** (`canal/roteiro.md`) → **`revisor-roteiro`** + `conferir_roteiro.py` sem ERRO → `tomadas: aprovadas DD/MM (revisor)` → `decupagem.py NN`. Sem parada para ok humano.
2. **Amostra de ~10 s** (gancho + 1 cena de ação) no chat; com o ok, montar o resto. **Montar só com o kit** (`projeto/tomada.js`). Falta algo no kit: entra no kit.
3. **Portões:** `revisar.py NN` até **APROVADA** ou, depois de 2 revisões completas, prévia com a lista do que sobrou (Klistro, 29/12; só a prévia). Relatório curto (erros e contagem) em `out/Video NN - Nome/revisao.txt`; tudo, com os avisos e os motivos, em `revisao_completa.txt`.
4. **Revisor** (`revisor-cena`; 1ª prévia e antes do final; em ajuste, só as tomadas que mudaram), sobre a folha `python ../ferramentas/regressao.py NN folha`: **1º, meio e último quadro** de cada tomada + o **par de corte** (último de Tn | 1º de Tn+1).
   - Rc, Rp, Rf e Rn nas tabelas = as áreas dele (câmera, personagem, fala e continuidade).
   - Achado = ajuste, feito sem perguntar, pelo ciclo da seção 3.
5. **Prévia** pelo `.bat`. Se o pedido inclui o final, segue direto (passo 8).
6. **Ajuste do Bruno ou do Jose** (quando vier, depois da entrega): ciclo da seção 3 + linha em `canal/revisoes-registro.md`. Erro que volta: portão (se mede) ou item de revisor (se não mede), no mesmo dia, e linha nova no mapa da seção 4.
7. **Voz nova** (provisória ou real): tudo preso à palavra se move sozinho (`palavra()`); rodar `revisar.py` e os revisores no vídeo inteiro (a regressão não se aplica).
8. **Final** + capa + release em rascunho, sem esperar ok, quando o pedido inclui o final: quem barra são os passos 3 e 4 (`regras-de-cena.md`, decisão (b)). Episódio fora do pedido não ganha final.

## 2b. Nuvem (CPU) × PC com placa (Klistro, 29/12: mais velocidade e qualidade)
| onde | etapa | por quê |
|---|---|---|
| Nuvem | roteiro, fatos, decupagem, `validar.py` | script, segundos |
| Nuvem | voz provisória (Piper) | processador (o Qwen, com o timbre do Tygas, só no PC NVIDIA) |
| Nuvem | montar as cenas a partir do cenário base (`novo_ep.py`) | texto e código |
| Nuvem | `python ferramentas/rapido.py NN` (saltos, cena, carga, casa) a cada ajuste | contas e raios, quase sem desenho: cerca de 30 s |
| PC | `previa.bat NN` (revisão completa + prévia) e `final.bat NN` | desenham quadro a quadro. EP70 na nuvem: luz 702 s, tela 446 s, quadro 394 s, vivo 164 s (revisão inteira 12 min, contra uns 3,5 min no PC) |
| Nuvem | revisores, textos por rede, CHANGELOG, PR | não usam placa; no final, ao mesmo tempo que o render |

Ordem: acertar na nuvem até o `rapido.py` zerar → commit e push → no PC, um `previa.bat` só → corrigir o lote na nuvem → PC de novo. O `rapido.py` não aprova nada. Um episódio por vez no PC.

O cenário base (`cenarios.js` `cenarioBase`, modelo em `projeto/modelo/`) já passa nos portões de chão liso, vazio preto, mundo parado, luz, cena e movimento.

## 3. Ciclo de ajuste
1. **Todos** os ajustes da lista de uma vez, **no kit** (erro que pode voltar) ou na tomada do episódio (pontual). Ficha da tomada atualizada junto, e `decupagem.py NN` de novo.
2. `ferramentas/previa.bat NN` uma vez: refaz só o que mudou (seção 8). A saída diz quais tomadas mudaram (`mede só T2, T7`): tomada fora da lista do pedido = conferir antes de entregar.
3. Reprovou: corrigir todos os ERROS juntos e rodar de novo.
4. **Pedido de um take só** (Bruno, 23/12): mexer só nele; o render refaz só o que mudou. Antes de subir, olhar o trecho no VÍDEO em quadros SEGUIDOS (6 a 8), não só na página nem de 2 em 2 s: a porta do EP62 piscava e as folhas de conferência não mostravam.

Mudança no kit ou no núcleo em episódio com outro aberto: `regressao.py NN antes` / `depois` no outro (só nesse caso).

## 3b. Todo ajuste vira barreira (Klistro, 26/12)
**O `decupagem.py` roda cedo tudo o que não precisa da cena** (27/12): `conferir_roteiro.py` em modo cedo (ficha, texto, ação × mão × lugar, hora, fonte, transição, tabela × decupagem, inventário). Ficam para o `revisar.py` o que depende de tempo, voz, som, tela ou câmera (ritmo, duração, pausa, ambiente, plano repetido, corte, mão no gesto). Portão novo de texto entra no `conferir_roteiro.py` e já vale nos dois.

A barreira fica o mais cedo possível: **roteiro** (segundos) → **kit** (não deixa errar) → **portão** no Chrome (minutos) → **revisor** (token) → pedido do dono (render).
| o erro é… | onde fica a regra |
|---|---|
| peça, clipe ou efeito que não serve | linha em `ferramentas/armadilhas.json` (barra no `decupagem.py`, sem montar) |
| falta ou sobra no cenário | zona do inventário (`roteiro.md` §8.2) |
| conta que o kit pode fazer | kit (`tomada.js`, `engine.js`) |
| mede-se na cena | portão `pipeline/*.mjs` |
| só se julga olhando | item do revisor |

No `revisoes-registro.md`, a decisão de todo ajuste do EP69 em diante começa por `portão`, `armadilha`, `kit`, `motor`, `regra`, `reforço`, `revisor` ou `pontual`; o `validar.py` (CI) reprova outra coisa. `pontual` que volta deixa de ser pontual.

## 4. Mapa: erro que voltava → regra → dono → checagem
Mensagem sem `*` = já está no código. `*` = portão pendente (lista de trabalho na seção 7); até existir, o revisor indicado confere. Contagem de vezes: EP53–60 (registro e relatórios de 20/12).
| erro (vezes, EP53–60) | regra | dono | checagem |
|---|---|---|---|
| bicho sob modal/título ou cortado (≥ 18) | C2, O9 | MOTOR + PORTÃO | `enquadra({quem})`; `MODAL/TÍTULO COBRINDO BICHO`, `CABEÇA DO BICHO NO TÍTULO`, `QUEM CORTADO NA BORDA`, `QUEM SOB MODAL/TÍTULO`, `QUEM FORA DO QUADRO`; `BICHO DA AÇÃO CORTADO NA BORDA` (AVISO → ERRO*); `BICHO DE FUNDO CORTADO`, `BICHO DE FUNDO SOB A INTERFACE` (Rc) |
| cabeça no título, personagem cortado ou pequeno (≥ 16) | C1, C3 | MOTOR + PORTÃO | `enquadra()`; `CABEÇA ATRÁS DO TÍTULO`, `PERSONAGEM CORTADO NA BORDA`, `PERSONAGEM FORA DO QUADRO`; `PERSONAGEM PEQUENO DEMAIS` (AVISO → ERRO*) |
| salto de pose, gesto cortado (≥ 15) | P8, P12, N2 | MOTOR + PORTÃO | `seq()`, `palavra()`; `SALTOS`, `SALTO NO CORTE`, `GESTO CORTADO`; `TESTE 0,8` (Rp, Rn) |
| de costas na ação ou no gesto (≥ 15) | P13, P26 | MOTOR + DECUPAGEM + PORTÃO | `faz()`; `ROSTO DE COSTAS NO GESTO`; `DE COSTAS NA AÇÃO`, `AÇÃO DE COSTAS NA PAREDE` (Rp) |
| objeto flutuando ou afundando (≥ 10) | O1 | MOTOR + PORTÃO | `poe()`/`apoia()`; `OBJETO FLUTUANDO`, `OBJETO AFUNDANDO`; `SPRITE FLUTUANDO`, `ITEM NA PAREDE DO RECIPIENTE` (Rp) |
| mão longe do alvo, frente errada (≥ 10) | P3, P4, P23 | MOTOR + PORTÃO | `encosta()`; `MÃO LONGE DO ALVO`, `FRENTE FORA DO ALVO`, `KIT: alvo longe da mão do clipe`; `LADO DE USO`, `CORPO DENTRO DO ALVO` (Rp) |
| item duplicado, surgindo, sumindo ou errado na mão (≥ 9) | P5, P6, N1 | MOTOR + PORTÃO | `maos()`; `ITEM DUPLICADO`, `ITEM SURGIU/SUMIU`, `MÃO VAZIA NA AÇÃO`, `ITEM DA MÃO ERRADO`, `ITEM NO OSSO ERRADO`, `ITEM FORA DO TAMANHO`, `ITEM SUMIU NO CORTE`; `ITEM VIRADO NA MÃO` (Rp) |
| clipe genérico ou na altura errada | P2 | MOTOR + PORTÃO | `faz(acao)`; `CLIPE FORA DA AÇÃO`, `KIT: alvo fora da altura do clipe` |
| personagem e assunto escuros (≥ 8) | L9, L10, L11 | MOTOR + PORTÃO | `hora()`; `PERSONAGEM ESCURO DEMAIS`, `KIT: assunto sem fonte`; `PERSONAGEM MAIS ESCURO QUE O FUNDO` (AVISO → ERRO*); `ASSUNTO ESCURO` (Rc) |
| sombra fixa, lampião de dia, hora que volta | L2, L3, L4, L8 | MOTOR + PORTÃO | `hora()` + `setCam`; `SOMBRA FORA DA HORA`, `HORA VOLTOU`; `LAMPIÃO DE DIA` (Rc) |
| disco sob o corpo; parado ao lado de zumbi | L4, V6, P30 | MOTOR + PORTÃO | `combate.js`; `SOMBRA REDONDA`, `KIT: PARADO AO LADO DE ZUMBI` |
| hora e cor pulando entre tomadas, tinta vermelha (3 de 3 vídeos) | L3, L14, L18 | DECUPAGEM + PORTÃO | `HORA VOLTOU`; `JANELA DE HORA`, `COR FORA DA HORA` (Rc) |
| luz e sombra fora do jogo (noite azul 3× mais clara, sombra pintada apagada; noite mais clara que a tarde no mesmo lugar, EP60) | V4, V5, V6, L5 | MOTOR + PORTÃO | `LUZ FORA DA TABELA` (ficha × tabela; ordem das horas no mesmo chão), `FONTE FORA DO JOGO`, `SOMBRA PINTADA APAGADA` (Rc) |
| mundo pequeno perto do personagem (29%), bicho e item fora da razão | V3, V10 | MOTOR + PORTÃO | `ESCALA FORA DO JOGO`, `FORA DO TAMANHO` (Rp) |
| sprite sem luz | L1 | MOTOR + PORTÃO | `luzAutomatica()`; `CONSOLE: LUZ: sem luz` |
| névoa ou chuva na frente do assunto; neve sem chão | L19, A12 | MOTOR + PORTÃO | `CLIMA NA FRENTE`, `CLIMA SEM CHÃO` (Rc) |
| assunto tapado, pequeno ou fora do centro (≥ 12) | C7, C3, C12, C11 | MOTOR + PORTÃO | `encosta()`, corte de parede; `PERSONAGEM ESCONDIDO`; `ASSUNTO TAPADO`, `ASSUNTO PEQUENO`, `ASSUNTO FORA DO CENTRO`, `PRIMEIRO PLANO GRANDE` (Rc) |
| casa sem parede, fundação à vista | A15, C7 | MOTOR + PORTÃO | corte de parede do kit; `FUNDAÇÃO EXPOSTA` (Rc) |
| som sem causa ou fora do golpe (≥ 12) | S1, S2 | MOTOR + PORTÃO | `som()`; `SOM SEM CAUSA DECLARADA`, `SOM FORA DO EVENTO`, `SOM FORA DA TOMADA`, `SOM SEM CAUSA NO QUADRO` |
| modal fora da palavra, número não falado, modal curta (3 de 3 vídeos) | T3, T4, T9 | MOTOR + PORTÃO | `palavra()` + `Q.bloco({fala})`; `MODAL COM NÚMERO NÃO FALADO`, `PALAVRA DA MODAL NÃO ESTÁ NA FALA`, `MODAL COM NÚMERO NO INÍCIO DA TOMADA`, `NÚMERO SEM FATO`, `MODAL ANTES DA PALAVRA` (o kit adiantou > 3 quadros), `MODAL VAZIA`, `MODAL CURTA` |
| título comido pela queima, palavra fora da tela, refluxo (3 de 3 vídeos) | K7, T15 | MOTOR + PORTÃO | `TÍTULO SOB A TRANSIÇÃO`, `TÍTULO FORA DA TELA`, `PALAVRAS SOBREPOSTAS`, `TÍTULO REFLUIU` (Rf) |
| × e = sem sentido; seta para o vazio (3 de 3 vídeos) | T17, T18 | PORTÃO | `SÍMBOLO SEM SENTIDO`, `CONECTOR ANTES DO ELEMENTO` (Rf) |
| ficha lateral sobre a cena, fora da fala, texto vazando | T16, K5 | MOTOR + PORTÃO | `TEXTO VAZANDO DA CAIXA`; `FICHA FORA DA ZONA`, `FICHA FORA DA FALA`, `FICHA SOBRE O ASSUNTO` (Rf) |
| termo fora do jogo | T5 | PORTÃO | `TERMO PROIBIDO` (ERRO), `TERMO FORA DE info-validada/nomes-ptbr` (aviso) |
| item citado sem imagem, objeto único em dois lugares (EP60) | D6, N4 | PORTÃO | `ITEM CITADO SEM IMAGEM` (quadro do meio; fala que aponta o item, no quadro da palavra), `OBJETO EM DOIS LUGARES` |
| parado de frente sem ação, longe do assunto (3 de 3 vídeos) | P25, P1 | DECUPAGEM + PORTÃO | `PARADO SEM AÇÃO`, `NÃO OLHA O ASSUNTO` (Rp) |
| o mesmo plano 4–6 vezes no vídeo | D3, G2 | DECUPAGEM + PORTÃO | `PLANO REPETIDO`, `CORTE SEM MUDANÇA` (Rn) |
| roupa fora do cenário, ou trocando no mesmo momento (EP60) | P20, N5 | MOTOR + PORTÃO | `guardaRoupa`/`roupa()`; `ROUPA FORA DO PADRÃO`, `ROUPA TROCOU`, `ROUPA TROCOU NO MESMO CENÁRIO` (personagem a ≤ 3 m da tomada anterior) |
| punho torcido e braço deformado mostrando o item (EP60) | P29 | MOTOR + PORTÃO | kit `mostra` (gira o item); `PUNHO TORCIDO` (> 80°) |
| água clara à noite (EP60) | L1, V4 | MOTOR + PORTÃO | água do mapa e do lago segue a luz da hora; `NOITE CLARA NO VÍDEO` |
| som antigo de subir de nível (EP60) | S5 | MOTOR | `som()` troca `levelup` por `player_stinger_level_up` |
| pausa no meio da fala (10) | S6 | MOTOR + PORTÃO | `voz_pausas.py`; `conferir_voz.py` |
| voz antes do fim da abertura (EP ≤ 66) | S7 | PORTÃO | `VOZ ANTES DO FIM DA ABERTURA` |
| vídeo sem abertura, gancho próprio e convite (EP ≥ 67) | S7, C5, D23, D24 | PORTÃO | `ferramentas/gancho.py`: `ABERTURA PROIBIDA`, `GANCHO …`, `CONVITE …`, `PEDIDO DEMAIS NA FALA`; `saltos.mjs`: `GANCHO LONGE`; o `decupagem.py` já acusa `AÇÃO REPETIDA` e `REAÇÃO FALTANDO` antes de montar |
| duração fora de 60–75 s | D15 | PORTÃO | `DURAÇÃO FORA DE 60–75 s` |
| explicação confusa para quem nunca jogou: fala rápida, buraco sem voz, palavra vaga (EP60) | D21, D22 | PORTÃO + REVISOR | `FRASE LONGA`, `PALAVRA VAGA`, `PAUSA LONGA`, `RITMO FORA DE 1,8–3,2`; ordem e emoção no revisor-roteiro |
| chão liso, vazio preto, repetição (≥ 9) | A2, A3, A4, C6, V7 | MOTOR + PORTÃO | `espalha()`; `CHÃO LISO`, `VAZIO PRETO NO QUADRO`, `SPRITE REPETIDO`; `SPRITE VIZINHO IGUAL`, `GRAMA DO MOTOR` (Rc) |
| bicho, planta ou personagem atravessando cerca, bicho ou pé | A6, A7 | MOTOR + PORTÃO | `poe()`, `semAtravessar`; `BICHO NA CERCA`, `PLANTA NO BICHO`; `PERSONAGEM NA CERCA`, `PLANTA NO PERSONAGEM`, `BICHO DENTRO DE BICHO` (Rc) |
| objeto atravessando objeto, parede ou perna; objeto na água | O12, O13, P17 | MOTOR + PORTÃO | `poe()`; `PERSONAGEM ATRAVESSANDO MÓVEL`; `OBJETO DENTRO DE OBJETO`, `NA ÁGUA`, `PERSONAGEM ATRAVESSANDO OBJETO` (Rp) |
| objeto no caminho | A14 | MOTOR + PORTÃO | `espalha()` com zonas reservadas; `OBJETO NO CAMINHO` |
| quem tapa quem (sprite × malha × personagem) | K2, K3, K4, V9 | MOTOR + PORTÃO | ordem iso pelo `tileGeometry`; `ORDEM DE DESENHO`, `MÓVEL SOBRE O CORPO`, `ITEM ESCONDIDO NO MÓVEL`, `CAIXA FORA DO JOGO` (Rc) |
| sprite cortado, emenda, borda branca, efeito inventado | A16, A17 | MOTOR + PORTÃO | `SPRITE CORTADO`, `PEÇA FALTANDO`, `EFEITO FORA DO CATÁLOGO` (Rc) |
| personagem translúcido | P24 | MOTOR + PORTÃO | `PERSONAGEM TRANSLÚCIDO` (Rp) |
| deslize, andar parado, bicho que surge | P10, O8 | MOTOR + PORTÃO | `seq()`; `DESLIZE`; `DESLIZE (bicho)`, `BICHO SURGIU` (Rp) |
| bicho virado ou de quina | O6, O7 | MOTOR + PORTÃO | `poe()`; `BICHO VIRADO`, `BICHO DE QUINA` (Rp) |
| decupagem vaga ou incompleta | D1, D4 | PORTÃO | `DECUPAGEM INCOMPLETA`, `ERRO decupagem (validar): … "perguntar:" sem resposta` |
| ajuste que estraga outra tomada | N6 | PORTÃO | `regressao.py` |
| reação decupada que não se lê: polegar com a mão ocupada, baixo ou adiantado; aceno e item no rosto (EP60) | P12, P14, P19 | PORTÃO | `REAÇÃO FALTANDO`, `GESTO COM A MÃO OCUPADA`, `GESTO BAIXO`, `GESTO CORTADO`, `MÃO NO ROSTO` (também no plano da câmera) |
| kicker faltando na 1ª e na última tomada (EP60) | T12 | PORTÃO | `KICKER FALTANDO`, `KICKER SUMIU` (DOM, a cada 3 quadros), `KICKER SUMIU NO VÍDEO`; folha com "kicker ok"/"SEM KICKER" no rótulo |
| página × vídeo: noite clara, item da mão em silhueta, luz que pula só no render (EP60, 4ª revisão) | V4, L10, L16 | PORTÃO (vídeo) | `NOITE CLARA NO VÍDEO`, `ITEM DA MÃO APAGADO NO VÍDEO`, `LUZ PULOU NO VÍDEO`, `BRILHO FORA DO PADRÃO`, `DADOS DA PÁGINA × VÍDEO` (`medir_video.py --ep`); `ITEM DA MÃO APAGADO` (página) |
| PAL do cfg adiantado em relação à voz: a modal entra antes da palavra (EP60 F-1) | T3 | PORTÃO | `PAL FORA DA VOZ` (`conferir_voz.py`) |
| cabeça baixa no gesto; mesmo plano em 3 tomadas (EP60 P-8, N-2) | C7, D3 | PORTÃO | `ROSTO ESCONDIDO`, `PLANO REPETIDO` em 3 pontos do trecho |
| linha da vara lida como emenda na água (falso positivo, EP60 T3) | A16 | PORTÃO | `COSTURA NA ÁGUA` com máscara de linha, pontos, personagem e item da mão |
| roteiro desatualizado: tabela × decupagem, "T14", cabeçalho velho; ritmo lento; "não" depois da vírgula sem negação (EP60) | D16, S8, P14 | PORTÃO | `TABELA × DECUPAGEM`, `T INEXISTENTE`, `CABEÇALHO VELHO`, `RITMO FORA DE 1,8–3,6`, `REAÇÃO FALTANDO` |
| fala sem nada à vista que a explique; ideia demais; termo sem explicação; fecho que não paga o gancho (EP ≥ 61) | D17–D20, T19, T20 | DECUPAGEM + PORTÃO | `exemplo` e `termos` no bloco `tomada`; `FALA SEM EXEMPLO`, `EXEMPLO FORA DA FALA`, `EXEMPLO SEM LASTRO`, `EXEMPLO SÓ NA MODAL`, `IDEIA DEMAIS NA TOMADA`, `TERMO SEM EXPLICAÇÃO`, `RECAPITULAÇÃO AUSENTE`/`LONGA`/`COM DADO NOVO`/`SEM O GANCHO`, `EXEMPLO FORA DA MODAL`, `COMPARAÇÃO SEM DOIS LADOS`, `NÚMERO PARADO` |
| didática, gancho não pago, fala que não cabe | roteiro §2–6 | REVISOR-r | `revisor-roteiro`, antes da aprovação |
| exceção aceita no segundo da voz antiga; som acusado de cruzar o corte com lista velha (EP65, troca de voz) | S9 | MOTOR | `aplicar_tempos.py` leva os `aceitos` para os tempos novos (`tempos_aceitos.py`, `test_tempos_aceitos.py`); `SOM CRUZA O CORTE` com `sons.json` velho só avisa |
| pedidos que o Bruno repetiu no EP65: cenário liso, categoria com um só exemplo, panela solta da mão, tomada sem ficha lateral, cômodo vizinho à mostra | A20, A21, P38, P39, T23, T24 | DECUPAGEM + REVISOR | itens dos revisores; `prende()`, `duas`, `Q.ficha` com `nota` |

### Casa e quintal: o que o EP66 ensinou (Bruno, 25/12)
Portão `casa` (`cd projeto && node pipeline/casa.mjs NN`, ~20 s; roda no `revisar.py`; ERRO no EP ≥ 66, AVISO antes).

| chamada do Bruno no EP66 | regra | quem barra |
|---|---|---|
| elemento atravessando a parede | O12 | `OBJETO NA PAREDE` |
| mesa na frente da porta | A19 | `PORTA TAPADA` |
| fogão com a frente errada | A8 | `MÓVEL VIRADO` |
| planta com neve no verão (achada na revisão) | A12 | `PLANTA DE INVERNO` |
| vídeo sem conteúdo | T16 | revisor (a nota lateral é opcional desde 31/12) |
| casa pela metade, sem quina | A15 | olhar a casa inteira, sem personagem nem HUD, antes dos portões |
| fora da casa vazio | A3 | `revisor-cena` |

## 5. Quem faz o quê
- **Portões:** máquina, sempre, sem custo de token. Reprovam antes de gastar render.
- **Revisor:** não recebe o código da cena, só quadros, decupagem e fala.
- **Quem monta** (o Claude do episódio): corrige pelo ciclo e registra. A prévia sai sem erro que barra (ou, depois de 2 revisões, com `sobrou.txt`) e com os achados do revisor tratados.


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
- **Sombra (Bruno 22/12):** só a 3D do sol; a mancha redonda do jogo saiu (L4, V6). A sombra pintada dos sprites continua (L5). Interior, noite e chuva: sem sombra de sol.
- **Noite (Bruno 21/12):** noite azul clara do motor × noite do jogo → a do jogo, cinza neutro, ≈ 15% (V4); quem clareia o assunto é a fonte do jogo a ≤ 3 m (L9, V5). `LUZ ESCURA DEMAIS` à noite passa a medir pela tabela (L11).
- **Câmera que gira × câmera do jogo:** nas dicas o azimute é fixo (V1); eixo de 180° só vale no vídeo 3D (G1); corte no mesmo lugar muda tamanho ou centro (G2).
- **Zoom:** o limite 3,5 da antiga C4 sai; vale o zoom máximo do jogo, h ≥ 6,2 (V2); C4 passa a medir o texel (≤ 2 px).
- **Ficha lateral:** existe, com zona própria x 40–300, y 560–960, só na tomada da fala e nunca sobre o assunto (T16).

## 7. Portões pendentes: lista de trabalho (22/12)
O "como medir" de cada um está na linha da regra (`regras-de-cena.md`, marca `*`). Auditoria de 22/12 (marcas × código): das 137 marcas, 95 já reprovavam como ERRO e 3 entraram no `conferir_roteiro.py`; a marca saiu das 98. Ficam 39 marcas em 36 linhas, por dono:
| onde | mensagens (regra) |
|---|---|
| **só revisor** | a função do cômodo da A11 (o revisor-c julga; o portão mede só o móvel repetido) |

**Feitos em 22/12 (explicação com exemplo visual, 6 regras):** `conferir_roteiro.py` D17–D20, T19, T20 (só EP ≥ 61; a parte da ficha roda também no `decupagem.py`, antes do cfg); `ep-core.js` `Q.bloco` com `lados`, `muda`, `conta` e `lista` (`canal/roteiro.md` §8.1). Resumo: 166 regras, 159 com portão, 3 parciais, 4 só revisor.

**Feitos em 22/12 (parciais fechados, roupa e rosto):** D10 com Ratoeira e desenhos virados para o norte (o par do caixote estava trocado no motor e no portão: armado = `constructedobjects_01_3`), O14 `BARRICADA COM DESENHO ERRADO`, P21 quadro de soltar pela mão, P20 roupa inteira (não só a lista de peças), P27 expressão facial (`saltos.mjs`). P28 `TRANCO` e `PÉ ESCORREGANDO` (`saltos.mjs`); O5 vale para todo item com pose de chão do jogo (`pose_jogo.json`).

**Feitos em 22/12 (lotes da auditoria):** `inspect.mjs` C2, C3, L10 (0,8), A8 viraram ERRO; `saltos.mjs` P17 (carro, parede, outro personagem), O6 (alvo da ficha), N4 (estado no corte: luz, peças, porta, giro), V2 (mensagem 5,0), P21 parcial; `luz_portoes.mjs` `TANGENTE NA CABEÇA` (C13); `revisar.py` portão `teste08` (P12); `cena_portoes.mjs` D9, D13, C4, C11, K3, K5, A13, O1 (2), O7, O10, O11; `carga.mjs` D12, O5, A10 (2), A11, A2, A18, A5, D10 e O14 parciais; `tela.mjs` K1, K6 pela ponta, T1, T9, T12 (2), T16. Resumo: 160 regras, 153 com portão, 3 parciais, 4 só revisor.

**Feitos em 22/12 (auditoria das marcas):** `conferir_roteiro.py` `NOME DA FALA FORA DA FICHA` (D6: item de `nomes-ptbr` na fala sem o item em `objetos`, na mão, no texto ou no ícone da modal da T), `MODAL ESTÁTICA` (T8: bloco A/B com ≥ 2 elementos na mesma palavra; bloco de nível C fica fora), `FECHO SEM SUBIR` (G6: fim do som da voz no mp3 a < 1 s do fim do vídeo). As outras 95 marcas eram de portão que já reprovava (`saltos.mjs`, `cena_portoes.mjs`, `luz_portoes.mjs`, `carga.mjs`, `tela.mjs`, `conferir_roteiro.py`, `medir_video.py`).

**Feitos em 21/12, 4ª revisão do EP60:** portão do VÍDEO (`ferramentas/medir_video.py --ep NN`, `revisar.py NN --video`, etapa `video` do `build.py` depois da prévia e do final): `NOITE CLARA NO VÍDEO` (pixels do mesmo chão fora das fontes que o `luz_portoes.mjs` grava em `inspecao/luz_video.json`), `ITEM DA MÃO APAGADO NO VÍDEO`, `LUZ PULOU NO VÍDEO` (sobe `LUZ PULOU` (L16) do grupo 5 para o vídeo), `BRILHO FORA DO PADRÃO` (`canal/video3d-pontos.json`: no 3D como está; nas dicas janela 30–140 como ERRO e a média 55–85 como AVISO), `KICKER SUMIU NO VÍDEO` (caixa e quadros do `inspecao/kicker.json` do `tela.mjs`), `DADOS DA PÁGINA × VÍDEO` (cortes diferentes ou arquivo da página mais novo que o vídeo); `tela.mjs` `KICKER SUMIU`; `saltos.mjs` `ROSTO ESCONDIDO` e `PLANO REPETIDO` em 3 pontos; `luz_portoes.mjs` `ITEM DA MÃO APAGADO` e a máscara fina na `COSTURA NA ÁGUA`; `conferir_voz.py` `PAL FORA DA VOZ`; `conferir_roteiro.py` "=" na modal da tabela, título da tabela × cfg, T fora do vídeo e `perguntar:` nas seções vivas. Pendente: `GESTO BAIXO` com a inclinação do tronco (> 20°) e o polegar da T2 que a medida dá no peito e o revisor vê na cintura (Rp confere).

**Feitos em 21/12, 3ª revisão do EP60** (saem da lista acima; critério na linha da regra): `tela.mjs` `MODAL ANTES DA PALAVRA`, `KICKER FALTANDO`; `saltos.mjs` `GESTO CORTADO` (palavra a < 1 s do corte e gesto adiantado pelo `cabe()`), `REAÇÃO FALTANDO` (gesto decupado ou pedido que não toca), `GESTO COM A MÃO OCUPADA`, `GESTO BAIXO`, `MÃO NO ROSTO` no plano da câmera; `cena_portoes.mjs` `ITEM CITADO SEM IMAGEM` no quadro da palavra, `OBJETO EM DOIS LUGARES`, `ASSUNTO PEQUENO NA MÃO` também para o item da mão na ficha; `luz_portoes.mjs` `LUZ FORA DA TABELA` pela ordem das horas; `conferir_roteiro.py` `TABELA × DECUPAGEM`, `T INEXISTENTE`, `CABEÇALHO VELHO`, `RITMO FORA DE 1,8–3,6` (ERRO) e "não" depois da vírgula em `REAÇÃO FALTANDO`.

## 8. Só refazer o que mudou (Bruno, 22/12)
Ajustar uma tomada não refaz a voz, a revisão nem o vídeo inteiro. Vale para dicas, curta/história 3D (`cinema/pos.py`) e Minecraft (mesmos arquivos).

- **Impressão digital** (`projeto/impressao.js`): um número por quadro com tudo que decide a imagem (câmera, luz, objetos, ossos, material, textura, shader, HTML). Número igual = imagem igual, venha a mudança do episódio, do kit ou do motor. Sai na passada dos sons (`sons_cena.mjs`) ou por `pipeline/impressao.mjs pagina.html saida.json --fps N`; HTML escondido não conta.
- **Voz provisória:** falas, pausas e pronúncia iguais = usa o mp3 que já existe (`PZ_VOZ_REFAZER=1` força).
- **Placa de vídeo** (Bruno, 22/12): o `revisar.py` liga a placa sozinho; `PZ_GPU=0` força o processador. Em PC com duas placas, os portões abrem o Chrome com `--force_high_performance_gpu` (dedicada); sem ele o Windows escolhe a integrada. Portão chamado avulso (`node pipeline/...`) precisa de `PZ_GPU=1` e `PZ_CHROME` antes. Placa parada com render lento = o gargalo é o processador (medida dos portões e outros renders no mesmo PC), não a placa (EP62).
- **Revisão** (`revisar.py` + `revisao_parcial.py`): portão sem mudança = resultado guardado (aprovado ou reprovado); mudou até 60% do vídeo = mede só essas tomadas e as emendas com as vizinhas; achado que compara tomadas entre si, ficha, portão, tempos ou imagens novas = mede tudo.
- **Exceção nova** (27/12): entra em `aceitos` e roda o `revisar.py`; quadro, tela, luz e vivo aproveitam a medida guardada. Texto do roteiro que não muda o `tomadas.json` também não refaz portão (o `luz` olha o cabeçalho).
- **Juntos na nuvem** (27/12): sem placa e com 4 núcleos ou mais, 3 portões de cada vez (`PZ_JOBS`); com placa, em fila.
- **Esperar sem gastar token** (Klistro, 27/12): rodar em segundo plano e esperar com uma chamada só, `tail --pid=$(pgrep -f "revisar.py NN" | head -1) -f /dev/null` (até 10 min por chamada); nada de `sleep`, `cat` do log ou `ps` no meio. No fim, ler o `revisao.txt`; o completo só por `grep` do que precisar.
- **Revisão completa** (tudo de novo, com o teste 0,8): só à mão, `PZ_REVISAR_COMPLETA=1`. O `final.bat` não liga mais (Bruno, 22/12, regra 0): cobra todos os portões, mas reaproveita o resultado das tomadas iguais.
- **Fora do quadro não conta** (22/12): malha que a câmera não vê e cuja sombra não alcança o quadro sai do número, e grupo vazio também. Medido no EP61: mexer no cone da T5 mudava 100% dos quadros; agora 53%, e nos demais a imagem é igual pixel a pixel.
- **Render** (`render_par.py`, prévia e final): pedaços de até 2 s guardados em `projeto/out/.pedacos`, cortados em cada tomada (26/12); só os que mudaram são desenhados. Até 6 quadros guardados são desenhados de novo e comparados; um diferente = render completo. `PZ_RENDER_TUDO=1` força.
- **Relógio por tomada** (26/12, EP ≥ 67; `EP.relogio: 'tomada' | 'video'`): vento, água, poeira, câmera na mão e clipes em laço contam a partir da tomada (semente pelo texto da fala), não do vídeo. Fala mais longa ou fala nova não muda as tomadas seguintes. Som e o que fica mudado entre tomadas seguem a linha do tempo. Medido no EP66 (+0,4 s numa fala): antes 100% redesenhado; depois 38 de 42 pedaços reaproveitados (4 min em vez de 9, igual ao render completo).
- **Imagem trocada ou nova** (26/12): só os quadros em que ela aparece são refeitos.
- **Ao ajustar:** `ferramentas/previa.bat NN` direto; não rodar `revisar.py` inteiro antes nem pedir folha de todos os quadros. Corrigir todos os achados de uma vez e só então rodar. Um agente por rodada, não um por achado. Revisores (agentes) só na primeira prévia e antes do final, olhando só as tomadas que mudaram.
- Medido, não ajuda: baixar a resolução do 3D (o tempo está em abrir a página e capturar o quadro) e rodar portões em paralelo no mesmo PC.

## 9. Movimento em tempo real (Bruno, 22/12)
Vale sozinho no EP ≥ 63 (`EP.fluido: true` liga antes disso; `false` desliga). EP publicado não muda.
- **Emenda:** `seq()` põe a passagem do jogo entre dois clipes (`fluido.js`): sentar, levantar, arrancar, frear. Reserve o tempo na fala: sentar ~70 quadros, levantar do chão ~80, cadeira ~30, arrancar ~26.
- **Passada:** entra e sai na pose do trecho vizinho; não testar `q0` à mão (se o episódio escrever `q0`, vale o dele).
- **Duas ações juntas:** `junto('s_eatcan', t0, t1, { parte: 'bracos' })` por cima do `seq`; partes: `tronco`, `bracos`, `bracoE`, `bracoD`, `cabeca`.
- **Parado com estado:** `corpo({ frio, calor, doente, exausto, sono, ferido: { bracoE: 'sangra' }, arma, zumbi })` ou `EP.corpo`: gestos de parado do jogo (`IsoPlayer.onIdlePerformFidgets`); com zumbi à vista, nenhum.
- **Zumbis e figurantes:** `elenco.js`: `atua()` (roteiro de um) e `vida()` (grupo que vaga, come, bate na porta e ouve barulho).
- **Lugar vivo:** `mundo.js` move sozinho o mato, as árvores e a água do cenário montado pelo `montarSandbox`. Ajuste: `EP.mundo = { vento, dir, nuvens, agua }`; `false` desliga. Medir: `cd projeto && node pipeline/vivo.mjs NN` (~25 s; `--mundo` experimenta num EP antigo). Roda no `revisar.py` como portão `vivo`.
- **Noite e interior:** a fogueira acesa do mapa queima sozinha (brasa `camping_01_5` + chama `Fire_01` do jogo) e a luz dela treme de leve (acabamento: no jogo é firme). A cortina balança (`EP.mundo.cortina`, 0 desliga). TV só quando está ligada na história: `tvLigada(obj)` de `mundo.js`. O que ficou para depois: `canal/pendencias-tempo-real.md`.
- **Janela:** o cômodo com janela do mapa ganha sozinho a luz de fora no piso, com a sombra da folhagem ao vento, a água no vidro quando chove e luar à noite (acabamento, sem dado do jogo). `EP.mundo.janela` 0..1, 0 desliga.
- **Chuva:** não cai em cômodo cercado de parede; o `montarSandbox` descobre sozinho quais ladrilhos são cobertos. Cômodo com parede faltando no mapa conta como rua: fechar a parede (com `corte`, se precisar).
- **Passante ao fundo:** `passa(bicho, lf, 'raccoon_walk', { ref, tras: [2, 6], meia: 6 })` de `passante.js`: bicho cruza a tela atrás de `ref` por um caminho sem parede, móvel, tronco nem água. Sem caminho = `KIT: sem caminho livre para o passante` e nada aparece. Lugar fechado (fogueira, bancos): ele entra, para olhando e foge pelo mesmo caminho (`volta: false` desliga).
- **Rastro de sangue:** `rastro({ T, de, ate, em: q => ponto, partes: 1..3 })` de `passante.js`: quem anda sangrando pinga manchas do jogo (`BodyDamage.Update` → `splatBloodFloor`), e elas ficam nas tomadas seguintes. Só com ferida aberta na história. **Pegada não existe no jogo:** não criar.
- **Laboratório do mundo:** `projeto/ep901.html` (`?tv=1`, `?h=13`): fogueira, TV, item largado, passante e rastro com a luz da hora do kit.
- **O que mudou fica:** item largado (`maos` com `larga` + `onde` + `chao`) continua no chão nas tomadas seguintes, até ser pego (`fica: false` = some no corte). Porta aberta, vidro, luz: `fica(T, lf, (passou, quadros) => ...)` no preparo. Pegada no chão não tem fato em `info-validada/`: não usar.
- **Pé na troca:** no `elenco.js`, quando a mistura de dois clipes arrasta o pé, ele levanta, vai e pousa num passo (até 36 cm); só entra se a conta der menos escorregão.
- **Causa e efeito:** `barulho('janela', quadro, ponto)` ou `barulho('corre', quadro, a, { ate, b })` em `vida({ barulhos })`: quem está ao alcance do jogo (`zum-ouvir-*`) vira e vai até o som.
- **Ordem das ações:** `python ferramentas/sequencia.py` (par, `--depois`, `--ep NN`). No `conferir_roteiro.py` é o rótulo `SEQUÊNCIA SEM LÓGICA`: ERRO no EP ≥ 63, AVISO antes. Regra nova = uma linha em `ferramentas/logica_acoes.json`, com fonte.
- **Medir:** `cd projeto && node pipeline/medir_emendas.mjs` (10 s; `--folha pasta` grava quadros); grupo de zumbis: `node pipeline/medir_elenco.mjs 7`. Emenda nova = tomada nova em `ep900.js`.
- **Dados:** `ferramentas/dados_jogo/transicoes.py` → `transicoes.json`; `pipeline/medir_fluidez.mjs` → `fluidez.json`. Clipe novo no projeto = rodar os dois.
