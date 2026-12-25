---
ep: 66
tema: Comida estragando (estoque de carne e o corte de energia)
responsavel: bruno
status: aprovado
tomadas: aprovadas 24/12 (revisor)
nicho: Interior da casa
build: B42.22
fatos: [est-estados, est-congela, est-descongela, est-idade-guardada, est-batata, comida-carne-bovina, ene-corte-luz, est-freezer-em-cima, movel-appliances-refrigeration-01-0, est-geladeira, est-cozinhar-idade, comp-podre, cocho-podre, comida-coxa-de-frango, comida-bacon, comida-presunto, comida-salame, comida-cebola, cons-vegetais, comida-lata-fechada, comida-macarrao, comida-manteiga-de-amendoim, ene-gerador-consumo, ene-gerador-falha]
luz: tarde de verão na cozinha (14 h → 16 h 39); sol pela janela e luminária acesa até o corte de energia (T5); depois, só o sol
estacao: verão
acao: guardar e tirar carne do freezer (`Loot:high`), sem luta
destaque: verde-mofo; nível A em T0 (40 carnes para perder) e T7 (congelar não rejuvenesce)
variacoes: objeto.beef, objeto.beefrotten, objeto.potato_ground, objeto.lamp
---

# EP66 — 40 carnes no freezer, 4 dias · ROTEIRO v2

**Gancho:** "Seu freezer tem quarenta carnes. Se a energia cair, todas apodrecem em pouco mais de quatro dias."
**Virada (capa):** CARNE CONGELADA / NÃO REJUVENESCE
**Regra prática:** congele a carne ainda fresca e guarde batata para quando a energia acabar.

**O que mudou da v1 (24/12):** saíram a luta e os zumbis entrando na casa (P34: uma ação por tomada) e o lampião aceso de dia (L8); o corte de energia aparece na luminária e no zumbido que param juntos; as falas densas foram divididas (10 → 13 tomadas, uma ideia por fala); o gancho agora é condição ("se a energia cair"). Versão anterior: `versoes/ep66-comida-estragando-roteiro-v1.md`.

## Por que este ângulo
- "Comida que estraga" foi tema fraco (`canal/regras-conteudo-redes.md` §4). Aqui o assunto é o **estoque com data para sumir**.
- **EP06** disse que a geladeira dobra o prazo: na B42.22 são 5 vezes. Não repetir o número antigo.
- **EP46** já disse que congelar leva 4 horas. Aqui isso é só a ponte para o que ele não disse: o que acontece quando a energia cai.
- **EP65 (pratos)** é vizinho: aqui ninguém cozinha. EP35 e EP56 (conserva e composteira) ficam fora.

## Contas (conferidas em 24/12 no código, B42.22 Steam 26486631)
- **40 carnes:** freezer com capacidade 20 ÷ 0,5 por Carne Bovina.
- **Pouco mais de 4 dias:** 1 h 30 para descongelar + 4 dias até apodrecer, para carne que entrou fresca (idade zero). Mais velha, dura menos: por isso a T8 diz "até".
- **Freezer em cima:** a Geladeira Branca tem `FreezerPosition` High no arquivo do jogo (`est-freezer-em-cima`).
- **Dias 14 a 30:** só Apocalipse e Extinção; a fala diz o modo.

## Exceção registrada: o lugar
- `cenario_para.py` não achou cenário adaptado para cozinha. `casaSuburbio` evita repetir o `casaDentro` do EP65. Os móveis da cozinha foram levados para as paredes que a câmera vê. O mapa nasce em inverno: só neste vídeo, sem neve e com grama de verão.

## Curva de retenção
| T | o que prende |
|---|---|
| 0 | **gancho**: 40 carnes para perder |
| 1 | a carne tem idade |
| 2 | 2 dias, 4 dias |
| 3 | como parar o relógio |
| 4 | 4 horas e congela |
| 5 | **problema**: a energia acaba, a luz cai na tela |
| 6 | 1 h 30 e volta a envelhecer |
| 7 | **VIRADA**: congelar não rejuvenesce |
| 8 | fresca × quase podre |
| 9 | o que fazer com a carne |
| 10 | 280 dias da batata |
| 11 | a regra em uma frase |
| 12 | a pergunta e o envio |

## Identidade
| item | EP66 |
|---|---|
| paleta | parede branca, sol de verão, vermelho da camisa; verde-mofo `#7A9A3A` só no que estragou |
| luz | tarde; a luminária da bancada apaga em "acaba" e não volta |
| câmera | na altura do freezer e da bancada; do alto no corte de energia e em "o que fazer" |
| ação-assinatura | guardar e tirar do freezer |
| objeto-símbolo | a Geladeira Branca, com a porta de cima aberta e cheia de carne |
| roupa | camisa havaiana vermelha, bermuda jeans e tênis azul; igual no vídeo inteiro |
| difere do vizinho | EP65: cozinha à noite, inverno, fogão a lenha, vermelho-tomate, outra casa |

## Elenco do catálogo
Conferido em 24/12 no `catalogo.json`. `*` = ainda não aprovado na Central.

| tipo | id | função |
|---|---|---|
| personagem | `personagem.sobrevivente` | protagonista |
| cenário | `cenario.sb_casaSuburbio`* | casa; cozinha em x 6 a 12, z 17 a 20 |
| móvel | `movel.appliances_refrigeration_01_0`* | Geladeira Branca, freezer em cima |
| móvel | `movel.furniture_tables_high_01_8`*, `movel.fixtures_counters_01_45`*, `movel.appliances_cooking_01_12`* | mesa, bancada e fogão |
| objeto | `objeto.beef`*, `objeto.beefrotten`*, `objeto.potato_ground`*, `objeto.lamp`*, `objeto.producebox_large`* | carne, batata, luminária e caixote |
| animação | `animacao.s_loothigh`*, `animacao.s_lootmid`*, `animacao.s_lootlow`* | guardar, pegar, pôr no caixote |
| animação | `animacao.s_emotespooked`*, `animacao.s_emotesmellbad`*, `animacao.s_emoteyes`*, `animacao.s_emoteno`*, `animacao.s_emotethumbsdown`*, `animacao.s_thumbsup`*, `animacao.s_emotewavehi`* | reações |
| zumbi | `zumbi.traje_bathrobe_f`* | passa no quintal em T0, T5 e T12 |
| som | `som.jogo_b42_object_container_fridge_transfer_items_01_ogg`*, `som.jogo_b42_object_container_fridge_door_close_01_ogg`*, `som.casa_e_construcao_fridgehum_ogg`*, `som.casa_e_construcao_lightswitch_wav`*, `som.ambiente_e_clima_ambientinsidewind_ogg`* | geladeira, luminária e casa sem energia |

## Modais
Só `Q.bloco`, com cada peça na palavra da voz. Nível A em T0 e T7; o resto é B. Detalhe na linha `modal` de cada ficha.

## Decupagem

### T0 · gancho · quarenta carnes para perder
| campo | decisão | motivo |
|---|---|---|
| fala | Seu freezer tem quarenta carnes. Se a energia cair, todas apodrecem em pouco mais de quatro dias. | uma ideia nova, ligada à fala anterior |
| lugar | `cenario.sb_casaSuburbio`*, geladeira@8.45,17.66 | o assunto da fala no quadro |
| luz | 14 h 00 → 14 h 03; sol de tarde de verão entra pela janela oeste; luminária da bancada acesa | a hora só avança; a luz do teto conta a história da energia |
| roupa | camisa havaiana vermelha, bermuda jeans e tênis azul, sem mochila, sem chapéu | P20: casa no verão; igual no vídeo inteiro |
| mão | Carne Bovina na esquerda; larga em "carnes" | o item da mão é o da fala |
| animação | `Loot:high` em "carnes" → `animacao.s_emotespooked` em "todas" | uma ação clara (P34) |
| animais | nenhum bicho; um zumbi passa andando no quintal, a mais de 3 m dele | nada disputa a ação |
| objetos | `movel.appliances_refrigeration_01_0` parede@9,17 (freezer em cima, ligada); `objeto.lamp` bancada@6,16.85 (acesa); `movel.furniture_tables_high_01_8` cozinha@8,19.8; `objeto.beef` freezer@9,17 (pilha à vista; entra mais uma), mesa@7.42,19.95 (fresca), mesa@7.74,19.8 (não fresca (o jogo usa o mesmo desenho; o estado está na modal)); `zumbi.traje_bathrobe_f` fora@5.08,18 (passa andando pelo quintal, atrás da janela oeste); `objeto.producebox_large` chão@10.75,17.02 (com batatas); `objeto.potato_ground` caixote@10.75,17.02 (no caixote); `objeto.beefrotten` mesa@8.06,19.7 (podre) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | abre do alto na cozinha inteira e desce até ele no freezer aberto | tipo diferente da tomada anterior |
| transição | corte: da abertura para a cozinha | troca com motivo |
| duração | 6,5 s | estimada; acertar pela voz |
| som | `som.jogo_b42_object_container_fridge_transfer_items_01_ogg` a carne entra no freezer; `som.casa_e_construcao_fridgehum_ogg` a geladeira ligada zumbe | som só com causa |
| modal | A · `Q.bloco` SEM ENERGIA: contador 0 → 40 CARNES em "quarenta" · PODRE em "apodrecem" · POUCO MAIS DE 4 DIAS em vermelho, em "pouco" | cada peça entra na sua palavra |
| nota lateral | EM JOGO: cada carne 440 cal; cada uma tira 80 de fome; as 40, 17.600 cal | o que a voz não diz: `comida-carne-bovina`; 40 × 440 = 17.600 |
| fato | `movel-appliances-refrigeration-01-0`, `comida-carne-bovina`, `est-descongela` | 20 de capacidade ÷ 0,5 por carne = 40; 1 h 30 para descongelar + 4 dias |
| linha do tempo | 0–1,5 s: a câmera desce até o freezer cheio; 1,5 s: ele encaixa mais uma carne; 3,5 s: em "todas" se assusta com o tamanho da perda | a ação acompanha a fala |

