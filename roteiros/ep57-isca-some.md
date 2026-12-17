---
ep: 57
tema: Armadilhas: qual guarda a isca e como montar
responsavel: bruno
status: rascunho
nicho: Mata e sobrevivência
build: B42.22
fatos: [arm-isca-dia, arm-isca-some, arm-isca-fresca, arm-isca-certa, arm-horario, arm-vivo, arm-lugar, arm-presas, arm-isca-dura, arm-receitas, arm-aprender, arm-comeca]
luz: uma ronda só, da noite ao amanhecer (lampião → azul → dourada); lua, lampião e sol nunca brigam
acao: percorrer a linha de armadilhas: agachar, conferir e repor a isca (animacao.s_lootlow / s_forage)
destaque: nível A em T0 (7 em 10) e T3 (ranking das cinco armadilhas)
variacoes: animal.rabbit-cottontail, animal.raccoon, animal.rat-white, animal.mouse
tomadas: aprovadas 17/12 (Bruno)
---

# EP57 — A isca some · ROTEIRO v1

Formato: `canal/processo/17-roteiro-profissional.md` e `canal/modelo-roteiro.md`. Nada foi montado nem renderizado: a tabela espera o seu ok.

**Gancho:** "No Laço, um dia sem pegar nada e a isca some em sete de cada dez vezes."
**Virada (capa):** A ISCA SOME.
**Regra prática:** a isca certa que dura mais, no lugar certo, e reposta todo dia.

**Ângulo:** EP36 falou de isca certa, horário e lugar; EP52, de distância, bicho vivo e do risco na Caixa. Aqui o inédito é a comparação entre as armadilhas, a isca que nunca estraga e como conseguir cada uma.

**Lugares:** **Linha de armadilhas** (cenário do roteiro, sobre `cenario.floresta`), com 4 pontos: (1) clareira do Laço, com lampião; (2) mata fechada, com Caixa e Gaiola; (3) acampamento do caçador à beira do riacho (`cenario.sb_acampamentoMata`), com a bancada; (4) celeiro velho na borda da mata, com as ratoeiras.
**Elenco:** `PZ.SOBREVIVENTE`, sem mochila.
**Duração estimada:** 64 s de fala e cena, 15 tomadas (abertura de 2 s à parte). Os tempos finais saem da voz.

## Decupagem
### T0 · gancho no laço
| campo | decisão | motivo |
|---|---|---|
| fala | No Laço, um dia sem pegar nada e a isca some em sete de cada dez vezes. | gancho do vídeo |
| lugar | ponto 1: clareira, com o Laço e a cenoura | o assunto no primeiro quadro |
| luz | 22 h; lua baixa e lampião no chão; luz quente só em volta do laço; fundo azul | noite de mata, assunto mais claro que o fundo |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | roupa de quem percorre armadilhas (R4) |
| mão | vazia: aponta | a cenoura some sozinha |
| animação | `animacao.s_idle` → `animacao.s_emoteshrug` quando a cenoura some | cadê a isca |
| animais | `animal.rabbit-cottontail` de lado, longe (`animacao.rabbit_idle`) | quem deveria cair |
| objetos | `objeto.trapsnare`*, `objeto.carrots_ground`, `objeto.lantern_hurricane` | armadilha, isca e a fonte de luz |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | alto entre as copas → desce até a cenoura | R11 |
| transição | corte (da abertura) | lugar novo |
| duração | 5,0 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`* e `som.ambiente_e_clima_pz_owl_01_wav`* | noite na mata |
| modal | A · `cel` "LAÇO: ~7 EM 10 POR DIA", a cenoura apaga em "some" | o número do vídeo |
| fato | arm-isca-dia | 71% no Laço |

### T1 · ficar do lado
| campo | decisão | motivo |
|---|---|---|
| fala | E ficar do lado não protege: a conta roda de hora em hora. | derruba a primeira ideia |
| lugar | ponto 1: sentado num tronco, ao lado do Laço | do lado mesmo |
| luz | 23 h → 3 h; lua atravessa; lampião fixo | as horas passam (R3) |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | roupa de quem percorre armadilhas (R4) |
| mão | vazia: nos joelhos | vigiando |
| animação | `animacao.s_sitdown` → `animacao.s_yawn` | cansa e a isca vai embora |
| animais | `animal.rat` passa atrás (`animacao.rat_walk`) | a noite se mexe |
| objetos | `objeto.trapsnare`* vazio ao fim | o resultado |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | lateral, personagem e laço no mesmo plano | a distância curta se vê |
| transição | mistura: senta no mesmo lugar | continuidade |
| duração | 4,2 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`* | mesma noite |
| modal | C · `barra` relógio de 1 h em 1 h | o sorteio por hora |
| fato | arm-isca-some | por hora, mesmo perto |

