---
ep: 57
tema: Armadilhas: qual guarda a isca e como montar
responsavel: bruno
status: aprovado
nicho: Mata e sobrevivência
build: B42.22
fatos: [arm-isca-dia, arm-isca-some, arm-presas, arm-isca-fresca, arm-isca-dura, arm-isca-certa, arm-vivo, arm-receitas]
luz: uma ronda só, da noite ao amanhecer (lampião → azul → dourada), e o fecho na fogueira; lua, lampião e sol nunca brigam
acao: percorrer a linha de armadilhas: agachar, conferir e repor a isca (animacao.s_lootlow / s_forage)
destaque: nível A em T0 (LAÇO: ~7 EM 10, vermelho) e T9 (virada: COELHO ✕ nas três iscas que não estragam, vermelho)
variacoes: animal.rabbit-cottontail, animal.raccoon, animal.rat-white, animal.mouse
tomadas: aprovadas 18/12 (Bruno)
voz: final com a voz provisória Qwen v2 (timbre do Tygas), exceção pedida pelo Bruno em 19/12; o ElevenLabs troca depois, se vier
---

# EP57 — A isca some · ROTEIRO v2

Formato: `canal/processo/17-roteiro-profissional.md` e `canal/modelo-roteiro.md`. v1 (aprovada em 17/12, antes da análise) em `versoes/ep57-isca-some-roteiro-v1.md`. Nada foi montado nem renderizado: a tabela espera o seu ok.

## Falas na escada didática (19/12, Bruno)
Valem no lugar das falas das fichas abaixo (as cenas não mudam; uma fala por cena, na mesma ordem do `ep57.cfg.js`). Regra: `canal/processo/17-roteiro-profissional.md` seção 2b. Versão anterior: `versoes/ep57-isca-some-antes-escada.md`.

| fala | degrau | texto |
|---|---|---|
| 0 | gancho | Sua isca some da armadilha mesmo sem bicho nenhum: no Laço, isso acontece em sete de cada dez dias. |
| 1 | fácil | Primeiro, o básico: a cada hora sem bicho, o jogo sorteia se a isca some. Então, qual armadilha guarda a isca? |
| 2 | fácil | A Caixa e a de Gravetos perdem um pouco menos que o Laço. |
| 3 | fácil | A campeã é a Ratoeira: perde em só um de cada três dias, mas só pega rato e camundongo. |
| 4 | fácil | Pro coelho, a melhor é a Gaiola, mas ainda perde a isca em mais da metade dos dias. |
| 5 | médio | Agora, o segundo problema: a isca só funciona fresca, e ela envelhece lá dentro. Isca velha não pega nada. |
| 6 | médio | Alface e pão duram só três dias. Já Cereal, amendoim e manteiga de amendoim não estragam nunca. |
| 7 | extra | Agora, o detalhe que pega muita gente: coelho e guaxinim recusam essas três. |
| 8 | extra | Pra eles, a isca que mais dura é a batata: vinte e oito dias. |
| 9 | extra | Pega um pouco menos bicho que a cenoura, mas dura muito mais. |
| 10 | extra | E as três que nunca estragam? São a isca do esquilo. |
| 11 | fecho | Resumindo: Gaiola com batata pro coelho, e manteiga de amendoim pro esquilo. |
| 12 | fecho | Que isca você usava? Manda pra quem arma Laço com cenoura. |

**Voz (ElevenLabs), um parágrafo por degrau:**

[tenso] Sua isca some da armadilha mesmo sem bicho nenhum: no Laço, isso acontece em sete de cada dez dias.

Primeiro, o básico: a cada hora sem bicho, o jogo sorteia se a isca some. Então, qual armadilha guarda a isca?
[sério] A Caixa e a de Gravetos perdem um pouco menos que o Laço.
A campeã é a Ratoeira: perde em só um de cada três dias, mas só pega rato e camundongo.
Pro coelho, a melhor é a Gaiola, mas ainda perde a isca em mais da metade dos dias.

[curioso] Agora, o segundo problema: a isca só funciona fresca, e ela envelhece lá dentro. Isca velha não pega nada.
Alface e pão duram só três dias. Já Cereal, amendoim e manteiga de amendoim não estragam nunca.

[surpreso] Agora, o detalhe que pega muita gente: coelho e guaxinim recusam essas três.
Pra eles, a isca que mais dura é a batata: vinte e oito dias.
Pega um pouco menos bicho que a cenoura, mas dura muito mais.
E as três que nunca estragam? São a isca do esquilo.

[confiante] Resumindo: Gaiola com batata pro coelho, e manteiga de amendoim pro esquilo.
Que isca você usava? Manda pra quem arma Laço com cenoura.

## Mudanças v2 (por quê)
Base: `canal/analise-metricas-2026-12.md` e os números de retenção de 18/12 (57 Shorts do YouTube). Prioridade nº 1: ninguém sai antes do fim.

