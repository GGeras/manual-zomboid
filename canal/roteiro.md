# Roteiro e decupagem — vídeos de dicas (EP60 em diante)

Só Shorts 9:16. Vídeo longo 16:9: `canal/longo/roteiro-e-historia.md`.

Junta o que valia em `processo/17-roteiro-profissional.md` §1–2b, `modelo-roteiro.md` e a parte de gancho e duração de `regras-conteudo-redes.md` (texto antigo em `versoes/canal-2026-12-20/`).
Regras de cena (o que a ficha decide): `canal/regras-de-cena.md`. Portões e revisores: `canal/portoes.md`. Fatos: só `info-validada/` (`CLAUDE.md` 1–3).

## 1. O que os dados pedem
- **Compartilhamento move as views** (correlação 0,7; tempo assistido, 0,08): o vídeo é escrito para ser mandado a quem joga junto.
- **92% do alcance é de quem não segue:** quem vê não sabe o jogo. A dica começa no 1º segundo e fecha sozinha.
- **Pilar: sistemas de produção da B42.** Narrativo está cortado (`regras-conteudo-redes.md` §4).
- **View não vira seguidor** (25/12): 6 por mil no Instagram, 3 por mil no YouTube. O vídeo resolve um problema e deixa claro que existe outro, da mesma série, no próximo (§3b).
- **A maioria sai em 1 a 2 s** (TikTok); no YouTube, 26,7% passam. O 1º quadro já é o problema.
- **Quem escreve:** agente `roteirista` (`.claude/agents/roteirista.md`). Quem aprova: `revisor-roteiro`.

## 2. Gancho (REGRA)
- Gancho = **surpresa/contradição** ("a culpa não é dos zumbis") ou **perda concreta** ("sua horta vai morrer").
- 1 frase, fato de `info-validada/`, com o número na tela na mesma hora. Nada de lista.
- **Gancho próprio do vídeo** (Bruno, 25/12; EP ≥ 67; portão `ferramentas/gancho.py`):
  - **Forte nos 3 primeiros segundos** (Klistro, 27/12; EP ≥ 70; D25/C9): 1ª frase até 8 palavras; título inteiro no quadro 0; problema grande e de perto (um limite só de close, sem pixelar: `regras-de-cena.md` V2 e C9); até 1,5 s algo muda na imagem (estado, golpe, bicho entrando) com a câmera fechando ≥ 10%. O bloco da T0 declara `"gancho_visual": {"muda", "palavra"}`, com a palavra na 1ª frase.
  - **Ação e perda** (Klistro, 29/12; EP ≥ 71; D26): o quadro 0 mostra uma ação com alvo (golpe, bicho, pote que estraga) ou a perda já visível, e algo muda até 1 s; personagem parado segurando item não serve. Título em frase completa que diz a perda ("Sua batata vai morrer", não "Sua batata de julho"). A ficha lateral da T0 entra só aos 3 s e, entre 1,5 e 3,5 s, o enquadramento muda.
  - **Sem abertura.** O vídeo começa no gancho: 1ª palavra em até 0,4 s, `OFF: 0.1`, sem logo e sem "Noite na mata".
  - **Só serve para este vídeo:** a 1ª frase traz o item ou a ação do tema. Se couber em outro episódio, está errado. Proibido "você sabia", "nesse vídeo", "fica até o final", "ninguém te conta".
  - **Entendido em 3 s por quem nunca jogou:** 1ª frase até 8 palavras; T0 até 20.
  - **1º quadro mudo:** o problema já acontecendo, perto e grande, com reação do personagem. Quem vê sem som entende o que deu errado. Nada de abrir do alto (C5).
  - **Testado:** 8 candidatos escritos, os 5 melhores com nota em `## Ganchos testados`, de pelo menos 3 tipos.
  - **`gancho_tipo` no cabeçalho:** `perda`, `contradicao`, `erro`, `misterio` ou `comparacao`. Nunca o mesmo do vídeo anterior.
- Proibido no gancho, título e capa: "5 regras", "5 coisas", "aperta X e…".
- **O gancho promete, o fecho paga:** se o gancho diz que o detalhe vem ("que eu conto no fim"), a virada aparece antes do fecho e o fecho abre com "Resumindo:".

