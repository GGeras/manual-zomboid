---
ep: 65
tema: Pratos que você monta (sopa, ensopado, salada)
responsavel: bruno
status: aprovado
nicho: Interior da casa
build: B42.22
fatos: [prato-repetido, ted-tri-limiar, cozinha-panela, cozinha-ensopado-aceita, prato-menu, prato-variedade, prato-limite-nivel, prato-xp, tri-acoes-lentas, prato-cozido-fome, prato-maximos, cozinha-fogo-sem-luz, prato-tempero, leit-humor-ranking, cozinha-nivel-nutricao, prato-queimado-humor]
luz: anoitecer de inverno na cozinha (17 h 48 → 19 h 18), depois do pôr do sol; Lampião (Aceso) na mesa e Fogão Antigo a lenha aceso
estacao: inverno
acao: cozinhar no fogão a lenha (`Fill_container_tap:pot` na pia → `Loot:high` com a lata sobre a panela), sem luta
destaque: nível A em T0 (seis milhos → Triste, vermelho) e T7 (Culinária 0: o quinto piora, vermelho-tomate)
variacoes: objeto.cookingpotsoup_ground, objeto.canopencorn, objeto.canopenpeas, movel.appliances_cooking_01_17
tomadas: aprovadas 24/12 (revisor)
---

# EP65 — O ensopado que deixa triste · ROTEIRO v2

**Gancho:** "Seis latas de milho no ensopado. Você comeu tudo e ficou mais triste. Por quê?"
**Virada (capa):** PARE NO / 3º INGREDIENTE
**Regra prática:** varie os ingredientes e, com Culinária zero, pare no terceiro.
**Duração (voz real, ElevenLabs):** 184 palavras, cerca de 75 s com as pausas.

**O que mudou da v1 (24/12):** o Sal saiu inteiro (era dica extra; foi para "Ideias"); a T6 virou duas falas (T6 e T7); entrou o caminho do menu (Criar Ensopado) e o porquê de o limite passar (cozinhar treina a Culinária); a luta na rua saiu e o vídeo fica na cozinha; o fogão agora é a lenha, que combina com o lampião; o nível A da virada é a T7. Versão anterior: `versoes/ep65-pratos-evoluidos-roteiro-v1.md`.

## Por que este ângulo
- **Já dito:** EP14 (onde cozinhar, carne crua, seis ingredientes, queimada, podre), EP25 (ensopado tira tristeza), EP26 (cozida rende mais). O limite de seis volta só como base de iniciante (T1).
- **Novo, do código:** o humor do prato não é fixo. Cada ingrediente diferente tira 5 de tristeza, o repetido põe, e com Culinária zero o quarto já não ajuda. Contraria o que o jogador acha ("quanto mais, melhor").
- **Diferença do EP25:** lá, "ensopado tira tristeza". Aqui, quando ele tira e quando ele põe: o valor do arquivo é zerado ao montar o prato.
- **Fora daqui:** veneno no prato é do EP64; comida estragando é do EP66.

## Contas (conferidas em 24/12 no código, B42.22 Steam 26486631, `EvolvedRecipe.addItem`)
- Cada ingrediente: tristeza muda em −(5 − 5 × repetições), com teto de +25. Repetições = iguais que já estão no prato; se (total no prato − 2) passa do nível, soma (total − 2 − nível × 3).
- **Seis milhos:** −5, −5, 0, +15, +25, +25 → +25 (também nos níveis altos).
- **Diferentes, Culinária 0:** −5, −10, −15, −15, −10, 0 → o 4º não ajuda, o 5º devolve 5.
- **Diferentes, Culinária 3 ou mais:** −5 cada, até −30.
- **Níveis 1 e 2:** conta irregular no código; a voz fala só do zero e do três.
- Triste aparece acima de 20 de tristeza (`ted-tri-limiar`).

- **Talher:** com Colher ou Garfo a tristeza que a comida põe vale 0,75 (18,75: não chega a Triste). Por isso ele come direto da panela, que no jogo não usa talher (`tri-talher`).
- Triste deixa as ações com barra mais lentas (`tri-acoes-lentas`).

## Curva de retenção
Segundos medidos na voz real, com a abertura "Noite na mata" em 0–2 s.

| s | o que prende |
|---|---|
| 2 | **gancho**: comeu tudo e ficou mais triste. Por quê? |
| 8 | o que é e quanto cabe |
| 14 | como começar no jogo |
| 22 | diferente tira tristeza |
| 27 | o problema: repetir |
| 33 | **paga o gancho**: seis milhos dão 25 |
| 41 | **VIRADA**: variar também tem limite |
| 47 | o quarto não ajuda, o quinto devolve |
| 53 | o que fazer: três e pare |
| 59 | por que vale treinar |
| 65 | a regra em uma frase |
| 70 | a pergunta e o envio |

## Identidade
| item | EP65 |
|---|---|
| paleta | parede verde-clara, luz quente de lampião e fogo, azul escuro na janela; destaque vermelho-tomate `#E5482F` |
| luz | anoitecer de inverno, já depois do pôr do sol; Lampião na mesa e fogão a lenha |
| câmera | perto na panela e na bancada, do alto na pia e na mesa; começa e termina na mesma mesa |
| ação-assinatura | cozinhar no fogão, um ingrediente por vez |
| objeto-símbolo | a Lata de Milho (Aberta): seis no gancho, uma no fim |
| roupa | por cenário (P20): suéter, avental branco, calça verde-oliva e sapato marrom; igual no vídeo inteiro |
| difere do vizinho | EP64 é mata aberta, manhã de neblina e roxo; EP66 é cozinha ao meio-dia de verão, em outra casa (`casaSuburbio`), com a geladeira. EP46 usou esta cozinha de dia |

## Elenco do catálogo
Conferido em 24/12 no `catalogo.json` e no mapa `casaDentro.cena.json`. Item com `*` ainda não foi aprovado na Central; entra listado nas pendências.

| tipo | id | função |
|---|---|---|
| personagem | `personagem.sobrevivente` | protagonista |
| cenário | `cenario.casaDentro`* | cozinha do nicho Interior da casa, com fogão, pia, bancadas e estante rearrumados no episódio |
| móvel | `movel.appliances_cooking_01_17`* | Fogão Antigo: no jogo é lareira de lenha (`IsoFireplace`, recipiente `woodstove`), funciona sem energia |
| móvel | `movel.fixtures_counters_01_45`, `movel.fixtures_sinks_01_22`*, `movel.furniture_tables_high_01_8`, `movel.furniture_shelving_01_26`* | bancada, pia, mesa e estante |
| objeto | `objeto.canopencorn`*, `objeto.canopenpeas`*, `objeto.canopentomatoes`*, `objeto.canopencarrots`*, `objeto.canopenpotatoes`*, `objeto.cabbage_ground` | os ingredientes |
| objeto | `objeto.canclosedcorn`*, `objeto.canclosedpeas`*, `objeto.canclosedtomatoes`*, `objeto.canclosedchilli`*, `objeto.canclosedsoup`* | latas da estante |
| objeto | `objeto.cookingpotground`*, `objeto.cookingpotsoup_ground`*, `objeto.bowlsoup_ground`*, `objeto.knife` | panela cheia e vazia, tigela e faca |
| objeto | `objeto.lantern_hurricane`* | Lampião (Aceso) na mesa |
| animação | `animacao.s_idledrinkcookingpot`*, `animacao.s_idleslicingfood_surface`, `animacao.s_lootmid`, `animacao.s_loothigh` | comer, cortar, pousar, abrir a torneira e pôr na panela |
| animação | `animacao.s_emoteno`, `animacao.s_emotestop`, `animacao.s_emotethumbsdown`, `animacao.s_emoteshrug`, `animacao.s_emoteshiftweight`, `animacao.s_emoteundecided`, `animacao.s_emoteyes`, `animacao.s_emotewavehi` | reações |
| zumbi | `zumbi.traje_postal_m`* | passa fora da janela em T0 e T11 |
| som | `som.itens_e_comida_pz_eating_wav`*, `som.itens_e_comida_pz_foodslicing_wav`*, `som.itens_e_comida_pz_getwater_wav`*, `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`*, `som.jogo_b42_player_cooking_add_item_in_recipe_02_ogg`*, `som.jogo_b42_player_cooking_boiling_ogg`*, `som.ambiente_e_clima_campfire_wav`* | comer, cortar, água, ingrediente, fervura e lenha |

## Modais
Só `Q.bloco`, com cada peça na palavra da voz. Nível A em T0 e T7; o resto é B. Detalhe na linha `modal` de cada ficha.

## Decupagem

### T0 · gancho · seis milhos e mais triste
| campo | decisão | motivo |
|---|---|---|
| fala | Seis latas de milho no ensopado. Você comeu tudo e ficou mais triste. Por quê? | contradição com número no 1º segundo e a pergunta que o vídeo responde |
| lugar | `cenario.casaDentro`*, mesa@17.2,6 | o prato e as seis latas no mesmo quadro |
| luz | 17 h 48 → 17 h 51; depois do pôr do sol de inverno (17 h 11), azul escuro na janela; Lampião (Aceso) na mesa e Fogão Antigo a lenha aceso, luz quente | a hora só avança; as duas fontes ficam acesas o vídeo inteiro |
| roupa | suéter de gola redonda, avental branco, calça verde-oliva e sapato marrom, com respingo de comida no avental; sem chapéu, sem luva, sem mochila | roupa por cenário (P20): cozinha no inverno; igual no vídeo inteiro |
| mão | Panela de Ensopado nas duas mãos (malha na direita) até "ficou", quando desce a panela vazia pelas duas alças até a mesa; sem talher, que no jogo reduziria a tristeza (`tri-talher`) | o item da mão é o da fala |
| animação | `Eat:pot` → `Loot` em "ficou": pousa a panela vazia → `Emote:shrug` em "Por quê?" | come o ensopado inteiro direto da panela, como o jogo faz, pousa a panela vazia e dá de ombros na pergunta |
| animais | nenhum bicho; um zumbi passa andando do lado de fora da janela, a mais de 3 m dele | nada disputa a ação |
| objetos | `movel.furniture_tables_high_01_8` cozinha@18,6; `objeto.cookingpotground` mesa@17.74,5.79 (entra ao pousar); `objeto.canopencorn` mesa@18.25,5.8 (aberta e vazia), mesa@18.42,5.8 (aberta e vazia), mesa@18.59,5.8 (aberta e vazia), mesa@18.25,6.15 (aberta e vazia), mesa@18.42,6.15 (aberta e vazia), mesa@18.59,6.15 (aberta e vazia); `objeto.lantern_hurricane` mesa@18.58,5.68 (aceso); `movel.appliances_cooking_01_17` parede@17,3 (a lenha, aceso); `objeto.cabbage_ground` bancada@19.43,3 (continua no lugar); `objeto.steak` bancada@19.66,3.04 (continua no lugar); `objeto.sausage_ground` bancada@19.86,3.09 (continua no lugar); `objeto.carrots_ground` bancada@19.86,2.96 (continua no lugar); `objeto.onion_ground` bancada@19.7,2.84 (continua no lugar); `objeto.tomato_ground` bancada@20.17,2.8 (continua no lugar); `objeto.bellpepper_ground` bancada@19.87,2.79 (continua no lugar); `objeto.broccoli_ground` bancada@20.03,2.81 (continua no lugar); `objeto.fishfillet` bancada@18.72,2.98 (continua no lugar); `objeto.egg` bancada@19.52,2.8 (continua no lugar); `zumbi.traje_postal_m` fora@18,1.6 (passa andando pelo quintal) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | abre do alto na cozinha inteira e desce até ele na mesa | tipo diferente da tomada anterior |
| transição | corte: da abertura para a cozinha | troca com motivo |
| duração | 6,4 s | medida na voz provisória |
| som | `som.itens_e_comida_pz_eating_wav`* ele mastiga o ensopado; `som.ambiente_e_clima_campfire_wav`* a lenha estala no Fogão Antigo | som só com causa |
| modal | A · `Q.bloco` ENSOPADO DE MILHO: contador 0 → 6 MILHOS em "Seis" · TRISTE com o ícone do jogo em "triste" (vermelho) · ficha lateral: COMIDA COZIDA: MATA +30% DE FOME (`prato-cozido-fome`) | cada peça entra na sua palavra |
| fato | `prato-repetido`, `ted-tri-limiar` | 6 iguais: +25 de tristeza (teto); Triste acima de 20 |
| linha do tempo | 0–2 s: a câmera desce até ele comendo; 2–3,5 s: vira a panela e come; 3,5 s: pousa a panela vazia; 4 s: os ombros caem em "triste"; 5 s: dá de ombros em "Por quê?" | a ação acompanha a fala |