| # | mudança | número que justifica |
|---|---|---|
| 1 | Fala de ~64 s para **~59 s** (15 → 16 tomadas, mas todas de 2,2 a 5,0 s) | 51–65 s: 75% assistido, 70% não pularam, 5,3 mil views médias; 66–80 s cai para 72% e 4,5 mil |
| 2 | **Cortados** horário (19 h às 5 h), lugar (fazenda × mata fechada, rato no celeiro) e rato com queijo: T7 e T8 da v1 saem, e o celeiro sai do cenário | já ditos no EP36 (05/12) e no EP52 (16/12): 2 vídeos de armadilha em 12 dias; o de 16/12 fez 1,4 mil no YT em 2 dias. Ângulo repetido não segura |
| 3 | **Cortado** "ficar do lado não protege" (T1 da v1) | o EP52 já disse "com você perto ou longe"; regra 3: tomada que só repete sai |
| 4 | **Cortados** revista do Laço e Guarda Florestal (T11 e T12 da v1) | não respondem "qual guarda a isca"; processo e desbloqueio são o padrão do Couro (135 s, 55% assistido) |
| 5 | "Como montar" vira **uma tomada só** (T13: receita da Gaiola), no lugar da receita de Gravetos | regra 8; e a Gaiola é a resposta do vídeo para coelho: a receita fecha o assunto em vez de abrir outro |
| 6 | Gancho com **perda concreta** e laço aberto já em T1 ("Então, o que guarda a isca?"), que só fecha inteiro na regra prática (T14, ~53 s) | "Fechar o pote não conserva" fez 18 mil no IG; regras 1 e 2 de retenção |
| 7 | **Virada movida para depois do meio**: "coelho e guaxinim recusam as três" em T9 (~35 s de 61 s) | regra 6; na v1 a melhor informação (batata) ficava em T9 mas diluída por horário e lugar |
| 8 | Ranking reordenado: Laço → Caixa e Gravetos → **Ratoeira campeã, mas só rato** → Gaiola para coelho, "e ainda perde mais da metade" (gancho para o 2º bloco) | cada tomada entrega um dado novo e deixa uma pergunta (regra 3); vídeos de 50–57 s com um dado por tomada: Armadilhas 05/12 85%, Fogo 98% |
| 9 | Percentual da Caixa (~62%, já dito no EP52) sai da fala; entra a chance por hora de cada uma (1 em 20, 25, 30) | não repetir dado do EP52; o número por hora é o mecanismo que explica o ranking |
| 10 | Novo: comparação batata × cenoura (pega um pouco menos, dura muito mais) e o pagamento da virada no esquilo | dica compartilhável e inédita; fecha a virada com um uso prático em vez de deixar só o "não" |
| 11 | Fecho seco: regra prática em 1 frase + pergunta curta + envio | regra 7; vídeos narrativos e longos (57–60%) perdem no fim |
| 12 | Cenário: só três pontos dentro da `floresta` (clareira, mata fechada, acampamento); sai o celeiro | menos cenário novo para aprovar; a troca de ponto e de hora dá a mudança visual a cada 3–5 s (regra 4) |

**Curva de retenção** (segundos do vídeo, abertura 0–2 s; estimativa antes da voz): **2 s** gancho (perda: a isca some, Laço 7 em 10) · **~8 s** laço aberto ("o que guarda a isca?") · **~17 s** 1ª virada pequena (Ratoeira campeã) · **~21 s** "mas só pega rato" (laço segue aberto) · **~25 s** "e ainda perde mais da metade" (gancho do 2º bloco) · **~35 s** VIRADA (coelho recusa as iscas que não estragam; meio do vídeo = 30,5 s) · **~42 s** batata × cenoura · **~48 s** pagamento no esquilo · **~51 s** receita da Gaiola · **~55 s** laço fecha (Gaiola com batata) · **~59–61 s** pergunta e envio, fim seco.

**Gancho:** "Sua isca some sem bicho nenhum. No Laço, em sete de cada dez dias."
**Virada (capa):** A ISCA QUE NUNCA ESTRAGA, O COELHO RECUSA.
**Regra prática:** Gaiola com batata pro coelho, manteiga de amendoim pro esquilo.

**Ângulo:** EP36 falou de isca certa, fresca, horário e lugar; EP52, de distância, isca sumindo por hora (Caixa ~60%) e bicho vivo. O inédito aqui: o ranking de quem guarda a isca (Laço pior, Ratoeira campeã, Gaiola a melhor para coelho), a isca que nunca estraga e que o coelho recusa, a batata como saída e a receita da Gaiola.

**Lugares:** **Linha de armadilhas** sobre `cenario.floresta`, com 3 pontos: (1) clareira do Laço, com lampião; (2) mata fechada, com Caixa, Gravetos e Gaiola; (3) acampamento do caçador (`cenario.sb_acampamentoMata`), com a bancada, a fogueira e a Ratoeira junto do lixo.
**Elenco:** `PZ.SOBREVIVENTE`, sem mochila.
**Duração estimada:** ~59 s de fala e cena, 16 tomadas (abertura de 2 s à parte; vídeo ~61 s). Os tempos finais saem da voz. **Pausas** curtas para não esfriar: ~0,8 s entre blocos e ~0,4 s dentro.
**Blocos:** sumir (T0–T5) · estragar (T6–T8) · virada e saída (T9–T12) · montar e regra (T13–T15).

