---
ep: 72
tema: Bolsa dentro da mochila não dá espaço
responsavel: bruno
status: validado
nicho: Interior da casa
build: B42.23
fatos: [moc-dentro, moc-exemplo-dentro, moc-tabela, moc-peso-equipada, moc-espacos, moc-lentidao, moc-onde, moc-sacola, moc-cheia, carga-equipada, carga-niveis, carga-escalar, carga-moodle, carga-dano, carga-forca]
gancho_tipo: contradicao
serie: Renda o dobro
proximo: o ícone que corta a força do golpe
luz: manhã de verão (10 h → 10 h 50), interior, sol pela janela sobre a mesa; abajur apagado
estacao: verão
acao: guardar, vestir e segurar bolsas (Lua:ISInventoryTransferAction → Lua:ISWearClothing → Lua:ISEquipWeaponAction)
destaque: nível A na T0 (BOLSA CHEIA / DENTRO, vermelho) e na T6 (19 DE 28, vermelho); o resto B em verde e osso
variacoes: objeto.bag_duffel, objeto.bag_alice
tomadas: aprovadas 27/12 (revisor)
---

# EP72 — A bolsa que não ajuda dentro da mochila · ROTEIRO v1

**Gancho:** "Essa bolsa extra engoliu sua mochila."
**Virada (capa):** bolsa dentro da mochila não aumenta nem 1 de espaço
**Regra prática:** deixe a bolsa cheia fora da mochila, na mão.
**Convite:** "Segue o Manual: no próximo, o ícone que corta a força do golpe."
**Duração:** 174 palavras ÷ 2,5 = 69.6 s de voz, 14 tomadas. Virada em 45% do texto (na palavra "dezenove"); convite em 52%.

## Por que este ângulo
- Já dito e fora daqui: EP43 (comparação das mochilas, colete, Organizado, receita) e EP23 (mochila guardada no inventário não alivia).
- Novo: uma bolsa **dentro de outra** ocupa o peso dela mais tudo que tem dentro, sem a redução dela. O erro é de espaço.
- **Honestidade:** guardada, o peso no personagem fica MENOR (3,45) que com a bolsa na mão (7,2). O vídeo diz os dois números na T10 e a lentidão na T11; nunca diz que dentro pesa mais.
- "Cheia" no gancho é de propósito: a bolsa vazia ocupa só o peso dela, então guardá-la vazia não é erro.

## Ganchos testados
Notas de 0 a 5 por coluna, máximo 25. **3 s** = quem nunca jogou entende; **só deste** = não cabe em outro episódio; **1º quadro** = funciona sem som; **pergunta** = só a virada fecha; **verdade** = sai dos fatos. Os 5 melhores de 8.

| # | gancho | tipo | 3 s | só deste | 1º quadro | pergunta | verdade | soma |
|---|---|---|---|---|---|---|---|---|
| 1 | **Essa bolsa extra engoliu sua mochila.** | contradicao | 5 | 5 | 5 | 5 | 4 | **24** |
| 1b | Não guarde uma bolsa cheia dentro da mochila. | erro | 5 | 5 | 5 | 4 | 5 | 24 |
| 2 | Duas bolsas, e nenhum espaço a mais. | contradicao | 5 | 5 | 4 | 4 | 4 | 22 |
| 3 | Para onde foi o espaço da sua mochila? | misterio | 5 | 3 | 4 | 5 | 4 | 21 |
| 4 | Essa bolsa extra não aumenta nem um de espaço. | perda | 4 | 5 | 4 | 2 | 5 | 20 |
| 5 | Na mão ou dentro: onde a bolsa rende mais? | comparacao | 4 | 5 | 3 | 4 | 4 | 20 |

28/12: o 1 trocado a pedido do Klistro (ganchos fracos); o 1b é o anterior.

Abaixo do corte: "Sua segunda bolsa está no lugar errado" (19), "Bolsa dentro de bolsa não é espaço de graça" (19), "Sua mochila encheu por causa de outra bolsa" (18).

## Curva de retenção
Segundos a 2,5 palavras por segundo, com as pausas.

| s | T | o que prende |
|---|---|---|
| 0 | T0 | a bolsa gorda entra inteira; para onde foi o espaço? |
| 5 | T1 | situação: a mochila já nas costas, a bolsa achada |
| 11 | T2 | número: o limite, 28 |
| 17 | T3 | a bolsa cheia: 18, e 1 sozinha |
| 22 | T4 | re-gancho: ela alivia o peso dos itens |
| 27 | T5 | pergunta: quanto ocupa dentro? |
| 30 | T6 | **virada:** 19 de 28, nenhum espaço a mais |
| 39 | T7 | convite logo depois do susto |
| 44 | T8 | solução: tira de dentro e segura |
| 50 | T9 | recompensa: 0 de 28 ocupado |
| 54 | T10 | re-gancho "só que": você sente mais peso |
| 62 | T11 | o outro custo: mais lento |
| 67 | T12 | resumo no imperativo |
| 72 | T13 | pergunta; o olho volta à bolsa cheia |

## Textos por rede
Título do YouTube: `Bolsa dentro da mochila no Project Zomboid: não faça (B42)`

```json
"redes": {
  "proximo": "o ícone que corta a força do golpe",
  "fixado": "Sua segunda bolsa vai na mão ou dentro da mochila?",
  "playlist": "Renda o dobro",
  "relacionado": "EP71, o couro de bezerro (anterior da série)",
  "instagram": {
    "abre": "Project Zomboid: bolsa cheia dentro da mochila não te dá espaço nenhum a mais.",
    "envio": "Manda pra quem guarda uma bolsa dentro da outra.",
    "hashtags": ["jogosdesobrevivencia", "projectzomboidbuild42"]
  },
  "tiktok": {
    "busca": "Project Zomboid: bolsa dentro da mochila dá mais espaço?",
    "hashtags": ["jogosdesobrevivencia", "projectzomboidbuild42"]
  }
}
```

```json
{
  "titulo": "Bolsa dentro da mochila no Project Zomboid: não faça (B42)",
  "sem_sufixo": true,
  "pergunta": "Sua segunda bolsa vai na mão ou dentro da mochila?",
  "youtube": {
    "resumo": "Bolsa dentro da mochila no Project Zomboid não aumenta o espaço. Veja quanto uma Bolsa de Viagem cheia ocupa na Mochila Militar e o que muda ao segurar a bolsa na mão.",
    "tags": ["bolsa dentro da mochila project zomboid", "mochila project zomboid", "bolsa de viagem project zomboid", "mochila militar project zomboid", "como carregar mais project zomboid", "inventário cheio project zomboid", "capacidade da mochila", "project zomboid build 42"],
    "hashtags": ["jogosdesobrevivencia", "projectzomboidbuild42"]
  }
}
```

**Pontos (legenda):**
▪ Bolsa guardada ocupa o peso dela mais tudo que tem dentro
▪ O alívio da bolsa guardada não vale
▪ Na mão, a Mochila Militar fica com os 28 livres
▪ O preço: mais peso no personagem e passo mais lento

## Capa
- **Título (2 linhas):** NEM 1 DE ESPAÇO / A MAIS
- **Pose:** de frente, guardando a Bolsa de Viagem na Mochila Militar, rosto de estranheza. **Ícones:** `Item_Duffelbag` e `Item_AliceBag`. **Chip:** "BOLSA NA MOCHILA". Grupo EQUIPAMENTO.

## Cenário
- Fundo: parede norte da cozinha do casaDentro (bancada com pia, armários, fogão, geladeira) e as janelas sem tábuas.
- Meio: mesa grande da cozinha (7,5; 4), que apoia a Mochila Militar, a Bolsa de Viagem, latas fechadas e uma garrafa; depois a janela da sala e a porta.
- Frente: nenhum: a mesa já é o primeiro plano.
- Chão: piso de cozinha e tapete da sala.
- Paredes: janela com cortina e armários da cozinha.
- Fora: grama, cerca e árvores pela janela; um zumbi passa na janela na T2 e na T11.
- Vivo: zumbi do lado de fora e luz da manhã.
- Surpresa: urso de pelúcia sentado numa cadeira (`objeto.toybear`, T1); a fala não cita.
- Não entra: o preparo do quarto (`preparado: false`, para não repetir as bolsas), as 2 cadeiras do lado sul da mesa, baralho e cigarros do tampo, abajur aceso e tábuas nas janelas.

