---
ep: 58
tema: Livros de habilidade: quando o bônus começa
responsavel: bruno
status: aprovado
voz: ElevenLabs (Jhony Tygas, v4, estab. 50, sim. 75) com as pausas de cena; 73,5 s
nicho: Interior da casa
build: B42.22
fatos: [livro-limiar, livro-mult, livro-nivel, livro-exemplo, livro-parcial, livro-volumes, leit-tempo, livro-retoma, leit-escuro, xp-regras]
luz: noite de chuva dentro de casa (vela e lampião), uma manhã de sol pela janela e um fim de tarde; uma fonte declarada por cômodo
acao: ler sentado (animacao.s_read) e pôr em prática no martelo (animacao.s_hammer)
destaque: nível A em T0 (30% lido = bônus zero) e T9 (a marca dos 40%)
variacoes: movel.furniture_shelving_01_19, movel.furniture_shelving_01_44, objeto.candleground, objeto.lantern_hurricane
tomadas: aprovadas 18/12 (Bruno)
---

# EP58 — 30% lido é nada · ROTEIRO v2

Formato: `canal/processo/17-roteiro-profissional.md` e `canal/modelo-roteiro.md`. v1 (aprovada 17/12) em `versoes/ep58-livro-metade-roteiro-v1.md`. Nada foi montado nem renderizado: a tabela v2 espera o seu ok.

**Gancho:** "Leu trinta por cento do livro de Carpintaria? Bônus zero."
**Laço aberto (T2):** "O livro só liga num ponto exato. E não é a metade." Só fecha na T9.
**Virada (capa):** 30% LIDO = NADA.
**Regra prática:** no Volume I, passe dos 40% antes de pegar no martelo.

**Ângulo:** o EP19 (23/11) disse "metade das páginas, metade do bônus". Aqui o inédito vem do código: o multiplicador só vale acima de ×1, então o começo do livro não dá nada; e o progresso fica salvo.

**Curva de retenção** (tempos estimados, com a abertura de 2 s e pausas de 0,5 s dentro do bloco e 0,8 s entre blocos): 0,0 abertura · **2,0 gancho** (perda: bônus zero) · 6,3 a perda dita em XP · **11,3 laço aberto** ("ponto exato, não é a metade") · 16,3 o custo (220 páginas, 7 h 20) · 21,7 alívio (página salva) · 27,1 nova trava (escuro) · **32,8 re-gancho no meio** ("Agora o ponto") · 40,6 o porquê (abaixo de um, ignora) · **46,0 virada: o laço fecha** (40%) · 50,7 2ª surpresa (Vol. IV e V: 10%) · 55,3 regra prática · 60,3 pergunta + envio · **65,2 fim seco**.

## Falas na escada didática (19/12, Bruno)
Valem no lugar das falas das fichas abaixo (as cenas não mudam; uma fala por cena, na mesma ordem do `ep58.cfg.js`). Regra: `canal/processo/17-roteiro-profissional.md` seção 2b. Versão anterior: `versoes/ep58-livro-metade-antes-escada.md`.

| fala | degrau | texto |
|---|---|---|
| 0 | gancho | Leu trinta por cento do livro de Carpintaria? O bônus é zero. |
| 1 | gancho | Martelando, sua XP sai igual à de quem nunca abriu o livro. |
| 2 | fácil | Primeiro, o básico: o livro não dá nível, ele multiplica a XP que você ganha praticando. E esse bônus só liga num ponto exato, que não é a metade. |
| 3 | fácil | Pra ler o volume um inteiro, são duzentas e vinte páginas: sete horas e vinte de jogo. |
| 4 | fácil | Cansou no meio? Pode parar: as páginas lidas ficam salvas, até se você pegar outra cópia do livro. |
| 5 | fácil | E precisa de luz: no escuro, o jogo trava com "Muito escuro para ler." Um Lampião aceso na mão resolve. |
| 6 | médio | Agora, como o bônus é calculado. Lido inteiro, o volume um triplica a XP. |
| 7 | médio | Cada dez por cento lido vale um décimo disso. Com trinta, o bônus fica abaixo de um, e abaixo de um o jogo ignora. |
| 8 | extra | Então o detalhe é este: no volume um, o bônus só liga em quarenta por cento. |
| 9 | extra | Nos volumes mais altos é mais fácil: no quatro e no cinco, dez por cento já liga. |
| 10 | fecho | Resumindo: no volume um, passe dos quarenta antes de pegar no martelo. |
| 11 | fecho | Lê tudo antes ou sai martelando? Manda pra quem largou o livro no começo. |

**Voz (ElevenLabs), um parágrafo por degrau:**

[curioso] Leu trinta por cento do livro de Carpintaria? O bônus é zero.
[sério] Martelando, sua XP sai igual à de quem nunca abriu o livro.

[calmo] Primeiro, o básico: o livro não dá nível, ele multiplica a XP que você ganha praticando. E esse bônus só liga num ponto exato, que não é a metade.
Pra ler o volume um inteiro, são duzentas e vinte páginas: sete horas e vinte de jogo.
Cansou no meio? Pode parar: as páginas lidas ficam salvas, até se você pegar outra cópia do livro.
E precisa de luz: no escuro, o jogo trava com "Muito escuro para ler." Um Lampião aceso na mão resolve.

