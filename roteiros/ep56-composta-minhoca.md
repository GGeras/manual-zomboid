---
ep: 56
tema: Comida podre: composteira e minhoca
responsavel: bruno
status: rascunho
nicho: Horta e plantio
build: B42.22
fatos: [comp-minhoca, cons-podre, cocho-podre, fome-cozida-velha-queimada, fome-podre-chance, cozinha-podre-rende, comp-podre, comp-tempo, pesca-minhoca, arm-isca-certa, comp-retirar, comp-planta, adubo-dose, comp-receita]
luz: um dia inteiro no quintal (névoa de manhã → sol alto → fim de tarde) com um corte de inverno; sol, cor e sombra juntos
acao: jogar o podre na composteira (animacao.s_lootlow) e tirar o composto com o saco
destaque: nível A em T0 (2 minhocas + 1 podre) e T10 (composto × fertilizante)
variacoes: objeto.tomato_groundrotten, objeto.potato_groundrotten, objeto.cabbage_groundrotten, animal.pig-largeblack
tomadas: aprovadas 17/12 (Bruno)
---

# EP56 — Podre vira minhoca · ROTEIRO v1

Formato: `canal/processo/17-roteiro-profissional.md` e `canal/modelo-roteiro.md`. Nada foi montado nem renderizado: a tabela espera o seu ok.

**Gancho:** "Com duas minhocas na composteira, tomate podre vira minhoca nova."
**Virada (capa):** PODRE VIRA MINHOCA.
**Regra prática:** estragou? Composteira, com duas minhocas dentro.

**Ângulo:** o EP35 já disse que podre não entra no pote. Aqui o inédito é o que fazer com ele: composto e minhoca nova.

**Lugares:** **Quintal da composta** (cenário do roteiro, sobre `cenario.horta`), com 4 cantos: (1) duas composteiras no fundo da horta; (2) chiqueiro cercado com cocho; (3) varanda da conserva, com mesa, fogão e potes; (4) açude no fim do terreno, com a armadilha de gravetos.
**Elenco:** `PZ.SOBREVIVENTE`, sem mochila.
**Duração estimada:** 60 s de fala e cena, 14 tomadas (abertura de 2 s à parte). Os tempos finais saem da voz.

## Decupagem
### T0 · gancho na composteira
| campo | decisão | motivo |
|---|---|---|
| fala | Com duas minhocas na composteira, tomate podre vira minhoca nova. | gancho do vídeo |
| lugar | canto 1: composteira `movel.carpentry_02_116`* aberta, horta atrás | o assunto no primeiro quadro |
| luz | 7 h; sol baixo a leste; dourada; sombra longa; `clima.neblina` fina | manhã bonita e úmida |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Hat_StrawHat` (cabelo de chapéu), `jogo:Gloves_LeatherGloves`, `jogo:Shoes_Wellies` | roupa de quem mexe na horta e no chiqueiro (R4) |
| mão | `objeto.tomato_groundrotten` | o podre que o gancho cita |
| animação | `animacao.s_lootlow` (solta o tomate) → `animacao.s_emoteyes` em "minhoca nova" | gesto de jogar fora e surpresa |
| animais | `animal.hen-leghorn` ciscando perto (`animacao.hen_eat`); `animal.rooster-leghorn` no poste | vida no quintal |
| objetos | 2 `objeto.worm_ground` na borda; `objeto.potato_groundrotten` num caixote | as duas minhocas do gancho, visíveis |
| chão | terra, capim alto e folhas; canteiros de terra arada | quintal de roça (R7) |
| câmera | alto, mostrando a horta na névoa → desce e fecha na boca da composteira | R11: lugar antes do assunto |
| transição | corte (da abertura) | lugar novo |
| duração | 4,8 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* | dia no campo |
| modal | A · `cel` "2 MINHOCAS + 1 PODRE = +1 MINHOCA", em "duas" e "nova" | a conta do vídeo |
| fato | comp-minhoca | a minhoca nova nasce por item compostado |

### T1 · fora do pote
| campo | decisão | motivo |
|---|---|---|
| fala | No pote ele não entra: vegetal podre fica fora da conserva. | primeira porta fechada |
| lugar | canto 3: varanda da conserva, mesa 3D `movel.furniture_tables_high_01_13` | onde se faz conserva |
| luz | 8 h; sol a leste; clara; sombra da cobertura da varanda | mesmo dia |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Hat_StrawHat` (cabelo de chapéu), `jogo:Gloves_LeatherGloves`, `jogo:Shoes_Wellies` | roupa de quem mexe na horta e no chiqueiro (R4) |
| mão | `objeto.cabbage_groundrotten` | o vegetal recusado |
| animação | `animacao.s_emoteno` segurando o repolho | negação casada com "não entra" |
| animais | nenhum: o foco é a mesa | sem distração |
| objetos | `objeto.jarfoodcabbage_ground`, `objeto.jarfoodtomatoes_ground`, `objeto.jarcrafted_ground`, `objeto.vinegar`, `objeto.salt` | os potes prontos contrastam com o podre |
| chão | tábuas da varanda | piso só onde há construção |
| câmera | médio de frente, na altura da mesa | ler os potes e o rosto |
| transição | passagem: caminha da composteira até a varanda | ligação entre cantos |
| duração | 4,2 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* | dia no campo |
| modal | C · `frase` "PODRE: FORA DA CONSERVA" com ✕ no pote | estado em uma linha |
| fato | cons-podre | receita recusa podre |