## Decupagem (v2; na v3 vale o mapa de cortes em "v3 curta", abaixo)
### T0 · gancho no laço
| campo | decisão | motivo |
|---|---|---|
| fala | Sua isca some sem bicho nenhum. No Laço, em sete de cada dez dias. | perda concreta no 1º segundo |
| lugar | ponto 1: clareira, com o Laço e a cenoura | o assunto no primeiro quadro |
| luz | 22 h; lua baixa e lampião no chão; luz quente só em volta do laço; fundo azul | noite de mata, assunto mais claro que o fundo |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | igual à v1; decisão pendente (ver "Precisa do ok do Jose") |
| mão | vazia: aponta | a cenoura some sozinha |
| animação | `animacao.s_idle` → `animacao.s_emoteshrug` quando a cenoura some | cadê a isca |
| animais | nenhum: o laço vazio é o assunto | "sem bicho nenhum" se vê |
| objetos | `objeto.trapsnare`, `objeto.carrots_ground`, `objeto.lantern_hurricane` | armadilha, isca e a fonte de luz |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | alto entre as copas → desce até a cenoura em 1,5 s | R11, e a cenoura some na palavra "some" |
| transição | corte (da abertura) | lugar novo |
| duração | 5,0 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`* e `som.ambiente_e_clima_pz_owl_01_wav`* | noite na mata |
| modal | A · `cel` vermelho "LAÇO · 1 DIA SEM CAPTURA: ~7 EM 10", entra em "sete" | o número do vídeo |
| fato | arm-isca-dia | ~71% no Laço |

### T1 · sorteio por hora (laço aberto)
| campo | decisão | motivo |
|---|---|---|
| fala | É sorteio por hora: no Laço, uma em vinte. Então, o que guarda a isca? | explica o 7 em 10 e abre a pergunta do vídeo |
| lugar | ponto 1: o mesmo Laço, visto de cima | continuidade do gancho |
| luz | 22 h → 2 h; lua atravessa o céu; lampião fixo | as horas passam (R3) |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | igual à v1 |
| mão | vazia: cruza os braços | esperando |
| animação | `animacao.s_idle` → `animacao.s_emoteshrug` em "o que guarda" | a pergunta é dele também |
| animais | `animal.mouse` passa ao fundo (`animacao.mouse_walk`) | a noite se mexe a cada 3 s |
| objetos | `objeto.trapsnare` | o mesmo laço |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | de cima, sombra da lua girando sobre o laço | a hora passa no quadro |
| transição | mistura: mesmo lugar, a hora corre | continuidade |
| duração | 4,6 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`* | mesma noite |
| modal | B · `barra` relógio de hora em hora, cada hora um dado "1 EM 20", entra em "hora" | o sorteio por hora |
| fato | arm-isca-some | Laço 1/20 por hora |

### T2 · caixa e gravetos
| campo | decisão | motivo |
|---|---|---|
| fala | Caixa e Gravetos, uma em vinte e cinco: perdem um pouco menos. | segundo do ranking |
| lugar | ponto 2: mata fechada, Caixa e Gravetos lado a lado | comparar no mesmo quadro |
| luz | 2 h 30; lua entre as copas; lampião na mão | ronda da madrugada |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | igual à v1 |
| mão | `objeto.lantern_hurricane_handleup` | ilumina onde olha |
| animação | `animacao.s_walk` → `animacao.s_forage` na Caixa | conferir armadilha |
| animais | `animal.raccoon` espia atrás da árvore (`animacao.raccoon_idle`) | suspeito de filme |
| objetos | `objeto.trapbox`, `objeto.trapstick`, `objeto.carrots_ground` na Caixa | as duas citadas |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | baixo, por trás das armadilhas, personagem chegando | ângulo novo |
| transição | passagem: anda até o ponto 2 | ronda |
| duração | 4,2 s | estimada; sai da voz |
| som | `som.personagem_pz_grassfoot_01_wav`* | passos na mata |
| modal | B · `barra` CAIXA e GRAVETOS: 1 EM 25 POR HORA, ao lado do LAÇO 1 EM 20 | número único |
| fato | arm-isca-some | 1/25 por hora |