## Decupagem
### T0 · gancho · a bolsa entrando na mochila
| campo | decisão | motivo |
|---|---|---|
| fala | Essa bolsa extra engoliu sua mochila. E foi você que guardou. | gancho |
| lugar | `cenario.casaDentro`, mesa da cozinha (7,5; 4) | lugar aprovado da casa |
| luz | 10 h 00 → 10 h 02; interior; verão; sol pela janela sobre a mesa; abajur apagado | casa de dia (pauta) |
| roupa | camiseta cinza, calça jeans e tênis; sem casaco e sem chapéu; a única mochila em cena é a Mochila Militar, quando ele a veste | por cenário (P20): igual no vídeo inteiro |
| mão | Bolsa de Viagem cheia na mão direita, já na boca da mochila; ela entra inteira e a mão sai vazia | o item da ação na mão |
| animação | `animacao.s_lootmid` (empurra a bolsa), `animacao.s_emoteno` (nega com a cabeça) | quadro 0: a bolsa gorda já está na boca da mochila; 0–1,8 s: ele empurra e ela entra inteira; 1,8–3 s: a mochila estufa, ele para com as mãos vazias; 3–4,8 s: nega com a cabeça olhando a mochila |
| animais | nenhum: interior, sem bicho | o assunto são as bolsas |
| objetos | `objeto.bag_alice` (tampo da mesa da cozinha, aberta; recebe a bolsa e estufa); `objeto.bag_duffel` (da mão direita para dentro da mochila); `objeto.canclosedcorn` (tampo da mesa da cozinha, latas fechadas na boca da bolsa) | o que a fala cita fica à vista |
| chão | piso de cozinha e tapete da sala | casaDentro |
| câmera | perto: abre nas duas bolsas, mãos e rosto; o problema grande no 1º quadro | plano diferente da fala anterior |
| transição | início do vídeo | sem abertura; voz até 0,4 s |
| duração | 5,2 s (12 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.itens_e_comida_pz_putinbag_wav`* a bolsa sendo empurrada na mochila; `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* manhã do lado de fora da janela | som com causa na cena |
| modal | A · `Q.bloco` (cel): "BOLSA CHEIA DENTRO" em "bolsa extra", osso · "E O ESPAÇO?" em "engoliu", vermelho | entra na palavra |
| gancho visual | até 1,5 s: a bolsa gorda é socada na mochila, que estufa e balança a mesa (em "engoliu"); quadro 0 de perto (h ≤ 4,8) e a câmera fecha ≥ 10% no estalo |
| fato | moc-dentro | bolsa guardada não aumenta o espaço |

```tomada
{"fala": "Essa bolsa extra engoliu sua mochila. E foi você que guardou.",
 "lugar": "cenario.casaDentro:mesa da cozinha (7,5; 4)",
 "hora": [10.0, 10.04],
 "acoes": [{"acao": "animacao.s_lootmid", "alvo": "objeto.bag_alice@7.5,4", "de": 0, "larga": {"item": "objeto.bag_duffel", "mao": "R", "onde": "dentro da Mochila Militar, que estufa"}}, {"acao": "animacao.s_emoteno", "alvo": "camera", "palavra": "você"}],
 "maos_inicio": {"R": "objeto.bag_duffel", "L": null},
 "quem": ["S", "objeto.bag_duffel", "objeto.bag_alice"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "bolsa extra", "numeros": [], "nivel": "A", "texto": "BOLSA CHEIA DENTRO"}, {"palavra": "engoliu", "numeros": [], "nivel": "C", "texto": "E O ESPAÇO?"}],
 "notas": {"titulo": "ONDE ACHAR", "palavra": "mochila", "itens": [{"icone": "Item_AliceBag", "rotulo": "LOJA DE CAMPING", "valor": "MOCHILA MILITAR", "fato": "moc-onde"}, {"icone": "Item_Duffelbag", "rotulo": "LOJA DE CAMPING", "valor": "BOLSA DE VIAGEM", "fato": "moc-onde"}]},
 "objetos": [{"id": "objeto.bag_alice", "onde": "tampo da mesa da cozinha, aberta; recebe a bolsa e estufa"}, {"id": "objeto.bag_duffel", "onde": "da mão direita para dentro da mochila", "dentro": "objeto.bag_alice"}, {"id": "objeto.canclosedcorn", "onde": "tampo da mesa da cozinha, latas fechadas na boca da bolsa"}],
 "fontes": [{"id": "luminaria", "acesa": false, "apagada": "dia, sol pela janela"}],
 "sons": [{"id": "itens_e_comida_pz_putinbag_wav", "causa": "a bolsa sendo empurrada na mochila"}, {"id": "ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "manhã do lado de fora da janela"}],
 "entra_de": "inicio",
 "transicao": {"tipo": "", "motivo": "sem abertura; voz até 0,4 s"},
 "fato": {"ids": ["moc-dentro"]},
 "derivados": [],
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "bolsa extra", "onde": "animacao", "ve": "a bolsa gorda entra na mochila"}, {"palavra": "engoliu", "onde": "modal", "ve": "E O ESPAÇO?"}]},
 "termos": [], "gancho_visual": {"muda": "a bolsa gorda é socada na mochila, que estufa e balança a mesa", "palavra": "engoliu"}}
```

### T1 · fácil · mochila nas costas, bolsa na mesa
| campo | decisão | motivo |
|---|---|---|
| fala | Você já usa uma Mochila Militar nas costas e achou uma Bolsa de Viagem. | fácil |
| lugar | `cenario.casaDentro`, mesa da cozinha (7,5; 4) | lugar aprovado da casa |
| luz | 10 h 04 → 10 h 06; interior; verão; sol pela janela sobre a mesa; abajur apagado | casa de dia (pauta) |
| roupa | camiseta cinza, calça jeans e tênis; sem casaco e sem chapéu; a única mochila em cena é a Mochila Militar, quando ele a veste | por cenário (P20): igual no vídeo inteiro |
| mão | vazias; abre a Bolsa de Viagem que está na mesa; mochila já nas costas | o item da ação na mão |
| animação | `Loot` (abre a bolsa achada) | 0–2 s: de lado, a mochila à mostra nas costas; 2–4 s: para diante da bolsa na mesa; 4–6,4 s: abre a boca dela |
| animais | nenhum: interior, sem bicho | o assunto são as bolsas |
| objetos | `objeto.bag_alice` (nas costas); `objeto.bag_duffel` (tampo da mesa da cozinha, fechada, à direita); `objeto.canclosedcorn` (tampo da mesa da cozinha, latas fechadas); `objeto.toybear` (cadeira ao lado, sentado) | o que a fala cita fica à vista |
| chão | piso de cozinha e tapete da sala | casaDentro |
| câmera | medio: corpo inteiro, de lado quando veste | plano diferente da fala anterior |
| transição | corte: volta ao momento em que achou a bolsa, com a mochila já nas costas | volta ao momento em que achou a bolsa, com a mochila já nas costas |
| duração | 6,0 s (14 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.itens_e_comida_pz_openbag_wav`* a bolsa sendo aberta | som com causa na cena |
| modal | B · `Q.bloco` (cel): "MOCHILA MILITAR: COSTAS" em "Mochila Militar" · "BOLSA DE VIAGEM: ACHADA" em "Bolsa de Viagem", verde | entra na palavra |
| fato | nenhum: situação, sem dado novo | situação, sem dado novo |

```tomada
{"fala": "Você já usa uma Mochila Militar nas costas e achou uma Bolsa de Viagem.", "lugar": "cenario.casaDentro:mesa da cozinha (7,5; 4)", "hora": [10.06, 10.1], "acoes": [{"acao": "Loot", "alvo": "objeto.bag_duffel@7.9,4", "de": 0}], "maos_inicio": {"R": null, "L": null}, "quem": ["S", "objeto.bag_alice", "objeto.bag_duffel"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "Mochila Militar", "numeros": [], "nivel": "B", "texto": "MOCHILA MILITAR: COSTAS"}, {"palavra": "Bolsa de Viagem", "numeros": [], "nivel": "C", "texto": "BOLSA DE VIAGEM: ACHADA"}], "notas": {"titulo": "MOCHILA MILITAR", "palavra": "Mochila", "itens": [{"icone": "Item_AliceBag", "rotulo": "VAZIA PESA", "valor": "2", "fato": "moc-tabela"}, {"icone": "", "rotulo": "NA CORRIDA", "valor": "×0,94", "fato": "moc-tabela"}]}, "objetos": [{"id": "objeto.bag_alice", "onde": "nas costas"}, {"id": "objeto.bag_duffel", "onde": "tampo da mesa da cozinha, fechada, à direita"}, {"id": "objeto.canclosedcorn", "onde": "tampo da mesa da cozinha, latas fechadas"}, {"id": "objeto.toybear", "onde": "cadeira ao lado, sentado"}], "fontes": [{"id": "luminaria", "acesa": false, "apagada": "dia, sol pela janela"}], "sons": [{"id": "itens_e_comida_pz_openbag_wav", "causa": "a bolsa sendo aberta"}], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "volta ao momento em que achou a bolsa, com a mochila já nas costas"}, "fato": {"ids": []}, "derivados": [], "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Mochila Militar", "onde": "cena", "ve": "a mochila nas costas", "id": "objeto.bag_alice"}, {"palavra": "Bolsa de Viagem", "onde": "animacao", "ve": "ele abre a bolsa na mesa"}]}, "termos": []}
```

### T2 · fácil · o limite de vinte e oito
| campo | decisão | motivo |
|---|---|---|
| fala | Cada mochila tem um limite de peso. O da Militar é vinte e oito. | fácil |
| lugar | `cenario.casaDentro`, ponta oeste da mesa (6,6; 4,6) | lugar aprovado da casa |
| luz | 10 h 07 → 10 h 10; interior; verão; sol pela janela sobre a mesa; abajur apagado | casa de dia (pauta) |
| roupa | camiseta cinza, calça jeans e tênis; sem casaco e sem chapéu; a única mochila em cena é a Mochila Militar, quando ele a veste | por cenário (P20): igual no vídeo inteiro |
| mão | vazias; mochila nas costas | o item da ação na mão |
| animação | `animacao.s_walk` (contorna a ponta da mesa, mochila de perfil) | 0–2 s: dá dois passos até a ponta da mesa, a mochila de perfil; 2–6,4 s: para ao lado da bolsa, olha por cima do ombro para a mochila enquanto a barra de limite aparece |
| animais | nenhum: interior, sem bicho | o assunto são as bolsas |
| objetos | `objeto.bag_alice` (nas costas); `objeto.bag_duffel` (tampo da mesa da cozinha); `objeto.waterbottlefull` (tampo da mesa da cozinha, garrafa em pé*); `zumbi.05` (fora, passa na janela*) | o que a fala cita fica à vista |
| chão | piso de cozinha e tapete da sala | casaDentro |
| câmera | segue: acompanha os dois passos e para com ele e a mesa | plano diferente da fala anterior |
| transição | mistura: mesma pose, começa a andar | mesma pose, começa a andar |
| duração | 6,0 s (14 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `jogo:FootstepsWood`* passo no piso de madeira | som com causa na cena |
| modal | B · `Q.bloco` (conta): "LIMITE DE PESO" em "limite de peso" · contador até "28" em "vinte e oito", osso | entra na palavra |
| fato | moc-tabela | Mochila Militar: capacidade 28 |

```tomada
{"fala": "Cada mochila tem um limite de peso. O da Militar é vinte e oito.",
 "lugar": "cenario.casaDentro:ponta oeste da mesa (6,6; 4,6)",
 "hora": [10.12, 10.16],
 "acoes": [{"acao": "animacao.s_walk", "alvo": "mesa@6.6,4.6", "de": 0}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "objeto.bag_alice"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "limite de peso", "numeros": [], "nivel": "C", "texto": "LIMITE DE PESO"}, {"palavra": "vinte e oito", "numeros": ["28"], "nivel": "B", "texto": "28"}],
 "notas": {"titulo": "MOCHILA MILITAR", "palavra": "mochila", "itens": [{"icone": "Item_AliceBag", "rotulo": "ALIVIA", "valor": "85%", "fato": "moc-tabela"}, {"icone": "", "rotulo": "VAZIA E VESTIDA", "valor": "SENTE 0,6", "fato": "moc-exemplo-dentro"}]},
 "objetos": [{"id": "objeto.bag_alice", "onde": "nas costas"}, {"id": "objeto.bag_duffel", "onde": "tampo da mesa da cozinha"}, {"id": "objeto.waterbottlefull", "onde": "tampo da mesa da cozinha, garrafa em pé*"}, {"id": "zumbi.05", "onde": "fora, passa na janela*"}],
 "fontes": [{"id": "luminaria", "acesa": false, "apagada": "dia, sol pela janela"}],
 "sons": [{"id": "jogo:FootstepsWood", "causa": "passo no piso de madeira"}],
 "entra_de": "mistura",
 "transicao": {"tipo": "mistura", "motivo": "mesma pose, começa a andar"},
 "fato": {"ids": ["moc-tabela"]},
 "derivados": [],
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "limite de peso", "onde": "cena", "ve": "a mochila de perfil nas costas", "id": "objeto.bag_alice"}, {"palavra": "vinte e oito", "onde": "modal", "ve": "contador até 28"}]},
 "termos": []}