```tomada
{"fala": "Seu freezer tem quarenta carnes. Se a energia cair, todas apodrecem em pouco mais de quatro dias.", "lugar": "cenario.sb_casaSuburbio:geladeira@8.45,17.66", "hora": [14, 14.05], "acoes": [{"acao": "Loot:high", "palavra": "carnes", "alvo": "freezer@8.95,17.2", "larga": {"item": "Base.Beef", "mao": "L", "onde": "freezer@8.95,17.1"}}, {"acao": "animacao.s_emotespooked", "palavra": "todas", "alvo": "camera"}], "maos_inicio": {"R": null, "L": "Base.Beef"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"}, "modais": [{"palavra": "quarenta", "numeros": ["40", "4"], "nivel": "A"}], "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede@9,17", "estado": "freezer em cima, ligada"}, {"id": "objeto.lamp", "onde": "bancada@6,16.85", "estado": "acesa"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@8,19.8"}, {"id": "objeto.beef", "onde": "freezer@9,17", "estado": "pilha à vista; entra mais uma"}, {"id": "zumbi.traje_bathrobe_f", "onde": "fora@5.08,18", "estado": "passa andando pelo quintal, atrás da janela oeste"}, {"id": "objeto.producebox_large", "onde": "chão@10.75,17.02", "estado": "com batatas"}, {"id": "objeto.potato_ground", "onde": "caixote@10.75,17.02", "estado": "no caixote"}, {"id": "objeto.beef", "onde": "mesa@7.42,19.95", "estado": "fresca"}, {"id": "objeto.beef", "onde": "mesa@7.74,19.8", "estado": "não fresca (o jogo usa o mesmo desenho; o estado está na modal)"}, {"id": "objeto.beefrotten", "onde": "mesa@8.06,19.7", "estado": "podre"}], "fontes": [{"id": "objeto.lamp", "acesa": true}], "sons": [{"id": "som.jogo_b42_object_container_fridge_transfer_items_01_ogg", "causa": "a carne entra no freezer"}, {"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "a geladeira ligada zumbe", "ambiente": true}], "derivados": [{"numero": "40", "motivo": "capacidade 20 do freezer ÷ 0,5 de cada carne"}], "fato": {"ids": ["movel-appliances-refrigeration-01-0", "comida-carne-bovina", "est-descongela"], "conta": "20 de capacidade ÷ 0,5 por carne = 40; 1 h 30 para descongelar + 4 dias"}, "transicao": {"tipo": "corte", "motivo": "da abertura para a cozinha"}, "entra_de": "abertura", "exemplo": {"tipo": "causa", "partes": [{"palavra": "quarenta", "onde": "modal", "ve": "contador de 0 a 40 carnes"}, {"palavra": "carnes", "onde": "cena", "ve": "o freezer aberto, cheio de carne", "id": "objeto.beef"}, {"palavra": "apodrecem", "onde": "modal", "ve": "a carne podre"}]}, "reacoes": [{"tipo": "decepcao", "palavra": "apodrecem"}]}
```

### T1 · fácil · a carne envelhece
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro: a carne envelhece. Vai de Fresco a Não Fresco e termina Podre, conforme os dias passam. | uma ideia nova, ligada à fala anterior |
| lugar | `cenario.sb_casaSuburbio`*, mesa@6.88,19.75 | o assunto da fala no quadro |
| luz | 14 h 06 → 14 h 09; sol de tarde de verão entra pela janela oeste; luminária da bancada acesa | a hora só avança; a luz do teto conta a história da energia |
| roupa | camisa havaiana vermelha, bermuda jeans e tênis azul, sem mochila, sem chapéu | P20: casa no verão; igual no vídeo inteiro |
| mão | mãos livres | o item da mão é o da fala |
| animação | `Loot` em "envelhece" → `animacao.s_emotesmellbad` em "Podre" | uma ação clara (P34) |
| animais | nenhum: cozinha fechada; vida pela cortina, pela poeira no sol e pela luz | nada disputa a ação |
| objetos | `movel.appliances_refrigeration_01_0` parede@9,17 (freezer em cima, ligada); `objeto.lamp` bancada@6,16.85 (acesa); `movel.furniture_tables_high_01_8` cozinha@8,19.8, cozinha@8,19.8; `objeto.beef` mesa@7.42,19.95 (fresca), mesa@7.74,19.8 (não fresca (o jogo usa o mesmo desenho; o estado está na modal)); `objeto.beefrotten` mesa@8.06,19.7 (podre); `objeto.producebox_large` chão@10.75,17.02 (com batatas); `objeto.potato_ground` caixote@10.75,17.02 (no caixote) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | médio, de 3/4: ele e as três carnes na mesa | tipo diferente da tomada anterior |
| transição | corte: fechou o freezer e muda de lugar: da geladeira para a mesa | troca com motivo |
| duração | 6 s | estimada; acertar pela voz |
| som | `som.casa_e_construcao_fridgehum_ogg` a geladeira ligada zumbe | som só com causa |
| modal | B · `Q.bloco` IDADE DA CARNE: FRESCO em "envelhece" → NÃO FRESCO em "Não" → PODRE em "Podre" | cada peça entra na sua palavra |
| nota lateral | E A PODRE?: composteira vira composto; dar a animal, ele não come | o que a voz não diz: `comp-podre`, `cocho-podre` |
| fato | `est-estados` | sem conta |
| linha do tempo | 0–2 s: olha as três carnes; em "envelhece" toca a primeira; em "Podre" sente o cheiro da última e recua a cabeça | a ação acompanha a fala |

```tomada
{"fala": "Primeiro: a carne envelhece. Vai de Fresco a Não Fresco e termina Podre, conforme os dias passam.", "lugar": "cenario.sb_casaSuburbio:mesa@6.88,19.75", "hora": [14.1, 14.15], "acoes": [{"acao": "Loot", "palavra": "envelhece", "alvo": "mesa@7.42,19.95"}, {"acao": "animacao.s_emotesmellbad", "palavra": "Podre", "alvo": "mesa@8.06,19.7"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "envelhece", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede@9,17", "estado": "freezer em cima, ligada"}, {"id": "objeto.lamp", "onde": "bancada@6,16.85", "estado": "acesa"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@8,19.8"}, {"id": "objeto.beef", "onde": "mesa@7.42,19.95", "estado": "fresca"}, {"id": "objeto.beef", "onde": "mesa@7.74,19.8", "estado": "não fresca (o jogo usa o mesmo desenho; o estado está na modal)"}, {"id": "objeto.beefrotten", "onde": "mesa@8.06,19.7", "estado": "podre"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@8,19.8"}, {"id": "objeto.producebox_large", "onde": "chão@10.75,17.02", "estado": "com batatas"}, {"id": "objeto.potato_ground", "onde": "caixote@10.75,17.02", "estado": "no caixote"}], "fontes": [{"id": "objeto.lamp", "acesa": true}], "sons": [{"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "a geladeira ligada zumbe", "ambiente": true}], "derivados": [], "fato": {"ids": ["est-estados"], "conta": "sem conta"}, "transicao": {"tipo": "corte", "motivo": "fechou o freezer e muda de lugar: da geladeira para a mesa"}, "entra_de": "corte: ele chega a outro ponto", "exemplo": {"tipo": "termo", "partes": [{"palavra": "envelhece", "onde": "cena", "ve": "a carne fresca na mesa", "id": "objeto.beef"}, {"palavra": "Não", "onde": "modal", "ve": "a etiqueta NÃO FRESCO"}, {"palavra": "Podre", "onde": "cena", "ve": "a carne podre na mesa", "id": "objeto.beefrotten"}]}, "reacoes": [{"tipo": "nojo", "palavra": "Podre"}]}
```

