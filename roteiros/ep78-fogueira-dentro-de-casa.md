---
ep: 78
tema: A fogueira acesa dentro de casa vira incêndio
responsavel: bruno
status: aprovado
nicho: Interior da casa
build: B42.22
fatos: [fogo-dentro-de-casa, fogo-barulho-raio, fogo-apagar-gasto, fogo-queima-ritmo, fogo-espalha, cozinha-fogo-sem-luz, sono-pesadelo]
gancho_tipo: erro
serie: Noite na base
proximo: o pesadelo que acorda você fazendo barulho
luz: noite de outono (21 h 00 → 21 h 54), interior e quintal; fogueira como luz principal, lampião aceso
estacao: outono
acao: acender e apagar a fogueira (`animacao.s_lightfire`, `animacao.s_idlepour_bucket`)
destaque: nível A na T5 (1 chance em 5) e na T6 (carpete: incêndio), vermelho; "dentro de casa: 18" em vermelho na T3; o resto B
variacoes: modelo.campfirematerials, objeto.extinguisher, objeto.sandbag_ground, objeto.bucket_ground_fluid
tomadas: aprovadas 31/12 (revisor)
---

# EP78 — A fogueira na sala · ROTEIRO v1

**Gancho:** "Essa fogueira na sala pode virar incêndio."
**Virada (capa):** dentro de casa, a fogueira tenta se espalhar: uma chance em cinco a cada dez minutos.
**Regra prática:** faça a fogueira lá fora e apague antes de dormir.
**Convite:** "Segue o Manual: no próximo, o pesadelo que acorda você fazendo barulho."
**Duração:** 183 palavras, 14 falas, cerca de 73 s de voz.

## Ganchos testados
Nota de 0 a 5 em cada coluna, máximo 25.

| # | gancho | tipo | 3 s | só deste | 1º quadro | pergunta | verdade | soma |
|---|---|---|---|---|---|---|---|---|
| 1 | **Essa fogueira na sala pode virar incêndio.** | erro | 5 | 5 | 5 | 4 | 5 | **24** |
| 2 | Sua fogueira dentro de casa queima a base. | perda | 5 | 5 | 5 | 3 | 3 | 21 |
| 3 | Fogueira na sala não queima só lenha. | misterio | 4 | 5 | 4 | 4 | 5 | 22 |
| 4 | O piso decide se sua fogueira vira incêndio. | contradicao | 4 | 5 | 3 | 5 | 5 | 22 |
| 5 | Dentro de casa, a fogueira grita mais alto. | comparacao | 3 | 4 | 3 | 4 | 4 | 18 |
| 6 | Não acenda fogueira em cima do carpete. | erro | 5 | 5 | 4 | 2 | 4 | 20 |
| 7 | Uma fogueira pode acabar com sua base. | perda | 5 | 3 | 4 | 3 | 4 | 19 |
| 8 | Lá fora ou na sala: muda tudo. | comparacao | 3 | 3 | 3 | 4 | 3 | 16 |

- **Venceu o 1:** repete a promessa do EP77 ("a fogueira dentro de casa que vira incêndio"), dá para ver no quadro 0 e "pode" é verdade (é sorteio). O 2 perde em verdade: não é certo que queima.

## Curva de retenção
| s | T | o que prende |
|---|---|---|
| 0–3 | T0 | a brasa salta na tábua: vai pegar? |
| 3–9 | T1 | novidade: como ela foi parar na sala |
| 9–14 | T2 | novidade: a fogueira faz barulho |
| 14–20 | T3 | número: 10 lá fora, 18 dentro |
| 20–24 | T4 | re-gancho "só que o pior é o seu chão" |
| 24–32 | T5 | VIRADA: 1 chance em 5 |
| 32–37 | T6 | VIRADA: carpete pega, o quarto queima |
| 37–42 | T7 | CONVITE, correndo para o balde |
| 42–50 | T8 | novidade de ação: Apagar Fogo 2×2 |
| 50–54 | T9 | quanto de água; contaminada serve |
| 54–58 | T10 | saco e extintor, ícones grandes |
| 58–64 | T11 | apagar antes de dormir: 90% guardado |
| 64–69 | T12 | quadro para salvar |
| 69–72 | T13 | pergunta; volta à pose do quadro 0 |

Virada (o incêndio, T6) de 45% a 51% do texto, preparada pela chance na T5; convite em 51%; a solução vem depois dele.

## Por que este ângulo
- Paga o convite do EP77 e continua a série "Noite na base".
- **Já dito e fora daqui (EP32):** fogão esquecido, o que é o extintor, que saco e água apagam, fogueira de 3 Pedras e o máximo de 8 horas. Aqui entram o sorteio dentro de casa, o barulho por raio, quanto cada um apaga e os 90% guardados.
- **Lareira fica de fora:** nada validado diz que ela não espalha fogo.

## Textos por rede
```json
{
 "redes": {
  "proximo": "o pesadelo que acorda você fazendo barulho",
  "fixado": "Você deixa a fogueira dentro ou fora de casa?",
  "playlist": "Noite na base",
  "relacionado": "",
  "instagram": {
   "abre": "Project Zomboid: a fogueira acesa dentro de casa pode virar incêndio.",
   "envio": "Manda pra quem cozinha de fogueira no meio da sala.",
   "hashtags": ["projectzomboidbase", "projectzomboidbuild42"]
  },
  "tiktok": {
   "busca": "Project Zomboid: fogueira dentro de casa pega fogo?",
   "hashtags": ["projectzomboidbase", "projectzomboidbuild42"]
  }
 }
}
```
```json
{
 "titulo": "Fogueira dentro de casa no Project Zomboid: dá incêndio? (B42)",
 "sem_sufixo": true,
 "pergunta": "Sua base tem carpete ou piso de madeira?",
 "youtube": {
  "resumo": "Fogueira dentro de casa no Project Zomboid: a chance de começar um incêndio, o barulho que chama zumbi, como apagar o fogo e o que fazer antes de dormir.",
  "tags": ["project zomboid fogueira", "fogueira dentro de casa", "project zomboid incêndio", "como apagar fogo", "apagar fogueira", "extintor project zomboid", "base project zomboid", "project zomboid b42"],
  "hashtags": ["projectzomboidbase", "projectzomboidbuild42"]
 }
}
```

## Cenário
- Fundo: parede norte com as duas janelas barricadas, cômoda com o lampião, estante cheia; do lado direito a cozinha (pia, fogão, geladeira).
- Meio: a fogueira no piso de tábua da sala, com panela e pilha de lenha; no quarto, a fogueira na beira do carpete.
- Frente: encosto da poltrona e a pilha de lenha na beira do quadro, sem tapar o fogo.
- Chão: sala em tábua (`floors_interior_tilesandwood_01_42`) sem tapete, cozinha em cerâmica, quarto em carpete (`floors_interior_carpet_01_8`), quintal em terra e folhas.
- Paredes: porta para o quintal, interruptor ao lado dela (T1), porta do quarto com o extintor ao lado, quadro, armários da cozinha, cama e guarda-roupa no quarto.
- Itens de ação: balde na pia da cozinha (T7 a T9), saco de areia junto da porta do quarto (T10), relógio do jogo na tela (`tela.ui_relogio`, T5).
- Fora: quintal escuro, cerca e árvore vistas pela porta; zumbis atrás das janelas.
- Vivo: chama e brasas com sombra que treme, fumaça, vapor da panela, zumbis nas frestas.
- Surpresa: o baralho na mesa da cozinha e o urso de pelúcia (`objeto.toybear`) na cama; a fala não cita.
- Não entra: tapete 5×5 da sala (não é piso do fato e taparia a tábua), lareira, TV ligada, zumbi dentro de casa, arma no chão.

## Decupagem
`*` = id ainda não aprovado na Central.