```

### T3 · fácil · o que tem na bolsa
| campo | decisão | motivo |
|---|---|---|
| fala | A Bolsa de Viagem está cheia, dezoito em itens. Sozinha, pesa um. | fácil |
| lugar | `cenario.casaDentro`, mesa da cozinha (7,5; 4) | lugar aprovado da casa |
| luz | 10 h 11 → 10 h 13; interior; verão; sol pela janela sobre a mesa; abajur apagado | casa de dia (pauta) |
| roupa | camiseta cinza, calça jeans e tênis; sem casaco e sem chapéu; a única mochila em cena é a Mochila Militar, quando ele a veste | por cenário (P20): igual no vídeo inteiro |
| mão | vazias; tira uma lata da bolsa e devolve | o item da ação na mão |
| animação | `TransferItemOnSelf` (mexe dentro da bolsa aberta) | 0–1,5 s: mexe na bolsa aberta, cheia até a boca; 1,5–3,5 s: levanta uma lata e devolve; 3,5–5,6 s: segura a alça |
| animais | nenhum: interior, sem bicho | o assunto são as bolsas |
| objetos | `objeto.bag_duffel` (tampo da mesa da cozinha, aberta, cheia até a boca); `objeto.canclosedcorn` (tampo da mesa da cozinha, latas fechadas até a boca da bolsa); `objeto.waterbottlefull` (tampo da mesa da cozinha, garrafa*); `objeto.bag_alice` (nas costas) | o que a fala cita fica à vista |
| chão | piso de cozinha e tapete da sala | casaDentro |
| câmera | alto: de cima, o tampo e as bolsas inteiras | plano diferente da fala anterior |
| transição | corte: parou ao lado da bolsa: fecha nela | parou ao lado da bolsa: fecha nela |
| duração | 5,2 s (12 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.itens_e_comida_pz_openbag_wav`* a bolsa sendo aberta | som com causa na cena |
| modal | B · `Q.bloco` (cel): "BOLSA DE VIAGEM" em "Bolsa de Viagem" · "ITENS DENTRO: 18" em "dezoito" · "BOLSA VAZIA: PESA 1" em "um", osso | entra na palavra |
| fato | moc-exemplo-dentro | Bolsa de Viagem (peso 1) com 18 de itens |

```tomada
{"fala": "A Bolsa de Viagem está cheia, dezoito em itens. Sozinha, pesa um.", "lugar": "cenario.casaDentro:mesa da cozinha (7,5; 4)", "hora": [10.18, 10.22], "acoes": [{"acao": "TransferItemOnSelf", "alvo": "objeto.bag_duffel@7.9,4", "de": 0}], "maos_inicio": {"R": null, "L": null}, "quem": ["S", "objeto.bag_duffel"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "Bolsa de Viagem", "numeros": [], "nivel": "C", "texto": "BOLSA DE VIAGEM"}, {"palavra": "dezoito", "numeros": ["18"], "nivel": "B", "texto": "ITENS DENTRO: 18"}, {"palavra": "um", "numeros": ["1"], "nivel": "C", "texto": "BOLSA VAZIA: PESA 1"}], "notas": {"titulo": "BOLSA DE VIAGEM", "palavra": "cheia", "itens": [{"icone": "Item_Duffelbag", "rotulo": "ALIVIA", "valor": "65%", "fato": "moc-tabela"}, {"icone": "", "rotulo": "NA CORRIDA", "valor": "×0,95", "fato": "moc-tabela"}]}, "objetos": [{"id": "objeto.bag_duffel", "onde": "tampo da mesa da cozinha, aberta, cheia até a boca"}, {"id": "objeto.canclosedcorn", "onde": "tampo da mesa da cozinha, latas fechadas até a boca da bolsa"}, {"id": "objeto.waterbottlefull", "onde": "tampo da mesa da cozinha, garrafa*"}, {"id": "objeto.bag_alice", "onde": "nas costas"}], "fontes": [{"id": "luminaria", "acesa": false, "apagada": "dia, sol pela janela"}], "sons": [{"id": "itens_e_comida_pz_openbag_wav", "causa": "a bolsa sendo aberta"}], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "parou ao lado da bolsa: fecha nela"}, "fato": {"ids": ["moc-exemplo-dentro"]}, "derivados": [], "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Bolsa de Viagem", "onde": "cena", "ve": "a bolsa cheia até a boca", "id": "objeto.bag_duffel"}, {"palavra": "dezoito", "onde": "animacao", "ve": "ele levanta uma lata de dentro"}]}, "termos": []}
```

