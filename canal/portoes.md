# Portões: erro repetido vira código ou checagem, nunca frase (Bruno, 20/12)

> "Quero que ACABE TODOS esses erros que são REPETIDOS diversas vezes em diversos vídeos." (Bruno, 20/12)

**O único erro aceitável num vídeo é dado do jogo ainda não buscado no código.** Todo o resto é impedido pelo motor ou barrado pelo portão.
Por que mudou: a regra em prosa não segurou o erro (bicho sob a modal 18×, cabeça no título 16×, salto de pose 15×, EP53–60), o conserto morava no arquivo do episódio e o próximo episódio recomeçava sem ele, e quem montava era quem revisava. Texto antigo: `versoes/canal-2026-12-20/portoes.md`.

## 1. As 4 camadas
| camada | o que é | onde | regra de ouro |
|---|---|---|---|
| **1. MOTOR** | kit único de cena, usado por todo EP ≥ 60: `enquadra()`, `faz(acao)`, `encosta()`, `maos()`, `seq()`, `poe()`, `som()`, `palavra()`, `hora()`; o `setCam` do engine usa o sol da hora | `projeto/tomada.js` (+ núcleo: `engine.js`, `ep-core.js`, `cenarios.js`, `pz.js`) | correção de erro repetível vai para o kit, **nunca só no arquivo do episódio**; o episódio não reimplementa câmera, mão, som ou hora |
| **2. DECUPAGEM POR MÁQUINA** | ficha md aprovada pelo Bruno → `projeto/epNN.tomadas.json` | `roteiros/epNN-*.md` → `python ferramentas/decupagem.py NN` (`canal/roteiro.md` §8) | a intenção (ação, alvo, mãos, quem aparece, câmera, modais, sons, hora) é escrita antes e lida pela máquina; nada é adivinhado |
| **3. PORTÕES** | medem e reprovam o build com ERRO | `python ../ferramentas/revisar.py NN` (na pasta `projeto/`); roda sozinho no `previa.bat` e no `final.bat` | ERRO para o `.bat`; decupagem incompleta é ERRO, não aviso |
| **4. REVISORES** | 5 agentes independentes, só o que não se mede | `.claude/agents/revisor-*.md` | respondem sim/não por id de `regras-de-cena.md`; achado medível vira portão no mesmo dia |

**Exceção** só declarada, com motivo: `"aceitos": [[de, até, "começo da mensagem", "motivo"]]` no `epNN.ep.json`, ou `camera.excecao` na tomada do `tomadas.json`. O aviso vira ACEITO com o motivo e o Bruno vê na revisão.

## 2. Fluxo do episódio
1. **Roteiro + decupagem** (`canal/roteiro.md`) → **`revisor-roteiro`** → o Bruno aprova (`tomadas: aprovadas DD/MM (quem)`) → `decupagem.py NN`.
2. **Montar só com o kit** (`projeto/tomada.js`). Falta algo no kit: entra no kit.
3. **Portões:** `revisar.py NN` até **APROVADA**. Relatório em `out/Video NN - Nome/revisao.txt`.
4. **Revisores**, em paralelo, sobre a folha `python ../ferramentas/regressao.py NN folha`: **1º, meio e último quadro** de cada tomada + o **par de corte** (último de Tn | 1º de Tn+1).
   - `revisor-camera-luz-cenario` (Rc), `revisor-personagem-objetos` (Rp), `revisor-fala-e-tela` (Rf), `revisor-continuidade` (Rn).
   - Achado = ajuste, feito sem perguntar, pelo ciclo da seção 3.
5. **Prévia** pelo `.bat`, com a lista "o que ficou fraco" por tomada (ou "nada fraco").
6. **Ajuste do Bruno ou do Jose:** ciclo da seção 3 + linha em `canal/revisoes-registro.md`. Erro que volta: portão (se mede) ou item de revisor (se não mede), no mesmo dia, e linha nova no mapa da seção 4.
7. **Voz nova** (provisória ou real): tudo preso à palavra se move sozinho (`palavra()`); rodar `revisar.py` e os revisores no vídeo inteiro (a regressão não se aplica).
8. **Final** só com o ok da prévia do Bruno ou do Jose (`regras-de-cena.md`, decisão (b)).

