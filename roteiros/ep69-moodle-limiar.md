---
ep: 69
tema: Quando cada moodle aparece e o que ele já está custando
responsavel: bruno
status: validado
nicho: Mata e sobrevivência
build: B42.22
fatos: [moodle-fome-limiar, agua-sede-limiar, moodle-folego-limiar, moodle-sono-limiar, fome-tempo-moodle, agua-tempo-moodle, moodle-nivel1-gratis, carga-moodle, sono-cura, combate-cansaco-dano, folego-sentado, sono-descanso]
luz: fim do anoitecer → noite fechada de outono na mata (20 h 36 → 23 h 07); fogueira do mapa na fogueira e no tronco, lampião aceso na mesa do abrigo
estacao: outono
acao: Eat:can, Drink e SatChair (comer, beber e descansar)
destaque: nível A em T0 (força do golpe INTEIRA → METADE, vermelho) e T8 (inteiro · metade · um quarto, vermelho)
variacoes: objeto.canopen, objeto.waterbottle, objeto.twigsbundle, objeto.lantern_hurricane
tomadas: aguardando — revisor-roteiro SEM ACHADO em 22/12 (12 tomadas, T0–T11); falta conferir_roteiro.py, que roda com o cfg
---

# EP69 — Dois ícones chegam tarde · ROTEIRO v1

**Gancho:** "Esse ícone acabou de acender, e o seu golpe já perdeu metade da força."
**Virada (capa):** DOIS ÍCONES, UM QUARTO DO GOLPE
**Regra prática:** com fome ou sede, resolva no primeiro ícone; sem fôlego ou com sono, descanse antes de lutar.
**Duração:** 168 palavras ÷ 2,6 ≈ 65 s de voz; com pausas, abertura de 2 s e cauda, ≈ 78 s; 12 tomadas (T0–T11).
**Moodles do vídeo (4):** fome, sede, sono e fôlego.

## Por que este ângulo
- **Novo:** o limiar de cada ícone e o que ele já cobra. Fome e sede avisam antes de cobrar; fôlego e sono cobram no mesmo instante em que acendem.
- **Já dito e fica fora:** EP20 (os quatro nomes do sono, cadeira só dá fôlego, onde dormir, remédios) · EP22 (Distensão Muscular) · EP24 (pânico, estresse e mira) · EP25 (tédio e tristeza) · EP26 (fome × calorias, peso). Do EP20 volta só "sono, só dormindo", agora ligado ao dano.
- **Dado nunca usado no canal:** `combate-cansaco-dano` (metade por nível de fôlego e metade por nível de sono).

## Curva de retenção
Segundos estimados (palavras ÷ 2,6 + pausas); refazer com os tempos da voz.

| s | T | o que prende |
|---|---|---|
| 2,0 | T0 | **gancho**: o ícone acende e o golpe sai fraco |
| 8,6 | T1 | o nome da coisa: moodle |
| 15,2 | T2 | **laço**: existe um limite antes do ícone |
| 19,8 | T3 | os quatro moodles, 4 níveis em cada |
| 26,0 | T4 | 1º ícone de fome sai de graça |
| 34,9 | T5 | sede: mesmo aviso de graça |
| 41,1 | T6 | o que o 2º ícone cobra |
| 48,0 | T7 | **re-gancho**: dois não perdoam |
| 53,4 | T8 | **virada**: metade da metade |
| 60,0 | T9 | a solução: sentar |
| 65,8 | T10 | regra para levar |
| 73,2 | T11 | comentário e envio |

## Identidade
| ponto | decisão |
|---|---|
| paleta | azul (cor do episódio) só no filete e nos títulos das modais; no quadro, noite cinza-escura e o laranja da fogueira e do lampião |
| luz | uma fonte quente por lugar; sombra longa vinda do fogo; neblina leve do mapa |
| câmera | baixa e próxima, à altura de quem está sentado; do alto só na T0, na T6 e no fim |
| ação | comer, beber, sentar; luta curta no começo e na virada |
| objeto-símbolo | o ícone do moodle no canto, sempre com o fundo do jogo (`H.moodle`) |
| acessório | nenhum: roupa fixa; na mão, taco, lata, garrafa ou gravetos |
| difere do vizinho | EP68 é manhã clara na fazenda; EP70 é tarde de verão na rua. Aqui é noite, um lugar pequeno e quieto, e quase sem luta |

## Elenco do catálogo
Conferido em 22/12 com `catalogo_aviso.py --aprovados`. `*` = não aprovado na Central.

| tipo | id | aprovado? | função |
|---|---|---|---|
| cenário | `cenario.acampamentoMata`* | não | mapa do Sandbox, 3 pontos |
| objeto | `modelo.campfirematerials` + `efeito.fire` + `efeito.luz_fogueira` | sim | fogueira acesa |
| objeto | `objeto.lantern_hurricane` + `efeito.luz_lampiao` | sim | luz da mesa |
| objeto | `objeto.canopen` (Lata de Feijão (Aberta)) | sim | comer; entra na mesa (não está no mapa) |
| objeto | `objeto.waterbottle` | sim | beber; já está na mesa |
| objeto | `objeto.baseballbat` | sim | golpe; entra na mão (não está no mapa) |
| objeto | `objeto.twigsbundle`, `objeto.matchbox`, `objeto.cookingpot`, `objeto.kettle_copper`, `objeto.mug_metal`, `modelo.bucket`, `objeto.w_book` | sim | vida do acampamento, posições do mapa |
| móvel | `movel.crafted_02_58`* (Banco de Tronco), `movel.carpentry_01_61`* (Mesa Artesanal de Baixa Qualidade), `movel.carpentry_01_40`* (Cadeira Artesanal de Baixa Qualidade) | não | assento e mesa do mapa |
| animação | `s_attackbat`, `s_attackbat01_hitb`, `s_idle_heavybreathing_bat`, `s_breath`, `s_yawn`, `s_walkslow_bat`, `s_walkbat`, `s_walkbwdaimbat`, `s_eatcan`, `s_drink`, `s_lootmid`, `s_lootlow`, `s_satchairin`, `s_satchair`, `s_satchairout` | sim | ações |
| animação | `s_emotewipebrow`, `s_emoteshrug`, `s_emotewavehi` | sim | reações na palavra |
| zumbi | `zumbi.05` (moletom vermelho); clipes `z_walk`, `z_walk3`, `z_hitleft`, `z_hit` | sim | leva o golpe e fica de pé |
| bicho | `animal.raccoon` | sim | fundo da T11 |
| som | golpe, zumbi, fogueira, comer, beber, respirar (ids nas fichas)* | não (nenhum som está aprovado na Central) | um por causa |