### T4 · médio · na mão, ela alivia
| campo | decisão | motivo |
|---|---|---|
| fala | Ela também alivia o peso dos itens, na mão ou vestida. | médio |
| lugar | `cenario.casaDentro`, ponta oeste da mesa (6,6; 4,6) | lugar aprovado da casa |
| luz | 10 h 14 → 10 h 17; interior; verão; sol pela janela sobre a mesa; abajur apagado | casa de dia (pauta) |
| roupa | camiseta cinza, calça jeans e tênis; sem casaco e sem chapéu; a única mochila em cena é a Mochila Militar, quando ele a veste | por cenário (P20): igual no vídeo inteiro |
| mão | pega a Bolsa de Viagem na mão direita | o item da ação na mão |
| animação | `animacao.s_walk` (anda e leva a bolsa na mão) | 0–1,5 s: pega a alça com a mão direita; 1,5–4 s: dá três passos com a bolsa na mão; 4–5 s: para e ergue a bolsa um pouco |
| animais | nenhum: interior, sem bicho | o assunto são as bolsas |
| objetos | `objeto.bag_duffel` (do tampo para a mão direita); `objeto.bag_alice` (nas costas); `objeto.canclosedcorn` (tampo da mesa da cozinha) | o que a fala cita fica à vista |
| chão | piso de cozinha e tapete da sala | casaDentro |
| câmera | sobe: começa na alça e sobe até o corpo inteiro | plano diferente da fala anterior |
| transição | mistura: a mão que devolveu a lata pega a alça | a mão que devolveu a lata pega a alça |
| duração | 4,8 s (11 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `jogo:FootstepsWood`* passo no piso de madeira | som com causa na cena |
| modal | B · `Q.bloco` (cel): "ALIVIA O PESO DOS ITENS" em "alivia" · "NA MÃO ✓" em "na mão" · "VESTIDA ✓" em "vestida", verde | entra na palavra |
| fato | moc-peso-equipada | a redução vale com a bolsa vestida ou na mão |

```tomada
{"fala": "Ela também alivia o peso dos itens, na mão ou vestida.",
 "lugar": "cenario.casaDentro:ponta oeste da mesa (6,6; 4,6)",
 "hora": [10.24, 10.28],
 "acoes": [{"acao": "animacao.s_walk", "alvo": "mesa@8.6,5.2", "de": 0, "pega": {"item": "objeto.bag_duffel", "mao": "R"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "objeto.bag_duffel"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "sobe", "excecao": null},
 "modais": [{"palavra": "alivia", "numeros": [], "nivel": "B", "texto": "ALIVIA O PESO DOS ITENS"}, {"palavra": "na mão", "numeros": [], "nivel": "C", "texto": "NA MÃO ✓"}, {"palavra": "vestida", "numeros": [], "nivel": "C", "texto": "VESTIDA ✓"}],
 "notas": {"titulo": "QUANDO ALIVIA", "palavra": "alivia", "itens": [{"icone": "", "rotulo": "NO INVENTÁRIO", "valor": "NÃO ALIVIA", "fato": "carga-equipada"}, {"icone": "Item_Duffelbag", "rotulo": "A BOLSA EM SI", "valor": "PESA 30% DELA", "fato": "moc-peso-equipada"}]},
 "objetos": [{"id": "objeto.bag_duffel", "onde": "do tampo para a mão direita"}, {"id": "objeto.bag_alice", "onde": "nas costas"}, {"id": "objeto.canclosedcorn", "onde": "tampo da mesa da cozinha"}],
 "fontes": [{"id": "luminaria", "acesa": false, "apagada": "dia, sol pela janela"}],
 "sons": [{"id": "jogo:FootstepsWood", "causa": "passo no piso de madeira"}],
 "entra_de": "mistura",
 "transicao": {"tipo": "mistura", "motivo": "a mão que devolveu a lata pega a alça"},
 "fato": {"ids": ["moc-peso-equipada"]},
 "derivados": [],
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "alivia", "onde": "cena", "ve": "a bolsa erguida pela alça", "id": "objeto.bag_duffel"}, {"palavra": "na mão", "onde": "animacao", "ve": "anda com ela na mão"}]},
 "termos": []}
```

### T5 · médio · e guardada?
| campo | decisão | motivo |
|---|---|---|
| fala | Então, quanto ela ocupa dentro da mochila? | médio |
| lugar | `cenario.casaDentro`, mesa da cozinha (7,5; 4) | lugar aprovado da casa |
| luz | 10 h 18 → 10 h 20; interior; verão; sol pela janela sobre a mesa; abajur apagado | casa de dia (pauta) |
| roupa | camiseta cinza, calça jeans e tênis; sem casaco e sem chapéu; a única mochila em cena é a Mochila Militar, quando ele a veste | por cenário (P20): igual no vídeo inteiro |
| mão | Bolsa de Viagem → mesa; tira a Mochila Militar das costas e pousa aberta | o item da ação na mão |
| animação | `UnequipItem` (tira a mochila), clipe do jogo | 0–1 s: pousa a bolsa; 1–3 s: tira a mochila das costas e põe aberta ao lado; 3–4,4 s: olha de uma para a outra |
| animais | nenhum: interior, sem bicho | o assunto são as bolsas |
| objetos | `objeto.bag_duffel` (mão direita; volta para o tampo); `objeto.bag_alice` (das costas para o tampo); `objeto.canclosedcorn` (tampo da mesa da cozinha) | o que a fala cita fica à vista |
| chão | piso de cozinha e tapete da sala | casaDentro |
| câmera | alto-desce: mostra as duas lado a lado no tampo | plano diferente da fala anterior |
| transição | corte: voltou à mesa para comparar as duas | voltou à mesa para comparar as duas |
| duração | 3,2 s (7 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.itens_e_comida_pz_openbag_wav`* a mochila sendo aberta na mesa | som com causa na cena |
| modal | B · `Q.bloco` (cel): "DENTRO DA MOCHILA" em "dentro" · "OCUPA ?" em "mochila", âmbar | entra na palavra |
| fato | nenhum: pergunta que a próxima fala responde | pergunta que a próxima fala responde |

```tomada
{"fala": "Então, quanto ela ocupa dentro da mochila?",
 "lugar": "cenario.casaDentro:mesa da cozinha (7,5; 4)",
 "hora": [10.3, 10.34],
 "acoes": [{"acao": "Loot", "alvo": "mesa@7.9,4", "de": 0, "larga": {"item": "objeto.bag_duffel", "mao": "R", "onde": "tampo, à direita"}}, {"acao": "UnequipItem", "alvo": "objeto.bag_alice", "palavra": "dentro", "pega": {"item": "objeto.bag_alice", "mao": "R"}, "larga": {"item": "objeto.bag_alice", "mao": "R", "onde": "tampo, aberta, boca para a câmera"}}],
 "maos_inicio": {"R": "objeto.bag_duffel", "L": null},
 "quem": ["S", "objeto.bag_duffel", "objeto.bag_alice"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto-desce", "excecao": null},
 "modais": [{"palavra": "dentro", "numeros": [], "nivel": "B", "texto": "DENTRO DA MOCHILA"}, {"palavra": "mochila", "numeros": [], "nivel": "C", "texto": "OCUPA ?"}],
 "notas": {"titulo": "LENTIDÃO DA MILITAR", "palavra": "dentro", "itens": [{"icone": "Item_AliceBag", "rotulo": "VAZIA", "valor": "−0,06", "fato": "moc-lentidao"}, {"icone": "", "rotulo": "CHEIA", "valor": "−0,09", "fato": "moc-lentidao"}]},
 "objetos": [{"id": "objeto.bag_duffel", "onde": "mão direita; volta para o tampo"}, {"id": "objeto.bag_alice", "onde": "das costas para o tampo"}, {"id": "objeto.canclosedcorn", "onde": "tampo da mesa da cozinha"}],
 "fontes": [{"id": "luminaria", "acesa": false, "apagada": "dia, sol pela janela"}],
 "sons": [{"id": "itens_e_comida_pz_openbag_wav", "causa": "a mochila sendo aberta na mesa"}],
 "entra_de": "corte",
 "transicao": {"tipo": "corte", "motivo": "voltou à mesa para comparar as duas"},
 "fato": {"ids": []},
 "derivados": [],
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "ocupa", "onde": "cena", "ve": "a bolsa cheia ao lado da mochila vazia", "id": "objeto.bag_duffel"}, {"palavra": "mochila", "onde": "animacao", "ve": "ele pousa a mochila aberta"}]},
 "termos": []}