## 3. Ciclo de ajuste
1. `python ../ferramentas/regressao.py NN antes`
2. Ajuste **no kit** (erro que pode voltar) ou na tomada do episódio (pontual). Ficha da tomada atualizada junto, e `decupagem.py NN` de novo.
3. `python ../ferramentas/regressao.py NN depois T<n> …` — reprova se outra tomada mudou.
4. `python ../ferramentas/revisar.py NN` → **APROVADA**.

Mudança no kit ou no núcleo roda a regressão em todos os episódios abertos. Tomada que mudou sem pedido reprova.

## 4. Mapa: erro que voltava → regra → dono → checagem
`*` = portão novo, a implementar; até existir, o revisor indicado confere.
| erro (vezes, EP53–60) | regra | dono | checagem |
|---|---|---|---|
| bicho sob modal/título ou cortado (≥ 18) | C2 | MOTOR + PORTÃO | `enquadra({quem})`; `MODAL/TÍTULO COBRINDO BICHO`, `BICHO DA AÇÃO CORTADO NA BORDA` (ERRO), `CABEÇA DO BICHO NO TÍTULO`* (Rc) |
| cabeça no título, personagem cortado ou pequeno (≥ 16) | C1, C3 | MOTOR + PORTÃO | `enquadra()`; `CABEÇA ATRÁS DO TÍTULO`, `PERSONAGEM CORTADO NA BORDA`, `PERSONAGEM FORA DO QUADRO`, `PERSONAGEM PEQUENO DEMAIS` |
| salto de pose, gesto cortado (≥ 15) | P8, P12, N2 | MOTOR + PORTÃO | `seq()`, `palavra()`; `saltos.mjs`, `SALTO NO CORTE`*, teste 0,8* (Rp, Rn) |
| objeto flutuando ou afundando (≥ 10) | O1 | MOTOR + PORTÃO | `poe()`/`apoia()`; `OBJETO FLUTUANDO`, `OBJETO AFUNDANDO` |
| item duplicado, surgindo ou sumindo da mão (≥ 9) | P5, P6, N1 | MOTOR + PORTÃO | `maos()`; `ITEM DUPLICADO`*, `ITEM SURGIU/SUMIU`*, `ITEM SUMIU NO CORTE`* (Rp, Rn) |
| mão longe do alvo, frente errada (≥ 10) | P3, P4 | MOTOR + PORTÃO | `encosta()`; `MÃO LONGE DO ALVO`*, `FRENTE FORA DO ALVO`* (Rp) |
| clipe genérico no lugar da ação | P2 | MOTOR + PORTÃO | `faz(acao)`; `CLIPE FORA DA AÇÃO`* (Rp) |
| de costas na ação ou no gesto (≥ 15) | P13 | MOTOR + PORTÃO | `faz()`; `ROSTO DE COSTAS NO GESTO`*, `DE COSTAS NA AÇÃO`* (Rp) |
| personagem escuro (≥ 8) | L9, L10, L11 | MOTOR + PORTÃO | `hora()`; `PERSONAGEM ESCURO DEMAIS`, `MAIS ESCURO QUE O FUNDO`, `LUZ: assunto sem fonte`* |
| sombra fixa, lampião de dia, hora que volta | L2, L3, L4, L8 | MOTOR + PORTÃO | `hora()` + `setCam` com o sol; `SOMBRA FORA DA HORA`*, `HORA VOLTOU`*, `SOMBRA FRACA`*, `LAMPIÃO DE DIA`* (Rc) |
| sprite sem luz | L1 | MOTOR + PORTÃO | `luzAutomatica()`; `LUZ: sem luz` |
| som sem causa ou fora do golpe (≥ 12) | S1, S2 | MOTOR + PORTÃO | `som()`; `SOM SEM CAUSA DECLARADA`, `SOM FORA DO EVENTO` |
| modal fora da palavra, número não falado | T3, T4 | MOTOR + PORTÃO | `palavra()` + `Q.bloco({fala})`; `MODAL COM NÚMERO NÃO FALADO`, `PALAVRA DA MODAL NÃO ESTÁ NA FALA`, `MODAL ANTES DA PALAVRA`* |
| termo fora do jogo | T5 | PORTÃO | `conferir_roteiro` termo (AVISO → ERRO*) |
| item citado sem imagem | D6 | PORTÃO | `ITEM CITADO SEM IMAGEM`* (Rf) |
| pausa no meio da fala (10) | S6 | MOTOR + PORTÃO | `voz_pausas.py`; `conferir_voz.py` |
| voz antes do fim da abertura | S7 | PORTÃO | `VOZ ANTES DO FIM DA ABERTURA` |
| chão liso, vazio preto, repetição (≥ 9) | A2, A3, A4, C6 | MOTOR + PORTÃO | `espalha()`; `CHÃO LISO`, `VAZIO PRETO`, `SPRITE REPETIDO`* (Rc) |
| bicho ou planta atravessando cerca ou bicho | A6, A7 | MOTOR + PORTÃO | `poe()`, `semAtravessar`; `BICHO NA CERCA`*, `PLANTA NO BICHO`* |
| objeto no caminho | A14 | MOTOR + PORTÃO | `espalha()` com zonas reservadas; `OBJETO NO CAMINHO`* |
| quem tapa quem (sprite × malha × personagem) | K1, K2, K3 | MOTOR + PORTÃO | ordem iso no kit; `ORDEM DE DESENHO`* |
| parede tapando a câmera | C7 | MOTOR + PORTÃO | corte de parede no kit; `PERSONAGEM ESCONDIDO` |
| deslize, andar parado | P10, O8 | MOTOR + PORTÃO | `seq()`; `DESLIZE`* |
| bicho virado errado | O6 | MOTOR + PORTÃO | `poe()`; `BICHO VIRADO`* (Rp) |
| decupagem vaga ou incompleta | D1 | PORTÃO | `DECUPAGEM INCOMPLETA` (ERRO) |
| ajuste que estraga outra tomada | N6 | PORTÃO | `regressao.py` |
| didática, gancho não pago, fala que não cabe | roteiro §2–6 | REVISOR-r | `revisor-roteiro`, antes da aprovação |

