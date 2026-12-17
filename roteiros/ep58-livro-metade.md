---
ep: 58
tema: Livros de habilidade: quando o bônus começa
responsavel: bruno
status: rascunho
nicho: Interior da casa
build: B42.22
fatos: [livro-limiar, livro-mult, livro-nivel, livro-exemplo, livro-parcial, livro-volumes, leit-tempo, livro-retoma, leit-escuro, leit-faixa-volume, leit-tv]
luz: noite de chuva dentro de casa (vela e lampião), um amanhecer e um fim de tarde; uma fonte declarada por cômodo
acao: ler sentado (animacao.s_read) e pôr em prática no martelo (animacao.s_hammer)
destaque: nível A em T0 (30% lido = nada) e T3 (a marca dos 40%)
variacoes: movel.furniture_shelving_01_19, movel.furniture_shelving_01_44, objeto.candleground, objeto.lantern_hurricane
tomadas: aprovadas 17/12 (Bruno)
---

# EP58 — 30% lido é nada · ROTEIRO v1

Formato: `canal/processo/17-roteiro-profissional.md` e `canal/modelo-roteiro.md`. Nada foi montado nem renderizado: a tabela espera o seu ok.

**Gancho:** "Leu trinta por cento do primeiro livro de Carpintaria? Você não ganhou nada."
**Virada (capa):** 30% LIDO = NADA.
**Regra prática:** no Volume I, leia pelo menos 40% antes de pegar no martelo.

**Ângulo:** o EP19 disse "metade das páginas, metade do bônus" e falou de traços e óculos. Aqui o inédito vem do código: o multiplicador só vale acima de ×1, então o começo do livro não dá nada; e o progresso fica salvo.

**Lugares:** **A casa que virou biblioteca** (cenário do roteiro, sobre `cenario.casaDentro`), com 4 cantos: (1) sala com a estante cheia e a janela com tábuas; (2) mesa de estudo com relógio; (3) oficina de marcenaria no cômodo ao lado; (4) varanda com a van-biblioteca `veiculo.car_stepvan-stepvan_library_1` parada na chuva.
**Elenco:** `PZ.SOBREVIVENTE`, sem mochila.
**Duração estimada:** 60 s de fala e cena, 14 tomadas (abertura de 2 s à parte). Os tempos finais saem da voz.