### T3 · a ratoeira campeã
| campo | decisão | motivo |
|---|---|---|
| fala | A campeã é a Ratoeira: perde em só um de cada três dias. | 1ª resposta, de surpresa |
| lugar | ponto 3: acampamento, Ratoeira junto do saco de lixo | onde rato aparece num acampamento |
| luz | 3 h; fogueira baixa com `efeito.luz_fogueira`; resto escuro | a ratoeira no clarão do fogo |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | igual à v1 |
| mão | `objeto.cheese` | repõe a isca de rato (sem citar o queijo na fala) |
| animação | `animacao.s_lootlow` → `animacao.s_thumbsup` em "campeã" | confere, e a isca ainda está lá |
| animais | nenhum até a próxima tomada | o rato entra em T4 |
| objetos | `objeto.trapmouse`, `objeto.cheese`, `objeto.garbagebag_ground` | armadilha, isca e o motivo do rato |
| chão | terra batida do acampamento | área pisada |
| câmera | rasante no chão, na altura da ratoeira | objeto pequeno legível (R10) |
| transição | corte para o acampamento | lugar novo |
| duração | 3,8 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_campfire_wav`* | fogueira |
| modal | B · `barra` ranking: LAÇO ~7 · CAIXA ~6 · RATOEIRA ~3 (em 10), a Ratoeira acende em "campeã" | comparação com escala |
| fato | arm-isca-dia | Ratoeira ~33% |

### T4 · só rato
| campo | decisão | motivo |
|---|---|---|
| fala | Mas só pega rato e camundongo. | a resposta não serve para coelho: laço segue aberto |
| lugar | ponto 3: a mesma Ratoeira | continuidade |
| luz | 3 h; fogueira | a mesma |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | igual à v1 |
| mão | vazia: recua | deixa o rato vir |
| animação | `animacao.s_emoteno` | não é o que ele queria |
| animais | `animal.rat-white` (`animacao.rat_eat`) e `animal.mouse` (`animacao.mouse_walk`), de lado | os dois citados |
| objetos | `objeto.trapmouse`, `objeto.cheese` | a mesma armadilha |
| chão | terra batida do acampamento | área pisada |
| câmera | fecha nos bichos → abre no rosto dele | bicho legível, depois a reação |
| transição | mistura: mesmo lugar | continuidade |
| duração | 2,2 s | estimada; sai da voz |
| som | `jogo:AnimalVoiceRatIdle` e `jogo:AnimalVoiceMouseIdle` | os bichos se ouvem |
| modal | B · `cel` RATOEIRA: só rato · camundongo, ícone de coelho riscado | presa |
| fato | arm-presas | Ratoeira só camundongo e rato |

### T5 · a gaiola, e ainda perde
| campo | decisão | motivo |
|---|---|---|
| fala | Pro coelho, sobra a Gaiola: uma em trinta, e ainda perde mais da metade. | a melhor para coelho, mas não resolve: puxa o bloco 2 |
| lugar | ponto 2: Gaiola ao pé da árvore, na mata fechada | onde se arma para coelho |
| luz | 3 h 30; lua; lampião na mão | ronda |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | igual à v1 |
| mão | `objeto.lantern_hurricane_handleup` | luz na ronda |
| animação | `animacao.s_forage` na Gaiola → `animacao.s_emoteshrug` em "mais da metade" | confere e a isca sumiu |
| animais | `animal.rabbit-cottontail` de lado, longe (`animacao.rabbit_idle`) | quem deveria cair |
| objetos | `objeto.trapcage` vazia | a isca sumiu |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | média → fecha na gaiola vazia | o resultado |
| transição | corte de volta à mata | lugar de novo |
| duração | 4,6 s | estimada; sai da voz |
| som | `som.personagem_pz_grassfoot_01_wav`* | agacha no capim |
| modal | B · `barra` GAIOLA: 1 EM 30 POR HORA → ~5,5 EM 10 POR DIA | dois números da mesma armadilha |
| fato | arm-isca-some, arm-isca-dia, arm-presas | 1/30; ~56%; Gaiola pega coelho |

### T6 · a isca envelhece
| campo | decisão | motivo |
|---|---|---|
| fala | E a isca ainda envelhece lá dentro: velha, não pega nada. | o segundo jeito de perder |
| lugar | ponto 2: a mesma Gaiola, dias depois | o tempo passa |
| luz | 5 h 30; primeira luz a leste; névoa | amanhecer, corte declarado |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | igual à v1 |
| mão | vazia: tira a isca | vai trocar |
| animação | `animacao.s_lootlow` → `animacao.s_emotesmellbad` | isca passada fede |
| animais | nenhum: o detalhe é a isca | foco |
| objetos | `objeto.trapcage`, `objeto.lettuce_groundrotten` | estado visível |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | close na isca dentro da gaiola → rosto | detalhe e reação |
| transição | corte com motivo: dias depois | salto declarado |
| duração | 3,6 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* | o dia começa |
| modal | B · `barra` FRESCOR caindo 1 por dia → "VELHA = NÃO PEGA" | mecanismo |
| fato | arm-isca-fresca | envelhece 1 por dia; só funciona fresca |

### T7 · alface e pão
| campo | decisão | motivo |
|---|---|---|
| fala | Alface e pão: três dias. | o prazo de duas iscas comuns |
| lugar | ponto 2: Gravetos ao lado | outra armadilha, mesma ronda |
| luz | 5 h 45; luz azul clareando | mesma manhã |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | igual à v1 |
| mão | `objeto.breadrotten` | tira o pão velho |
| animação | `animacao.s_lootlow` | troca a isca |
| animais | nenhum: o detalhe é a isca | foco |
| objetos | `objeto.trapstick`, `objeto.breadrotten`, `objeto.lettuce_groundrotten` no chão | as duas citadas, estragadas |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | macro: alface → pão, um por palavra | mudança visual rápida |
| transição | passagem até a Gravetos | ronda |
| duração | 2,4 s | estimada; sai da voz |
| som | `som.personagem_pz_grassfoot_01_wav`* | agacha |
| modal | B · `cel` ALFACE 3 DIAS · PÃO 3 DIAS | prazo |
| fato | arm-isca-fresca | Alface e Pão 3 |

### T8 · as que nunca estragam
| campo | decisão | motivo |
|---|---|---|
| fala | Cereal, amendoim e manteiga de amendoim nunca estragam. | a saída aparente |
| lugar | ponto 3: bancada do acampamento | o estoque |
| luz | 6 h; sol nascendo, dourado, rasante | calor depois da noite |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | igual à v1 |
| mão | `objeto.cereal` | a primeira citada |
| animação | `animacao.s_packbox` separando as iscas → `animacao.s_thumbsup` | acha que resolveu |
| animais | nenhum: bancada | foco nos itens |
| objetos | `objeto.cereal`, `objeto.peanuts`, `objeto.peanutbutter` | as três na palavra |
| chão | terra batida do acampamento | área pisada |
| câmera | macro nos três, da esquerda para a direita | um por palavra |
| transição | corte para o acampamento | lugar novo |
| duração | 3,4 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* | dia |
| modal | B · `cel` "NUNCA ESTRAGAM" com os três ícones | lista curta |
| fato | arm-isca-fresca | não estragam |

### T9 · VIRADA: o coelho recusa
| campo | decisão | motivo |
|---|---|---|
| fala | Só que coelho e guaxinim recusam as três. | a virada, depois do meio |
| lugar | ponto 2: Laço com cereal na mata fechada | a isca "perfeita" posta à prova |
| luz | 6 h 30; sol baixo entre as copas, raios na névoa | mesma manhã, quadro novo |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | igual à v1 |
| mão | vazia: observa de longe | não assustar |
| animação | `animacao.s_idle` → `animacao.s_emoteno` quando o coelho vira as costas | a surpresa dele é a do espectador |
| animais | `animal.rabbit-cottontail` cheira o cereal e vai embora (`animacao.rabbit_walk`); `animal.raccoon` passa reto (`animacao.raccoon_walk`) | os dois citados, de lado (R10) |
| objetos | `objeto.trapsnare` com `objeto.cereal` | a isca recusada |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | através do mato, como quem espia → fecha no coelho saindo | take de suspense |
| transição | corte de volta à mata | lugar novo |
| duração | 3,0 s | estimada; sai da voz |
| som | `jogo:AnimalVoiceRabbitIdle` | o bicho se ouve |
| modal | A · `cel` vermelho COELHO · GUAXINIM ✕ cereal · amendoim · manteiga de amendoim, entra em "recusam" | a virada (capa) |
| fato | arm-isca-dura | não aceitam as três |

### T10 · a batata
| campo | decisão | motivo |
|---|---|---|
| fala | Pra eles, a que mais dura é a batata: vinte e oito dias. | a saída real |
| lugar | ponto 2: o mesmo Laço, troca a isca | mesma armadilha, outra isca |
| luz | 7 h; sol mais alto, dourado | a manhã segue |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | igual à v1 |
| mão | `objeto.potato_ground` | a isca citada |
| animação | `animacao.s_lootlow` tira o cereal e põe a batata | troca a isca no quadro |
| animais | nenhum: o coelho volta em T14 | foco na troca |
| objetos | `objeto.trapsnare`, `objeto.potato_ground`, `objeto.cereal` de lado | as duas iscas |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | de cima, sobre a armadilha | ver a troca |
| transição | passagem: chega e agacha | continuidade |
| duração | 4,2 s | estimada; sai da voz |
| som | `som.personagem_pz_grassfoot_01_wav`* | agacha no capim |
| modal | B · `cel` BATATA: 28 DIAS | número único |
| fato | arm-isca-dura, arm-isca-fresca | batata dura mais; 28 dias |

### T11 · batata × cenoura
| campo | decisão | motivo |
|---|---|---|
| fala | Pega um pouco menos que a cenoura, mas dura muito mais. | o custo e o ganho, em uma frase |
| lugar | ponto 3: bancada, batata e cenoura lado a lado | comparar no mesmo quadro |
| luz | 7 h 30; sol a leste; sombra média | dia de trabalho |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | igual à v1 |
| mão | `objeto.carrots_hand` | a que ele usava |
| animação | `animacao.s_emoteno` para a cenoura → `animacao.s_emoteyes` para a batata | troca de hábito |
| animais | nenhum: bancada | comparação limpa |
| objetos | `objeto.potato_ground`, `objeto.carrots_ground` → `objeto.carrots_groundrotten` | a cenoura apodrece no quadro, a batata não |
| chão | terra batida do acampamento | área pisada |
| câmera | de lado, na altura da bancada, as duas no quadro | comparação legível |
| transição | corte para o acampamento | lugar novo |
| duração | 4,2 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* | dia |
| modal | B · `barra` dupla: CHANCE batata < cenoura (sem escala) · DURA 28 × 6 DIAS | o número fica só nos dias |
| fato | arm-isca-dura, arm-isca-fresca | chance 35 × 45 (sem número na tela); 28 × 6 dias |

### T12 · o esquilo
| campo | decisão | motivo |
|---|---|---|
| fala | E as três que nunca estragam? São a isca do esquilo. | paga a virada: a isca não se perde |
| lugar | ponto 2: Gaiola ao pé da árvore | onde esquilo cai |
| luz | 8 h; sol filtrado pelas folhas | a manhã segue |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | igual à v1 |
| mão | vazia: abre a gaiola | recolhe a presa da noite |
| animação | `animacao.s_lootlow` → `animacao.s_thumbsup` | deu certo |
| animais | `objeto.deadsquirrel` dentro da gaiola | esquilo não sai vivo: sai morto (arm-vivo) |
| objetos | `objeto.trapcage`, `objeto.peanutbutter` ao lado | armadilha e isca |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | de lado, na altura da gaiola | bicho legível (R10) |
| transição | passagem até a gaiola | ronda |
| duração | 3,6 s | estimada; sai da voz |
| som | `som.personagem_pz_grassfoot_01_wav`* | passos |
| modal | C · `cel` ESQUILO: manteiga de amendoim · cereal · amendoins | isca certa |
| fato | arm-isca-certa, arm-vivo | esquilo aceita as três; sai morto |

### T13 · montar a Gaiola
| campo | decisão | motivo |
|---|---|---|
| fala | A Gaiola: cinco arames, alicate e Armadilhas três. | a única receita do vídeo |
| lugar | ponto 3: bancada do acampamento | montar |
| luz | 9 h; sol a leste; clara; sombra média | dia de trabalho |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | igual à v1 |
| mão | `objeto.pliers` | a ferramenta pedida |
| animação | `animacao.s_making` → a Gaiola aparece na bancada | fabricação do jogo |
| animais | nenhum: montagem | foco nas mãos |
| objetos | 5 `objeto.wire`, `objeto.pliers`, `objeto.trapcage` pronta | material e produto |
| chão | terra batida do acampamento | área pisada |
| câmera | de cima, sobre as mãos | ver os materiais |
| transição | corte para a bancada | ação nova |
| duração | 3,2 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* | dia |
| modal | `Q.receita` Armadilha de Gaiola: 5 Arame; Alicate; Armadilhas 3 | receita do jogo |
| fato | arm-receitas | 5 arames, alicate, Armadilhas 3 |

### T14 · regra prática (laço fecha)
| campo | decisão | motivo |
|---|---|---|
| fala | Então: Gaiola com batata pro coelho, manteiga de amendoim pro esquilo. | responde "o que guarda a isca" inteiro |
| lugar | ponto 2: arma a Gaiola nova na mata fechada | fecha a ronda |
| luz | 10 h; sol filtrado; manchas de luz | dia claro |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | igual à v1 |
| mão | `objeto.potato_ground` | a isca que dura |
| animação | `animacao.s_lootlow` iscando → levanta e anda | repor e ir embora |
| animais | `animal.rabbit-cottontail` ao longe, parado (`animacao.rabbit_idle`) | vai dar certo |
| objetos | `objeto.trapcage` com `objeto.potato_ground`, `objeto.peanutbutter` na segunda gaiola | as duas regras no quadro |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | atrás do personagem, ele sai do quadro, câmera sobe | R11 |
| transição | corte para a mata | lugar de novo |
| duração | 4,0 s | estimada; sai da voz |
| som | `som.personagem_pz_grassfoot_01_wav`* e pássaros | vai embora |
| modal | C · `frase` "GAIOLA · BATATA (COELHO) · MANTEIGA DE AMENDOIM (ESQUILO)" | resumo |
| fato | arm-isca-dura, arm-isca-certa, arm-isca-dia | a regra |

### T15 · fecho
| campo | decisão | motivo |
|---|---|---|
| fala | Que isca você usava? Manda pra quem arma Laço com cenoura. | pergunta curta e envio |
| lugar | ponto 3: fogueira do acampamento | fim do dia |
| luz | 19 h; céu roxo; fogueira como luz principal | fim bonito |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | igual à v1 |
| mão | vazia: acena | despedida |
| animação | `animacao.s_emotewavehi` de frente, junto da fogueira | de frente |
| animais | `animal.raccoon` passa ao fundo (`animacao.raccoon_walk`) | fecho com graça |
| objetos | panela `objeto.saucepan_world` no fogo, `objeto.trapcage` ao lado | tema no quadro |
| chão | terra batida do acampamento | área pisada |
| câmera | sobe da fogueira às copas | R11 |
| transição | corte: anoiteceu | salto declarado |
| duração | 3,8 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_campfire_wav`* e grilos | noite |
| modal | sem modal: a pergunta fica sozinha | nada disputa o envio |
| fato | nenhum: pergunta, sem dado do jogo | fecho |