## Modais
Todas pelo kit `H.modal` (`Q.bloco` com `cel`, `barra` ou `frase`) e o ícone do HUD por `H.moodle`. Ícones pela tabela do código (`MoodleTextureSet`).

| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| 0 | metade | `Q.bloco` cel + `H.moodle` | FORÇA DO GOLPE: INTEIRA → METADE | `Status_DifficultyBreathing` | vermelho | A |
| 1 | moodle | `Q.bloco` frase | duas linhas: MOODLE / COMO SEU PERSONAGEM ESTÁ | `Status_DifficultyBreathing` | azul | B |
| 2 | limite | `Q.bloco` barra | a barra chega à marca, o ícone acende | `Status_Hunger` | âmbar | B |
| 3 | Fome, sede, sono, fôlego, quatro | `Q.bloco` cel ×4 | FOME · SEDE · SONO · FÔLEGO; 4 NÍVEIS | os quatro | azul | B |
| 4 | cinco | `Q.bloco` cel | Fome Leve ≈ 5 H → TIRA: NADA | `Status_Hunger` | verde | B |
| 5 | quatro | `Q.bloco` cel | Sede Leve ≈ 4 H → TIRA: NADA | `Status_Thirst` | verde | B |
| 6 | peso, cura | `Q.bloco` cel | SEGUNDO NÍVEL: CARGA ↓ · CURA ↓ | `Status_HeavyLoad`, `Status_InjuredMinor` | âmbar | B |
| 7 | Fôlego, Sonolência | `Q.bloco` cel | Sem Fôlego + Sonolência | `Status_DifficultyBreathing`, `Mood_Sleepy` | vermelho | B |
| 8 | golpe, metade, quarto | `Q.bloco` barra | INTEIRO · METADE · UM QUARTO, mesma escala | os dois | vermelho | A |
| 9 | cinco, dormindo | `Q.bloco` cel ×2 + `Q.conta` | SENTADO 5× MAIS RÁPIDO · SÓ DORMINDO | `Status_DifficultyBreathing`, `Mood_Sleepy` | verde | B |
| 10 | ícone, descanse | `Q.bloco` cel | COMA E BEBA · DESCANSE | os quatro | verde | B |
| 11 | sem modal | | | | | |

## Capa
- **Título:** SEU GOLPE JÁ / CAIU PRA METADE (linha 1 bege, linha 2 `#7BE0AD`, grupo RELÓGIO, proposta que aguarda o ok do Jose).
- **Pose:** curvado, ofegante, taco baixo na direita, fogueira atrás.
- **Ícones:** `Status_DifficultyBreathing` e `Mood_Sleepy` grandes, com o fundo do jogo. **Chip:** OS DOIS: 1/4.
- **Linha-base:** arco de sol com marcas de hora, a última do grupo, já no lado da noite.

## Decupagem
O bloco `tomada` manda; a tabela explica. Ações sem chave em `acao-clipe.json` (golpe, reação, bocejo) usam o clipe aprovado `animacao.*`. `*` = id ainda não aprovado na Central.

### T0 · gancho · o golpe que saiu fraco
| campo | decisão | motivo |
|---|---|---|
| fala | Esse ícone acabou de acender, e o seu golpe já perdeu metade da força. | perda concreta no 1º segundo; o que é o ícone fica aberto até a T1 |
| lugar | `cenario.acampamentoMata`*, ponto 1: fogueira (19.6,20.6), personagem em 17.8,21.2 (1,9 m do fogo) | lugar e assunto no mesmo quadro |
| luz | 20 h 36; anoitecer no fim, resto de tom avermelhado, escurecendo; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita | o golpe é o assunto |
| animação | `animacao.s_attackbat`; `animacao.s_idle_heavybreathing_bat` · zumbi: `animacao.z_walk` → `animacao.z_hitleft` (não cai) | golpe do jogo que não derruba, depois a falta de ar |
| animais | nenhum bicho; `zumbi.05` (moletom vermelho) chega andando da borda oeste | um só zumbi: o foco é o golpe |
| objetos | `modelo.campfirematerials` (19.6,20.6); `objeto.kettle_copper` (18.9,20.2); `objeto.mug_metal` (18.4,21.7); `movel.crafted_02_58`* (18,19) | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | abre do alto com o zumbi entrando pela esquerda; desce até o médio no golpe | lugar antes da ação (C5) |
| transição | corte (da abertura) | lugar novo |
| duração | 5,4 s | 14 palavras ÷ 2,6 |
| som | `som.zumbis_zombierand1_wav`* zumbi.05 chega andando; `som.combate_batswing_wav`* taco na descida do s_attackbat; `som.zumbis_zombiehit1_wav`* taco acerta o zumbi; `som.ambiente_e_clima_campfire_wav`* fogueira acesa no quadro | som no quadro da ação |
| modal | A · `Q.bloco` cel: FORÇA DO GOLPE, INTEIRA → METADE, ícone `Status_DifficultyBreathing`; `H.moodle` do ícone no canto em "ícone" | a perda na tela, vermelho |
| fato | combate-cansaco-dano, moodle-folego-limiar | Sem Fôlego (nível 1) = × 0,5 |