## 3. Estrutura única
| bloco | função | regra |
|---|---|---|
| Gancho | surpresa ou perda | §2 |
| **Fácil** | o básico: o que é, onde fica, o erro de quem começa | 2 a 4 falas |
| **Médio** | como funciona e como usar, nos passos na ordem do jogador | 2 a 4 falas; aqui entra a ação-assinatura (`acao:`) e as variações do nicho (`variacoes:`) |
| **Extra** | a virada: o detalhe que quase ninguém sabe, a exceção | 2 a 4 falas; a virada vira o texto da capa e a modal de nível A |
| **Convite** | o motivo para seguir, logo depois da virada (§3b) | 1 fala |
| Solução | o que fazer agora, completo | 1 a 2 falas, **depois** do convite |
| Fecho | "Resumindo:" + regra prática no imperativo; a última fala é uma pergunta curta que liga de volta ao 1º quadro, com a câmera no mesmo enquadramento dele, sem subir nem acenar (G6: o vídeo recomeça sem emenda) | 2 falas |

EP ≤ 66: abertura "Noite na mata" e "manda pra quem…" na fala, como já estão. Não refazer.

## 3b. Convite e série (REGRA, EP ≥ 67)
Objetivo: a pessoa segue porque quer o próximo vídeo, não porque foi pedido.
1. **Uma frase, uma vez:** "Segue o Manual:" + o que vem no próximo da série. Ex.: "Segue o Manual: no próximo, o erro que esvazia o galinheiro." De 6 a 14 palavras.
2. **No pico:** logo depois da virada, entre 50% e 85% do texto. No fim quase ninguém ouve (média de 52 s no YouTube e 14 s no melhor do TikTok).
3. **Nunca trava a solução.** O vídeo entrega tudo; o próximo é outro problema do mesmo sistema.
4. **Só promete o que está na pauta** (`proximo:` no cabeçalho, igual ao tema do próximo da série).
5. **Na tela junto com a fala:** nome da série e título do próximo (nível B, até 3 s). Sem botão falso de seguir.
6. **Um pedido só na voz.** Envio, salvamento e comentário vão na legenda e no comentário fixado de cada rede.
7. **Série de 3** com nome (`serie:`): mesmo tema geral, três problemas, playlist própria no YouTube e no TikTok.

Um tema central por vídeo; os 3 degraus são partes do mesmo sistema. A dica que não cabe vai para "Ideias para outros vídeos".

## 4. Duração e ritmo (um número só)
- **Duração: 60 a 75 s de voz** (Klistro, 31/12). Acima de 1 minuto é exigência das recompensas do TikTok. Melhor curto que vazio.
- **Texto: até 184 palavras** (sem mínimo; portão `gancho.py`). Ritmo real com as pausas: 2,5 palavras por segundo.
- **Uma novidade a cada 5 s** (imagem, dado ou plano; é o mesmo limite do portão) e um re-gancho ("só que…") a cada 12 a 15 s. A tabela `## Curva de retenção` mostra os segundos.
- (20/12) Passou de 75 s, corta uma dica inteira (nunca a explicação de outra) antes da voz; abaixo de 60 s faltou bloco.
- **Pausas:** 1,2 s entre degraus, 0,8 s dentro do degrau (`pausas` do `epNN.ep.json`). Silêncio inserido só entre falas (`regras-de-cena.md` S6, S8).
- **Fala cabe na tomada:** 1,8 a 3,2 palavras por segundo (`conferir_roteiro.py` reprova fora disso).
- `roteiro` do ElevenLabs: um parágrafo por degrau.