## Decisões do Bruno (18/12, prévia)
- Virada em ~35 s: fica. Na voz provisória (Piper) a fala 9 começa em 44,9 s de 78,0 s (com a abertura de 2 s, ~47 s de ~81 s): já passa do meio, então **sem tomada extra** no 1º bloco.
- "Mais de quatro vezes" virou **"dura muito mais"**, sem número (roteiro e `projeto/ep57.ep.json`).

## v3 curta (18/12, pedido do Bruno: retenção)
Regra: vídeo de 51 a 65 s (75% assistido); acima de 80 s cai para 68%. A prévia v2 deu 81 s. A v3 deu **57,1 s** com a abertura (voz Piper 54,1 s). A virada começa em **30,2 s**, logo depois do meio (28,6 s).
- **Pausas:** 0,4 s dentro do bloco, 0,7 s entre blocos. A exceção é a pausa antes da virada, com 0,45 s, para a tomada de "nunca estragam" não passar de 5 s.
- **Cortes (16 → 13 tomadas; nenhuma passa de ~5 s):**
  - **T1 sorteio:** a fala "É sorteio por hora: no Laço, uma em vinte" saiu. O dado (1 sorteio por hora, Laço 1 em 20) ficou só no modal. A fala virou só a pergunta: "Então, qual armadilha guarda a isca?".
  - **T2:** "uma em vinte e cinco" saiu da fala e fica só no modal.
  - **T4 "só rato":** fundida na T3 ("A campeã é a Ratoeira, mas só pega rato e camundongo"). "Um de cada três dias" fica só no modal.
  - **T5 gaiola:** "uma em trinta" e "sobra" saíram da fala. O 1 em 30 fica no modal.
  - **T7 alface e pão:** fundida na T6 (agora T5). "3 dias" vai em ficha lateral; a tomada só ilustrava.
  - **T13 montar a Gaiola:** fundida na T14 (agora T11). A receita (5 arames, alicate, Armadilhas 3) fica no modal lateral, sem fala.
  - **T15 (agora T12):** fala igual.
  - **Encurtadas:** "Pro coelho, a Gaiola: ainda perde mais da metade", "A isca envelhece lá dentro: velha, não pega", "Cereal, amendoim e manteiga de amendoim não estragam" e "manteiga pro esquilo".