```tomada
{"fala": "Esse ícone acabou de acender, e o seu golpe já perdeu metade da força.",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [20.6, 20.64],
 "acoes": [{"acao": "animacao.s_attackbat", "de": 0.45, "palavra": "golpe", "alvo": "zumbi.05"}, {"acao": "animacao.s_idle_heavybreathing_bat", "palavra": "força", "alvo": "-"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.05"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto-desce", "excecao": "vista do alto até 1,5 s (C5)"},
 "modais": [{"palavra": "metade", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "objeto.kettle_copper", "onde": "18.9,20.2"}, {"id": "objeto.mug_metal", "onde": "18.4,21.7"}, {"id": "movel.crafted_02_58", "onde": "18,19"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "zombierand1", "causa": "zumbi.05 chega andando"}, {"id": "batSwing", "causa": "taco na descida do s_attackbat"}, {"id": "zombiehit1", "causa": "taco acerta o zumbi"}, {"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "abertura"}
```

### T1 · fácil · o que é um moodle
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro, o básico: esse ícone é um moodle. Ele mostra como o seu personagem está. | termo do jogo explicado na 1ª vez |
| lugar | `cenario.acampamentoMata`*, ponto 1: fogueira (19.6,20.6), personagem em 17.8,21.2 (1,9 m do fogo) | mesmo lugar, o zumbi recuou para fora do quadro |
| luz | 20 h 41; anoitecer no fim, resto de tom avermelhado, escurecendo; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita | o golpe é o assunto |
| animação | `animacao.s_breath`; `animacao.s_emotewipebrow` | recupera o ar e limpa a testa: o estado visto no corpo |
| animais | nenhum: o assunto é o personagem | nada disputa o olho |
| objetos | `modelo.campfirematerials` (19.6,20.6); `objeto.cookingpot` (20.4,21.1); `objeto.twigsbundle` (21.4,22.2); `movel.crafted_02_58`* (21,22) | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | no peito, de frente, ícone do moodle ao lado do rosto | o rosto e o ícone juntos |
| transição | corte | alguns minutos depois, zumbi longe |
| duração | 5,8 s | 15 palavras ÷ 2,6 |
| som | `som.personagem_male_outofbreath_01_wav`* personagem ofegante no s_breath; `som.ambiente_e_clima_campfire_wav`* fogueira acesa no quadro | som no quadro da ação |
| modal | B · `Q.bloco` frase em duas linhas: MOODLE / COMO SEU PERSONAGEM ESTÁ; ícone `Status_DifficultyBreathing` com o nome "Sem Fôlego" | nome e ícone do jogo |
| fato | moodle-folego-limiar | nome do nível 1: Sem Fôlego |

```tomada
{"fala": "Primeiro, o básico: esse ícone é um moodle. Ele mostra como o seu personagem está.",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [20.69, 20.73],
 "acoes": [{"acao": "animacao.s_breath", "alvo": "-"}, {"acao": "animacao.s_emotewipebrow", "palavra": "personagem", "alvo": "camera"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "moodle", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "objeto.cookingpot", "onde": "20.4,21.1"}, {"id": "objeto.twigsbundle", "onde": "21.4,22.2"}, {"id": "movel.crafted_02_58", "onde": "21,22"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "outofbreath", "causa": "personagem ofegante no s_breath"}, {"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "corte"}
```

### T2 · fácil · só acende no limite
| campo | decisão | motivo |
|---|---|---|
| fala | Ele só acende quando o problema passa de um limite. | a ideia do vídeo: limiar |
| lugar | `cenario.acampamentoMata`*, ponto 1, lado do banco de tronco (18,19), 2,3 m da fogueira | outro lado do fogo |
| luz | 20 h 49; anoitecer no fim, resto de tom avermelhado, escurecendo; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita, que ele encosta no tronco | libera as mãos para comer e beber |
| animação | `animacao.s_walkslow_bat`; `Loot:low` | larga o taco antes de descansar |
| animais | nenhum: o assunto é o personagem | nada disputa o olho |
| objetos | `movel.crafted_02_58`* (18,19); `modelo.bucket` (18.6,18.3); `modelo.campfirematerials` (19.6,20.6); `objeto.kettle_copper` (18.9,20.2) | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | de lado, na altura do peito, acompanha os passos até o tronco | rota longa na horizontal da tela |
| transição | deslocamento | anda da fogueira ao tronco |
| duração | 3,8 s | 10 palavras ÷ 2,6 |
| som | `som.ambiente_e_clima_campfire_wav`* fogueira acesa no quadro | som no quadro da ação |
| modal | B · `Q.bloco` barra: LIMITE; a barra enche até a marca e só então o ícone acende | barra sem número: mostra a ideia do limiar |
| fato | moodle-fome-limiar, agua-sede-limiar | o ícone só existe acima do limiar |

```tomada
{"fala": "Ele só acende quando o problema passa de um limite.",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [20.81, 20.86],
 "acoes": [{"acao": "animacao.s_walkslow_bat", "alvo": "tronco@18,19"}, {"acao": "Loot:low", "alvo": "tronco@18,19", "larga": {"item": "Base.BaseballBat", "mao": "R", "onde": "tronco 18,19"}}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "limite", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.crafted_02_58", "onde": "18,19"}, {"id": "modelo.bucket", "onde": "18.6,18.3"}, {"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "objeto.kettle_copper", "onde": "18.9,20.2"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "T1.fim"}
```

