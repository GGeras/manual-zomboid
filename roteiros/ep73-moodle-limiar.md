---
ep: 73
tema: Moodles: o ícone que corta a força do golpe e quando cada um já está custando
responsavel: bruno
status: validado
nicho: Mata e sobrevivência
build: B42.22
fatos: [combate-cansaco-dano, moodle-folego-limiar, moodle-icone, moodle-fome-limiar, moodle-nivel1-gratis, carga-moodle, moodle-sono-limiar, sono-descanso, folego-sentado, fome-tempo-moodle, agua-tempo-moodle, peso-agua-auto, combate-tiro-moodles, sono-sobe-acordado, combate-empurrao-derrubar, combate-empurrao, sono-bloqueio, sono-cura, carga-dano, combate-critico-chance, combate-panico-dano]
gancho_tipo: perda
serie: Antes que seja tarde
proximo: o que decide entre arranhão e mordida
luz: noite fechada de outono na mata (22 h 18 → 22 h 47); fogueira do mapa na fogueira e no tronco, lampião aceso na mesa do abrigo
estacao: outono
acao: luta recuando com taco, Eat:can, Drink e sentar no chão (bater, comer, beber e descansar)
destaque: nível A em T0 (força do golpe INTEIRA → METADE, vermelho) e T6 (inteiro · metade · um quarto, vermelho)
variacoes: objeto.canopen, objeto.waterbottle, objeto.twigsbundle, objeto.lantern_hurricane
tomadas: aprovadas 27/12 (revisor)
---

# EP73 — Dois ícones, um quarto do golpe · ROTEIRO v2

**Gancho:** "Esse ícone rouba metade do seu golpe."
**Virada (capa):** DOIS ÍCONES, UM QUARTO DO GOLPE
**Regra prática:** coma e beba no primeiro ícone; sem fôlego, descanse; com sono, durma antes do golpe.
**Convite:** "Segue o Manual: no próximo, o que decide entre arranhão e mordida."
**Duração:** 176 palavras ÷ 2,5 ≈ 72 s de voz; 12 tomadas (T0–T11). Virada em 50% do texto; convite em 59%.

## Por que este ângulo
- Cumpre o convite do EP72: "o ícone que corta a força do golpe".
- Novo: metade por nível de fôlego e metade por nível de sono (`combate-cansaco-dano`); fome e sede avisam antes de cobrar.
- Já dito e fora daqui: EP20 (nomes do sono, cadeira, remédios), EP22, EP24, EP25, EP26.

## Ganchos testados
Notas de 0 a 5 (3 s, só deste, 1º quadro, pergunta, verdade), máximo 25. Os 5 melhores de 8.

| # | gancho | tipo | 3 s | só deste | 1º quadro | pergunta | verdade | soma |
|---|---|---|---|---|---|---|---|---|
| 1 | **Esse ícone rouba metade do seu golpe.** | perda | 5 | 5 | 5 | 5 | 4 | **24** |
| 1b | Esse ícone aceso corta seu golpe pela metade. | perda | 5 | 5 | 5 | 5 | 4 | 24 |
| 2 | Seu golpe está fraco, e o zumbi nem cai. | perda | 5 | 3 | 5 | 4 | 3 | 20 |
| 3 | Para onde foi a força do seu golpe? | misterio | 5 | 3 | 4 | 5 | 4 | 21 |
| 4 | Você bate igual, mas o golpe vale metade. | contradicao | 4 | 4 | 4 | 4 | 4 | 20 |
| 5 | Lutar com sono é jogar metade do golpe fora. | erro | 5 | 4 | 3 | 3 | 5 | 20 |

28/12: o 1 trocado a pedido do Klistro (ganchos fracos); o 1b é o anterior.

Abaixo do corte: "Dois ícones deixam você com um quarto da força" (19, entrega a virada), "Esse aviso pequeno decide a sua luta" (16), "Fome ou sono: qual ícone custa mais golpe?" (18).

## Curva de retenção
Segundos estimados; refazer com os tempos da voz.

| s | T | o que prende |
|---|---|---|
| 0 | T0 | o golpe que não derruba, com o ícone aceso |
| 5 | T1 | o nome do ícone: moodle |
| 11 | T2 | a fome só acende depois de um limite |
| 17 | T3 | 1º nível sai de graça |
| 24 | T4 | **re-gancho** "só que": carga |
| 30 | T5 | **re-gancho** "mas": sono e fôlego pesam na hora |
| 36 | T6 | **virada:** sobra um quarto |
| 43 | T7 | convite logo depois da virada |
| 48 | T8 | solução do sono |
| 55 | T9 | solução do fôlego: 5× |
| 63 | T10 | regra no imperativo |
| 70 | T11 | pergunta; volta ao 1º quadro |

## Capa
- **Título:** DOIS ÍCONES / UM QUARTO DO GOLPE (grupo RELÓGIO).
- **Pose:** golpe no meio, rosto de esforço, fogueira atrás. **Ícones:** `Status_DifficultyBreathing` e `Mood_Sleepy`. **Chip:** OS DOIS: 1/4.

## Textos por rede
Título do YouTube: `Esse ícone corta seu golpe no Project Zomboid (B42)`

```json
"redes": {
  "proximo": "o que decide entre arranhão e mordida",
  "fixado": "Na sua última luta, o ícone aceso era o do fôlego ou o do sono?",
  "playlist": "Antes que seja tarde",
  "relacionado": "EP72, a bolsa dentro da mochila (convite anterior)",
  "instagram": {
    "abre": "Project Zomboid: o ícone que corta a força do seu golpe pela metade.",
    "envio": "Manda pra quem continua lutando sem fôlego.",
    "hashtags": ["jogodezumbi", "projectzomboidbuild42"]
  },
  "tiktok": {
    "busca": "Project Zomboid: por que o golpe está fraco?",
    "hashtags": ["jogodezumbi", "projectzomboidbuild42"]
  }
}
```

```json
{
  "titulo": "Esse ícone corta seu golpe no Project Zomboid (B42)",
  "sem_sufixo": true,
  "pergunta": "Na sua última luta, o ícone aceso era o do fôlego ou o do sono?",
  "youtube": {
    "resumo": "Os moodles de fôlego e de sono no Project Zomboid cortam o dano corpo a corpo já no primeiro nível. Veja quando fome e sede começam a custar e como descansar.",
    "tags": ["moodles project zomboid", "sem fôlego project zomboid", "sonolência project zomboid", "golpe fraco project zomboid", "combate project zomboid", "fome e sede project zomboid", "como descansar project zomboid", "project zomboid build 42"],
    "hashtags": ["jogodezumbi", "projectzomboidbuild42"]
  }
}
```

**Pontos (legenda):**
▪ Sem Fôlego ou Sonolência: o golpe corpo a corpo vale metade
▪ Os dois juntos: um quarto
▪ Fome Leve e Sede Leve ainda não tiram nada
▪ No segundo nível de fome ou sede você carrega menos peso
▪ Sentado, o fôlego volta 5 vezes mais rápido