## Decupagem
### T0 · gancho na poltrona
| campo | decisão | motivo |
|---|---|---|
| fala | Leu trinta por cento do primeiro livro de Carpintaria? Você não ganhou nada. | gancho do vídeo |
| lugar | canto 1: poltrona ao lado da estante, chuva na janela | o assunto no primeiro quadro |
| luz | 21 h; vela no móvel (`efeito.luz_vela`) e lampião; fora azul, chuva | noite aconchegante; rosto mais claro que o fundo |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `jogo:BookBrown` aberto | o livro de Carpintaria na mão |
| animação | `animacao.s_read` → fecha e `animacao.s_emoteshrug` em "nada" | leu e não valeu |
| animais | nenhum: interior fechado | atenção no livro |
| objetos | `movel.furniture_shelving_01_19`, `movel.furniture_shelving_01_44`, `objeto.candleground` | estantes e a fonte de luz |
| chão | tábuas e tapete da casa | interior |
| câmera | começa na janela molhada vista de fora → entra e fecha no livro | R11 em interior |
| transição | corte (da abertura) | lugar novo |
| duração | 5,2 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientinsidewindrain_ogg`* e `som.jogo_b42_player_reading_book_page_flip_01_ogg`* | chuva e página |
| modal | A · `barra` "30% LIDO" → "XP: normal" em "nada" | a surpresa |
| fato | livro-limiar | 30% do Vol. I dá 0,9, não vale |

### T1 · inteiro triplica
| campo | decisão | motivo |
|---|---|---|
| fala | Lido inteiro, ele triplica a sua XP de Carpintaria. | o que se ganha |
| lugar | canto 3: bancada de marcenaria | onde a XP nasce |
| luz | 9 h; sol a leste pela janela; clara; sombra média | prática de dia |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `objeto.hammer` | construir dá XP |
| animação | `animacao.s_hammer` com "XP ×3" subindo | praticar é o que rende |
| animais | `animal.mouse` corre no rodapé (`animacao.mouse_walk`) | detalhe de casa velha |
| objetos | `objeto.plank`, `objeto.nails`, móvel pronto ao lado | o que ele constrói |
| chão | tábuas com serragem | oficina |
| câmera | lateral, na altura da bancada | ver o martelo |
| transição | corte para o dia seguinte | mudança de luz declarada |
| duração | 3,8 s | estimada; sai da voz |
| som | `som.casa_e_construcao_hammernail_wav`* por martelada | causa e efeito |
| modal | B · `cel` "VOL. I COMPLETO: XP ×3" | número único |
| fato | livro-mult, livro-nivel, livro-exemplo | ×3 praticando |

### T2 · metade
| campo | decisão | motivo |
|---|---|---|
| fala | Pela metade, é uma vez e meia. | o meio do caminho |
| lugar | canto 3: a mesma bancada, livro meio lido apoiado | comparação direta |
| luz | 9 h; mesma luz | mesma manhã |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `objeto.hammer` | mesma ação, outro resultado |
| animação | `animacao.s_hammer` com "XP ×1,5" | comparar com a tomada anterior |
| animais | nenhum: bancada | comparação limpa |
| objetos | `jogo:BookBrown` com marcador no meio | o estado do livro |
| chão | tábuas com serragem | oficina |
| câmera | de cima: livro e martelo no mesmo quadro | vista nova |
| transição | corte no mesmo eixo, muda só o número | comparação |
| duração | 2,6 s | estimada; sai da voz |
| som | `som.casa_e_construcao_hammernail_wav`* | martelada |
| modal | B · `barra` ×3 cheio · ×1,5 metade | escala |
| fato | livro-parcial | 50% = 5 décimos de ×3 |

### T3 · a marca dos 40
| campo | decisão | motivo |
|---|---|---|
| fala | No primeiro volume, o bônus só começa em quarenta por cento. | a regra da virada |
| lugar | canto 2: mesa de estudo `movel.furniture_tables_high_01_13` | contar páginas |
| luz | 10 h; sol pela janela; branca | mesmo dia |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `jogo:BookBrown` | o livro |
| animação | `animacao.s_read` sentado → `animacao.s_emoteyes` ao cruzar a marca | a virada acontece |
| animais | nenhum: mesa | foco |
| objetos | cadeira `movel.furniture_seating_indoor_02_0`*, papel, relógio de parede | canto de estudo |
| chão | tábuas e tapete da casa | interior |
| câmera | close nas páginas; a barra enche até 40% → rosto | o número no quadro |
| transição | passagem: leva o livro da bancada à mesa | o livro liga as tomadas |
| duração | 4,0 s | estimada; sai da voz |
| som | `som.jogo_b42_player_reading_book_page_flip_01_ogg`* | páginas |
| modal | A · `barra` 0–100% com a marca em 40%: antes cinza, depois acesa | a regra em imagem |
| fato | livro-limiar | 40% = ×1,2 |

### T4 · o jogo ignora
| campo | decisão | motivo |
|---|---|---|
| fala | Antes disso o multiplicador fica abaixo de um, e o jogo ignora. | a explicação |
| lugar | canto 2: mesa de estudo, folhas marcadas | mostrar a conta |
| luz | 10 h; sol pela janela | mesma manhã |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `jogo:BookBrown` | o livro da conta |
| animação | `animacao.s_emoteshrug` diante da conta | ignorado |
| animais | nenhum: mesa | foco |
| objetos | livro com três marcadores antes da metade, `objeto.candleground` apagada | os passos do Vol. I |
| chão | tábuas e tapete da casa | interior |
| câmera | frontal na mesa, rosto e livro | ler a reação com a conta no modal |
| transição | corte para a frente da mesa | mesmo canto, assunto novo |
| duração | 4,0 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientinsidewindrain_ogg`* fraca | continuidade |
| modal | B · `barra` ×0,3 ×0,6 ×0,9 apagados → ×1,2 aceso | acima de ×1 vale |
| fato | livro-limiar | só aplica acima de 1 |