### T2 · o porco recusa
| campo | decisão | motivo |
|---|---|---|
| fala | No cocho, o bicho também não come. | segunda porta fechada |
| lugar | canto 2: chiqueiro cercado, `movel.location_farm_accesories_01_29`* | onde se tenta aproveitar resto |
| luz | 9 h; sol subindo; quente clara; sombra média | manhã avançando |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Hat_StrawHat` (cabelo de chapéu), `jogo:Gloves_LeatherGloves`, `jogo:Shoes_Wellies` | roupa de quem mexe na horta e no chiqueiro (R4) |
| mão | `objeto.potato_groundrotten` | vai para o cocho |
| animação | `animacao.s_lootlow` no cocho → `animacao.s_emoteshrug` | deposita e estranha |
| animais | `animal.pig-largeblack` cheira (`animacao.pig_idle`) e vira as costas (`animacao.pig_walk`); 3 `animal.piglet-largeblack` atrás | a recusa é do bicho, de lado e inteiro |
| objetos | cocho com batata, `objeto.tomato_groundrotten` e `objeto.breadrotten`; lama na cerca fechada | variedade de podre |
| chão | barro e palha | chiqueiro |
| câmera | baixo, na altura do porco, de lado | ver o focinho sair do cocho (R10) |
| transição | corte para o chiqueiro ao lado | lugar vizinho |
| duração | 2,8 s | estimada; sai da voz |
| som | `jogo:AnimalVoiceSowIdle` | o porco reclama |
| modal | B · `cel` "COCHO: PODRE NINGUÉM COME" | regra de estado |
| fato | cocho-podre | animais pulam comida podre no cocho |

### T3 · e se comer
| campo | decisão | motivo |
|---|---|---|
| fala | Comer? Mata menos da metade da fome e ainda pode intoxicar. | o custo de arriscar |
| lugar | canto 3: degrau da varanda | pausa para comer |
| luz | 12 h; sol alto; branca; sombra curta | almoço |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Hat_StrawHat` (cabelo de chapéu), `jogo:Gloves_LeatherGloves`, `jogo:Shoes_Wellies` | roupa de quem mexe na horta e no chiqueiro (R4) |
| mão | `objeto.apple_groundrotten` | fruta podre na mão |
| animação | `animacao.s_sitdown` → `animacao.s_eatbowl` → `animacao.s_emotesmellbad` | come e sente o gosto |
| animais | `animal.chick` passando no terreiro | vida ao fundo |
| objetos | `objeto.breadrotten`, `objeto.beefrotten`, `objeto.cheeserotten` na mesa atrás | outros podres, todos do jogo |
| chão | terra, capim alto e folhas; canteiros de terra arada | quintal de roça (R7) |
| câmera | perto, três quartos, rosto e maçã | a reação é o assunto |
| transição | mistura de caminhar para sentar | sem salto de pose |
| duração | 4,4 s | estimada; sai da voz |
| som | `som.itens_e_comida_pz_eating_wav`* | mordida no quadro |
| modal | B · `barra` FOME que mata: fresco inteiro × podre menos da metade | mostra a queda sem número novo |
| fato | fome-cozida-velha-queimada, fome-podre-chance | podre ÷2,2 e chance de intoxicar |