```tomada
{"fala": "Seis latas de milho no ensopado. Você comeu tudo e ficou mais triste. Por quê?",
 "lugar": "cenario.casaDentro:mesa@17.2,6",
 "hora": [17.8, 17.85],
 "acoes": [{"acao": "Eat:pot", "de": 0, "alvo": "panela nas mãos"}, {"acao": "Loot", "palavra": "ficou", "alvo": "mesa@17.74,5.79", "larga": {"item": "Base.PotOfStew", "mao": "R", "onde": "mesa@17.74,5.79"}}, {"acao": "Emote:shrug", "palavra": "Por", "alvo": "camera"}],
 "maos_inicio": {"R": "Base.PotOfStew", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"},
 "modais": [{"palavra": "Seis", "numeros": ["6"], "nivel": "A"}],
 "objetos": ["movel.furniture_tables_high_01_8", {"id": "objeto.cookingpotground", "onde": "mesa@17.74,5.79", "estado": "entra ao pousar"}, {"id": "objeto.canopencorn", "onde": "mesa@18.25,5.8", "estado": "aberta e vazia"}, {"id": "objeto.canopencorn", "onde": "mesa@18.42,5.8", "estado": "aberta e vazia"}, {"id": "objeto.canopencorn", "onde": "mesa@18.59,5.8", "estado": "aberta e vazia"}, {"id": "objeto.canopencorn", "onde": "mesa@18.25,6.15", "estado": "aberta e vazia"}, {"id": "objeto.canopencorn", "onde": "mesa@18.42,6.15", "estado": "aberta e vazia"}, {"id": "objeto.canopencorn", "onde": "mesa@18.59,6.15", "estado": "aberta e vazia"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.58,5.68", "estado": "aceso"}, {"id": "movel.appliances_cooking_01_17", "onde": "parede@17,3", "estado": "a lenha, aceso"}, {"id": "objeto.cabbage_ground", "onde": "bancada@19.43,3", "estado": "continua no lugar"}, {"id": "objeto.steak", "onde": "bancada@19.66,3.04", "estado": "continua no lugar"}, {"id": "objeto.sausage_ground", "onde": "bancada@19.86,3.09", "estado": "continua no lugar"}, {"id": "objeto.carrots_ground", "onde": "bancada@19.86,2.96", "estado": "continua no lugar"}, {"id": "objeto.onion_ground", "onde": "bancada@19.7,2.84", "estado": "continua no lugar"}, {"id": "objeto.tomato_ground", "onde": "bancada@20.17,2.8", "estado": "continua no lugar"}, {"id": "objeto.bellpepper_ground", "onde": "bancada@19.87,2.79", "estado": "continua no lugar"}, {"id": "objeto.broccoli_ground", "onde": "bancada@20.03,2.81", "estado": "continua no lugar"}, {"id": "objeto.fishfillet", "onde": "bancada@18.72,2.98", "estado": "continua no lugar"}, {"id": "objeto.egg", "onde": "bancada@19.52,2.8", "estado": "continua no lugar"}, {"id": "zumbi.traje_postal_m", "onde": "fora@18,1.6", "estado": "passa andando pelo quintal"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_17", "acesa": true}],
 "sons": [{"id": "som.itens_e_comida_pz_eating_wav", "causa": "ele mastiga o ensopado"}, {"id": "som.ambiente_e_clima_campfire_wav", "causa": "a lenha estala no Fogão Antigo", "ambiente": true}],
 "derivados": [],
 "fato": {"ids": ["prato-repetido", "ted-tri-limiar"], "conta": "6 iguais: +25 de tristeza (teto); Triste acima de 20"},
 "transicao": {"tipo": "corte", "motivo": "da abertura para a cozinha"},
 "entra_de": "abertura",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "Seis", "onde": "cena", "ve": "as seis latas vazias na mesa", "id": "objeto.canopencorn"}, {"palavra": "comeu", "onde": "animacao", "ve": "ele come o ensopado direto da panela"}, {"palavra": "triste", "onde": "modal", "ve": "o ícone de Triste"}]},
 "reacoes": [{"tipo": "decepcao", "palavra": "triste"}]}
```

### T1 · fácil · o prato que você monta
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, o básico: o ensopado você monta na panela, com até seis ingredientes. | diz o que é o prato e quanto cabe, antes de qualquer regra |
| lugar | `cenario.casaDentro`*, bancada da direita@19,3.5 | carne, peixe, legumes e ovo lado a lado no tampo |
| luz | 17 h 54 → 17 h 57; depois do pôr do sol de inverno (17 h 11), azul escuro na janela; Lampião (Aceso) na mesa e Fogão Antigo a lenha aceso, luz quente | a hora só avança; as duas fontes ficam acesas o vídeo inteiro |
| roupa | suéter de gola redonda, avental branco, calça verde-oliva e sapato marrom, com respingo de comida no avental; sem chapéu, sem luva, sem mochila | roupa por cenário (P20): cozinha no inverno; igual no vídeo inteiro |
| mão | Faca de Cozinha na direita; a esquerda firma o repolho (gesto do clipe, sem item na mão) | o item da mão é o da fala |
| animação | `TA:SliceFood_Surface` do começo ao fim | uma ação só: corta o repolho, o primeiro dos seis |
| animais | nenhum: cozinha fechada; vida pela chama do fogão, pelo vapor e pela luz | nada disputa a ação |
| objetos | `movel.fixtures_counters_01_45` parede@19,3; `objeto.cabbage_ground` bancada@19.43,3 (debaixo da faca); `objeto.cookingpotground` pia@18,2.9 (vazia, à espera da água), mesa@17.74,5.79 (continua no lugar); `objeto.steak` bancada@19.66,3.04 (cru, à espera da vez); `objeto.sausage_ground` bancada@19.86,3.09 (cru, à espera da vez); `objeto.carrots_ground` bancada@19.86,2.96 (cru, à espera da vez); `objeto.onion_ground` bancada@19.7,2.84 (cru, à espera da vez); `objeto.tomato_ground` bancada@20.17,2.8 (cru, à espera da vez); `objeto.bellpepper_ground` bancada@19.87,2.79 (cru, à espera da vez); `objeto.broccoli_ground` bancada@20.03,2.81 (cru, à espera da vez); `objeto.fishfillet` bancada@18.72,2.98 (cru, à espera da vez); `objeto.egg` bancada@19.52,2.8 (cru, à espera da vez); `objeto.lantern_hurricane` mesa@18.58,5.68 (aceso); `movel.appliances_cooking_01_17` parede@17,3 (a lenha, aceso); `objeto.canopencorn` mesa@18.06,6.1 (continua no lugar) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | perto, de perfil: mãos, faca e a fartura na bancada | tipo diferente da tomada anterior |
| transição | corte: muda de lugar: da mesa para a bancada | troca com motivo |
| duração | 6,0 s | medida na voz provisória |
| som | `som.itens_e_comida_pz_foodslicing_wav`* cada corte da faca | som só com causa |
| modal | B · `Q.bloco` ENSOPADO: O QUE ENTRA: ícones CARNE, LEGUME, PEIXE e OVO, um por palavra · contador ATÉ 6 a partir de "panela", fecha em "seis" · ficha lateral: QUANTOS CABEM: SOPA 6, SALADA 6, SANDUÍCHE 4 (`prato-maximos`) | cada peça entra na sua palavra |
| fato | `cozinha-panela` | Stew: MaxItems 6 |
| linha do tempo | 0–5 s: corta o repolho sem parar; carne, peixe, legumes e ovo esperam ao lado; em "seis" o contador anda de 0 a 6 | a ação acompanha a fala |

```tomada
{"fala": "Primeiro, o básico: o ensopado você monta na panela, com até seis ingredientes.",
 "lugar": "cenario.casaDentro:bancada da direita@19,3.5",
 "hora": [17.9, 17.95],
 "acoes": [{"acao": "TA:SliceFood_Surface", "de": 0, "alvo": "repolho@19.3,3"}],
 "maos_inicio": {"R": "Base.KitchenKnife", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "seis", "numeros": ["6"], "nivel": "B"}],
 "objetos": ["movel.fixtures_counters_01_45", {"id": "objeto.cabbage_ground", "onde": "bancada@19.43,3", "estado": "debaixo da faca"}, {"id": "objeto.cookingpotground", "onde": "pia@18,2.9", "estado": "vazia, à espera da água"}, {"id": "objeto.steak", "onde": "bancada@19.66,3.04", "estado": "cru, à espera da vez"}, {"id": "objeto.sausage_ground", "onde": "bancada@19.86,3.09", "estado": "cru, à espera da vez"}, {"id": "objeto.carrots_ground", "onde": "bancada@19.86,2.96", "estado": "cru, à espera da vez"}, {"id": "objeto.onion_ground", "onde": "bancada@19.7,2.84", "estado": "cru, à espera da vez"}, {"id": "objeto.tomato_ground", "onde": "bancada@20.17,2.8", "estado": "cru, à espera da vez"}, {"id": "objeto.bellpepper_ground", "onde": "bancada@19.87,2.79", "estado": "cru, à espera da vez"}, {"id": "objeto.broccoli_ground", "onde": "bancada@20.03,2.81", "estado": "cru, à espera da vez"}, {"id": "objeto.fishfillet", "onde": "bancada@18.72,2.98", "estado": "cru, à espera da vez"}, {"id": "objeto.egg", "onde": "bancada@19.52,2.8", "estado": "cru, à espera da vez"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.58,5.68", "estado": "aceso"}, {"id": "movel.appliances_cooking_01_17", "onde": "parede@17,3", "estado": "a lenha, aceso"}, {"id": "objeto.canopencorn", "onde": "mesa@18.06,6.1", "estado": "continua no lugar"}, {"id": "objeto.cookingpotground", "onde": "mesa@17.74,5.79", "estado": "continua no lugar"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_17", "acesa": true}],
 "sons": [{"id": "som.itens_e_comida_pz_foodslicing_wav", "causa": "cada corte da faca"}],
 "derivados": [],
 "fato": {"ids": ["cozinha-panela"], "conta": "Stew: MaxItems 6"},
 "transicao": {"tipo": "corte", "motivo": "muda de lugar: da mesa para a bancada"},
 "entra_de": "corte: chega à bancada",
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "monta", "onde": "cena", "ve": "ele corta o repolho; carne, peixe, legumes e ovo ao lado", "id": "objeto.cabbage_ground"}, {"palavra": "panela", "onde": "modal", "ve": "contador de 0 a 6 ingredientes"}]},
 "termos": [{"termo": "ensopado", "explica": "você monta na panela", "mostra": "modal"}]}
```

