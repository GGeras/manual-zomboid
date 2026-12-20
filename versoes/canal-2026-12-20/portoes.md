# Portões do episódio: erro repetido vira checagem, não frase (Bruno, 20/12)

> "Quero que ACABE TODOS esses erros que são REPETIDOS diversas vezes em diversos vídeos." (Bruno, 20/12)

**Por que mudou.** O inventário de 20/12 (EP56–EP60, `canal/revisoes-registro.md`) mostrou o padrão:
- **A regra em prosa não segurou o erro.** O bicho cortado ou embaixo da modal voltou 12 vezes ou mais. A cabeça no título voltou 9 vezes depois da R19. O chão liso voltou 2 vezes depois da R23. A pausa no meio da fala apareceu em 5 episódios.
- **"Conserta um, estraga outro".** As tomadas dividem hora do sol, rota, tempos da voz e código. Um ajuste mexia em outra tomada e ninguém media.
- **Quem montou a cena era quem revisava.** O olhar fica ancorado no que se quis fazer.

**A regra nova.** Todo erro que dá para medir vira um **portão automático** que reprova o build. O que não dá para medir vira item de checklist de um **revisor separado**, que não montou a cena. Erro achado pelo Bruno que nenhum dos dois pegou ganha portão ou item novo no mesmo dia (tabela abaixo + `revisoes-registro.md`).

## 1. Fluxo (todo episódio, 2D ou 3D)
1. **Decupagem aprovada** (Portão 0, `qualidade-de-take.md` seção 6).
2. **Portões automáticos**: `python ../ferramentas/revisar.py NN` (na pasta `projeto/`) até sair **APROVADA**.
   - O build roda isso sozinho na etapa `revisar`, antes da prévia (`rascunho`) e antes do render final. Com ERRO, o `.bat` para e não renderiza.
   - O relatório fica em `out/Video NN - Nome/revisao.txt`.
3. **Revisores independentes**, em paralelo, sobre a folha de quadros (`python ../ferramentas/regressao.py NN folha`, 3 quadros por tomada):
   - `revisor-camera-luz-cenario`
   - `revisor-personagem-objetos`
   - `revisor-fala-e-tela`

   Os 3 ficam em `.claude/agents/`. Cada um devolve a tabela `T | tempo | achado | regra`, dizendo "ok" em todo item do checklist de cada tomada. Achado = ajuste, feito sem perguntar.
4. **Cada ajuste passa pela regressão:**
   1. `regressao.py NN antes`;
   2. editar só a tomada;
   3. `regressao.py NN depois T<n> ...`, que reprova se outra tomada mudou;
   4. `revisar.py NN` de novo.
5. **Prévia** pelo `.bat`. Com ela vai a lista "o que ficou fraco".
6. **Ajuste do Bruno ou do Jose**: o mesmo ciclo do passo 4, mais uma linha no registro. Se é erro que volta, ganha portão novo (se mede) ou item no checklist do revisor (se não mede).
7. **Voz nova** (provisória ou real) muda todas as tomadas, então a regressão não se aplica. Rodar o `revisar.py`, que inclui a voz, e depois os 3 revisores no vídeo inteiro.

**Exceção** só declarada no `epNN.ep.json`: `"aceitos": [[de, até, "começo da mensagem", "motivo"]]`. O aviso vira ACEITO com o motivo, e o Bruno vê na revisão. Exemplo: a vista do alto da T0, com o personagem fora do quadro de propósito.

## 2. Mapa: erro → portão → regra
ERRO reprova o build. AVISO vai para o revisor conferir no olho.