### T4 · na panela
| campo | decisão | motivo |
|---|---|---|
| fala | Na panela só entra com Culinária sete, e quase não rende. | única saída na cozinha |
| lugar | canto 3: fogão `movel.appliances_cooking_01_12` da varanda | cozinhar |
| luz | 13 h; sol alto; brasa do fogão soma luz quente | uma luz, mais o fogo |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Hat_StrawHat` (cabelo de chapéu), `jogo:Gloves_LeatherGloves`, `jogo:Shoes_Wellies` | roupa de quem mexe na horta e no chiqueiro (R4) |
| mão | `objeto.saucepan_world` | panela do jogo |
| animação | `animacao.s_idlemixingbowl` → `animacao.s_emoteundecided` | mexe e duvida do resultado |
| animais | nenhum: fogo aceso | bicho perto do fogo não faz sentido |
| objetos | `objeto.tomato_groundrotten` ao lado da panela; potes na prateleira | o ingrediente citado |
| chão | terra, capim alto e folhas; canteiros de terra arada | quintal de roça (R7) |
| câmera | de cima, sobre a panela, subindo para o rosto | vista diferente da anterior |
| transição | corte para o fogão | mesmo canto, assunto novo |
| duração | 4,2 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* | continuidade |
| modal | C · `cel` "CULINÁRIA 7+" com barra de fome quase vazia | requisito e rendimento |
| fato | cozinha-podre-rende | 5% a 10% da fome, só com 7 ou mais |

### T5 · duas semanas
| campo | decisão | motivo |
|---|---|---|
| fala | O lugar dele é a composteira: em duas semanas, vira composto. | a virada |
| lugar | canto 1: as duas composteiras (`movel.carpentry_02_116`* e `movel.camping_01_19`*) | volta ao assunto, agora de cima |
| luz | o tempo corre: 3 amanheceres e entardeceres em 4 s; sombra gira; folhas caem | mostra o tempo passar (R3) |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Hat_StrawHat` (cabelo de chapéu), `jogo:Gloves_LeatherGloves`, `jogo:Shoes_Wellies` | roupa de quem mexe na horta e no chiqueiro (R4) |
| mão | vazia: já soltou o podre | mãos livres no lapso |
| animação | `animacao.s_walk` passando entre os dias | presença no lapso |
| animais | `animal.hen-leghorn` e `animal.chick` em posições diferentes a cada dia | o tempo mexe com o quintal |
| objetos | monte de podre que encolhe: tomate, batata, repolho, `objeto.corn_groundrotten`, `objeto.fishfilletrotten`, `objeto.dung_pig`, `objeto.dung_chicken` | tudo isso a composteira aceita |
| chão | terra, capim alto e folhas; canteiros de terra arada | quintal de roça (R7) |
| câmera | câmera do alto, quase zenital, parada | o lapso só se lê de cima |
| transição | passagem: joga o último item e a luz dispara | entrada do lapso |
| duração | 4,6 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`* alternando com pássaros | dia e noite |
| modal | B · `barra` "2 SEMANAS" enchendo (padrão Apocalipse) | prazo com escala |
| fato | comp-podre, comp-tempo | aceita podre e esterco; 2 semanas |

### T6 · as minhocas
| campo | decisão | motivo |
|---|---|---|
| fala | E com duas minhocas lá dentro, cada item compostado cria mais uma. | a regra da virada |
| lugar | canto 1: dentro da composteira | ver o que acontece |
| luz | 15 h; sol a oeste; quente; sombra média | volta ao presente |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Hat_StrawHat` (cabelo de chapéu), `jogo:Gloves_LeatherGloves`, `jogo:Shoes_Wellies` | roupa de quem mexe na horta e no chiqueiro (R4) |
| mão | `objeto.worm_ground` nos dedos | o item que muda tudo |
| animação | `animacao.s_lootlow` colocando as duas | o gesto que a fala pede |
| animais | `animal.rooster-leghorn` espicha o pescoço na borda | graça: quer a minhoca |
| objetos | 2 minhocas → 3 → 4, uma a cada item que some | a conta acontece no quadro |
| chão | terra, capim alto e folhas; canteiros de terra arada | quintal de roça (R7) |
| câmera | macro na boca da composteira | primeiro close em objeto pequeno |
| transição | corte para o close | detalhe |
| duração | 4,6 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* | quintal |
| modal | B · `cel` contador MINHOCAS 2 → 3 → 4 | quantidade na palavra |
| fato | comp-minhoca | 2 ou mais minhocas frescas |