### T2 · fácil · panela com água e Criar Ensopado
| campo | decisão | motivo |
|---|---|---|
| fala | Encha uma panela com água, clique nela com o botão direito e escolha Criar Ensopado. Depois, leve ao fogo. | o caminho inteiro no jogo: o que encher, onde clicar, o que escolher e onde cozinhar |
| lugar | `cenario.casaDentro`*, pia@18,3.35 | a água da panela |
| luz | 18 h 00 → 18 h 03; depois do pôr do sol de inverno (17 h 11), azul escuro na janela; Lampião (Aceso) na mesa e Fogão Antigo a lenha aceso, luz quente | a hora só avança; as duas fontes ficam acesas o vídeo inteiro |
| roupa | suéter de gola redonda, avental branco, calça verde-oliva e sapato marrom, com respingo de comida no avental; sem chapéu, sem luva, sem mochila | roupa por cenário (P20): cozinha no inverno; igual no vídeo inteiro |
| mão | mãos nas duas alças da panela, que está dentro da cuba, debaixo da torneira | o item da mão é o da fala |
| animação | `Fill_container_tap:pot` com as mãos presas à panela: pega pelas duas alças, abre a torneira, ajeita a panela, fecha a torneira em "leve" e solta, virando para o fogão | a ação do jogo de encher panela, com começo, meio e fim |
| animais | um camundongo cruza o piso atrás dele, sem ninguém comentar | nada disputa a ação |
| objetos | `movel.fixtures_sinks_01_22` parede@18,3; `objeto.cookingpotground` pia@18,2.9 (enchendo), mesa@17.74,5.79 (continua no lugar); `movel.appliances_cooking_01_17` parede@17,3 (a lenha, aceso); `objeto.lantern_hurricane` mesa@18.58,5.68 (aceso); `objeto.canopencorn` mesa@18.06,6.1 (continua no lugar); `objeto.cabbage_ground` bancada@19.43,3 (continua no lugar); `objeto.steak` bancada@19.66,3.04 (continua no lugar); `objeto.sausage_ground` bancada@19.86,3.09 (continua no lugar); `objeto.carrots_ground` bancada@19.86,2.96 (continua no lugar); `objeto.onion_ground` bancada@19.7,2.84 (continua no lugar); `objeto.tomato_ground` bancada@20.17,2.8 (continua no lugar); `objeto.bellpepper_ground` bancada@19.87,2.79 (continua no lugar); `objeto.broccoli_ground` bancada@20.03,2.81 (continua no lugar); `objeto.fishfillet` bancada@18.72,2.98 (continua no lugar); `objeto.egg` bancada@19.52,2.8 (continua no lugar); `animal.mouse` chão@17.2,4.55 (corre junto do tapete) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | do alto, de 3/4: pia, torneira e panela no quadro, janela atrás | tipo diferente da tomada anterior |
| transição | corte: muda de lugar: da bancada para a pia | troca com motivo |
| duração | 7,5 s | medida na voz provisória |
| som | `som.itens_e_comida_pz_getwater_wav`* a água cai na panela | som só com causa |
| modal | B · `Q.bloco` ENSOPADO: COMO COMEÇAR: frase PRIMEIRO, PANELA COM ÁGUA em "panela" → BOTÃO DIREITO: CRIAR ENSOPADO em "botão" → LEVE AO FOGO em "Depois" (texto do menu do jogo; sem réplica da tela: não há print) · ficha lateral: SEM ENERGIA? USE FOGO: FOGUEIRA, LAREIRA, CHURRASQUEIRA (`cozinha-fogo-sem-luz`) | cada peça entra na sua palavra |
| fato | `prato-menu`, `cozinha-panela` | sem conta |
| linha do tempo | 0–1 s: pega a panela e abre a torneira; 1–5 s: a água sobe e ele ajeita a panela; 5–7 s: fecha a torneira, solta e vira para o fogão; a modal mostra os passos, um por palavra | a ação acompanha a fala |

```tomada
{"fala": "Encha uma panela com água, clique nela com o botão direito e escolha Criar Ensopado. Depois, leve ao fogo.",
 "lugar": "cenario.casaDentro:pia@18,3.35",
 "hora": [18, 18.05],
 "acoes": [{"acao": "Fill_container_tap:pot", "de": 0, "alvo": "panela na pia@18,2.92"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": null},
 "modais": [{"palavra": "panela", "numeros": [], "nivel": "B"}],
 "objetos": ["movel.fixtures_sinks_01_22", {"id": "objeto.cookingpotground", "onde": "pia@18,2.9", "estado": "enchendo"}, {"id": "movel.appliances_cooking_01_17", "onde": "parede@17,3", "estado": "a lenha, aceso"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.58,5.68", "estado": "aceso"}, {"id": "objeto.canopencorn", "onde": "mesa@18.06,6.1", "estado": "continua no lugar"}, {"id": "objeto.cookingpotground", "onde": "mesa@17.74,5.79", "estado": "continua no lugar"}, {"id": "objeto.cabbage_ground", "onde": "bancada@19.43,3", "estado": "continua no lugar"}, {"id": "objeto.steak", "onde": "bancada@19.66,3.04", "estado": "continua no lugar"}, {"id": "objeto.sausage_ground", "onde": "bancada@19.86,3.09", "estado": "continua no lugar"}, {"id": "objeto.carrots_ground", "onde": "bancada@19.86,2.96", "estado": "continua no lugar"}, {"id": "objeto.onion_ground", "onde": "bancada@19.7,2.84", "estado": "continua no lugar"}, {"id": "objeto.tomato_ground", "onde": "bancada@20.17,2.8", "estado": "continua no lugar"}, {"id": "objeto.bellpepper_ground", "onde": "bancada@19.87,2.79", "estado": "continua no lugar"}, {"id": "objeto.broccoli_ground", "onde": "bancada@20.03,2.81", "estado": "continua no lugar"}, {"id": "objeto.fishfillet", "onde": "bancada@18.72,2.98", "estado": "continua no lugar"}, {"id": "objeto.egg", "onde": "bancada@19.52,2.8", "estado": "continua no lugar"}, {"id": "animal.mouse", "onde": "chão@17.2,4.55", "estado": "corre junto do tapete"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_17", "acesa": true}],
 "sons": [{"id": "som.itens_e_comida_pz_getwater_wav", "causa": "a água cai na panela"}],
 "derivados": [],
 "fato": {"ids": ["prato-menu", "cozinha-panela"], "conta": "sem conta"},
 "transicao": {"tipo": "corte", "motivo": "muda de lugar: da bancada para a pia"},
 "entra_de": "corte: chega à pia",
 "exemplo": {"tipo": "passo", "partes": [{"palavra": "panela", "onde": "modal", "ve": "COM ÁGUA"}, {"palavra": "botão", "onde": "modal", "ve": "CRIAR ENSOPADO"}, {"palavra": "Depois", "onde": "modal", "ve": "LEVE AO FOGO"}]}}
```

### T3 · médio · diferente tira tristeza
| campo | decisão | motivo |
|---|---|---|
| fala | E o humor? No começo, cada ingrediente diferente tira cinco de tristeza. | responde o que muda no humor; "no começo" guarda a virada |
| lugar | `cenario.casaDentro`*, fogão@16.35,3.5 | a panela no fogo |
| luz | 18 h 12 → 18 h 15; depois do pôr do sol de inverno (17 h 11), azul escuro na janela; Lampião (Aceso) na mesa e Fogão Antigo a lenha aceso, luz quente | a hora só avança; as duas fontes ficam acesas o vídeo inteiro |
| roupa | suéter de gola redonda, avental branco, calça verde-oliva e sapato marrom, com respingo de comida no avental; sem chapéu, sem luva, sem mochila | roupa por cenário (P20): cozinha no inverno; igual no vídeo inteiro |
| mão | Lata de Ervilhas (Aberta) na direita, vai até a boca da panela; a esquerda firma a panela pela alça | o item da mão é o da fala |
| animação | `Loot:high` em "ingrediente": a mão com a lata chega à panela e o ingrediente cai | uma ação só: põe as ervilhas; o jogo não tem clipe próprio para juntar ingrediente |
| animais | nenhum: cozinha fechada; vida pela chama do fogão e pelo vapor da panela | nada disputa a ação |
| objetos | `movel.appliances_cooking_01_17` parede@17,3 (a lenha, aceso); `objeto.cookingpotsoup_ground` fogao@16.8,2.9 (com caldo); `movel.fixtures_counters_01_45` parede@16,3; `objeto.canopenpeas` mão direita; `objeto.cabbage_ground` bancada@15.4,2.9 (o que sobrou do corte); `objeto.lantern_hurricane` mesa@18.58,5.68 (aceso); `objeto.canopencorn` mesa@18.06,6.1 (continua no lugar), bancada@15.62,3 (continua no lugar); `objeto.cookingpotground` mesa@17.74,5.79 (continua no lugar); `objeto.steak` bancada@15.2,3.04 (continua no lugar); `objeto.carrots_ground` bancada@15.92,2.98 (continua no lugar); `objeto.potato_ground` bancada@15.78,2.86 (continua no lugar); `objeto.canopencarrots` bancada@15.5,2.78 (continua no lugar) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | perto, de perfil: lata, mão e boca da panela | tipo diferente da tomada anterior |
| transição | corte: muda de lugar e de hora: a panela já ferve no fogão | troca com motivo |
| duração | 5,3 s | medida na voz provisória |
| som | `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`* o ingrediente cai na panela; `som.jogo_b42_player_cooking_boiling_ogg`* o ensopado ferve no fogão | som só com causa |
| modal | B · `Q.bloco` INGREDIENTE DIFERENTE: CARNE, LEGUME e LATA em "cada" → CADA UM −5 em "diferente" (verde) · ficha lateral: TEMPERO: NÃO OCUPA LUGAR NOS SEIS, 1 DE CADA TIPO (`prato-tempero`) | cada peça entra na sua palavra |
| fato | `prato-variedade` | −5 por ingrediente novo |
| linha do tempo | 0–2 s: segura a lata ao lado da panela; 2–4 s: leva a lata à boca da panela, o ingrediente cai; 4–5,4 s: recolhe o braço e olha a panela | a ação acompanha a fala |