### T2 · fácil · dois dias e quatro dias
| campo | decisão | motivo |
|---|---|---|
| fala | Fora da geladeira, a Carne Bovina fica fresca por dois dias. Com quatro, está podre. | uma ideia nova, ligada à fala anterior |
| lugar | `cenario.sb_casaSuburbio`*, mesa@6.88,19.75 | o assunto da fala no quadro |
| luz | 14 h 12 → 14 h 15; sol de tarde de verão entra pela janela oeste; luminária da bancada acesa | a hora só avança; a luz do teto conta a história da energia |
| roupa | camisa havaiana vermelha, bermuda jeans e tênis azul, sem mochila, sem chapéu | P20: casa no verão; igual no vídeo inteiro |
| mão | mãos livres; pega Carne Bovina em "Bovina" | o item da mão é o da fala |
| animação | `Loot` em "Bovina" → `Emote:no` em "quatro" | uma ação clara (P34) |
| animais | nenhum: cozinha fechada; vida pela cortina, pela poeira no sol e pela luz | nada disputa a ação |
| objetos | `movel.appliances_refrigeration_01_0` parede@9,17 (freezer em cima, ligada); `objeto.lamp` bancada@6,16.85 (acesa); `movel.furniture_tables_high_01_8` cozinha@8,19.8, cozinha@8,19.8; `objeto.beef` mesa@7.42,19.95 (fresca), mesa@7.74,19.8 (não fresca (o jogo usa o mesmo desenho; o estado está na modal)); `objeto.beefrotten` mesa@8.06,19.7 (podre); `objeto.producebox_large` chão@10.75,17.02 (com batatas); `objeto.potato_ground` caixote@10.75,17.02 (no caixote) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | perto: a mão, a carne fresca e a podre | tipo diferente da tomada anterior |
| transição | mistura: mesmo lugar e mesma pose: a câmera chega | troca com motivo |
| duração | 6 s | estimada; acertar pela voz |
| som | `som.casa_e_construcao_fridgehum_ogg` a geladeira ligada zumbe | som só com causa |
| modal | B · `Q.bloco` CARNE FORA DA GELADEIRA: contador 0 → 2 DIAS FRESCA em "dois" · contador 2 → 4 DIAS PODRE em "quatro" | cada peça entra na sua palavra |
| nota lateral | PODRE EM: coxa de frango 4 dias; bacon 5; presunto 10; salame 15 | o que a voz não diz: `comida-coxa-de-frango`, `comida-bacon`, `comida-presunto`, `comida-salame` |
| fato | `comida-carne-bovina` | sem conta |
| linha do tempo | 0–2 s: a mão vai até a carne fresca; em "Bovina" pega; em "quatro" nega com a cabeça, com a carne podre à vista | a ação acompanha a fala |

```tomada
{"fala": "Fora da geladeira, a Carne Bovina fica fresca por dois dias. Com quatro, está podre.", "lugar": "cenario.sb_casaSuburbio:mesa@6.88,19.75", "hora": [14.2, 14.25], "acoes": [{"acao": "Loot", "palavra": "Bovina", "alvo": "mesa@7.42,19.95", "pega": {"item": "Base.Beef", "mao": "L"}}, {"acao": "Emote:no", "palavra": "quatro", "alvo": "camera"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "dois", "numeros": ["2", "4"], "nivel": "B"}], "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede@9,17", "estado": "freezer em cima, ligada"}, {"id": "objeto.lamp", "onde": "bancada@6,16.85", "estado": "acesa"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@8,19.8"}, {"id": "objeto.beef", "onde": "mesa@7.42,19.95", "estado": "fresca"}, {"id": "objeto.beef", "onde": "mesa@7.74,19.8", "estado": "não fresca (o jogo usa o mesmo desenho; o estado está na modal)"}, {"id": "objeto.beefrotten", "onde": "mesa@8.06,19.7", "estado": "podre"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@8,19.8"}, {"id": "objeto.producebox_large", "onde": "chão@10.75,17.02", "estado": "com batatas"}, {"id": "objeto.potato_ground", "onde": "caixote@10.75,17.02", "estado": "no caixote"}], "fontes": [{"id": "objeto.lamp", "acesa": true}], "sons": [{"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "a geladeira ligada zumbe", "ambiente": true}], "derivados": [], "fato": {"ids": ["comida-carne-bovina"], "conta": "sem conta"}, "transicao": {"tipo": "mistura", "motivo": "mesmo lugar e mesma pose: a câmera chega"}, "entra_de": "T1.fim", "exemplo": {"tipo": "numero", "partes": [{"palavra": "Bovina", "onde": "cena", "ve": "ele pega a Carne Bovina", "id": "objeto.beef"}, {"palavra": "dois", "onde": "modal", "ve": "contador de 0 a 2 dias"}, {"palavra": "quatro", "onde": "modal", "ve": "contador de 2 a 4 dias"}]}}
```

### T3 · médio · guardar no freezer
| campo | decisão | motivo |
|---|---|---|
| fala | Então guarde a carne no freezer, a parte de cima da geladeira. | uma ideia nova, ligada à fala anterior |
| lugar | `cenario.sb_casaSuburbio`*, geladeira@8.45,17.66 | o assunto da fala no quadro |
| luz | 14 h 18 → 14 h 21; sol de tarde de verão entra pela janela oeste; luminária da bancada acesa | a hora só avança; a luz do teto conta a história da energia |
| roupa | camisa havaiana vermelha, bermuda jeans e tênis azul, sem mochila, sem chapéu | P20: casa no verão; igual no vídeo inteiro |
| mão | Carne Bovina na esquerda; larga em "freezer" | o item da mão é o da fala |
| animação | `Loot:high` em "freezer" | uma ação clara (P34) |
| animais | nenhum: cozinha fechada; vida pela cortina, pela poeira no sol e pela luz | nada disputa a ação |
| objetos | `movel.appliances_refrigeration_01_0` parede@9,17 (freezer em cima, ligada); `objeto.lamp` bancada@6,16.85 (acesa); `movel.furniture_tables_high_01_8` cozinha@8,19.8; `objeto.beef` freezer@9,17 (pilha à vista, com espaço para mais uma), mesa@7.74,19.8 (não fresca (o jogo usa o mesmo desenho; o estado está na modal)); `objeto.producebox_large` chão@10.75,17.02 (com batatas); `objeto.potato_ground` caixote@10.75,17.02 (no caixote); `objeto.beefrotten` mesa@8.06,19.7 (podre) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | acompanha a carne da mão até o freezer aberto | tipo diferente da tomada anterior |
| transição | corte: muda de lugar: da mesa para a geladeira, com o freezer já aberto | troca com motivo |
| duração | 5,8 s | estimada; acertar pela voz |
| som | `som.jogo_b42_object_container_fridge_transfer_items_01_ogg` a carne entra no freezer; `som.casa_e_construcao_fridgehum_ogg` a geladeira ligada zumbe | som só com causa |
| modal | B · `Q.bloco` ONDE GUARDAR: CARNE em "guarde" → FREEZER, PARTE DE CIMA em "freezer" | cada peça entra na sua palavra |
| nota lateral | NA GELADEIRA: fresca 10 dias; podre em 20; sem energia, prazo normal | o que a voz não diz: `est-geladeira`; 2 ÷ 0,2 = 10 e 4 ÷ 0,2 = 20 |
| fato | `est-freezer-em-cima` | sem conta |
| linha do tempo | 0–2,5 s: chega com a carne na mão; em "freezer" encaixa a carne na parte de cima; a geladeira aparece inteira | a ação acompanha a fala |

```tomada
{"fala": "Então guarde a carne no freezer, a parte de cima da geladeira.", "lugar": "cenario.sb_casaSuburbio:geladeira@8.45,17.66", "hora": [14.3, 14.35], "acoes": [{"acao": "Loot:high", "palavra": "freezer", "alvo": "freezer@8.95,17.2", "larga": {"item": "Base.Beef", "mao": "L", "onde": "freezer@8.95,17.1"}}], "maos_inicio": {"R": null, "L": "Base.Beef"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "guarde", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede@9,17", "estado": "freezer em cima, ligada"}, {"id": "objeto.lamp", "onde": "bancada@6,16.85", "estado": "acesa"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@8,19.8"}, {"id": "objeto.beef", "onde": "freezer@9,17", "estado": "pilha à vista, com espaço para mais uma"}, {"id": "objeto.producebox_large", "onde": "chão@10.75,17.02", "estado": "com batatas"}, {"id": "objeto.potato_ground", "onde": "caixote@10.75,17.02", "estado": "no caixote"}, {"id": "objeto.beef", "onde": "mesa@7.74,19.8", "estado": "não fresca (o jogo usa o mesmo desenho; o estado está na modal)"}, {"id": "objeto.beefrotten", "onde": "mesa@8.06,19.7", "estado": "podre"}], "fontes": [{"id": "objeto.lamp", "acesa": true}], "sons": [{"id": "som.jogo_b42_object_container_fridge_transfer_items_01_ogg", "causa": "a carne entra no freezer"}, {"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "a geladeira ligada zumbe", "ambiente": true}], "derivados": [], "fato": {"ids": ["est-freezer-em-cima"], "conta": "sem conta"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar: da mesa para a geladeira, com o freezer já aberto"}, "entra_de": "corte: ele chega a outro ponto", "exemplo": {"tipo": "passo", "partes": [{"palavra": "guarde", "onde": "cena", "ve": "a carne na mão dele", "id": "objeto.beef"}, {"palavra": "freezer", "onde": "animacao", "ve": "ele põe a carne na parte de cima da geladeira"}]}, "termos": [{"termo": "freezer", "explica": "a parte de cima da geladeira", "mostra": "modal"}]}
```