### T5 · volumes maiores
| campo | decisão | motivo |
|---|---|---|
| fala | Nos volumes maiores começa mais cedo: no quatro, já em dez por cento. | o resto da regra |
| lugar | canto 1: estante com os cinco volumes em fila | os volumes à vista |
| luz | 10 h 30; sol na lombada | mesmo dia |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `jogo:BookBrown` puxado da estante | escolher o volume |
| animação | `animacao.s_lootlow` pegando na estante | ação real |
| animais | nenhum: estante | foco |
| objetos | 5 livros em fila, `movel.furniture_shelving_01_19` | um por volume |
| chão | tábuas e tapete da casa | interior |
| câmera | travelling pela fila de livros | movimento novo |
| transição | mistura: levanta e vai à estante | continuidade |
| duração | 4,6 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientinsidewindrain_ogg`* fraca | a chuva ficando |
| modal | B · `cel` COMEÇA EM: I 40% · II 30% · III 20% · IV 10% · V 10% | tabela curta |
| fato | livro-limiar, livro-volumes | Vol. IV ×12: 10% = 1,2 |

### T6 · o tempo de ler
| campo | decisão | motivo |
|---|---|---|
| fala | Só que ler demora: o primeiro volume leva sete horas e vinte. | o custo |
| lugar | canto 2: mesa de estudo com relógio `movel.location_community_school_01_32`* | ver o relógio |
| luz | 10 h → 18 h: o sol atravessa a mesa, fica laranja; vela acende no fim | o tempo passa em luz (R3) |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `jogo:BookBrown` | lendo |
| animação | `animacao.s_read` → `animacao.s_yawn` | horas lendo |
| animais | `animal.mouse` atravessa a mesa em sombra | o tempo passando |
| objetos | pilha de páginas viradas, `objeto.candleground` | progresso visível |
| chão | tábuas e tapete da casa | interior |
| câmera | frontal fixa, lapso | o tempo se lê sem mexer a câmera |
| transição | passagem: senta de novo | mesma mesa |
| duração | 4,8 s | estimada; sai da voz |
| som | `som.jogo_b42_player_reading_book_page_flip_01_ogg`* repetido | páginas |
| modal | B · `cel` 220 PÁGINAS · 7 h 20 de jogo | o custo em número |
| fato | leit-tempo | Vol. I: 220 páginas, 2 min cada |

### T7 · os cinco
| campo | decisão | motivo |
|---|---|---|
| fala | E os cinco volumes juntos dão cinquenta horas de leitura. | o tamanho da coleção |
| lugar | canto 1: os cinco volumes empilhados ao lado da poltrona | ver o volume de páginas |
| luz | madrugada; vela quase no fim; janela escura | o tempo estourou |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | vazia: mãos no rosto | cansaço |
| animação | `animacao.s_satchair` → `animacao.s_yawn` | cansado só de olhar |
| animais | `animal.mouse` no alto da pilha (`animacao.mouse_eat`) | graça curta |
| objetos | pilha de 5 livros, `objeto.candleground`, caneca | a pilha é o número |
| chão | tábuas e tapete da casa | interior |
| câmera | contra-plongée da base da pilha para o rosto | a pilha parece enorme |
| transição | mistura: a vela encurta | mais tempo |
| duração | 4,0 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientinsidewindrain_ogg`* | noite |
| modal | B · `cel` 5 VOLUMES · 50 h | número único |
| fato | leit-tempo | 7h20 + 8h40 + 10h + 11h20 + 12h40 |