### T7 · menos no inverno
| campo | decisão | motivo |
|---|---|---|
| fala | Só não no inverno, se a composteira estiver ao ar livre. | a exceção |
| lugar | canto 1 coberto de neve | mesmo lugar, outra estação |
| luz | 15 h de inverno; céu fechado; azulada e fria; sombra fraca; `clima.neve` caindo | o frio se vê |
| roupa | a mesma roupa, com `jogo:Jumper_RoundNeck` por cima | frio |
| mão | vazia: braços cruzados | frio |
| animação | `animacao.s_emoteno` devagar | negação da exceção |
| animais | galinhas encolhidas junto à cerca (`animacao.hen_walk`) | inverno |
| objetos | composteira com neve na tampa; horta seca | continuidade do canto |
| chão | neve sobre o capim | inverno |
| câmera | aberto, lateral, com o quintal branco | cenário bonito e legível |
| transição | corte com motivo: virou a estação | salto de tempo declarado |
| duração | 4,0 s | estimada; sai da voz |
| som | vento: `som.ambiente_e_clima_ambientinsidewindrain_ogg`* baixo | clima frio |
| modal | C · `frase` "INVERNO AO AR LIVRE: SEM MINHOCA NOVA" | condição |
| fato | comp-minhoca | não cria no inverno se estiver fora |

### T8 · minhoca é isca
| campo | decisão | motivo |
|---|---|---|
| fala | E minhoca é isca: serve na vara e na armadilha de pássaro. | para que juntar minhoca |
| lugar | canto 4: açude no fim do terreno | pescar e armar |
| luz | 17 h; sol baixo a oeste; laranja na água | a tomada mais bonita do vídeo |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Hat_StrawHat` (cabelo de chapéu), `jogo:Gloves_LeatherGloves`, `jogo:Shoes_Wellies` | roupa de quem mexe na horta e no chiqueiro (R4) |
| mão | `objeto.fishingrod_crafted` | vara do jogo |
| animação | `animacao.s_fishbait` (põe a minhoca no anzol) | ação real de iscar |
| animais | `objeto.deadbird` na armadilha; 1 `animal.turkey` longe na margem | o pássaro que a armadilha pega, sem inventar ave viva |
| objetos | `objeto.trapstick`* com minhoca, `objeto.worm_ground`, caniços | os dois usos lado a lado |
| chão | terra, capim alto e folhas; canteiros de terra arada | quintal de roça (R7) |
| câmera | rasante sobre a água, sobe até o rosto | movimento novo |
| transição | passagem: atravessa o terreno | deslocamento |
| duração | 4,0 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* e água | beira de açude |
| modal | B · `cel` ISCA: vara · armadilha de gravetos | dois ícones |
| fato | pesca-minhoca, arm-isca-certa | peixe e pássaro comem minhoca |

### T9 · tirar o composto
| campo | decisão | motivo |
|---|---|---|
| fala | Pra tirar o composto, leva um saco: cada saco tira dez por cento. | como colher |
| lugar | canto 1: composteira cheia | volta para colher |
| luz | 10 h do dia seguinte; sol a leste; clara; sombra média | novo dia |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Hat_StrawHat` (cabelo de chapéu), `jogo:Gloves_LeatherGloves`, `jogo:Shoes_Wellies` | roupa de quem mexe na horta e no chiqueiro (R4) |
| mão | `objeto.sandbag_ground` (Saco vazio) | sem ele não tira |
| animação | `animacao.s_lootlow` enchendo → `animacao.s_packbox` | encher e fechar |
| animais | `animal.cow-simmental` atrás da cerca | outro bicho no quadro |
| objetos | 3 sacos cheios empilhando; medidor da composteira descendo | cada saco leva uma parte |
| chão | terra, capim alto e folhas; canteiros de terra arada | quintal de roça (R7) |
| câmera | médio de três quartos, do outro lado da composteira | ângulo oposto ao do gancho |
| transição | corte | novo dia |
| duração | 4,4 s | estimada; sai da voz |
| som | `jogo:AnimalVoiceChickenIdleWalk` | quintal vivo |
| modal | B · `cel` "SACO DE COMPOSTO: 10% por saco" | número único |
| fato | comp-retirar | saco ou saco vazio; 10% por saco |