## Cenário
- Fundo: a mata de outono no escuro, com o abrigo de um lado; zumbis ao longe entre as árvores.
- Meio: fogueira acesa (chaleira, caneca, panela), dois bancos de tronco, mesa do abrigo (lata, garrafa, livro, lampião), cama de campanha.
- Frente: nenhum: o fogo e os objetos baixos já dão o primeiro plano sem tapar o assunto.
- Chão: terra batida, folhas e galhos secos, feixe de gravetos, balde, fósforos; no abrigo, tábuas e pele de veado; corpos dos zumbis mortos.
- Paredes: nenhum: acampamento aberto na mata.
- Fora: a linha de árvores e o breu além da luz do fogo, com neblina leve.
- Vivo: fogo, chama do lampião, guaxinim (T8, T9) e zumbis.
- Surpresa: o guaxinim; a fala não cita.
- Não entra: a mochila e a bolsa do mapa no chão (14.6,17.4 e 12.8,22.6) ficam longe do quadro e nunca no personagem.

## Decupagem
### T0 · gancho · o golpe que não derruba
| campo | decisão | motivo |
|---|---|---|
| fala | Esse ícone rouba metade do seu golpe. | gancho |
| lugar | `cenario.acampamentoMata`*, ponto 1: fogueira (19.6,20.6), personagem em 17.8,21.2 | lugar travado do nicho |
| luz | 22 h 18; noite fechada de outono, cinza-escura; fogueira acesa é a luz principal | V4; a mesma noite do 1º ao último quadro |
| roupa | jaqueta verde, camiseta clara, jeans e bota marrom; sem mochila e sem chapéu | mesmo momento e lugar (P20) |
| mão | `objeto.baseballbat` na direita | item da ação |
| animação | 0 s: o taco já descendo no zumbi a um passo, o rosto de esforço; o zumbi balança e não cai; o ícone já aceso no canto, pulsa em "rouba"; 2º golpe em "golpe" | ação do jogo |
| animais | nenhum bicho: o foco é o golpe | vida sem disputar o olho |
| objetos | fogueira atrás, chaleira, caneca e banco de tronco | posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata |
| câmera | perto, ele e o zumbi grandes, fogueira atrás (o enquadramento que a última tomada repete) | plano diferente do anterior |
| transição | início do vídeo | 1º quadro: o golpe no meio, sem abertura |
| duração | 3,4 s | estimada; a voz real manda |
| som | `batSwing` taco na descida do 1º golpe; `zombiehit1` taco acerta o zumbi, que fica de pé; `batSwing` taco na descida do 2º golpe; `campfire` fogueira acesa no quadro | som com causa na cena |
| modal | A · `Q.bloco` cel: FORÇA DO GOLPE, INTEIRA → METADE em "metade"; `H.moodle` `Status_DifficultyBreathing` no canto desde o quadro 0 | entra na palavra |
| gancho visual | até 1,5 s: o taco acerta, o zumbi não cai e avança na cara dele; o ícone pulsa (em "rouba"); quadro 0 de perto (h ≤ 4,8) e a câmera fecha ≥ 10% no estalo |
| fato | combate-cansaco-dano, moodle-folego-limiar, moodle-icone | info-validada/ |

```tomada
{"fala": "Esse ícone rouba metade do seu golpe.",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [22.3, 22.33],
 "acoes": [{"acao": "animacao.s_attackbat01_hitb", "alvo": "zumbi.05", "de": 0.4}, {"acao": "animacao.s_attackbat02_hit", "palavra": "golpe", "alvo": "zumbi.05"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.05"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "metade", "numeros": [], "nivel": "A"}],
 "notas": {"titulo": "ACENDE COM", "palavra": "golpe", "itens": [{"icone": "Status_DifficultyBreathing", "rotulo": "FÔLEGO", "valor": "75% OU MENOS", "fato": "moodle-folego-limiar"}, {"icone": "Status_DifficultyBreathing", "rotulo": "EXAUSTÃO EM", "valor": "10% OU MENOS", "fato": "moodle-folego-limiar"}]},
 "objetos": [{"id": "modelo.campfirematerials", "estado": "acesa"}, {"id": "objeto.kettle_copper"}, {"id": "objeto.mug_metal"}, {"id": "movel.crafted_02_58"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "batSwing", "causa": "taco na descida do 1º golpe"}, {"id": "zombiehit1", "causa": "taco acerta o zumbi, que fica de pé"}, {"id": "batSwing", "causa": "taco na descida do 2º golpe"}, {"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "inicio",
 "transicao": {"tipo": "", "motivo": "1º quadro: o golpe no meio, sem abertura"},
 "fato": {"ids": ["combate-cansaco-dano", "moodle-folego-limiar", "moodle-icone"]},
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "rouba", "onde": "animacao", "ve": "o taco acerta e o zumbi segue de pé"}, {"palavra": "metade", "onde": "modal", "ve": "INTEIRA → METADE"}]},
 "termos": [], "gancho_visual": {"muda": "o taco acerta, o zumbi não cai e avança na cara dele; o ícone pulsa", "palavra": "rouba"}}
```

### T1 · fácil · o nome do ícone
| campo | decisão | motivo |
|---|---|---|
| fala | Ele se chama Sem Fôlego. É um moodle: um aviso de como o personagem está. | fácil |
| lugar | `cenario.acampamentoMata`*, ponto 1: fogueira (19.6,20.6), personagem em 17.8,21.2 | lugar travado do nicho |
| luz | 22 h 20; noite fechada de outono, cinza-escura; fogueira acesa é a luz principal | V4; a mesma noite do 1º ao último quadro |
| roupa | jaqueta verde, camiseta clara, jeans e bota marrom; sem mochila e sem chapéu | mesmo momento e lugar (P20) |
| mão | `objeto.baseballbat` na direita | item da ação |
| animação | 0 s: empurra o zumbi (espaço), que cai vivo; recua; curva o corpo e puxa o ar em "personagem" | ação do jogo |
| animais | nenhum bicho | vida sem disputar o olho |
| objetos | fogueira, chaleira, banco e balde | posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata |
| câmera | médio, ele de frente, ícone ao lado do rosto | plano diferente do anterior |
| transição | mistura: continua a ação | ação contínua |
| duração | 6,0 s | estimada; a voz real manda |
| som | `zombieimpact` empurrão no zumbi; `outofbreath` personagem puxa o ar; `campfire` fogueira acesa no quadro | som com causa na cena |
| modal | B · `Q.bloco` frase: SEM FÔLEGO em "Sem Fôlego" / MOODLE: COMO O PERSONAGEM ESTÁ | entra na palavra |
| fato | moodle-folego-limiar | info-validada/ |