### T0 · gancho · a fogueira na sala
| campo | decisão | motivo |
|---|---|---|
| fala | Essa fogueira na sala pode virar incêndio. | gancho · a fogueira na sala |
| lugar | `cenario.casaDentro`*, sala | uma casa só: sala de tábua, quarto de carpete, quintal |
| luz | 21 h 00; noite de outono, interior; fogueira acesa (luz laranja que treme e joga a sombra dele na parede norte) e lampião na cômoda | fonte do jogo a ≤ 3 m (L9); sombra do fogo na parede |
| roupa | por cenário (P20): noite de outono, casaco, camiseta, jeans e bota do `guardaRoupa`, sem chapéu e sem mochila; igual do quadro 0 ao último | personagem fixo das dicas |
| mão | mãos vazias estendidas para o fogo | o item da ação |
| animação | `animacao.s_sitground_warmhands` → `animacao.s_emotespooked` | ação do jogo para o que a fala diz |
| linha do tempo | 0–1 s: ele esquenta as mãos; 1–1,5 s: uma brasa salta na tábua do lado; 1,5–3 s: ele se levanta assustado e a câmera fecha na brasa, que deixa uma marca pequena (ameaça, sem incêndio na sala) | age antes, durante e depois |
| animais | nenhum: o perigo é o fogo | nenhum bicho |
| objetos | `modelo.campfirematerials` aceso, brasa na tábua, `objeto.cookingpot`, `objeto.firewood` | luz e referência do lugar |
| chão | tábua corrida da sala (`floors_interior_tilesandwood_01_42`), sem tapete | o piso é o assunto |
| câmera | perto: quadro 0 baixo e perto: fogo grande na frente, cara dele atrás; fecha ≥ 10% na brasa | muda de uma fala para a outra |
| transição | corte: o vídeo começa aqui, sem abertura | continuidade |
| duração | 3,1 s | estimada; a voz real manda |
| som | `som.ambiente_e_clima_campfire_wav`* em: a fogueira estalando | som do jogo com causa à vista |
| modal | sem modal: T0 sem cartão; a imagem diz | o que a fala não dá para ver |
| fato | fogo-dentro-de-casa | só info-validada/ |

```tomada
{"fala": "Essa fogueira na sala pode virar incêndio.", "lugar": "cenario.casaDentro:sala", "hora": [21.0, 21.03], "acoes": [{"acao": "animacao.s_sitground_warmhands", "alvo": "fogueira@2.5,3.5", "de": 0}, {"acao": "animacao.s_emotespooked", "alvo": "fogueira@2.5,3.5", "palavra": "incêndio"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [], "sem_modal": "T0 sem cartão", "objetos": [{"id": "modelo.campfirematerials", "onde": "sala, piso de madeira 2.5,3.5", "estado": "aceso"}, {"id": "objeto.cookingpot", "onde": "ao lado da fogueira, 2.9,3.4"}, {"id": "objeto.firewood", "onde": "pilha junto da fogueira, 1.8,3.9"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "em cima da cômoda, parede norte", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "fogueira", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.ambiente_e_clima_campfire_wav", "causa": "a fogueira estalando"}], "derivados": [], "entra_de": "abertura", "transicao": {"tipo": "corte", "motivo": "o vídeo começa aqui, sem abertura"}, "fato": {"ids": ["fogo-dentro-de-casa"]}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "fogueira", "onde": "cena", "ve": "a fogueira acesa no meio da sala", "id": "modelo.campfirematerials"}, {"palavra": "incêndio", "onde": "cena", "ve": "a brasa na tábua ao lado", "id": "lugar"}]}, "termos": [], "gancho_visual": {"muda": "uma brasa salta da fogueira na tábua ao lado e ele se levanta assustado", "palavra": "incêndio"}}
```

### T1 · fácil · a luz acabou
| campo | decisão | motivo |
|---|---|---|
| fala | Quando a energia acaba, dá vontade de montar a fogueira na sala e cozinhar ali. | fácil · a luz acabou |
| lugar | `cenario.casaDentro`*, sala | uma casa só: sala de tábua, quarto de carpete, quintal |
| luz | 21 h 03; mesma noite; interruptor não acende, só fogueira e lampião | fonte do jogo a ≤ 3 m (L9); sombra do fogo na parede |
| roupa | por cenário (P20): noite de outono, casaco, camiseta, jeans e bota do `guardaRoupa`, sem chapéu e sem mochila; igual do quadro 0 ao último | personagem fixo das dicas |
| mão | `objeto.cookingpot` na direita, que ele leva ao fogo | o item da ação |
| animação | `animacao.s_walk` → `animacao.s_forage` | ação do jogo para o que a fala diz |
| linha do tempo | 0–1,2 s: ele tenta o interruptor na parede e nada acende; 1,2–3,5 s: pega a panela na cozinha e anda até o fogo; 3,5–5,5 s: agacha e põe a panela nas pedras, vapor sobe | age antes, durante e depois |
| animais | nenhum | nenhum bicho |
| objetos | `objeto.cookingpot` (bancada → fogueira), `objeto.firewood` | luz e referência do lugar |
| chão | tábua da sala e cerâmica da cozinha | o piso é o assunto |
| câmera | medio: acompanha a panela da cozinha até o fogo | muda de uma fala para a outra |
| transição | corte: um instante antes do susto: como a fogueira foi parar ali | continuidade |
| duração | 6,2 s | estimada; a voz real manda |
| som | `som.ambiente_e_clima_campfire_wav`* em: a fogueira | som do jogo com causa à vista |
| modal | B · `Q.bloco` (cel): "SEM ENERGIA" em "energia" · "FOGUEIRA COZINHA" em "cozinhar" | o que a fala não dá para ver |
| fato | cozinha-fogo-sem-luz | só info-validada/ |

```tomada
{"fala": "Quando a energia acaba, dá vontade de montar a fogueira na sala e cozinhar ali.", "lugar": "cenario.casaDentro:sala", "hora": [21.05, 21.08], "acoes": [{"acao": "animacao.s_walk", "alvo": "fogueira@2.5,4.3", "de": 0}, {"acao": "animacao.s_forage", "alvo": "fogueira@2.5,3.5", "palavra": "cozinhar", "larga": {"item": "objeto.cookingpot", "mao": "R", "onde": "fogueira"}}], "maos_inicio": {"R": "objeto.cookingpot", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "energia", "numeros": [], "nivel": "B", "texto": "SEM ENERGIA"}, {"palavra": "cozinhar", "numeros": [], "nivel": "B", "texto": "FOGUEIRA COZINHA"}], "objetos": [{"id": "modelo.campfirematerials", "onde": "sala, piso de madeira 2.5,3.5", "estado": "aceso"}, {"id": "objeto.cookingpot", "onde": "ao lado da fogueira, 2.9,3.4"}, {"id": "objeto.firewood", "onde": "pilha junto da fogueira, 1.8,3.9"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "em cima da cômoda, parede norte", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "fogueira", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.ambiente_e_clima_campfire_wav", "causa": "a fogueira"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "um instante antes do susto: como a fogueira foi parar ali"}, "fato": {"ids": ["cozinha-fogo-sem-luz"]}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "energia", "onde": "cena", "ve": "o interruptor que não acende", "id": "lugar"}, {"palavra": "fogueira", "onde": "cena", "ve": "a fogueira na sala", "id": "modelo.campfirematerials"}, {"palavra": "cozinhar", "onde": "cena", "ve": "a panela indo ao fogo", "id": "objeto.cookingpot"}]}, "termos": []}
```

### T2 · médio · o barulho
| campo | decisão | motivo |
|---|---|---|
| fala | Acesa, ela faz barulho a cada dez minutos, e esse barulho chama zumbi. | médio · o barulho |
| lugar | `cenario.casaDentro`*, sala | uma casa só: sala de tábua, quarto de carpete, quintal |
| luz | 21 h 12; mesma noite; fogueira e lampião; luar na janela barricada | fonte do jogo a ≤ 3 m (L9); sombra do fogo na parede |
| roupa | por cenário (P20): noite de outono, casaco, camiseta, jeans e bota do `guardaRoupa`, sem chapéu e sem mochila; igual do quadro 0 ao último | personagem fixo das dicas |
| mão | mãos vazias | o item da ação |
| animação | `animacao.s_sitground_rubhands` → `animacao.s_emotespooked02` | ação do jogo para o que a fala diz |
| linha do tempo | 0–2 s: ele esfrega as mãos ao lado da panela; 2–3 s: estalo da fogueira e anel de som sai dela; 3–5,5 s: um zumbi bate na janela barricada e ele vira a cabeça | age antes, durante e depois |
| animais | um `zumbi.traje_postal_m` do lado de fora da janela norte, visto pelas frestas | nenhum bicho |
| objetos | `modelo.campfirematerials`, `objeto.cookingpot` | luz e referência do lugar |
| chão | tábua da sala | o piso é o assunto |
| câmera | perto: no zumbi: as frestas da janela grandes, o ombro dele na beira do quadro | muda de uma fala para a outra |
| transição | mistura: continua sentado junto do fogo | continuidade |
| duração | 5,4 s | estimada; a voz real manda |
| som | `som.ambiente_e_clima_campfire_wav`* em: a fogueira; `som.jogo_b42_zombie_vocal_b_aggro_v2_01_ogg`* em: Z1 na janela; `som.jogo_b42_object_barricade_plank_hit_01_ogg`* em: Z1 batendo nas tábuas | som do jogo com causa à vista |
| modal | B · `Q.bloco` (causa): "FOGUEIRA" → "A CADA 10 MIN" em "dez minutos" → "ZUMBI" em "zumbi". Nota em "barulho": "RAIO MÍNIMO" · "2 QUADRADOS" | o que a fala não dá para ver |
| fato | fogo-barulho-raio | só info-validada/ |