```tomada
{"fala": "E o humor? No começo, cada ingrediente diferente tira cinco de tristeza.",
 "lugar": "cenario.casaDentro:fogão@16.35,3.5",
 "hora": [18.2, 18.25],
 "acoes": [{"acao": "Loot:high", "palavra": "ingrediente", "alvo": "panela@16.8,2.9"}],
 "maos_inicio": {"R": "Base.CannedPeasOpen", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "cinco", "numeros": ["5"], "nivel": "B"}],
 "objetos": ["movel.fixtures_counters_01_45", {"id": "movel.appliances_cooking_01_17", "onde": "parede@17,3", "estado": "a lenha, aceso"}, {"id": "objeto.cookingpotsoup_ground", "onde": "fogao@16.8,2.9", "estado": "com caldo"}, {"id": "objeto.canopenpeas", "onde": "mão direita"}, {"id": "objeto.cabbage_ground", "onde": "bancada@15.4,2.9", "estado": "o que sobrou do corte"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.58,5.68", "estado": "aceso"}, {"id": "objeto.canopencorn", "onde": "mesa@18.06,6.1", "estado": "continua no lugar"}, {"id": "objeto.cookingpotground", "onde": "mesa@17.74,5.79", "estado": "continua no lugar"}, {"id": "objeto.steak", "onde": "bancada@15.2,3.04", "estado": "continua no lugar"}, {"id": "objeto.carrots_ground", "onde": "bancada@15.92,2.98", "estado": "continua no lugar"}, {"id": "objeto.potato_ground", "onde": "bancada@15.78,2.86", "estado": "continua no lugar"}, {"id": "objeto.canopencorn", "onde": "bancada@15.62,3", "estado": "continua no lugar"}, {"id": "objeto.canopencarrots", "onde": "bancada@15.5,2.78", "estado": "continua no lugar"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_17", "acesa": true}],
 "sons": [{"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "o ingrediente cai na panela"}, {"id": "som.jogo_b42_player_cooking_boiling_ogg", "causa": "o ensopado ferve no fogão", "ambiente": true}],
 "derivados": [],
 "fato": {"ids": ["prato-variedade"], "conta": "−5 por ingrediente novo"},
 "transicao": {"tipo": "corte", "motivo": "muda de lugar e de hora: a panela já ferve no fogão"},
 "entra_de": "corte: chega ao fogão",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "ingrediente", "onde": "animacao", "ve": "as ervilhas caem na panela"}, {"palavra": "diferente", "onde": "modal", "ve": "tristeza a menos: 5"}]}}
```

### T4 · médio · repetido piora
| campo | decisão | motivo |
|---|---|---|
| fala | Só que repetir estraga. O segundo milho não muda nada. Do terceiro em diante, cada um põe tristeza. | o problema em dois passos: o segundo e o terceiro igual |
| lugar | `cenario.casaDentro`*, fogão@16.35,3.5 | a mesma panela, com milho repetido |
| luz | 18 h 18 → 18 h 21; depois do pôr do sol de inverno (17 h 11), azul escuro na janela; Lampião (Aceso) na mesa e Fogão Antigo a lenha aceso, luz quente | a hora só avança; as duas fontes ficam acesas o vídeo inteiro |
| roupa | suéter de gola redonda, avental branco, calça verde-oliva e sapato marrom, com respingo de comida no avental; sem chapéu, sem luva, sem mochila | roupa por cenário (P20): cozinha no inverno; igual no vídeo inteiro |
| mão | Lata de Milho (Aberta) na direita | o item da mão é o da fala |
| animação | `Loot:high` em "segundo" (despeja o milho) → `Loot:high` em "terceiro" (despeja mais milho) | uma ação só: põe mais milho |
| animais | nenhum: cozinha fechada; vida pela chama do fogão e pelo vapor da panela | nada disputa a ação |
| objetos | `movel.appliances_cooking_01_17` parede@17,3 (a lenha, aceso); `objeto.cookingpotsoup_ground` fogao@16.8,2.9 (com caldo); `movel.fixtures_counters_01_45` parede@16,3; `objeto.canopencorn` mão direita, bancada@15.6,3 (aberta, cheia: o próximo milho), mesa@18.06,6.1 (continua no lugar); `objeto.cabbage_ground` bancada@15.4,2.9 (o que sobrou do corte); `objeto.lantern_hurricane` mesa@18.58,5.68 (aceso); `objeto.cookingpotground` mesa@17.74,5.79 (continua no lugar); `objeto.steak` bancada@15.2,3.04 (continua no lugar); `objeto.carrots_ground` bancada@15.92,2.98 (continua no lugar); `objeto.potato_ground` bancada@15.78,2.86 (continua no lugar); `objeto.canopencarrots` bancada@15.5,2.78 (continua no lugar) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | médio: ele, a panela e o milho que falta na bancada | tipo diferente da tomada anterior |
| transição | corte: mesmo fogão, outro ingrediente: muda o enquadramento | troca com motivo |
| duração | 6,7 s | medida na voz provisória |
| som | `som.jogo_b42_player_cooking_add_item_in_recipe_02_ogg`* o ingrediente cai na panela; `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`* o ingrediente cai na panela; `som.jogo_b42_player_cooking_boiling_ogg`* o ensopado ferve no fogão | som só com causa |
| modal | B · `Q.bloco` MILHO REPETIDO: SEGUNDO · NÃO MUDA (osso) em "segundo" · TERCEIRO · PÕE TRISTEZA (vermelho) em "terceiro" · ficha lateral: MILHO FRESCO: É OUTRO, CONTA COMO DIFERENTE DA LATA (`prato-repetido`) | cada peça entra na sua palavra |
| fato | `prato-repetido` | 2º igual: 0; 3º: +5; 4º: +10 ou mais |
| linha do tempo | 0–2 s: a lata na mão, junto da panela; 2–4 s: põe o segundo milho; 4–7 s: olha a lata e faz careta em "terceiro" | a ação acompanha a fala |

```tomada
{"fala": "Só que repetir estraga. O segundo milho não muda nada. Do terceiro em diante, cada um põe tristeza.",
 "lugar": "cenario.casaDentro:fogão@16.35,3.5",
 "hora": [18.3, 18.35],
 "acoes": [{"acao": "Loot:high", "palavra": "segundo", "alvo": "panela@16.8,2.9"}, {"acao": "Loot:high", "palavra": "terceiro", "alvo": "panela@16.8,2.9"}],
 "maos_inicio": {"R": "Base.CannedCornOpen", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "segundo", "numeros": [], "nivel": "B"}],
 "objetos": ["movel.fixtures_counters_01_45", {"id": "movel.appliances_cooking_01_17", "onde": "parede@17,3", "estado": "a lenha, aceso"}, {"id": "objeto.cookingpotsoup_ground", "onde": "fogao@16.8,2.9", "estado": "com caldo"}, {"id": "objeto.canopencorn", "onde": "mão direita"}, {"id": "objeto.canopencorn", "onde": "bancada@15.6,3", "estado": "aberta, cheia: o próximo milho"}, {"id": "objeto.cabbage_ground", "onde": "bancada@15.4,2.9", "estado": "o que sobrou do corte"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.58,5.68", "estado": "aceso"}, {"id": "objeto.canopencorn", "onde": "mesa@18.06,6.1", "estado": "continua no lugar"}, {"id": "objeto.cookingpotground", "onde": "mesa@17.74,5.79", "estado": "continua no lugar"}, {"id": "objeto.steak", "onde": "bancada@15.2,3.04", "estado": "continua no lugar"}, {"id": "objeto.carrots_ground", "onde": "bancada@15.92,2.98", "estado": "continua no lugar"}, {"id": "objeto.potato_ground", "onde": "bancada@15.78,2.86", "estado": "continua no lugar"}, {"id": "objeto.canopencarrots", "onde": "bancada@15.5,2.78", "estado": "continua no lugar"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_17", "acesa": true}],
 "sons": [{"id": "som.jogo_b42_player_cooking_add_item_in_recipe_02_ogg", "causa": "o ingrediente cai na panela"}, {"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "o ingrediente cai na panela"}, {"id": "som.jogo_b42_player_cooking_boiling_ogg", "causa": "o ensopado ferve no fogão", "ambiente": true}],
 "derivados": [],
 "fato": {"ids": ["prato-repetido"], "conta": "2º igual: 0; 3º: +5; 4º: +10 ou mais"},
 "transicao": {"tipo": "corte", "motivo": "mesmo fogão, outro ingrediente: muda o enquadramento"},
 "entra_de": "corte: volta ao preparo no fogão, com outra lata",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "repetir", "onde": "cena", "ve": "a lata de milho na mão e outra esperando", "id": "objeto.canopencorn"}, {"palavra": "segundo", "onde": "modal", "ve": "segundo milho: não muda"}, {"palavra": "terceiro", "onde": "modal", "ve": "terceiro milho: põe tristeza"}]},
 "reacoes": [{"tipo": "nojo", "palavra": "terceiro"}],
 "expressao": [{"nome": "duvida", "palavra": "repetir"}, {"nome": "nojo", "palavra": "terceiro"}]}
```

### T5 · médio · paga o gancho: vinte e cinco
| campo | decisão | motivo |
|---|---|---|
| fala | Por isso, seis milhos dão vinte e cinco de tristeza. Acima de vinte, você fica Triste, e suas ações passam a demorar mais. | responde o gancho com a conta e diz o que o Triste muda para quem joga |
| lugar | `cenario.casaDentro`*, mesa@17.2,6 | as seis latas do gancho, contadas de cima |
| luz | 18 h 27 → 18 h 30; depois do pôr do sol de inverno (17 h 11), azul escuro na janela; Lampião (Aceso) na mesa e Fogão Antigo a lenha aceso, luz quente | a hora só avança; as duas fontes ficam acesas o vídeo inteiro |
| roupa | suéter de gola redonda, avental branco, calça verde-oliva e sapato marrom, com respingo de comida no avental; sem chapéu, sem luva, sem mochila | roupa por cenário (P20): cozinha no inverno; igual no vídeo inteiro |
| mão | a sexta lata vazia na esquerda; larga na mesa junto das outras cinco | o item da mão é o da fala |
| animação | `Loot` em "milhos": pousa a sexta lata → `Emote:thumbsdown` em "Triste" | pousa a sexta lata e fecha a conta; depois o polegar para baixo na palavra "Triste" |
| animais | um camundongo parado no piso, sem ninguém comentar | nada disputa a ação |
| objetos | `movel.furniture_tables_high_01_8` cozinha@18,6; `objeto.canopencorn` mesa@18.25,5.8 (aberta e vazia), mesa@18.42,5.8 (aberta e vazia), mesa@18.59,5.8 (aberta e vazia), mesa@18.25,6.15 (entra ao pousar), mesa@18.42,6.15 (aberta e vazia), mesa@18.59,6.15 (aberta e vazia), bancada@15.62,3 (continua no lugar); `objeto.cookingpotground` mesa@17.74,5.79 (a panela vazia do gancho); `objeto.lantern_hurricane` mesa@18.58,5.68 (aceso); `movel.appliances_cooking_01_17` parede@17,3 (a lenha, aceso); `objeto.steak` bancada@15.2,3.04 (continua no lugar); `objeto.carrots_ground` bancada@15.92,2.98 (continua no lugar); `objeto.potato_ground` bancada@15.78,2.86 (continua no lugar); `objeto.cookingpotsoup_ground` fogao@16.8,2.9 (continua no lugar); `objeto.cabbage_ground` bancada@15.4,2.9 (continua no lugar); `objeto.canopencarrots` bancada@15.5,2.78 (continua no lugar); `animal.mouse` chão@17.4,6.95 (parado, atento) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | do alto: ele e as seis latas na mesa | tipo diferente da tomada anterior |
| transição | corte: muda de lugar: do fogão para a mesa do gancho | troca com motivo |
| duração | 8,6 s | medida na voz provisória |
| som | `som.ambiente_e_clima_campfire_wav`* a lenha estala no Fogão Antigo; `som.jogo_b42_player_cooking_boiling_ogg`* o ensopado ferve no fogão | som só com causa |
| modal | B · `Q.bloco` ENSOPADO DE MILHO: contador TRISTEZA 0 → 25 em "vinte e cinco" (vermelho) · ícone TRISTE com ACIMA DE 20 em "Triste" → SUAS AÇÕES MAIS LENTAS em "suas" · ficha lateral: TRISTE? LEIA: −40 DE TRISTEZA AO TERMINAR UM LIVRO (`leit-humor-ranking`) | cada peça entra na sua palavra |
| fato | `prato-repetido`, `ted-tri-limiar`, `tri-acoes-lentas` | −5, −5, 0, +15, 25, 25: para em +25; Triste acima de 20 |
| linha do tempo | 0–2 s: pousa a sexta lata ao lado das cinco; 2–4 s: o contador vai a 25; 5–7,5 s: em "Triste" o ícone do jogo entra e ele suspira | a ação acompanha a fala |