## 5. Quem faz o quê
- **Portões:** máquina, sempre, sem custo de token. Reprovam antes de gastar render.
- **Revisores:** cada um lê só a sua área de `regras-de-cena.md`; não recebe o código da cena, só quadros, decupagem e fala. Rodam em paralelo.
- **Quem monta** (o Claude do episódio): corrige pelo ciclo, registra, e não se aprova sozinho: a prévia só sai com `revisar.py` APROVADA e os revisores sem achado aberto.

## 6. Contradições resolvidas (20/12)
- **Mistura e giro:** R30 vence a antiga 3a: mistura de 7–10 quadros, giro de 12–14 (`regras-de-cena.md` P8).
- **Estrutura do roteiro:** doc 17 vence doc 11 (`canal/roteiro.md` §3).
- **Hora:** "horário fixo" × "a hora anda" → **a hora só avança** (L3).
- **Ação sem animação:** procurar no jogo; faltou, perguntar; nunca ícone no lugar (D5).
- **Pausas:** 1,2 s entre degraus e 0,8 s dentro (doc 17 2b vence 1,1/0,75); silêncio só entre falas, nos cortes do `voz_pausas.py`; na voz real, tempos só do `voz_pausas.py` (S6, S8).
- **Tempo de ler × "nada parado":** modal parada com câmera ou ação viva não é "parado" (T9).
- **Ordem de desenho:** a profundidade real decide quem tapa quem; personagem em contato com o móvel fica por cima (K2, K3; saem `naFrente` e `sobrepor` à mão).
- **Câmera alta × pequeno demais:** vale o número do portão (≥ 6% da altura), salvo `camera.excecao` (C3).
- **Um lugar por assunto × um lugar por vídeo:** um lugar por vídeo (A1).