### T3 · fácil · quatro níveis
| campo | decisão | motivo |
|---|---|---|
| fala | Fome, sede, sono e fôlego têm quatro níveis, um pior que o outro. | base para "primeiro nível" e "segundo nível" |
| lugar | `cenario.acampamentoMata`*, ponto 2: mesa do abrigo (16,14), personagem em 16,15.2 (0,9 m do lampião) | troca de lugar: comida e água estão na mesa |
| luz | 21 h 02; anoitecer no fim, resto de tom avermelhado, escurecendo; lampião aceso na mesa, a menos de 1 m | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | vazia; pega `objeto.canopen` com a direita | prepara a comida da T4 |
| animação | `Loot` | pega a lata na mesa |
| animais | nenhum: o assunto é o personagem | nada disputa o olho |
| objetos | `movel.carpentry_01_61`* (16,14); `objeto.lantern_hurricane` (mesa 16.4,14.4); `objeto.canopen` (mesa 16.1,14.7); `objeto.waterbottle` (mesa 15.8,14.3); `objeto.w_book` (mesa 16.6,14.7); `movel.carpentry_01_40`* (16,15) | lugar montado, posições do mapa |
| chão | tábuas largas do abrigo, pele de veado malhado ao lado | chão do mapa |
| câmera | de lado, mesa e lampião inteiros no quadro | lugar novo, aberto |
| transição | corte | foi até o abrigo |
| duração | 5,0 s | 13 palavras ÷ 2,6 |
| som | nenhum: só o ambiente do lugar | som no quadro da ação |
| modal | B · `Q.bloco` cel ×4: FOME, SEDE, SONO e FÔLEGO, um em cada palavra; em "quatro" entra 4 NÍVEIS | os quatro moodles do vídeo, ícones do jogo |
| fato | moodle-fome-limiar, agua-sede-limiar, moodle-sono-limiar, moodle-folego-limiar | quatro limiares em cada um |

```tomada
{"fala": "Fome, sede, sono e fôlego têm quatro níveis, um pior que o outro.",
 "lugar": "cenario.acampamentoMata:mesa-abrigo",
 "hora": [21.03, 21.07],
 "acoes": [{"acao": "Loot", "alvo": "mesa@16,14", "palavra": "Fome", "pega": {"item": "Base.OpenBeans", "mao": "R"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "Fome", "numeros": [], "nivel": "B"}, {"palavra": "sede", "numeros": [], "nivel": "B"}, {"palavra": "sono", "numeros": [], "nivel": "B"}, {"palavra": "fôlego", "numeros": [], "nivel": "B"}, {"palavra": "quatro", "numeros": ["4"], "nivel": "B"}],
 "objetos": [{"id": "movel.carpentry_01_61", "onde": "16,14"}, {"id": "objeto.lantern_hurricane", "onde": "mesa 16.4,14.4", "estado": "aceso"}, {"id": "objeto.canopen", "onde": "mesa 16.1,14.7"}, {"id": "objeto.waterbottle", "onde": "mesa 15.8,14.3"}, {"id": "objeto.w_book", "onde": "mesa 16.6,14.7"}, {"id": "movel.carpentry_01_40", "onde": "16,15"}],
 "fontes": [{"id": "lampiao", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [],
 "derivados": [],
 "entra_de": "corte"}
```

### T4 · médio · fome dá tempo
| campo | decisão | motivo |
|---|---|---|
| fala | Agora, os que avisam antes: a Fome Leve leva quase cinco horas do jogo para aparecer, e ainda não tira nada. | primeiro contraste: avisa sem cobrar |
| lugar | `cenario.acampamentoMata`*, ponto 2: mesa do abrigo (16,14), personagem em 16,15.2 (0,9 m do lampião) | come onde a comida está |
| luz | 21 h 07; anoitecer no fim, resto de tom avermelhado, escurecendo; lampião aceso na mesa, a menos de 1 m | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.canopen` na direita | a lata que ele pegou |
| animação | `Eat:can`; `animacao.s_emotewipebrow` | comer: ação-assinatura; depois passa a mão livre na testa, aliviado |
| animais | nenhum: o assunto é o personagem | nada disputa o olho |
| objetos | `movel.carpentry_01_61`* (16,14); `objeto.lantern_hurricane` (mesa 16.4,14.4); `objeto.waterbottle` (mesa 15.8,14.3); `movel.carpentry_01_40`* (16,15) | lugar montado, posições do mapa |
| chão | tábuas largas do abrigo, pele de veado malhado ao lado | chão do mapa |
| câmera | de perfil, mão e lata no quadro | perto só na ação |
| transição | mistura | continua da T3 com a lata na mão |
| duração | 8,1 s | 21 palavras ÷ 2,6 |
| som | `som.itens_e_comida_pz_eating_wav`* personagem come da lata | som no quadro da ação |
| modal | B · `Q.bloco` cel: Fome Leve, "≈ 5 H" → TIRA: NADA, ícone `Status_Hunger` | verde: ainda não custa |
| fato | moodle-fome-limiar, fome-tempo-moodle, moodle-nivel1-gratis | 0,0346 por hora × (1 − fome): 0 → 0,15 em 4,7 h |

```tomada
{"fala": "Agora, os que avisam antes: a Fome Leve leva quase cinco horas do jogo para aparecer, e ainda não tira nada.",
 "lugar": "cenario.acampamentoMata:mesa-abrigo",
 "hora": [21.11, 21.15],
 "acoes": [{"acao": "Eat:can", "alvo": "-", "palavra": "Fome"}, {"acao": "animacao.s_emotewipebrow", "palavra": "nada", "alvo": "camera"}],
 "maos_inicio": {"R": "Base.OpenBeans", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "cinco", "numeros": ["5"], "nivel": "B"}],
 "objetos": [{"id": "movel.carpentry_01_61", "onde": "16,14"}, {"id": "objeto.lantern_hurricane", "onde": "mesa 16.4,14.4", "estado": "aceso"}, {"id": "objeto.waterbottle", "onde": "mesa 15.8,14.3"}, {"id": "movel.carpentry_01_40", "onde": "16,15"}],
 "fontes": [{"id": "lampiao", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "eating", "causa": "personagem come da lata"}],
 "derivados": [{"numero": "5", "motivo": "4,7 h de jogo de zero até 0,15 (quase cinco)"}],
 "entra_de": "T3.fim"}