```tomada
{"fala": "Acesa, ela faz barulho a cada dez minutos, e esse barulho chama zumbi.", "lugar": "cenario.casaDentro:sala", "hora": [21.2, 21.23], "acoes": [{"acao": "animacao.s_sitground_rubhands", "alvo": "fogueira@2.5,3.5", "de": 0}, {"acao": "animacao.s_emotespooked02", "alvo": "Z1@3.5,-0.5", "palavra": "zumbi"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S", "Z1"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "dez minutos", "numeros": ["10"], "nivel": "B", "texto": "A CADA 10 MIN"}, {"palavra": "zumbi", "numeros": [], "nivel": "B", "texto": "ZUMBI"}], "notas": {"titulo": "RAIO MÍNIMO", "palavra": "barulho", "itens": [{"icone": "Item_Firewood", "rotulo": "QUASE SEM LENHA", "valor": "2 QUADRADOS", "fato": "fogo-barulho-raio"}]}, "objetos": [{"id": "modelo.campfirematerials", "onde": "sala, piso de madeira 2.5,3.5", "estado": "aceso"}, {"id": "objeto.cookingpot", "onde": "ao lado da fogueira, 2.9,3.4"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "em cima da cômoda, parede norte", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "fogueira", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.ambiente_e_clima_campfire_wav", "causa": "a fogueira"}, {"id": "som.jogo_b42_zombie_vocal_b_aggro_v2_01_ogg", "causa": "Z1 na janela"}, {"id": "som.jogo_b42_object_barricade_plank_hit_01_ogg", "causa": "Z1 batendo nas tábuas"}], "derivados": [], "entra_de": "T1.fim", "transicao": {"tipo": "mistura", "motivo": "continua sentado junto do fogo"}, "fato": {"ids": ["fogo-barulho-raio"]}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "Acesa", "onde": "cena", "ve": "a fogueira acesa", "id": "modelo.campfirematerials"}, {"palavra": "dez minutos", "onde": "modal", "ve": "A CADA 10 MIN"}, {"palavra": "zumbi", "onde": "cena", "ve": "o zumbi nas frestas da janela", "id": "Z1"}]}, "termos": []}
```

### T3 · médio · dez ou dezoito
| campo | decisão | motivo |
|---|---|---|
| fala | Lá fora, o barulho chega no máximo a dez quadrados do chão. Dentro de casa, dezoito. | médio · dez ou dezoito |
| lugar | `cenario.casaDentro`*, sala | uma casa só: sala de tábua, quarto de carpete, quintal |
| luz | 21 h 18; mesma noite; fogo mais alto depois da lenha, sombra dele maior na parede | fonte do jogo a ≤ 3 m (L9); sombra do fogo na parede |
| roupa | por cenário (P20): noite de outono, casaco, camiseta, jeans e bota do `guardaRoupa`, sem chapéu e sem mochila; igual do quadro 0 ao último | personagem fixo das dicas |
| mão | pega `objeto.firewood` da pilha e põe no fogo | o item da ação |
| animação | `animacao.s_forage` → `animacao.s_emoteundecided` | ação do jogo para o que a fala diz |
| linha do tempo | 0–2 s: ele põe mais uma lenha e o fogo cresce; 2–4 s: anel no chão vai até 10 (rua); 4–6 s: anel cresce até 18 e mais dois zumbis aparecem nas janelas; ele hesita com a mão no queixo | age antes, durante e depois |
| animais | três zumbis: `zumbi.traje_postal_m`, `zumbi.traje_farmer_m`, `zumbi.traje_nurse_f` nas janelas | nenhum bicho |
| objetos | `objeto.firewood` (mão → fogueira), `modelo.campfirematerials` | luz e referência do lugar |
| chão | tábua da sala; anel de alcance desenhado no chão | o piso é o assunto |
| câmera | sobe: sobe devagar para caber os dois anéis | muda de uma fala para a outra |
| transição | mistura: mesma noite, o fogo cresce com a lenha | continuidade |
| duração | 6,6 s | estimada; a voz real manda |
| som | `som.ambiente_e_clima_campfire_wav`* em: a fogueira; `som.jogo_b42_zombie_vocal_b_aggro_v2_01_ogg`* em: Z2 e Z3 chegando | som do jogo com causa à vista |
| modal | B · `Q.bloco` (lados): "LÁ FORA: 10" em "dez quadrados" · "DENTRO DE CASA: 18" em "dezoito", vermelho. Nota em "fora": "COM 3 H DE LENHA" · "LÁ FORA: 5" | o que a fala não dá para ver |
| fato | fogo-barulho-raio | só info-validada/ |

```tomada
{"fala": "Lá fora, o barulho chega no máximo a dez quadrados do chão. Dentro de casa, dezoito.", "lugar": "cenario.casaDentro:sala", "hora": [21.3, 21.33], "acoes": [{"acao": "animacao.s_forage", "alvo": "fogueira@2.5,3.5", "de": 0, "pega": {"item": "objeto.firewood", "mao": "R"}, "larga": {"item": "objeto.firewood", "mao": "R", "onde": "fogueira"}}, {"acao": "animacao.s_emoteundecided", "alvo": "camera", "palavra": "dezoito"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S", "Z1", "Z2", "Z3"], "bicho_acao": "Z1", "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [{"palavra": "dez quadrados", "numeros": ["10"], "nivel": "B", "texto": "LÁ FORA: 10"}, {"palavra": "dezoito", "numeros": ["18"], "nivel": "B", "texto": "DENTRO DE CASA: 18"}], "notas": {"titulo": "COM 3 H DE LENHA", "palavra": "fora", "itens": [{"icone": "Item_Firewood", "rotulo": "RAIO LÁ FORA", "valor": "5 QUADRADOS", "fato": "fogo-barulho-raio"}]}, "objetos": [{"id": "modelo.campfirematerials", "onde": "sala, piso de madeira 2.5,3.5", "estado": "aceso"}, {"id": "objeto.firewood", "onde": "pilha junto da fogueira, 1.8,3.9"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "em cima da cômoda, parede norte", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "fogueira", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.ambiente_e_clima_campfire_wav", "causa": "a fogueira"}, {"id": "som.jogo_b42_zombie_vocal_b_aggro_v2_01_ogg", "causa": "Z2 e Z3 chegando"}], "derivados": [], "entra_de": "T2.fim", "transicao": {"tipo": "mistura", "motivo": "mesma noite, o fogo cresce com a lenha"}, "fato": {"ids": ["fogo-barulho-raio"]}, "exemplo": {"tipo": "certo-errado", "partes": [{"palavra": "dez quadrados", "onde": "modal", "ve": "anel de 10 quadrados"}, {"palavra": "dezoito", "onde": "modal", "ve": "anel de 18 quadrados, vermelho"}]}, "termos": []}
```