### T10 · composto × fertilizante
| campo | decisão | motivo |
|---|---|---|
| fala | Na horta, composto vale uma vez por planta e não mata. Fertilizante repetido pode matar. | o exemplo |
| lugar | horta: dois canteiros iguais lado a lado | comparação justa |
| luz | 11 h; sol quase alto; branca; sombra curta | mesma manhã |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Hat_StrawHat` (cabelo de chapéu), `jogo:Gloves_LeatherGloves`, `jogo:Shoes_Wellies` | roupa de quem mexe na horta e no chiqueiro (R4) |
| mão | saco de composto, depois `objeto.fertilizer_ground` | os dois adubos |
| animação | `animacao.s_dig_trowel` no canteiro → `animacao.s_emoteshrug` no canteiro murcho | aduba e vê o estrago |
| animais | nenhum: canteiros cercados | bicho na horta seria outro assunto |
| objetos | `vegetacao.plantio_Cabbages` viçoso à esquerda, murcho à direita | o resultado está no canteiro |
| chão | terra, capim alto e folhas; canteiros de terra arada | quintal de roça (R7) |
| câmera | de cima, meio a meio | comparação legível |
| transição | passagem: leva o saco até a horta | o saco liga as tomadas |
| duração | 6,0 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* | dia |
| modal | A · `cel` dividido: COMPOSTO ✓ não mata · FERTILIZANTE 2× ✕ | segundo destaque |
| fato | comp-planta, adubo-dose | composto seguro; 2ª dose de fertilizante tira saúde |

### T11 · montar a composteira
| campo | decisão | motivo |
|---|---|---|
| fala | Não tem uma? Com Carpintaria três, tábua e prego, você faz. | como conseguir |
| lugar | canto 1: espaço ao lado, com o fantasma verde da construção | construir no lugar (R6) |
| luz | 16 h; sol a oeste; quente; sombra longa | tarde de obra |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Hat_StrawHat` (cabelo de chapéu), `jogo:Gloves_LeatherGloves`, `jogo:Shoes_Wellies` | roupa de quem mexe na horta e no chiqueiro (R4) |
| mão | `objeto.hammer` | ferramenta da receita |
| animação | `animacao.s_hammer` 4 vezes → a composteira aparece | lógica de construção do jogo |
| animais | `animal.piglet-largeblack` curioso na cerca | vida |
| objetos | `objeto.plank` empilhadas, `objeto.nails`, composteira `movel.carpentry_02_116`* | os materiais da receita |
| chão | terra, capim alto e folhas; canteiros de terra arada | quintal de roça (R7) |
| câmera | lateral baixa, na linha do martelo | ver a obra subir |
| transição | corte | ação nova |
| duração | 4,2 s | estimada; sai da voz |
| som | `som.casa_e_construcao_hammernail_wav`* por martelada | causa e efeito |
| modal | `Q.receita` Composteira (Básica): 4 Tábuas, 4 Pregos, Martelo de Garra, Carpintaria 3 | receita inteira no modal; a fala leva um número |
| fato | comp-receita | básica com Carpintaria 3 |

### T12 · regra prática
| campo | decisão | motivo |
|---|---|---|
| fala | Estragou? Composteira, com duas minhocas dentro. | imperativo para guardar |
| lugar | canto 1 com as três composteiras | o resultado do vídeo |
| luz | 17 h 40; sol baixo; dourada; sombra longa | fim do dia |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Hat_StrawHat` (cabelo de chapéu), `jogo:Gloves_LeatherGloves`, `jogo:Shoes_Wellies` | roupa de quem mexe na horta e no chiqueiro (R4) |
| mão | `objeto.tomato_groundrotten` | fecha o ciclo do gancho |
| animação | `animacao.s_lootlow` → `animacao.s_idle` | último depósito |
| animais | galinhas voltando ao galinheiro (`animacao.hen_walk`) | anoitecer |
| objetos | minhocas, sacos cheios, horta viçosa | tudo que o vídeo ganhou |
| chão | terra, capim alto e folhas; canteiros de terra arada | quintal de roça (R7) |
| câmera | atrás do personagem, olhando o quintal | ponto de vista novo |
| transição | mistura da obra para o depósito | mesma tarde |
| duração | 3,4 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`* entrando | anoitece |
| modal | C · `frase` "PODRE → COMPOSTEIRA + 2 MINHOCAS" | resumo |
| fato | comp-minhoca, comp-podre | a regra |