```tomada
{"fala": "Ele se chama Sem Fôlego. É um moodle: um aviso de como o personagem está.",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [22.34, 22.37],
 "acoes": [{"acao": "animacao.s_shove_bat", "palavra": "chama", "alvo": "zumbi.05"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "moodle", "alvo": "zumbi.05"}, {"acao": "animacao.s_idle_heavybreathing_bat", "palavra": "personagem", "alvo": "-"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.05"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "Sem Fôlego", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "NÍVEIS SEGUINTES", "palavra": "aviso", "itens": [{"icone": "Status_DifficultyBreathing", "rotulo": "ESFORÇO INTENSO", "valor": "GOLPE ×0,2", "fato": "combate-cansaco-dano"}, {"icone": "Status_DifficultyBreathing", "rotulo": "EXAUSTÃO", "valor": "GOLPE ×0,05", "fato": "combate-cansaco-dano"}]},
 "objetos": [{"id": "modelo.campfirematerials", "estado": "acesa"}, {"id": "objeto.kettle_copper"}, {"id": "movel.crafted_02_58"}, {"id": "modelo.bucket"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "zombieimpact", "causa": "empurrão no zumbi"}, {"id": "outofbreath", "causa": "personagem puxa o ar"}, {"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "T0.fim",
 "transicao": {"tipo": "mistura", "motivo": "ação contínua"},
 "fato": {"ids": ["moodle-folego-limiar"]},
 "exemplo": {"tipo": "termo", "partes": [{"palavra": "Sem Fôlego", "onde": "modal", "ve": "o ícone do jogo com o nome"}, {"palavra": "personagem", "onde": "animacao", "ve": "ele puxa o ar curvado"}]},
 "termos": [{"termo": "Sem Fôlego", "explica": "um aviso de como o personagem está", "mostra": "modal"}, {"termo": "moodle", "explica": "um aviso de como o personagem está", "mostra": "modal"}]}
```

### T2 · fácil · a fome tem um limite
| campo | decisão | motivo |
|---|---|---|
| fala | A fome só vira ícone depois de um tempo sem comer. Ela tem quatro níveis. | fácil |
| lugar | `cenario.acampamentoMata`*, ponto 1: fogueira (19.6,20.6), personagem em 17.8,21.2 | lugar travado do nicho |
| luz | 22 h 23; noite fechada de outono, cinza-escura; fogueira acesa é a luz principal | V4; a mesma noite do 1º ao último quadro |
| roupa | jaqueta verde, camiseta clara, jeans e bota marrom; sem mochila e sem chapéu | mesmo momento e lugar (P20) |
| mão | vazia | o taco fica fora: não há luta nesta tomada |
| animação | anda do fogo para o abrigo com o taco; a barra enche e o ícone da fome acende na marca | ação do jogo |
| animais | nenhum bicho | vida sem disputar o olho |
| objetos | balde, fogueira, chaleira | posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata |
| câmera | segue de lado, na altura do peito | plano diferente do anterior |
| transição | corte: a luta acabou e o taco ficou guardado | salto de tempo |
| duração | 6,0 s | estimada; a voz real manda |
| som | `campfire` fogueira acesa no quadro | som com causa na cena |
| modal | B · `Q.bloco` barra: SEM COMER em "ícone" (ícone `Status_Hunger` acende na marca) · 4 NÍVEIS em "quatro" | entra na palavra |
| fato | moodle-fome-limiar | info-validada/ |

```tomada
{"fala": "A fome só vira ícone depois de um tempo sem comer. Ela tem quatro níveis.",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [22.38, 22.41],
 "acoes": [{"acao": "animacao.s_walk", "palavra": "fome", "alvo": "-"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "zumbi.traje_fisherman_m"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "ícone", "numeros": [], "nivel": "B"}, {"palavra": "quatro", "numeros": ["4"], "nivel": "B"}],
 "notas": {"titulo": "DA FOME ZERO", "palavra": "níveis", "itens": [{"icone": "Status_Hunger", "rotulo": "FOME LEVE", "valor": "≈4,7 H", "fato": "fome-tempo-moodle"}, {"icone": "Status_Thirst", "rotulo": "SEDE LEVE", "valor": "≈4,2 H", "fato": "agua-tempo-moodle"}]},
 "objetos": [{"id": "modelo.bucket"}, {"id": "modelo.campfirematerials", "estado": "acesa"}, {"id": "objeto.kettle_copper"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "corte, depois de guardar o taco",
 "transicao": {"tipo": "corte", "motivo": "a luta acabou; guardou o taco"},
 "fato": {"ids": ["moodle-fome-limiar"]},
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "ícone", "onde": "modal", "ve": "a barra chega à marca e o ícone acende"}, {"palavra": "quatro", "onde": "modal", "ve": "4 NÍVEIS"}]},
 "termos": []}
```

### T3 · médio · primeiro nível sai de graça
| campo | decisão | motivo |
|---|---|---|
| fala | Fome Leve e Sede Leve são o primeiro nível. Nele, você carrega o mesmo peso. Coma e beba logo. | médio |
| lugar | `cenario.acampamentoMata`*, ponto 2: mesa do abrigo (16,14) | lugar travado do nicho |
| luz | 22 h 25; noite fechada de outono, cinza-escura; lampião aceso na mesa, a menos de 3 m | V4; a mesma noite do 1º ao último quadro |
| roupa | jaqueta verde, camiseta clara, jeans e bota marrom; sem mochila e sem chapéu | mesmo momento e lugar (P20) |
| mão | `Base.OpenBeans` e depois `objeto.waterbottle` na direita | comer e beber |
| animação | encosta o taco na mesa, pega a lata e come, bebe da garrafa e pega o taco de volta | ação do jogo |
| animais | nenhum bicho | vida sem disputar o olho |
| objetos | mesa, lampião, lata aberta, garrafa, livro e cadeira | posições do mapa |
| chão | tábuas largas do abrigo, pele de veado ao lado | vida da mata |
| câmera | médio de lado, mesa e lampião inteiros | plano diferente do anterior |
| transição | corte: chegou ao abrigo | chegou ao abrigo |
| duração | 7,6 s | estimada; a voz real manda |
| som | `eating` personagem come da lata; `drinking` personagem bebe da garrafa; `zombierand3` zumbi longe na mata | som com causa na cena |
| modal | B · `Q.bloco` cel: Fome Leve (`Status_Hunger`) + Sede Leve (`Status_Thirst`) → CARGA IGUAL em "mesmo peso" | entra na palavra |
| fato | moodle-nivel1-gratis | info-validada/ |