### T2 · caixa e gravetos
| campo | decisão | motivo |
|---|---|---|
| fala | Caixa e gravetos perdem um pouco menos: seis em cada dez. | segundo da lista |
| lugar | ponto 2: mata fechada, Caixa e Gravetos lado a lado | comparar no mesmo quadro |
| luz | 3 h 30; lua entre as copas; lampião na mão | ronda da madrugada |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | roupa de quem percorre armadilhas (R4) |
| mão | `objeto.lantern_hurricane_handleup`* | ilumina onde olha |
| animação | `animacao.s_walk` → `animacao.s_forage` em cada uma | conferir armadilha |
| animais | `animal.raccoon` espia atrás da árvore (`animacao.raccoon_idle`) | suspeito de filme |
| objetos | `objeto.trapbox`*, `objeto.trapstick`*, isca em cada uma | as duas citadas |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | baixo, por trás das armadilhas, personagem chegando | ângulo novo |
| transição | passagem: levanta e anda até o ponto 2 | ronda |
| duração | 4,0 s | estimada; sai da voz |
| som | `som.personagem_pz_grassfoot_01_wav`* | passos na mata |
| modal | B · `barra` CAIXA e GRAVETOS: ~6 em 10 | número único |
| fato | arm-isca-dia | ~62% |

### T3 · o ranking
| campo | decisão | motivo |
|---|---|---|
| fala | A gaiola segura melhor, e a ratoeira é a campeã: só uma em cada três. | fecha a comparação |
| lugar | ponto 3: acampamento, as cinco armadilhas em cima da bancada | lado a lado, à luz do fogo |
| luz | 5 h; céu clareando azul; fogueira com `efeito.luz_fogueira` | o amanhecer começa |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | roupa de quem percorre armadilhas (R4) |
| mão | `objeto.trapmouse`* | a campeã na mão |
| animação | `animacao.s_emoteclap` | comemora a campeã |
| animais | nenhum: bancada | comparação limpa |
| objetos | `objeto.trapsnare`*, `objeto.trapbox`*, `objeto.trapstick`*, `objeto.trapcage`*, `objeto.trapmouse`* em fila | as cinco no quadro |
| chão | terra batida do acampamento | área pisada |
| câmera | de cima, percorrendo a fila do pior ao melhor | o olho segue o ranking |
| transição | corte para o acampamento | lugar novo |
| duração | 5,2 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_campfire_wav`* | fogueira |
| modal | A · `barra` ranking: Laço ~7 · Caixa e Gravetos ~6 · Gaiola ~5,5 · Ratoeira ~3 (em 10) | comparação com escala |
| fato | arm-isca-dia | Gaiola ~56%, Ratoeira ~33% |

### T4 · isca velha
| campo | decisão | motivo |
|---|---|---|
| fala | E isca velha não pega nada: alface e pão duram três dias. | o outro jeito de perder |
| lugar | ponto 2: Gaiola com alface | detalhe |
| luz | 6 h; primeira luz a leste; névoa | amanhecer bonito |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | roupa de quem percorre armadilhas (R4) |
| mão | `objeto.bread` | uma das iscas citadas |
| animação | `animacao.s_lootlow` trocando → `animacao.s_emotesmellbad` | isca passada fede |
| animais | `animal.rabbit-swamp` cheira e vai embora (`animacao.rabbit_walk`) | isca velha não serve |
| objetos | `objeto.trapcage`*, alface murcha, `objeto.breadrotten` | estado visível |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | close na isca dentro da gaiola → rosto | detalhe e reação |
| transição | passagem até a gaiola | ronda |
| duração | 4,6 s | estimada; sai da voz |
| som | `som.personagem_pz_grassfoot_01_wav`* | agacha no capim |
| modal | B · `cel` ALFACE 3 DIAS · PÃO 3 DIAS | prazo |
| fato | arm-isca-fresca | só funciona fresca |

### T5 · a que não estraga
| campo | decisão | motivo |
|---|---|---|
| fala | Cereal, amendoim e manteiga de amendoim nunca estragam. | a saída |
| lugar | ponto 3: mochila de iscas aberta na bancada | o estoque |
| luz | 6 h 30; sol nascendo, dourado, rasante | calor depois da noite |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | roupa de quem percorre armadilhas (R4) |
| mão | `objeto.cereal` | a primeira citada |
| animação | `animacao.s_packbox` separando as iscas | preparar a ronda |
| animais | nenhum: bancada | foco nos itens |
| objetos | `objeto.cereal`, `objeto.peanuts`, `jogo:PeanutButter` | as três na palavra |
| chão | terra batida do acampamento | área pisada |
| câmera | macro nos três potes, da esquerda para a direita | um por palavra |
| transição | mistura: coloca os três na mesa | continuidade |
| duração | 3,8 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* | o dia começa |
| modal | B · `cel` "NUNCA ESTRAGAM" com os três ícones | lista curta |
| fato | arm-isca-fresca | não estragam |

### T6 · esquilo
| campo | decisão | motivo |
|---|---|---|
| fala | E são justo as iscas que o esquilo quer. | liga a isca ao bicho |
| lugar | ponto 2: Gaiola ao pé da árvore | onde esquilo cai |
| luz | 4 h (recordação da noite); lampião | esquilo só cai de noite |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | roupa de quem percorre armadilhas (R4) |
| mão | `jogo:PeanutButter` | isca na mão |
| animação | `animacao.s_lootlow` iscando a gaiola | ação do jogo |
| animais | `objeto.deadsquirrel` dentro da gaiola no fim | não existe esquilo vivo no jogo: sai morto |
| objetos | `objeto.trapcage`*, `objeto.peanuts` | armadilha e isca |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | de lado, na altura da gaiola | bicho legível (R10) |
| transição | corte com motivo: "naquela noite" | volta no tempo declarada |
| duração | 2,8 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`* | noite |
| modal | C · `cel` ESQUILO: manteiga de amendoim · cereal | isca certa |
| fato | arm-isca-certa, arm-horario, arm-vivo | manteiga e cereal 45; 19 h às 5 h; sai morto |