```

### T6 · extra · dezenove dos vinte e oito
| campo | decisão | motivo |
|---|---|---|
| fala | Guardada, o alívio dela não vale: ela ocupa dezenove dos vinte e oito. Ela não aumenta nem um de espaço. | extra |
| lugar | `cenario.casaDentro`, mesa da cozinha (7,5; 4) | lugar aprovado da casa |
| luz | 10 h 22 → 10 h 24; interior; verão; sol pela janela sobre a mesa; abajur apagado | casa de dia (pauta) |
| roupa | camiseta cinza, calça jeans e tênis; sem casaco e sem chapéu; a única mochila em cena é a Mochila Militar, quando ele a veste | por cenário (P20): igual no vídeo inteiro |
| mão | Bolsa de Viagem na mão direita → dentro da mochila | o item da ação na mão |
| animação | `Lua:ISInventoryTransferAction` (guarda a bolsa) e `animacao.s_emoteno` (nega) | 0–3 s: pega a bolsa e põe inteira dentro da mochila; 3–6,5 s: a mochila estufa e a barra para em 19 de 28; 6,5–9 s: nega com a cabeça, olhando a mochila |
| animais | nenhum: interior, sem bicho | o assunto são as bolsas |
| objetos | `objeto.bag_alice` (tampo da mesa da cozinha, aberta; estufa); `objeto.bag_duffel` (entra inteira na mochila); `objeto.canclosedcorn` (tampo da mesa da cozinha, latas fechadas paradas no tampo) | o que a fala cita fica à vista |
| chão | piso de cozinha e tapete da sala | casaDentro |
| câmera | sobe: começa na mochila estufando e sobe até o rosto | plano diferente da fala anterior |
| transição | mistura: as mãos saem da mochila pousada e vão à bolsa | as mãos saem da mochila pousada e vão à bolsa |
| duração | 8,4 s (20 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.itens_e_comida_pz_putinbag_wav`* a bolsa entrando na mochila | som com causa na cena |
| modal | A · `Q.bloco` (conta): "OCUPA 19" em "dezenove", vermelho · "DE 28" em "vinte e oito" · "ESPAÇO A MAIS: NENHUM" em "não aumenta", vermelho | entra na palavra |
| fato | moc-dentro | guardada ocupa o peso dela mais o conteúdo, sem a redução dela |

```tomada
{"fala": "Guardada, o alívio dela não vale: ela ocupa dezenove dos vinte e oito. Ela não aumenta nem um de espaço.",
 "lugar": "cenario.casaDentro:mesa da cozinha (7,5; 4)",
 "hora": [10.36, 10.4],
 "acoes": [{"acao": "Lua:ISInventoryTransferAction", "alvo": "objeto.bag_alice@7.5,4", "de": 0, "pega": {"item": "objeto.bag_duffel", "mao": "R"}, "larga": {"item": "objeto.bag_duffel", "mao": "R", "onde": "dentro da Mochila Militar, que estufa"}}, {"acao": "animacao.s_emoteno", "alvo": "camera", "palavra": "não aumenta"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "objeto.bag_duffel", "objeto.bag_alice"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "sobe", "excecao": null},
 "modais": [{"palavra": "dezenove", "numeros": ["19"], "nivel": "A", "texto": "OCUPA 19"}, {"palavra": "vinte e oito", "numeros": ["28"], "nivel": "C", "texto": "DE 28"}, {"palavra": "não aumenta", "numeros": [], "nivel": "C", "texto": "ESPAÇO A MAIS: NENHUM"}],
 "notas": {"titulo": "NA MOCHILA", "palavra": "Guardada", "itens": [{"icone": "", "rotulo": "SOBRAM", "valor": "9 DE PESO", "fato": "moc-exemplo-dentro"}, {"icone": "Item_Duffelbag", "rotulo": "OCUPA", "valor": "BOLSA + ITENS", "fato": "moc-dentro"}]},
 "objetos": [{"id": "objeto.bag_alice", "onde": "tampo da mesa da cozinha, aberta; estufa", "estado": "cheia"}, {"id": "objeto.bag_duffel", "onde": "entra inteira na mochila", "dentro": "objeto.bag_alice"}, {"id": "objeto.canclosedcorn", "onde": "tampo da mesa da cozinha, latas fechadas paradas no tampo"}],
 "fontes": [{"id": "luminaria", "acesa": false, "apagada": "dia, sol pela janela"}],
 "sons": [{"id": "itens_e_comida_pz_putinbag_wav", "causa": "a bolsa entrando na mochila"}],
 "entra_de": "mistura",
 "transicao": {"tipo": "mistura", "motivo": "as mãos saem da mochila pousada e vão à bolsa"},
 "fato": {"ids": ["moc-dentro"]},
 "derivados": [],
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "dezenove", "onde": "animacao", "ve": "a bolsa enche a mochila"}, {"palavra": "não aumenta", "onde": "modal", "ve": "ESPAÇO A MAIS: NENHUM"}]},
 "termos": []}
```