[sério] Agora, como o bônus é calculado. Lido inteiro, o volume um triplica a XP.
Cada dez por cento lido vale um décimo disso. Com trinta, o bônus fica abaixo de um, e abaixo de um o jogo ignora.

[confiante] Então o detalhe é este: no volume um, o bônus só liga em quarenta por cento.
Nos volumes mais altos é mais fácil: no quatro e no cinco, dez por cento já liga.

[confiante] Resumindo: no volume um, passe dos quarenta antes de pegar no martelo.
Lê tudo antes ou sai martelando? Manda pra quem largou o livro no começo.

## Mudanças v2 (por quê)
| tomada | o que mudou | número que justifica |
|---|---|---|
| todo o vídeo | 14 → 13 tomadas; ~60 s + pausas longas (~71 s) → **~59 s de fala, ~65 s de vídeo** | 51–65 s = faixa ótima: 75% assistido, 70% não pularam, 5,3 mil views (66–80 s: 72%/69%/4,5 mil) |
| todo o vídeo | toda tomada ≤ 5 s e com câmera própria; nenhuma ideia repetida | os que mais seguram (Fogo 98%, Abate 86%, Armadilhas 85%) têm 50–57 s e um dado novo por tomada |
| T0 | "Você não ganhou nada" → "Bônus zero": a perda em 2 palavras, dentro dos 2 s | regra de retenção 1 (gancho em 2 s); gancho de contradição/perda é o que vence nas 3 redes (análise 18/12) |
| T1 (nova) | a perda dita em XP: martelando, a XP sai igual à de quem nunca abriu o livro | segura a contradição viva; "não ganhou nada" sem esse dado soava falso (a XP normal continua) |
| T2 (nova) | **laço aberto**: "ponto exato, e não é a metade"; a resposta (40%) foi da 4ª para a 10ª fala | regra 2 (laço aberto) e regra 6 (melhor virada depois do meio): no v1 a resposta saía aos ~17 s e o resto do vídeo virava processo longo (Couro 135 s: 55%) |
| T1 e T2 da v1 (×3 e ×1,5 na abertura) | saem da abertura; ×3 vira uma tomada só depois do meio (T6), ×1,5 sai | dado do EP19 (2,8 mil YT); repetir no começo é o que faz pular |
| T3 | as falas "220 páginas" e "7 h 20" viram uma; "2 min por página" só no modal | regra 3 (juntar o que só ilustra) |
| T7 da v1 (5 volumes = 50 h) | cortada | número sem ganho prático; regra 3 |
| T10 da v1 (faixa do volume) | cortada | o EP19 já disse "livro acima do nível não funciona" |
| T11 da v1 (TV ensina) | cortada | assunto fora do laço: desvia antes da virada; vai para "Ideias para outros vídeos" |
| T4 e T5 | ordem trocada: página salva antes do escuro | segue a noite em ordem (19 h → 23 h) sem salto de hora |
| T6 (nova) | "Agora o ponto." abre o bloco da virada | re-gancho no meio (~33 s), onde a curva costuma cair |
| T7 e T8 | o porquê em duas falas curtas: cada 10% = um décimo; abaixo de um o jogo ignora | regra 3: cada fala um dado; nada de tabela lida |
| T10 | a tabela I 40 · II 30 · III 20 · IV 10 · V 10 só no modal; a fala diz só o que surpreende (IV e V já em 10%) | regra 8 (tabela em uma modal) |
| T12 | fecho em 4,9 s, "largou o livro **no começo**" (antes: "na metade", que dá ×1,5 e contradiz o vídeo) | regra 7 (fim seco); Livros = maior taxa de seguidores por view do IG (12,7 por mil, 47 seguidores): o envio vem da dica prática |
| voz | pausas sugeridas 0,5 s (dentro) e 0,8 s (entre blocos), contra 0,75/1,1 | mantém o vídeo em ~65 s, dentro da faixa ótima |

**O que ficou igual:** gancho (30% = nada), capa, ângulo do código, cenário `cenario.casaDentro` com os 4 cantos, roupa, ação-assinatura (ler → martelar), variações, IDs do catálogo, regra prática, pendências do Jose.

**Lugares:** **A casa que virou biblioteca** (cenário do roteiro, sobre `cenario.casaDentro`), com 4 cantos: (1) sala com a poltrona, a estante cheia e a janela com tábuas; (2) mesa de estudo com relógio; (3) oficina de marcenaria no cômodo ao lado; (4) varanda com a van-biblioteca `veiculo.car_stepvan-stepvan_library_1` parada na chuva.
**Elenco:** `PZ.SOBREVIVENTE`, sem mochila.
**Duração estimada:** ~59 s de fala, ~65 s de vídeo com a abertura de 2 s e as pausas; 13 tomadas. Os tempos finais saem da voz.
**Blocos:** 1 a perda (T0–T2) · 2 o custo de ler (T3–T5) · 3 o ponto exato (T6–T10) · 4 regra e fecho (T11–T12).