### T4 · médio · quatro horas
| campo | decisão | motivo |
|---|---|---|
| fala | Em quatro horas, ela congela e para de envelhecer. | uma ideia nova, ligada à fala anterior |
| lugar | `cenario.sb_casaSuburbio`*, geladeira@8.45,17.66 | o assunto da fala no quadro |
| luz | 14 h 24 → 14 h 27; sol de tarde de verão entra pela janela oeste; luminária da bancada acesa | a hora só avança; a luz do teto conta a história da energia |
| roupa | camisa havaiana vermelha, bermuda jeans e tênis azul, sem mochila, sem chapéu | P20: casa no verão; igual no vídeo inteiro |
| mão | mãos livres | o item da mão é o da fala |
| animação | `Loot:high` em "quatro" | uma ação clara (P34) |
| animais | nenhum: cozinha fechada; vida pela cortina, pela poeira no sol e pela luz | nada disputa a ação |
| objetos | `movel.appliances_refrigeration_01_0` parede@9,17 (freezer em cima, ligada); `objeto.lamp` bancada@6,16.85 (acesa); `movel.furniture_tables_high_01_8` cozinha@8,19.8; `objeto.producebox_large` chão@10.75,17.02 (com batatas); `objeto.potato_ground` caixote@10.75,17.02 (no caixote); `objeto.beef` mesa@7.74,19.8 (não fresca (o jogo usa o mesmo desenho; o estado está na modal)); `objeto.beefrotten` mesa@8.06,19.7 (podre) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | perto: a porta do freezer fecha | tipo diferente da tomada anterior |
| transição | mistura: mesma pose e mesmo lugar: ele já trouxe a porta para perto; a câmera chega | troca com motivo |
| duração | 4,6 s | estimada; acertar pela voz |
| som | `som.jogo_b42_object_container_fridge_door_close_01_ogg` ele fecha a porta do freezer; `som.casa_e_construcao_fridgehum_ogg` a geladeira ligada zumbe | som só com causa |
| modal | B · `Q.bloco` NO FREEZER: contador 0 → 4 HORAS em "quatro" · CONGELADA, NÃO ENVELHECE em "congela" | cada peça entra na sua palavra |
| nota lateral | ENVELHECE: na mesa normal; geladeira 5× mais lento | o que a voz não diz: `est-geladeira` |
| fato | `est-congela` | sem conta |
| linha do tempo | o ar frio escorre do freezer; em "quatro" empurra a porta e ela fecha; depois vira para a câmera | a ação acompanha a fala |

```tomada
{"fala": "Em quatro horas, ela congela e para de envelhecer.", "lugar": "cenario.sb_casaSuburbio:geladeira@8.45,17.66", "hora": [14.4, 14.45], "acoes": [{"acao": "Loot:high", "palavra": "quatro", "alvo": "porta do freezer@8.6,17.5"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "quatro", "numeros": ["4"], "nivel": "B"}], "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede@9,17", "estado": "freezer em cima, ligada"}, {"id": "objeto.lamp", "onde": "bancada@6,16.85", "estado": "acesa"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@8,19.8"}, {"id": "objeto.producebox_large", "onde": "chão@10.75,17.02", "estado": "com batatas"}, {"id": "objeto.potato_ground", "onde": "caixote@10.75,17.02", "estado": "no caixote"}, {"id": "objeto.beef", "onde": "mesa@7.74,19.8", "estado": "não fresca (o jogo usa o mesmo desenho; o estado está na modal)"}, {"id": "objeto.beefrotten", "onde": "mesa@8.06,19.7", "estado": "podre"}], "fontes": [{"id": "objeto.lamp", "acesa": true}], "sons": [{"id": "som.jogo_b42_object_container_fridge_door_close_01_ogg", "causa": "ele fecha a porta do freezer"}, {"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "a geladeira ligada zumbe", "ambiente": true}], "derivados": [], "fato": {"ids": ["est-congela"], "conta": "sem conta"}, "transicao": {"tipo": "mistura", "motivo": "mesma pose e mesmo lugar: ele já trouxe a porta para perto; a câmera chega"}, "entra_de": "T3.fim", "exemplo": {"tipo": "causa", "partes": [{"palavra": "quatro", "onde": "modal", "ve": "contador de 0 a 4 horas"}, {"palavra": "congela", "onde": "modal", "ve": "CONGELADA: NÃO ENVELHECE"}]}}
```

### T5 · médio · a energia acaba
| campo | decisão | motivo |
|---|---|---|
| fala | Mas o freezer precisa de energia. No modo Apocalipse, ela acaba entre os dias catorze e trinta da partida. | uma ideia nova, ligada à fala anterior |
| lugar | `cenario.sb_casaSuburbio`*, geladeira@8.45,17.66 | o assunto da fala no quadro |
| luz | 14 h 30 → 14 h 33; sol de tarde de verão entra pela janela oeste; luminária da bancada acesa, apaga em "acaba" | a hora só avança; a luz do teto conta a história da energia |
| roupa | camisa havaiana vermelha, bermuda jeans e tênis azul, sem mochila, sem chapéu | P20: casa no verão; igual no vídeo inteiro |
| mão | mãos livres | o item da mão é o da fala |
| animação | `Loot` em "energia" → `animacao.s_emotespooked` em "acaba" | uma ação clara (P34) |
| animais | nenhum bicho; um zumbi passa andando no quintal, a mais de 3 m dele | nada disputa a ação |
| objetos | `movel.appliances_refrigeration_01_0` parede@9,17 (freezer em cima, ligada; desliga em "acaba"); `objeto.lamp` bancada@6,16.85 (apaga em "acaba"); `movel.furniture_tables_high_01_8` cozinha@8,19.8; `zumbi.traje_bathrobe_f` fora@5.08,18 (passa andando pelo quintal, atrás da janela oeste); `objeto.producebox_large` chão@10.75,17.02 (com batatas); `objeto.potato_ground` caixote@10.75,17.02 (no caixote); `objeto.beef` mesa@7.74,19.8 (não fresca (o jogo usa o mesmo desenho; o estado está na modal)); `objeto.beefrotten` mesa@8.06,19.7 (podre) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | do alto: a cozinha inteira, com a luminária e a geladeira no quadro | tipo diferente da tomada anterior |
| transição | corte: plano aberto para ver a luz cair | troca com motivo |
| duração | 6,4 s | estimada; acertar pela voz |
| som | `som.casa_e_construcao_fridgehum_ogg` a geladeira zumbe até a energia cair em "acaba"; `som.casa_e_construcao_lightswitch_wav` a luminária se apaga quando a energia cai | som só com causa |
| modal | B · `Q.bloco` CORTE DE ENERGIA: MODO DE JOGO, APOCALIPSE em "Apocalipse" · contador DO DIA 14 AO 30 em "catorze" | cada peça entra na sua palavra |
| nota lateral | OUTROS MODOS: Extinção, mesmo prazo; Surto até 2 meses; Seis Meses Depois sem luz | o que a voz não diz: `ene-corte-luz` |
| fato | `ene-corte-luz` | sem conta |
| linha do tempo | em "energia" confere a porta com a mão, tudo ligado; em "acaba" a luminária e o zumbido morrem no mesmo quadro e ele se assusta | a ação acompanha a fala |

```tomada
{"fala": "Mas o freezer precisa de energia. No modo Apocalipse, ela acaba entre os dias catorze e trinta da partida.", "lugar": "cenario.sb_casaSuburbio:geladeira@8.45,17.66", "hora": [14.5, 14.55], "acoes": [{"acao": "Loot", "palavra": "energia", "alvo": "porta da geladeira@8.6,17.3"}, {"acao": "animacao.s_emotespooked", "palavra": "acaba", "alvo": "luminária"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "Apocalipse", "numeros": ["14", "30"], "nivel": "B"}], "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede@9,17", "estado": "freezer em cima, ligada; desliga em \"acaba\""}, {"id": "objeto.lamp", "onde": "bancada@6,16.85", "estado": "apaga em \"acaba\""}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@8,19.8"}, {"id": "zumbi.traje_bathrobe_f", "onde": "fora@5.08,18", "estado": "passa andando pelo quintal, atrás da janela oeste"}, {"id": "objeto.producebox_large", "onde": "chão@10.75,17.02", "estado": "com batatas"}, {"id": "objeto.potato_ground", "onde": "caixote@10.75,17.02", "estado": "no caixote"}, {"id": "objeto.beef", "onde": "mesa@7.74,19.8", "estado": "não fresca (o jogo usa o mesmo desenho; o estado está na modal)"}, {"id": "objeto.beefrotten", "onde": "mesa@8.06,19.7", "estado": "podre"}], "fontes": [{"id": "objeto.lamp", "acesa": true, "apaga": "acaba"}], "sons": [{"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "a geladeira zumbe até a energia cair em \"acaba\"", "ambiente": true}, {"id": "som.casa_e_construcao_lightswitch_wav", "causa": "a luminária se apaga quando a energia cai"}], "derivados": [], "fato": {"ids": ["ene-corte-luz"], "conta": "sem conta"}, "transicao": {"tipo": "corte", "motivo": "plano aberto para ver a luz cair"}, "entra_de": "corte: ele chega a outro ponto", "exemplo": {"tipo": "causa", "partes": [{"palavra": "freezer", "onde": "cena", "ve": "a geladeira ligada", "id": "movel.appliances_refrigeration_01_0"}, {"palavra": "acaba", "onde": "cena", "ve": "a luminária se apaga", "id": "objeto.lamp"}, {"palavra": "catorze", "onde": "modal", "ve": "DO DIA 14 AO DIA 30"}]}, "reacoes": [{"tipo": "decepcao", "palavra": "acaba"}], "termos": [{"termo": "Apocalipse", "explica": "No modo Apocalipse", "mostra": "modal"}]}
```