### T4 · médio · o chão
| campo | decisão | motivo |
|---|---|---|
| fala | Só que o pior é o chão da sua casa. | médio · o chão |
| lugar | `cenario.casaDentro`*, sala | uma casa só: sala de tábua, quarto de carpete, quintal |
| luz | 21 h 24; mesma noite; o fogo ilumina o piso de baixo para cima | fonte do jogo a ≤ 3 m (L9); sombra do fogo na parede |
| roupa | por cenário (P20): noite de outono, casaco, camiseta, jeans e bota do `guardaRoupa`, sem chapéu e sem mochila; igual do quadro 0 ao último | personagem fixo das dicas |
| mão | mãos vazias | o item da ação |
| animação | `animacao.s_emotewipebrow` → `animacao.s_idle` | ação do jogo para o que a fala diz |
| linha do tempo | 0–1 s: ele limpa o suor; 1–3 s: a câmera desce até a marca da brasa na tábua e outra brasa cai ao lado | age antes, durante e depois |
| animais | nenhum | nenhum bicho |
| objetos | `modelo.campfirematerials` | luz e referência do lugar |
| chão | tábua da sala, brasa caída | o piso é o assunto |
| câmera | perto: desce até o piso: a brasa em primeiro plano | muda de uma fala para a outra |
| transição | mistura: o olhar cai para o chão | continuidade |
| duração | 4,2 s | estimada; a voz real manda |
| som | `som.ambiente_e_clima_campfire_wav`* em: a fogueira estalando | som do jogo com causa à vista |
| modal | sem modal: re-gancho curto, a imagem diz | o que a fala não dá para ver |
| fato | fogo-dentro-de-casa | só info-validada/ |

```tomada
{"fala": "Só que o pior é o chão da sua casa.", "lugar": "cenario.casaDentro:sala", "hora": [21.4, 21.43], "acoes": [{"acao": "animacao.s_emotewipebrow", "alvo": "camera", "de": 0}, {"acao": "animacao.s_idle", "alvo": "-", "palavra": "chão"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [], "sem_modal": "re-gancho curto, sem dado", "objetos": [{"id": "modelo.campfirematerials", "onde": "sala, piso de madeira 2.5,3.5", "estado": "aceso"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "em cima da cômoda, parede norte", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "fogueira", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.ambiente_e_clima_campfire_wav", "causa": "a fogueira estalando"}], "derivados": [], "entra_de": "T3.fim", "transicao": {"tipo": "mistura", "motivo": "o olhar cai para o chão"}, "fato": {"ids": ["fogo-dentro-de-casa"]}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "chão", "onde": "cena", "ve": "a brasa na tábua ao lado da fogueira", "id": "lugar"}]}, "termos": []}
```

### T5 · extra · VIRADA: um em cinco
| campo | decisão | motivo |
|---|---|---|
| fala | Dentro de casa, a cada dez minutos, o fogo pode tentar pular pro quadrado vizinho. Uma chance em cinco. | extra · VIRADA: um em cinco |
| lugar | `cenario.casaDentro`*, sala | uma casa só: sala de tábua, quarto de carpete, quintal |
| luz | 21 h 30; mesma noite; relógio do jogo avançando, fogo e lampião | fonte do jogo a ≤ 3 m (L9); sombra do fogo na parede |
| roupa | por cenário (P20): noite de outono, casaco, camiseta, jeans e bota do `guardaRoupa`, sem chapéu e sem mochila; igual do quadro 0 ao último | personagem fixo das dicas |
| mão | mãos vazias | o item da ação |
| animação | `animacao.s_walkbwdnoaim1hand` → `animacao.s_emotespooked` | ação do jogo para o que a fala diz |
| linha do tempo | 0–2,5 s: ele recua do fogo olhando o relógio (`tela.ui_relogio`) andar 10 min; 2,5–4,5 s: o quadrado vizinho acende em contorno; 4,5–7 s: cinco quadrados em fila, um vermelho; ele leva susto | age antes, durante e depois |
| animais | nenhum | nenhum bicho |
| objetos | `modelo.campfirematerials`, grade do jogo marcada no piso | luz e referência do lugar |
| chão | tábua da sala com os quadrados vizinhos contornados | o piso é o assunto |
| câmera | alto: de cima em três quartos, os quadrados à vista | muda de uma fala para a outra |
| transição | mistura: ele se afasta do fogo | continuidade |
| duração | 7,7 s | estimada; a voz real manda |
| som | `som.ambiente_e_clima_campfire_wav`* em: a fogueira; `som.ambiente_e_clima_pz_fire_wav`* em: a chama lambendo o quadrado vizinho | som do jogo com causa à vista |
| modal | C · `Q.bloco` (conta): "A CADA 10 MIN" em "dez minutos"; A · "1 CHANCE EM 5" em "cinco", vermelho. Sem nota | o que a fala não dá para ver |
| fato | fogo-dentro-de-casa | só info-validada/ |

```tomada
{"fala": "Dentro de casa, a cada dez minutos, o fogo pode tentar pular pro quadrado vizinho. Uma chance em cinco.", "lugar": "cenario.casaDentro:sala", "hora": [21.5, 21.53], "acoes": [{"acao": "animacao.s_walkbwdnoaim1hand", "alvo": "recuo@3.6,4.6", "de": 0}, {"acao": "animacao.s_emotespooked", "alvo": "fogueira@2.5,3.5", "palavra": "cinco"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "dez minutos", "numeros": ["10"], "nivel": "C", "texto": "A CADA 10 MIN"}, {"palavra": "cinco", "numeros": ["1", "5"], "nivel": "A", "texto": "1 CHANCE EM 5"}], "objetos": [{"id": "modelo.campfirematerials", "onde": "sala, piso de madeira 2.5,3.5", "estado": "aceso"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "em cima da cômoda, parede norte", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "fogueira", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.ambiente_e_clima_campfire_wav", "causa": "a fogueira"}, {"id": "som.ambiente_e_clima_pz_fire_wav", "causa": "a chama lambendo o quadrado vizinho"}], "derivados": [], "entra_de": "T4.fim", "transicao": {"tipo": "mistura", "motivo": "ele se afasta do fogo"}, "fato": {"ids": ["fogo-dentro-de-casa"]}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "dez minutos", "onde": "modal", "ve": "relógio anda 10 min"}, {"palavra": "cinco", "onde": "modal", "ve": "cinco quadrados, um vermelho"}]}, "termos": []}
```

### T6 · extra · VIRADA: o incêndio
| campo | decisão | motivo |
|---|---|---|
| fala | Se o piso for carpete ou certas madeiras, aí começa um incêndio. | extra · VIRADA: o incêndio |
| lugar | `cenario.casaDentro`*, quarto | uma casa só: sala de tábua, quarto de carpete, quintal |
| luz | 21 h 36; mesma noite; ele acende ali a segunda fogueira, depois luz laranja forte e fumaça | fonte do jogo a ≤ 3 m (L9); sombra do fogo na parede |
| roupa | por cenário (P20): noite de outono, casaco, camiseta, jeans e bota do `guardaRoupa`, sem chapéu e sem mochila; igual do quadro 0 ao último | personagem fixo das dicas |
| mão | `objeto.firewood` na direita, que ele põe na fogueira nova | o item da ação |
| animação | `animacao.s_lightfire` → `animacao.s_emotespooked` | ação do jogo para o que a fala diz |
| linha do tempo | 0–1,5 s: exemplo: ele monta a fogueira na beira do carpete do quarto; 1,5–2,5 s: acende; 2,5–5 s: o carpete pega fogo em três quadrados e ele recua | age antes, durante e depois |
| animais | nenhum | nenhum bicho |
| objetos | `modelo.campfirematerials` montado por ele na beira do carpete, `objeto.firewood`, `efeito.fire` em três quadrados, `objeto.pillow` | luz e referência do lugar |
| chão | carpete do jogo (`floors_interior_carpet_01_8`) no quarto | o piso é o assunto |
| câmera | medio: ele montando a fogueira e o carpete no primeiro plano | muda de uma fala para a outra |
| transição | corte: exemplo: ele leva a fogueira para o quarto de carpete | continuidade |
| duração | 5,0 s | estimada; a voz real manda |
| som | `som.personagem_player_use_lighter_01_ogg`* em: o isqueiro; `som.ambiente_e_clima_pz_fire_wav`* em: o carpete queimando | som do jogo com causa à vista |
| modal | A · `Q.bloco` (cel): "CARPETE" em "carpete", vermelho; C · "CERTAS MADEIRAS" em "madeiras" · "INCÊNDIO" em "incêndio". Nota em "piso": "NO APOCALIPSE" · "DEPOIS DE COMEÇAR: SE ESPALHA" | o que a fala não dá para ver |
| fato | fogo-dentro-de-casa, fogo-espalha | só info-validada/ |