### T7 · ratos no celeiro
| campo | decisão | motivo |
|---|---|---|
| fala | Rato e camundongo, arme na fazenda: a chance lá é muito maior. | o lugar certo |
| lugar | ponto 4: celeiro velho na borda da mata | fazenda |
| luz | 7 h; sol entra pelas frestas em faixas; poeira | interior bonito |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | roupa de quem percorre armadilhas (R4) |
| mão | `objeto.cheese` | isca de rato |
| animação | `animacao.s_lootlow` → `animacao.s_idle` | põe o queijo e recua |
| animais | `animal.rat`, `animal.rat-white` (`animacao.rat_eat`) e `animal.mouse` (`animacao.mouse_walk`) | os bichos citados, de lado |
| objetos | `objeto.trapmouse`* em 3 pontos, `objeto.cheese`, sacos `objeto.sandbag_ground` | ratoeiras espalhadas |
| chão | palha e tábuas do celeiro | interior de fazenda |
| câmera | rasante no chão, na altura do rato | escala do bicho |
| transição | corte para o celeiro | lugar novo |
| duração | 4,4 s | estimada; sai da voz |
| som | `jogo:AnimalVoiceRatIdle` e `jogo:AnimalVoiceMouseIdle` | os bichos se ouvem |
| modal | B · `cel` FAZENDA: rato · camundongo | lugar |
| fato | arm-lugar, arm-presas | fazenda 50 e 60 |

### T8 · coelho e guaxinim
| campo | decisão | motivo |
|---|---|---|
| fala | Coelho e guaxinim rendem mais na mata fechada, e só caem de noite. | o outro lugar |
| lugar | ponto 2: mata fechada | onde a chance é maior |
| luz | 21 h; lua cheia entre as copas; lampião | noite de novo, declarada |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | roupa de quem percorre armadilhas (R4) |
| mão | `objeto.lantern_hurricane_handleup`* | luz na ronda |
| animação | `animacao.s_walk` → `animacao.s_idle` parado observando | não assustar |
| animais | `animal.rabbit` come (`animacao.rabbit_eat`), `animal.raccoon` anda (`animacao.raccoon_walk`) | os dois citados |
| objetos | `objeto.trapbox`* e `objeto.trapsnare`* | armadilhas deles |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | através do mato, como quem espia | take de suspense |
| transição | corte com motivo: anoiteceu | salto declarado |
| duração | 4,0 s | estimada; sai da voz |
| som | `jogo:AnimalVoiceRabbitIdle` e `jogo:AnimalVoiceRaccoonIdle` | bichos |
| modal | C · `cel` MATA FECHADA · 19 h às 5 h | lugar e horário |
| fato | arm-lugar, arm-horario | mata fechada 15; 19 h às 5 h |