## Decupagem
### T0 · gancho na poltrona
| campo | decisão | motivo |
|---|---|---|
| fala | Leu trinta por cento do livro de Carpintaria? Bônus zero. | gancho: perda concreta em 2 s |
| lugar | canto 1: poltrona ao lado da estante, chuva na janela | o assunto no primeiro quadro |
| luz | 21 h; vela no móvel (`efeito.luz_vela`) e lampião; fora azul, chuva | noite aconchegante; rosto mais claro que o fundo |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `jogo:BookBrown` aberto | o livro de Carpintaria na mão |
| animação | `animacao.s_read` → fecha o livro e `animacao.s_emoteshrug` em "zero" | leu e não valeu |
| animais | nenhum: interior fechado | atenção no livro |
| objetos | `movel.furniture_shelving_01_19`, `movel.furniture_shelving_01_44`, `objeto.candleground` | estantes e a fonte de luz |
| chão | tábuas e tapete da casa | interior |
| câmera | começa na janela molhada vista de fora (≥ 1,5 s) → entra e fecha no livro em "zero" | R11; o movimento já é a mudança visual do gancho |
| transição | corte (da abertura) | lugar novo |
| duração | 3,8 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientinsidewindrain_ogg`* e `som.jogo_b42_player_reading_book_page_flip_01_ogg`* | chuva e página |
| modal | A · `barra` "30% LIDO" → carimbo "BÔNUS: ZERO" em "zero" | a surpresa no mesmo quadro |
| fato | livro-limiar | com 30% do Vol. I a XP é a normal |

### T1 · igual a quem nunca leu
| campo | decisão | motivo |
|---|---|---|
| fala | Martelando, sua XP sai igual à de quem nunca abriu o livro. | a perda em XP |
| lugar | canto 3: bancada de marcenaria, livro com marcador em 30% apoiado ao lado | onde a XP nasce |
| luz | 21 h 30; `objeto.lantern_hurricane` aceso na bancada; janela escura com chuva | mesma noite; a fonte é o lampião |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `objeto.hammer` | construir dá XP |
| animação | `animacao.s_hammer` | praticar é o que dá XP |
| animais | `animal.mouse` corre no rodapé (`animacao.mouse_walk`) | detalhe de casa velha; mexe o quadro |
| objetos | `objeto.plank`, `objeto.nails`, `jogo:BookBrown` com marcador, `objeto.lantern_hurricane` | o que ele constrói e o livro parado em 30% |
| chão | tábuas com serragem | oficina |
| câmera | lateral na altura da bancada → desliza até o livro com o marcador | martelo e livro no mesmo plano |
| transição | passagem: leva o livro da poltrona à bancada | o livro liga as tomadas |
| duração | 4,5 s | estimada; sai da voz |
| som | `som.casa_e_construcao_hammernail_wav`* por martelada | causa e efeito |
| modal | B · `cel` duas linhas iguais: "SEM LIVRO: XP normal" · "30% LIDO: XP normal" em "igual" | a perda vista em número |
| fato | livro-limiar, livro-exemplo | construir dá XP; com 30% a XP é a normal |

### T2 · o laço
| campo | decisão | motivo |
|---|---|---|
| fala | O livro só liga num ponto exato. E não é a metade. | abre a pergunta que só fecha na T9 |
| lugar | canto 2: mesa de estudo `movel.furniture_tables_high_01_13` | contar páginas |
| luz | 22 h; `objeto.candleground` acesa na mesa; resto escuro | a vela isola o livro |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `jogo:BookBrown` aberto no meio | o livro |
| animação | `animacao.s_read` sentado → `animacao.s_emoteno` em "não é a metade" | a negação de frente para a câmera |
| animais | nenhum: mesa | foco |
| objetos | cadeira `movel.furniture_seating_indoor_02_0`*, papel, `objeto.candleground` | canto de estudo |
| chão | tábuas e tapete da casa | interior |
| câmera | de cima, o livro aberto → sobe para o rosto em "não é a metade" | vista nova; o rosto entrega o "não" |
| transição | passagem: senta à mesa com o livro | continuidade |
| duração | 4,2 s | estimada; sai da voz |
| som | `som.jogo_b42_player_reading_book_page_flip_01_ogg`* | página |
| modal | C · `barra` 0–100% com "?" escondido; marca em 50% riscada em "não é a metade" | o laço em imagem, sem revelar o número |
| fato | livro-limiar | existe um limiar e não é 50% no Vol. I |

### T3 · o custo
| campo | decisão | motivo |
|---|---|---|
| fala | Até lá, você paga: duzentas e vinte páginas, sete horas e vinte de jogo. | o preço de chegar no ponto |
| lugar | canto 2: mesa de estudo com relógio `movel.location_community_school_01_32`* | ver o relógio |
| luz | 10 h → 18 h no dia seguinte: o sol atravessa a mesa, fica laranja; vela acende no fim | o tempo passa em luz (R3) |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `jogo:BookBrown` | lendo |
| animação | `animacao.s_read` → `animacao.s_yawn` | horas lendo |
| animais | `animal.mouse` atravessa a mesa em sombra | o tempo passando |
| objetos | pilha de páginas viradas crescendo, `objeto.candleground` | progresso visível |
| chão | tábuas e tapete da casa | interior |
| câmera | frontal fixa, lapso; o relógio gira | o tempo se lê sem mexer a câmera; a luz é a mudança |
| transição | corte: amanheceu | salto de hora declarado |
| duração | 4,9 s | estimada; sai da voz |
| som | `som.jogo_b42_player_reading_book_page_flip_01_ogg`* repetido | páginas |
| modal | B · `cel` "VOL. I: 220 PÁGINAS · 2 MIN CADA · 7 H 20" em "duzentas" | o custo em número; o "2 min" fica só na tela |
| fato | leit-tempo | Vol. I 220 páginas, 2 min cada, 7 h 20 |

### T4 · página salva
| campo | decisão | motivo |
|---|---|---|
| fala | Cansou? Pode parar: as páginas ficam salvas, até em outra cópia do livro. | alívio prático |
| lugar | canto 4: varanda e van-biblioteca na chuva | a outra cópia mora na van |
| luz | 19 h; céu chumbo; faróis da van e luz quente de dentro; `clima.chuvaChao` | a tomada mais climática |
| roupa | a mesma roupa, com `jogo:Jacket_Padded` por cima | chuva |
| mão | outro `jogo:BookBrown` | a segunda cópia |
| animação | `animacao.s_walk` até a van → `animacao.s_read` na porta | retoma onde parou |
| animais | `animal.raccoon` se abriga embaixo da van (`animacao.raccoon_idle`) | vida na chuva |
| objetos | `veiculo.car_stepvan-stepvan_library_1`, poças, caixas de livros | biblioteca sobre rodas |
| chão | asfalto molhado e tábuas da varanda | rua na chuva |
| câmera | aberto da rua → aproxima na porta lateral | lugar novo mostrado do alto (R11) |
| transição | passagem: levanta, abre a porta e sai | deslocamento |
| duração | 4,9 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidelightrainwoods_ogg`* | chuva lá fora |
| modal | C · `frase` "PÁGINA SALVA NO PERSONAGEM" em "salvas" | estado |
| fato | livro-retoma | por título, não por exemplar |