### T8 · para e continua
| campo | decisão | motivo |
|---|---|---|
| fala | Cansou? Para e continua depois, até em outra cópia do mesmo livro. | alívio |
| lugar | canto 4: varanda e van-biblioteca na chuva | outra cópia mora na van |
| luz | 19 h; céu chumbo; faróis da van e luz quente de dentro; `clima.chuvaChao` | a tomada mais climática |
| roupa | a mesma roupa, com `jogo:Jacket_Padded` por cima | chuva |
| mão | outro `jogo:BookBrown` | a segunda cópia |
| animação | `animacao.s_walk` até a van → `animacao.s_read` na porta | retoma onde parou |
| animais | `animal.raccoon` se abriga embaixo da van (`animacao.raccoon_idle`) | vida na chuva |
| objetos | `veiculo.car_stepvan-stepvan_library_1`, poças, caixas de livros | biblioteca sobre rodas |
| chão | asfalto molhado e tábuas da varanda | rua na chuva |
| câmera | aberto da rua → aproxima na porta lateral | cenário bonito |
| transição | passagem: levanta, abre a porta e sai | deslocamento |
| duração | 4,8 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidelightrainwoods_ogg`* | chuva lá fora |
| modal | C · `frase` "PÁGINA SALVA NO PERSONAGEM" | estado |
| fato | livro-retoma | por título, não por exemplar |

### T9 · no escuro
| campo | decisão | motivo |
|---|---|---|
| fala | No escuro não lê. Uma lanterna acesa na mão resolve. | o bloqueio |
| lugar | canto 1: sala sem luz | o problema aparece |
| luz | 23 h; vela apagada; só o azul da chuva; depois o facho da lanterna (`efeito.luz_lanterna`) | corte de luz com motivo |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `objeto.handtorchground` → `objeto.handtorchon`* na mão | a solução |
| animação | `animacao.s_emoteundecided` → `animacao.s_idleflashlight` | não enxerga, acende |
| animais | nenhum: escuro | silêncio |
| objetos | livro aberto no colo, vela apagada | o estado anterior |
| chão | tábuas e tapete da casa | interior |
| câmera | perto, do escuro para o facho no livro | a luz é o assunto |
| transição | corte com motivo: a vela apaga | causa visível |
| duração | 3,8 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientinsidewindrain_ogg`* | chuva |
| modal | B · `cel` "Muito escuro para ler." (aviso do jogo) | texto do jogo |
| fato | leit-escuro | luz abaixo de 0,43 bloqueia; luz na mão libera |

### T10 · volume certo
| campo | decisão | motivo |
|---|---|---|
| fala | E o volume tem que bater com o nível: o primeiro só serve até o nível um. | a outra trava |
| lugar | canto 1: estante, manhã seguinte | escolher certo |
| luz | 7 h; amanhecer depois da chuva; dourada entre as tábuas | luz nova e bonita |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `jogo:BookBrown` errado, devolvido | volume acima do nível |
| animação | `animacao.s_emoteno` → guarda e pega o outro | troca |
| animais | `animal.hen-leghorn` vista pela janela | manhã |
| objetos | lombadas I a V, poças brilhando fora | os volumes |
| chão | tábuas e tapete da casa | interior |
| câmera | por dentro da estante, olhando para o rosto | ângulo novo |
| transição | corte: amanheceu | salto declarado |
| duração | 5,0 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* | pássaros depois da chuva |
| modal | B · `barra` NÍVEL: I 0–1 · II 2–3 · III 4–5 · IV 6–7 · V 8–9 | faixas |
| fato | leit-faixa-volume | Vol. I nos níveis 0 e 1 |

### T11 · tv também ensina
| campo | decisão | motivo |
|---|---|---|
| fala | Habilidade abaixo do nível três? Fita e TV também dão XP. | exemplo de apoio |
| lugar | canto 2: sofá em frente à TV `movel.appliances_television_01_0` | a outra fonte |
| luz | 8 h; luz da tela no rosto e sol fraco | sala de manhã |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `objeto.vhsbox2` | a fita |
| animação | `animacao.s_satchair` → `animacao.s_emoteclap` | assiste e gosta |
| animais | nenhum: sala | foco |
| objetos | TV, fitas, sofá `movel.furniture_seating_indoor_02_48`* | canto de TV |
| chão | tábuas e tapete da casa | interior |
| câmera | por trás do sofá, a tela legível | ponto de vista |
| transição | passagem: senta no sofá | continuidade |
| duração | 3,6 s | estimada; sai da voz |
| som | `jogo:TelevisionOn` | liga |
| modal | C · `cel` "ATÉ O NÍVEL 3" | limite |
| fato | leit-tv | 50 de XP enquanto abaixo do 3 |

### T12 · regra prática
| campo | decisão | motivo |
|---|---|---|
| fala | No volume um, leia pelo menos quarenta por cento antes de pegar no martelo. | imperativo |
| lugar | canto 3: bancada, livro na mão esquerda do quadro e martelo à direita | a escolha na ordem certa |
| luz | 17 h; sol a oeste; dourada; sombra longa | fim do dia |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `jogo:BookBrown` → `objeto.hammer` | primeiro um, depois o outro |
| animação | `animacao.s_read` → `animacao.s_hammer` | a regra encenada |
| animais | `animal.mouse` foge do barulho (`animacao.mouse_walk`) | graça curta |
| objetos | livro, martelo, `objeto.plank` | os dois itens |
| chão | tábuas com serragem | oficina |
| câmera | frontal, depois desce para as mãos | ordem visível |
| transição | passagem: vai do sofá à bancada | deslocamento |
| duração | 4,6 s | estimada; sai da voz |
| som | `som.jogo_b42_player_reading_book_page_flip_01_ogg`* e `som.casa_e_construcao_hammernail_wav`* | ler, depois bater |
| modal | C · `frase` "40% PRIMEIRO, MARTELO DEPOIS" | resumo |
| fato | livro-limiar | a regra |