### T7 · convite · o próximo
| campo | decisão | motivo |
|---|---|---|
| fala | Segue o Manual: no próximo, o ícone que corta a força do golpe. | convite |
| lugar | `cenario.casaDentro`, mesa da cozinha (7,5; 4) | lugar aprovado da casa |
| luz | 10 h 25 → 10 h 28; interior; verão; sol pela janela sobre a mesa; abajur apagado | casa de dia (pauta) |
| roupa | camiseta cinza, calça jeans e tênis; sem casaco e sem chapéu; a única mochila em cena é a Mochila Militar, quando ele a veste | por cenário (P20): igual no vídeo inteiro |
| mão | vazias | o item da ação na mão |
| animação | `animacao.s_thumbsup` | 0–1,5 s: levanta o rosto da mochila para a câmera; 1,5–3,5 s: polegar para cima; 3,5–5 s: abaixa a mão e volta a olhar a mochila |
| animais | nenhum: interior, sem bicho | o assunto são as bolsas |
| objetos | `objeto.bag_alice` (tampo da mesa da cozinha, estufada); `objeto.canclosedcorn` (tampo da mesa da cozinha, latas fechadas) | o que a fala cita fica à vista |
| chão | piso de cozinha e tapete da sala | casaDentro |
| câmera | medio: personagem e mesa, plano de conversa | plano diferente da fala anterior |
| transição | mistura: levanta da mesa | levanta da mesa |
| duração | 5,6 s (13 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* manhã do lado de fora da janela | som com causa na cena |
| modal | B · `Q.bloco` (cel), até 3 s: "PRÓXIMO: O ÍCONE QUE CORTA A FORÇA DO GOLPE" em "próximo", âmbar | entra na palavra |
| fato | nenhum: convite; promete o EP73 da pauta | convite; promete o EP73 da pauta |

```tomada
{"fala": "Segue o Manual: no próximo, o ícone que corta a força do golpe.",
 "lugar": "cenario.casaDentro:mesa da cozinha (7,5; 4)",
 "hora": [10.42, 10.46],
 "acoes": [{"acao": "animacao.s_thumbsup", "alvo": "camera", "palavra": "Segue"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "objeto.bag_alice"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "próximo", "numeros": [], "nivel": "B", "texto": "PRÓXIMO: O ÍCONE QUE CORTA A FORÇA DO GOLPE"}],
 "notas": {"titulo": "VALE SABER", "palavra": "Segue", "itens": [{"icone": "Item_Duffelbag", "rotulo": "VAZIA, DENTRO", "valor": "OCUPA SÓ 1", "fato": "moc-dentro"}, {"icone": "Item_AliceBag", "rotulo": "CHEIA E VESTIDA", "valor": "PESA 4,8", "fato": "moc-cheia"}]},
 "objetos": [{"id": "objeto.bag_alice", "onde": "tampo da mesa da cozinha, estufada"}, {"id": "objeto.canclosedcorn", "onde": "tampo da mesa da cozinha, latas fechadas"}],
 "fontes": [{"id": "luminaria", "acesa": false, "apagada": "dia, sol pela janela"}],
 "sons": [{"id": "ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "manhã do lado de fora da janela"}],
 "entra_de": "mistura",
 "transicao": {"tipo": "mistura", "motivo": "levanta da mesa"},
 "fato": {"ids": []},
 "derivados": [],
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Manual", "onde": "animacao", "ve": "polegar para cima"}]},
 "termos": []}
```

### T8 · solução · bolsa na mão
| campo | decisão | motivo |
|---|---|---|
| fala | Tire a Bolsa de Viagem de dentro da mochila e segure na mão. | solução |
| lugar | `cenario.casaDentro`, mesa da cozinha (7,5; 4) | lugar aprovado da casa |
| luz | 10 h 29 → 10 h 31; interior; verão; sol pela janela sobre a mesa; abajur apagado | casa de dia (pauta) |
| roupa | camiseta cinza, calça jeans e tênis; sem casaco e sem chapéu; a única mochila em cena é a Mochila Militar, quando ele a veste | por cenário (P20): igual no vídeo inteiro |
| mão | tira a Bolsa de Viagem de dentro da mochila e pousa; veste a mochila; segura a bolsa na direita | o item da ação na mão |
| animação | `Lua:ISInventoryTransferAction` (tira a bolsa), `Lua:ISWearClothing` (veste a mochila) e `Lua:ISEquipWeaponAction` (bolsa na mão) | 0–2 s: puxa a bolsa inteira de dentro da mochila e pousa; 2–3,5 s: veste a mochila; 3,5–5,6 s: segura a bolsa pela alça |
| animais | nenhum: interior, sem bicho | o assunto são as bolsas |
| objetos | `objeto.bag_alice` (do tampo, com a bolsa dentro, para as costas); `objeto.bag_duffel` (de dentro da mochila para o tampo e para a mão direita); `objeto.canclosedcorn` (tampo da mesa da cozinha, latas fechadas) | o que a fala cita fica à vista |
| chão | piso de cozinha e tapete da sala | casaDentro |
| câmera | alto: de cima da mesa, as duas bolsas visíveis no corpo | plano diferente da fala anterior |
| transição | mistura: do polegar, a mão volta à boca da mochila | do polegar, a mão volta à boca da mochila |
| duração | 5,6 s (13 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.itens_e_comida_pz_openbag_wav`* a alça da mochila | som com causa na cena |
| modal | B · `Q.bloco` (cel): "TIRE A BOLSA DE VIAGEM" em "Tire" · "DE DENTRO" em "dentro" · "SEGURE NA MÃO ✓" em "na mão", verde | entra na palavra |
| fato | moc-espacos | a bolsa sai de dentro e vai para a mão |

```tomada
{"fala": "Tire a Bolsa de Viagem de dentro da mochila e segure na mão.", "lugar": "cenario.casaDentro:mesa da cozinha (7,5; 4)", "hora": [10.48, 10.52], "acoes": [{"acao": "Lua:ISInventoryTransferAction", "alvo": "objeto.bag_alice@7.5,4", "de": 0, "pega": {"item": "objeto.bag_duffel", "mao": "R"}, "larga": {"item": "objeto.bag_duffel", "mao": "R", "onde": "tampo, ao lado da mochila"}}, {"acao": "Lua:ISWearClothing", "alvo": "objeto.bag_alice", "palavra": "mochila", "pega": {"item": "objeto.bag_alice", "mao": "R"}, "larga": {"item": "objeto.bag_alice", "mao": "R", "onde": "nas costas (vestida)"}}, {"acao": "Lua:ISEquipWeaponAction", "alvo": "objeto.bag_duffel", "palavra": "segure", "pega": {"item": "objeto.bag_duffel", "mao": "R"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S", "objeto.bag_duffel", "objeto.bag_alice"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "Tire", "numeros": [], "nivel": "B", "texto": "TIRE A BOLSA DE VIAGEM"}, {"palavra": "dentro", "numeros": [], "nivel": "C", "texto": "DE DENTRO"}, {"palavra": "na mão", "numeros": [], "nivel": "C", "texto": "SEGURE NA MÃO ✓"}], "notas": {"titulo": "NA MÃO", "palavra": "mochila", "itens": [{"icone": "Item_Duffelbag", "rotulo": "QUALQUER MÃO", "valor": "ALIVIA", "fato": "moc-peso-equipada"}, {"icone": "", "rotulo": "A BOLSA VAZIA", "valor": "SENTE 0,3", "fato": "moc-peso-equipada"}]}, "objetos": [{"id": "objeto.bag_alice", "onde": "do tampo, com a bolsa dentro, para as costas"}, {"id": "objeto.bag_duffel", "onde": "de dentro da mochila para o tampo e para a mão direita"}, {"id": "objeto.canclosedcorn", "onde": "tampo da mesa da cozinha, latas fechadas"}], "fontes": [{"id": "luminaria", "acesa": false, "apagada": "dia, sol pela janela"}], "sons": [{"id": "itens_e_comida_pz_openbag_wav", "causa": "a alça da mochila"}], "entra_de": "mistura", "transicao": {"tipo": "mistura", "motivo": "do polegar, a mão volta à boca da mochila"}, "fato": {"ids": ["moc-espacos"]}, "derivados": [], "exemplo": {"tipo": "passo", "partes": [{"palavra": "Tire", "onde": "animacao", "ve": "tira a bolsa de dentro da mochila"}, {"palavra": "segure", "onde": "cena", "ve": "a bolsa na mão", "id": "objeto.bag_duffel"}]}, "termos": []}
```

### T9 · solução · os vinte e oito livres
| campo | decisão | motivo |
|---|---|---|
| fala | Os vinte e oito da mochila ficam livres. | solução |
| lugar | `cenario.casaDentro`, janela da sala (3; 1,5) | lugar aprovado da casa |
| luz | 10 h 32 → 10 h 35; interior; verão; sol pela janela sobre a mesa; abajur apagado | casa de dia (pauta) |
| roupa | camiseta cinza, calça jeans e tênis; sem casaco e sem chapéu; a única mochila em cena é a Mochila Militar, quando ele a veste | por cenário (P20): igual no vídeo inteiro |
| mão | Bolsa de Viagem na direita; a esquerda vazia | o item da ação na mão |
| animação | `animacao.s_walk` (um passo, vira a mochila para a câmera) | 0–1,5 s: dá um passo até a luz da janela; 1,5–3,6 s: vira de três quartos, a mochila vazia à mostra (barra em 0 de 28) |
| animais | nenhum: interior, sem bicho | o assunto são as bolsas |
| objetos | `objeto.bag_alice` (nas costas, vazia); `objeto.bag_duffel` (mão direita) | o que a fala cita fica à vista |
| chão | piso de cozinha e tapete da sala | casaDentro |
| câmera | perto: na bolsa, na mochila e no rosto | plano diferente da fala anterior |
| transição | corte: foi até a luz da janela | foi até a luz da janela |
| duração | 3,6 s (8 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `jogo:FootstepsWood`* passo no piso de madeira | som com causa na cena |
| modal | B · `Q.bloco` (cel): "OCUPADO: 0 DE 28" em "vinte e oito" · "LIVRES ✓" em "livres", verde; 0 é derivado (mochila vazia) | entra na palavra |
| fato | moc-tabela | com a bolsa fora, a capacidade da Militar fica inteira |

```tomada
{"fala": "Os vinte e oito da mochila ficam livres.",
 "lugar": "cenario.casaDentro:janela da sala (3; 1,5)",
 "hora": [10.54, 10.58],
 "acoes": [{"acao": "animacao.s_walk", "alvo": "janela@3,1.5", "de": 0}],
 "maos_inicio": {"R": "objeto.bag_duffel", "L": null},
 "quem": ["S", "objeto.bag_duffel", "objeto.bag_alice"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "vinte e oito", "numeros": ["28"], "nivel": "B", "texto": "OCUPADO: 0 DE 28"}, {"palavra": "livres", "numeros": [], "nivel": "C", "texto": "LIVRES ✓"}],
 "notas": {"titulo": "AS DUAS JUNTAS", "palavra": "mochila", "itens": [{"icone": "Item_Duffelbag", "rotulo": "ESPAÇO TOTAL", "valor": "46", "fato": "moc-exemplo-dentro"}, {"icone": "Item_AliceBag", "rotulo": "UMA NA OUTRA", "valor": "SÓ 28", "fato": "moc-dentro"}]},
 "objetos": [{"id": "objeto.bag_alice", "onde": "nas costas, vazia"}, {"id": "objeto.bag_duffel", "onde": "mão direita"}],
 "fontes": [{"id": "luminaria", "acesa": false, "apagada": "dia, sol pela janela"}],
 "sons": [{"id": "jogo:FootstepsWood", "causa": "passo no piso de madeira"}],
 "entra_de": "corte",
 "transicao": {"tipo": "corte", "motivo": "foi até a luz da janela"},
 "fato": {"ids": ["moc-tabela"]},
 "derivados": [{"numero": "0", "motivo": "mochila vazia: moc-exemplo-dentro"}],
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "vinte e oito", "onde": "modal", "ve": "OCUPADO: 0 DE 28"}, {"palavra": "livres", "onde": "cena", "ve": "a mochila vazia nas costas", "id": "objeto.bag_alice"}]},
 "termos": []}
```

### T10 · solução · o preço da mão
| campo | decisão | motivo |
|---|---|---|
| fala | Só que você sente mais peso. Guardada, você sentia três vírgula quarenta e cinco. Na mão, sente sete vírgula dois. | solução |
| lugar | `cenario.casaDentro`, janela da sala (3; 1,5) | lugar aprovado da casa |
| luz | 10 h 36 → 10 h 38; interior; verão; sol pela janela sobre a mesa; abajur apagado | casa de dia (pauta) |
| roupa | camiseta cinza, calça jeans e tênis; sem casaco e sem chapéu; a única mochila em cena é a Mochila Militar, quando ele a veste | por cenário (P20): igual no vídeo inteiro |
| mão | Bolsa de Viagem na direita | o item da ação na mão |
| animação | `animacao.s_emotewipebrow` (limpa a testa com a mão livre) | 0–2 s: o braço com a bolsa pesa, o ombro desce; 2–5 s: limpa a testa com a mão esquerda; 5–8 s: olha a bolsa na mão |
| animais | nenhum: interior, sem bicho | o assunto são as bolsas |
| objetos | `objeto.bag_duffel` (mão direita, puxando o ombro para baixo); `objeto.bag_alice` (nas costas) | o que a fala cita fica à vista |
| chão | piso de cozinha e tapete da sala | casaDentro |
| câmera | medio: corpo inteiro, os dois pesos lado a lado embaixo | plano diferente da fala anterior |
| transição | mistura: mesma pose, o peso aparece no ombro | mesma pose, o peso aparece no ombro |
| duração | 8,4 s (20 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* manhã do lado de fora da janela | som com causa na cena |
| modal | B · `Q.bloco` (muda), cores neutras, título "PESO EM VOCÊ": "GUARDADA: 3,45" em "três", osso · "NA MÃO: 7,2" em "sete", osso | entra na palavra |
| fato | moc-exemplo-dentro | na mão: total 7,2; guardada: total 3,45 |

```tomada
{"fala": "Só que você sente mais peso. Guardada, você sentia três vírgula quarenta e cinco. Na mão, sente sete vírgula dois.",
 "lugar": "cenario.casaDentro:janela da sala (3; 1,5)",
 "hora": [10.6, 10.64],
 "acoes": [{"acao": "animacao.s_emotewipebrow", "alvo": "camera", "palavra": "peso"}],
 "maos_inicio": {"R": "objeto.bag_duffel", "L": null},
 "quem": ["S", "objeto.bag_duffel", "objeto.bag_alice"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "três", "numeros": ["3.45"], "nivel": "B", "texto": "GUARDADA: 3,45"}, {"palavra": "sete", "numeros": ["7.2"], "nivel": "C", "texto": "NA MÃO: 7,2"}],
 "notas": {"titulo": "A BOLSA SOZINHA", "palavra": "peso", "itens": [{"icone": "Item_Duffelbag", "rotulo": "NA MÃO", "valor": "PESA 6,6", "fato": "moc-exemplo-dentro"}, {"icone": "Item_AliceBag", "rotulo": "O RESTO", "valor": "É A MOCHILA", "fato": "moc-exemplo-dentro"}]},
 "objetos": [{"id": "objeto.bag_duffel", "onde": "mão direita, puxando o ombro para baixo"}, {"id": "objeto.bag_alice", "onde": "nas costas"}],
 "fontes": [{"id": "luminaria", "acesa": false, "apagada": "dia, sol pela janela"}],
 "sons": [{"id": "ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "manhã do lado de fora da janela"}],
 "entra_de": "mistura",
 "transicao": {"tipo": "mistura", "motivo": "mesma pose, o peso aparece no ombro"},
 "fato": {"ids": ["moc-exemplo-dentro"]},
 "derivados": [],
 "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "peso", "onde": "animacao", "ve": "o ombro desce com a bolsa na mão"}, {"palavra": "sete", "onde": "modal", "ve": "NA MÃO: 7,2"}]},
 "termos": []}
```

### T11 · solução · mais lento
| campo | decisão | motivo |
|---|---|---|
| fala | E bolsa na mão deixa você mais lento, mais ainda quando cheia. | solução |
| lugar | `cenario.casaDentro`, porta (1; 6) | lugar aprovado da casa |
| luz | 10 h 40 → 10 h 42; interior; verão; sol pela janela sobre a mesa; abajur apagado | casa de dia (pauta) |
| roupa | camiseta cinza, calça jeans e tênis; sem casaco e sem chapéu; a única mochila em cena é a Mochila Militar, quando ele a veste | por cenário (P20): igual no vídeo inteiro |
| mão | Bolsa de Viagem na direita | o item da ação na mão |
| animação | `animacao.s_walkslow` (anda arrastando o passo até a porta) | 0–5 s: atravessa da janela até a porta em passo curto e visivelmente arrastado, a bolsa batendo na perna |
| animais | nenhum: interior, sem bicho | o assunto são as bolsas |
| objetos | `objeto.bag_duffel` (mão direita); `objeto.bag_alice` (nas costas); `objeto.radioblack_ground` (rack da sala, ao fundo*); `zumbi.05` (fora, passa na janela*) | o que a fala cita fica à vista |
| chão | piso de cozinha e tapete da sala | casaDentro |
| câmera | segue: acompanha a travessia, de lado | plano diferente da fala anterior |
| transição | deslocamento: sai da mesa andando | sai da mesa andando |
| duração | 5,2 s (12 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `jogo:FootstepsWood`* passo no piso de madeira | som com causa na cena |
| modal | B · `Q.bloco` (cel): "BOLSA NA MÃO → MAIS LENTO" em "lento" · "CHEIA: MAIS AINDA" em "cheia", vermelho | entra na palavra |
| fato | moc-lentidao | cada bolsa vestida ou na mão tira velocidade, mais quando cheia |

```tomada
{"fala": "E bolsa na mão deixa você mais lento, mais ainda quando cheia.",
 "lugar": "cenario.casaDentro:porta (1; 6)",
 "hora": [10.66, 10.7],
 "acoes": [{"acao": "animacao.s_walkslow", "alvo": "porta@0.8,6", "de": 0}],
 "maos_inicio": {"R": "objeto.bag_duffel", "L": null},
 "quem": ["S", "objeto.bag_duffel", "objeto.bag_alice"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "lento", "numeros": [], "nivel": "B", "texto": "BOLSA NA MÃO → MAIS LENTO"}, {"palavra": "cheia", "numeros": [], "nivel": "C", "texto": "CHEIA: MAIS AINDA"}],
 "notas": {"titulo": "VELOCIDADE", "palavra": "lento", "itens": [{"icone": "", "rotulo": "CHEIA TIRA", "valor": "1,5 VEZES A VAZIA", "fato": "moc-lentidao"}, {"icone": "Item_Duffelbag", "rotulo": "CADA BOLSA", "valor": "TIRA A SUA", "fato": "moc-lentidao"}]},
 "objetos": [{"id": "objeto.bag_duffel", "onde": "mão direita"}, {"id": "objeto.bag_alice", "onde": "nas costas"}, {"id": "objeto.radioblack_ground", "onde": "rack da sala, ao fundo*"}, {"id": "zumbi.05", "onde": "fora, passa na janela*"}],
 "fontes": [{"id": "luminaria", "acesa": false, "apagada": "dia, sol pela janela"}],
 "sons": [{"id": "jogo:FootstepsWood", "causa": "passo no piso de madeira"}],
 "entra_de": "deslocamento",
 "transicao": {"tipo": "deslocamento", "motivo": "sai da mesa andando"},
 "fato": {"ids": ["moc-lentidao"]},
 "derivados": [],
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "bolsa na mão", "onde": "cena", "ve": "a bolsa balançando na mão", "id": "objeto.bag_duffel"}, {"palavra": "lento", "onde": "modal", "ve": "MAIS LENTO"}]},
 "termos": []}