```tomada
{"fala": "Se o piso for carpete ou certas madeiras, aí começa um incêndio.", "lugar": "cenario.casaDentro:quarto", "hora": [21.6, 21.63], "acoes": [{"acao": "animacao.s_lightfire", "alvo": "fogo@2.5,9.5", "de": 0, "larga": {"item": "objeto.firewood", "mao": "R", "onde": "fogueira do quarto"}}, {"acao": "animacao.s_emotespooked", "alvo": "fogo@2.5,9.5", "palavra": "incêndio"}], "maos_inicio": {"R": "objeto.firewood", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "carpete", "numeros": [], "nivel": "A", "texto": "CARPETE"}, {"palavra": "madeiras", "numeros": [], "nivel": "C", "texto": "CERTAS MADEIRAS"}, {"palavra": "incêndio", "numeros": [], "nivel": "C", "texto": "INCÊNDIO"}], "notas": {"titulo": "NO APOCALIPSE", "palavra": "piso", "itens": [{"icone": "Item_Matches", "rotulo": "DEPOIS DE COMEÇAR", "valor": "SE ESPALHA", "fato": "fogo-espalha"}]}, "objetos": [{"id": "modelo.campfirematerials", "onde": "quarto, beira do carpete 2.5,9.5", "estado": "montado e aceso por ele"}, {"id": "objeto.firewood", "onde": "mão direita → fogueira"}, {"id": "objeto.pillow", "onde": "cama do quarto"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "em cima da cômoda, parede norte", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "fogueira_quarto", "acesa": true, "acende": 1.8}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.personagem_player_use_lighter_01_ogg", "causa": "o isqueiro"}, {"id": "som.ambiente_e_clima_pz_fire_wav", "causa": "o carpete queimando"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "exemplo: ele leva a fogueira para o quarto de carpete"}, "fato": {"ids": ["fogo-dentro-de-casa", "fogo-espalha"]}, "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "carpete", "onde": "cena", "ve": "a fogueira montada no carpete inteiro", "id": "lugar"}, {"palavra": "incêndio", "onde": "cena", "ve": "o carpete em chamas", "id": "lugar"}]}, "termos": []}
```

### T7 · convite · o pesadelo
| campo | decisão | motivo |
|---|---|---|
| fala | Segue o Manual: no próximo, o pesadelo que acorda você fazendo barulho. | convite · o pesadelo |
| lugar | `cenario.casaDentro`*, sala | uma casa só: sala de tábua, quarto de carpete, quintal |
| luz | 21 h 39; mesma noite; o clarão vem do quarto, lampião na sala | fonte do jogo a ≤ 3 m (L9); sombra do fogo na parede |
| roupa | por cenário (P20): noite de outono, casaco, camiseta, jeans e bota do `guardaRoupa`, sem chapéu e sem mochila; igual do quadro 0 ao último | personagem fixo das dicas |
| mão | `objeto.bucket_ground_fluid` que ele pega na cozinha, na direita | o item da ação |
| animação | `animacao.s_run` → `animacao.s_walk` | ação do jogo para o que a fala diz |
| linha do tempo | 0–1,5 s: ele chega à cozinha e pega o balde na pia; 1,5–5 s: volta com o balde cheio, o clarão no quarto atrás; cartão NOITE NA BASE e o título do próximo | age antes, durante e depois |
| animais | nenhum | nenhum bicho |
| objetos | `objeto.bucket_ground_fluid` (pia → mão), mesa e cadeiras da cozinha | luz e referência do lugar |
| chão | cerâmica da cozinha e tábua da sala | o piso é o assunto |
| câmera | segue: segue ele da pia até a sala | muda de uma fala para a outra |
| transição | mistura: ele já está correndo para a cozinha | continuidade |
| duração | 5,0 s | estimada; a voz real manda |
| som | `som.itens_e_comida_pz_getwater_wav`* em: o balde enchendo na pia | som do jogo com causa à vista |
| modal | B · cartão até 3 s: "NOITE NA BASE" em "Manual" · "O PESADELO QUE FAZ BARULHO" em "pesadelo"; sem botão de seguir | o que a fala não dá para ver |
| fato | sono-pesadelo | só info-validada/ |

```tomada
{"fala": "Segue o Manual: no próximo, o pesadelo que acorda você fazendo barulho.", "lugar": "cenario.casaDentro:sala", "hora": [21.65, 21.68], "acoes": [{"acao": "animacao.s_run", "alvo": "pia@6.0,0.9", "de": 0, "pega": {"item": "objeto.bucket_ground_fluid", "mao": "R"}}, {"acao": "animacao.s_walk", "alvo": "porta_quarto@2.5,7.6", "palavra": "pesadelo"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "Manual", "numeros": [], "nivel": "B", "texto": "NOITE NA BASE"}, {"palavra": "pesadelo", "numeros": [], "nivel": "B", "texto": "O PESADELO QUE FAZ BARULHO"}], "objetos": [{"id": "objeto.bucket_ground_fluid", "onde": "pia da cozinha → mão direita"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "em cima da cômoda, parede norte", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "fogueira", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.itens_e_comida_pz_getwater_wav", "causa": "o balde enchendo na pia"}], "derivados": [], "entra_de": "T6.fim", "transicao": {"tipo": "mistura", "motivo": "ele já está correndo para a cozinha"}, "fato": {"ids": ["sono-pesadelo"]}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Manual", "onde": "modal", "ve": "NOITE NA BASE"}, {"palavra": "pesadelo", "onde": "modal", "ve": "título do próximo"}]}, "termos": []}
```

### T8 · solução · o comando
| campo | decisão | motivo |
|---|---|---|
| fala | Pegou fogo? Com água na mão, escolha no menu Apagar Fogo: pega dois por dois quadrados. | solução · o comando |
| lugar | `cenario.casaDentro`*, quarto | uma casa só: sala de tábua, quarto de carpete, quintal |
| luz | 21 h 42; mesma noite; fogo do carpete é a luz principal, lampião na sala | fonte do jogo a ≤ 3 m (L9); sombra do fogo na parede |
| roupa | por cenário (P20): noite de outono, casaco, camiseta, jeans e bota do `guardaRoupa`, sem chapéu e sem mochila; igual do quadro 0 ao último | personagem fixo das dicas |
| mão | `objeto.bucket_ground_fluid` na direita | o item da ação |
| animação | `animacao.s_walk` → `animacao.s_idlepour_bucket` | ação do jogo para o que a fala diz |
| linha do tempo | 0–1,5 s: ele chega à porta do quarto com o balde; 1,5–3 s: o contorno verde de 2×2 do jogo aparece sobre o fogo; 3–5 s: joga a água | age antes, durante e depois |
| animais | nenhum | nenhum bicho |
| objetos | `objeto.bucket_ground_fluid`, `efeito.fire` | luz e referência do lugar |
| chão | carpete do quarto, contorno 2×2 | o piso é o assunto |
| câmera | alto-desce: começa de cima com o 2×2 e desce até o balde | muda de uma fala para a outra |
| transição | corte: de volta ao quarto em chamas, agora com o balde | continuidade |
| duração | 8,1 s | estimada; a voz real manda |
| som | `som.ambiente_e_clima_pz_fire_wav`* em: o carpete queimando; `som.agricultura_e_pesca_watersplash_ogg`* em: a água caindo | som do jogo com causa à vista |
| modal | B · `Q.bloco` (cel): "APAGAR FOGO" em "Apagar Fogo" · "ÁREA 2×2" em "dois por dois". Nota em "quadrados": "GASTA POR" · "QUADRADO EM CHAMAS" | o que a fala não dá para ver |
| fato | fogo-apagar-gasto | só info-validada/ |

