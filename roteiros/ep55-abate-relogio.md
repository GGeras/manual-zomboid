---
ep: 55
tema: Abate: o relógio do corpo
responsavel: bruno
status: aprovado
nicho: Abate e esquartejar
build: B42.22
fatos: [aba-faca, aba-tempo, aba-tempo-metade, aba-atropelado, aba-gancho-quem, aba-gancho-fator, aba-gancho-receita]
luz: o relógio do jogo (sol, cor, sombra e lampião juntos); noite com objeto.lantern_hurricane
acao: esquartejar no gancho com a faca de caça (animacao.s_making)
destaque: nível A em T0 (26 H), T4 (26 H = metade e metade, vermelho) e T7 (atropelado)
variacoes: animal.deer, animal.doe, animal.fawn, animal.deerheadless, animal.deerskelnh, animal.deerpodre
tomadas: aguardando ok do Bruno
---

# EP55 — O relógio do corpo · ROTEIRO v2 (rascunho, 17/12/2026: decupagem do que está na prévia 7)

Formato: `canal/processo/17-roteiro-profissional.md` (receita do v1).

**Gancho:** "Deixou o cervo pra amanhã? Com vinte e seis horas, metade sumiu, e a que sobrou vale metade."
**Virada (capa):** 26 HORAS.
**Regra prática:** esquarteje antes de 12 h, no gancho.

**Lugares:** `fazenda` + pátio de abate (gancho e relógio), `floresta` (a caça), `estrada` (atropelado).
**Elenco:** `PZ.SOBREVIVENTE`, sem mochila.

## Revisão
- **Conteúdo passado:** EP38 disse só "depois de 12 h rende menos" e "atropelado: metade"; EP47 foi corte e XP. O inédito é a **curva** (26 h, 39 h), o efeito duplo (pedaços e carne) e a chance de corte.
- **Craft:** receita lateral do Gancho de Açougueiro (Carpintaria 3, martelo, 2 Tábuas, 2 Pregos, 1 Gancho Grande).
- **Custo-benefício no jogo:** a mesma caça, no chão e atrasada, rende uma fração do que rende no gancho e no dia.
- **Custo-benefício do vídeo:** o mais barato em arte nova (malhas, clipes e carros no catálogo; molde de modal do EP47). Custa três lugares; se apertar, a caça vira um take na própria `fazenda`.