### T5 · no escuro
| campo | decisão | motivo |
|---|---|---|
| fala | No escuro, o jogo trava: "Muito escuro para ler." Lanterna acesa na mão resolve. | nova trava e a saída |
| lugar | canto 1: sala sem luz | o problema aparece |
| luz | 23 h; vela apaga; só o azul da chuva; depois o Lampião aceso na mão: luz amarela/laranja fraca e ampla, caindo com a distância (19/12, Bruno) | corte de luz com motivo |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `objeto.lantern_hurricane` no chão → Lampião na mão (model `Lantern_Hurricane_HandleUp` → `_HandleUpOn`, Prop1) | a solução (19/12: troca da lanterna pelo lampião) |
| animação | `animacao.s_read` → `animacao.s_emoteundecided` (cabeça e mão livre) → `animacao.s_lootlow` (pega do chão) → `animacao.s_read` com o braço do lampião parado | não enxerga, pega, acende, lê |
| animais | nenhum: escuro | silêncio |
| objetos | livro aberto no colo, vela apagada | o estado anterior |
| chão | tábuas e tapete da casa | interior |
| câmera | perto, do escuro para o facho no livro | a luz é o assunto e a mudança visual |
| transição | corte com motivo: a vela apaga | causa visível |
| duração | 4,9 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientinsidewindrain_ogg`* | chuva |
| modal | B · `cel` "Muito escuro para ler." (aviso do jogo) em "trava" | texto do jogo |
| fato | leit-escuro | luz abaixo de 0,43 bloqueia; luz na mão libera |

### T6 · agora o ponto
| campo | decisão | motivo |
|---|---|---|
| fala | Agora o ponto. Inteiro, o volume um triplica a XP. | re-gancho do meio + a base da conta |
| lugar | canto 3: bancada de marcenaria | onde a XP nasce |
| luz | 9 h; sol a leste pela janela; clara; sombra média | manhã seguinte, depois da chuva |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `objeto.hammer` | construir dá XP |
| animação | `animacao.s_hammer` | praticar é o que o livro multiplica |
| animais | nenhum: bancada | conta limpa |
| objetos | `objeto.plank`, `objeto.nails`, móvel pronto ao lado | o que ele constrói |
| chão | tábuas com serragem | oficina |
| câmera | aberto da oficina em "Agora o ponto" → fecha no martelo em "triplica" | R11: lugar novo do alto, perto só na ação |
| transição | corte: amanheceu | salto de hora declarado |
| duração | 3,4 s | estimada; sai da voz |
| som | `som.casa_e_construcao_hammernail_wav`* por martelada | causa e efeito |
| modal | B · `cel` "VOL. I INTEIRO: XP ×3" em "triplica" | número único |
| fato | livro-mult, livro-nivel | ×3 sobre a XP de praticar |

### T7 · um décimo
| campo | decisão | motivo |
|---|---|---|
| fala | Cada dez por cento lido vale um décimo disso. | a regra da conta |
| lugar | canto 2: mesa de estudo, livro aberto | contar páginas |
| luz | 10 h; sol pela janela; branca | mesma manhã |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `jogo:BookBrown` | o livro da conta |
| animação | `animacao.s_read` sentado, virando página | a conta anda com a leitura |
| animais | nenhum: mesa | foco |
| objetos | livro com 10 marcadores coloridos na lateral, cadeira `movel.furniture_seating_indoor_02_0`* | os décimos em objeto |
| chão | tábuas e tapete da casa | interior |
| câmera | de cima, os marcadores em fila | vista nova, a fila lê como escala |
| transição | passagem: leva o livro da bancada à mesa | o livro liga as tomadas |
| duração | 3,4 s | estimada; sai da voz |
| som | `som.jogo_b42_player_reading_book_page_flip_01_ogg`* | página |
| modal | B · `barra` 10 fatias acendendo uma a uma, "10% = 1/10 do ×3" | escala sem ler tabela |
| fato | livro-parcial | cada 10% das páginas = 10% do multiplicador |

### T8 · abaixo de um
| campo | decisão | motivo |
|---|---|---|
| fala | Com trinta, fica abaixo de um, e abaixo de um o jogo ignora. | o porquê do gancho |
| lugar | canto 2: mesa de estudo, frente | mesmo canto, assunto novo |
| luz | 10 h; sol pela janela | mesma manhã |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `jogo:BookBrown` | o livro da conta |
| animação | `animacao.s_emoteshrug` diante da conta | ignorado |
| animais | nenhum: mesa | foco |
| objetos | livro com 3 marcadores, `objeto.candleground` apagada | os 30% |
| chão | tábuas e tapete da casa | interior |
| câmera | frontal na mesa, rosto e livro | muda o eixo; ler a reação com a conta no modal |
| transição | corte para a frente da mesa | mesmo canto, assunto novo |
| duração | 4,9 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* fraca | manhã depois da chuva |
| modal | B · `barra` linha "×1": 3 fatias acesas ficam abaixo da linha e apagam em "ignora" | acima de ×1 vale, abaixo não |
| fato | livro-limiar, xp-regras | o livro só entra na conta se o multiplicador for maior que 1 |

### T9 · a marca dos 40
| campo | decisão | motivo |
|---|---|---|
| fala | No volume um, o bônus só liga em quarenta por cento. | a virada: o laço da T2 fecha |
| lugar | canto 1: poltrona junto da janela, raio de sol no livro | volta ao lugar do gancho, agora de dia |
| luz | 10 h 30; sol entre as tábuas da janela; dourada | o livro dentro do clarão |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `jogo:BookBrown` | o livro |
| animação | `animacao.s_read` sentado → `animacao.s_emoteyes` ao cruzar a marca | a virada acontece |
| animais | `animal.hen-leghorn` vista pela janela | manhã; mexe o fundo |
| objetos | `movel.furniture_shelving_01_19`, `movel.furniture_shelving_01_44` | as estantes do gancho |
| chão | tábuas e tapete da casa | interior |
| câmera | close nas páginas; a barra enche até 40% → sobe ao rosto | o número no quadro, depois a reação |
| transição | passagem: levanta da mesa e senta na poltrona | deslocamento |
| duração | 4,2 s | estimada; sai da voz |
| som | `som.jogo_b42_player_reading_book_page_flip_01_ogg`* e estalo da barra na marca | página e virada no mesmo quadro |
| modal | A · `barra` 0–100%: o "?" da T2 vira 40%; antes cinza, depois acesa "×1,2" | a regra em imagem; fecha o laço |
| fato | livro-limiar | Vol. I liga em 40% (×1,2) |

### T10 · volumes maiores
| campo | decisão | motivo |
|---|---|---|
| fala | Nos volumes quatro e cinco, dez por cento já liga. | 2ª surpresa |
| lugar | canto 1: estante com os cinco volumes em fila | os volumes à vista |
| luz | 10 h 40; sol na lombada | mesmo dia |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `jogo:BookBrown` puxado da estante | escolher o volume |
| animação | `animacao.s_lootlow` pegando na estante | ação real |
| animais | nenhum: estante | foco |
| objetos | 5 livros em fila, `movel.furniture_shelving_01_19` | um por volume |
| chão | tábuas e tapete da casa | interior |
| câmera | travelling pela fila de livros, para no IV e no V | movimento novo |
| transição | mistura: levanta e vai à estante | continuidade |
| duração | 3,8 s | estimada; sai da voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* fraca | manhã |
| modal | B · `cel` única: LIGA EM I 40% · II 30% · III 20% · IV 10% · V 10%; IV e V acendem em "dez" | tabela inteira na tela, fala só o que surpreende |
| fato | livro-limiar, livro-volumes | 5 volumes; IV e V já nos 10% |

### T11 · regra prática
| campo | decisão | motivo |
|---|---|---|
| fala | Então, no volume um, passe dos quarenta antes de pegar no martelo. | imperativo |
| lugar | canto 3: bancada, livro na mão esquerda do quadro e martelo à direita | a escolha na ordem certa |
| luz | 17 h; sol a oeste; dourada; sombra longa | fim do dia |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `jogo:BookBrown` → `objeto.hammer` | primeiro um, depois o outro |
| animação | `animacao.s_read` → `animacao.s_hammer` | a regra encenada |
| animais | `animal.mouse` foge do barulho (`animacao.mouse_walk`) | graça curta |
| objetos | livro, martelo, `objeto.plank` | os dois itens |
| chão | tábuas com serragem | oficina |
| câmera | frontal, depois desce para as mãos | ordem visível |
| transição | corte: fim da tarde | salto de hora declarado |
| duração | 4,5 s | estimada; sai da voz |
| som | `som.jogo_b42_player_reading_book_page_flip_01_ogg`* e `som.casa_e_construcao_hammernail_wav`* | ler, depois bater |
| modal | C · `frase` "40% PRIMEIRO, MARTELO DEPOIS" | resumo |
| fato | livro-limiar | a regra |

### T12 · fecho
| campo | decisão | motivo |
|---|---|---|
| fala | Lê tudo antes ou sai martelando? Manda pra quem largou o livro no começo. | pergunta curta e envio |
| lugar | canto 4: varanda, van ao fundo | despedida com a casa inteira |
| luz | 18 h 30; céu laranja e roxo; lampião `objeto.lantern_hurricane` na varanda | fim bonito |
| roupa | `jogo:Jumper_VNeck`, `jogo:Trousers_Denim`, `jogo:Shoes_Brown`, `jogo:Glasses_Reading` | roupa de casa e leitura (R4) |
| mão | `jogo:BookBrown` fechado | o livro acena junto |
| animação | `animacao.s_emotewavehi` | de frente |
| animais | `animal.raccoon` sai de baixo da van (`animacao.raccoon_walk`) | retorno do bicho da T4 |
| objetos | van, estante vista pela porta aberta, poças | tudo do vídeo |
| chão | tábuas da varanda | exterior |
| câmera | sobe da varanda ao telhado e à rua | R11 |
| transição | passagem: sai pela porta da oficina | deslocamento |
| duração | 4,9 s | estimada; sai da voz |
| som | grilos `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`* | noite chegando |
| modal | sem modal: a pergunta fica sozinha | nada disputa o envio |
| fato | nenhum: pergunta, sem dado do jogo | fim seco |

## Voz (ElevenLabs)

[curioso] Leu trinta por cento do livro de Carpintaria? Bônus zero. [sério] Martelando, sua XP sai igual à de quem nunca abriu o livro. O livro só liga num ponto exato. E não é a metade.

[calmo] Até lá, você paga: duzentas e vinte páginas, sete horas e vinte de jogo. Cansou? Pode parar: as páginas ficam salvas, até em outra cópia do livro. No escuro, o jogo trava: "Muito escuro para ler." Lanterna acesa na mão resolve.

[sério] Agora o ponto. Inteiro, o volume um triplica a XP. Cada dez por cento vale um décimo: com trinta, fica abaixo de um, e o jogo ignora. [confiante] No volume um, o bônus só liga em quarenta por cento. Nos volumes quatro e cinco, dez por cento já liga.

[confiante] Então, no volume um, passe dos quarenta antes de pegar no martelo. Lê tudo antes ou sai martelando? Manda pra quem largou o livro no começo.

## Cuidados
- "Bônus zero" é sobre o bônus: praticando, a XP normal continua (a T1 diz isso).
- A tabela 40/30/20/10 vale para habilidades ×3 a ×16; Pontaria e Recarga começam bem mais tarde: não falar delas.
- Não repetir traços, óculos, "sentado", ×5/×8/×12/×16 nem faixa de nível na fala (EP19); os óculos ficam só no visual.
- O "×0,9" dos 30% não aparece na fala nem no modal enquanto não estiver escrito na linha `livro-limiar` (ver "Precisa validar"): a T8 mostra só "abaixo de ×1".
- A lombada e o nome do livro seguem `nomes-ptbr.md`: Carpintaria I: "Guia para Pregar".
- Laço: o número 40 não aparece em fala, modal ou capa antes da T9 (a capa "30% LIDO = NADA" não entrega o 40).

## Precisa validar (não usado até confirmar)
- `×0,9` com 30% do Vol. I: hoje é conta (30% de ×3) sobre `livro-parcial`; a linha `livro-limiar` só diz "XP normal". Escrever o valor nela para poder mostrar.
- Tempo até os 40% do Vol. I (88 páginas, 2 h 56 de jogo): conta sobre `leit-tempo`, não está na tabela. Seria uma regra prática mais forte ("3 horas de leitura antes do martelo"); só entra validado.

## Ideias para outros vídeos
- TV e fitas dão XP só até o nível 3 (`leit-tv`, `xp-midia`): saiu do EP58 por fugir do laço.
- Os 5 volumes somam 50 h de leitura (`leit-tempo`).

## Precisa do ok do Jose
- **Cenário novo** "casa que virou biblioteca" (oficina e varanda com van somadas à `cenario.casaDentro`): preciso do seu ok.
- **Roupa de casa** (R4) contra o `CLAUDE.md` 4.3 (jaqueta verde fixa): escolher uma.
- O EP19 falou "metade das páginas, metade do bônus". Continua certo para o número do multiplicador, mas não vale abaixo de ×1. Se o EP19 ainda não saiu, ajustar a fala dele.
- Itens `*` ainda "a revisar" no catálogo: `movel.furniture_seating_indoor_02_0`, `movel.location_community_school_01_32`, `objeto.handtorchon`.
- Sons `*`: nenhum `som.*` está aprovado no catálogo hoje: `som.ambiente_e_clima_ambientinsidewindrain_ogg`, `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`, `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`, `som.ambiente_e_clima_ambientoutsidelightrainwoods_ogg`, `som.casa_e_construcao_hammernail_wav`, `som.jogo_b42_player_reading_book_page_flip_01_ogg`.

## Decisões do Bruno (18/12, pelos números)
- Pausas 0,4 s dentro do bloco e 0,7 s entre blocos, 0 depois da última fala (`pausas` no `projeto/ep58.ep.json`). Antes 0,5/0,8: a 1ª prévia saiu com 68,6 s, acima da faixa 51–65 s.
- Corte (18/12, 2ª prévia): T7 e T8 viram uma fala só ("Cada dez por cento vale um décimo: com trinta, fica abaixo de um, e o jogo ignora."), mesma mesa, a câmera fecha no livro e abre no "ignora". Por quê: com as pausas novas o vídeo ainda passava de 65 s; as duas falas eram o mesmo porquê. As tomadas seguintes viram T8–T11 no `ep.json`/cfg/js (a tabela de tomadas acima segue com a numeração da v2).
- Fracos corrigidos: martelo na tábua (clipe de bancada `s_idlehammer_surface`, personagem mais perto), lanterna apontada para a frente, plano aberto da T6 com a bancada acima do modal, câmera fechada no livro (T7) e nos livros da estante (T10 da v2).
- T4 fica na varanda com a van (exterior): troca de lugar a cada poucos segundos segura a retenção num tema parado como leitura.

## Autorrevisão 18/12
Pelos portões de `canal/qualidade-de-take.md` §6 (quadros-chave pelo `__seek`, sem render) e `canal/checklist-producao.md` item 3. Numeração da v2 (no código, T7+T8 = cena 7; T9–T12 = cenas 8–11). Texto, falas e ordem das tomadas não mudaram.
`inspect.mjs`: **36 → 0 avisos**.

| tomada | portão / regra | resultado |
|---|---|---|
| todas | 7 · ritmo ("nada novo há 3 s", 11 avisos) | o `inspect.mjs` não via as modais `Q.bloco` (sem classe; padrão desde o EP49): agora conta. Sobraram 3 trechos parados de verdade, corrigidos com troca real (T1, T7/T8, T12 abaixo) |
| abertura | 7 · 4 de direção de sprite, 9 objetos a 0,3 s, personagem fora do quadro a 1,7 s | eram da abertura fixa "Noite na mata" (aprovada 14/12, igual em todo vídeo): a inspeção deixa a abertura de fora (`EP.OFF`); a folha de ações e a luz usavam 1,3 s fixo e agora usam o `EP.OFF` |
| T0 | 1 · luz / R11 / decupagem (câmera) | abria no alto da casa sem chuva; agora abre na janela com tábuas da sala, com a chuva caindo lá fora (≥ 1,5 s), e desce até a poltrona |
| T0, T9 | 2 · R9 / 4.7 (pernas ao sentar) | poltronas de couro da sala viram o modelo 3D do jogo (`furniture_seating_indoor_02_45`, m3d); a caixa projetada do sprite entortava as pernas sentado |
| T0, T5 | 2 · objeto | lampião da sala no tapete (3 cm), não a 4,5 cm; vela dentro do tampo medido da estante 3D |
| T1, T6, T11 | 2 · objeto flutuando | lampião, pregos e livro estavam no ar ao lado da bancada (tampo medido: 0,54 × 1,0 m): agora dentro do tampo |
| T1 | 3 · animal / R10 | o rato corria atrás da modal (invisível): agora corre no chão ao lado dele, de lado, acima da faixa das modais |
| T1 | 5 · modal / ritmo | células na ordem da fala: "30% LIDO" em "sua XP", "=" em "igual", "SEM LIVRO" em "nunca" (antes as duas juntas e 2,9 s sem nada novo) |
| T2, T3, T7, T8 | 2 · R9 | cadeira da mesa de estudo = modelo 3D do jogo (`furniture_seating_indoor_01_56`, m3d); o sprite cobria as pernas |
| T4 | 2 · porta no caminho (regra nova 18/12) | ele sai pela porta da sala: a porta entra aberta com o desenho aberto do jogo (`fixtures_doors_01_6`); antes ficava fechada |
| todas | regras novas 18/12 (PR #351) | sol baixo: câmera isométrica de lado, ninguém anda contra o sol (T11, T12) · bicho de fundo: guaxinim parado (T4) e andando com destino (T12), rato só correndo com trajeto · cabeçalho do bloco entra ≤ 4 quadros antes do 1º elemento em todas as modais (`b()` do cfg) |
| T5 | som | `lightswitch` na palavra "Lanterna" (3,35 s; antes 2,6 s, antes da lanterna acender) |
| T7/T8 | 5 · modal / ritmo | "COM 30% · MENOS DE ×1" entra em "trinta" (antes em "abaixo": 3,9 s sem nada novo) |
| T10 | 2 · R9 / R10 / R11 | as estantes da variação (`_19`, `_44`) viram 3D; os 5 volumes ficam em pé, lombada para a câmera, em fila em cima da estante baixa (deitados liam como um livro só); câmera em plano médio com ele e a fila no meio do quadro, fora dos botões do app |
| T11 | 4 · transição (3a) | nada de troca seca livro→martelo: lê, pousa o livro no tampo (`s_lootmid`), pega o martelo que estava na bancada (`s_lootmid`) e martela; rato foge no quadro; marteladas no som em 3,95 s e 4,5 s (antes caíam antes de ele martelar) |
| T12 | 5 · ritmo | sem modal (decupagem); a 2ª linha do título entra em "Manda" (antes junto da 1ª: 3,9 s sem nada novo no fim) |
| T3, T4, T6 | 1–6, 8 | ok: luz do dia move sol e vela (T3), van e guaxinim legíveis (T4), aberto da oficina ≥ 1,5 s (T6) |
| cabeçalho | 6 · identidade | ok: `luz`, `acao`, `destaque` (A em T0 e T9) e `variacoes` (as 2 estantes, vela e lampião em cena) |

### Ângulo e cenário (18/12, pedido do Bruno: vídeo mais intuitivo)
Quadro do meio de cada tomada: (a) o que a fala cita está no quadro e no centro, sem parede ou móvel tapando; (b) o cenário faz sentido para a atividade; (c) a ação de lado ou 3/4, com mão e alvo à vista; (d) quem não joga entende só olhando.

| tomada | ângulo/cenário |
|---|---|
| T0 | corrigido: ele lendo na poltrona e a janela com tábuas logo atrás já no 1º quadro, acima da modal; a chuva cai lá fora, a oeste (antes ele só entrava no último segundo) |
| T1 | corrigido: o rato atravessa o chão claro atrás dele, no meio do quadro e acima das modais, com sombra no chão (antes sumia no escuro atrás da bancada) |
| T2 | corrigido: o "não" do jogo (`s_emoteno`) só na cabeça; os braços seguem lendo e o livro fica parado (antes o tronco inteiro sacudia o livro) |
| T3 | ok: mesa, livro e relógio no centro; a luz conta as horas |
| T4 | corrigido: ele sai da porta no 1º quadro, com a van no mesmo quadro; a parede W da casa e a ponta da parede do quarto entram cortadas baixas, como o jogo faz com a parede na frente de quem está atrás dela (antes a parede tapava a metade de baixo) |
| T5 | ok em parte: sala no escuro, a vela apaga e a lanterna acende na mão dele; ver "fraco" (sem livro na mão no fim) |
| T6 | ok: aberto da oficina e depois o martelo; ver "fraco" (a cama do quarto) |
| T7/T8 | ok: livro aberto de cima, depois o rosto |
| T9 | corrigido: a câmera começa mais alta enquanto ele senta (a cabeça encostava no título) |
| T10 | corrigido: ele fica ao lado da estante baixa, de perfil; pega o volume V na altura do tampo (`s_lootmid`) e o volume sai da fila para a mão (antes ficava de costas, agachado na prateleira de baixo e cortado na borda) |
| T11 | corrigido: o rato foge pelo chão atrás dele, à vista (antes passava pequeno, na borda da bancada) |
| T12 | corrigido: parede W cortada baixa (como na T4); ele e a van inteiros no quadro (antes a parede ocupava a metade de baixo) |

**O que ficou fraco**
- T0: as tábuas fecham a janela; a chuva lá fora quase não aparece atrás dela.
- T6: a bancada fica no quarto da casa, com a cama no plano aberto (cenário travado, `casaDentro`).
- T5 e T9: o livro vermelho e as garrafas do chão da sala (loot do `casaDentro`) podem parecer o livro dele.
- T5: no fim ele está de pé com a lanterna acesa, mas sem o livro: "resolve" fica sem a leitura na imagem.
- T10: as mãos passam por cima da cômoda (sprite) até a fila da estante baixa ao lado.
- Rato da T1 e da T11: legível no meio do quadro, mas pequeno (tamanho do jogo) e por 1 a 2 s.

## Revisão 19/12 (Bruno)
- 01 s: textura da poltrona nítida (cinza do sprite trocado pelo couro do próprio sprite).
- 07 s / 45 s: luz do mapa nos pisos instanciados corrigida (`luzmapa.js`: lia a luz da origem da cena); lanterna da T5 sai da mão dele, apontando para onde ele olha.
- 13 s: mesa de lado (girada 90°); vela em pé.
- 32 s: grama sem as diagonais (sorteio); camisa xadrez do jogo no lugar do suéter (a malha do suéter tem furos) e jaqueta com o capuz abaixado.
- 50 s: oficina com caixa de ferramentas, toras, tábuas, marreta, pé de cabra e caixa de pregos; ele parado fora da bancada.
- Fim: rua, calçada, postes, árvores, moitas e carro na entrada.

## Revisão 19/12, 2ª rodada (Bruno)
- Leitura (`s_read`) a 0,3 da velocidade (respiração lenta, como o aprovado "sentado lendo").
- Lanterna como no jogo (model `HandTorchOn`: malha HandTorch + textura HandTorchON, ~26 cm, no Prop1), apontada para a frente; na fala 5 ele vira de lado e lê com a lanterna no livro.
- Luz: as 3 luzes antigas do `engine.js` (só acendiam modelo 3D, nunca sprite) ficam apagadas sempre que a grade de luz (`luzmapa.js`) está ligada → cenário, personagem e objetos reagem igual.

## Final (20/12, Bruno)
- Prévia aprovada pelo Bruno ao pedir o final com a voz real do ElevenLabs (20/12). Voz cortada fala a fala com as pausas do `ep.json` (`audio/n58.tempos.txt`, original em `audio/n58_elevenlabs_original.mp3`); golpes do martelo e acender do lampião ressincronizados aos tempos novos. Capa v5 no grupo PACIÊNCIA (aguarda ok do Jose).