### T9 · a batata
| campo | decisão | motivo |
|---|---|---|
| fala | Cereal eles não querem: pra coelho e guaxinim, a batata é a que dura mais. | a exceção que evita erro |
| lugar | ponto 2: mata fechada, Laço com batata | mesma armadilha, outra isca |
| luz | 21 h 30; lua; lampião | mesma noite |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | roupa de quem percorre armadilhas (R4) |
| mão | `objeto.potato_ground` | a isca citada |
| animação | `animacao.s_emoteno` para o cereal → `animacao.s_lootlow` com a batata | troca a isca no quadro |
| animais | `animal.raccoon` cheira o cereal e sai; `animal.rabbit` vem na batata (`animacao.rabbit_walk`) | a preferência é do bicho |
| objetos | `objeto.cereal` recusado, `objeto.potato_ground` no `objeto.trapsnare`* | as duas iscas |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | de cima, sobre a armadilha | ver a troca |
| transição | mistura: agacha na armadilha | continuidade |
| duração | 4,6 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`* | noite |
| modal | B · `cel` BATATA: 28 DIAS | número único |
| fato | arm-isca-dura | batata dura mais entre as iscas deles |

### T10 · gravetos: a receita
| campo | decisão | motivo |
|---|---|---|
| fala | A de gravetos não pede ferramenta: quatro hastes e barbante, e pega pássaro. | a porta de entrada |
| lugar | ponto 3: bancada do acampamento | montar |
| luz | 9 h; sol a leste; clara; sombra média | dia de trabalho |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | roupa de quem percorre armadilhas (R4) |
| mão | `objeto.woodenstick_hand` | material |
| animação | `animacao.s_making` → a armadilha aparece na bancada | fabricação do jogo |
| animais | nenhum: montagem | foco nas mãos |
| objetos | 4 hastes, `objeto.twine`, `objeto.trapstick`*, `objeto.deadbird` ao lado | material, produto e presa |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | de cima, sobre as mãos | ver os materiais |
| transição | corte para o dia | ação nova |
| duração | 5,0 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* | dia |
| modal | `Q.receita` Armadilha de Gravetos: 4 Haste de Madeira + Barbante | receita do jogo |
| fato | arm-receitas, arm-presas | sem ferramenta; só pássaro |

### T11 · a revista do laço
| campo | decisão | motivo |
|---|---|---|
| fala | O Laço você aprende numa revista, ou sozinho no nível seis de Armadilhas. | como destravar |
| lugar | ponto 3: cadeira do acampamento, barraca atrás | ler |
| luz | 10 h; sol filtrado pelas folhas; manchas de luz | bonito e calmo |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | roupa de quem percorre armadilhas (R4) |
| mão | `jogo:Magazine` (Revista: Caça de Animais de Pequeno Porte) | o item citado |
| animação | `animacao.s_read` sentado | ler revista |
| animais | `animal.deer` ao fundo (`animacao.deer_idle`) | mata viva |
| objetos | revista, `objeto.trapsnare`* no colo da bancada | revista e armadilha |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | perto, por cima do ombro, revista legível | ponto de vista |
| transição | passagem: senta com a revista | sem salto |
| duração | 4,6 s | estimada; sai da voz |
| som | `som.jogo_b42_player_reading_book_page_flip_01_ogg`* | página |
| modal | B · `cel` LAÇO: revista ou Armadilhas 6 | requisito |
| fato | arm-aprender | revista ou nível 6 |

### T12 · guarda florestal
| campo | decisão | motivo |
|---|---|---|
| fala | E quem começa como Guarda Florestal já sabe todas. | o atalho na criação |
| lugar | ponto 3: ficha ao lado da barraca | olhar o personagem |
| luz | 10 h 30; mesmo sol | mesma manhã |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | roupa de quem percorre armadilhas (R4) |
| mão | vazia: mãos na cintura | orgulho |
| animação | `animacao.s_emotewavehi` de frente | apresenta a profissão |
| animais | nenhum: retrato | foco |
| objetos | `jogo:Hat_Ranger` e `jogo:Shirt_Ranger` pendurados na barraca; as cinco armadilhas no chão | traje e o que ele sabe fazer |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | médio, frontal, baixando para as armadilhas | liga pessoa e itens |
| transição | mistura: levanta e vira | continuidade |
| duração | 3,4 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* | dia |
| modal | B · `cel` GUARDA FLORESTAL: 5 receitas | profissão |
| fato | arm-comeca | começa sabendo as cinco |

### T13 · regra prática
| campo | decisão | motivo |
|---|---|---|
| fala | Então: a isca certa que dura mais, no lugar certo, e repõe todo dia. | imperativo |
| lugar | ponto 1: volta ao Laço do gancho | fecha o ciclo |
| luz | 18 h; sol baixo a oeste; dourado forte; sombra longa | fim de dia na mata |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | roupa de quem percorre armadilhas (R4) |
| mão | `objeto.potato_ground` | a isca que dura |
| animação | `animacao.s_lootlow` repondo → levanta e anda | repor e ir embora |
| animais | `animal.rabbit-cottontail` chegando devagar ao longe | vai dar certo |
| objetos | `objeto.trapsnare`* iscado | o resultado |
| chão | terra, folhas, capim e raízes | chão de mata (R7) |
| câmera | atrás do personagem, ele sai do quadro | sair de perto é a captura |
| transição | passagem até o ponto 1 | ronda |
| duração | 4,4 s | estimada; sai da voz |
| som | `som.personagem_pz_grassfoot_01_wav`* e pássaros | vai embora |
| modal | C · `frase` "ISCA QUE DURA · LUGAR CERTO · TODO DIA" | resumo |
| fato | arm-isca-dura, arm-lugar, arm-isca-dia | a regra |

### T14 · fecho
| campo | decisão | motivo |
|---|---|---|
| fala | Qual bicho você quer na panela? Manda pra quem só usa cenoura. | pergunta curta e envio |
| lugar | ponto 3: fogueira do acampamento | comer |
| luz | 19 h; céu roxo; fogueira como luz principal | fim bonito |
| roupa | `jogo:Shirt_Lumberjack`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | roupa de quem percorre armadilhas (R4) |
| mão | vazia: acena | despedida |
| animação | `animacao.s_emotewavehi` sentado à fogueira | de frente |
| animais | `animal.raccoon` se aproxima da fogueira (`animacao.raccoon_walk`) | fecho com graça |
| objetos | panela `objeto.saucepan_world` no fogo, armadilhas penduradas | tema no quadro |
| chão | terra batida do acampamento | área pisada |
| câmera | sobe da fogueira às copas | R11 |
| transição | mistura contínua | mesma hora |
| duração | 4,2 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_campfire_wav`* e grilos | noite |
| modal | sem modal: a pergunta fica sozinha | nada disputa o envio |
| fato | nenhum | pergunta, sem dado do jogo |