- **Fracos corrigidos:**
  - **T7 virada:** o personagem cortado no topo saiu. Ele ficou mais perto do laço e a câmera o mantém inteiro.
  - **Modais na palavra:** o da Ratoeira entra em "rato" e "camundongo", na mesma tomada. A batata entra em "dura" e conta até 28. O do esquilo entra em "três", não em "São". O da gaiola ganhou mais distância de câmera.

## Autorrevisão 18/12
Pelos portões da seção 6 de `canal/qualidade-de-take.md` (R1–R12, regras novas do EP58 e EP59 incluídas), quadros-chave no navegador (`__seek`), antes da prévia. Números de tomada = v3 curta (T0–T12, uma por fala). Texto, falas e ordem não mudaram.

**Inspeção (portão 7):** 30 avisos → 0 (detalhe abaixo; o build da prévia mediu 1 aviso de ritmo na T6 com a voz realinhada → corrigido e reinspecionado).
- Abertura fixa (0–2 s, 12 avisos: direção de sprite, objetos e personagem da cena da abertura): fora da inspeção do episódio pela regra nova (EP58); mesma correção da `bruno/ep58-rev` em `pipeline/inspect.mjs`, `tiles.js` e `animacoes.js`.
- "NADA NOVO NA TELA" (9): a inspeção não via os blocos `Q.bloco` (ids `mk*`, sem classe); mesma correção da `bruno/ep58-rev`.
- Itens da bancada "80 cm no ar" (6): a bancada 3D do episódio não era superfície para a sonda; agora é (`userData.tile`/`h` = tampo medido) e os itens são medidos contra o tampo.
- Panela "12 cm no ar" sobre a fogueira: estava mesmo no ar e escondida pelo desenho do fogo → no chão, à esquerda do fogo, fora da pegada do desenho da fogueira (T3, T12).
- Machadinha (no toco) e rifle (na emenda do banco de tora) do mapa: apoiados no quadro; a sonda não mede toco (vegetação) nem a emenda de 2 ladrilhos → `semApoio` com o motivo no código.
- "NADA NOVO NA TELA" no fecho (T12): resolvido pela ficha lateral que a fala pedia; a inspeção passa a contar também a ficha e a receita laterais (`Q.ficha`/`Q.receita`, ids `mq*`), que ficavam invisíveis para o ritmo (1 linha em `pipeline/inspect.mjs`).