## 5. Receita do v1 (o 1º rascunho já sai completo)
1. **Pesquisar o sistema inteiro** no código do jogo (a função que decide o tema: o que liga, desliga ou multiplica). Fato novo validado antes do roteiro.
2. **3 degraus com 2 a 4 falas**, no padrão regra → número → consequência.
3. **Câmera própria em cada fala** (`camera.tipo` diferente da anterior, ou a mesma que chega/abre).
4. **O cenário mostra a condição falada:** 2 a 4 pontos ou estados dentro do lugar aprovado; hora e clima mudam quando a fala muda a condição.
5. **Ação do tema, do jogo:** sem clipe no catálogo, importar do jogo já no v1 (`regras-de-cena.md` D5).
6. **Modal em toda fala com item, número, quantidade ou estado** (`regras-de-cena.md` T2–T6).
7. **4 ou mais objetos do nicho** em volta da ação, no tamanho do jogo.
8. **Inventário do cenário** (§8.2) preenchido antes das fichas.

## 6. Escrita didática
1. **Ponte em cada troca de degrau** ("Agora, como usar", "Agora, o detalhe"). **Sem preâmbulo depois do gancho** (Klistro, 29/12; EP ≥ 73): a 2ª fala paga ou agrava o gancho; nada de "Primeiro, o básico". Dentro do degrau, conector (então, também, já, mas, e se). Cada fala responde à pergunta que a anterior deixou.
2. **Termo do jogo explicado na 1ª vez**, em palavras simples, só com o que está em `info-validada/`.
3. **Frase completa**, com sujeito e verbo. Nada telegráfico nem lista falada.
4. **Número só de `info-validada/`**; sem número na tabela, qualitativo.
5. **Exemplo visual em toda fala** (EP ≥ 61, `regras-de-cena.md` D17–D20, T19, T20): antes de fechar a fala, decidir o que o olho vê em cada palavra-chave.
   - A cena explica (causa → ação → resultado; certo × errado lado a lado; o objeto do termo na mão); a modal completa (número que anda, dois lados, lista).
   - Uma ideia nova por fala. Termo do jogo explicado em até 2 falas, com o objeto ou o ícone à vista. "Resumindo:" em ≤ 18 palavras, sem dado novo, com a palavra ou o número do gancho.
   - O exemplo mostra só o que está em `info-validada/`: sem número, cor ou símbolo que sugira mecânica que o jogo não tem.
6. **Teste:** ler como quem nunca jogou. Se alguém perguntaria "o que é isso?" ou "por que agora?", falta explicação ou ponte.

## 6b. Para quem nunca jogou (Bruno, 22/12; EP ≥ 62)
O vídeo é entendido por quem nunca abriu o jogo. Quem já joga ganha o detalhe; não paga com pressa nem subentendido.

1. **Ordem: começo, meio e fim**, no vídeo e em cada degrau: **situação** (o que você está fazendo) → **o que acontece** e **por quê** → **o que fazer**. Nunca a consequência antes da situação, nem a solução antes do problema (o gancho é a única exceção).
2. **Específico, sempre com os três:** o que é, onde se faz e quanto. Não "ponha bônus em Pesca": "na criação do personagem, escolha a profissão Guia de Pesca ou o traço Pescador". Não "perto da margem": "a até sete quadrados da margem". Se o jogo não dá a resposta validada, pesquisar (`CLAUDE.md` 3) ou cortar a frase.
3. **Sem palavra vaga:** "coisa", "outra coisa", "negócio", "já era", "a conta", "cobra". Dizer o nome.
4. **Frase curta:** até 16 palavras, uma ideia. Duas ideias = duas frases.
5. **Ritmo calmo:** até 3,2 palavras por segundo. Para caber, **corta uma dica**, nunca a explicação.
6. **Sem buraco:** pausa de no máximo 1,2 s (entre degraus) e 0,8 s (dentro). Sobrou tempo = falta explicação, não silêncio.
7. **Emoção segue a lógica** (ElevenLabs): uma marca por parágrafo, na ordem gancho `[curioso]` → explicação `[calmo]` → problema ou virada `[sério]` → solução `[confiante]` → fecho `[animado]`. A frase que a marca acompanha tem de pedir aquela emoção: pergunta para curiosidade, perda para seriedade, imperativo para confiança.
8. **Teste do novato** (antes da voz): só ouvindo, sem a tela, ele responde: o que é? onde faço? o que muda? o que faço agora?