```tomada
{"fala": "Fome Leve e Sede Leve são o primeiro nível. Nele, você carrega o mesmo peso. Coma e beba logo.",
 "lugar": "cenario.acampamentoMata:mesa-abrigo",
 "hora": [22.42, 22.45],
 "acoes": [{"acao": "Loot", "palavra": "Fome Leve", "alvo": "mesa@16,14", "pega": {"item": "Base.OpenBeans", "mao": "R"}}, {"acao": "Eat:can", "palavra": "Sede Leve", "alvo": "-"}, {"acao": "Drink", "palavra": "beba", "alvo": "-", "pega": {"item": "Base.WaterBottle", "mao": "R"}, "larga": {"item": "Base.OpenBeans", "mao": "R", "onde": "mesa 16.1,14.7"}}, {"acao": "Loot:low", "palavra": "logo", "alvo": "mesa@16,14", "larga": {"item": "Base.WaterBottle", "mao": "R", "onde": "mesa 15.8,14.3"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "mesmo peso", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "PARA SABER", "palavra": "beba", "itens": [{"icone": "Status_Thirst", "rotulo": "ÁGUA LIMPA NO INVENTÁRIO", "valor": "BEBE SOZINHO", "fato": "peso-agua-auto"}, {"icone": "Status_Hunger", "rotulo": "COM SACIADO", "valor": "FOME NÃO SOBE", "fato": "fome-tempo-moodle"}]},
 "objetos": [{"id": "movel.carpentry_01_61"}, {"id": "objeto.lantern_hurricane", "estado": "aceso"}, {"id": "objeto.canopen"}, {"id": "objeto.waterbottle"}, {"id": "objeto.w_book"}, {"id": "movel.carpentry_01_40"}],
 "fontes": [{"id": "lampiao", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "eating", "causa": "personagem come da lata"}, {"id": "drinking", "causa": "personagem bebe da garrafa"}, {"id": "zombierand3", "causa": "zumbi longe na mata"}],
 "derivados": [],
 "entra_de": "corte, chega de outro ponto",
 "transicao": {"tipo": "corte", "motivo": "chegou ao abrigo (volta ao ponto, outro lugar)"},
 "fato": {"ids": ["moodle-nivel1-gratis"]},
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Fome Leve", "onde": "animacao", "ve": "ele come a lata"}, {"palavra": "mesmo peso", "onde": "modal", "ve": "CARGA IGUAL"}]},
 "termos": [{"termo": "Fome Leve", "explica": "são o primeiro nível", "mostra": "modal"}, {"termo": "Sede Leve", "explica": "são o primeiro nível", "mostra": "modal"}]}
```

### T4 · médio · segundo nível pesa na carga
| campo | decisão | motivo |
|---|---|---|
| fala | Só que no segundo nível de fome ou sede, você carrega menos peso. | médio |
| lugar | `cenario.acampamentoMata`*, ponto 3: banco de tronco (21,22), a 2 m da fogueira | lugar travado do nicho |
| luz | 22 h 28; noite fechada de outono, cinza-escura; fogueira acesa é a luz principal | V4; a mesma noite do 1º ao último quadro |
| roupa | jaqueta verde, camiseta clara, jeans e bota marrom; sem mochila e sem chapéu | mesmo momento e lugar (P20) |
| mão | `objeto.twigsbundle` na direita | carga leve na mão |
| animação | encosta o taco, levanta o feixe de gravetos em "carrega", devolve ao chão em "menos" (carrega menos) e pega o taco | ação do jogo |
| animais | nenhum bicho | vida sem disputar o olho |
| objetos | tronco, gravetos, fogueira, panela, fósforos | posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata |
| câmera | três quartos do alto, fogueira no centro | plano diferente do anterior |
| transição | corte: volta do abrigo para o fogo | volta do abrigo para o fogo |
| duração | 5,4 s | estimada; a voz real manda |
| som | `campfire` fogueira acesa no quadro; `zombierand2` dois zumbis saem da mata | som com causa na cena |
| modal | B · `Q.bloco` cel: SEGUNDO NÍVEL (`Status_Hunger` `Status_Thirst`) → CARGA ↓ (`Status_HeavyLoad`) em "peso" | entra na palavra |
| fato | carga-moodle | info-validada/ |

```tomada
{"fala": "Só que no segundo nível de fome ou sede, você carrega menos peso.",
 "lugar": "cenario.acampamentoMata:tronco",
 "hora": [22.46, 22.49],
 "acoes": [{"acao": "Loot:low", "palavra": "carrega", "alvo": "tronco@21,22", "pega": {"item": "Base.TwigsBundle", "mao": "R"}}, {"acao": "Loot:low", "palavra": "menos", "alvo": "tronco@21,22", "larga": {"item": "Base.TwigsBundle", "mao": "R", "onde": "no chão 21.4,22.2"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": null},
 "modais": [{"palavra": "peso", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "CAPACIDADE", "palavra": "carrega", "itens": [{"icone": "Status_HeavyLoad", "rotulo": "NÍVEL 2", "valor": "−1", "fato": "carga-moodle"}, {"icone": "Status_HeavyLoad", "rotulo": "NÍVEL 3", "valor": "−2", "fato": "carga-moodle"}]},
 "objetos": [{"id": "movel.crafted_02_58"}, {"id": "objeto.baseballbat"}, {"id": "objeto.twigsbundle"}, {"id": "modelo.campfirematerials", "estado": "acesa"}, {"id": "objeto.cookingpot"}, {"id": "objeto.matchbox"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "campfire", "causa": "fogueira acesa no quadro"}, {"id": "zombierand2", "causa": "dois zumbis saem da mata"}],
 "derivados": [],
 "entra_de": "corte, chega de outro ponto",
 "transicao": {"tipo": "corte", "motivo": "volta do abrigo para o fogo (volta ao ponto, outro lugar)"},
 "fato": {"ids": ["carga-moodle"]},
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "segundo", "onde": "modal", "ve": "os ícones no segundo nível"}, {"palavra": "peso", "onde": "modal", "ve": "CARGA ↓"}]},
 "termos": []}
```

### T5 · extra · sono e fôlego pesam na hora
| campo | decisão | motivo |
|---|---|---|
| fala | Mas fôlego e sono enfraquecem o golpe já no primeiro nível. O do sono é Sonolência. | extra |
| lugar | `cenario.acampamentoMata`*, ponto 1: fogueira (19.6,20.6), personagem em 17.8,21.2 | lugar travado do nicho |
| luz | 22 h 30; noite fechada de outono, cinza-escura; fogueira acesa é a luz principal | V4; a mesma noite do 1º ao último quadro |
| roupa | jaqueta verde, camiseta clara, jeans e bota marrom; sem mochila e sem chapéu | mesmo momento e lugar (P20) |
| mão | `objeto.baseballbat` na direita | item da ação |
| animação | puxa o ar em "fôlego"; golpe na andarilha em "golpe", ela só cambaleia e segue de pé; recua um passo; boceja em "Sonolência" | ação do jogo |
| animais | nenhum bicho | vida sem disputar o olho |
| objetos | fogueira, chaleira, banco, caneca, balde | posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata |
| câmera | médio de frente, rosto legível no bocejo | plano diferente do anterior |
| transição | corte: os dois que vinham chegaram ao fogo | os dois que vinham chegaram ao fogo |
| duração | 6,6 s | estimada; a voz real manda |
| som | `outofbreath` personagem puxa o ar; `batSwing` taco na descida do golpe; `zombiehit2` taco acerta a andarilha, que fica de pé; `campfire` fogueira acesa no quadro | som com causa na cena |
| modal | B · `Q.bloco` cel: Sem Fôlego (`Status_DifficultyBreathing`) + Sonolência (`Mood_Sleepy`) em "Sonolência" | entra na palavra |
| fato | combate-cansaco-dano, moodle-sono-limiar | info-validada/ |