```

### T12 · fecho · resumo
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: deixe a bolsa cheia fora da mochila, na mão. | fecho |
| lugar | `cenario.casaDentro`, porta (1; 6) | lugar aprovado da casa |
| luz | 10 h 43 → 10 h 46; interior; verão; sol pela janela sobre a mesa; abajur apagado | casa de dia (pauta) |
| roupa | camiseta cinza, calça jeans e tênis; sem casaco e sem chapéu; a única mochila em cena é a Mochila Militar, quando ele a veste | por cenário (P20): igual no vídeo inteiro |
| mão | Bolsa de Viagem na direita | o item da ação na mão |
| animação | `animacao.s_thumbsup` (mão esquerda) | 0–1,5 s: parado junto da porta; 1,5–3 s: ergue um pouco a bolsa; 3–4,4 s: polegar com a mão esquerda |
| animais | nenhum: interior, sem bicho | o assunto são as bolsas |
| objetos | `objeto.bag_duffel` (mão direita, erguida na altura da cintura); `objeto.bag_alice` (nas costas) | o que a fala cita fica à vista |
| chão | piso de cozinha e tapete da sala | casaDentro |
| câmera | perto: de três quartos, mochila e bolsa no mesmo quadro | plano diferente da fala anterior |
| transição | mistura: parou na porta, mesma bolsa na mão | parou na porta, mesma bolsa na mão |
| duração | 4,4 s (10 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* manhã do lado de fora da porta | som com causa na cena |
| modal | B · `Q.bloco` (lista): "BOLSA CHEIA ✓" em "bolsa cheia" · "FORA DA MOCHILA ✓" em "fora" · "NA MÃO ✓" em "na mão", verde | entra na palavra |
| fato | nenhum: recapitulação, sem dado novo | recapitulação, sem dado novo |

```tomada
{"fala": "Resumindo: deixe a bolsa cheia fora da mochila, na mão.",
 "lugar": "cenario.casaDentro:porta (1; 6)",
 "hora": [10.72, 10.76],
 "acoes": [{"acao": "animacao.s_thumbsup", "alvo": "camera", "palavra": "na mão"}],
 "maos_inicio": {"R": "objeto.bag_duffel", "L": null},
 "quem": ["S", "objeto.bag_duffel", "objeto.bag_alice"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "bolsa cheia", "numeros": [], "nivel": "B", "texto": "BOLSA CHEIA ✓"}, {"palavra": "fora", "numeros": [], "nivel": "C", "texto": "FORA DA MOCHILA ✓"}, {"palavra": "na mão", "numeros": [], "nivel": "C", "texto": "NA MÃO ✓"}],
 "notas": {"titulo": "CAPACIDADE", "palavra": "bolsa", "itens": [{"icone": "Item_AliceBag", "rotulo": "MOCHILA MILITAR", "valor": "CABE 28", "fato": "moc-tabela"}, {"icone": "Item_Duffelbag", "rotulo": "BOLSA DE VIAGEM", "valor": "CABE 18", "fato": "moc-tabela"}]},
 "objetos": [{"id": "objeto.bag_duffel", "onde": "mão direita, erguida na altura da cintura"}, {"id": "objeto.bag_alice", "onde": "nas costas"}],
 "fontes": [{"id": "luminaria", "acesa": false, "apagada": "dia, sol pela janela"}],
 "sons": [{"id": "ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "manhã do lado de fora da porta"}],
 "entra_de": "mistura",
 "transicao": {"tipo": "mistura", "motivo": "parou na porta, mesma bolsa na mão"},
 "fato": {"ids": []},
 "derivados": [],
 "exemplo": {"tipo": "recap", "partes": [{"palavra": "bolsa cheia", "onde": "cena", "ve": "a bolsa cheia erguida", "id": "objeto.bag_duffel"}, {"palavra": "fora", "onde": "cena", "ve": "a mochila separada, nas costas", "id": "objeto.bag_alice"}, {"palavra": "na mão", "onde": "animacao", "ve": "polegar com a outra mão"}]},
 "termos": []}
```

### T13 · fecho · e a sua?
| campo | decisão | motivo |
|---|---|---|
| fala | E a sua bolsa cheia, onde está agora? | fecho |
| lugar | `cenario.casaDentro`, mesa da cozinha (7,5; 4) | o mesmo ponto do quadro 0 |
| luz | 10 h 47 → 10 h 49; interior; verão; sol pela janela sobre a mesa; abajur apagado | casa de dia (pauta) |
| roupa | camiseta cinza, calça jeans e tênis; sem casaco e sem chapéu; a única mochila em cena é a Mochila Militar, quando ele a veste | por cenário (P20): igual no vídeo inteiro |
| mão | Bolsa de Viagem na direita, na boca da mochila, como no quadro 0 | loop: o fim é a imagem do começo |
| animação | leva a bolsa à boca da mochila (`animacao.s_lootmid`), sem pôr dentro | a última imagem emenda no quadro 0, sem aceno (G6) |
| animais | nenhum: interior, sem bicho | o assunto são as bolsas |
| objetos | `objeto.bag_duffel` (mão direita, na boca da mochila); `objeto.bag_alice` (tampo da mesa da cozinha, aberta); `objeto.canclosedcorn` (latas fechadas) | os mesmos do quadro 0 |
| chão | piso de cozinha e tapete da sala | casaDentro |
| câmera | perto: o mesmo enquadramento do quadro 0 | o vídeo recomeça sem emenda |
| transição | corte: volta à mesa do gancho, com a mochila já tirada das costas | volta ao gancho |
| duração | 4,5 s (8 palavras ÷ 2,5, com a pausa e o respiro do loop) | estimada; a voz real manda |
| som | `som.itens_e_comida_pz_openbag_wav`* a alça da bolsa | som com causa na cena |
| modal | sem modal: a pergunta fica com a voz | entra na palavra |
| fato | nenhum: pergunta que volta à bolsa do gancho | pergunta que volta à bolsa do gancho |

```tomada
{"fala": "E a sua bolsa cheia, onde está agora?", "lugar": "cenario.casaDentro:mesa da cozinha (7,5; 4)", "hora": [10.78, 10.82], "acoes": [{"acao": "animacao.s_lootmid", "alvo": "objeto.bag_alice@7.5,4", "de": 0}], "maos_inicio": {"R": "objeto.bag_duffel", "L": null}, "quem": ["S", "objeto.bag_duffel", "objeto.bag_alice"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [], "notas": {"titulo": "NA MOCHILA", "palavra": "bolsa", "itens": [{"icone": "Item_Duffelbag", "rotulo": "VAZIA DENTRO", "valor": "SOBRAM 27", "fato": "moc-dentro"}, {"icone": "Item_AliceBag", "rotulo": "CHEIA FORA", "valor": "MOCHILA INTEIRA", "fato": "moc-exemplo-dentro"}]}, "objetos": [{"id": "objeto.bag_duffel", "onde": "mão direita, na boca da mochila"}, {"id": "objeto.bag_alice", "onde": "tampo da mesa da cozinha, aberta"}, {"id": "objeto.canclosedcorn", "onde": "tampo da mesa da cozinha, latas fechadas na boca da bolsa"}], "fontes": [{"id": "luminaria", "acesa": false, "apagada": "dia, sol pela janela"}], "sons": [{"id": "itens_e_comida_pz_openbag_wav", "causa": "a alça da bolsa"}], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "volta à mesa do gancho, no enquadramento do quadro 0"}, "fato": {"ids": []}, "derivados": [], "exemplo": {"tipo": "mostra", "partes": [{"palavra": "bolsa cheia", "onde": "cena", "ve": "a bolsa cheia na boca da mochila", "id": "objeto.bag_duffel"}]}, "termos": [], "sem_modal": "a pergunta fica com a voz"}
```

## Voz (ElevenLabs)
965 caracteres, contando as marcas. Não gerar sem o SIM do Bruno ou do Jose.

[curioso] Essa bolsa extra engoliu sua mochila. E foi você que guardou.

[calmo] Você já usa uma Mochila Militar nas costas e achou uma Bolsa de Viagem. Cada mochila tem um limite de peso. O da Militar é vinte e oito. A Bolsa de Viagem está cheia, dezoito em itens. Sozinha, pesa um. Ela também alivia o peso dos itens, na mão ou vestida. Então, quanto ela ocupa dentro da mochila?

[sério] Guardada, o alívio dela não vale: ela ocupa dezenove dos vinte e oito. Ela não aumenta nem um de espaço.

[confiante] Segue o Manual: no próximo, o ícone que corta a força do golpe. Tire a Bolsa de Viagem de dentro da mochila e segure na mão. Os vinte e oito da mochila ficam livres.

[sério] Só que você sente mais peso. Guardada, você sentia três vírgula quarenta e cinco. Na mão, sente sete vírgula dois. E bolsa na mão deixa você mais lento, mais ainda quando cheia.

[animado] Resumindo: deixe a bolsa cheia fora da mochila, na mão. E a sua bolsa cheia, onde está agora?

## Ideias para outros vídeos
- O que a fome, a sede e o ferimento tiram da sua carga (`carga-moodle`).
- Onde achar mochila: camping e armário escolar (`moc-onde`).

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- Catálogo sem chave nesta sessão: conferir `objeto.bag_alice`, `objeto.bag_duffel`, `objeto.canclosedcorn`, `objeto.waterbottlefull`, `objeto.toybear`, os clipes e os sons (`*`) antes de montar.
- A mochila vestida é exceção do "sem mochila" (`EP.visual` com a Mochila Militar só neste episódio).
- O convite depende do EP73 entregar o ícone que corta a força do golpe (fato de base: `combate-panico-dano`); o roteiro do EP73 ainda está no formato antigo.