## Voz (ElevenLabs)

[tenso] No Laço, um dia sem pegar nada e a isca some em sete de cada dez vezes. E ficar do lado não protege: a conta roda de hora em hora.

[sério] Caixa e gravetos perdem um pouco menos: seis em cada dez. A gaiola segura melhor, e a ratoeira é a campeã: só uma em cada três.

[curioso] E isca velha não pega nada: alface e pão duram três dias. Cereal, amendoim e manteiga de amendoim nunca estragam. E são justo as iscas que o esquilo quer.

[confiante] Rato e camundongo, arme na fazenda: a chance lá é muito maior. Coelho e guaxinim rendem mais na mata fechada, e só caem de noite. Cereal eles não querem: pra coelho e guaxinim, a batata é a que dura mais.

[calmo] A de gravetos não pede ferramenta: quatro hastes e barbante, e pega pássaro. O Laço você aprende numa revista, ou sozinho no nível seis de Armadilhas. E quem começa como Guarda Florestal já sabe todas.

[confiante] Então: a isca certa que dura mais, no lugar certo, e repõe todo dia. Qual bicho você quer na panela? Manda pra quem só usa cenoura.

## Cuidados
- Os números do ranking são "por dia sem pegar nada", nunca "por noite" nem "por hora".
- Esquilo e pássaro não existem vivos no catálogo nem saem vivos da armadilha: usar os itens mortos.
- Não repetir distâncias (EP52).
- Na tela são duas Armadilhas de Caixa com o mesmo nome; mostrar uma.

## Precisa do ok do Jose
- **Cenário novo** "linha de armadilhas": o acampamento e o celeiro velho saem do nicho "Mata e sobrevivência" (só `floresta`). Preciso do seu ok.
- **Roupa de ronda** (R4) contra o `CLAUDE.md` 4.3 (jaqueta verde fixa): escolher uma.
- `cenario.sb_acampamentoMata` é da Sandbox: conferir se o motor de episódio carrega essa cena ou se o acampamento é montado na `floresta`.
- Itens `*` ainda "a revisar" no catálogo: `objeto.lantern_hurricane_handleup`, `objeto.trapbox`, `objeto.trapcage`, `objeto.trapmouse`, `objeto.trapsnare`, `objeto.trapstick`.
- Sons `*`: nenhum `som.*` está aprovado no catálogo hoje: `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`, `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`, `som.ambiente_e_clima_campfire_wav`, `som.ambiente_e_clima_pz_owl_01_wav`, `som.jogo_b42_player_reading_book_page_flip_01_ogg`, `som.personagem_pz_grassfoot_01_wav`.