```tomada
{"fala": "Por isso, seis milhos dão vinte e cinco de tristeza. Acima de vinte, você fica Triste, e suas ações passam a demorar mais.",
 "lugar": "cenario.casaDentro:mesa@17.2,6",
 "hora": [18.45, 18.5],
 "acoes": [{"acao": "Loot", "palavra": "milhos", "alvo": "mesa@18.25,6.15", "larga": {"item": "Base.CannedCornOpen", "mao": "L", "onde": "mesa@18.25,6.15"}}, {"acao": "Emote:thumbsdown", "palavra": "Triste", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": "Base.CannedCornOpen"},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": "de cima: contar as seis latas"},
 "modais": [{"palavra": "vinte e cinco", "numeros": ["25", "20"], "nivel": "B"}],
 "objetos": ["movel.furniture_tables_high_01_8", {"id": "objeto.canopencorn", "onde": "mesa@18.25,5.8", "estado": "aberta e vazia"}, {"id": "objeto.canopencorn", "onde": "mesa@18.42,5.8", "estado": "aberta e vazia"}, {"id": "objeto.canopencorn", "onde": "mesa@18.59,5.8", "estado": "aberta e vazia"}, {"id": "objeto.canopencorn", "onde": "mesa@18.25,6.15", "estado": "entra ao pousar"}, {"id": "objeto.canopencorn", "onde": "mesa@18.42,6.15", "estado": "aberta e vazia"}, {"id": "objeto.canopencorn", "onde": "mesa@18.59,6.15", "estado": "aberta e vazia"}, {"id": "objeto.cookingpotground", "onde": "mesa@17.74,5.79", "estado": "a panela vazia do gancho"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.58,5.68", "estado": "aceso"}, {"id": "movel.appliances_cooking_01_17", "onde": "parede@17,3", "estado": "a lenha, aceso"}, {"id": "objeto.steak", "onde": "bancada@15.2,3.04", "estado": "continua no lugar"}, {"id": "objeto.carrots_ground", "onde": "bancada@15.92,2.98", "estado": "continua no lugar"}, {"id": "objeto.potato_ground", "onde": "bancada@15.78,2.86", "estado": "continua no lugar"}, {"id": "objeto.canopencorn", "onde": "bancada@15.62,3", "estado": "continua no lugar"}, {"id": "objeto.cookingpotsoup_ground", "onde": "fogao@16.8,2.9", "estado": "continua no lugar"}, {"id": "objeto.cabbage_ground", "onde": "bancada@15.4,2.9", "estado": "continua no lugar"}, {"id": "objeto.canopencarrots", "onde": "bancada@15.5,2.78", "estado": "continua no lugar"}, {"id": "animal.mouse", "onde": "chão@17.4,6.95", "estado": "parado, atento"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_17", "acesa": true}],
 "sons": [{"id": "som.ambiente_e_clima_campfire_wav", "causa": "a lenha estala no Fogão Antigo", "ambiente": true}, {"id": "som.jogo_b42_player_cooking_boiling_ogg", "causa": "o ensopado ferve no fogão", "ambiente": true}],
 "derivados": [],
 "fato": {"ids": ["prato-repetido", "ted-tri-limiar", "tri-acoes-lentas"], "conta": "−5, −5, 0, +15, 25, 25: para em +25; Triste acima de 20"},
 "transicao": {"tipo": "corte", "motivo": "muda de lugar: do fogão para a mesa do gancho"},
 "entra_de": "corte: chega à mesa",
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "seis", "onde": "cena", "ve": "as seis latas vazias", "id": "objeto.canopencorn"}, {"palavra": "vinte e cinco", "onde": "modal", "ve": "tristeza de 0 a 25"}, {"palavra": "suas", "onde": "modal", "ve": "suas ações mais lentas"}]},
 "termos": [{"termo": "Triste", "explica": "suas ações passam a demorar mais", "mostra": "modal"}],
 "reacoes": [{"tipo": "suspiro", "palavra": "Triste"}]}
```

### T6 · extra · variar tem limite
| campo | decisão | motivo |
|---|---|---|
| fala | Então é só variar até seis? Não, se a sua Culinária for zero. Ela é a habilidade de cozinhar. | a pergunta que o novato faria, e a virada |
| lugar | `cenario.casaDentro`*, estante de latas@16.2,5.9 | a estante cheia de latas diferentes mostra o "variar" |
| luz | 18 h 36 → 18 h 39; depois do pôr do sol de inverno (17 h 11), azul escuro na janela; Lampião (Aceso) na mesa e Fogão Antigo a lenha aceso, luz quente | a hora só avança; as duas fontes ficam acesas o vídeo inteiro |
| roupa | suéter de gola redonda, avental branco, calça verde-oliva e sapato marrom, com respingo de comida no avental; sem chapéu, sem luva, sem mochila | roupa por cenário (P20): cozinha no inverno; igual no vídeo inteiro |
| mão | mãos livres: a mão vai até uma lata da estante e recua | o item da mão é o da fala |
| animação | `Loot` (mão na estante) → `Emote:no` em "Não" | quer variar mais e desiste: gesto de negação na palavra |
| animais | um camundongo cruza o piso da cozinha, sem ninguém comentar | nada disputa a ação |
| objetos | `movel.furniture_shelving_01_26` parede@15,6 (encostada na parede oeste); `objeto.canclosedcorn` estante@15.35,6.0; `objeto.canclosedpeas` estante@15.35,6.16; `objeto.canclosedtomatoes` estante@15.35,6.48; `objeto.canclosedchilli` estante@15.35,6.72; `objeto.canclosedsoup` estante@15.35,6.96; `objeto.lantern_hurricane` mesa@18.58,5.68 (aceso); `movel.appliances_cooking_01_17` parede@17,3 (a lenha, aceso); `objeto.canopencorn` mesa@18.06,6.1 (continua no lugar), bancada@15.62,3 (continua no lugar); `objeto.cookingpotground` mesa@17.74,5.79 (continua no lugar); `objeto.steak` bancada@15.2,3.04 (continua no lugar); `objeto.carrots_ground` bancada@15.92,2.98 (continua no lugar); `objeto.potato_ground` bancada@15.78,2.86 (continua no lugar); `objeto.cookingpotsoup_ground` fogao@16.8,2.9 (continua no lugar); `objeto.cabbage_ground` bancada@15.4,2.9 (continua no lugar); `objeto.canopencarrots` bancada@15.5,2.78 (continua no lugar); `animal.mouse` chão@16.4,7.2 (corre para a sala) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | médio: ele de lado para a estante e depois de frente | tipo diferente da tomada anterior |
| transição | corte: muda de lugar: da mesa para a estante | troca com motivo |
| duração | 6,8 s | medida na voz provisória |
| som | `som.ambiente_e_clima_campfire_wav`* a lenha estala no Fogão Antigo | som só com causa |
| modal | B · `Q.bloco` SUA HABILIDADE: SEIS DIFERENTES · NEM SEMPRE em "Não" · CULINÁRIA · NÍVEL 0 em "zero" · A HABILIDADE DE COZINHAR em "Ela" · ficha lateral: NÍVEL MAIOR GASTA MENOS: 3% POR NÍVEL DO INGREDIENTE (`cozinha-nivel-nutricao`) | cada peça entra na sua palavra |
| fato | `prato-limite-nivel` | Culinária 0: do 4º em diante há penalidade mesmo sem repetir |
| linha do tempo | 0–2 s: a mão corre até as latas variadas; 2–3 s: recua; 3–5 s: faz que não, de frente | a ação acompanha a fala |

```tomada
{"fala": "Então é só variar até seis? Não, se a sua Culinária for zero. Ela é a habilidade de cozinhar.",
 "lugar": "cenario.casaDentro:estante de latas@16.2,5.9",
 "hora": [18.6, 18.65],
 "acoes": [{"acao": "Loot", "de": 0, "alvo": "estante@15.3,6.75"}, {"acao": "Emote:no", "palavra": "Não", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "Culinária", "numeros": ["0"], "nivel": "B"}],
 "objetos": ["movel.furniture_shelving_01_26", "objeto.canclosedcorn", "objeto.canclosedpeas", "objeto.canclosedtomatoes", "objeto.canclosedchilli", "objeto.canclosedsoup", {"id": "objeto.lantern_hurricane", "onde": "mesa@18.58,5.68", "estado": "aceso"}, {"id": "movel.appliances_cooking_01_17", "onde": "parede@17,3", "estado": "a lenha, aceso"}, {"id": "objeto.canopencorn", "onde": "mesa@18.06,6.1", "estado": "continua no lugar"}, {"id": "objeto.cookingpotground", "onde": "mesa@17.74,5.79", "estado": "continua no lugar"}, {"id": "objeto.steak", "onde": "bancada@15.2,3.04", "estado": "continua no lugar"}, {"id": "objeto.carrots_ground", "onde": "bancada@15.92,2.98", "estado": "continua no lugar"}, {"id": "objeto.potato_ground", "onde": "bancada@15.78,2.86", "estado": "continua no lugar"}, {"id": "objeto.canopencorn", "onde": "bancada@15.62,3", "estado": "continua no lugar"}, {"id": "objeto.cookingpotsoup_ground", "onde": "fogao@16.8,2.9", "estado": "continua no lugar"}, {"id": "objeto.cabbage_ground", "onde": "bancada@15.4,2.9", "estado": "continua no lugar"}, {"id": "objeto.canopencarrots", "onde": "bancada@15.5,2.78", "estado": "continua no lugar"}, {"id": "animal.mouse", "onde": "chão@16.4,7.2", "estado": "corre para a sala"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_17", "acesa": true}],
 "sons": [{"id": "som.ambiente_e_clima_campfire_wav", "causa": "a lenha estala no Fogão Antigo", "ambiente": true}],
 "derivados": [],
 "fato": {"ids": ["prato-limite-nivel"], "conta": "Culinária 0: do 4º em diante há penalidade mesmo sem repetir"},
 "transicao": {"tipo": "corte", "motivo": "muda de lugar: da mesa para a estante"},
 "entra_de": "corte: chega à estante",
 "exemplo": {"tipo": "termo", "partes": [{"palavra": "variar", "onde": "cena", "ve": "as latas diferentes na estante", "id": "objeto.canclosedpeas"}, {"palavra": "zero", "onde": "modal", "ve": "Culinária no nível 0"}]},
 "termos": [{"termo": "Culinária", "explica": "a habilidade de cozinhar", "mostra": "modal"}]}
```