### T6 · extra · descongela
| campo | decisão | motivo |
|---|---|---|
| fala | O detalhe: sem energia, a carne descongela em uma hora e meia. E volta a envelhecer de onde parou. | uma ideia nova, ligada à fala anterior |
| lugar | `cenario.sb_casaSuburbio`*, geladeira@8.45,17.66 | o assunto da fala no quadro |
| luz | 16 h 06 → 16 h 09; sol de tarde de verão entra pela janela oeste; luminária da bancada apagada, sem energia | a hora só avança; a luz do teto conta a história da energia |
| roupa | camisa havaiana vermelha, bermuda jeans e tênis azul, sem mochila, sem chapéu | P20: casa no verão; igual no vídeo inteiro |
| mão | mãos livres; pega Carne Bovina em "descongela" | o item da mão é o da fala |
| animação | `Loot:high` em "detalhe" → `Loot:high` em "descongela" | uma ação clara (P34) |
| animais | nenhum: cozinha fechada; vida pela cortina, pela poeira no sol e pela luz | nada disputa a ação |
| objetos | `movel.appliances_refrigeration_01_0` parede@9,17 (freezer em cima, sem energia); `objeto.lamp` bancada@6,16.85 (apagada: sem energia); `movel.furniture_tables_high_01_8` cozinha@8,19.8; `objeto.beef` bancada@7.14,17 (entrou fresca), freezer@9,17 (pilha no escuro), mesa@7.45,19.95 (fresca); `objeto.producebox_large` chão@10.75,17.02 (com batatas); `objeto.potato_ground` caixote@10.75,17.02 (no caixote), mesa@7.92,19.9 (três batatas) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | segue a carne que sai pingando do freezer apagado | tipo diferente da tomada anterior |
| transição | passagem: passa mais de 1 h 30: o tempo de a carne descongelar; uma carne já está na bancada; ele limpou a mesa e separou uma carne e três batatas | troca com motivo |
| duração | 5,8 s | estimada; acertar pela voz |
| som | `som.jogo_b42_object_container_fridge_door_open_01_ogg` ele abre a porta do freezer; `som.jogo_b42_object_container_fridge_transfer_items_01_ogg` ele tira a carne do freezer; `som.ambiente_e_clima_ambientinsidewind_ogg` casa sem energia: só o vento lá fora | som só com causa |
| modal | B · `Q.bloco` SEM ENERGIA: contador 0 → 1 h 30 em "uma" → VOLTA A ENVELHECER em "volta" | cada peça entra na sua palavra |
| nota lateral | DESCONGELA EM: geladeira ligada 3 horas; lugar quente 15 min | o que a voz não diz: `est-descongela` |
| fato | `est-descongela` | uma hora e meia = 1 h 30 |
| linha do tempo | em "detalhe" abre o freezer escuro; em "descongela" tira uma carne, que pinga (acabamento) | a ação acompanha a fala |

```tomada
{"fala": "O detalhe: sem energia, a carne descongela em uma hora e meia. E volta a envelhecer de onde parou.", "lugar": "cenario.sb_casaSuburbio:geladeira@8.45,17.66", "hora": [16.1, 16.15], "acoes": [{"acao": "Loot:high", "palavra": "detalhe", "alvo": "porta do freezer@8.6,17.3"}, {"acao": "Loot:high", "palavra": "descongela", "alvo": "freezer@8.95,17.2", "pega": {"item": "Base.Beef", "mao": "L"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "uma", "numeros": ["1", "30"], "nivel": "B"}], "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede@9,17", "estado": "freezer em cima, sem energia"}, {"id": "objeto.lamp", "onde": "bancada@6,16.85", "estado": "apagada: sem energia"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@8,19.8"}, {"id": "objeto.beef", "onde": "bancada@7.14,17", "estado": "entrou fresca"}, {"id": "objeto.beef", "onde": "freezer@9,17", "estado": "pilha no escuro"}, {"id": "objeto.producebox_large", "onde": "chão@10.75,17.02", "estado": "com batatas"}, {"id": "objeto.potato_ground", "onde": "caixote@10.75,17.02", "estado": "no caixote"}, {"id": "objeto.beef", "onde": "mesa@7.45,19.95", "estado": "fresca"}, {"id": "objeto.potato_ground", "onde": "mesa@7.92,19.9", "estado": "três batatas"}], "fontes": [{"id": "objeto.lamp", "acesa": false, "apagada": "sem energia"}], "sons": [{"id": "som.jogo_b42_object_container_fridge_door_open_01_ogg", "causa": "ele abre a porta do freezer"}, {"id": "som.jogo_b42_object_container_fridge_transfer_items_01_ogg", "causa": "ele tira a carne do freezer"}, {"id": "som.ambiente_e_clima_ambientinsidewind_ogg", "causa": "casa sem energia: só o vento lá fora", "ambiente": true}], "derivados": [{"numero": "90", "motivo": "uma hora e meia = 90 minutos"}, {"numero": "30", "motivo": "uma hora e meia = 1 h 30"}], "fato": {"ids": ["est-descongela"], "conta": "uma hora e meia = 1 h 30"}, "transicao": {"tipo": "passagem", "motivo": "passa mais de 1 h 30: o tempo de a carne descongelar; uma carne já está na bancada; ele limpou a mesa e separou uma carne e três batatas"}, "entra_de": "corte: ele chega a outro ponto", "exemplo": {"tipo": "causa", "partes": [{"palavra": "descongela", "onde": "animacao", "ve": "ele tira a carne pingando"}, {"palavra": "uma", "onde": "modal", "ve": "contador até 1 h 30"}, {"palavra": "volta", "onde": "modal", "ve": "VOLTA A ENVELHECER"}]}, "passagem": "1 h 30 de descongelamento, dentro da janela de 4 h"}
```

### T7 · extra · não rejuvenesce
| campo | decisão | motivo |
|---|---|---|
| fala | Congelar não rejuvenesce: ela continua com a idade que tinha. | uma ideia nova, ligada à fala anterior |
| lugar | `cenario.sb_casaSuburbio`*, bancada@6.98,17.4 | o assunto da fala no quadro |
| luz | 16 h 12 → 16 h 15; sol de tarde de verão entra pela janela oeste; luminária da bancada apagada, sem energia | a hora só avança; a luz do teto conta a história da energia |
| roupa | camisa havaiana vermelha, bermuda jeans e tênis azul, sem mochila, sem chapéu | P20: casa no verão; igual no vídeo inteiro |
| mão | mãos livres | o item da mão é o da fala |
| animação | `Emote:no` em "não" → `Loot` em "continua" | uma ação clara (P34) |
| animais | nenhum: cozinha fechada; vida pela cortina, pela poeira no sol e pela luz | nada disputa a ação |
| objetos | `movel.appliances_refrigeration_01_0` parede@9,17 (freezer em cima, sem energia); `objeto.lamp` bancada@6,16.85 (apagada: sem energia); `movel.furniture_tables_high_01_8` cozinha@8,19.8; `objeto.beef` bancada@7.14,17 (entrou fresca), bancada@7.45,17 (entrou quase podre), mesa@7.45,19.95 (fresca); `objeto.producebox_large` chão@10.75,17.02 (com batatas); `objeto.potato_ground` caixote@10.75,17.02 (no caixote), mesa@7.92,19.9 (três batatas) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | médio, na bancada, com a janela oeste atrás; aproxima devagar em "idade" | tipo diferente da tomada anterior |
| transição | corte: pôs a carne na bancada e fechou o freezer; o plano abre para a virada | troca com motivo |
| duração | 4,4 s | estimada; acertar pela voz |
| som | `som.ambiente_e_clima_ambientinsidewind_ogg` casa sem energia: só o vento lá fora | som só com causa |
| modal | A · `Q.bloco` A IDADE NÃO VOLTA: dois cartões sem seta · ANTES: NÃO FRESCO em "rejuvenesce" · DEPOIS: NÃO FRESCO em "ela" | cada peça entra na sua palavra |
| nota lateral | E COZINHAR?: a carne mantém a idade; panela de macarrão, idade zera | o que a voz não diz: `est-cozinhar-idade` |
| fato | `est-idade-guardada` | sem conta |
| linha do tempo | em "não" nega com a cabeça; em "continua" toca a carne descongelada na bancada | a ação acompanha a fala |

```tomada
{"fala": "Congelar não rejuvenesce: ela continua com a idade que tinha.", "lugar": "cenario.sb_casaSuburbio:bancada@6.98,17.4", "hora": [16.2, 16.25], "acoes": [{"acao": "Emote:no", "palavra": "não", "alvo": "camera"}, {"acao": "Loot", "palavra": "continua", "alvo": "bancada@7.45,17"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "rejuvenesce", "numeros": [], "nivel": "A"}], "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede@9,17", "estado": "freezer em cima, sem energia"}, {"id": "objeto.lamp", "onde": "bancada@6,16.85", "estado": "apagada: sem energia"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@8,19.8"}, {"id": "objeto.beef", "onde": "bancada@7.14,17", "estado": "entrou fresca"}, {"id": "objeto.beef", "onde": "bancada@7.45,17", "estado": "entrou quase podre"}, {"id": "objeto.producebox_large", "onde": "chão@10.75,17.02", "estado": "com batatas"}, {"id": "objeto.potato_ground", "onde": "caixote@10.75,17.02", "estado": "no caixote"}, {"id": "objeto.beef", "onde": "mesa@7.45,19.95", "estado": "fresca"}, {"id": "objeto.potato_ground", "onde": "mesa@7.92,19.9", "estado": "três batatas"}], "fontes": [{"id": "objeto.lamp", "acesa": false, "apagada": "sem energia"}], "sons": [{"id": "som.ambiente_e_clima_ambientinsidewind_ogg", "causa": "casa sem energia: só o vento lá fora", "ambiente": true}], "derivados": [], "fato": {"ids": ["est-idade-guardada"], "conta": "sem conta"}, "transicao": {"tipo": "corte", "motivo": "pôs a carne na bancada e fechou o freezer; o plano abre para a virada"}, "entra_de": "corte: ele chega a outro ponto", "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "ela", "onde": "cena", "ve": "a carne descongelada na bancada", "id": "objeto.beef"}, {"palavra": "rejuvenesce", "onde": "modal", "ve": "NÃO FRESCO antes do freezer"}]}}
```