```tomada
{"fala": "Mas fôlego e sono enfraquecem o golpe já no primeiro nível. O do sono é Sonolência.",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [22.5, 22.54],
 "acoes": [{"acao": "animacao.s_idle_heavybreathing_bat", "palavra": "fôlego", "alvo": "-"}, {"acao": "animacao.s_attackbat03_hit", "palavra": "golpe", "alvo": "zumbi.traje_hobbo_f"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "nível", "alvo": "zumbi.traje_hobbo_f"}, {"acao": "animacao.s_yawn", "palavra": "Sonolência", "alvo": "camera"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.traje_hobbo_f", "zumbi.traje_woodcut_m"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "Sonolência", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "TAMBÉM CONTA", "palavra": "enfraquecem", "itens": [{"icone": "Mood_Sleepy", "rotulo": "SONO E FÔLEGO", "valor": "PIORAM O TIRO", "fato": "combate-tiro-moodles"}, {"icone": "Mood_Sleepy", "rotulo": "SENTADO, SONO SOBE", "valor": "÷1,5", "fato": "sono-sobe-acordado"}]},
 "objetos": [{"id": "modelo.campfirematerials", "estado": "acesa"}, {"id": "objeto.kettle_copper"}, {"id": "movel.crafted_02_58"}, {"id": "objeto.mug_metal"}, {"id": "modelo.bucket"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "outofbreath", "causa": "personagem puxa o ar"}, {"id": "batSwing", "causa": "taco na descida do golpe"}, {"id": "zombiehit2", "causa": "taco acerta a andarilha, que fica de pé"}, {"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "corte, chega de outro ponto",
 "transicao": {"tipo": "corte", "motivo": "os dois que vinham chegaram ao fogo (volta ao ponto, outro lugar)"},
 "fato": {"ids": ["combate-cansaco-dano", "moodle-sono-limiar"]},
 "exemplo": {"tipo": "termo", "partes": [{"palavra": "fôlego", "onde": "animacao", "ve": "ele puxa o ar e o golpe não derruba"}, {"palavra": "Sonolência", "onde": "animacao", "ve": "ele boceja"}]},
 "termos": [{"termo": "Sonolência", "explica": "O do sono é Sonolência", "mostra": "modal"}]}
```

### T6 · extra · virada · sobra um quarto
| campo | decisão | motivo |
|---|---|---|
| fala | Cada um dos dois corta o golpe corpo a corpo pela metade. Juntos, sobra só um quarto. | extra |
| lugar | `cenario.acampamentoMata`*, ponto 1: fogueira (19.6,20.6), personagem em 17.8,21.2 | lugar travado do nicho |
| luz | 22 h 33; noite fechada de outono, cinza-escura; fogueira acesa é a luz principal | V4; a mesma noite do 1º ao último quadro |
| roupa | jaqueta verde, camiseta clara, jeans e bota marrom; sem mochila e sem chapéu | mesmo momento e lugar (P20) |
| mão | `objeto.baseballbat` na direita | item da ação |
| animação | golpe (segue de pé), 2º golpe (cambaleia), empurrão (cai), golpe no chão | ação do jogo |
| animais | nenhum bicho | vida sem disputar o olho |
| objetos | fogueira, banco, balde, caneca, chaleira | posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata |
| câmera | segue de lado, entre os dois | plano diferente do anterior |
| transição | corte: novo ataque | salto de tempo |
| duração | 6,8 s | estimada; a voz real manda |
| som | `zombierand3` a zumbi avança; `batSwing` taco no 1º golpe; `zombiehit1` 1º golpe, ela fica de pé; `batSwing` taco no 2º golpe; `zombiehit2` 2º golpe, ela cambaleia; `zombieimpact` empurrão derruba; `batSwing` taco na descida no chão; `zombiehit3` golpe no chão | som com causa na cena |
| modal | A · `Q.bloco` barra na mesma escala: INTEIRO em "golpe" · METADE em "metade" · UM QUARTO (vermelho) em "quarto" | entra na palavra |
| fato | combate-cansaco-dano | info-validada/ |

```tomada
{"fala": "Cada um dos dois corta o golpe corpo a corpo pela metade. Juntos, sobra só um quarto.",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [22.55, 22.58],
 "acoes": [{"acao": "animacao.s_attackbat01_hitb", "palavra": "golpe", "alvo": "zumbi.traje_ranger_f", "de": 0.4}, {"acao": "animacao.s_attackbat02_hit", "palavra": "metade", "alvo": "zumbi.traje_ranger_f"}, {"acao": "animacao.s_shove_bat", "palavra": "Juntos", "alvo": "zumbi.traje_ranger_f"}, {"acao": "animacao.s_attackfloorbat", "palavra": "quarto", "alvo": "zumbi.traje_ranger_f"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.traje_ranger_f"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "quarto", "numeros": [], "nivel": "A"}],
 "notas": {"titulo": "PIOR AINDA", "palavra": "Juntos", "itens": [{"icone": "Mood_Sleepy", "rotulo": "NÍVEL 2 + NÍVEL 2", "valor": "GOLPE ×0,04", "fato": "combate-cansaco-dano"}, {"icone": "Status_DifficultyBreathing", "rotulo": "ESFORÇO EXCESSIVO", "valor": "GOLPE ×0,1", "fato": "combate-cansaco-dano"}]},
 "objetos": [{"id": "modelo.campfirematerials", "estado": "acesa"}, {"id": "movel.crafted_02_58"}, {"id": "modelo.bucket"}, {"id": "objeto.mug_metal"}, {"id": "objeto.kettle_copper"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "zombierand3", "causa": "a zumbi avança"}, {"id": "batSwing", "causa": "taco no 1º golpe"}, {"id": "zombiehit1", "causa": "1º golpe, ela fica de pé"}, {"id": "batSwing", "causa": "taco no 2º golpe"}, {"id": "zombiehit2", "causa": "2º golpe, ela cambaleia"}, {"id": "zombieimpact", "causa": "empurrão derruba"}, {"id": "batSwing", "causa": "taco na descida no chão"}, {"id": "zombiehit3", "causa": "golpe no chão"}],
 "derivados": [{"numero": "1/4", "motivo": "0,5 × 0,5 = 0,25 (Sem Fôlego × Sonolência)"}],
 "entra_de": "corte, a luta vem de outro momento",
 "transicao": {"tipo": "corte", "motivo": "novo ataque, outro momento"},
 "fato": {"ids": ["combate-cansaco-dano"]},
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "golpe", "onde": "animacao", "ve": "o taco acerta e a zumbi segue de pé"}, {"palavra": "quarto", "onde": "modal", "ve": "a barra cai para UM QUARTO"}]},
 "termos": []}
```