### T7 · extra · o quarto e o quinto
| campo | decisão | motivo |
|---|---|---|
| fala | Com zero, o quarto ingrediente diferente não ajuda. O quinto já devolve tristeza. | a virada em dois passos; vira a modal mais forte |
| lugar | `cenario.casaDentro`*, fogão@16.35,3.5 | a panela que já passou da conta |
| luz | 18 h 42 → 18 h 45; depois do pôr do sol de inverno (17 h 11), azul escuro na janela; Lampião (Aceso) na mesa e Fogão Antigo a lenha aceso, luz quente | a hora só avança; as duas fontes ficam acesas o vídeo inteiro |
| roupa | suéter de gola redonda, avental branco, calça verde-oliva e sapato marrom, com respingo de comida no avental; sem chapéu, sem luva, sem mochila | roupa por cenário (P20): cozinha no inverno; igual no vídeo inteiro |
| mão | Lata de Tomate (Aberta) na direita | o item da mão é o da fala |
| animação | `Loot:high` em "quarto" (despeja o tomate) → `Emote:undecided` em "quinto" | uma ação só: põe o tomate |
| animais | nenhum: cozinha fechada; vida pela chama do fogão e pelo vapor da panela | nada disputa a ação |
| objetos | `movel.appliances_cooking_01_17` parede@17,3 (a lenha, aceso); `objeto.cookingpotsoup_ground` fogao@16.8,2.9 (com caldo); `movel.fixtures_counters_01_45` parede@16,3; `objeto.canopentomatoes` mão direita; `objeto.steak` bancada@15.2,3.04 (seria o quinto); `objeto.cabbage_ground` bancada@15.4,2.9 (o que sobrou do corte); `objeto.lantern_hurricane` mesa@18.58,5.68 (aceso); `objeto.canopencorn` mesa@18.06,6.1 (continua no lugar), bancada@15.62,3 (continua no lugar); `objeto.cookingpotground` mesa@17.74,5.79 (continua no lugar); `objeto.carrots_ground` bancada@15.92,2.98 (continua no lugar); `objeto.potato_ground` bancada@15.78,2.86 (continua no lugar); `objeto.canopencarrots` bancada@15.5,2.78 (continua no lugar) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | perto, de cima para a panela | tipo diferente da tomada anterior |
| transição | corte: muda de lugar: da estante para o fogão | troca com motivo |
| duração | 5,8 s | medida na voz provisória |
| som | `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`* o ingrediente cai na panela; `som.jogo_b42_player_cooking_boiling_ogg`* o ensopado ferve no fogão | som só com causa |
| modal | A · `Q.bloco` COM CULINÁRIA 0: QUARTO · NÃO AJUDA (osso) em "quarto" · QUINTO · PIORA (vermelho-tomate) em "quinto" · ficha lateral: TRISTEZA: COM 3 −15, COM 4 −15, COM 5 −10, COM 6 0 (`prato-limite-nivel`) | cada peça entra na sua palavra |
| fato | `prato-limite-nivel` | 1 a 6 diferentes: −5, −10, −15, −15, −10, 0 |
| linha do tempo | 0–1 s: a lata na mão; 1–3 s: põe o tomate, o quarto; 3–5 s: olha para a carne, o quinto, e fica na dúvida | a ação acompanha a fala |

```tomada
{"fala": "Com zero, o quarto ingrediente diferente não ajuda. O quinto já devolve tristeza.",
 "lugar": "cenario.casaDentro:fogão@16.35,3.5",
 "hora": [18.7, 18.75],
 "acoes": [{"acao": "Loot:high", "palavra": "quarto", "alvo": "panela@16.8,2.9"}, {"acao": "Emote:undecided", "palavra": "quinto", "alvo": "camera"}],
 "maos_inicio": {"R": "Base.CannedTomatoOpen", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "quarto", "numeros": ["0"], "nivel": "A"}],
 "objetos": ["movel.fixtures_counters_01_45", {"id": "movel.appliances_cooking_01_17", "onde": "parede@17,3", "estado": "a lenha, aceso"}, {"id": "objeto.cookingpotsoup_ground", "onde": "fogao@16.8,2.9", "estado": "com caldo"}, {"id": "objeto.canopentomatoes", "onde": "mão direita"}, {"id": "objeto.steak", "onde": "bancada@15.2,3.04", "estado": "seria o quinto"}, {"id": "objeto.cabbage_ground", "onde": "bancada@15.4,2.9", "estado": "o que sobrou do corte"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.58,5.68", "estado": "aceso"}, {"id": "objeto.canopencorn", "onde": "mesa@18.06,6.1", "estado": "continua no lugar"}, {"id": "objeto.cookingpotground", "onde": "mesa@17.74,5.79", "estado": "continua no lugar"}, {"id": "objeto.carrots_ground", "onde": "bancada@15.92,2.98", "estado": "continua no lugar"}, {"id": "objeto.potato_ground", "onde": "bancada@15.78,2.86", "estado": "continua no lugar"}, {"id": "objeto.canopencorn", "onde": "bancada@15.62,3", "estado": "continua no lugar"}, {"id": "objeto.canopencarrots", "onde": "bancada@15.5,2.78", "estado": "continua no lugar"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_17", "acesa": true}],
 "sons": [{"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "o ingrediente cai na panela"}, {"id": "som.jogo_b42_player_cooking_boiling_ogg", "causa": "o ensopado ferve no fogão", "ambiente": true}],
 "derivados": [],
 "fato": {"ids": ["prato-limite-nivel"], "conta": "1 a 6 diferentes: −5, −10, −15, −15, −10, 0"},
 "transicao": {"tipo": "corte", "motivo": "muda de lugar: da estante para o fogão"},
 "entra_de": "corte: chega ao fogão",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "quarto", "onde": "modal", "ve": "quarto: não ajuda"}, {"palavra": "diferente", "onde": "animacao", "ve": "o tomate cai na panela"}, {"palavra": "quinto", "onde": "modal", "ve": "quinto: piora"}]},
 "reacoes": [{"tipo": "decepcao", "palavra": "ajuda"}]}
```

### T8 · extra · três e pare
| campo | decisão | motivo |
|---|---|---|
| fala | Então, com Culinária zero, ponha três diferentes e pare: isso tira quinze de tristeza. | o que fazer agora, com o número do ganho |
| lugar | `cenario.casaDentro`*, bancada da direita@19,3.5 | a carne e a cenoura esperam a lata |
| luz | 18 h 48 → 18 h 51; depois do pôr do sol de inverno (17 h 11), azul escuro na janela; Lampião (Aceso) na mesa e Fogão Antigo a lenha aceso, luz quente | a hora só avança; as duas fontes ficam acesas o vídeo inteiro |
| roupa | suéter de gola redonda, avental branco, calça verde-oliva e sapato marrom, com respingo de comida no avental; sem chapéu, sem luva, sem mochila | roupa por cenário (P20): cozinha no inverno; igual no vídeo inteiro |
| mão | a lata de batata na esquerda; pousa junto da carne e da cenoura e fica com as mãos livres | o item da mão é o da fala |
| animação | `Loot` em "ponha": pousa a lata, o terceiro → `Emote:stop` em "pare" | completa as três e faz o gesto de parar na palavra |
| animais | nenhum: cozinha fechada; vida pela luz do lampião e pela chama ao fundo | nada disputa a ação |
| objetos | `movel.fixtures_counters_01_45` parede@19,3; `objeto.steak` bancada@19.74,2.88 (o primeiro); `objeto.carrots_ground` bancada@19.94,3 (o segundo); `objeto.canopenpotatoes` bancada@19.6,3.05 (entra ao pousar); `objeto.lantern_hurricane` mesa@18.58,5.68 (aceso); `movel.appliances_cooking_01_17` parede@17,3 (a lenha, aceso); `objeto.canopencorn` mesa@18.06,6.1 (continua no lugar), bancada@15.62,3 (continua no lugar); `objeto.cookingpotground` mesa@17.74,5.79 (continua no lugar); `objeto.potato_ground` bancada@15.78,2.86 (continua no lugar); `objeto.cookingpotsoup_ground` fogao@16.8,2.9 (continua no lugar); `objeto.cabbage_ground` bancada@15.4,2.9 (continua no lugar); `objeto.canopencarrots` bancada@15.5,2.78 (continua no lugar) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | médio: ele e os três ingredientes; aproxima até "pare" | tipo diferente da tomada anterior |
| transição | corte: muda de lugar: do fogão para a bancada | troca com motivo |
| duração | 5,9 s | medida na voz provisória |
| som | `som.ambiente_e_clima_campfire_wav`* a lenha estala no Fogão Antigo | som só com causa |
| modal | B · `Q.bloco` CULINÁRIA 0: SÓ 3: CARNE em "ponha", LEGUME em "três", LATA em "diferentes" → TRISTEZA −15 em "isso" (verde) · ficha lateral: NÃO QUEIME: +20 DE TRISTEZA E SÓ MATA 1/3 DA FOME (`prato-queimado-humor`) | cada peça entra na sua palavra |
| fato | `prato-limite-nivel` | 3 × −5 = −15 |
| linha do tempo | 0–2,5 s: pousa a lata ao lado da carne e da cenoura; 2,5–4 s: mão aberta, pare; 4–5,5 s: baixa a mão e sorri em "quinze" | a ação acompanha a fala |

```tomada
{"fala": "Então, com Culinária zero, ponha três diferentes e pare: isso tira quinze de tristeza.",
 "lugar": "cenario.casaDentro:bancada da direita@19,3.5",
 "hora": [18.8, 18.85],
 "acoes": [{"acao": "Loot", "palavra": "ponha", "alvo": "bancada@19.6,3.05", "larga": {"item": "Base.CannedPotatoOpen", "mao": "L", "onde": "bancada@19.6,3.05"}}, {"acao": "Emote:stop", "palavra": "pare", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": "Base.CannedPotatoOpen"},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "três", "numeros": ["15", "0", "3"], "nivel": "B"}],
 "objetos": ["movel.fixtures_counters_01_45", {"id": "objeto.steak", "onde": "bancada@19.74,2.88", "estado": "o primeiro"}, {"id": "objeto.carrots_ground", "onde": "bancada@19.94,3", "estado": "o segundo"}, {"id": "objeto.canopenpotatoes", "onde": "bancada@19.6,3.05", "estado": "entra ao pousar"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.58,5.68", "estado": "aceso"}, {"id": "movel.appliances_cooking_01_17", "onde": "parede@17,3", "estado": "a lenha, aceso"}, {"id": "objeto.canopencorn", "onde": "mesa@18.06,6.1", "estado": "continua no lugar"}, {"id": "objeto.cookingpotground", "onde": "mesa@17.74,5.79", "estado": "continua no lugar"}, {"id": "objeto.potato_ground", "onde": "bancada@15.78,2.86", "estado": "continua no lugar"}, {"id": "objeto.canopencorn", "onde": "bancada@15.62,3", "estado": "continua no lugar"}, {"id": "objeto.cookingpotsoup_ground", "onde": "fogao@16.8,2.9", "estado": "continua no lugar"}, {"id": "objeto.cabbage_ground", "onde": "bancada@15.4,2.9", "estado": "continua no lugar"}, {"id": "objeto.canopencarrots", "onde": "bancada@15.5,2.78", "estado": "continua no lugar"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_17", "acesa": true}],
 "sons": [{"id": "som.ambiente_e_clima_campfire_wav", "causa": "a lenha estala no Fogão Antigo", "ambiente": true}],
 "derivados": [],
 "fato": {"ids": ["prato-limite-nivel"], "conta": "3 × −5 = −15"},
 "transicao": {"tipo": "corte", "motivo": "muda de lugar: do fogão para a bancada"},
 "entra_de": "corte: chega à bancada",
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "três", "onde": "cena", "ve": "carne, cenoura e lata juntas", "id": "objeto.carrots_ground"}, {"palavra": "pare", "onde": "animacao", "ve": "a mão aberta para"}, {"palavra": "isso", "onde": "modal", "ve": "tristeza a menos: 15"}]},
 "reacoes": [{"tipo": "alegria", "palavra": "quinze"}]}
```