### T8 · extra · fresca ou quase podre
| campo | decisão | motivo |
|---|---|---|
| fala | A que entrou fresca dura até quatro dias. A quase podre estraga primeiro. | uma ideia nova, ligada à fala anterior |
| lugar | `cenario.sb_casaSuburbio`*, bancada@6.98,17.4 | o assunto da fala no quadro |
| luz | 16 h 18 → 16 h 21; sol de tarde de verão entra pela janela oeste; luminária da bancada apagada, sem energia | a hora só avança; a luz do teto conta a história da energia |
| roupa | camisa havaiana vermelha, bermuda jeans e tênis azul, sem mochila, sem chapéu | P20: casa no verão; igual no vídeo inteiro |
| mão | mãos livres | o item da mão é o da fala |
| animação | `Loot` em "fresca" → `Emote:thumbsdown` em "estraga" | uma ação clara (P34) |
| animais | nenhum: cozinha fechada; vida pela cortina, pela poeira no sol e pela luz | nada disputa a ação |
| objetos | `movel.appliances_refrigeration_01_0` parede@9,17 (freezer em cima, sem energia); `objeto.lamp` bancada@6,16.85 (apagada: sem energia); `movel.furniture_tables_high_01_8` cozinha@8,19.8; `objeto.beef` bancada@7.14,17 (entrou fresca), bancada@7.45,17 (entrou quase podre), mesa@7.45,19.95 (fresca); `objeto.beefrotten` bancada@7.45,17 (entra no lugar da que entrou quase podre, em "estraga"); `objeto.producebox_large` chão@10.75,17.02 (com batatas); `objeto.potato_ground` caixote@10.75,17.02 (no caixote), mesa@7.92,19.9 (três batatas) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | perto: as duas carnes lado a lado | tipo diferente da tomada anterior |
| transição | mistura: mesmo lugar e mesma pose: a câmera chega | troca com motivo |
| duração | 5,2 s | estimada; acertar pela voz |
| som | `som.ambiente_e_clima_ambientinsidewind_ogg` casa sem energia: só o vento lá fora | som só com causa |
| modal | B · `Q.bloco` COMO ENTROU NO FREEZER: dois lados · FRESCA, ATÉ 4 DIAS (verde) em "fresca" · QUASE PODRE, ESTRAGA ANTES (verde-mofo) em "quase" | cada peça entra na sua palavra |
| nota lateral | PODRE EM: entrou com 1 dia, 3 dias; com 2 dias, 2 dias; com 3 dias, 1 dia | o que a voz não diz: `est-idade-guardada`, `comida-carne-bovina`; 4 − idade |
| fato | `est-idade-guardada`, `comida-carne-bovina` | sem conta |
| linha do tempo | em "fresca" toca a carne boa; em "estraga" a outra vira carne podre e ele reprova | a ação acompanha a fala |

```tomada
{"fala": "A que entrou fresca dura até quatro dias. A quase podre estraga primeiro.", "lugar": "cenario.sb_casaSuburbio:bancada@6.98,17.4", "hora": [16.3, 16.35], "acoes": [{"acao": "Loot", "palavra": "fresca", "alvo": "bancada@7.14,17"}, {"acao": "Emote:thumbsdown", "palavra": "estraga", "alvo": "camera"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "fresca", "numeros": ["4"], "nivel": "B"}], "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede@9,17", "estado": "freezer em cima, sem energia"}, {"id": "objeto.lamp", "onde": "bancada@6,16.85", "estado": "apagada: sem energia"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@8,19.8"}, {"id": "objeto.beef", "onde": "bancada@7.14,17", "estado": "entrou fresca"}, {"id": "objeto.beef", "onde": "bancada@7.45,17", "estado": "entrou quase podre"}, {"id": "objeto.beefrotten", "onde": "bancada@7.45,17", "estado": "entra no lugar da que entrou quase podre, em \"estraga\""}, {"id": "objeto.producebox_large", "onde": "chão@10.75,17.02", "estado": "com batatas"}, {"id": "objeto.potato_ground", "onde": "caixote@10.75,17.02", "estado": "no caixote"}, {"id": "objeto.beef", "onde": "mesa@7.45,19.95", "estado": "fresca"}, {"id": "objeto.potato_ground", "onde": "mesa@7.92,19.9", "estado": "três batatas"}], "fontes": [{"id": "objeto.lamp", "acesa": false, "apagada": "sem energia"}], "sons": [{"id": "som.ambiente_e_clima_ambientinsidewind_ogg", "causa": "casa sem energia: só o vento lá fora", "ambiente": true}], "derivados": [], "fato": {"ids": ["est-idade-guardada", "comida-carne-bovina"], "conta": "sem conta"}, "transicao": {"tipo": "mistura", "motivo": "mesmo lugar e mesma pose: a câmera chega"}, "entra_de": "T7.fim", "exemplo": {"tipo": "causa", "partes": [{"palavra": "fresca", "onde": "cena", "ve": "a carne boa, à esquerda", "id": "objeto.beef"}, {"palavra": "quase", "onde": "modal", "ve": "o lado QUASE PODRE"}, {"palavra": "estraga", "onde": "cena", "ve": "a carne da direita vira podre", "id": "objeto.beefrotten"}]}}
```

### T9 · extra · o que fazer
| campo | decisão | motivo |
|---|---|---|
| fala | Sem energia, coma primeiro a carne do freezer. | uma ideia nova, ligada à fala anterior |
| lugar | `cenario.sb_casaSuburbio`*, geladeira@8.45,17.66 | o assunto da fala no quadro |
| luz | 16 h 24 → 16 h 27; sol de tarde de verão entra pela janela oeste; luminária da bancada apagada, sem energia | a hora só avança; a luz do teto conta a história da energia |
| roupa | camisa havaiana vermelha, bermuda jeans e tênis azul, sem mochila, sem chapéu | P20: casa no verão; igual no vídeo inteiro |
| mão | mãos livres; pega Carne Bovina em "freezer" | o item da mão é o da fala |
| animação | `Loot:high` em "energia" → `Loot:high` em "freezer" | uma ação clara (P34) |
| animais | nenhum: cozinha fechada; vida pela cortina, pela poeira no sol e pela luz | nada disputa a ação |
| objetos | `movel.appliances_refrigeration_01_0` parede@9,17 (freezer em cima, sem energia); `objeto.lamp` bancada@6,16.85 (apagada: sem energia); `movel.furniture_tables_high_01_8` cozinha@8,19.8; `objeto.beef` bancada@7.14,17 (entrou fresca), freezer@9,17 (pilha, no escuro), mesa@7.45,19.95 (fresca); `objeto.beefrotten` bancada@7.45,17 (a que entrou quase podre: já apodreceu); `objeto.producebox_large` chão@10.75,17.02 (com batatas); `objeto.potato_ground` caixote@10.75,17.02 (no caixote), mesa@7.92,19.9 (três batatas) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | do alto: ele, o freezer aberto e a bancada | tipo diferente da tomada anterior |
| transição | corte: muda de lugar: da bancada para a geladeira | troca com motivo |
| duração | 5,6 s | estimada; acertar pela voz |
| som | `som.jogo_b42_object_container_fridge_door_open_01_ogg` ele abre a porta do freezer; `som.jogo_b42_object_container_fridge_transfer_items_01_ogg` ele tira a carne do freezer; `som.ambiente_e_clima_ambientinsidewind_ogg` casa sem energia: só o vento lá fora | som só com causa |
| modal | B · `Q.bloco` CARNE NO FREEZER: SEM ENERGIA em "energia" → CARNE DO FREEZER, COMA PRIMEIRO em "coma" | cada peça entra na sua palavra |
| nota lateral | GERADOR: liga o freezer; condição até 20%, pode pegar fogo | o que a voz não diz: `ene-gerador-consumo`, `ene-gerador-falha` |
| fato | `est-idade-guardada` | sem conta |
| linha do tempo | em "energia" abre o freezer; em "freezer" tira uma carne do freezer | a ação acompanha a fala |

```tomada
{"fala": "Sem energia, coma primeiro a carne do freezer.", "lugar": "cenario.sb_casaSuburbio:geladeira@8.45,17.66", "hora": [16.4, 16.45], "acoes": [{"acao": "Loot:high", "palavra": "energia", "alvo": "porta do freezer@8.6,17.3"}, {"acao": "Loot:high", "palavra": "freezer", "alvo": "freezer@8.95,17.2", "pega": {"item": "Base.Beef", "mao": "L"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "energia", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede@9,17", "estado": "freezer em cima, sem energia"}, {"id": "objeto.lamp", "onde": "bancada@6,16.85", "estado": "apagada: sem energia"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@8,19.8"}, {"id": "objeto.beef", "onde": "bancada@7.14,17", "estado": "entrou fresca"}, {"id": "objeto.beefrotten", "onde": "bancada@7.45,17", "estado": "a que entrou quase podre: já apodreceu"}, {"id": "objeto.beef", "onde": "freezer@9,17", "estado": "pilha, no escuro"}, {"id": "objeto.producebox_large", "onde": "chão@10.75,17.02", "estado": "com batatas"}, {"id": "objeto.potato_ground", "onde": "caixote@10.75,17.02", "estado": "no caixote"}, {"id": "objeto.beef", "onde": "mesa@7.45,19.95", "estado": "fresca"}, {"id": "objeto.potato_ground", "onde": "mesa@7.92,19.9", "estado": "três batatas"}], "fontes": [{"id": "objeto.lamp", "acesa": false, "apagada": "sem energia"}], "sons": [{"id": "som.jogo_b42_object_container_fridge_door_open_01_ogg", "causa": "ele abre a porta do freezer"}, {"id": "som.jogo_b42_object_container_fridge_transfer_items_01_ogg", "causa": "ele tira a carne do freezer"}, {"id": "som.ambiente_e_clima_ambientinsidewind_ogg", "causa": "casa sem energia: só o vento lá fora", "ambiente": true}], "derivados": [], "fato": {"ids": ["est-idade-guardada"], "conta": "sem conta"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar: da bancada para a geladeira"}, "entra_de": "corte: ele chega a outro ponto", "exemplo": {"tipo": "passo", "partes": [{"palavra": "coma", "onde": "modal", "ve": "COMA PRIMEIRO"}, {"palavra": "freezer", "onde": "animacao", "ve": "ele tira a carne do freezer"}]}}
```