```tomada
{"fala": "Pegou fogo? Com água na mão, escolha no menu Apagar Fogo: pega dois por dois quadrados.", "lugar": "cenario.casaDentro:quarto", "hora": [21.7, 21.73], "acoes": [{"acao": "animacao.s_walk", "alvo": "porta_quarto@2.5,8.4", "de": 0}, {"acao": "animacao.s_idlepour_bucket", "alvo": "fogo@2.5,9.5", "palavra": "Apagar"}], "maos_inicio": {"R": "objeto.bucket_ground_fluid", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": null}, "modais": [{"palavra": "Apagar Fogo", "numeros": [], "nivel": "B", "texto": "APAGAR FOGO"}, {"palavra": "dois por dois", "numeros": ["2"], "nivel": "B", "texto": "ÁREA 2×2"}], "notas": {"titulo": "GASTA POR", "palavra": "quadrados", "itens": [{"icone": "Item_Bucket_Water", "rotulo": "USO DE ÁGUA OU SACO", "valor": "QUADRADO EM CHAMAS", "fato": "fogo-apagar-gasto"}]}, "objetos": [{"id": "objeto.bucket_ground_fluid", "onde": "mão direita"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "em cima da cômoda, parede norte", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "fogueira", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.ambiente_e_clima_pz_fire_wav", "causa": "o carpete queimando"}, {"id": "som.agricultura_e_pesca_watersplash_ogg", "causa": "a água caindo"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "de volta ao quarto em chamas, agora com o balde"}, "fato": {"ids": ["fogo-apagar-gasto"]}, "exemplo": {"tipo": "passo", "partes": [{"palavra": "Apagar Fogo", "onde": "modal", "ve": "o nome do menu"}, {"palavra": "dois por dois", "onde": "cena", "ve": "o contorno 2×2 sobre o fogo", "id": "lugar"}]}, "termos": []}
```

### T9 · solução · a água
| campo | decisão | motivo |
|---|---|---|
| fala | Cada quadrado em chamas gasta um litro de água, até contaminada. | solução · a água |
| lugar | `cenario.casaDentro`*, quarto | uma casa só: sala de tábua, quarto de carpete, quintal |
| luz | 21 h 43; mesma noite; o fogo diminui a cada jogada e o quarto escurece, fica o lampião | fonte do jogo a ≤ 3 m (L9); sombra do fogo na parede |
| roupa | por cenário (P20): noite de outono, casaco, camiseta, jeans e bota do `guardaRoupa`, sem chapéu e sem mochila; igual do quadro 0 ao último | personagem fixo das dicas |
| mão | `objeto.bucket_ground_fluid` na direita | o item da ação |
| animação | `animacao.s_idlepour_bucket` | ação do jogo para o que a fala diz |
| linha do tempo | 0–2,5 s: joga água no primeiro quadrado, some o fogo e sobe vapor; 2,5–4,5 s: joga no segundo; 4,5–6 s: some o terceiro; ele baixa o balde | age antes, durante e depois |
| animais | nenhum | nenhum bicho |
| objetos | `objeto.bucket_ground_fluid`, carpete com marcas de queimado | luz e referência do lugar |
| chão | carpete molhado e escurecido | o piso é o assunto |
| câmera | perto: o balde e o quadrado que apaga | muda de uma fala para a outra |
| transição | mistura: continua apagando | continuidade |
| duração | 4,2 s | estimada; a voz real manda |
| som | `som.agricultura_e_pesca_watersplash_ogg`* em: a água caindo; `som.ambiente_e_clima_pz_fire_wav`* em: o fogo baixando | som do jogo com causa à vista |
| modal | B · `Q.bloco` (conta): ícone grande `Item_Bucket_Water` "1 L POR QUADRADO" em "um litro" · "ÁGUA CONTAMINADA: SERVE" em "contaminada", verde. Nota em "água": "RECIPIENTE" · "1 L OU MAIS" | o que a fala não dá para ver |
| fato | fogo-apagar-gasto | só info-validada/ |

```tomada
{"fala": "Cada quadrado em chamas gasta um litro de água, até contaminada.", "lugar": "cenario.casaDentro:quarto", "hora": [21.72, 21.75], "acoes": [{"acao": "animacao.s_idlepour_bucket", "alvo": "fogo@2.5,9.5", "de": 0}], "maos_inicio": {"R": "objeto.bucket_ground_fluid", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "um litro", "numeros": ["1"], "nivel": "B", "texto": "1 L POR QUADRADO"}, {"palavra": "contaminada", "numeros": [], "nivel": "B", "texto": "CONTAMINADA SERVE"}], "notas": {"titulo": "RECIPIENTE", "palavra": "água", "itens": [{"icone": "Item_Bucket_Water", "rotulo": "PRECISA TER", "valor": "1 L OU MAIS", "fato": "fogo-apagar-gasto"}]}, "objetos": [{"id": "objeto.bucket_ground_fluid", "onde": "mão direita"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "em cima da cômoda, parede norte", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.agricultura_e_pesca_watersplash_ogg", "causa": "a água caindo"}, {"id": "som.ambiente_e_clima_pz_fire_wav", "causa": "o fogo baixando"}], "derivados": [], "entra_de": "T8.fim", "transicao": {"tipo": "mistura", "motivo": "continua apagando"}, "fato": {"ids": ["fogo-apagar-gasto"]}, "exemplo": {"tipo": "numero", "partes": [{"palavra": "chamas", "onde": "cena", "ve": "os quadrados apagando um a um", "id": "lugar"}, {"palavra": "um litro", "onde": "modal", "ve": "1 L por quadrado"}]}, "termos": []}
```

### T10 · solução · areia e extintor
| campo | decisão | motivo |
|---|---|---|
| fala | Sem água? Um saco de areia apaga quatro quadrados. O extintor apaga dez. | solução · areia e extintor |
| lugar | `cenario.casaDentro`*, quarto | uma casa só: sala de tábua, quarto de carpete, quintal |
| luz | 21 h 45; mesma noite; lampião e o último foco de fogo | fonte do jogo a ≤ 3 m (L9); sombra do fogo na parede |
| roupa | por cenário (P20): noite de outono, casaco, camiseta, jeans e bota do `guardaRoupa`, sem chapéu e sem mochila; igual do quadro 0 ao último | personagem fixo das dicas |
| mão | `objeto.roupa_bag_sandbag_rhand` na direita; depois `objeto.extinguisher` | o item da ação |
| animação | `animacao.s_idlepour_bucket` → `animacao.s_idle` | ação do jogo para o que a fala diz |
| linha do tempo | 0–2,5 s: despeja o saco de areia no último foco; 2,5–5 s: larga o saco, pega o extintor da parede e segura no peito, mostrando | age antes, durante e depois |
| animais | nenhum | nenhum bicho |
| objetos | `objeto.sandbag_ground` (porta do quarto), `objeto.extinguisher` (parede ao lado da porta) | luz e referência do lugar |
| chão | carpete queimado e areia | o piso é o assunto |
| câmera | medio: ele entre o saco e o extintor, os dois grandes | muda de uma fala para a outra |
| transição | corte: passou um instante: ele voltou com o saco de areia | continuidade |
| duração | 4,2 s | estimada; a voz real manda |
| som | `som.itens_e_comida_pz_openbag_wav`* em: o saco abrindo; `som.ambiente_e_clima_pz_fire_wav`* em: o último foco | som do jogo com causa à vista |
| modal | B · `Q.bloco` (lados): ícone grande `Item_Sandbag` "SACO DE AREIA: 4" em "quatro" · ícone grande `Item_Extinguisher` "EXTINTOR: 10" em "dez". Nota em "areia": "TAMBÉM SERVEM" · "CASCALHO E TERRA" | o que a fala não dá para ver |
| fato | fogo-apagar-gasto | só info-validada/ |

```tomada
{"fala": "Sem água? Um saco de areia apaga quatro quadrados. O extintor apaga dez.", "lugar": "cenario.casaDentro:quarto", "hora": [21.75, 21.78], "acoes": [{"acao": "animacao.s_idlepour_bucket", "alvo": "fogo@3.0,9.8", "de": 0, "larga": {"item": "objeto.roupa_bag_sandbag_rhand", "mao": "R", "onde": "porta do quarto"}}, {"acao": "animacao.s_idle", "alvo": "camera", "palavra": "extintor", "pega": {"item": "objeto.extinguisher", "mao": "R"}}], "maos_inicio": {"R": "objeto.roupa_bag_sandbag_rhand", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "quatro", "numeros": ["4"], "nivel": "B", "texto": "SACO DE AREIA: 4"}, {"palavra": "dez", "numeros": ["10"], "nivel": "B", "texto": "EXTINTOR: 10"}], "notas": {"titulo": "TAMBÉM SERVEM", "palavra": "areia", "itens": [{"icone": "Item_Gravelbag", "rotulo": "MESMO GASTO", "valor": "CASCALHO E TERRA", "fato": "fogo-apagar-gasto"}]}, "objetos": [{"id": "objeto.sandbag_ground", "onde": "porta do quarto 3.8,8.4"}, {"id": "objeto.extinguisher", "onde": "parede ao lado da porta do quarto"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "em cima da cômoda, parede norte", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.itens_e_comida_pz_openbag_wav", "causa": "o saco abrindo"}, {"id": "som.ambiente_e_clima_pz_fire_wav", "causa": "o último foco"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "passou um instante: ele voltou com o saco de areia"}, "fato": {"ids": ["fogo-apagar-gasto"]}, "exemplo": {"tipo": "certo-errado", "partes": [{"palavra": "quatro", "onde": "modal", "ve": "saco: 4 quadrados"}, {"palavra": "dez", "onde": "modal", "ve": "extintor: 10 quadrados"}]}, "termos": []}
```