## 7. Aprovação (Portão 0)
1. Roteiro inteiro com todas as fichas (§8).
2. **`revisor-roteiro`** confere didática, gancho pago, fala que cabe e números (`.claude/agents/revisor-roteiro.md`). Achado = ajuste antes de mandar.
3. **Sem ok humano** (Bruno, 21/12): `revisor-roteiro` sem achado + `conferir_roteiro.py` sem ERRO → o Claude escreve no cabeçalho `tomadas: aprovadas DD/MM (revisor)` e segue para cfg e js.
4. `python ferramentas/decupagem.py NN` → `projeto/epNN.tomadas.json` (o contrato que o kit e os portões leem). Do EP61 em diante já lista `ERRO didática` (D17–D20, T19) antes do cfg. Ficha mudada depois passa de novo pelo revisor e gera o json de novo.

## 8. A ficha da tomada
Uma ficha `### T<n> · <degrau> · <nome curto>` por fala, na ordem (`T0` = 1ª fala). Duas partes:
- **Tabela** (o que o Bruno lê): `campo | decisão | motivo`, os 15 campos abaixo, nenhum em branco (`nenhum: motivo`, `vazia: motivo`, `sem ação: motivo`, `sem modal: motivo`). O `validar.py` lê estes nomes: não renomear.
- **Bloco `tomada`** (o que a máquina lê): JSON logo abaixo da tabela, com as chaves da tabela seguinte. O `decupagem.py` junta os blocos no `tomadas.json`. Tabela e bloco dizem a mesma coisa; em divergência, vale o bloco e a tabela é corrigida.

**Campos da tabela**
| campo | o que traz |
|---|---|
| fala | texto da narração |
| lugar | ID do cenário e o ponto; por que combina |
| luz | hora do jogo e estação, sol, sombra e fontes acesas (noite: qual fonte do jogo a ≤ 3 m do assunto) |
| roupa | por cenário (P20): casaco, camisa, calça, bota e chapéu do jogo para o lugar e a hora; mesmo momento = mesma roupa. A atividade continua pelo item na mão |
| mão | item de cada mão no início e o que pega ou larga (malha de mão do jogo) |
| animação | ação do jogo (chave de `acao-clipe.json`) e o que ela representa, ou `sem ação: motivo` |
| animais | ID, posição, direção, se aparece inteiro; qual é o bicho da ação |
| objetos | ID de cada objeto e onde está apoiado |
| chão | o que cobre o chão |
| câmera | tipo, movimento e exceção declarada |
| transição | `mistura`, `passagem`, `deslocamento`, `giro` ou `corte` (com motivo) |
| duração | segundos (estimativa antes da voz) |
| som | id do som do jogo e a causa |
| modal | nível (A/B/C), componente, o que mostra, a palavra em que entra; ou `sem modal: motivo` |
| fato | id em `info-validada/` (ou `nenhum: motivo`) |