### T13 · fecho
| campo | decisão | motivo |
|---|---|---|
| fala | Você lê tudo antes, ou já sai construindo? Manda pra quem largou o livro na metade. | pergunta curta e envio |
| lugar | canto 4: varanda, van ao fundo | despedida com a casa inteira |
| luz | 18 h 30; céu laranja e roxo; lampião `objeto.lantern_hurricane` na varanda | fim bonito |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `jogo:BookBrown` fechado | o livro acena junto |
| animação | `animacao.s_emotewavehi` | de frente |
| animais | `animal.raccoon` sai de baixo da van (`animacao.raccoon_walk`) | retorno do bicho da T6 |
| objetos | van, estante vista pela porta aberta, poças | tudo do vídeo |
| chão | tábuas da varanda | exterior |
| câmera | sobe da varanda ao telhado e à rua | R11 |
| transição | mistura contínua | mesma hora |
| duração | 4,8 s | estimada; sai da voz |
| som | grilos `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`* | noite chegando |
| modal | sem modal: a pergunta fica sozinha | nada disputa o envio |
| fato | nenhum | pergunta, sem dado do jogo |

## Voz (ElevenLabs)

[curioso] Leu trinta por cento do primeiro livro de Carpintaria? Você não ganhou nada.

[sério] Lido inteiro, ele triplica a sua XP de Carpintaria. Pela metade, é uma vez e meia. No primeiro volume, o bônus só começa em quarenta por cento. Antes disso o multiplicador fica abaixo de um, e o jogo ignora. Nos volumes maiores começa mais cedo: no quatro, já em dez por cento.

[calmo] Só que ler demora: o primeiro volume leva sete horas e vinte. E os cinco volumes juntos dão cinquenta horas de leitura. Cansou? Para e continua depois, até em outra cópia do mesmo livro. No escuro não lê. Uma lanterna acesa na mão resolve. E o volume tem que bater com o nível: o primeiro só serve até o nível um. Habilidade abaixo do nível três? Fita e TV também dão XP.

[confiante] No volume um, leia pelo menos quarenta por cento antes de pegar no martelo. Você lê tudo antes, ou já sai construindo? Manda pra quem largou o livro na metade.

## Cuidados
- "Não ganhou nada" é sobre o bônus: praticando, a XP normal continua.
- A tabela 40/30/20/10 vale para habilidades ×3 a ×16; Pontaria e Recarga começam bem mais tarde: não falar delas.
- Não repetir traços, óculos nem "sentado" na fala (EP19); os óculos ficam só no visual.
- Na T9, mostrar fita ou canal com fala de habilidade, sem prometer qual programa.
- A lombada e o nome do livro seguem `nomes-ptbr.md`: Carpintaria I: "Guia para Pregar".

## Precisa do ok do Jose
- **Cenário novo** "casa que virou biblioteca" (oficina e varanda com van somadas à `cenario.casaDentro`): preciso do seu ok.
- **Roupa de casa** (R4) contra o `CLAUDE.md` 4.3 (jaqueta verde fixa): escolher uma.
- O EP19 falou "metade das páginas, metade do bônus". Continua certo para o número do multiplicador, mas não vale abaixo de ×1. Se o EP19 ainda não saiu, ajustar a fala dele.
- Itens `*` ainda "a revisar" no catálogo: `movel.furniture_seating_indoor_02_0`, `movel.furniture_seating_indoor_02_48`, `movel.location_community_school_01_32`, `objeto.handtorchon`.
- Sons `*`: nenhum `som.*` está aprovado no catálogo hoje: `som.ambiente_e_clima_ambientinsidewindrain_ogg`, `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`, `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`, `som.ambiente_e_clima_ambientoutsidelightrainwoods_ogg`, `som.casa_e_construcao_hammernail_wav`, `som.jogo_b42_player_reading_book_page_flip_01_ogg`.