### T10 · extra · batata
| campo | decisão | motivo |
|---|---|---|
| fala | E guarde batata. Fora da geladeira, só apodrece em duzentos e oitenta dias. | uma ideia nova, ligada à fala anterior |
| lugar | `cenario.sb_casaSuburbio`*, caixote@10.64,17.59 | o assunto da fala no quadro |
| luz | 16 h 30 → 16 h 33; sol de tarde de verão entra pela janela oeste; luminária da bancada apagada, sem energia | a hora só avança; a luz do teto conta a história da energia |
| roupa | camisa havaiana vermelha, bermuda jeans e tênis azul, sem mochila, sem chapéu | P20: casa no verão; igual no vídeo inteiro |
| mão | Batata na direita; larga em "batata" | o item da mão é o da fala |
| animação | `Loot:low` em "batata" → `animacao.s_emoteclap` em "duzentos" | uma ação clara (P34) |
| animais | nenhum: cozinha fechada; vida pela cortina, pela poeira no sol e pela luz | nada disputa a ação |
| objetos | `movel.appliances_refrigeration_01_0` parede@9,17 (freezer em cima, sem energia); `objeto.lamp` bancada@6,16.85 (apagada: sem energia); `movel.furniture_tables_high_01_8` cozinha@8,19.8; `objeto.producebox_large` chão@10.75,17.02 (com batatas); `objeto.potato_ground` caixote@10.75,17.02 (no caixote), mesa@7.92,19.9 (três batatas); `objeto.beef` bancada@7.14,17 (entrou fresca), mesa@7.45,19.95 (fresca); `objeto.beefrotten` bancada@7.45,17 (a que entrou quase podre: já apodreceu) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | médio, inclinado: ele abaixado no caixote de batata | tipo diferente da tomada anterior |
| transição | passagem: seis minutos depois: a carne que ele tirou já está na bancada, na tábua, e ele pegou uma batata | troca com motivo |
| duração | 5,4 s | estimada; acertar pela voz |
| som | `som.ambiente_e_clima_ambientinsidewind_ogg` casa sem energia: só o vento lá fora | som só com causa |
| modal | B · `Q.bloco` BATATA FORA DA GELADEIRA: BATATA em "geladeira" · contador até 280 DIAS em "duzentos" | cada peça entra na sua palavra |
| nota lateral | PODRE EM: repolho 4 dias; cenoura 8; tomate 12; cebola 28 | o que a voz não diz: `cons-vegetais`, `comida-cebola` |
| fato | `est-batata` | sem conta |
| linha do tempo | em "batata" solta a batata no caixote cheio; levanta e bate palmas em "duzentos" | a ação acompanha a fala |

```tomada
{"fala": "E guarde batata. Fora da geladeira, só apodrece em duzentos e oitenta dias.", "lugar": "cenario.sb_casaSuburbio:caixote@10.64,17.59", "hora": [16.5, 16.55], "acoes": [{"acao": "Loot:low", "palavra": "batata", "alvo": "caixote@10.75,17.02", "larga": {"item": "Base.Potato", "mao": "R", "onde": "caixote@10.75,17.02"}}, {"acao": "animacao.s_emoteclap", "palavra": "duzentos", "alvo": "camera"}], "maos_inicio": {"R": "Base.Potato", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "duzentos", "numeros": ["280"], "nivel": "B"}], "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede@9,17", "estado": "freezer em cima, sem energia"}, {"id": "objeto.lamp", "onde": "bancada@6,16.85", "estado": "apagada: sem energia"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@8,19.8"}, {"id": "objeto.producebox_large", "onde": "chão@10.75,17.02", "estado": "com batatas"}, {"id": "objeto.potato_ground", "onde": "caixote@10.75,17.02", "estado": "no caixote"}, {"id": "objeto.beef", "onde": "bancada@7.14,17", "estado": "entrou fresca"}, {"id": "objeto.beefrotten", "onde": "bancada@7.45,17", "estado": "a que entrou quase podre: já apodreceu"}, {"id": "objeto.beef", "onde": "mesa@7.45,19.95", "estado": "fresca"}, {"id": "objeto.potato_ground", "onde": "mesa@7.92,19.9", "estado": "três batatas"}], "fontes": [{"id": "objeto.lamp", "acesa": false, "apagada": "sem energia"}], "sons": [{"id": "som.ambiente_e_clima_ambientinsidewind_ogg", "causa": "casa sem energia: só o vento lá fora", "ambiente": true}], "derivados": [], "fato": {"ids": ["est-batata"], "conta": "sem conta"}, "transicao": {"tipo": "passagem", "motivo": "seis minutos depois: a carne que ele tirou já está na bancada, na tábua, e ele pegou uma batata"}, "entra_de": "corte: ele chega a outro ponto", "exemplo": {"tipo": "numero", "partes": [{"palavra": "batata", "onde": "cena", "ve": "o caixote cheio de batata", "id": "objeto.potato_ground"}, {"palavra": "duzentos", "onde": "modal", "ve": "contador de 0 a 280 dias"}]}, "reacoes": [{"tipo": "alegria", "palavra": "geladeira"}]}
```

### T11 · fecho · a regra
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: congele a carne fresca e guarde batata antes da energia acabar. | uma ideia nova, ligada à fala anterior |
| lugar | `cenario.sb_casaSuburbio`*, mesa@6.88,19.75 | o assunto da fala no quadro |
| luz | 16 h 36 → 16 h 37; sol de tarde de verão entra pela janela oeste; luminária da bancada apagada, sem energia | a hora só avança; a luz do teto conta a história da energia |
| roupa | camisa havaiana vermelha, bermuda jeans e tênis azul, sem mochila, sem chapéu | P20: casa no verão; igual no vídeo inteiro |
| mão | mãos livres | o item da mão é o da fala |
| animação | `Emote:thumbsup` em "guarde" | uma ação clara (P34) |
| animais | nenhum: cozinha fechada; vida pela cortina, pela poeira no sol e pela luz | nada disputa a ação |
| objetos | `movel.appliances_refrigeration_01_0` parede@9,17 (freezer em cima, sem energia); `objeto.lamp` bancada@6,16.85 (apagada: sem energia); `movel.furniture_tables_high_01_8` cozinha@8,19.8, cozinha@8,19.8; `objeto.beef` mesa@7.45,19.95 (fresca), bancada@7.14,17 (entrou fresca); `objeto.potato_ground` mesa@7.92,19.9 (três batatas), caixote@10.75,17.02 (no caixote); `objeto.producebox_large` chão@10.75,17.02 (com batatas); `objeto.beefrotten` bancada@7.45,17 (a que entrou quase podre: já apodreceu) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | perto, na mesa: a carne de um lado, a batata do outro | tipo diferente da tomada anterior |
| transição | corte: muda de lugar: do caixote para a mesa | troca com motivo |
| duração | 5 s | estimada; acertar pela voz |
| som | `som.ambiente_e_clima_ambientinsidewind_ogg` casa sem energia: só o vento lá fora | som só com causa |
| modal | B · `Q.bloco` ANTES DO CORTE DE ENERGIA: lista · CONGELE CARNE FRESCA em "congele" · GUARDE BATATA em "guarde" | cada peça entra na sua palavra |
| nota lateral | NÃO ESTRAGA: lata fechada, macarrão, manteiga de amendoim | o que a voz não diz: `comida-lata-fechada`, `comida-macarrao`, `comida-manteiga-de-amendoim` |
| fato | `est-idade-guardada`, `est-batata` | sem conta |
| linha do tempo | 0–2 s: olha a carne e as batatas na mesa; em "guarde" faz sinal de positivo | a ação acompanha a fala |

```tomada
{"fala": "Resumindo: congele a carne fresca e guarde batata antes da energia acabar.", "lugar": "cenario.sb_casaSuburbio:mesa@6.88,19.75", "hora": [16.6, 16.62], "acoes": [{"acao": "Emote:thumbsup", "palavra": "guarde", "alvo": "camera"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "congele", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede@9,17", "estado": "freezer em cima, sem energia"}, {"id": "objeto.lamp", "onde": "bancada@6,16.85", "estado": "apagada: sem energia"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@8,19.8"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@8,19.8"}, {"id": "objeto.beef", "onde": "mesa@7.45,19.95", "estado": "fresca"}, {"id": "objeto.potato_ground", "onde": "mesa@7.92,19.9", "estado": "três batatas"}, {"id": "objeto.producebox_large", "onde": "chão@10.75,17.02", "estado": "com batatas"}, {"id": "objeto.potato_ground", "onde": "caixote@10.75,17.02", "estado": "no caixote"}, {"id": "objeto.beef", "onde": "bancada@7.14,17", "estado": "entrou fresca"}, {"id": "objeto.beefrotten", "onde": "bancada@7.45,17", "estado": "a que entrou quase podre: já apodreceu"}], "fontes": [{"id": "objeto.lamp", "acesa": false, "apagada": "sem energia"}], "sons": [{"id": "som.ambiente_e_clima_ambientinsidewind_ogg", "causa": "casa sem energia: só o vento lá fora", "ambiente": true}], "derivados": [], "fato": {"ids": ["est-idade-guardada", "est-batata"], "conta": "sem conta"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar: do caixote para a mesa"}, "entra_de": "corte: ele chega a outro ponto", "exemplo": {"tipo": "recap", "partes": [{"palavra": "congele", "onde": "cena", "ve": "a carne na mesa", "id": "objeto.beef"}, {"palavra": "batata", "onde": "cena", "ve": "as batatas na mesa", "id": "objeto.potato_ground"}]}}
```