| tomada | luz (1) | objetos (2) | ação (3) | transição (4) | modal (5) | ângulo/cenário | corrigido |
|---|---|---|---|---|---|---|---|
| T0 gancho | ok: lampião no chão, assunto no clarão | **corrigido** | ok (olha o Laço → dá de ombros) | **corrigido**: corte com motivo | ok, nível A | ok: desce das copas e fecha no Laço com a cenoura no centro | a cenoura encolhia e sumia dentro do plano (seção 2: objeto não some no take) e era minúscula. Agora fica fixa, com seta, num plano fechado; em "sete" corta para o plano médio uma hora depois (22 h → 23 h) com o Laço já vazio, e ele dá de ombros. Tirada a poeira inventada |
| T1 pergunta | ok | ok | ok (dá de ombros na pergunta) | ok (mesmo lugar, hora corre) | ok | ok | nada |
| T2 Caixa e Gravetos | ok | ok | ok (anda e confere a Caixa) | ok (passagem) | ok | **corrigido** | guaxinim no alto, escuro e junto do título → atrás dos Gravetos, no clarão do lampião, de lado; luz do lampião sai do lampião (um passo à frente), não do corpo |
| T3 Ratoeira | ok (fogueira) | **corrigido** (panela) | ok | ok | ok | ok: rato e camundongo acima das modais | panela no chão ao lado do fogo; o queijo da mão aparece na Ratoeira no quadro em que sai da mão (antes já estava lá: dois queijos) |
| T4 Gaiola | **corrigido** | **corrigido** | ok | ok | ok | **corrigido** | lampião estourava o corpo dele (luz a 1 m, colada no tronco) → luz no lampião, à frente, mais fraca; a Caixa e os Gravetos (fora da decupagem) pareciam flutuar acima dele → só a Gaiola |
| T5 isca velha | ok | ok | ok | ok (corte: dias depois) | ok + ficha | **corrigido** | câmera mais perto da alface dentro da Gaiola (2,4 → antes 3,4) |
| T6 nunca estragam | ok | ok (sonda no tampo) | ok | ok | **corrigido** | **corrigido** | iscas pequenas na bancada → câmera mais perto (2,4); o cereal da mão vai para o tampo (antes: um na mão e outro no tampo); frase "NÃO ENVELHECEM NA ARMADILHA" (fato `arm-isca-fresca`) em "estragam": com os tempos da voz realinhados, a fala ficava 3,7 s sem nada novo depois de "manteiga" (aviso de ritmo da inspeção do build) |
| T7 virada | ok | ok | ok (espia → nega) | **corrigido** | ok, nível A | **corrigido** | coelho pequeno, de costas e colado nas modais; ele tapava o Laço → coelho de lado olhando o Laço, sai virando aos poucos (sem giro num quadro); ele espia do lado da câmera, à esquerda; Laço com cereal no centro |
| T8 batata | ok | ok | ok | ok | ok | **corrigido** | em pé ele encostava no título → fim da câmera mais alto (6,0); a batata da mão aparece no Laço no mesmo quadro (antes: na mão e no Laço juntas) |
| T9 batata × cenoura | ok | ok (sonda no tampo) | ok | ok | ok + ficha | **corrigido** | cabeça atrás do título → câmera centrada nele, sem empurrão das modais; iscas mais perto (3,6); sem cenoura na mão (a do tampo é a que apodrece; eram duas) |
| T10 esquilo | ok | ok | ok | ok (anda até a Gaiola) | ok | ok | nada |
| T11 regra | ok | ok | ok | ok | ok + receita | ok: câmera sobe no fim (R11) | passo do som 3,2 → 3,6 s, quando ele começa a andar; a batata da mão aparece na Gaiola quando sai da mão |
| T12 fecho | ok (fogueira) | **corrigido** (panela) | ok (aceno de frente) | ok (corte: anoiteceu) | **corrigido**: ficha lateral "MANDA PRA QUEM ARMA · LAÇO + CENOURA" (a fala cita Laço e cenoura; seção 4 obriga modal), a pergunta segue sozinha no centro | **corrigido** | guaxinim andava por cima da cabeça dele, junto do título → parado à esquerda do fogo (regra nova: bicho de fundo parado) |

**Identidade (6):** cabeçalho completo (`luz`, `acao`, `destaque`, `variacoes`); variações em cena: coelho, guaxinim, rato branco, camundongo; armadilhas Laço, Caixa, Gravetos, Gaiola e Ratoeira.
**Sons:** grilos (T0–T4) e pássaros (T5–T11) são ambiente do mesmo lugar e da mesma hora, não ação; fogueira só no acampamento (T3, T12); passos na mata só quando ele anda ou agacha (T2, T4, T8, T10, T11). Voz de bicho sem arquivo ficou fora.
**Regras novas conferidas:** câmera atrás contra o sol baixo (não há: ninguém anda para o sol com a câmera atrás); porteira/porta (não há); bicho de fundo parado ou com destino (T1, T3, T7 andam com destino; T2, T4, T11, T12 parados); cabeçalho junto do 1º elemento (≤4 quadros, helper `b`); objeto sobre móvel 3D no tampo medido (bancada medida); livros (não há); bicho pequeno fora da faixa das modais e dos botões (rato T3, coelho T7 conferidos na tela). EP60: item que sai da mão fica pousado à vista (T3, T6, T8, T11 corrigidos; T9 sem item na mão); recipiente de perfil (as iscas entram de lado na armadilha, câmera 3/4); móvel com objeto em cima declara o topo (bancada 3D com `userData.h`).