### T7 · convite · o próximo da série
| campo | decisão | motivo |
|---|---|---|
| fala | Segue o Manual: no próximo, o que decide entre arranhão e mordida. | convite |
| lugar | `cenario.acampamentoMata`*, ponto 1: fogueira (19.6,20.6), personagem em 17.8,21.2 | lugar travado do nicho |
| luz | 22 h 35; noite fechada de outono, cinza-escura; fogueira acesa é a luz principal | V4; a mesma noite do 1º ao último quadro |
| roupa | jaqueta verde, camiseta clara, jeans e bota marrom; sem mochila e sem chapéu | mesmo momento e lugar (P20) |
| mão | vazia | o taco fica fora: não há luta nesta tomada |
| animação | com o taco na mão, examina o próprio antebraço em "arranhão" (`MedicalCheck`), sem ferida à vista | ação do jogo |
| animais | nenhum bicho | vida sem disputar o olho |
| objetos | fogueira, chaleira, banco, caneca | posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata |
| câmera | do alto, ele entre os corpos e o fogo | plano diferente do anterior |
| transição | corte: a luta acabou e o taco ficou guardado | salto de tempo |
| duração | 5,0 s | estimada; a voz real manda |
| som | `outofbreath` personagem puxa o ar depois da luta; `campfire` fogueira acesa no quadro | som com causa na cena |
| modal | B · `Q.bloco` frase em "próximo": ANTES QUE SEJA TARDE / ARRANHÃO OU MORDIDA? (até 3 s, sem botão de seguir) | entra na palavra |
| fato | nenhum: sem dado novo | info-validada/ |

```tomada
{"fala": "Segue o Manual: no próximo, o que decide entre arranhão e mordida.",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [22.59, 22.62],
 "acoes": [{"acao": "MedicalCheck", "palavra": "arranhão", "alvo": "-"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "zumbi.traje_ranger_f", "zumbi.05"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": null},
 "modais": [{"palavra": "próximo", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "EMPURRÃO", "palavra": "Segue", "itens": [{"icone": "Status_DifficultyBreathing", "rotulo": "CHANCE DE DERRUBAR", "valor": "−5 POR NÍVEL DE FÔLEGO", "fato": "combate-empurrao-derrubar"}, {"icone": "", "rotulo": "TECLA", "valor": "ESPAÇO", "fato": "combate-empurrao"}]},
 "objetos": [{"id": "modelo.campfirematerials", "estado": "acesa"}, {"id": "objeto.kettle_copper"}, {"id": "movel.crafted_02_58"}, {"id": "objeto.mug_metal"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "outofbreath", "causa": "personagem puxa o ar depois da luta"}, {"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "corte, depois de guardar o taco",
 "transicao": {"tipo": "corte", "motivo": "a luta acabou; guardou o taco"},
 "fato": {"ids": []},
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "mordida", "onde": "modal", "ve": "ANTES QUE SEJA TARDE: arranhão ou mordida?"}]},
 "termos": []}
```

### T8 · solução · o sono
| campo | decisão | motivo |
|---|---|---|
| fala | Agora, como resolver. O sono só sai dormindo. Uma cama confortável dá o melhor resultado. | solução |
| lugar | `cenario.acampamentoMata`*, ponto 2: cama de campanha do abrigo (13,16) | lugar travado do nicho |
| luz | 22 h 38; noite fechada de outono, cinza-escura; lampião aceso na mesa, a menos de 3 m | V4; a mesma noite do 1º ao último quadro |
| roupa | jaqueta verde, camiseta clara, jeans e bota marrom; sem mochila e sem chapéu | mesmo momento e lugar (P20) |
| mão | vazia | o taco fica fora: não há luta nesta tomada |
| animação | anda para a cama, para e boceja, senta na beirada | ação do jogo |
| animais | `animal.raccoon` ao fundo, perto do fogo | vida sem disputar o olho |
| objetos | cama de campanha, mesa, lampião, livro | posições do mapa |
| chão | tábuas largas do abrigo, pele de veado ao lado | vida da mata |
| câmera | segue de lado e termina com a cama inteira | plano diferente do anterior |
| transição | corte: a luta acabou; foi até o abrigo | a luta acabou; foi até o abrigo |
| duração | 6,4 s | estimada; a voz real manda |
| som | nenhum: só o ambiente do lugar | som com causa na cena |
| modal | B · `Q.bloco` cel: Sonolência (`Mood_Sleepy`) → SÓ DORMINDO em "dormindo" | entra na palavra |
| fato | sono-descanso | info-validada/ |

```tomada
{"fala": "Agora, como resolver. O sono só sai dormindo. Uma cama confortável dá o melhor resultado.",
 "lugar": "cenario.acampamentoMata:cama-abrigo",
 "hora": [22.63, 22.66],
 "acoes": [{"acao": "animacao.s_walk", "palavra": "resolver", "alvo": "cama@13,16"}, {"acao": "animacao.s_yawn", "palavra": "sono", "alvo": "camera"}, {"acao": "animacao.s_satchairin", "palavra": "cama", "alvo": "cama@13,16"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.raccoon"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "dormindo", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "ANTES DE DEITAR", "palavra": "cama", "itens": [{"icone": "Mood_Sleepy", "rotulo": "ZUMBI PERTO", "valor": "NÃO DEIXA DORMIR", "fato": "sono-bloqueio"}, {"icone": "Mood_Sleepy", "rotulo": "DORMINDO, JOGANDO SOZINHO", "valor": "VIDA 10×", "fato": "sono-cura"}]},
 "objetos": ["movel.furniture_bedding_01_57", {"id": "movel.carpentry_01_61"}, {"id": "objeto.lantern_hurricane", "estado": "aceso"}, {"id": "objeto.w_book"}],
 "fontes": [{"id": "lampiao", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [],
 "derivados": [],
 "entra_de": "corte, chega de outro ponto",
 "transicao": {"tipo": "corte", "motivo": "a luta acabou; foi até o abrigo"},
 "fato": {"ids": ["sono-descanso"]},
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "dormindo", "onde": "modal", "ve": "SÓ DORMINDO"}, {"palavra": "cama", "onde": "cena", "ve": "a cama de campanha do abrigo", "id": "movel.furniture_bedding_01_57"}]},
 "termos": []}
```