**Chaves do bloco `tomada`**
| chave | valor | quem lê |
|---|---|---|
| `fala` | texto (igual à tabela) | `conferir_roteiro.py` |
| `lugar` | `"cenario.<id>:<ponto>"` | kit, revisores |
| `hora` | `[início, fim]` em horas do jogo (ex.: `[17, 17.1]`) | kit `hora()`; portões `HORA VOLTOU`, `SOMBRA FORA DA HORA` |
| `acoes` | lista de `{acao, de?, palavra?, alvo?, pega?, larga?}`; `acao` = chave de `referencias/dados-do-jogo/acao-clipe.json`; `alvo` = `"<nome>"` ou `"<nome>@x,z"`; `pega` = `{item: "Base.X", mao: "R"\|"L"}`; `larga` = `{item, mao, onde}` | kit `faz()`, `encosta()`, `maos()`; portões de clipe, mão e item |
| `sem_acao` | `"motivo"` (no lugar de `acoes`) | `DECUPAGEM INCOMPLETA` |
| `maos_inicio` | `{R: "Base.X" \| null, L: … }` | kit `maos()`; `ITEM SUMIU NO CORTE` |
| `quem` | quem tem de aparecer inteiro: `["S", "<bicho ou objeto>"]` | kit `enquadra()`; portões de quadro |
| `bicho_acao` | nome do bicho da ação, ou `null` | kit `poe()`; `MODAL/TÍTULO COBRINDO BICHO` |
| `costas` | `false` ou `"motivo"` | `DE COSTAS NA AÇÃO` |
| `camera` | `{tipo: "alto" \| "alto-desce" \| "medio" \| "perto" \| "sobe" \| "segue", excecao: null \| "motivo"}` | kit `enquadra()`; exceção dos portões de quadro |
| `modais` | lista de `{palavra, numeros: ["15"], nivel: "A"\|"B"\|"C"}` | kit `palavra()`; `MODAL ANTES DA PALAVRA`, `MODAL COM NÚMERO NÃO FALADO` |
| `objetos` | lista de `{id, onde, dentro?, estado?}`; `dentro` = recipiente ou prateleira (O12); `estado` = desenho do jogo do estado (D10) | kit `poe()`; `ITEM CITADO SEM IMAGEM`, `FORA DA FICHA` |
| `fontes` | lista de `{id, acesa: true\|false, apagada?: "motivo", acende?: s, apaga?: s}` (L7, L16, N7) | kit `luz()`; `FONTE APAGADA`, `LUZ PULOU`, `FONTE MUDOU DE ESTADO` |
| `notas` (opcional, só com dado útil; Klistro 31/12) | nota lateral `{titulo, palavra, itens: [{icone, rotulo, valor, fato}]}`: título + 1 a 2 linhas de dado validado que a voz e a modal não dizem; no convite entra antes de "Segue", sem falar do próximo vídeo (T16) | kit `Q.notas`; `NOTA LATERAL` (`decupagem.py`) |
| `ficha` | ficha lateral `{palavra, item}`, só até o EP66 (depois, `notas`) (T16; zona x 40–300, y 560–960) | kit `Q.receita`; `FICHA FORA DA FALA` |
| `primeiro_plano` | `null` ou `"motivo"` (C11) | `PRIMEIRO PLANO GRANDE` |
| `passagem` | `null` ou `"motivo"` para hora que salta além da janela (L18) | `JANELA DE HORA` |
| `sons` | lista de `{id, causa, k?}` (`causa` = quem ou o quê faz o som) | kit `som()`; `SOM SEM CAUSA DECLARADA`, `SOM FORA DO EVENTO` |
| `derivados` | lista de `{numero, motivo}` para número que é conta | `NÚMERO SEM FATO` |
| `exemplo` (EP ≥ 61) | `{tipo, partes: [{palavra, onde: "cena"\|"animacao"\|"modal", ve, id?}]}` ou `"nenhum: motivo"`; tipos em §8.1; `id` obrigatório na cena (objeto, bicho ou item da tomada, ou `"lugar"`/`"hora"`) | `FALA SEM EXEMPLO`, `EXEMPLO …` (D17, T19), `NÚMERO PARADO` (T20) |
| `termos` (EP ≥ 61) | lista de `{termo, explica: "<trecho da fala>", mostra: "<id da tomada>"\|"modal"}` na tomada que explica | `TERMO SEM EXPLICAÇÃO` (D19) |
| `reacoes` (opcional) | lista de `{tipo, palavra}`: `decepcao`, `nojo`, `alegria` ou `suspiro`, na palavra da fala | kit `reacoesDe()` (corpo e rosto) |
| `entra_de` | `"abertura"`, `"T<n>.fim"` (mistura da última pose) ou `"corte"` | kit `seq()`; `SALTO NO CORTE` |

Episódio até o 60 não tem `exemplo` nem `termos`: os portões deles só rodam do 61 em diante.