### T11 · solução · apagar antes de dormir
| campo | decisão | motivo |
|---|---|---|
| fala | Prefira a fogueira lá fora. Antes de dormir, use Apagar Fogo nela. Noventa por cento da lenha restante fica guardada. | solução · apagar antes de dormir |
| lugar | `cenario.casaDentro`*, quintal | uma casa só: sala de tábua, quarto de carpete, quintal |
| luz | 21 h 48; noite no quintal; fogueira do lado de fora acesa e depois apagada, lampião no degrau | fonte do jogo a ≤ 3 m (L9); sombra do fogo na parede |
| roupa | por cenário (P20): noite de outono, casaco, camiseta, jeans e bota do `guardaRoupa`, sem chapéu e sem mochila; igual do quadro 0 ao último | personagem fixo das dicas |
| mão | `objeto.firewood` na direita; depois mãos vazias | o item da ação |
| animação | `animacao.s_lightfire` → `animacao.s_emotewipebrow` → `animacao.s_forage` | ação do jogo para o que a fala diz |
| linha do tempo | 0–2 s: acende a fogueira lá fora, longe da parede; 2–3,5 s: levanta e olha o saco de dormir na porta; 3,5–7 s: Apagar Fogo, a chama morre e a lenha fica (barra 90%) | age antes, durante e depois |
| animais | nenhum perto; um zumbi parado longe, na cerca | nenhum bicho |
| objetos | `modelo.campfirematerials` (quintal), `objeto.firewood`, `objeto.lantern_hurricane_handleupon` (degrau), `objeto.sleepingbag_rolled_green` junto da porta | luz e referência do lugar |
| chão | grama e terra, folhas de outono | o piso é o assunto |
| câmera | sobe: sobe do fogo que apaga até ele e a casa atrás | muda de uma fala para a outra |
| transição | corte: da casa para o quintal: antes de dormir | continuidade |
| duração | 6,9 s | estimada; a voz real manda |
| som | `som.personagem_player_use_lighter_01_ogg`* em: o isqueiro; `som.ambiente_e_clima_campfire_wav`* em: a fogueira lá fora | som do jogo com causa à vista |
| modal | B · `Q.bloco` (muda): "APAGAR FOGO" em "Apagar Fogo"; C · "90% GUARDADO" em "Noventa", verde. Sem nota | o que a fala não dá para ver |
| fato | fogo-queima-ritmo | só info-validada/ |

```tomada
{"fala": "Prefira a fogueira lá fora. Antes de dormir, use Apagar Fogo nela. Noventa por cento da lenha restante fica guardada.", "lugar": "cenario.casaDentro:quintal", "hora": [21.8, 21.83], "acoes": [{"acao": "animacao.s_lightfire", "alvo": "fogueira_fora@-3.0,4.0", "de": 0, "larga": {"item": "objeto.firewood", "mao": "R", "onde": "fogueira"}}, {"acao": "animacao.s_emotewipebrow", "alvo": "camera", "palavra": "dormir"}, {"acao": "animacao.s_forage", "alvo": "fogueira_fora@-3.0,4.0", "palavra": "Apagar"}], "maos_inicio": {"R": "objeto.firewood", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [{"palavra": "Apagar Fogo", "numeros": [], "nivel": "B", "texto": "APAGAR FOGO"}, {"palavra": "Noventa", "numeros": ["90"], "nivel": "C", "texto": "90% GUARDADO"}], "objetos": [{"id": "modelo.campfirematerials", "onde": "quintal, terra, a 3 quadrados da parede", "estado": "aceso e depois apagado"}, {"id": "objeto.firewood", "onde": "mão direita → fogueira"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "degrau da porta", "estado": "aceso"}, {"id": "objeto.sleepingbag_rolled_green", "onde": "junto da porta"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "fogueira", "acesa": true, "apaga": 5.0}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.personagem_player_use_lighter_01_ogg", "causa": "o isqueiro"}, {"id": "som.ambiente_e_clima_campfire_wav", "causa": "a fogueira lá fora"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "da casa para o quintal: antes de dormir"}, "fato": {"ids": ["fogo-queima-ritmo"]}, "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "Apagar", "onde": "cena", "ve": "a fogueira acesa que ele vai apagar", "id": "modelo.campfirematerials"}, {"palavra": "Noventa", "onde": "cena", "ve": "a fogueira apagada com a lenha", "id": "modelo.campfirematerials"}]}, "termos": []}
```

### T12 · fecho · resumo
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: faça a fogueira lá fora e apague antes de dormir. | fecho · resumo |
| lugar | `cenario.casaDentro`*, sala | uma casa só: sala de tábua, quarto de carpete, quintal |
| luz | 21 h 51; sala sem fogo, só o lampião; a marca pequena da brasa no piso | fonte do jogo a ≤ 3 m (L9); sombra do fogo na parede |
| roupa | por cenário (P20): noite de outono, casaco, camiseta, jeans e bota do `guardaRoupa`, sem chapéu e sem mochila; igual do quadro 0 ao último | personagem fixo das dicas |
| mão | `objeto.lantern_hurricane_handleupon` na direita | o item da ação |
| animação | `animacao.s_walk` → `animacao.s_emoteyes` | ação do jogo para o que a fala diz |
| linha do tempo | 0–2 s: entra com o lampião e olha a marca pequena da brasa na tábua; 2–4,5 s: faz que sim com a cabeça | age antes, durante e depois |
| animais | nenhum | nenhum bicho |
| objetos | marca pequena de brasa no piso da sala (a da T0), `objeto.sandbag_ground` na porta do quarto | luz e referência do lugar |
| chão | tábua com a marca pequena | o piso é o assunto |
| câmera | alto: de cima: ele, o lampião e a marca | muda de uma fala para a outra |
| transição | corte: de volta à sala, depois de apagar lá fora | continuidade |
| duração | 4,6 s | estimada; a voz real manda |
| som | `som.jogo_b42_zombie_vocal_b_aggro_v2_01_ogg`* em: zumbi longe, fora da janela | som do jogo com causa à vista |
| modal | B · `Q.bloco` (lista): "FOGUEIRA LÁ FORA" em "lá fora"; C · "APAGUE ANTES DE DORMIR" em "apague" | o que a fala não dá para ver |
| fato | fogo-dentro-de-casa, fogo-queima-ritmo | só info-validada/ |

```tomada
{"fala": "Resumindo: faça a fogueira lá fora e apague antes de dormir.", "lugar": "cenario.casaDentro:sala", "hora": [21.85, 21.88], "acoes": [{"acao": "animacao.s_walk", "alvo": "marca@2.9,3.8", "de": 0}, {"acao": "animacao.s_emoteyes", "alvo": "camera", "palavra": "apague"}], "maos_inicio": {"R": "objeto.lantern_hurricane_handleupon", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "lá fora", "numeros": [], "nivel": "B", "texto": "FOGUEIRA LÁ FORA"}, {"palavra": "apague", "numeros": [], "nivel": "C", "texto": "APAGUE ANTES DE DORMIR"}], "objetos": [{"id": "objeto.lantern_hurricane_handleupon", "onde": "mão direita", "estado": "aceso"}, {"id": "objeto.sandbag_ground", "onde": "porta do quarto"}], "fontes": [{"id": "lampiao", "acesa": true}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.jogo_b42_zombie_vocal_b_aggro_v2_01_ogg", "causa": "zumbi longe fora da janela"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "de volta à sala, depois de apagar lá fora"}, "fato": {"ids": ["fogo-dentro-de-casa", "fogo-queima-ritmo"]}, "exemplo": {"tipo": "recap", "partes": [{"palavra": "fogueira", "onde": "cena", "ve": "a marca pequena da brasa, sem fogueira na sala", "id": "lugar"}, {"palavra": "apague", "onde": "modal", "ve": "APAGUE ANTES DE DORMIR"}]}, "termos": []}
```