### T9 · solução · o fôlego
| campo | decisão | motivo |
|---|---|---|
| fala | Para o fôlego, pare de lutar. Em pé, ele volta devagar. Sentado no chão ou num banco, volta cinco vezes mais rápido. | solução |
| lugar | `cenario.acampamentoMata`*, ponto 3: banco de tronco (21,22), a 2 m da fogueira | lugar travado do nicho |
| luz | 22 h 40; noite fechada de outono, cinza-escura; fogueira acesa é a luz principal | V4; a mesma noite do 1º ao último quadro |
| roupa | jaqueta verde, camiseta clara, jeans e bota marrom; sem mochila e sem chapéu | mesmo momento e lugar (P20) |
| mão | vazia | o taco fica fora: não há luta nesta tomada |
| animação | chega ao tronco, encosta o taco, puxa o ar em pé, senta no chão e esquenta as mãos | ação do jogo |
| animais | `animal.raccoon` longe, farejando | vida sem disputar o olho |
| objetos | tronco, taco, gravetos, fogueira, panela | posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata |
| câmera | médio de lado, baixo, corpo inteiro sentando | plano diferente do anterior |
| transição | corte: voltou do abrigo para o fogo | voltou do abrigo para o fogo |
| duração | 8,8 s | estimada; a voz real manda |
| som | `outofbreath` personagem em pé puxa o ar; `sigh` personagem senta e solta o ar; `campfire` fogueira acesa no quadro | som com causa na cena |
| modal | B · `Q.bloco` muda: EM PÉ, DEVAGAR, em "pé" → SENTADO, 5×, em "cinco" | entra na palavra |
| fato | folego-sentado | info-validada/ |

```tomada
{"fala": "Para o fôlego, pare de lutar. Em pé, ele volta devagar. Sentado no chão ou num banco, volta cinco vezes mais rápido.",
 "lugar": "cenario.acampamentoMata:tronco",
 "hora": [22.67, 22.71],
 "acoes": [{"acao": "animacao.s_walk", "palavra": "fôlego", "alvo": "tronco@21,22"}, {"acao": "animacao.s_breath", "palavra": "pé", "alvo": "-"}, {"acao": "animacao.s_sitground_in", "palavra": "Sentado", "alvo": "-"}, {"acao": "animacao.s_sitground_warmhands", "palavra": "cinco", "alvo": "fogueira@19.6,20.6"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.raccoon"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "cinco", "numeros": ["5"], "nivel": "B"}],
 "notas": {"titulo": "ATENÇÃO AO SONO", "palavra": "devagar", "itens": [{"icone": "Mood_Sleepy", "rotulo": "COM SONO", "valor": "FÔLEGO VOLTA MENOS", "fato": "folego-sentado"}, {"icone": "Status_HeavyLoad", "rotulo": "SOBRECARGA ALTA", "valor": "SENTAR INTERROMPE O DANO", "fato": "carga-dano"}]},
 "objetos": [{"id": "movel.crafted_02_58"}, {"id": "objeto.baseballbat"}, {"id": "objeto.twigsbundle"}, {"id": "modelo.campfirematerials", "estado": "acesa"}, {"id": "objeto.cookingpot"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "outofbreath", "causa": "personagem em pé puxa o ar"}, {"id": "sigh", "causa": "personagem senta e solta o ar"}, {"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "corte, chega de outro ponto",
 "transicao": {"tipo": "corte", "motivo": "voltou do abrigo para o fogo"},
 "fato": {"ids": ["folego-sentado"]},
 "exemplo": {"tipo": "antes-depois", "partes": [{"palavra": "pé", "onde": "animacao", "ve": "ele puxa o ar em pé"}, {"palavra": "cinco", "onde": "modal", "ve": "SENTADO: 5×"}]},
 "termos": []}
```

### T10 · fecho · a regra
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: coma e beba no primeiro ícone. Sem fôlego, descanse. Com sono, durma antes do golpe. | fecho |
| lugar | `cenario.acampamentoMata`*, ponto 3: banco de tronco (21,22), a 2 m da fogueira | lugar travado do nicho |
| luz | 22 h 43; noite fechada de outono, cinza-escura; fogueira acesa é a luz principal | V4; a mesma noite do 1º ao último quadro |
| roupa | jaqueta verde, camiseta clara, jeans e bota marrom; sem mochila e sem chapéu | mesmo momento e lugar (P20) |
| mão | o `objeto.baseballbat` fica encostado no tronco; ele pega no fim | item da ação |
| animação | sentado, esfrega as mãos; levanta descansado, pega o taco e volta para o lado do fogo | ação do jogo |
| animais | nenhum bicho | vida sem disputar o olho |
| objetos | tronco, taco, fogueira, panela, gravetos | posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata |
| câmera | segue: sentado, levanta e anda até o ponto da T0 | plano diferente do anterior |
| transição | mistura: continua a ação | ação contínua |
| duração | 6,6 s | estimada; a voz real manda |
| som | `campfire` fogueira acesa no quadro | som com causa na cena |
| modal | B · `Q.bloco` lista: COMA E BEBA em "ícone" · SEM FÔLEGO, DESCANSE · COM SONO, DURMA em "descanse" | entra na palavra |
| fato | nenhum: sem dado novo | info-validada/ |

```tomada
{"fala": "Resumindo: coma e beba no primeiro ícone. Sem fôlego, descanse. Com sono, durma antes do golpe.",
 "lugar": "cenario.acampamentoMata:tronco",
 "hora": [22.72, 22.75],
 "acoes": [{"acao": "animacao.s_sitground_rubhands", "palavra": "Resumindo", "alvo": "fogueira@19.6,20.6"}, {"acao": "animacao.s_sitground_out", "palavra": "descanse", "alvo": "-"}, {"acao": "Loot:low", "palavra": "golpe", "alvo": "tronco@21,22", "pega": {"item": "Base.BaseballBat", "mao": "R"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "descanse", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "CRÍTICO", "palavra": "descanse", "itens": [{"icone": "Status_DifficultyBreathing", "rotulo": "SEM FÔLEGO", "valor": "−5 DE CHANCE", "fato": "combate-critico-chance"}, {"icone": "Status_HeavyLoad", "rotulo": "CARGA PESADA", "valor": "−5 DE CHANCE", "fato": "combate-critico-chance"}]},
 "objetos": [{"id": "movel.crafted_02_58"}, {"id": "objeto.baseballbat"}, {"id": "modelo.campfirematerials", "estado": "acesa"}, {"id": "objeto.cookingpot"}, {"id": "objeto.twigsbundle"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "T9.fim",
 "transicao": {"tipo": "mistura", "motivo": "ação contínua"},
 "fato": {"ids": []},
 "exemplo": {"tipo": "recap", "partes": [{"palavra": "ícone", "onde": "modal", "ve": "COMA E BEBA"}, {"palavra": "descanse", "onde": "animacao", "ve": "ele descansa junto ao fogo e só então levanta"}]},
 "termos": []}
```