### T9 · extra · treinar libera os seis
| campo | decisão | motivo |
|---|---|---|
| fala | Cada ingrediente posto treina a Culinária. No nível três, seis diferentes tiram trinta de tristeza. | por que o limite passa: cozinhar treina; paga o "até seis" |
| lugar | `cenario.casaDentro`*, fogão@16.35,3.5 | o ensopado quase pronto |
| luz | 19 h 03 → 19 h 06; depois do pôr do sol de inverno (17 h 11), azul escuro na janela; Lampião (Aceso) na mesa e Fogão Antigo a lenha aceso, luz quente | a hora só avança; as duas fontes ficam acesas o vídeo inteiro |
| roupa | suéter de gola redonda, avental branco, calça verde-oliva e sapato marrom, com respingo de comida no avental; sem chapéu, sem luva, sem mochila | roupa por cenário (P20): cozinha no inverno; igual no vídeo inteiro |
| mão | Lata de Cenoura (Aberta) na direita e, com o braço abaixado, a de Batata; a esquerda firma a panela pela alça | o item da mão é o da fala |
| animação | `Loot:high` em "posto" (despeja a cenoura) → `Loot:high` em "diferentes" (despeja a batata) | põe o sexto ingrediente na palavra: cozinhar é o que treina |
| animais | nenhum: cozinha fechada; vida pela chama do fogão e pelo vapor da panela | nada disputa a ação |
| objetos | `movel.appliances_cooking_01_17` parede@17,3 (a lenha, aceso); `objeto.cookingpotsoup_ground` fogao@16.8,2.9 (cheio); `movel.fixtures_counters_01_45` parede@16,3; `objeto.canopencorn` bancada@15.2,2.85 (aberta e vazia: já foi para a panela); `objeto.canopenpeas` bancada@15.35,3 (aberta e vazia: já foi para a panela); `objeto.canopentomatoes` bancada@15.5,2.85 (aberta e vazia: já foi para a panela); `objeto.canopencarrots` mão direita; `objeto.canopenpotatoes` mão direita (a segunda lata, em "diferentes"); `objeto.cabbage_ground` bancada@15,3 (o que sobrou do corte: o sexto ingrediente); `objeto.lantern_hurricane` mesa@18.58,5.68 (aceso) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | do alto: ele no fogão, a fila de latas usadas e a cozinha em volta | tipo diferente da tomada anterior |
| transição | corte: passagem de tempo: o ensopado já encheu | troca com motivo |
| duração | 6,8 s | medida na voz provisória |
| som | `som.jogo_b42_player_cooking_add_item_in_recipe_02_ogg`* o ingrediente cai na panela; `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`* o ingrediente cai na panela; `som.jogo_b42_player_cooking_boiling_ogg`* o ensopado ferve no fogão | som só com causa |
| modal | B · `Q.bloco` TREINO DE CULINÁRIA: CADA INGREDIENTE CONTA em "treina" · contador até NÍVEL 3 em "três" · SEIS TIRAM 30 de tristeza em "tiram" (verde) · ficha lateral: CUBO DE CALDO: −6 DE TRISTEZA NO ENSOPADO (`prato-tempero`) | cada peça entra na sua palavra |
| fato | `prato-xp`, `prato-limite-nivel` | nível 3 em diante: 6 × −5 = −30 |
| linha do tempo | 0–2 s: despeja a cenoura; 2–6,5 s: despeja a batata, o sexto diferente, em "diferentes" e sorri em "trinta" | a ação acompanha a fala |

```tomada
{"fala": "Cada ingrediente posto treina a Culinária. No nível três, seis diferentes tiram trinta de tristeza.",
 "lugar": "cenario.casaDentro:fogão@16.35,3.5",
 "hora": [19.05, 19.1],
 "acoes": [{"acao": "Loot:high", "palavra": "posto", "alvo": "panela@16.8,2.9"}, {"acao": "Loot:high", "palavra": "diferentes", "alvo": "panela@16.8,2.9"}],
 "maos_inicio": {"R": "Base.CannedCarrotsOpen", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": null},
 "modais": [{"palavra": "treina", "numeros": ["3", "30"], "nivel": "B"}],
 "objetos": ["movel.fixtures_counters_01_45", {"id": "movel.appliances_cooking_01_17", "onde": "parede@17,3", "estado": "a lenha, aceso"}, {"id": "objeto.cookingpotsoup_ground", "onde": "fogao@16.8,2.9", "estado": "cheio"}, {"id": "objeto.canopencorn", "onde": "bancada@15.2,2.85", "estado": "aberta e vazia: já foi para a panela"}, {"id": "objeto.canopenpeas", "onde": "bancada@15.35,3", "estado": "aberta e vazia: já foi para a panela"}, {"id": "objeto.canopentomatoes", "onde": "bancada@15.5,2.85", "estado": "aberta e vazia: já foi para a panela"}, {"id": "objeto.canopencarrots", "onde": "mão direita"}, {"id": "objeto.canopenpotatoes", "onde": "mão direita", "estado": "a segunda lata, em \"diferentes\""}, {"id": "objeto.cabbage_ground", "onde": "bancada@15,3", "estado": "o que sobrou do corte: o sexto ingrediente"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.58,5.68", "estado": "aceso"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_17", "acesa": true}],
 "sons": [{"id": "som.jogo_b42_player_cooking_add_item_in_recipe_02_ogg", "causa": "o ingrediente cai na panela"}, {"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "o ingrediente cai na panela"}, {"id": "som.jogo_b42_player_cooking_boiling_ogg", "causa": "o ensopado ferve no fogão", "ambiente": true}],
 "derivados": [],
 "fato": {"ids": ["prato-xp", "prato-limite-nivel"], "conta": "nível 3 em diante: 6 × −5 = −30"},
 "transicao": {"tipo": "corte", "motivo": "passagem de tempo: o ensopado já encheu"},
 "entra_de": "corte: chega ao fogão",
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "três", "onde": "modal", "ve": "Culinária no nível 3"}, {"palavra": "diferentes", "onde": "cena", "ve": "as latas diferentes já usadas", "id": "objeto.canopenpeas"}, {"palavra": "tiram", "onde": "modal", "ve": "tristeza a menos: 30"}]},
 "reacoes": [{"tipo": "alegria", "palavra": "trinta"}]}
```

### T10 · fecho · a regra
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: varie o ensopado e, com Culinária zero, pare no terceiro ingrediente. | a regra em uma frase, com a palavra do gancho |
| lugar | `cenario.casaDentro`*, mesa@17.2,6 | volta à mesa do gancho, agora com o prato certo |
| luz | 19 h 12 → 19 h 15; depois do pôr do sol de inverno (17 h 11), azul escuro na janela; Lampião (Aceso) na mesa e Fogão Antigo a lenha aceso, luz quente | a hora só avança; as duas fontes ficam acesas o vídeo inteiro |
| roupa | suéter de gola redonda, avental branco, calça verde-oliva e sapato marrom, com respingo de comida no avental; sem chapéu, sem luva, sem mochila | roupa por cenário (P20): cozinha no inverno; igual no vídeo inteiro |
| mão | mãos livres; a Tigela de Ensopado já está na mesa | o item da mão é o da fala |
| animação | `Loot` em "varie": ajeita a tigela servida → `Emote:stop` em "pare" | ajeita o prato certo na mesa e faz o gesto de parar na palavra |
| animais | um camundongo parado no piso, sem ninguém comentar | nada disputa a ação |
| objetos | `movel.furniture_tables_high_01_8` cozinha@18,6; `objeto.bowlsoup_ground` mesa@17.95,5.95 (servida em T10); `objeto.canopencorn` mesa@18.3,5.8 (aberta), bancada@15.2,2.85 (continua no lugar); `objeto.canopenpeas` mesa@18.47,6 (aberta), bancada@15.35,3 (continua no lugar); `objeto.canopenpotatoes` mesa@18.64,5.8 (aberta); `objeto.lantern_hurricane` mesa@18.58,5.68 (aceso); `movel.appliances_cooking_01_17` parede@17,3 (a lenha, aceso); `objeto.cookingpotsoup_ground` fogao@16.8,2.9 (continua no lugar); `objeto.cabbage_ground` bancada@15,3 (continua no lugar); `objeto.canopentomatoes` bancada@15.45,2.85 (continua no lugar); `animal.mouse` chão@15.95,5.7 (parado, atento) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | perto: a tigela, as três latas e ele | tipo diferente da tomada anterior |
| transição | corte: passagem de tempo: já serviu, e a mesa tem o prato | troca com motivo |
| duração | 5,6 s | medida na voz provisória |
| som | `som.ambiente_e_clima_campfire_wav`* a lenha estala no Fogão Antigo | som só com causa |
| modal | B · `Q.bloco` ENSOPADO (lista): VARIE em "varie" · CULINÁRIA 0: PARE NO TERCEIRO em "com Culinária" · ficha lateral: A REGRA VALE NA SOPA, NA SALADA, NO SANDUÍCHE (`prato-variedade`, `prato-repetido`) | cada peça entra na sua palavra |
| fato | `prato-variedade`, `prato-limite-nivel` | sem conta nova |
| linha do tempo | 0–2 s: ajeita a tigela cheia ao lado das três latas; 2–3 s: endireita o corpo; em "pare" faz o gesto de parar | a ação acompanha a fala |