### T13 · fecho · pergunta que volta ao 1º quadro
| campo | decisão | motivo |
|---|---|---|
| fala | E a sua base, tem piso de madeira? | fecho · pergunta que volta ao 1º quadro |
| lugar | `cenario.casaDentro`*, sala | uma casa só: sala de tábua, quarto de carpete, quintal |
| luz | 21 h 54; mesmo enquadramento do quadro 0, agora só o lampião: as pedras estão apagadas | fonte do jogo a ≤ 3 m (L9); sombra do fogo na parede |
| roupa | por cenário (P20): noite de outono, casaco, camiseta, jeans e bota do `guardaRoupa`, sem chapéu e sem mochila; igual do quadro 0 ao último | personagem fixo das dicas |
| mão | mãos vazias no colo | o item da ação |
| animação | `animacao.s_sitground` | ação do jogo para o que a fala diz |
| linha do tempo | 0–3 s: sentado no lugar do quadro 0, sem se esquentar, olha a tábua com a marca e depois a câmera | age antes, durante e depois |
| animais | nenhum | nenhum bicho |
| objetos | `modelo.campfirematerials` apagado, `objeto.cookingpot`, `objeto.firewood` | luz e referência do lugar |
| chão | tábua da sala com a marca pequena | o piso é o assunto |
| câmera | perto: o mesmo enquadramento do quadro 0, sem subir nem acenar (G6) | muda de uma fala para a outra |
| transição | corte: volta ao 1º quadro para o vídeo recomeçar sem emenda | continuidade |
| duração | 3,1 s | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg`* em: grilos lá fora | som do jogo com causa à vista |
| modal | sem modal: a pergunta fica com a voz | o que a fala não dá para ver |
| fato | nenhum: pergunta, sem regra nova | só info-validada/ |

```tomada
{"fala": "E a sua base, tem piso de madeira?", "lugar": "cenario.casaDentro:sala", "hora": [21.9, 21.93], "acoes": [{"acao": "animacao.s_sitground", "alvo": "-", "de": 0}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [], "sem_modal": "pergunta, sem dado", "objetos": [{"id": "modelo.campfirematerials", "onde": "sala, piso de madeira 2.5,3.5", "estado": "apagado"}, {"id": "objeto.cookingpot", "onde": "ao lado da fogueira, 2.9,3.4"}, {"id": "objeto.firewood", "onde": "pilha junto da fogueira, 1.8,3.9"}, {"id": "objeto.lantern_hurricane_handleupon", "onde": "em cima da cômoda, parede norte", "estado": "aceso"}], "fontes": [{"id": "lampiao", "acesa": true}, {"id": "fogueira", "acesa": false, "apagada": "ele apagou com Apagar Fogo"}], "primeiro_plano": null, "passagem": null, "sons": [{"id": "som.ambiente_e_clima_ambientoutsidecricketsnight_ogg", "causa": "grilos lá fora"}], "derivados": [], "entra_de": "corte", "transicao": {"tipo": "corte", "motivo": "volta ao 1º quadro para o vídeo recomeçar sem emenda"}, "fato": {"ids": []}, "exemplo": {"tipo": "mostra", "partes": [{"palavra": "madeira", "onde": "cena", "ve": "a tábua ao lado das pedras apagadas", "id": "lugar"}]}, "termos": []}
```

## Animação (plano por tomada)

Vale em toda tomada: causa → ele reage → algo muda; andar usa clipe de andar; proibido dobrar o corpo, item ou mão no rosto, atravessar fogo ou móvel, ficar parado sem motivo. Último quadro volta à pose e à câmera do quadro 0.

| T | o que acontece (causa → efeito) | não pode acontecer |
|---|---|---|
| T0 | ele esquenta as mãos → a brasa salta na tábua → ele se levanta assustado | fogo na sala (só a brasa e a marca) |
| T1 | interruptor não acende → pega a panela → põe no fogo | panela flutuar ou aparecer na mão sem pegar |
| T2 | esfrega as mãos → fogo estala → zumbi bate na janela → ele vira a cabeça | som de batida sem o zumbi na janela |
| T3 | põe lenha → fogo cresce → mais zumbis → ele hesita | lenha sumir antes da mão chegar no fogo |
| T4 | limpa o suor → brasa cai na tábua → ele olha | brasa virar incêndio na sala |
| T5 | recua do fogo → relógio anda → quadrado vizinho acende → susto | andar de costas para dentro de móvel |
| T6 | monta a fogueira no carpete → acende → carpete pega → recua | fogueira do quarto aparecer sem ele montar |
| T7 | chega à pia → enche e pega o balde → volta | balde aparecer na mão sem ele pegar na pia |
| T8 | chega à porta → contorno 2×2 → joga a água | água saindo para o lado errado |
| T9 | joga água → apaga um quadrado → joga de novo | fogo apagar antes de a água chegar |
| T10 | despeja o saco → larga → pega o extintor e mostra | saco e extintor juntos na mão |
| T11 | acende lá fora → olha o saco de dormir → apaga e a lenha fica | acender encostado na parede ou dentro de casa |
| T12 | entra com o lampião → vê a marca pequena → faz que sim | martelar ou rebolar no lugar sem motivo |
| T13 | sentado como no quadro 0, pedras apagadas → olha a tábua → olha a câmera | esquentar as mãos ou enquadramento diferente do quadro 0 |

### Conferir no render
- Sombra do fogo tremendo na parede e no corpo, sem estourar o brilho.
- Pé não escorrega em T1, T7 e T8; balde e extintor na mão certa.
- Ícones de item grandes em T9 e T10.

## Voz (ElevenLabs)
Um parágrafo por degrau; pausa de 1,2 s entre parágrafos e 0,8 s dentro.

[curioso] Essa fogueira na sala pode virar incêndio. Quando a energia acaba, dá vontade de montar a fogueira na sala e cozinhar ali.

[calmo] Acesa, ela faz barulho a cada dez minutos, e esse barulho chama zumbi. Lá fora, o barulho chega no máximo a dez quadrados do chão. Dentro de casa, dezoito. Só que o pior é o chão da sua casa.

[sério] Dentro de casa, a cada dez minutos, o fogo pode tentar pular pro quadrado vizinho. Uma chance em cinco. Se o piso for carpete ou certas madeiras, aí começa um incêndio. Segue o Manual: no próximo, o pesadelo que acorda você fazendo barulho.

[confiante] Pegou fogo? Com água na mão, escolha no menu Apagar Fogo: pega dois por dois quadrados. Cada quadrado em chamas gasta um litro de água, até contaminada. Sem água? Um saco de areia apaga quatro quadrados. O extintor apaga dez. Prefira a fogueira lá fora. Antes de dormir, use Apagar Fogo nela. Noventa por cento da lenha restante fica guardada.

[animado] Resumindo: faça a fogueira lá fora e apague antes de dormir. E a sua base, tem piso de madeira?

## Capa
- **Título:** FOGUEIRA NA SALA / VIRA INCÊNDIO?
- **Imagem:** o quadro 0: fogo grande na frente, a brasa na tábua e a cara de susto. Só no render final (`canal/padrao-capas.md`).

## Ideias para outros vídeos
- Quanto dura cada combustível no fogo (`fogo-horas-por-item`, `fogo-feixe`).
- Lareira sem energia: luz e calor (`fogo-lareira-luz`, `cou-secar-lareira`).
- "Espaço Insuficiente" ao pôr tronco no fogo (`fogo-espaco`).

## Pendências (não param o vídeo)
- EP79 proposto: o pesadelo que acorda fazendo barulho (`sono-pesadelo`). A pauta é tratada por outra sessão.
- Falta o `revisor-roteiro`. Conferir o EP77 quando existir: `gancho_tipo` diferente de `erro` e convite igual ao tema.
- Montagem: `casaDentro` sem o tapete da sala e com carpete no quarto (opção nova no kit ou no episódio); fogo no chão com `efeito.fire` e luz `efeito.luz_fogueira`.
- Conferir no código, se houver o jar: se o piso testado é o do quadrado vizinho (a fala não afirma) e o clipe de apagar com saco de areia.