### T11 · fecho · volta ao 1º quadro
| campo | decisão | motivo |
|---|---|---|
| fala | E na sua última luta, qual ícone estava aceso? | fecho |
| lugar | `cenario.acampamentoMata`*, ponto 1: fogueira (19.6,20.6), personagem em 17.8,21.2 | lugar travado do nicho |
| luz | 22 h 46; noite fechada de outono, cinza-escura; fogueira acesa é a luz principal | V4; a mesma noite do 1º ao último quadro |
| roupa | jaqueta verde, camiseta clara, jeans e bota marrom; sem mochila e sem chapéu | mesmo momento e lugar (P20) |
| mão | `objeto.baseballbat` na direita | item da ação |
| animação | o `zumbi.05` que caiu volta de pé; ele arma o taco; o último golpe começa antes e termina, no último quadro, no ponto 0,4 do clipe (a pose do quadro 0): mesmo lugar, pose, câmera e ícone aceso, sem subir nem acenar | ação do jogo |
| animais | nenhum bicho | vida sem disputar o olho |
| objetos | fogueira atrás, chaleira, caneca e banco (como na T0) | posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata |
| câmera | perto, o mesmo enquadramento da T0 | loop (G6) |
| transição | corte: novo ataque | salto de tempo |
| duração | 4,0 s | estimada; a voz real manda |
| som | `zombierand2` o zumbi volta a se aproximar; `batSwing` taco armando o golpe da T0; `campfire` fogueira acesa no quadro | som com causa na cena |
| modal | sem modal: pergunta, tela como no quadro 0 | sem dado na fala |
| fato | nenhum: sem dado novo | info-validada/ |

```tomada
{"fala": "E na sua última luta, qual ícone estava aceso?",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [22.76, 22.79],
 "acoes": [{"acao": "animacao.s_walkbwdaimbat", "palavra": "luta", "alvo": "zumbi.05"}, {"acao": "animacao.s_attackbat01_hitb", "palavra": "aceso", "alvo": "zumbi.05", "de": 0.4}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.05"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [],
 "notas": {"titulo": "OUTRO QUE CORTA", "palavra": "ícone", "itens": [{"icone": "Mood_Panicked", "rotulo": "PÂNICO NÍVEL 2", "valor": "−0,2 NO GOLPE", "fato": "combate-panico-dano"}, {"icone": "Mood_Stressed", "rotulo": "ESTRESSE NÍVEL 2", "valor": "−0,2 NO GOLPE", "fato": "combate-panico-dano"}]},
 "objetos": [{"id": "modelo.campfirematerials", "estado": "acesa"}, {"id": "objeto.kettle_copper"}, {"id": "objeto.mug_metal"}, {"id": "movel.crafted_02_58"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "zombierand2", "causa": "o zumbi volta a se aproximar"}, {"id": "batSwing", "causa": "taco armando o golpe da T0"}, {"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "corte, a luta vem de outro momento",
 "transicao": {"tipo": "corte", "motivo": "novo ataque, outro momento"},
 "fato": {"ids": []},
 "exemplo": "nenhum: pergunta final; a imagem volta ao 1º quadro",
 "termos": [],
 "sem_modal": "sem modal: pergunta, tela como no quadro 0"}
```

## Animação (plano por tomada)

Vale em toda tomada (regras T25 a T27):
- Toda animação tem causa e efeito: algo acontece, ele reage, algo muda.
- Golpe: taco arma, acerta, zumbi reage no mesmo quadro, com o som junto.
- Corpo que anda usa clipe de andar (pé não escorrega).
- Proibido: clipe que dobra o corpo (`s_bitedefend_bat`), item ou mão no rosto, textura ou roupa furando, atravessar zumbi ou móvel, ficar parado sem motivo, ficha em cima do personagem.
- Último quadro volta à pose e à câmera do quadro 0 (loop).

| T | o que acontece (causa → efeito) | não pode acontecer |
|---|---|---|
| T0 | guarda, golpe 1, zumbi cambaleia e não cai, ele recua, golpe 2, zumbi segue de pé | zumbi cair; taco na frente do rosto |
| T1 | empurrão derruba o zumbi vivo, ele recua e puxa o ar | puxar o ar antes do esforço; zumbi levantar sozinho |
| T2 | anda do fogo até o abrigo; zumbi só ao longe | deslizar; atravessar tronco ou mesa |
| T3 | pega a lata, come, pega a garrafa, bebe e devolve | item aparecer na mão sem a mão chegar nele |
| T4 | abaixa, levanta os gravetos e devolve | gravetos flutuando ou duplicados |
| T5 | ofega, golpeia, zumbi fica de pé, ele recua e boceja | bocejar com o zumbi colado |
| T6 | golpe, golpe, empurrão derruba, golpe no chão | acertar o ar; golpe no chão antes de o zumbi cair |
| T7 | luta acabou, examina o antebraço | zumbi de pé por perto |
| T8 | anda até a cama, boceja e senta | sentar no ar ou atravessar a cama |
| T9 | encosta o taco, respira em pé, senta e esquenta as mãos | taco sumir da mão sem ser pousado |
| T10 | esfrega as mãos, levanta, pega o taco e volta | levantar aos trancos |
| T11 | zumbi volta andando e ele arma o golpe do começo | corte com salto de posição |

### Conferir no render (ainda acontece hoje)
- Taco e mão passam perto do rosto em T0, T1, T4, T5, T6, T10 e T11.
- Quadril e cabeça dão trancos em T3, T4, T5, T6, T9 e T10.
- Fica de costas na palavra-chave em T2 e T6.
- Salto no corte em T6, T7 e T11; plano repetido em T10 e T11.

## Voz (ElevenLabs)
Um parágrafo por degrau; pausa de 1,2 s entre parágrafos e 0,8 s dentro.

[curioso] Esse ícone rouba metade do seu golpe.

[calmo] Ele se chama Sem Fôlego. É um moodle: um aviso de como o personagem está.
A fome só vira ícone depois de um tempo sem comer. Ela tem quatro níveis.
Fome Leve e Sede Leve são o primeiro nível. Nele, você carrega o mesmo peso. Coma e beba logo.
Só que no segundo nível de fome ou sede, você carrega menos peso.

[sério] Mas fôlego e sono enfraquecem o golpe já no primeiro nível. O do sono é Sonolência.
Cada um dos dois corta o golpe corpo a corpo pela metade. Juntos, sobra só um quarto.

[calmo] Segue o Manual: no próximo, o que decide entre arranhão e mordida.

[confiante] Agora, como resolver. O sono só sai dormindo. Uma cama confortável dá o melhor resultado.
Para o fôlego, pare de lutar. Em pé, ele volta devagar. Sentado no chão ou num banco, volta cinco vezes mais rápido.

[animado] Resumindo: coma e beba no primeiro ícone. Sem fôlego, descanse. Com sono, durma antes do golpe.
E na sua última luta, qual ícone estava aceso?

## Ideias para outros vídeos
- Exaustão: no último nível do fôlego o golpe fica com 5% da força.
- Sobrecarga: com carga demais, o fôlego e a vida sofrem.
- Garrafa no inventário: o personagem bebe sozinho (`peso-agua-auto`).

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- `cenario.acampamentoMata`, móveis e sons sem aprovação na Central.
- Ícone do fôlego é `Status_DifficultyBreathing` (os EP08, EP20 e EP23 usaram outro).
- Montagem: o último quadro tem de repetir o quadro 0 (pose, câmera, zumbi e ícone); T3, T5 e T9 têm ações curtas em sequência (medir com a voz).