## Decupagem
### T0 · gancho no pátio
| campo | decisão | motivo |
|---|---|---|
| fala | Deixou o cervo pra amanhã? Com vinte e seis horas, metade sumiu, e a que sobrou vale metade. | gancho do vídeo |
| lugar | `cenario.fazenda` + `cenario.patioAbate` (sem estrado), no gancho | o corpo que esperou está onde se esquarteja |
| luz | 9 h; sol subindo a leste; cor quente clara; sombra média; sem lampião | manhã seguinte à caça |
| roupa | `jogo:Tshirt_HuntingCamo`, `jogo:Jacket_HuntingCamo`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | traje de caça: conta a atividade sem fala; o mesmo dia de trabalho |
| mão | `objeto.w_knife` (faca de caça) | é a ferramenta do abate |
| animação | `animacao.s_idle` + `animacao.s_emoteshrug` em "pra amanhã" + `animacao.s_emoteno` em "metade sumiu" | dá de ombros pela demora e nega a perda |
| animais | `animal.deer` pendurado (`animacao.deer_onhook`), de lado, inteiro; vacas, ovelhas e galinhas nos cercados | o corpo é o assunto |
| objetos | `jogo:crafted_04_120` (gancho), no chão; bancadas 3D `jogo:furniture_tables_high_01_12` com ferramentas no tampo; `movel.carpentry_02_116` atrás | o posto de abate montado |
| chão | terra batida, folhas, capim alto e seco | área rural, sem piso de madeira |
| câmera | aberto do alto (fazenda inteira) → desce até o gancho e fecha | mostra o lugar antes do assunto |
| transição | corte (da abertura) | lugar novo |
| duração | 7,9 s | fala medida |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg` | manhã no campo |
| modal | A · `cel` "26 HORAS DE MORTO": pedaços ½ × carne ½, em "metade" e "vale" | o número do vídeo já na abertura |
| fato | aba-tempo-metade | pedaços e carne caem juntos |

### T1 · a caça na mata
| campo | decisão | motivo |
|---|---|---|
| fala | Matou? O relógio começou. | volta ao começo do relógio |
| lugar | `cenario.floresta` densa, clareira com a linha do tiro livre | é onde se caça |
| luz | 17 h 30 → 18 h 20; sol baixo a oeste; laranja forte; sombra longa; sem lampião | fim de tarde de caça |
| roupa | `jogo:Tshirt_HuntingCamo`, `jogo:Jacket_HuntingCamo`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | traje de caça: conta a atividade sem fala; o mesmo dia de trabalho |
| mão | `objeto.huntingrifle` (malha de mão `jogo:w_msr788`) | arma da caça, com clarão do jogo |
| animação | `animacao.s_idleaimrifle` → `animacao.s_attackrifle` → `animacao.s_walkrifle` | mira, atira e vai até o corpo |
| animais | `animal.deer` de perfil (`animacao.deer_idle` → `animacao.deer_death`); `animal.doe` e 2 `animal.fawn` fogem para o fundo | a família foge: é uma caça, não um boneco |
| objetos | árvores e moitas da mata; fumaça e `efeito.clarao_hunting_rifle` no tiro | nada na frente do corpo caído |
| chão | capim, folhas e plantas da mata | área rural |
| câmera | aberto → perto do caçador na mira → o bando no tiro → acompanha até o cervo | fecha só para o tiro |
| transição | corte (volta no tempo) | muda lugar e hora |
| duração | 5,8 s | fala medida |
| som | `som.armas_de_fogo_huntershot_wav` no tiro; `som.personagem_pz_grassfoot_01_wav` nos passos | causa e efeito no mesmo quadro |
| modal | C · `cel` "O RELÓGIO DO CORPO": morto há 0 H, em "O relógio" | marca o zero |
| fato | aba-tempo | o tempo conta desde a morte |

### T2 · esquarteja no prazo
| campo | decisão | motivo |
|---|---|---|
| fala | Até doze horas, não perde nada. | regra do prazo |
| lugar | `cenario.fazenda` + `cenario.patioAbate` (sem estrado), no gancho | mesmo posto, agora trabalhando |
| luz | 9 h → 15 h; sol cruza o céu; branca; sombra gira e encurta | o prazo passando à vista |
| roupa | `jogo:Tshirt_HuntingCamo`, `jogo:Jacket_HuntingCamo`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | traje de caça: conta a atividade sem fala; o mesmo dia de trabalho |
| mão | `objeto.w_knife` (faca de caça) | é a ferramenta do abate |
| animação | `animacao.s_making` | esquarteja no gancho |
| animais | `animal.deer` com couro → `animal.deerheadless` sem couro → `animal.deerskelnh` carcaça, de lado, inteiro | as etapas do abate do jogo |
| objetos | `objeto.venison` chega uma a uma na bancada; poeira na troca de etapa | o rendimento aparece |
| chão | terra batida, folhas, capim alto e seco | área rural, sem piso de madeira |
| câmera | fechado no gancho e na bancada, aproximando | ilustra a ação |
| transição | corte | muda o enquadramento |
| duração | 2,8 s | fala medida |
| som | pássaros + `som.jogo_b42_melee_hit_small_hammer_heavy_01_ogg` | o corte tem som |
| modal | B · `barra` "PRAZO": 12 H cheio, em "doze" | tempo em barra |
| fato | aba-tempo-metade | sem perda até 12 h |

### T3 · o dia vira noite
| campo | decisão | motivo |
|---|---|---|
| fala | Passou disso, cada hora tira um pouco. | a perda começa |
| lugar | `cenario.fazenda` + `cenario.patioAbate` (sem estrado), no gancho, visto do pátio inteiro | o corpo esquecido no gancho |
| luz | 15 h → 22 h; sol desce a oeste; branca → laranja → azul; sombra alonga e some; lampião acende a partir das 18 h 40 | sol, cor, sombra e lampião andam juntos |
| roupa | `jogo:Tshirt_HuntingCamo`, `jogo:Jacket_HuntingCamo`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | traje de caça: conta a atividade sem fala; o mesmo dia de trabalho |
| mão | vazia: está esperando, sem trabalhar | nada na mão que não seja usado |
| animação | `animacao.s_idle` | parado junto do corpo: é a demora |
| animais | `animal.deer` pendurado, de lado, inteiro; vacas e galinhas ao redor | o mesmo corpo, horas depois |
| objetos | `objeto.lantern_hurricane` no chão ao lado do gancho | é a luz que o jogo teria ali |
| chão | terra batida, folhas, capim alto e seco | área rural, sem piso de madeira |
| câmera | começa fechado no gancho e abre para o pátio e os cercados | passagem de tempo se vê no aberto |
| transição | corte (passa o tempo) | muda a hora |
| duração | 3,6 s | fala medida |
| som | `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg` | anoiteceu |
| modal | B · `barra` "DEPOIS DE 12 H": caindo, em "cada hora" | a barra muda de cor |
| fato | aba-tempo | perde a cada hora |

### T4 · 26 h na bancada
| campo | decisão | motivo |
|---|---|---|
| fala | Com vinte e seis, são metade dos pedaços, e cada um com metade da carne. | a virada |
| lugar | `cenario.fazenda` + `cenario.patioAbate` (sem estrado), no gancho, na bancada | onde o rendimento aparece |
| luz | 4 h → 11 h nos primeiros 40 quadros, depois fixa; sol nasce a leste; sombra reaparece | amanheceu o dia seguinte |
| roupa | `jogo:Tshirt_HuntingCamo`, `jogo:Jacket_HuntingCamo`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | traje de caça: conta a atividade sem fala; o mesmo dia de trabalho |
| mão | vazia: confere a carne | nada na mão que não seja usado |
| animação | `animacao.s_idle` + `animacao.s_emotethumbsdown` depois de "metade da" | reprova o resultado |
| animais | nenhum: o assunto é a carne | o quadro fica na bancada |
| objetos | 8 `objeto.venison` → 4 menores, no tampo 3D | metade dos pedaços, metade da carne (exemplo de proporção) |
| chão | terra batida, folhas, capim alto e seco | área rural, sem piso de madeira |
| câmera | fechado na bancada e no personagem | ilustra o exemplo |
| transição | corte (passa o tempo) | outro dia |
| duração | 5,2 s | fala medida |
| som | pássaros | manhã |
| modal | A · `cel` "COM 26 HORAS": pedaços ½ + carne de cada ½ | o número que se repete |
| fato | aba-tempo-metade | metade e metade |

### T5 · 39 h na bancada
| campo | decisão | motivo |
|---|---|---|
| fala | Com trinta e nove, um terço. E a chance de corte bom cai junto. | piora |
| lugar | `cenario.fazenda` + `cenario.patioAbate` (sem estrado), no gancho, na bancada | mesmo ponto, para comparar |
| luz | 14 h → 23 h; sol se põe; laranja → noite; lampião acende | o segundo dia acaba |
| roupa | `jogo:Tshirt_HuntingCamo`, `jogo:Jacket_HuntingCamo`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | traje de caça: conta a atividade sem fala; o mesmo dia de trabalho |
| mão | vazia: confere a carne | nada na mão que não seja usado |
| animação | `animacao.s_idle` + `animacao.s_emoteno` depois de "um terço" | nega |
| animais | nenhum: o assunto é a carne | o quadro fica na bancada |
| objetos | `objeto.venison` 4 → 3; `objeto.lantern_hurricane` | um terço |
| chão | terra batida, folhas, capim alto e seco | área rural, sem piso de madeira |
| câmera | fechado na bancada e no personagem | ilustra o exemplo |
| transição | corte (passa o tempo), mesma pose | só a hora muda |
| duração | 5,4 s | fala medida |
| som | pássaros | ambiente do trecho |
| modal | B · `barra` 12 H tudo, 26 H ½, 39 H ⅓ + ficha "CORTE NOBRE cai" | comparação na mesma escala |
| fato | aba-tempo-metade | um terço e corte pior |

### T6 · apodreceu
| campo | decisão | motivo |
|---|---|---|
| fala | Se apodreceu, a carne sai podre. | o fim do relógio |
| lugar | `cenario.fazenda` + `cenario.patioAbate` (sem estrado), no gancho, chão livre ao lado da bancada | corpo deitado sem poste na frente |
| luz | 12 h fixa; sol alto; branca; sombra curta | leitura clara do podre |
| roupa | `jogo:Tshirt_HuntingCamo`, `jogo:Jacket_HuntingCamo`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | traje de caça: conta a atividade sem fala; o mesmo dia de trabalho |
| mão | vazia: a mão vai ao nariz | nada na mão que não seja usado |
| animação | `animacao.s_emotesmellbad` | o cheiro diz que apodreceu |
| animais | `animal.deerpodre` (`animacao.deer_dead`) de lado, inteiro | textura podre do jogo |
| objetos | 4 `objeto.venisonrotten` na bancada 3D | a carne que sai |
| chão | terra batida, folhas, capim alto e seco | área rural, sem piso de madeira |
| câmera | médio, entre o personagem e o corpo | os dois inteiros |
| transição | corte | outro estado do corpo |
| duração | 3,4 s | fala medida |
| som | pássaros | ambiente do trecho |
| modal | C · `cel` corpo PODRE → carne PODRE | causa e efeito |
| fato | aba-tempo | apodrecido dá carne podre |

### T7 · atropelado na estrada
| campo | decisão | motivo |
|---|---|---|
| fala | E o atropelado? Metade dos pedaços, com carne bem pior. | outro jeito de matar |
| lugar | `cenario.estrada`, faixa com acostamento e mata | atropelamento é na pista |
| luz | 15 h 30; sol a oeste; um pouco mais fraca; sombra média | tarde, sem roubar a atenção |
| roupa | `jogo:Tshirt_HuntingCamo`, `jogo:Jacket_HuntingCamo`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | traje de caça: conta a atividade sem fala; o mesmo dia de trabalho |
| mão | vazia: desceu do carro | nada na mão que não seja usado |
| animação | `animacao.s_idle` + `animacao.s_emoteshrug` em "bem pior" | não compensa |
| animais | `animal.doe` morta (`animacao.deer_dead`) na pista, de lado, inteira | a vítima à frente do carro |
| objetos | `veiculo.car_pickuptruckcrash_front` atravessada, `modelo.cardoor`, `movel.location_business_machinery_01_48` (pneu), `vegetacao.blood_floor`, `jogo:d_streetcracks_1_0`, marcas de frenagem | conta a batida sem fala |
| chão | asfalto com faixa; capim na beira | estrada rural |
| câmera | aberto na estrada → aproxima em "Metade" → fecha na corça e no personagem | mostra o lugar, depois o corpo |
| transição | corte (muda o lugar) | outra cena |
| duração | 5,3 s | fala medida |
| som | `som.veiculos_vehiclecrash1_wav` na entrada | a batida |
| modal | A · `cel` "ATROPELADO": pedaços ½ + carne PIOR | a segunda perda |
| fato | aba-atropelado | metade e carne pior |

### T8 · no gancho rende
| campo | decisão | motivo |
|---|---|---|
| fala | Então leva pra casa e pendura no gancho: rende quase cinco vezes mais que no chão. | a solução |
| lugar | `cenario.fazenda` + `cenario.patioAbate` (sem estrado), no gancho | voltou para casa |
| luz | 10 h 30 fixa; sol a leste; branca; sombra média | dia novo, tudo em ordem |
| roupa | `jogo:Tshirt_HuntingCamo`, `jogo:Jacket_HuntingCamo`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | traje de caça: conta a atividade sem fala; o mesmo dia de trabalho |
| mão | vazia: mostra o resultado | nada na mão que não seja usado |
| animação | `animacao.s_thumbsup` em "rende" | aprova o gancho |
| animais | `animal.deer` pendurado, de lado, inteiro; bichos da fazenda no plano aberto | o corpo no lugar certo |
| objetos | 8 `objeto.venison` na bancada 3D; gancho | rendimento cheio |
| chão | terra batida, folhas, capim alto e seco | área rural, sem piso de madeira |
| câmera | aberto do alto (chegada) → fecha no gancho em "rende" | deslocamento se mostra no aberto |
| transição | corte (muda o lugar) | da estrada para casa |
| duração | 7,9 s | fala medida |
| som | pássaros | manhã |
| modal | B · `cel` "CHÃO × GANCHO": ×0,6 → ×2,8 = ×4,7 | a conta inteira |
| fato | aba-gancho-fator, aba-gancho-quem | quase cinco vezes |

### T9 · construir o gancho
| campo | decisão | motivo |
|---|---|---|
| fala | O gancho: Carpintaria três, martelo, duas tábuas, dois pregos e um gancho grande. | a receita |
| lugar | `cenario.fazenda` + `cenario.patioAbate` (sem estrado), no gancho, no ponto da obra | construção aparece onde fica |
| luz | 10 h 30 fixa; sol a leste; branca; sombra média | mesma hora da tomada anterior |
| roupa | `jogo:Tshirt_HuntingCamo`, `jogo:Jacket_HuntingCamo`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | traje de caça: conta a atividade sem fala; o mesmo dia de trabalho |
| mão | `objeto.w_hammer` | é a ferramenta pedida |
| animação | `animacao.s_hammer` (a Build do jogo) → `animacao.s_thumbsup` quando fica pronto | constrói batendo na peça |
| animais | nenhum: o assunto é a obra | nada tira o olho do poste |
| objetos | fantasma verde do `jogo:crafted_04_120` que se firma; no chão 2 `objeto.plank`, `objeto.nails`, `objeto.largehook` | como o cursor de obra do jogo |
| chão | terra batida, folhas, capim alto e seco | área rural, sem piso de madeira |
| câmera | fechado, o poste inteiro com o braço | ilustra a construção |
| transição | corte | antes de o gancho existir |
| duração | 7,1 s | fala medida |
| som | `som.casa_e_construcao_hammernail_wav` 4 vezes | cada martelada |
| modal | B · `Q.receita`: 2 tábuas + 2 pregos + 1 gancho grande; martelo e Carpintaria 3 | ingredientes e requisitos |
| fato | aba-gancho-receita | receita do jogo |

### T10 · fecho
| campo | decisão | motivo |
|---|---|---|
| fala | Esquarteja no mesmo dia. Manda pra quem deixa a caça pra amanhã. | regra e envio |
| lugar | `cenario.fazenda` + `cenario.patioAbate` (sem estrado), no gancho | fecha onde abriu |
| luz | 16 h 50 → 18 h 20; sol desce a oeste; dourada → laranja; sombra alonga | o dia do abate termina |
| roupa | `jogo:Tshirt_HuntingCamo`, `jogo:Jacket_HuntingCamo`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | traje de caça: conta a atividade sem fala; o mesmo dia de trabalho |
| mão | `objeto.w_knife` (faca de caça) | é a ferramenta do abate |
| animação | `animacao.s_emoteyes` → `animacao.s_emotewavehi` em "Manda" | confirma e se despede |
| animais | `animal.deerheadless` no gancho, sem couro; bichos da fazenda no plano aberto | o trabalho feito |
| objetos | 8 `objeto.venison` na bancada 3D | a recompensa |
| chão | terra batida, folhas, capim alto e seco | área rural, sem piso de madeira |
| câmera | fechado no personagem → sobe até a fazenda inteira | a câmera sobe no fim |
| transição | corte | outra hora |
| duração | 6,4 s | fala medida |
| som | pássaros, saindo | fecho |
| modal | C · `frase` "ESQUARTEJE ANTES DE 12 H", em "no mesmo" | a regra prática |
| fato | nenhum: regra prática e chamada | sem número novo |

## O que ficou fraco na prévia 7 (quadros contra a tabela; nada foi mudado)
| tomada | o que | regra |
|---|---|---|
| T0, T4, T7 | três modais de nível A; o limite é 1 ou 2 | modais |
| T1 | no meio, o caçador fica cortado na borda esquerda e atrás da modal | R10 |
| T5 | o lampião ilumina o rosto por baixo, com brilho laranja estranho | R2 |
| T6 | sem som de moscas: só pássaros | — |
| T7 | no início, o personagem fica cortado na borda direita | R10 |
| T9 | topo do poste atrás do título e a receita cobre a bancada | R10 |

## Voz (ElevenLabs)
Deixou o cervo pra amanhã? Com vinte e seis horas, metade sumiu, e a que sobrou vale metade.

Matou? O relógio começou. Até doze horas, não perde nada. Passou disso, cada hora tira um pouco. Com vinte e seis, são metade dos pedaços, e cada um com metade da carne. Com trinta e nove, um terço. E a chance de corte bom cai junto. Se apodreceu, a carne sai podre.

E o atropelado? Metade dos pedaços, com carne bem pior.

Então leva pra casa e pendura no gancho: rende quase cinco vezes mais que no chão. O gancho: Carpintaria três, martelo, duas tábuas, dois pregos e um gancho grande. Esquarteja no mesmo dia. Manda pra quem deixa a caça pra amanhã.

## Cuidados
- Os bifes na mesa são exemplo de proporção, não quantidade do jogo: sem número neles.
- Conferir no código antes da prévia como o corpo transportado conta as horas; o vídeo não promete que a geladeira ou o frio param o relógio.
- Sangue e corpo: estilo do jogo, sem close de ferida.

## Precisa do ok do Jose
- Três lugares, itens não aprovados, música e a capa (grupo CAÇA EP52–54 não cobre o 55).