| grupo | erro que voltava | portão automático (nível) | revisor | regra |
|---|---|---|---|---|
| **voz** | pausa de cena no MEIO da fala (EP56/57/58/59/60) | `conferir_voz.py`: Whisper + silêncio ≥ 0,6 s dentro da mesma fala. ERRO sem pontuação antes; ERRO com pontuação a partir de 0,6 s na voz real ou 0,9 s na provisória | fala-e-tela: ritmo no ouvido | R33 |
| voz | corte da voz provisória no meio da frase (número por extenso) | `tts_qwen.py` corta só no último 0,6 s antes da fala seguinte; `conferir_voz.py` confere | — | R33 |
| **câmera** | personagem cortado na borda | `inspect`: caixa do corpo inteiro (topo da cabeça, mãos, pés) fora do quadro (ERRO) | câmera | R19 |
| câmera | cabeça atrás do título | `inspect`: topo da cabeça a menos de 6 px da caixa do `.t1/.t2` (ERRO) | câmera | R19 |
| câmera | personagem fora do quadro / escondido | `inspect` (ERRO) | câmera | R10/R19/R25 |
| câmera | bicho embaixo da modal ou do título | `inspect`: caixa pelos ossos na pose do quadro, com ≥ 7% da altura. ERRO com > 35% coberto se for o bicho da ação (a até 3 m do personagem); fundo, só com > 60% | câmera | R10 |
| câmera | bicho da ação cortado na borda | `inspect` (AVISO; o revisor decide) | câmera | R10 |
| câmera | personagem pequeno demais | `inspect`: < 6% da altura (AVISO) | câmera | R11/R19 |
| **cenário** | vazio preto além do mapa | `inspect`: > 3% dos raios da câmera sem acertar nada (ERRO) | câmera | R11 |
| cenário | chão liso / maquete | `inspect`: ≥ 12% do quadro é chão sem nada a 1,2 m (ERRO). Calibrado no EP59 38 s: liso 0,20 antes do ajuste, 0 depois | câmera | R23/R7 |
| cenário | repetição em grade, falta a vida do lugar | — | câmera | R23 |
| **luz** | personagem escuro | `inspect`: brilho < 45 (ERRO) | câmera | R13/R19 |
| luz | assunto mais escuro que o fundo | `inspect`: < 75% do brilho médio (AVISO) | câmera | seção 1 |
| luz | escura / clara / chapada / estourada para o ambiente | `inspect` com `EP.luz` (ERRO) | câmera | seção 1, R13, R22 |
| luz | sprite sem luz (só o modelo aceso) | `inspect`: console `LUZ: sem luz` (ERRO) | câmera | R2/R14/R24 |
| luz | sombra fraca, lampião aceso de dia, hora que volta | — | câmera | R3/R13 |
| **personagem** | troca de pose seca / teleporte | `saltos.mjs`: > 5 cm num quadro isolado (ERRO; agora mede o personagem, não o 1º esqueleto) | personagem | R30 |
| personagem | flutuando / afundando / atravessando móvel / nádega fora | `inspect` (ERRO) | personagem | regra 4.6/4.7 |
| personagem | ação longe do alvo (carinho no ar), de costas, gesto sem sentido, deslizar | — | personagem | R6/R10/R26/R28 |
| personagem | item de mão duplicado, surgindo ou do tamanho errado | — | personagem | R5, seção 3a |
| **objeto** | flutuando / afundando | `inspect` (ERRO) | personagem | seção 2 |
| objeto | atravessando cerca | `semAtravessar` empurra; o console `CERCA:` lista (AVISO) | personagem | R8/R23 |
| objeto | atrás do sprite (ordem de desenho), escala fora do jogo, móvel de frente errada | `inspect`: direção do sprite (AVISO) | personagem | R5/R9/R17/R21 |
| **tela** | texto vazando / estourando / sobreposto | `inspect` (ERRO) | fala-e-tela | seção 4 |
| tela | modal cobrindo o personagem | `inspect` (ERRO) | fala-e-tela | seção 4 |
| tela | "nada novo" há mais de 3 s | `inspect` (ERRO) | fala-e-tela | R32 |
| tela | modal na fala errada, item citado sem imagem | — | fala-e-tela | R20 |
| **som** | som sem causa / fora do quadro do golpe | — | fala-e-tela | R18 |
| **lógica** | regra do jogo errada na cena | `validar.py --ep` (fatos) | personagem | R6/R16/R21 |
| **página** | erro de JavaScript | `inspect` (ERRO; antes derrubava a inspeção) | — | — |

## 3. Contradições resolvidas (20/12)
- **R33 × "inserir silêncio até as pausas"** (seção 4, item 11): o silêncio entra **só entre falas**, nos cortes do `voz_pausas.py`. Nunca dentro da fala.
- **R33 × `ancoras.py --tempos`**: na voz real, os tempos saem só do `voz_pausas.py`. O `ancoras.py` continua só para a sincronia palavra × tela (`epNN.voz.js`).
- **"Ajuste altera só a tomada citada" × código comum** (`ep-core`, `cenarios`, luz): mudança no código comum roda a regressão nos episódios abertos. Tomada que mudou sem pedido = reprova.
- **R11 (câmera alta) × "pequeno demais"** (EP60): o número que vale é o do portão, pessoa com 6% da altura do quadro ou mais. Fora da vista do alto declarada (T0/fim), o revisor de câmera julga se dá para ler.

## 4. Quem faz o quê
- **Portões** (`revisar.py`): máquina, sempre, sem custo de token. Reprova antes de gastar render.
- **Revisores** (`.claude/agents/revisor-*.md`): cada um olha só a sua área e não recebe o código da cena, só os quadros, a decupagem e a fala. Recebem a mesma folha e rodam em paralelo.
- **Quem monta** (o Claude do episódio): corrige, roda a regressão e o portão, e registra. Não se aprova sozinho: a prévia só sai com o portão APROVADO e os 3 revisores sem achado aberto.