### 8.1 Tipo do exemplo e bloco da modal
| tipo | partes | na cena | linha do `Q.bloco` (`ep-core.js`) |
|---|---|---|---|
| `causa` | 2 a 4 | a ação e o resultado dela no mesmo plano | `{ cel: [causa, { s: '→' }, resultado] }` |
| `certo-errado` | 2 | dois pontos do cenário, um de cada jeito | `{ lados: [{ certo: false, n, lab, val, at }, { certo: true, n, lab, val, at }] }` |
| `antes-depois` | 2 | o objeto muda de estado (desenho do jogo) | `{ muda: [{ n, lab, val, at }, { n, lab, val, cor, at }] }` |
| `numero` | 1 a 3 | o que o número mede, à vista | `{ conta: [{ n, lab, de, ate, un, cor, at }] }` |
| `termo` | 1 a 3 | o objeto do termo na mão ou em foco (`setaObjeto`) | `cel` com o ícone do jogo |
| `passo` | 1 a 4 | a ação do passo | `cel` ou `frase` |
| `mostra` | 1 a 3 | o item ou o lugar citado | `cel` ou sem modal |
| `recap` | 2 a 3 | o personagem no lugar certo, com o item certo | `{ lista: [{ n, txt, ok, at }] }` |

`lados`, `muda`, `conta` e `lista`: uma por bloco, sozinha no corpo; `lab` até 13 letras e `val` até 10 (mais que isso quebra a linha; acima da faixa sai aviso `TELA` no console). `at` sempre `na(i, 'palavra')`, a mesma palavra da parte.

**IDs:** entre crases, como no catálogo (`animal.cow`, `animacao.s_hammer`). Fora do catálogo e achado no jogo: `jogo:<nome>`. Falta no jogo: `perguntar: <o que falta>` (a tomada não é montada). Catálogo conferido no dia (`catalogo_aviso.py --aprovados <categoria>`); não há aprovação de item (Klistro, 31/12).

Fichas escritas antes de 22/12 com "jaqueta verde, camiseta clara…" na linha `roupa` valem como "por cenário" (P20): quem monta escolhe o conjunto no `guardaRoupa`.

### 8.2 Inventário do cenário (EP ≥ 69; Klistro, 26/12: "repense tudo que está ali e o que não está")
Cenário vazio, pobre ou com coisa fora de lugar voltou nos EP62, 63, 65, 66 e 68, sempre depois da prévia. Decidir no roteiro, uma linha por zona:
```markdown
## Cenário
- Fundo: <parede ou horizonte e o que há nele>
- Meio: <móveis e estações onde a ação acontece; o que apoia cada item>
- Frente: <o que passa perto da câmera sem tapar o assunto>
- Chão: <piso, tapete, sujeira, folhas, o que está largado>
- Paredes: <janela, porta, quadro, prateleira, ferramenta pendurada>
- Fora: <o que aparece além do cômodo ou do quintal>
- Vivo: <bicho, clima, fogo, cortina>
- Surpresa: <o que a fala não cita>
- Não entra: <o que o mapa traz e sai: atrapalha o caminho ou contradiz a fala>
```
Zona sem nada: `nenhum: motivo`. Portão: `CENÁRIO SEM INVENTÁRIO` (`ferramentas/armadilhas.py`).

**Catálogo por contexto** (Klistro, 02/01; EP ≥ 78): antes do inventário, `python ferramentas/contexto.py <contexto>` (dormir, cozinhar, fogueira, ferimento, saque, combate, construir, horta, pesca) dá a ordem lógica, o lugar, os móveis, objetos, animações e sons do catálogo; o cabeçalho leva `contexto:`. Alvo: 12 objetos ou móveis diferentes no vídeo, 6 do kit, 2 por tomada (o que a fala ensina e o que situa o lugar). Contexto novo ou item que faltou entra em `canal/contextos.json`.
**Coerência:** cada tomada continua a anterior (causa → ação → resultado); mudar de lugar pede `transicao.motivo`; o que a fala cita aparece na cena na mesma tomada. O `conferir_roteiro.py` avisa.

### 8.3 Animação (EP ≥ 73; Klistro, 29/12: "personagem distorcendo ou sem lógica")
Seção `## Animação (plano por tomada)`: uma linha por tomada com o que acontece (causa → efeito) e o que não pode acontecer, mais a lista "Conferir no render". Modelo: `roteiros/ep74-arranhao-corte-mordida.md`.