### T13 · fecho
| campo | decisão | motivo |
|---|---|---|
| fala | O que você faz com comida podre? Manda pra quem joga tudo fora. | pergunta curta e envio |
| lugar | quintal inteiro | despedida do lugar |
| luz | 18 h 20; céu laranja e azul; lampião `objeto.lantern_hurricane` aceso na varanda | luz do entardecer com a fonte declarada |
| roupa | `jogo:Dungarees`, `jogo:Shirt_Lumberjack`, `jogo:Hat_StrawHat` (cabelo de chapéu), `jogo:Gloves_LeatherGloves`, `jogo:Shoes_Wellies` | roupa de quem mexe na horta e no chiqueiro (R4) |
| mão | vazia: acena | despedida |
| animação | `animacao.s_emotewavehi` | pede resposta, de frente |
| animais | porcos deitando (`animacao.pig_idle`), galinhas no poleiro | fim do dia |
| objetos | composteiras, horta, chiqueiro e açude no mesmo plano | os 4 cantos juntos |
| chão | terra, capim alto e folhas; canteiros de terra arada | quintal de roça (R7) |
| câmera | sobe do personagem até o alto | R11: final abrindo |
| transição | mistura contínua | mesma hora |
| duração | 4,6 s | estimada; sai da voz |
| som | grilos e `som.ambiente_e_clima_pz_owl_01_wav`* | noite chegando |
| modal | sem modal: a pergunta fica sozinha | nada disputa o envio |
| fato | nenhum | pergunta, sem dado do jogo |

## Voz (ElevenLabs)

[curioso] Com duas minhocas na composteira, tomate podre vira minhoca nova.

[sério] No pote ele não entra: vegetal podre fica fora da conserva. No cocho, o bicho também não come. Comer? Mata menos da metade da fome e ainda pode intoxicar. Na panela só entra com Culinária sete, e quase não rende.

[confiante] O lugar dele é a composteira: em duas semanas, vira composto. E com duas minhocas lá dentro, cada item compostado cria mais uma. Só não no inverno, se a composteira estiver ao ar livre. E minhoca é isca: serve na vara e na armadilha de pássaro.

[calmo] Pra tirar o composto, leva um saco: cada saco tira dez por cento. Na horta, composto vale uma vez por planta e não mata. Fertilizante repetido pode matar. Não tem uma? Com Carpintaria três, tábua e prego, você faz.

[confiante] Estragou? Composteira, com duas minhocas dentro. O que você faz com comida podre? Manda pra quem joga tudo fora.

## Cuidados
- Falar "minhoca nova", nunca "o tomate se transforma": o item vira composto e a minhoca nasce junto.
- "Duas semanas" é do padrão Apocalipse; a barra diz isso.
- Não repetir a receita nem os prazos do pote (EP35).
- T2: o porco não pode encostar e comer; ele cheira e sai.
- Pássaro vivo não existe no catálogo: só `objeto.deadbird` na armadilha.

## Precisa do ok do Jose
- **Cenário novo** "quintal da composta" (chiqueiro, varanda da conserva e açude somados à `cenario.horta`). A regra pede cenário do nicho; estes anexos precisam do seu ok.
- **Roupa de horta** (R4) contra o `CLAUDE.md` 4.3 (jaqueta verde fixa nos vídeos de dicas): escolher uma.
- Itens `*` ainda "a revisar" no catálogo: `movel.camping_01_19`, `movel.carpentry_02_116`, `movel.location_farm_accesories_01_29`, `objeto.trapstick`.
- Sons `*`: nenhum `som.*` está aprovado no catálogo hoje: `som.ambiente_e_clima_ambientinsidewindrain_ogg`, `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`, `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`, `som.ambiente_e_clima_pz_owl_01_wav`, `som.casa_e_construcao_hammernail_wav`, `som.itens_e_comida_pz_eating_wav`.