### T12 · fecho · pergunta e aceno
| campo | decisão | motivo |
|---|---|---|
| fala | Quantas carnes você já perdeu? Manda pra quem só estoca carne. | uma ideia nova, ligada à fala anterior |
| lugar | `cenario.sb_casaSuburbio`*, mesa@6.88,19.75 | o assunto da fala no quadro |
| luz | 16 h 37 → 16 h 39; sol de tarde de verão entra pela janela oeste; luminária da bancada apagada, sem energia | a hora só avança; a luz do teto conta a história da energia |
| roupa | camisa havaiana vermelha, bermuda jeans e tênis azul, sem mochila, sem chapéu | P20: casa no verão; igual no vídeo inteiro |
| mão | mãos livres | o item da mão é o da fala |
| animação | `Emote:wavehi` em "Manda" | uma ação clara (P34) |
| animais | nenhum bicho; um zumbi passa andando no quintal, a mais de 3 m dele | nada disputa a ação |
| objetos | `movel.appliances_refrigeration_01_0` parede@9,17 (freezer em cima, sem energia); `objeto.lamp` bancada@6,16.85 (apagada: sem energia); `movel.furniture_tables_high_01_8` cozinha@8,19.8, cozinha@8,19.8; `objeto.beef` mesa@7.45,19.95 (fresca), bancada@7.14,17 (entrou fresca); `objeto.potato_ground` mesa@7.92,19.9 (três batatas), caixote@10.75,17.02 (no caixote); `zumbi.traje_bathrobe_f` fora@5.08,18 (passa andando pelo quintal, atrás da janela oeste); `objeto.producebox_large` chão@10.75,17.02 (com batatas); `objeto.beefrotten` bancada@7.45,17 (a que entrou quase podre: já apodreceu) | o que a fala e a ação usam |
| chão | piso de cozinha do mapa | o do mapa |
| câmera | sobe dele até a cozinha inteira e segura | tipo diferente da tomada anterior |
| transição | mistura: mesma pose e mesmo lugar: a câmera continua | troca com motivo |
| duração | 4 s | estimada; acertar pela voz |
| som | `som.ambiente_e_clima_ambientinsidewind_ogg` casa sem energia: só o vento lá fora | som só com causa |
| modal | C · `Q.bloco` CARNES PODRES: quatro carnes podres a partir de "perdeu" | cada peça entra na sua palavra |
| nota lateral | PODRE EM: carne 4 dias; batata 280 dias; lata fechada nunca | o que a voz não diz: `comida-carne-bovina`, `est-batata`, `comida-lata-fechada` |
| fato | `est-estados` | nenhum: pergunta |
| linha do tempo | 0–2 s: vira para a câmera; em "Manda" acena, e a câmera sobe | a ação acompanha a fala |

```tomada
{"fala": "Quantas carnes você já perdeu? Manda pra quem só estoca carne.", "lugar": "cenario.sb_casaSuburbio:mesa@6.88,19.75", "hora": [16.62, 16.65], "acoes": [{"acao": "Emote:wavehi", "palavra": "Manda", "alvo": "camera"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [{"palavra": "perdeu", "numeros": [], "nivel": "C"}], "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "parede@9,17", "estado": "freezer em cima, sem energia"}, {"id": "objeto.lamp", "onde": "bancada@6,16.85", "estado": "apagada: sem energia"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@8,19.8"}, {"id": "movel.furniture_tables_high_01_8", "onde": "cozinha@8,19.8"}, {"id": "objeto.beef", "onde": "mesa@7.45,19.95", "estado": "fresca"}, {"id": "objeto.potato_ground", "onde": "mesa@7.92,19.9", "estado": "três batatas"}, {"id": "zumbi.traje_bathrobe_f", "onde": "fora@5.08,18", "estado": "passa andando pelo quintal, atrás da janela oeste"}, {"id": "objeto.producebox_large", "onde": "chão@10.75,17.02", "estado": "com batatas"}, {"id": "objeto.potato_ground", "onde": "caixote@10.75,17.02", "estado": "no caixote"}, {"id": "objeto.beef", "onde": "bancada@7.14,17", "estado": "entrou fresca"}, {"id": "objeto.beefrotten", "onde": "bancada@7.45,17", "estado": "a que entrou quase podre: já apodreceu"}], "fontes": [{"id": "objeto.lamp", "acesa": false, "apagada": "sem energia"}], "sons": [{"id": "som.ambiente_e_clima_ambientinsidewind_ogg", "causa": "casa sem energia: só o vento lá fora", "ambiente": true}], "derivados": [], "fato": {"ids": ["est-estados"], "conta": "nenhum: pergunta"}, "transicao": {"tipo": "mistura", "motivo": "mesma pose e mesmo lugar: a câmera continua"}, "entra_de": "T11.fim", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "carnes", "onde": "cena", "ve": "a carne na mesa", "id": "objeto.beef"}]}}
```

## Voz (ElevenLabs)
Pausas: 1,2 s entre degraus e 0,8 s dentro. Provisória primeiro; ElevenLabs só com o ok do Bruno.

[curioso] Seu freezer tem quarenta carnes. Se a energia cair, todas apodrecem em pouco mais de quatro dias.

[calmo] Primeiro: a carne envelhece. Vai de Fresco a Não Fresco e termina Podre, conforme os dias passam.
Fora da geladeira, a Carne Bovina fica fresca por dois dias. Com quatro, está podre.

[confiante] Então guarde a carne no freezer, a parte de cima da geladeira.
Em quatro horas, ela congela e para de envelhecer.
Mas o freezer precisa de energia. No modo Apocalipse, ela acaba entre os dias catorze e trinta da partida.

[sério] O detalhe: sem energia, a carne descongela em uma hora e meia. E volta a envelhecer de onde parou.
Congelar não rejuvenesce: ela continua com a idade que tinha.
A que entrou fresca dura até quatro dias. A quase podre estraga primeiro.

[confiante] Sem energia, coma primeiro a carne do freezer.
E guarde batata. Fora da geladeira, só apodrece em duzentos e oitenta dias.

[animado] Resumindo: congele a carne fresca e guarde batata antes da energia acabar.
Quantas carnes você já perdeu? Manda pra quem só estoca carne.

## Capa
- **Título (2 linhas):** CARNE CONGELADA / NÃO REJUVENESCE
- **Pose:** de perfil, a porta do freezer aberta, a outra mão no nariz.
- **Item na mão:** `objeto.beefrotten`.
- **Ícones:** Item_BeefLoin, Item_BeefLoinRotten, Item_Potato.
- **Chip:** SEM ENERGIA. Grupo COMIDA (64 a 66), 3º de 3. Só no render final.

## Textos por rede
**Instagram**
```text
40 carnes no freezer. Se a energia cair, todas apodrecem em pouco mais de 4 dias.

▪ Carne Bovina fora da geladeira: fresca 2 dias, podre em 4
▪ No freezer ligado, congela em 4 horas e para de envelhecer
▪ Sem energia, descongela em 1 h 30 e continua com a idade que tinha
▪ Batata: só apodrece em 280 dias, fora da geladeira

Quantas carnes você já perdeu?
Salva e manda pra quem joga com você.

Tierlists e Comunidade no nosso site: link na bio.
Canal de fã, sem ligação com a The Indie Stone.
#projectzomboid #zomboid #pzdicas #build42 #sobrevivencia
```
**TikTok**
```text
Freezer cheio de carne? Sem energia, apodrece em pouco mais de 4 dias. Quantas você já perdeu?
Tierlists e Comunidade: manualzomboid.site
Canal de fã, sem ligação com a The Indie Stone.
#projectzomboid #zomboid #pzdicas #iniciante
```
**YouTube:** título `Como estocar carne antes do corte de energia (B42)`; resumo, tags e hashtags em `projeto/ep66.ep.json` (`post.youtube`).

## Ideias para outros vídeos
- O que nunca vence: lata fechada, cereal e feijão seco (`comida-lata-fechada`, `comida-cereal`, `comida-feijao-preto-seco`).
- Geladeira ligada: envelhece 5 vezes mais devagar (`est-geladeira`).
- Cozinhar carne não zera a idade dela (`est-cozinhar-idade`).
- Quanto combustível o gerador gasta para manter a geladeira ligada (`ene-gerador-consumo`).

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- Itens com `*` no elenco: aprovar na Central.
- O jogo não tem malha de carne não fresca nem congelada: `objeto.beef` serve às três, com o estado escrito na modal.
- A porta do freezer que abre, a carne pingando e a pilha à vista são acabamento: no jogo a geladeira é um desenho fechado.
- Os prazos são do código; não foi feito teste dentro do jogo.