```tomada
{"fala": "Resumindo: varie o ensopado e, com Culinária zero, pare no terceiro ingrediente.",
 "lugar": "cenario.casaDentro:mesa@17.2,6",
 "hora": [19.2, 19.25],
 "acoes": [{"acao": "Loot", "palavra": "varie", "alvo": "mesa@17.95,5.95"}, {"acao": "Emote:stop", "palavra": "pare", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "varie", "numeros": ["0"], "nivel": "B"}],
 "objetos": ["movel.furniture_tables_high_01_8", {"id": "objeto.bowlsoup_ground", "onde": "mesa@17.95,5.95", "estado": "servida em T10"}, {"id": "objeto.canopencorn", "onde": "mesa@18.3,5.8", "estado": "aberta"}, {"id": "objeto.canopenpeas", "onde": "mesa@18.47,6", "estado": "aberta"}, {"id": "objeto.canopenpotatoes", "onde": "mesa@18.64,5.8", "estado": "aberta"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.58,5.68", "estado": "aceso"}, {"id": "movel.appliances_cooking_01_17", "onde": "parede@17,3", "estado": "a lenha, aceso"}, {"id": "objeto.cookingpotsoup_ground", "onde": "fogao@16.8,2.9", "estado": "continua no lugar"}, {"id": "objeto.cabbage_ground", "onde": "bancada@15,3", "estado": "continua no lugar"}, {"id": "objeto.canopencorn", "onde": "bancada@15.2,2.85", "estado": "continua no lugar"}, {"id": "objeto.canopenpeas", "onde": "bancada@15.35,3", "estado": "continua no lugar"}, {"id": "objeto.canopentomatoes", "onde": "bancada@15.45,2.85", "estado": "continua no lugar"}, {"id": "animal.mouse", "onde": "chão@15.95,5.7", "estado": "parado, atento"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_17", "acesa": true}],
 "sons": [{"id": "som.ambiente_e_clima_campfire_wav", "causa": "a lenha estala no Fogão Antigo", "ambiente": true}],
 "derivados": [],
 "fato": {"ids": ["prato-variedade", "prato-limite-nivel"], "conta": "sem conta nova"},
 "transicao": {"tipo": "corte", "motivo": "passagem de tempo: já serviu, e a mesa tem o prato"},
 "entra_de": "corte: volta para a mesa",
 "exemplo": {"tipo": "recap", "partes": [{"palavra": "varie", "onde": "cena", "ve": "três latas diferentes ao lado do prato", "id": "objeto.canopenpeas"}, {"palavra": "pare", "onde": "animacao", "ve": "a mão aberta para"}]}}
```

### T11 · fecho · pergunta e aceno
| campo | decisão | motivo |
|---|---|---|
| fala | O que vai no seu? Manda pra quem só põe milho. | pergunta de resposta curta e envio ligado ao tema |
| lugar | `cenario.casaDentro`*, mesa@17.2,6 | mesmo ponto: a câmera só sobe |
| luz | 19 h 15 → 19 h 18; depois do pôr do sol de inverno (17 h 11), azul escuro na janela; Lampião (Aceso) na mesa e Fogão Antigo a lenha aceso, luz quente | a hora só avança; as duas fontes ficam acesas o vídeo inteiro |
| roupa | suéter de gola redonda, avental branco, calça verde-oliva e sapato marrom, com respingo de comida no avental; sem chapéu, sem luva, sem mochila | roupa por cenário (P20): cozinha no inverno; igual no vídeo inteiro |
| mão | mãos livres | o item da mão é o da fala |
| animação | olha para a câmera e faz `Emote:wavehi` em "Manda" | despedida |
| animais | nenhum bicho; um zumbi passa andando do lado de fora da janela, a mais de 3 m dele | nada disputa a ação |
| objetos | `movel.furniture_tables_high_01_8` cozinha@18,6; `objeto.bowlsoup_ground` mesa@17.95,5.95 (servida em T10); `objeto.canopencorn` mesa@18.3,5.8 (aberta), bancada@15.2,2.85 (continua no lugar); `objeto.canopenpeas` mesa@18.47,6 (aberta), bancada@15.35,3 (continua no lugar); `objeto.canopenpotatoes` mesa@18.64,5.8 (aberta); `objeto.lantern_hurricane` mesa@18.58,5.68 (aceso); `movel.appliances_cooking_01_17` parede@17,3 (a lenha, aceso); `objeto.cookingpotsoup_ground` fogao@16.8,2.9 (continua no lugar); `objeto.cabbage_ground` bancada@15,3 (continua no lugar); `objeto.canopentomatoes` bancada@15.45,2.85 (continua no lugar); `zumbi.traje_postal_m` fora@19,1.6 (passa andando pelo quintal); `animal.mouse` chão@16.4,4.3 (corre rente aos armários) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | sobe dele até a cozinha inteira e segura | tipo diferente da tomada anterior |
| transição | mistura: mesma pose e mesmo lugar: a câmera continua | troca com motivo |
| duração | 3,6 s | medida na voz provisória |
| som | `som.ambiente_e_clima_campfire_wav`* a lenha estala no Fogão Antigo | som só com causa |
| modal | C · `Q.bloco` O QUE VAI NO SEU?: cinco ícones de ingrediente a partir de "vai" (bife, brócolis, cogumelo, camundongo morto, queijo), sem comentar · ficha lateral: TAMBÉM ENTRA: LINGUIÇA, BATATA, REPOLHO (`cozinha-ensopado-aceita`) | cada peça entra na sua palavra |
| fato | `cozinha-ensopado-aceita` | nenhum: pergunta |
| linha do tempo | 0–1 s: vira para a câmera; 1–3,4 s: acena, e a câmera sobe até a cozinha inteira | a ação acompanha a fala |

```tomada
{"fala": "O que vai no seu? Manda pra quem só põe milho.",
 "lugar": "cenario.casaDentro:mesa@17.2,6",
 "hora": [19.25, 19.3],
 "acoes": [{"acao": "Emote:wavehi", "palavra": "Manda", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "sobe", "excecao": null},
 "modais": [{"palavra": "seu", "numeros": [], "nivel": "C"}],
 "objetos": ["movel.furniture_tables_high_01_8", {"id": "objeto.bowlsoup_ground", "onde": "mesa@17.95,5.95", "estado": "servida em T10"}, {"id": "objeto.canopencorn", "onde": "mesa@18.3,5.8", "estado": "aberta"}, {"id": "objeto.canopenpeas", "onde": "mesa@18.47,6", "estado": "aberta"}, {"id": "objeto.canopenpotatoes", "onde": "mesa@18.64,5.8", "estado": "aberta"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@18.58,5.68", "estado": "aceso"}, {"id": "movel.appliances_cooking_01_17", "onde": "parede@17,3", "estado": "a lenha, aceso"}, {"id": "objeto.cookingpotsoup_ground", "onde": "fogao@16.8,2.9", "estado": "continua no lugar"}, {"id": "objeto.cabbage_ground", "onde": "bancada@15,3", "estado": "continua no lugar"}, {"id": "objeto.canopencorn", "onde": "bancada@15.2,2.85", "estado": "continua no lugar"}, {"id": "objeto.canopenpeas", "onde": "bancada@15.35,3", "estado": "continua no lugar"}, {"id": "objeto.canopentomatoes", "onde": "bancada@15.45,2.85", "estado": "continua no lugar"}, {"id": "zumbi.traje_postal_m", "onde": "fora@19,1.6", "estado": "passa andando pelo quintal"}, {"id": "animal.mouse", "onde": "chão@16.4,4.3", "estado": "corre rente aos armários"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true}, {"id": "movel.appliances_cooking_01_17", "acesa": true}],
 "sons": [{"id": "som.ambiente_e_clima_campfire_wav", "causa": "a lenha estala no Fogão Antigo", "ambiente": true}],
 "derivados": [],
 "fato": {"ids": ["cozinha-ensopado-aceita"], "conta": "nenhum: pergunta"},
 "transicao": {"tipo": "mistura", "motivo": "mesma pose e mesmo lugar: a câmera continua"},
 "entra_de": "T10.fim",
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "seu", "onde": "cena", "ve": "a tigela de ensopado servida", "id": "objeto.bowlsoup_ground"}]}}
```

## Voz (ElevenLabs)
Pausas: 1,2 s entre degraus e até 0,8 s dentro. Provisória primeiro; ElevenLabs só com o ok do Bruno.

[curioso] Seis latas de milho no ensopado. Você comeu tudo e ficou mais triste. Por quê?

[calmo] Primeiro, o básico: o ensopado você monta na panela, com até seis ingredientes.
Encha uma panela com água, clique nela com o botão direito e escolha Criar Ensopado. Depois, leve ao fogo.

[sério] E o humor? No começo, cada ingrediente diferente tira cinco de tristeza.
Só que repetir estraga. O segundo milho não muda nada. Do terceiro em diante, cada um põe tristeza.
Por isso, seis milhos dão vinte e cinco de tristeza. Acima de vinte, você fica Triste, e suas ações passam a demorar mais.
Então é só variar até seis? Não, se a sua Culinária for zero. Ela é a habilidade de cozinhar.
Com zero, o quarto ingrediente diferente não ajuda. O quinto já devolve tristeza.

[confiante] Então, com Culinária zero, ponha três diferentes e pare: isso tira quinze de tristeza.
Cada ingrediente posto treina a Culinária. No nível três, seis diferentes tiram trinta de tristeza.

[animado] Resumindo: varie o ensopado e, com Culinária zero, pare no terceiro ingrediente.
O que vai no seu? Manda pra quem só põe milho.

## Capa
- **Título (2 linhas):** PARE NO / 3º INGREDIENTE
- **Pose:** ele de avental ao lado do fogão, lata de milho erguida, panela cheia no tampo.
- **Item na mão:** `objeto.canopencorn`.
- **Ícones:** Item_CannedCornOpen, Mood_Sad.
- **Chip:** CULINÁRIA 0. Grupo COMIDA, roxo `#C77DFF` (o mesmo do EP64). Pronta em `referencias/capas/finais/ep65.jpg`.

## Textos por rede
**Instagram**
Seis latas de milho no ensopado. Você comeu tudo e ficou mais triste.
▪ Ingrediente diferente tira tristeza; do terceiro igual em diante, põe
▪ Culinária 0: pare no terceiro ingrediente
▪ Culinária 3: os seis diferentes valem
O que vai no seu ensopado?
Salva e manda pra quem joga com você.
Canal de fã, não oficial.
#projectzomboid #zomboid #pzdicas #build42 #sobrevivencia

**TikTok**
Repetir demais o mesmo ingrediente deixa seu personagem triste no Project Zomboid. Com quantos ingredientes você faz o ensopado? #projectzomboid #zomboid #pzdicas #build42

**YouTube**
Título: Como fazer ensopado sem ficar triste, para iniciantes (B42) | Project Zomboid
Descrição: Quantos ingredientes pôr na panela, por que repetir é ruim e por que parar no terceiro com Culinária zero, na B42.22. Canal de fã, não oficial. #projectzomboid #zomboid #shorts

## Ideias para outros vídeos
- **Sal e outros temperos:** não contam no limite de ingredientes e tiram tristeza e tédio (`prato-tempero`: Sal 2 e 2; Cubo de Caldo 6 e 6). Saiu deste vídeo na v2.
- **Lata não é igual a fresco:** o jogo compara o item exato; Lata de Milho e Milho contam como diferentes.
- **Culinária 10:** o ingrediente gasta 30% menos e passa mais calorias (`cozinha-nivel-nutricao`, nunca usado).
- **Quente ou frio:** ensopado quente tira mais 2 de tristeza; frio devolve 2.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- Itens com `*` no elenco: aprovar na Central.
- O jogo não tem clipe para juntar ingrediente nem para abrir a lata nesta pose: usamos a mão com a lata sobre a panela (`Loot:high`). É encenação, não regra.
- Careta, suspiro e sorriso são expressão além do jogo; o único sinal do jogo é o ícone Triste.
- T0: Triste aparece se a tristeza passar de 20. Por isso ele come a panela inteira, sem talher.
- Os valores do prato são do código; não foi feito teste dentro do jogo.