**O que ficou fraco**
- T2: o guaxinim ainda é pequeno e escuro (noite, só o lampião).
- T5: a alface velha dentro da Gaiola aparece entre as grades, mas pequena.
- T6/T9: as iscas na bancada são do tamanho do jogo (10–24 cm): legíveis com a seta, não grandes.
- Manhã (T5–T11): luz dourada e baixa, cenário mais marrom que verde.

## Voz (ElevenLabs) · v3 curta

[tenso] Sua isca some sem bicho nenhum: no Laço, sete de cada dez dias. Então, qual armadilha guarda a isca?

[sério] Caixa e Gravetos perdem um pouco menos. A campeã é a Ratoeira, mas só pega rato e camundongo. Pro coelho, a Gaiola: ainda perde mais da metade.

[curioso] A isca envelhece lá dentro: velha, não pega. Cereal, amendoim e manteiga de amendoim não estragam.

[surpreso] Só que coelho e guaxinim recusam as três. Pra eles, a que mais dura é a batata: vinte e oito dias. Pega um pouco menos que a cenoura, mas dura muito mais. E as três que nunca estragam? São a isca do esquilo.

[confiante] Então: Gaiola com batata pro coelho, manteiga pro esquilo. Que isca você usava? Manda pra quem arma Laço com cenoura.

## Cuidados
- Os números do ranking são "por dia sem pegar nada" (T0, T3, T5) ou "por hora" (T1, T2, T5); nunca "por noite".
- "Dura muito mais" (sem número, decisão do Bruno 18/12): base 28 × 6 dias (Batata × Cenouras, `arm-isca-fresca`). A chance 35 × 45 (`arm-isca-dura`) não vira número na tela: barra sem escala.
- "Sobra a Gaiola" vale entre Caixa, Gaiola e Laço (as que pegam coelho com chance de sumir validada). A Caixa de madeira não entra na comparação (ver "Precisa validar").
- Não repetir do EP36/EP52: horário, lugar, distância, bicho vivo, ~62% da Caixa, cenoura como "isca do coelho".
- Esquilo e pássaro não saem vivos da armadilha: usar os itens mortos.
- Na tela são duas Armadilhas de Caixa com o mesmo nome; mostrar uma (`objeto.trapbox`).

## Precisa validar (não usado na fala)
- Chance por hora de sumir a isca na **Caixa de madeira** (o 2º modelo de Caixa, `arm-tipos`): `arm-isca-some` não lista. Sem ela, a fala não diz "a Gaiola é a melhor de todas para coelho", só "sobra a Gaiola" entre as citadas.
- **Receita e como aprender a Ratoeira**: não estão em `arm-receitas` nem `arm-aprender`. Por isso a única receita do vídeo é a da Gaiola.

## Precisa do ok do Jose
- **Cenário** "linha de armadilhas": o acampamento (`cenario.sb_acampamentoMata`) fica dentro da `floresta`, que é o único cenário do nicho; o celeiro da v1 saiu. Conferir se o motor de episódio carrega essa cena ou se o acampamento é montado na `floresta`.
- **Roupa de ronda** (R4) contra o `CLAUDE.md` 4.3 (jaqueta verde fixa): escolher uma (pendente desde a v1).
- Armadilhas e lampião de mão agora aprovados no catálogo (18/12): o `*` saiu.
- Sons `*`: nenhum `som.*` está aprovado no catálogo hoje: `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`, `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`, `som.ambiente_e_clima_campfire_wav`, `som.ambiente_e_clima_pz_owl_01_wav`, `som.personagem_pz_grassfoot_01_wav`.

## Revisão 19/12 (Bruno: "todas as revisões no EP57")
- Câmera mais alta nas falas 5, 6, 9 e 10 (de 2,4–3,4 para 3,6–4,6): ele inteiro no quadro, sem o chão e o tampo da bancada pixelados de perto.
- Fala 6 começa por "Alface e pão": a alface e o pão podres entram no tampo da bancada (seta em cada um) e a ficha "ALFACE E PÃO · 3 DIAS" sai da fala 5 (que não os cita) e vai para a 6.
- Luz: conferida, uma luz só (luzDoDia + umaLuz) em cenário, personagem, bichos e itens.
- Luz/sombra (2ª rodada, Bruno: "iluminação/sombra fraca"): o céu mandava mais que o sol (quadro chapado, sombra sumida) e o motor (`setCam`) punha o sol sempre no mesmo lugar, desfazendo a hora. Agora: céu ×0,5 e sol ×1,6 no `luzDoDia`, e `LUZ.sol()` depois da câmera → o sol e a sombra andam com a hora (R2), com sombra marcada do personagem, das árvores e das armadilhas.
- Falas 8 e 10: câmera mais alta no fim (a cabeça encostava no título).

### Revisão 19/12, 2ª rodada (Bruno: armadilhas, posição dos objetos, luz artificial)
- Armadilhas com o desenho do jogo armada (`TrapDefinition.lua`): Laço (vara envergada com laço), Caixa escorada, Gravetos, Gaiola; a Gaiola que pegou o esquilo (T10) chega fechada, ele abre e o esquilo fica ao lado. Ratoeira segue a malha (o desenho do jogo não está extraído).
- Isca na boca da armadilha, do lado da câmera; personagem ao lado e à frente (T0, T4, T5, T8, T10, T11); seta na altura real; Gaiola do acampamento (T3, T12) de volta (estava num comentário).
- Luz: lampião e fogueira com queda 1, alcance 11–14 m, força 3,2/3,4 e fonte mais alta; céu da noite .55 → .7. Câmera do T5 mais alta (4,6–5,2).

## Final (19/12, Bruno)
- Prévia aprovada pelo Bruno ("Gere a versão final"); voz do final = Qwen v2 (escolha do Bruno: exceção à regra da voz provisória).
- Itens do catálogo ainda a revisar no final: cenario.floresta, movel.carpentry_01_24 e 5 sons de ambiente/passo — ok do Jose pendente (release em rascunho).