## 9. Modelo para copiar (`roteiros/epNN-tema.md`)
````markdown
---
ep: NN
tema: <tema>
responsavel: <nome>
status: rascunho
nicho: <nicho de canal/cenarios-nichos.md>
build: B42.xx
fatos: [id, id]
gancho_tipo: <perda | contradicao | erro | misterio | comparacao; diferente do vídeo anterior>
serie: <nome da série>
proximo: <o que o convite promete, na pauta>
luz: <horário, interior/exterior, fonte dominante>
estacao: <verão | outono | inverno | primavera; padrão verão: luz e pôr do sol pela tabela do jogo, regras-de-cena.md V4>
acao: <ação-assinatura, chave de acao-clipe.json>
destaque: <modal de nível A e a cor>
variacoes: <2 a 4 ids do mesmo nicho, ou "nenhuma: motivo">
tomadas: aguardando
---

# EPNN — <título> · ROTEIRO v1

**Gancho:** "<1 frase>"
**Virada (capa):** <texto>
**Regra prática:** <1 frase no imperativo>
**Convite:** "Segue o Manual: <o próximo>."

## Ganchos testados
| # | gancho | tipo | 3 s | só deste | 1º quadro | pergunta | soma |
|---|---|---|---|---|---|---|---|
| 1 | | | | | | | |

## Curva de retenção
| s | T | o que prende |
|---|---|---|

## Textos por rede
<blocos `redes` e `youtube` de canal/modelo-descricoes.md>

## Cenário
<uma linha por zona, §8.2>

## Decupagem
### T0 · gancho · <nome curto>
| campo | decisão | motivo |
|---|---|---|
| fala | | |
| lugar | | |
| luz | | |
| roupa | | |
| mão | | |
| animação | | |
| animais | | |
| objetos | | |
| chão | | |
| câmera | | |
| transição | | |
| duração | | |
| som | | |
| modal | | |
| fato | | |

```tomada
{"fala": "", "lugar": "", "hora": [0, 0], "acoes": [], "maos_inicio": {"R": null, "L": null},
 "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "", "excecao": null},
 "modais": [], "sons": [], "entra_de": "abertura",
 "notas": {"titulo": "", "palavra": "", "itens": [{"icone": "", "rotulo": "", "valor": "", "fato": ""}]},
 "exemplo": {"tipo": "", "partes": [{"palavra": "", "onde": "cena", "id": "", "ve": ""}]}, "termos": []}
```

## Voz (ElevenLabs)
<um parágrafo por degrau>

## Ideias para outros vídeos
-

## Pendências (não param o vídeo; Jose/Bruno veem depois)
-
````

## 10. Exemplo de bloco preenchido (formato; EP60 T0 resumido)
```tomada
{"fala": "Esse peixe valia sessenta…", "lugar": "cenario.lago:pier", "hora": [17, 17.1],
 "acoes": [{"acao": "Fishing:strike", "de": 0.3},
           {"acao": "Fishing:pickup", "alvo": "agua@26.85,29.2",
            "pega": {"item": "Base.FishBassLargemouth", "mao": "R"},
            "larga": {"item": "Base.FishingRod", "mao": "R", "onde": "pier"}}],
 "maos_inicio": {"R": "Base.FishingRod", "L": null}, "quem": ["S", "BASS"], "bicho_acao": null, "costas": false,
 "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"},
 "modais": [{"palavra": "sessenta", "numeros": ["60"], "nivel": "A"}],
 "sons": [{"id": "waterSplash", "causa": "BOIA"}, {"id": "getFish", "causa": "BASS"}], "entra_de": "abertura",
 "exemplo": {"tipo": "antes-depois", "partes": [
   {"palavra": "sessenta", "onde": "modal", "ve": "o peixe com +60 XP"},
   {"palavra": "quinze", "onde": "modal", "ve": "o mesmo peixe com +15"}]}}
```

## 11. Custo-benefício
- Um lugar por vídeo, o travado do nicho (`regras-de-cena.md` A1). Variação por pontos, estados e câmeras.
- Reusar objeto, clipe e modal aprovados; criar só o que o tema pede, já no v1.
- Um lote de ajustes por prévia, com o tempo de cada um. Final uma vez.