```

### T5 · médio · sede também
| campo | decisão | motivo |
|---|---|---|
| fala | A Sede Leve leva pouco mais de quatro horas, e também não cobra nada. | segundo ícone sem custo |
| lugar | `cenario.acampamentoMata`*, ponto 2: mesa do abrigo (16,14), personagem em 16,15.2 (0,9 m do lampião) | a garrafa está na mesa |
| luz | 21 h 17; anoitecer no fim, resto de tom avermelhado, escurecendo; lampião aceso na mesa, a menos de 1 m | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | vazia; pega `objeto.waterbottle` com a direita | a garrafa do mapa |
| animação | `Drink` | beber: ação-assinatura |
| animais | nenhum: o assunto é o personagem | nada disputa o olho |
| objetos | `movel.carpentry_01_61`* (16,14); `objeto.lantern_hurricane` (mesa 16.4,14.4); `objeto.canopen` (mesa 16.1,14.7); `objeto.waterbottle` (mesa 15.8,14.3); `objeto.w_book` (mesa 16.6,14.7) | lugar montado, posições do mapa |
| chão | tábuas largas do abrigo, pele de veado malhado ao lado | chão do mapa |
| câmera | de frente a 45°, abrigo de tora atrás, a mata escura no vão | muda o eixo da T4 |
| transição | corte | lata vazia pousada na mesa, minutos depois |
| duração | 5,4 s | 14 palavras ÷ 2,6 |
| som | `som.itens_e_comida_pz_drinking_wav`* personagem bebe da garrafa | som no quadro da ação |
| modal | B · `Q.bloco` cel: Sede Leve, "≈ 4 H" → TIRA: NADA, ícone `Status_Thirst` | par da T4 |
| fato | agua-sede-limiar, agua-tempo-moodle, moodle-nivel1-gratis | 0,0288 por hora: 0 → 0,12 em 4,2 h, sem correr |

```tomada
{"fala": "A Sede Leve leva pouco mais de quatro horas, e também não cobra nada.",
 "lugar": "cenario.acampamentoMata:mesa-abrigo",
 "hora": [21.28, 21.32],
 "acoes": [{"acao": "Drink", "alvo": "-", "palavra": "Sede", "pega": {"item": "Base.WaterBottle", "mao": "R"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "quatro", "numeros": ["4"], "nivel": "B"}],
 "objetos": [{"id": "movel.carpentry_01_61", "onde": "16,14"}, {"id": "objeto.lantern_hurricane", "onde": "mesa 16.4,14.4", "estado": "aceso"}, {"id": "objeto.canopen", "onde": "mesa 16.1,14.7", "estado": "vazia"}, {"id": "objeto.waterbottle", "onde": "mesa 15.8,14.3"}, {"id": "objeto.w_book", "onde": "mesa 16.6,14.7"}],
 "fontes": [{"id": "lampiao", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "drinking", "causa": "personagem bebe da garrafa"}],
 "derivados": [{"numero": "4", "motivo": "4,2 h de jogo de zero até 0,12"}],
 "entra_de": "corte"}
```

### T6 · médio · no segundo nível a conta chega
| campo | decisão | motivo |
|---|---|---|
| fala | No segundo nível, a conta chega: você carrega menos peso e se cura mais devagar. | o custo escondido de fome e sede |
| lugar | `cenario.acampamentoMata`*, ponto 3: banco de tronco (21,22), a 2 m da fogueira | gravetos ao lado do tronco |
| luz | 21 h 37; noite fechada, cinza-escura; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | vazia; pega `objeto.twigsbundle` | peso visto na mão |
| animação | `TA:BuildCampfire` | alimenta o fogo: contexto do acampamento |
| animais | nenhum: o assunto é o personagem | nada disputa o olho |
| objetos | `movel.crafted_02_58`* (21,22); `objeto.twigsbundle` (21.4,22.2); `modelo.campfirematerials` (19.6,20.6); `objeto.cookingpot` (20.4,21.1); `objeto.matchbox` (20.9,22.6) | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | três quartos do alto, fogueira no centro | plano ainda não usado |
| transição | corte | volta do abrigo para o fogo |
| duração | 5,8 s | 15 palavras ÷ 2,6 |
| som | `som.ambiente_e_clima_campfire_wav`* fogo sobe com os gravetos | som no quadro da ação |
| modal | B · `Q.bloco` cel: CARGA ↓ em "peso" e CURA ↓ em "cura", ícones `Status_HeavyLoad` e `Status_InjuredMinor`, título SEGUNDO NÍVEL | sem número: a fala não diz |
| fato | carga-moodle, sono-cura | nível 2: −1 de carga; cura 0,0013 em vez de 0,002 |

```tomada
{"fala": "No segundo nível, a conta chega: você carrega menos peso e se cura mais devagar.",
 "lugar": "cenario.acampamentoMata:tronco",
 "hora": [21.62, 21.66],
 "acoes": [{"acao": "TA:BuildCampfire", "alvo": "fogueira@19.6,20.6", "palavra": "peso", "pega": {"item": "Base.TwigsBundle", "mao": "R"}, "larga": {"item": "Base.TwigsBundle", "mao": "R", "onde": "fogueira"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": null},
 "modais": [{"palavra": "peso", "numeros": [], "nivel": "B"}, {"palavra": "cura", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.crafted_02_58", "onde": "21,22"}, {"id": "objeto.twigsbundle", "onde": "21.4,22.2"}, {"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "objeto.cookingpot", "onde": "20.4,21.1"}, {"id": "objeto.matchbox", "onde": "20.9,22.6"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "campfire", "causa": "fogo sobe com os gravetos"}],
 "derivados": [],
 "entra_de": "corte"}
```

### T7 · extra · dois cobram na hora
| campo | decisão | motivo |
|---|---|---|
| fala | Mas dois moodles cobram já no primeiro nível: Sem Fôlego e Sonolência. | vira o vídeo; fecha o laço do gancho |
| lugar | `cenario.acampamentoMata`*, ponto 1: fogueira (19.6,20.6), personagem em 17.8,21.2 (1,9 m do fogo) | volta ao ponto do gancho |
| luz | 22 h 28; noite fechada, cinza-escura; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita, que ele pegou do tronco | o golpe volta |
| animação | `animacao.s_walkbat`; `animacao.s_yawn` | boceja na palavra |
| animais | nenhum: o assunto é o personagem | nada disputa o olho |
| objetos | `modelo.campfirematerials` (19.6,20.6); `objeto.kettle_copper` (18.9,20.2); `movel.crafted_02_58`* (18,19); `objeto.mug_metal` (18.4,21.7) | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | de frente, fogueira em primeiro plano desfocada na borda | rosto legível no bocejo |
| transição | corte | quase uma hora depois, noite fechada |
| duração | 4,6 s | 12 palavras ÷ 2,6 |
| som | `som.ambiente_e_clima_campfire_wav`* fogueira acesa no quadro | som no quadro da ação |
| modal | B · `Q.bloco` cel: Sem Fôlego (`Status_DifficultyBreathing`) + Sonolência (`Mood_Sleepy`), cada um na sua palavra | vermelho nos dois |
| fato | combate-cansaco-dano, moodle-folego-limiar, moodle-sono-limiar | os dois multiplicam o dano desde o nível 1 |

```tomada
{"fala": "Mas dois moodles cobram já no primeiro nível: Sem Fôlego e Sonolência.",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [22.47, 22.51],
 "acoes": [{"acao": "animacao.s_walkbat", "alvo": "fogueira"}, {"acao": "animacao.s_yawn", "palavra": "Sonolência", "alvo": "camera"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "Fôlego", "numeros": [], "nivel": "B"}, {"palavra": "Sonolência", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "objeto.kettle_copper", "onde": "18.9,20.2"}, {"id": "movel.crafted_02_58", "onde": "18,19"}, {"id": "objeto.mug_metal", "onde": "18.4,21.7"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "corte"}
```

### T8 · extra · virada · sobra um quarto
| campo | decisão | motivo |
|---|---|---|
| fala | Cada um corta o golpe pela metade. Com os dois acesos, sobra só um quarto. | a virada e o chip da capa |
| lugar | `cenario.acampamentoMata`*, ponto 1: fogueira (19.6,20.6), personagem em 17.8,21.2 (1,9 m do fogo) | mesmo zumbi, mesma luta do gancho |
| luz | 22 h 34; noite fechada, cinza-escura; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | `objeto.baseballbat` na direita | o golpe é o assunto |
| animação | `animacao.s_attackbat01_hitb`; `animacao.s_walkbwdaimbat` · zumbi: `animacao.z_walk3` → `animacao.z_hit` (segue de pé) | bate, não derruba, recua |
| animais | nenhum bicho; `zumbi.05` volta | mesma roupa do gancho |
| objetos | `modelo.campfirematerials` (19.6,20.6); `movel.crafted_02_58`* (18,19); `modelo.bucket` (18.6,18.3); `objeto.mug_metal` (18.4,21.7) | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | de lado, câmera entre os dois | golpe de perfil |
| transição | mistura | continua da T7 |
| duração | 5,8 s | 15 palavras ÷ 2,6 |
| som | `som.zumbis_zombierand3_wav`* zumbi.05 avança; `som.combate_batswing_wav`* taco na descida do s_attackbat01_hitb; `som.zumbis_zombiehit1_wav`* taco acerta o zumbi | som no quadro da ação |
| modal | A · `Q.bloco` barra: INTEIRO (4 partes) em "golpe" · METADE (2) em "metade" · UM QUARTO (1, vermelho) em "quarto" | mesma escala; a mais forte do vídeo |
| fato | combate-cansaco-dano | 0,5 × 0,5 |

```tomada
{"fala": "Cada um corta o golpe pela metade. Com os dois acesos, sobra só um quarto.",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [22.56, 22.6],
 "acoes": [{"acao": "animacao.s_attackbat01_hitb", "de": 0.4, "palavra": "golpe", "alvo": "zumbi.05"}, {"acao": "animacao.s_walkbwdaimbat", "palavra": "acesos", "alvo": "zumbi.05"}],
 "maos_inicio": {"R": "Base.BaseballBat", "L": null},
 "quem": ["S", "zumbi.05"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "golpe", "numeros": [], "nivel": "A"}, {"palavra": "metade", "numeros": [], "nivel": "A"}, {"palavra": "quarto", "numeros": [], "nivel": "A"}],
 "objetos": [{"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "movel.crafted_02_58", "onde": "18,19"}, {"id": "modelo.bucket", "onde": "18.6,18.3"}, {"id": "objeto.mug_metal", "onde": "18.4,21.7"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "zombierand3", "causa": "zumbi.05 avança"}, {"id": "batSwing", "causa": "taco na descida do s_attackbat01_hitb"}, {"id": "zombiehit1", "causa": "taco acerta o zumbi"}],
 "derivados": [{"numero": "1/4", "motivo": "0,5 × 0,5 = 0,25 (Sem Fôlego × Sonolência)"}],
 "entra_de": "T7.fim"}
```

### T9 · extra · como apagar cada um
| campo | decisão | motivo |
|---|---|---|
| fala | O fôlego volta cinco vezes mais rápido sentado. O sono, só dormindo. | solução concreta |
| lugar | `cenario.acampamentoMata`*, ponto 3: banco de tronco (21,22), a 2 m da fogueira | o assento do acampamento |
| luz | 22 h 49; noite fechada, cinza-escura; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | vazia; o taco ficou encostado no tronco | descanso |
| animação | `SatChair`; `SatChair:satchairstarted` | descansar: ação-assinatura |
| animais | nenhum: o assunto é o personagem | nada disputa o olho |
| objetos | `movel.crafted_02_58`* (21,22); `objeto.baseballbat` (encostado no tronco 21,22); `objeto.twigsbundle` (21.4,22.2); `modelo.campfirematerials` (19.6,20.6); `objeto.cookingpot` (20.4,21.1) | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | de lado, baixo, corpo inteiro sentando | sentar legível |
| transição | corte | zumbi vencido fora de quadro |
| duração | 4,6 s | 12 palavras ÷ 2,6 |
| som | `som.personagem_bh_maleplayer_subtlereliefsigh_01_ogg`* personagem senta e solta o ar; `som.ambiente_e_clima_campfire_wav`* fogueira acesa no quadro | som no quadro da ação |
| modal | B · `Q.bloco` cel, dois cartões sem seta: SENTADO 5× MAIS RÁPIDO (`Status_DifficultyBreathing`) em "cinco" · SÓ DORMINDO (`Mood_Sleepy`) em "dormindo" | dois moodles, duas soluções; o contador corre até 5 |
| fato | folego-sentado, sono-descanso | sittingEnduranceMultiplier = 5,0 |

```tomada
{"fala": "O fôlego volta cinco vezes mais rápido sentado. O sono, só dormindo.",
 "lugar": "cenario.acampamentoMata:tronco",
 "hora": [22.81, 22.85],
 "acoes": [{"acao": "SatChair", "alvo": "tronco@21,22", "palavra": "sentado"}, {"acao": "SatChair:satchairstarted", "alvo": "-"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "cinco", "numeros": ["5"], "nivel": "B"}, {"palavra": "dormindo", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.crafted_02_58", "onde": "21,22"}, {"id": "objeto.baseballbat", "onde": "encostado no tronco 21,22"}, {"id": "objeto.twigsbundle", "onde": "21.4,22.2"}, {"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "objeto.cookingpot", "onde": "20.4,21.1"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "sigh", "causa": "personagem senta e solta o ar"}, {"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "corte"}
```

### T10 · fecho · regra prática
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: fome ou sede, resolva no primeiro ícone. Sem fôlego ou com sono, descanse antes de lutar. | regra no imperativo |
| lugar | `cenario.acampamentoMata`*, ponto 3: banco de tronco (21,22), a 2 m da fogueira | continua sentado |
| luz | 22 h 59; noite fechada, cinza-escura; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | vazia | descanso até o fim da regra |
| animação | `animacao.s_satchair`; `animacao.s_satchairout` | fica sentado em "descanse"; só levanta em "lutar" |
| animais | nenhum: o assunto é o personagem | nada disputa o olho |
| objetos | `movel.crafted_02_58`* (21,22); `objeto.baseballbat` (encostado no tronco 21,22); `modelo.campfirematerials` (19.6,20.6); `objeto.cookingpot` (20.4,21.1); `objeto.twigsbundle` (21.4,22.2) | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | de frente, meio corpo | rosto calmo de quem descansou |
| transição | mistura | continua sentado da T9 |
| duração | 6,5 s | 17 palavras ÷ 2,6 |
| som | `som.ambiente_e_clima_campfire_wav`* fogueira acesa no quadro | som no quadro da ação |
| modal | B · `Q.bloco` cel: `Status_Hunger` `Status_Thirst` COMA E BEBA · `Status_DifficultyBreathing` `Mood_Sleepy` DESCANSE | verde; os quatro moodles do vídeo |
| fato | combate-cansaco-dano, folego-sentado, moodle-nivel1-gratis | junta as duas metades |

```tomada
{"fala": "Resumindo: fome ou sede, resolva no primeiro ícone. Sem fôlego ou com sono, descanse antes de lutar.",
 "lugar": "cenario.acampamentoMata:tronco",
 "hora": [22.98, 23.02],
 "acoes": [{"acao": "animacao.s_satchair", "alvo": "-"}, {"acao": "animacao.s_satchairout", "palavra": "lutar", "alvo": "-"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "ícone", "numeros": [], "nivel": "B"}, {"palavra": "descanse", "numeros": [], "nivel": "B"}],
 "objetos": [{"id": "movel.crafted_02_58", "onde": "21,22"}, {"id": "objeto.baseballbat", "onde": "encostado no tronco 21,22"}, {"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "objeto.cookingpot", "onde": "20.4,21.1"}, {"id": "objeto.twigsbundle", "onde": "21.4,22.2"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "T9.fim"}
```

### T11 · fecho · pergunta e envio
| campo | decisão | motivo |
|---|---|---|
| fala | Qual moodle você mais ignora? Manda pra quem luta cansado. | pergunta curta + envio |
| lugar | `cenario.acampamentoMata`*, ponto 1: fogueira (19.6,20.6), personagem em 17.8,21.2 (1,9 m do fogo) | acampamento inteiro no fim |
| luz | 23 h 04; noite fechada, cinza-escura; fogueira acesa é a luz principal | tabela do outono em luz_do_jogo.json: ambiente 0,58 às 20,5 h, 0,37 às 21 h e 0,15 a partir de 21,5 h |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | personagem fixo das dicas (CLAUDE.md 4.3) |
| mão | vazia | tchau legível |
| animação | `animacao.s_emoteshrug`; `animacao.s_emotewavehi` | dúvida e despedida |
| animais | `animal.raccoon` no lugar do mapa (24.8,21.4), parado, inteiro no quadro aberto | vida da mata, longe do fogo |
| objetos | `modelo.campfirematerials` (19.6,20.6); `objeto.cookingpot` (20.4,21.1); `objeto.kettle_copper` (18.9,20.2); `movel.crafted_02_58`* (18,19); `movel.crafted_02_58`* (21,22); `objeto.baseballbat` (encostado no tronco 21,22) | lugar montado, posições do mapa |
| chão | terra batida em volta do fogo, folhas e galhos secos | vida da mata (A3) |
| câmera | de frente e sobe até ver o acampamento; segura 1 s | último plano sobe (G6) |
| transição | corte | de pé ao lado do fogo |
| duração | 3,8 s | 10 palavras ÷ 2,6 |
| som | `som.ambiente_e_clima_campfire_wav`* fogueira acesa no quadro | som no quadro da ação |
| modal | sem modal: só a pergunta, tela limpa para o fim | a fala não tem dado |
| fato | nenhum: chamada final | sem dado |

```tomada
{"fala": "Qual moodle você mais ignora? Manda pra quem luta cansado.",
 "lugar": "cenario.acampamentoMata:fogueira",
 "hora": [23.07, 23.11],
 "acoes": [{"acao": "animacao.s_emoteshrug", "palavra": "ignora", "alvo": "camera"}, {"acao": "animacao.s_emotewavehi", "palavra": "Manda", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.raccoon"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "sobe", "excecao": null},
 "modais": [],
 "objetos": [{"id": "modelo.campfirematerials", "onde": "19.6,20.6", "estado": "acesa"}, {"id": "objeto.cookingpot", "onde": "20.4,21.1"}, {"id": "objeto.kettle_copper", "onde": "18.9,20.2"}, {"id": "movel.crafted_02_58", "onde": "18,19"}, {"id": "movel.crafted_02_58", "onde": "21,22"}, {"id": "objeto.baseballbat", "onde": "encostado no tronco 21,22"}],
 "fontes": [{"id": "fogueira", "acesa": true}],
 "primeiro_plano": null,
 "passagem": null,
 "sons": [{"id": "campfire", "causa": "fogueira acesa no quadro"}],
 "derivados": [],
 "entra_de": "corte",
 "sem_modal": "sem modal: só a pergunta, tela limpa para o fim"}
```

## Voz (ElevenLabs)
Um parágrafo por degrau; pausa de 1,2 s entre parágrafos e 0,8 s dentro.

[sério] Esse ícone acabou de acender, e o seu golpe já perdeu metade da força.

[calmo] Primeiro, o básico: esse ícone é um moodle. Ele mostra como o seu personagem está.
Ele só acende quando o problema passa de um limite.
Fome, sede, sono e fôlego têm quatro níveis, um pior que o outro.

[calmo] Agora, os que avisam antes: a Fome Leve leva quase cinco horas do jogo para aparecer, e ainda não tira nada.
A Sede Leve leva pouco mais de quatro horas, e também não cobra nada.
No segundo nível, a conta chega: você carrega menos peso e se cura mais devagar.

[sério] Mas dois moodles cobram já no primeiro nível: Sem Fôlego e Sonolência.
Cada um corta o golpe pela metade. Com os dois acesos, sobra só um quarto.
O fôlego volta cinco vezes mais rápido sentado. O sono, só dormindo.

[confiante] Resumindo: fome ou sede, resolva no primeiro ícone. Sem fôlego ou com sono, descanse antes de lutar.
Qual moodle você mais ignora? Manda pra quem luta cansado.

## Textos por rede
**Instagram**
Esse ícone acendeu? Seu golpe já caiu pela metade.
▪ Fome Leve e Sede Leve: avisam antes de cobrar
▪ No segundo nível: menos carga e cura mais lenta
▪ Sem Fôlego ou Sonolência: metade da força no golpe
▪ Os dois juntos: um quarto
Qual moodle você mais ignora?
Salva e manda pra quem joga com você. Canal de fã, não oficial.
#projectzomboid #zomboid #pzdicas #projectzomboidbr #build42

**TikTok**
Começou agora no Project Zomboid? Dois ícones chegam tarde: Sem Fôlego e Sonolência já cortam seu golpe pela metade. Qual você mais ignora? #projectzomboid #zomboid #pzdicas

**YouTube**
Título: Moodles no Project Zomboid: como ler os ícones para iniciantes (B42)
Descrição: O que é moodle, quando fome, sede, sono e fôlego aparecem e o que cada um já está custando. Build 42. Canal de fã, não oficial. #projectzomboid #zomboid #pzdicas

## Ideias para outros vídeos
- Exaustão: no último nível do fôlego o golpe fica com 5% da força.
- Sobrecarga: com carga demais, o fôlego não volta em pé.
- Garrafa no inventário: o personagem bebe sozinho e a Sede Leve quase não aparece (`peso-agua-auto`).

## Pendências
- Tempos da fome e da sede valem de zero, sem correr, sem traço e com o padrão do jogo. Com Saciado ativo a fome nem começa a subir.
- **Ícone do fôlego:** o jogo usa `Status_DifficultyBreathing` (`MoodleTextureSet`). Os EP08, EP20 e EP23 usaram `Mood_Exhausted`, que não está nessa tabela. Aqui vale o do jogo.
- `cenario.acampamentoMata`, móveis e sons sem aprovação na Central.
- O mapa tem mochila e bolsa no chão (14.6,17.4 e 12.8,22.6): ficam no cenário, nunca no personagem.
- Banco de Tronco: medir a altura do assento antes de sentar (P17); confirmar que o clipe da cadeira serve nele.
- T7: o jogo não tem som de bocejo nos arquivos soltos nem nos scripts; a tomada fica só com a fogueira.
- Gesto da T4 à T11: conferir no quadro se a mão livre lê bem com a luz do fogo.
